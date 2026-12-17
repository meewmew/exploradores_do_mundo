const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const tangent = Math.tan(Math.PI / 12);

// O oceano domina a moldura destes arquipélagos. Partimos de uma ilha ou
// grupo de ilhas e mantemos o enquadramento anterior no limite de afastamento.
const islandScale = { MDV:.12, TUV:.16, MHL:.19, FSM:.25, TON:.34, FJI:.24 };

export function reliefCamera(viewer, focus, continental, listenPinch, placeId) {
  let home, target, distance, frame, delta = 0, cursor, pinchAnchor;
  const city = placeId === 'VAT';
  const canada = placeId === 'CAN';
  const tilt = (city ? 56 : placeId === 'KIR' && !focus ? 38 : continental ? 32 : 25) * Math.PI / 180;
  const limit = continental ? 3 : 2.5;
  const size = viewer.getDimensions();
  const center = viewer.getBoundingBoxCenter();
  const minimum = () => Math.min(home.distance, Math.max(home.distance / limit, size.y * 2));

  function move(theta, phi) {
    viewer.cameraTarget = target.map(n => n + 'm').join(' ');
    viewer.cameraOrbit = theta + 'rad ' + phi + 'rad ' + distance + 'm';
    viewer.jumpCameraToGoal();
  }

  function reset() {
    delta = 0;
    pinchAnchor = undefined;
    const aspect = viewer.clientWidth / viewer.clientHeight;
    if (!Number.isFinite(aspect) || aspect <= 0) return;
    const halfDepth = size.z / 2;
    // Compensa a perspectiva do disco inclinado, deixando uma margem no visor.
    const depth = Math.sin(tilt) * halfDepth;
    const fit = Math.max(size.x / (2 * aspect), Math.cos(tilt) * halfDepth);
    const margin = canada ? .99 : city ? .86 : placeId === 'KIR' ? .79 : .90;
    const radius = Math.hypot(fit / (margin * tangent), depth) + size.y;
    const offset = depth * halfDepth / radius;
    target = focus ? [...focus.target] : [center.x, 0, center.z + offset];
    // O centro da moldura oceânica canadense fica acima e à direita do centro da malha.
    if (canada) target = [center.x + .04, 0, center.z + offset - .075];
    distance = focus ? focus.distance * 1.24 * Math.max(1, 4 / (3 * aspect)) : radius;
    const far = distance * (focus?.zoomOut ?? 1);
    const island = islandScale[placeId];
    if (island) {
      if (placeId === 'MDV') target[0] += .013;
      distance *= island;
    }
    home = {target, distance, far};
    viewer.orbitSensitivity = .42;
    viewer.minCameraOrbit = 'auto 8deg ' + minimum() + 'm';
    viewer.maxCameraOrbit = (city ? 'auto 76deg ' : placeId === 'KIR' ? 'auto 67deg ' : 'auto 48deg ') + home.far + 'm';
    move(city ? .52 : canada ? -.22 : 0, tilt);
  }

  function hit(point) {
    const pos = viewer.positionAndNormalFromPoint(point.x, point.y)?.position;
    if (!pos || Math.abs(pos.y) < 1e-7) return null;
    return [pos.x, pos.y, pos.z];
  }

  function zoom(factor, anchor) {
    if (!home || !Number.isFinite(factor)) return;
    const next = clamp(distance * factor, minimum(), home.far);
    if (Math.abs(distance - next) < 1e-7) return;
    const inward = next < distance;
    const dest = inward ? anchor || target : home.target;
    const weight = inward ? 1 - next / distance : (next - distance) / (home.far - distance);
    const {theta, phi} = viewer.getCameraOrbit();
    target = target.map((v, i) => v + (dest[i] - v) * weight);
    distance = next;
    move(theta, phi);
  }

  function wheel(event) {
    if (!event.deltaY || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    cursor = {x:event.clientX, y:event.clientY};
    delta += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewer.clientHeight : 1);
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      const factor = Math.exp(clamp(delta, -180, 180) * .0015);
      delta = 0;
      const anchor = factor < 1 ? hit(cursor) : null;
      if (factor > 1 || anchor) zoom(factor, anchor);
    });
  }

  reset();
  viewer.addEventListener('wheel', wheel, {capture:true, passive:false});
  const stopPinch = listenPinch(viewer, (factor, origin) => {
    if (pinchAnchor === undefined) pinchAnchor = hit(origin);
    if (factor > 1 || pinchAnchor) zoom(factor, pinchAnchor);
  }, () => { pinchAnchor = undefined; });
  const observer = new ResizeObserver(reset);
  observer.observe(viewer);
  return {reset, zoom, dispose(){
    observer.disconnect();
    stopPinch();
    viewer.removeEventListener('wheel', wheel, true);
    cancelAnimationFrame(frame);
  }};
}
