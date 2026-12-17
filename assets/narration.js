let active;

export function clip(text) {
  // Stable filenames let us reuse identical lines without a download index.
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++)
    hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  const id = (hash >>> 0).toString(36);
  return new URL('./voz/' + id.slice(-1) + '/' + id + '.mp3', import.meta.url).href;
}

export function stopReading() {
  active?.();
}

export function narrate(lines, done, {url, onPlaying} = {}) {
  stopReading();
  const queue = lines.filter(Boolean);
  const audio = new Audio();
  let index = 0, speaking = false;
  function stop(error = false) {
    if (active !== stop) return;
    active = undefined;
    audio.onended = audio.onerror = audio.onplaying = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    if (speaking) window.speechSynthesis?.cancel();
    done(error);
  }
  active = stop;
  function fallback() {
    if (active !== stop || speaking) return;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return stop(true);
    speaking = true;
    audio.onerror = audio.onended = null;
    audio.pause();
    const speech = new SpeechSynthesisUtterance(queue.slice(index).join('. '));
    speech.lang = 'pt-BR';
    speech.rate = .94;
    speech.onend = () => stop();
    speech.onerror = () => stop(true);
    window.speechSynthesis.speak(speech);
  }
  function play() {
    if (index >= queue.length) return stop();
    // Start directly in the tap handler and reuse this element for all quiz choices.
    audio.src = url || clip(queue[index]);
    audio.play().catch(fallback);
  }
  audio.onplaying = () => onPlaying?.(audio);
  audio.onerror = fallback;
  audio.onended = () => { index++; play(); };
  play();
  return stop;
}

document.addEventListener('visibilitychange', () => { if (document.hidden) stopReading(); });
window.addEventListener('pagehide', stopReading);
