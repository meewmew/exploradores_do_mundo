import { j as jsx, r as React, a as asset, L as Link } from "./index-zxHCLM7o.js";
import { geoOrthographic, geoPath, geoGraticule10, geoCentroid, geoContains, feature } from "../vendor/globo-geo.js";

import { mapColor, oceanColors } from "./world-colors.js";
const selectionColor = "#ffd67d";
const centers = {
  america: [-80, 8], africa: [20, 4], europa: [19, 51],
  asia: [91, 36], oceania: [145, -18], antartida: [0, -86],
};
const initialView = { longitude: -29, latitude: 10, zoom: 1 };
const graticule = geoGraticule10();
const sphere = { type: "Sphere" };
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
let geographyRequest;

function loadGeography() {
  geographyRequest ??= fetch(asset("content/globo-geografia.json")).then(response => {
    if (!response.ok) throw new Error("Geografia indisponível");
    return response.json();
  }).then(topology => ({
    land: feature(topology, topology.objects.land).features,
    places: feature(topology, topology.objects.world).features,
  })).catch(error => {
    geographyRequest = undefined;
    throw error;
  });
  return geographyRequest;
}

export default function Globe({ continents, unlocked, discoveries, onSelect }) {
  const canvas = React.useRef(null);
  const camera = React.useRef({ ...initialView });
  const projection = React.useRef(geoOrthographic().precision(0.7));
  const redraw = React.useRef(() => {});
  const pointers = React.useRef(new Map());
  const moved = React.useRef(false);
  const [data, setData] = React.useState(null);
  const [failed, setFailed] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);
  const [place, setPlace] = React.useState(null);
  const [zoom, setZoom] = React.useState(1);
  const region = continents.find(item => item.id === place?.region);
  const countries = region && discoveries.includes(region.id) ? region.paises : [];
  const country = countries.find(item => item.id === place?.id);
  const selected = React.useRef(null);


  React.useEffect(() => {
    let active = true;
    loadGeography().then(result => { if (active) setData(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);

  React.useEffect(() => {
    if (!data) return;
    const element = canvas.current;
    const context = element.getContext("2d");
    const project = projection.current;
    const path = geoPath(project, context);
    let frame = 0;

    function paint() {
      frame = 0;
      const width = element.clientWidth, height = element.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio || 1, 1.75);
      const px = Math.round(width * ratio), py = Math.round(height * ratio);
      if (element.width !== px || element.height !== py) {
        element.width = px;
        element.height = py;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const { longitude, latitude, zoom } = camera.current;
      const radius = Math.min(width, height) * .447 * zoom;
      const cx = width / 2, cy = height / 2;
      project.translate([cx, cy]).scale(radius).rotate([-longitude, -latitude, 0])
        .clipExtent([[-2, -2], [width + 2, height + 2]]);

      function shape(geometry, fill, stroke, weight = 1) {
        context.beginPath();
        path(geometry);
        if (fill) { context.fillStyle = fill; context.fill(); }
        if (stroke) { context.strokeStyle = stroke; context.lineWidth = weight; context.stroke(); }
      }

      const water = context.createRadialGradient(cx - radius * .3, cy - radius * .4, 0, cx, cy, radius);
      water.addColorStop(0, oceanColors[0]);
      water.addColorStop(1, oceanColors[1]);
      shape(sphere, water);
      shape(graticule, null, "#467e9639", .7);
      for (const land of data.land) shape(land, mapColor(land.properties.region, discoveries), "#315b70", .9);
      if (zoom >= 1.45) {
        context.beginPath();
        for (const item of data.places) path(item);
        context.lineWidth = .72;
        context.strokeStyle = "#244a5d9c";
        context.stroke();
      }
      const current = selected.current;
      if (current) {
        const geometry = current.id ? data.places.find(item => item.properties.id === current.id)
          : data.land.find(item => item.properties.region === current.region);
        if (geometry) shape(geometry, discoveries.includes(current.region) ? selectionColor : null, "#783c27", 1.75);
        if (geometry && current.id) {
          const center = geometry.properties.center ?? geoCentroid(geometry);
          shape({ type: "Point", coordinates: center }, "#b75a33", "#fff5de", 1.25);
        }
      }
      if (radius <= Math.min(width, height) / 2 + 1) shape(sphere, null, "#295776", 1.8);
    }

    const requestPaint = () => { if (!frame) frame = requestAnimationFrame(paint); };
    redraw.current = requestPaint;
    const observer = new ResizeObserver(requestPaint);
    observer.observe(element);
    requestPaint();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); redraw.current = () => {}; };
  }, [data, discoveries]);

  function updateZoom(value) {
    camera.current.zoom = clamp(value, 1, 4);
    setZoom(camera.current.zoom);
    redraw.current();
  }

  function choose(regionId, countryId, focus) {
    if (!discoveries.includes(regionId)) countryId = undefined;
    const next = regionId ? { region: regionId, id: countryId } : null;
    selected.current = next;
    setPlace(next);
    if (focus && next) {
      const geometry = countryId && data.places.find(item => item.properties.id === countryId);
      const [longitude, latitude] = geometry ? geometry.properties.center ?? geoCentroid(geometry) : centers[regionId];
      camera.current = { longitude, latitude, zoom: camera.current.zoom };
      updateZoom(countryId ? 2.6 : 1.5);
    }
    redraw.current();
  }

  function reset() {
    camera.current = { ...initialView };
    choose(null);
    updateZoom(1);
  }

  function point(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return [event.clientX - bounds.left, event.clientY - bounds.top];
  }

  function onPointerDown(event) {
    if (!data || event.button !== 0 || pointers.current.size >= 2) return;
    if (!pointers.current.size) moved.current = false;
    pointers.current.set(event.pointerId, { start: point(event), last: point(event) });
    if (pointers.current.size === 2) moved.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    const active = pointers.current.get(event.pointerId);
    if (!active) return;
    const [x, y] = point(event);
    const [lastX, lastY] = active.last;
    const other = [...pointers.current.entries()].find(([id]) => id !== event.pointerId)?.[1];
    const view = camera.current;
    if (other) {
      const [ox, oy] = other.last;
      const previous = Math.hypot(lastX - ox, lastY - oy);
      if (previous > 8) updateZoom(view.zoom * Math.hypot(x - ox, y - oy) / previous);
    } else {
      if (!moved.current && Math.hypot(x - active.start[0], y - active.start[1]) < 5) return;
      moved.current = true;
      const radius = Math.min(event.currentTarget.clientWidth, event.currentTarget.clientHeight) * .447 * view.zoom;
      const degrees = 180 / (Math.PI * radius);
      view.longitude = ((view.longitude - (x - lastX) * degrees + 540) % 360) - 180;
      view.latitude = clamp(view.latitude + (y - lastY) * degrees, -89, 89);
      redraw.current();
    }
    active.last = [x, y];
  }

  function onPointerUp(event) {
    if (!pointers.current.delete(event.pointerId) || moved.current) return;
    const xy = point(event);
    const project = projection.current;
    const [cx, cy] = project.translate();
    if (Math.hypot(xy[0] - cx, xy[1] - cy) > project.scale()) return;
    const coordinates = project.invert(xy);
    
    if (camera.current.zoom >= 1.45) {
      const match = data.places.find(item => geoContains(item, coordinates));
      const region = continents.find(item => item.id === match?.properties.region);
      if (region) {
        const id = match.properties.id;
        choose(region.id, region.paises.some(item => item.id === id) ? id : undefined, false);
        return;
      }
    }
    const land = data.land.find(item => geoContains(item, coordinates));
    if (land) choose(land.properties.region, undefined, false);
  }

  if (failed) return jsx.jsxs("div", { className: "local-globe", children: [
    jsx.jsx("p", { role: "status", children: "O globo não carregou." }),
    jsx.jsx("button", { type: "button", className: "button secondary", onClick: () => { setFailed(false); setAttempt(attempt + 1); }, children: "Tentar de novo" }),
  ] });

  return jsx.jsxs("div", { className: "local-globe", children: [
    jsx.jsxs("div", { className: "globe-stage", children: [
      jsx.jsxs("section", { className: "globe-legend", "aria-labelledby": "globe-legend-title", children: [
        jsx.jsx("h2", { id: "globe-legend-title", children: "Legenda das cores" }),
        jsx.jsxs("ul", { children: [
          ...continents.map(item => jsx.jsxs("li", { children: [
            jsx.jsx("span", { "aria-hidden": true, style: { backgroundColor: mapColor(item.id, discoveries) } }),
            item.nome,
          ] }, item.id)),
          jsx.jsxs("li", { children: [
            jsx.jsx("span", { "aria-hidden": true, style: { backgroundColor: selectionColor } }),
            "Local selecionado",
          ] }, "selection"),
        ] }),
      ] }),
      jsx.jsx("canvas", {
        ref: canvas, "aria-label": "Globo terrestre interativo", role: "img",
        onPointerDown, onPointerMove, onPointerUp,
        onPointerCancel: event => pointers.current.delete(event.pointerId),
        onLostPointerCapture: event => pointers.current.delete(event.pointerId),
      }),
      !data && jsx.jsx("p", { className: "globe-loading", role: "status", children: "Carregando o globo…" }),
      data && jsx.jsxs("div", { role: "group", "aria-label": "Zoom do globo", className: "globe-controls", children: [
        jsx.jsx("button", { type: "button", "aria-label": "Aproximar globo", disabled: zoom >= 4, onClick: () => updateZoom(zoom * 1.35), children: "+" }),
        jsx.jsx("button", { type: "button", "aria-label": "Afastar globo", disabled: zoom <= 1, onClick: () => updateZoom(zoom / 1.35), children: "−" }),
        jsx.jsx("button", { type: "button", "aria-label": "Voltar à vista inicial", onClick: reset, children: "↺" }),
      ] }),
    ] }),
    jsx.jsx("p", { className: "globe-help", children: "Arraste para girar, use dois dedos para aproximar ou escolha um lugar abaixo." }),
    jsx.jsxs("div", { className: "globe-pickers", children: [
      jsx.jsxs("label", { children: ["Continente", jsx.jsxs("select", {
        "aria-label": "Continente", value: place?.region ?? "", disabled: !data, onChange: event => choose(event.target.value, undefined, true),
        children: [jsx.jsx("option", { value: "", children: "Escolher continente" }), ...continents.map(item => jsx.jsx("option", { value: item.id, children: item.nome }, item.id))],
      })] }),
      countries.length > 0 && jsx.jsxs("label", { children: ["País", jsx.jsxs("select", {
        "aria-label": "País", value: country?.id ?? "", onChange: event => choose(region.id, event.target.value || undefined, true),
        children: [jsx.jsx("option", { value: "", children: "Escolher país" }), ...countries.map(item => jsx.jsx("option", { value: item.id, children: item.nome }, item.id))],
      })] }),
    ] }),
    region && jsx.jsxs("div", { className: "globe-destination", children: [
      jsx.jsx("strong", { "aria-live": "polite", children: country?.nome ?? region.nome }),
      country && unlocked.includes(region.id)
        ? jsx.jsx(Link, { className: "button primary", to: `/paises/${region.id}/${country.id}`, children: "Abrir ficha do país" })
        : jsx.jsx("button", { type: "button", className: "button primary", onClick: () => onSelect(region.id), children: unlocked.includes(region.id) ? "Abrir ficha do continente" : "Ver como descobrir o continente" }),
    ] }),
  ] });
}
