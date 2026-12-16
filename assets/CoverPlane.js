import { j as jsx, r as React } from "./index-zxHCLM7o.js";

// Coordenadas percentuais da capa. Cada lado tem três pontos de partida.
const routes = [
  [-9,14, 24,7, 67,23, 109,10],
  [-9,49, 18,46, 1,4, 64,-9],
  [-9,85, 28,105, 70,82, 109,96],
  [109,17, 82,6, 36,24, -9,12],
  [109,54, 77,51, 102,7, 33,-9],
  [109,81, 76,111, 39,85, -9,98],
  [18,-9, 4,35, 80,1, 109,22],
  [50,-9, 42,19, 18,7, -9,24],
  [82,-9, 89,34, 15,1, -9,20],
  [12,109, 2,65, 16,28, -9,16],
  [51,109, 43,84, 88,105, 109,74],
  [88,109, 102,60, 83,41, 109,25],
];

function randomFlight(route,width,height) {
  const jitter = range => (Math.random()*2-1)*range;
  const points = route.map((v,i) => {
    const endpoint=i<2||i>=6;
    if(endpoint && (v<0||v>100))return v;
    const range=endpoint ? (i<2 ? 7 : 15) : 22;
    const bound=endpoint ? 5 : 1;
    return Math.min(100-bound,Math.max(bound,v+jitter(range)));
  });
  // Em alguns voos o avião atravessa a página, em outros acompanha a borda.
  if(Math.random()<.45){
    const axis=points[6]<0||points[6]>100?7:6;
    points[axis]=12+76*Math.random();
    points[axis-2]=(points[axis-2]+points[axis])/2;
  }
  return points.map((v,i)=>v*(i%2?height:width)/100);
}

export default function CoverPlane() {
  const plane = React.useRef(null);
  const icon = React.useRef(null);
  const trail = React.useRef(null);

  React.useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let flight = 0;
    let previousSide;
    let bag = [];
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
      // Each edge gets one turn per group of four, even on narrow screens.
      if (!bag.length) bag = [0,1,2,3];
      const choices = bag.filter(side=>side!==previousSide && (flight>0 || side!==2));
      const side = choices[Math.floor(Math.random()*choices.length)];
      previousSide=side;
      bag.splice(bag.indexOf(side),1);
      const rect=sky.getBoundingClientRect();
      const avoid=Array.from(sky.parentElement.querySelectorAll(".cover-sketch, .ink-title, .launch-row"),el=>el.getBoundingClientRect());
      // Reserve space for the moving icon and its glow.
      const scale = Math.max(.78, Math.min(1.2, width / 600));
      const margin=26*scale+12;
      function clear(points){
        const [x0,y0,x1,y1,x2,y2,x3,y3]=points;
        for(let i=0;i<=100;i++){
          const t=i/100,u=1-t;
          const x=rect.left+u**3*x0+3*u*u*t*x1+3*u*t*t*x2+t**3*x3;
          const y=rect.top+u**3*y0+3*u*u*t*y1+3*u*t*t*y2+t**3*y3;
          if(avoid.some(b=>x>b.left-margin&&x<b.right+margin&&y>b.top-margin&&y<b.bottom+margin))return false;
        }
        return true;
      }
      let points;
      for(let n=0;n<24;n++){
        const route=routes[side*3+Math.floor(Math.random()*3)];
        const candidate=randomFlight(route,width,height);
        if(side!==2 && candidate[1]<height*.3)continue;
        if(clear(candidate)){points=candidate;break}
      }
      if(!points){
        // Fit a curve on the chosen side, outside the title and sketch bounds.
        const bottom=Math.min(height-8,Math.max(...avoid.map(b=>b.bottom))-rect.top+margin+4);
        const top=Math.min(...avoid.map(b=>b.top))-rect.top-margin-4;
        const y=()=>bottom+Math.random()*(height-bottom)*.84;
        const right=Math.random()<.5;
        if(side===2 || side===3){
          const x=width*(.16+Math.random()*.68);
          const edge=side===2?-48:height+48;
          const far=side===2?top:bottom;
          const bend=right?width+48:-48;
          points=[x,edge,x,far,bend*.7+x*.3,far,bend,far+(edge-far)*.22];
        }else{
          const start=side===0?-48:width+48;
          points=[start,y(),width*(side===0?.26:.74),y(),width*(side===0?.74:.26),y(),width-start,y()];
        }
      }
      // Sample the curve once, then reuse arc lengths for the plane and trail.
      const [x0,y0,x1,y1,x2,y2,x3,y3]=points;
      const curve=[];
      let length=0;
      for(let i=0;i<=128;i++){
        const t=i/128,u=1-t;
        const x=u**3*x0+3*u*u*t*x1+3*u*t*t*x2+t**3*x3;
        const y=u**3*y0+3*u*u*t*y1+3*u*t*t*y2+t**3*y3;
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
        return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
      }
      const facing = points[6] > points[0] ? 1 : -1;
      let previousAngle;
      const upright = [];
      const flightProgress = t => t - .035 * Math.sin(2 * Math.PI * t);
      // Pick the artwork once per crossing, even when the sky changes mid-flight.
      const clock = sky.parentElement.querySelector(".star-layer")?.getAnimations()
        .find(animation => animation.animationName === "night-stars");
      const phase = (clock?.currentTime ?? 0) % 60000;
      plane.current.dataset.period = phase >= 22200 && phase < 52500 ? "night" : "day";
      plane.current.dataset.variant = flight++ % 2 ? "alternate" : "star";
      const frames = Array.from({ length: 101 }, (_, index) => {
        const t = index / 100;
        // Speed up through the middle of the arc. The trail uses the same clock.
        const distance = length * flightProgress(t);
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
      const speed = Math.max(110,width*.21) * (.83 + Math.random()*.37);
      const duration = Math.min(6400,Math.max(3200,length / speed * 1000));
      animations.push(plane.current.animate(frames, { duration, fill: "both" }));
      animations.push(icon.current.animate(upright, { duration, fill: "both" }));
      [...trail.current.children].forEach((spark, index) => {
        const fraction = (index + 1) / (trail.current.children.length + 1);
        const point = position(flightProgress(fraction) * length);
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
