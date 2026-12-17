import { j as jsx, r as React } from "./index-zxHCLM7o.js";

// Only the strip of sky above the title is reserved for flying. Try gentle
// glides in both directions and keep the one with room for the sun or moon.
function flightPath(sky, width, phase, flight) {
  const cover = sky.parentElement;
  const frame = sky.getBoundingClientRect();
  const title = cover.querySelector(".ink-title").getBoundingClientRect();
  const sun = cover.querySelector(".role-sun").getBoundingClientRect();
  const moon = cover.querySelector(".cover-moon").getBoundingClientRect();
  const bodies = [[sun.height, 9000], [moon.height, 39000]];
  const figure = cover.querySelector(".sky-figure").getBoundingClientRect();
  const bottom = Math.max(sun.bottom, moon.bottom);
  const scale = Math.min(Math.max(.78, Math.min(1.2, width / 600)), (title.top - bottom - 10) / 48);
  if (scale < .42) return null;
  const margin = 24 * scale + 5;
  const high = sun.top - frame.top + margin;
  const low = Math.max(high, title.top - frame.top - margin);
  const facing = flight % 2 ? -1 : 1;
  const span = width + 2 * margin;
  const speed = Math.max(110, width * .21);
  const duration = Math.min(6400, Math.max(3200, span / speed * 1000));
  const cycles = [1, .72, 1.18, .86][flight % 4];
  // Limit the slope on tall, narrow phones so the nose turns gradually.
  const amplitude = Math.min((low - high) / 2, span / (10 * cycles));
  const middle = low - amplitude;
  let best, bestScore = -Infinity;
  for (let option = 0; option < 12; option++) {
    const offset = (option + flight * 5) * Math.PI / 6;
    const path = t => ({
      x: facing > 0 ? span * t - margin : width + margin - span * t,
      y: middle + amplitude * Math.sin(2 * Math.PI * cycles * t + offset),
    });
    let score = 0;
    for (let step = 0; step <= 48; step++) {
      const t = step / 48;
      const {x,y} = path(t);
      const time = (phase + duration * t) % 60000;
      if (time > 21000 && time < 54600 &&
          x > figure.left - frame.left - margin && x < figure.right - frame.left + margin) {
        score -= Math.max(0, y + margin - (figure.top - frame.top));
      }
    }
    if (score > bestScore) { best = path; bestScore = score; }
    if (score === 0) break;
  }
  // Preserve a clear lane even when a flight meets both celestial bodies.
  // Apply this after arc-length interpolation, using the actual animation time.
  function avoidSky(point, t) {
    const time = (phase + duration * t) % 60000;
    let floor = high;
    for (const [size, offset] of bodies) {
      // Extend the track beyond both edges so the detour starts and ends smoothly.
      const elapsed = (time + offset + 13500) % 60000 - 13500;
      const center = elapsed / 33000 * (sun.width + size) - size / 2 + sun.left - frame.left;
      const distance = Math.abs(point.x - center);
      const safe = size / 2 + margin;
      const blend = Math.min(1, Math.max(0, (distance - safe) / Math.max(90, width * .22)));
      const weight = 1 - blend * blend * (3 - 2 * blend);
      floor = Math.max(floor, high + (bottom - frame.top + margin - high) * weight);
    }
    return { x: point.x, y: floor + (point.y - high) * (low - floor) / (low - high || 1) };
  }
  return { path: best, facing, duration, scale, avoidSky };
}

export default function CoverPlane() {
  const plane = React.useRef(null);
  const icon = React.useRef(null);
  const trail = React.useRef(null);

  React.useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let flight = 0;
    let animations = [];
    function stop() {
      clearTimeout(timer);
      animations.forEach(animation => animation.cancel());
      animations = [];
    }
    const sky = plane.current.parentElement;
    let size;
    function fly() {
      stop();
      const width = sky.clientWidth, height = sky.clientHeight;
      size = width + ":" + height;
      if (motion.matches || !width || !height) return;
      const clock = sky.parentElement.querySelector(".star-layer")?.getAnimations()
        .find(animation => animation.animationName === "night-stars");
      const phase = (clock?.currentTime ?? 0) % 60000;
      const route = flightPath(sky, width, phase, flight);
      if (!route) return;
      const {path, facing, duration, scale, avoidSky} = route;
      // Sample the curve once, then reuse arc lengths for the plane and trail.
      const curve=[];
      let length=0;
      for(let i=0;i<=128;i++){
        const {x,y}=path(i/128);
        if(i) length+=Math.hypot(x-curve[i-1].x,y-curve[i-1].y);
        curve.push({x,y,length});
      }
      function position(distance){
        let lo=0,hi=curve.length-1;
        while(hi-lo>1){
          const mid=(lo+hi)>>1;
          if(curve[mid].length<distance) lo=mid;
          else hi=mid;
        }
        const a=curve[lo],b=curve[hi];
        const t=(distance-a.length)/(b.length-a.length||1);
        return avoidSky({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t},distance/length);
      }
      let previousAngle;
      const upright = [];
      // Pick the artwork once per crossing, even when the sky changes mid-flight.
      plane.current.dataset.period = phase >= 22200 && phase < 52500 ? "night" : "day";
      plane.current.dataset.variant = flight++ % 2 ? "alternate" : "star";
      const frames = Array.from({ length: 101 }, (_, index) => {
        const t = index / 100;
        const distance = length * t;
        const point = position(distance);
        const before = position(Math.max(0, distance - 1));
        const after = position(Math.min(length, distance + 1));
        // Mantém a rotação contínua nas curvas.
        let angle = Math.atan2(facing * (after.y - before.y), facing * (after.x - before.x)) * 180 / Math.PI;
        if (previousAngle !== undefined) angle += 360 * Math.round((previousAngle-angle)/360);
        previousAngle = angle;
        upright.push({transform: `rotate(${-angle*facing*.78 + 10*Math.sin(t*Math.PI*5)}deg)`});
        return { transform: `translate(${point.x}px,${point.y}px) rotate(${angle}deg) scale(${scale * facing},${scale})` };
      });
      animations.push(plane.current.animate(frames, { duration, fill: "both" }));
      animations.push(icon.current.animate(upright, { duration, fill: "both" }));
      [...trail.current.children].forEach((spark, index) => {
        const fraction = (index + 1) / (trail.current.children.length + 1);
        const point = position(fraction * length);
        const offset = index % 2 ? -8 : 8;
        animations.push(spark.animate([
          { transform: `translate(${point.x}px,${point.y}px) scale(.55)`, opacity: 0 },
          { transform: `translate(${point.x}px,${point.y + offset / 2}px) scale(1)`, opacity: 1, offset: .2 },
          { transform: `translate(${point.x}px,${point.y + offset}px) scale(.65)`, opacity: 0 },
        ], { duration: 900, delay: duration * fraction, fill: "both" }));
      });
      timer = setTimeout(fly, duration + 1100 + Math.random()*2200);
    }
    fly();
    const observer = new ResizeObserver(() => {
      if (size !== sky.clientWidth + ":" + sky.clientHeight) {
        fly();
      }
    });
    observer.observe(sky);
    observer.observe(sky.parentElement.querySelector(".role-art"));
    motion.addEventListener("change", fly);
    return () => { observer.disconnect(); stop(); motion.removeEventListener("change", fly); };
  }, []);


  const art = (className,children) => jsx.jsx("svg",{
    className,viewBox:"-24 -24 48 48",width:48,height:48,children
  });
  return jsx.jsxs("div",{className:"cover-plane","aria-hidden":true,children:[
    jsx.jsx("div",{ref:trail,children:Array.from({length:19},(_,index)=>
      jsx.jsx("svg",{width:10,height:10,viewBox:"-5 -5 10 10",className:"cover-plane-spark",
        children:jsx.jsx("path",{d:"M0-4 1-1 4 0 1 1 0 4-1 1-4 0-1-1Z"})},index))}),
    jsx.jsxs("div",{ref:plane,className:"cover-flyer",children:[
      art("cover-plane-body",[
        jsx.jsx("path",{d:"M-19-10 18 0-16 10-8 1Z"},"top"),
        jsx.jsx("path",{d:"m-16 10 8-9 26-1z"},"fold")
      ]),
      jsx.jsxs("div",{className:"night-flyer",children:[
        jsx.jsx("div",{ref:icon,className:"star-pivot",children:art("star-core",[
          jsx.jsx("path",{className:"night-star",d:"M-3-17 Q0-23 3-17 L8-8 18-6 Q23-5 19 0 L12 7 13 16 Q14 21 9 19 L0 14-10 19 Q-15 21-13 14 L-12 7-19 0 Q-23-5-18-6 L-8-8Z"},"star"),
          jsx.jsx("path",{className:"night-heart",fill:"#ff78a9",stroke:"#83365e",d:"M0 18 C-6 14-20 4-20-6 C-20-18-6-21 0-11 C6-21 20-18 20-6 C20 4 6 14 0 18Z"},"heart"),
          jsx.jsx("path",{fill:"#fffbea",stroke:"none",d:"M-5-7 Q-4-3 0-2 Q-4-1-5 3 Q-6-1-10-2 Q-6-3-5-7Z"},"glint")
        ])})
      ]})
    ]})
  ]});
}
