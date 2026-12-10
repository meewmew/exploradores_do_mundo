import { j as jsx, r as React } from "./index-zxHCLM7o.js";

const routes = [
  "M-28 86 C120 4 340 10 628 78",
  "M-28 45 C135 128 330 104 628 24",
  "M-28 106 C95 115 110 22 250 34 S460 112 628 63",
  "M628 96 C500 16 398 12 304 50 S99 109-28 53",
  "M628 30 C476 94 388 126 261 84 S114 7-28 62",
  "M-28 116 C105 116 146 105 222 50 S445 20 628 20",
  "M628 15 C552 15 523 24 449 74 S195 112-28 108",
  "M-28 64 C56 2 129 4 215 60 S384 126 459 63 S548 3 628 55",
  "M628 118 C550 118 492 88 433 33 S253 4 193 64 S65 115-28 94",
  "M-28 31 C75 31 134 67 209 73 S359 36 439 29 S579 47 628 99",
];

export default function CoverPlane() {
  const track = React.useRef(null);
  const plane = React.useRef(null);
  const trail = React.useRef(null);

  React.useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let previous;
    let bag = [];
    let animations = [];
    function stop() {
      clearTimeout(timer);
      animations.forEach(animation => animation.cancel());
      animations = [];
    }
    function fly() {
      stop();
      if (motion.matches) return;
      if (!bag.length) bag = [...routes];
      const eligible = bag.filter(route => route !== previous);
      const route = eligible[Math.floor(Math.random() * eligible.length)];
      bag.splice(bag.indexOf(route), 1);
      previous = route;
      const path = track.current;
      path.setAttribute("d", route);
      const length = path.getTotalLength();
      const facing = path.getPointAtLength(length).x > path.getPointAtLength(0).x ? 1 : -1;
      const frames = Array.from({ length: 41 }, (_, index) => {
        const distance = length * index / 40;
        const point = path.getPointAtLength(distance);
        const before = path.getPointAtLength(Math.max(0, distance - 1));
        const after = path.getPointAtLength(Math.min(length, distance + 1));
        // Mirror leftward flights so the angle never crosses the ±180° seam.
        const angle = Math.atan2(facing * (after.y - before.y), facing * (after.x - before.x)) * 180 / Math.PI;
        return { transform: `translate(${point.x}px,${point.y}px) rotate(${angle}deg) scaleX(${facing})` };
      });
      const duration = 4700;
      animations.push(plane.current.animate(frames, { duration, fill: "both" }));
      [...trail.current.children].forEach((spark, index) => {
        const fraction = (index + 1) / (trail.current.children.length + 1);
        const point = path.getPointAtLength(fraction * length);
        const offset = index % 2 ? -8 : 8;
        animations.push(spark.animate([
          { transform: `translate(${point.x}px,${point.y}px) scale(.55)`, opacity: 0 },
          { transform: `translate(${point.x}px,${point.y + offset / 2}px) scale(1)`, opacity: 1, offset: .2 },
          { transform: `translate(${point.x}px,${point.y + offset}px) scale(.65)`, opacity: 0 },
        ], { duration: 900, delay: duration * fraction, fill: "both" }));
      });
      timer = setTimeout(fly, 6200);
    }
    fly();
    motion.addEventListener("change", fly);
    return () => { stop(); motion.removeEventListener("change", fly); };
  }, []);

  return jsx.jsxs("svg", {className:"cover-plane",viewBox:"0 0 600 130","aria-hidden":true,children:[
    jsx.jsx("path", {ref:track,fill:"none",stroke:"none"}),
    jsx.jsx("g", {ref:trail,children:Array.from({length:19},(_,index)=>
      jsx.jsx("path",{className:"cover-plane-spark",d:"M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z"},index))}),
    jsx.jsxs("g", {ref:plane,className:"cover-plane-body",children:[
      jsx.jsx("path",{d:"M-19-10 18 0-16 10-8 1Z"}),
      jsx.jsx("path",{d:"m-16 10 8-9 26-1z"}),
    ]}),
  ]});
}
