// requestSession must run in the original tap, before routing or loading the GLB.
let active = false;
let supported;
navigator.xr?.isSessionSupported('immersive-ar').then(value => { supported = value; }).catch(() => {});

export async function launchModelAR(file, viewer, loadViewer, lifetime) {
  if (active || lifetime.aborted) return;
  const url = new URL(file, document.baseURI);
  try {
    if (viewer?.loaded && viewer.canActivateAR) {
      await viewer.activateAR();
      return;
    }
    if (navigator.xr && supported !== false) {
      await openSpatial({ file: url, lifetime });
      return;
    }
  } catch (error) {
    if (lifetime.aborted) return;
    console.warn('RA espacial indisponível.', error);
    if (error.name === 'NotAllowedError') {
      return 'Acesso negado. Autorize a realidade aumentada nas permissões do navegador.';
    }
  }
  if (!lifetime.aborted) {
    await openCamera(viewer?.src || url.href, loadViewer, lifetime);
  }
}

// Browsers without positional tracking can still show the relief over live video.
async function openCamera(src, loadViewer, lifetime) {
  if (!isSecureContext || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Abra o jogo por HTTPS em um navegador com acesso à câmera.');
  }
  active = true;
  const dialog = document.createElement('dialog');
  dialog.className = 'camera-preview';
  dialog.setAttribute('aria-label', 'Mapa 3D sobre a câmera');
  const video = document.createElement('video');
  video.muted = video.playsInline = video.autoplay = true;
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = 'Autorize o uso da câmera para ver o mapa.';
  const close = document.createElement('button');
  close.textContent = 'Fechar câmera';
  const end = () => dialog.close();
  const closed = new Promise(resolve => dialog.onclose = resolve);
  close.onclick = end;
  dialog.append(video, status, close);
  document.body.append(dialog);
  lifetime.addEventListener('abort', end);
  window.addEventListener('pagehide', end);
  let stream;
  try {
    dialog.showModal();
    const camera = navigator.mediaDevices.getUserMedia({
      audio: false, video: { facingMode: { ideal: 'environment' } },
    }).then(async result => {
      if (!dialog.open) {
        result.getTracks().forEach(track => track.stop());
        return;
      }
      stream = result;
      video.srcObject = stream;
      await video.play();
      status.textContent = 'Carregando o mapa 3D…';
    });
    const model = loadViewer().then(() => new Promise((resolve, reject) => {
      if (!dialog.open) return resolve();
      const relief = document.createElement('model-viewer');
      relief.setAttribute('camera-controls', '');
      relief.setAttribute('touch-action', 'none');
      relief.setAttribute('camera-orbit', '0deg 28deg auto');
      relief.setAttribute('min-field-of-view', '6deg');
      relief.setAttribute('interaction-prompt', 'none');
      relief.setAttribute('exposure', '.85');
      relief.setAttribute('alt', 'Relevo 3D. Arraste para girar e use dois dedos para ampliar.');
      relief.addEventListener('load', resolve, { once: true });
      relief.addEventListener('error', () => reject(new Error('O mapa 3D não carregou. Tente novamente.')), { once: true });
      relief.src = src;
      video.after(relief);
    }));
    await Promise.race([closed, Promise.all([camera, model])]);
    status.textContent = 'Arraste para girar. Use dois dedos para ampliar.';
    await closed;
  } finally {
    dialog.close();
    stream?.getTracks().forEach(track => track.stop());
    video.srcObject = null;
    lifetime.removeEventListener('abort', end);
    window.removeEventListener('pagehide', end);
    dialog.remove();
    active = false;
  }
}

export async function openSpatial({ file, THREE, object, lifetime }) {
  if (active) return;
  active = true;
  const overlay = document.createElement('section');
  overlay.className = 'world-ar-overlay';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = 'Carregando o mapa 3D…';
  const controls = document.createElement('div');
  const reset = document.createElement('button');
  reset.textContent = 'Trazer para a frente';
  const place = document.createElement('button');
  place.textContent = 'Fixar em superfície';
  place.hidden = true;
  const close = document.createElement('button');
  close.textContent = 'Sair da RA';
  const adjust = document.createElement('details');
  adjust.className = 'world-ar-adjust';
  adjust.hidden = true;
  const adjustLabel = document.createElement('summary');
  adjustLabel.textContent = 'Ajustar mapa';
  const adjustments = document.createElement('div');
  adjust.append(adjustLabel, adjustments);
  controls.append(reset, place, close);
  overlay.append(status, adjust, controls);
  overlay.addEventListener('beforexrselect', event => event.preventDefault());
  document.body.append(overlay);
  let session, view;
  const abort = new AbortController();
  const end = () => { abort.abort(); void session?.end().catch(() => {}); };
  const finished = new Promise(resolve => abort.signal.addEventListener('abort', resolve, { once: true }));
  close.onclick = end;
  lifetime?.addEventListener('abort', end, { once: true });
  window.addEventListener('pagehide', end);
  window.addEventListener('hashchange', end);
  try {
    session = await navigator.xr.requestSession('immersive-ar', {
      requiredFeatures: ['local', 'dom-overlay'], optionalFeatures: ['hit-test'], domOverlay: { root: overlay },
    });
    if (abort.signal.aborted) { await session.end(); return; }
    session.addEventListener('end', () => abort.abort(), { once: true });
    const { createWorldView } = await import('./world-view.js?v=zoom6');
    if (abort.signal.aborted) return;
    view = await createWorldView({ session, overlay, status, reset, place, adjust, adjustments, THREE, object, file, signal: abort.signal });
    await finished;
  } catch (error) {
    if (!abort.signal.aborted) {
      if (session) await session.end().catch(() => {});
      throw error;
    }
  } finally {
    abort.abort();
    view?.dispose();
    lifetime?.removeEventListener('abort', end);
    overlay.remove();
    window.removeEventListener('pagehide', end);
    window.removeEventListener('hashchange', end);
    active = false;
  }
}
