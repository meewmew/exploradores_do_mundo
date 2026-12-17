import CoverSketches from "./CoverSketches.js?v=fauna";
import {r as React} from "./index-zxHCLM7o.js";
import {maps} from "./CoverMaps.js";

const h = React.createElement;
const MAP = 1, SCOPE = 2, STAR = 3;
const sceneNames = ["Mapa de cobertor", "De olho na Lua", "Abraço de estrela"];
const group = (svg, transform = "", name = "") =>
  `<g${transform ? ' transform="'+transform+'"' : ''}${name ? ' class="'+name+'"' : ''}>${svg}</g>`;
const svgProps = 'stroke-linecap="round" stroke-linejoin="round"';
const ink='#303254',yel='#ffe49a',cream='#fffae5',pink='#ffbad9',lilac='#c7b3fb',water='#9fd9ec',green='#9ed398',shoe='#e49a59';
const p=(d,f='none',s=ink,w=3)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',g=group,e=(x,y,a,b,f,s='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',line=(d,w=2,c=ink)=>p(d,'none',c,w);
function star(x,y,z,c=yel,ang=0){
 return g(p('M-2-24Q0-29 3-23L9-9 23-7Q29-6 23-1L13 7 16 22Q17 27 11 24L-1 17 -15 24Q-20 26-18 20L-14 5 -25-5Q-28-9-22-9L-8-10Z',c,ink,2.5)+line('M-11 13l5-5m-6 10 6-6M2-13l2 5',1.5,'#b77a5d'),'translate('+x+' '+y+') rotate('+ang+') scale('+z+')')
}
function moon(n){
 const b=p('M62 9C39 5 13 21 12 49C10 77 38 98 65 90Q85 85 94 65C59 76 36 37 62 9Z',cream,ink,3.3)+p('M16 47Q22 88 79 80Q60 96 36 84Q15 72 16 47','#f6d595','none')+line('M21 37l4-5m-3 10 4-5M54 84l4-4m1 4 3-3',1.7,'#c59570');
 const eyes=n===1?line('M22 50q4 7 9 1m7 1q4 6 9 1m-23 0-2 2m22 1 2 2',2.8):n===2?e(27,50,3.1,4.9,ink)+line('M38 52l7-3m-7 3 7 2',2.8):line('M22 51q5-8 10 0m6 0q4-7 8 0',2.9);
 return '<svg viewBox="0 0 100 100" '+svgProps+'>'+g(b+eyes+e(23,60,4,2.5,'#fdadbf')+e(49,60,4,2.5,'#fdadbf')+line('M32 60q4 6 8 0',2.3)+(n===1?star(31,22,.41,pink,-13):n===2?p('M29 23Q11 30 16 13Q20 7 30 18Q40 1 44 13Q48 25 29 23',lilac,ink,2.5)+e(30,21,5,5,pink,ink):line('M60 11q7 9 11 22',2.1,cream)+g(star(72,39,.46,pink,10),'','dangle')),'','luna')+'</svg>'
}
// The brim is centred on the globe, independently of the expression.
function brim(fill, seam){
 return p('M-65-81C-112-85-111-68-77-62Q0-49 77-62C111-68 112-85 65-81Q0-70-65-81Z',fill)+
   line('M-88-73l15 3m-8 2 11 2',2,seam);
}
const flowerHat=p('M-64-79C-61-117-35-129 0-129S61-117 64-79Z','var(--accent-custom,#c7b3fb)')+
  p('M-62-94Q0-83 62-94L65-79Q0-66-65-79Z','var(--accent-ink-custom,#9b7bd1)')+
  brim('var(--accent-custom,#c7b3fb)','var(--accent-ink-custom,#7257a0)')+line('M-48-107Q-39-118-24-119',2,'var(--accent-ink-custom,#7257a0)')+
  g(p('M38-82Q11-105 9-92T37-78L50-64 52-72 61-75 45-81Q78-79 70-93T38-82','var(--bg-paper,#ffbad9)',ink,2.4)+e(39,-81,6,6,'var(--bg-paper,#ffbad9)',ink),'','hat-bow');
const world=p('M-100 0C-103-56-58-99 1-100C60-102 102-58 100 1C99 57 56 100-1 99C-59 97-98 60-100 0Z',water,ink,3.8)+p('M-98-10Q-95-57-59-78L-19-81 -10-65 -26-48 -50-46 -55-28 -70-24 -62-7 -44 6 -50 20 -73 6 -81-6Z M-47 16L-27 24 -21 34 -4 40 -16 57 -25 58 -38 80 -46 61 -44 49 -56 31Z M57-79Q87-57 96-23L73-32 66-45 51-44 43-54Z M69-10L97-5Q98 27 76 59L63 45 67 31 51 22 54 3Z',green,'#3f7260',2.4)+line('M-82-36l5-7m-4 14 8-12m6 7 5-7M72 6l7-8m-3 13 8-10M-43 30l5-6m-2 11 6-8',2,'#5b966a')+line('M-85 18l4-6m-1 14 6-9m56-50 5-7m0 7 4-5M34 44l5-6m1 8 4-6',2,'#589ebb');
const cheeks=line('M-42 7l7-4m-1 7 7-4M30 6l7-4m-1 8 7-4',3.6,'#e88987');
const smile=line('M-10 12Q1 24 12 10',3.6);
function pair(fn){return [1,-1].map(i=>g(fn(i),'scale('+i+' 1)')).join('')}
// The same hiking boot in side and three-quarter views.
const bootTrim=d=>profileArt(p(d,'var(--accent-custom,#c7b3fb)',ink,2.4),p(d,'var(--accent-custom,#79c7a3)',ink,2.4));
const standing=pair(()=>
  line('M-34 80l-7 36',6)+
  p('M-53 108L-30 111L-28 130Q-46 134-80 130Q-82 118-68 116Q-56 116-53 108Z',shoe)+
  p('M-80 129Q-79 116-68 116Q-62 119-62 130Z','#ffcb83',ink,2)+
  bootTrim('M-53 104L-30 106Q-27 107-29 114L-54 112Q-57 111-53 104Z')+
  line('M-54 115l8 7m-9-1 10-6',2.8,cream)+
  e(-35,122,3.2,3.2,yel,ink,1.6)+
  p('M-81 128Q-55 131-28 128Q-25 135-30 137H-75Q-83 137-81 128Z',cream,ink,2.8)+
  line('M-68 137v-3m10 3v-3m20 3v-3',1.9)
);
const boots=pair(()=>g(
  p('M-68 82Q-57 74-41 85Q-34 94-36 116Q-40 133-63 131L-78 116Z',shoe)+
  bootTrim('M-48 81L-37 85Q-34 91-39 96L-54 91Z')+
  line('M-52 98l9 6m-9 0 9-7',2.6,cream)+
  p('M-82 104C-83 77-54 72-51 97L-50 116C-49 135-75 137-80 121Z',cream,ink,2.8)+
  p('M-77 102Q-77 85-67 86Q-56 86-56 100L-55 117Q-56 127-65 126Q-75 126-76 115Z','#e9a957',ink,1.9)+
  line('M-74 98l8 4 8-4m-16 10 8 4 8-4m-13 11h11',2.3,'#975735'),
  'rotate(-18 -60 105)'
));

const explorerHat=p('M-65-79L-50-116Q-44-134-21-124Q0-113 21-124Q44-134 50-116L65-79Z','var(--accent-custom,#f6be61)')+
  p('M-60-94Q0-83 60-94L65-79Q0-66-65-79Z','var(--accent-ink-custom,#538e76)')+
  brim('var(--accent-custom,#ffd179)','var(--accent-ink-custom,#b5783b)')+line('M21-113q13-9 18 0',2,'var(--accent-ink-custom,#b5783b)')+
  p('M30-85l8-5 7 7-7 8-8-5Z',yel,ink,2);

function profileArt(girl,boy){
 return g(girl,'','for-girl')+g(boy,'','for-boy')
}
const hat=profileArt(flowerHat,explorerHat);
const pocketX=106, pocketY=39;
// A alça dobra na borda do globo. A costura acompanha a curva até a bolsa.
const strapPath='M-98-24Q-84 25-5 45Q42 58 89 42';
function leather(path){
 return line(path,12)+line(path,7.5,'#aa5932')+
   g(line(path,5,'#df9251'),'translate(0 -1)')+
   `<path d="${path}" fill="none" stroke="#ffe0a2" stroke-width="1.25" stroke-dasharray="3.2 3.8"/>`;
}
const slider=g(
 p('M-4-8H4Q7-8 7-5V5Q7 8 4 8H-4Q-7 8-7 5V-5Q-7-8-4-8Z','#e7a342',ink,2)+
 p('M-4-5H4V5H-4Z','#99512e',ink,1.4)+
 line('M-7 0H7',6,'#d88748')+line('M0-6V6',3.4,'#ffe194')+
 line('M-4-6H1',1.3,cream),'translate(-75 10) rotate(45)');
const strap=g(line('M-94-19Q-80 29-5 49Q39 62 83 47',12,'#263350'),'','strap-shadow')+
 leather(strapPath)+
 p('M-103-22Q-106-32-95-39L-89-41Q-92-31-91-25L-89-19','#aa5932',ink,2.6)+
 p('M-102-24Q-101-32-92-36L-93-29Q-99-28-102-24','#f6b66b','none')+
 line('M-100-24Q-98-27-93-28',1.8,'#7b412e')+slider;
const rearStrap=leather('M87-32Q114-9 122 40');
const bagPosition=`translate(${pocketX} ${pocketY})`;
const bagBack=strap+g(p('M-28 4V-1Q-28-8-20-8H20Q28-8 28-1V4Z','#975634'),bagPosition);
const bagFront=g(
  p('M-28 0H28V37Q28 46 19 46H-19Q-28 46-28 37Z',shoe)+
  p('M-29 0H29V12Q0 29-29 12Z','#f8c579')+
  line('M-21 30v7h42v-7',1.8,'#ad6138')+
  p('M-5 14H5V25Q0 29-5 25Z','#ba6b37',ink,2)+e(0,20,2.6,2.6,yel),
  bagPosition,'satchel');
const paperArea=(x,width,art)=>`<svg x="${x}" y="28" width="${width}" height="80" viewBox="${x} 28 ${width} 80" overflow="hidden">${art}</svg>`;
function travelMap(index){
 const [drawing,continent,country]=maps[index];
 const geography=g(drawing,'translate(-246 -126) scale(.90)');
 const words=`<g font-family="Nunito,sans-serif" text-anchor="middle" fill="#473529" stroke="none">
   <text x="48" y="58" font-size="${country.length>7?9:11}" font-weight="900">${country}</text>
   <text x="48" y="78" font-size="9.5" font-weight="750">${continent}</text>
 </g>`;
 const center=p('M-25 28L25 38V105L-25 95Z','#f8ebc5',ink,2.3)+paperArea(-25,50,geography);
 const left=p('M-75 38L-25 28V95L-75 105Z',cream,ink,2.3);
 const right=p('M25 38L75 28V95L25 105Z',cream,ink,2.3);
 const paper=center+g(left+g(paperArea(-75,50,geography),'','map-print'),'','wing-left')+g(right+g(words,'','map-print'),'','wing-right');
 const grip=p("M-4-9Q12-9 6-2Q13 2 6 5Q11 12-4 10C-16 6-14-7-4-9",cream);
 const arms=pair(side=>g(line("M-96 21Q-122 54-75 67",5),'',side===1?'sleeve left-arm':'sleeve right-arm'));
 const hands=pair(side=>g(grip,'translate(-75 67)',side===1?'grip left-hand':'grip right-hand'));
 return arms+g(paper,'','paper')+bagFront+hands;
}
function sprite(n,night,index=0){
 const sleep=night&&n!==SCOPE;
 let face=cheeks+smile+(sleep?line('M-30-9q9 12 18 0m24 0q8 12 18-1',4):g(e(-21,-10,5,9,ink)+e(21,-10,5,9,ink),'','blink'));
 let body=world+face+hat;
 let arms=n===MAP?travelMap(index):'';
 if(n===SCOPE){
 const tube=p('M-5-9H38V9H-5Z','#287584')
  +p('M21-14H69V14H21Z','#efa13b')+p('M23 6H60V12H23Z','#ce692e','none')
  +p('M61-19H115V19H61Z','#ffca51')+p('M63 8H104V17H63Z','#ed8c30','none')
  +p('M104-22H119V22H104Z','#266779')+e(119,0,9,22,'#20b9cd',ink,3)
  +p('M113 1Q114-17 119-20Q123-18 125-9Z','#92f4f1','none')
  +line('M119-13l-2 10',2.5,cream)+line('M3-4h9m21-5h18m21-4h21',2,cream);
 body=world+g(hat,'translate(0 -9)')+g(cheeks+smile+line('M-28-11l11 4-12 4',4),'translate(12 -7) rotate(-13)')+line('M-98 18Q-128 45-104 76',5)+p('M-111 70Q-100 64-95 72Q-87 85-96 82Q-98 91-104 85Q-112 90-114 80Q-115 74-111 70',cream);
 arms=g(g(tube,'translate(29 -24) rotate(-19) scale(.9)')+line('M94 24Q126 2 94-32',5)+g(p('M80-44C66-58 82-64 85-56Q89-66 95-57Q104-59 100-46Q91-37 80-44',cream),'translate(4 14)'),'','look');
 }
 if(n===STAR){
 body=world+g(face,'translate(0 -16) rotate(7)')+hat;
 arms=star(2,63,1.87,yel,-8)+e(-7,56,3,4,ink)+e(10,53,3,4,ink)+line('M-2 63q6 6 11-2',2.5)+pair(()=>line('M-96 24Q-91 72-32 68',6)+p('M-39 66Q-38 54-24 56Q-14 54-18 62Q-9 65-19 70Q-13 79-32 77Z',cream,ink,2.6));
 }
 const figure=rearStrap+body+bagBack+(n===MAP?'':bagFront)+arms;
 return '<svg viewBox="0 0 520 310" '+svgProps+'>'+g(line('M-89 141q88 5 175 0m-139 6h29m56 0h19',2.5,night?'#8270a9':'#c3b0cb')+(sleep&&n===MAP?boots:sleep?'':standing)+g(figure,'',sleep?'breathe':'float')+(sleep&&n!==MAP?boots:''),'translate(260 153)')+'</svg>'+(sleep?'<svg viewBox="0 0 520 310" class="zzz" font-family="Fredoka,sans-serif" fill="#fff6ee"><text x="363" y="80" font-size="20">z</text><text x="379" y="61" font-size="25">z</text></svg>':'')
}

export const companion = sprite(MAP,false);

export function CoverMoon({scene}) {
 return h("span",{className:"cover-moon",dangerouslySetInnerHTML:{__html:moon(scene)}});
}

function clamp(t){return Math.min(1, Math.max(0,t))}
function ease(t){return t*t*(3-2*t)}
function foldMap(root,progress){
 const fold=ease(clamp(progress/.36));
 const tuck=ease(clamp((progress-.32)/.19));
 const carry=ease(clamp((progress-.48)/.29));
 const lower=ease(clamp((progress-.77)/.20));
 const width=1-2*fold;
 // Fold in the two wings, then carry the packet over the rim before lowering it.
 const x=pocketX*carry;
 const lift=ease(clamp((carry-.18)/.36));
 const raisedTop=-7;
 const top=28+(raisedTop-28)*lift+(pocketY+3-raisedTop)*lower;
 const sx=1-.18*tuck, sy=1-.52*tuck;
 root.querySelectorAll(".wing-left").forEach(node=>node.setAttribute("transform",`translate(-25 0) scale(${width} 1) translate(25 0)`));
 root.querySelectorAll(".wing-right").forEach(node=>node.setAttribute("transform",`translate(25 0) scale(${width} 1) translate(-25 0)`));
 root.querySelectorAll(".map-print").forEach(node=>node.setAttribute("visibility",width>0?"visible":"hidden"));
 root.querySelectorAll(".paper").forEach(node=>node.setAttribute("transform",`translate(${x} ${top}) scale(${sx} ${sy}) translate(0 -28)`));
 // The hand on the left releases the fold. The other follows the paper to the pocket.
 const edge=(25+50*Math.max(0,width))*sx;
 const hold=28+(39-9*fold)*sy;
 const release=ease(clamp((progress-.48)/.22));
 function pose(side, reach, wrist, bend, elbow=122){
   root.querySelectorAll("."+side+"-arm path").forEach(node=>node.setAttribute("d",`M-96 21Q${-elbow} ${bend} ${-reach} ${wrist}`));
   root.querySelectorAll("."+side+"-hand").forEach(node=>node.setAttribute("transform",`translate(${-reach} ${wrist})`));
 }
 pose("left",edge+(89-edge)*release,hold+(68-hold)*release,54+28*(fold-release));
 pose("right",x+edge-18*lower,top+hold-28-19*lower,54+28*fold-48*carry-12*lower,122+26*carry);
}

export default function CapaTerra({scene,advance,mapIndex,fallAsleep}) {
 const art=React.useRef(null);
 const busy=React.useRef(false);
 const frame=React.useRef(null);
 const day=React.useMemo(()=>({__html:sprite(scene,false,mapIndex)}),[scene,mapIndex]);
 const night=React.useMemo(()=>({__html:sprite(scene,true,mapIndex)}),[scene,mapIndex]);
 const next=React.useCallback(()=>{
   if(busy.current)return;
   if(scene!==MAP || matchMedia("(prefers-reduced-motion: reduce)").matches){
     advance();
     return;
   }
   busy.current=true;
   const start=performance.now();
   function step(now){
     const progress=clamp((now-start)/920);
     foldMap(art.current,progress);
     if(progress<1) frame.current=requestAnimationFrame(step);
     else advance();
   }
   frame.current=requestAnimationFrame(step);
 },[scene,advance]);
 // Sync with the sky even when the tab is suspended. Enter sleep once per
 // night, independently of the scene buttons and the daytime timer.
 const [resting,setResting]=React.useState(false);
 React.useEffect(()=>{
   const motion=matchMedia("(prefers-reduced-motion: reduce)");
   let timer, lastNight=-1;
   function sync(){
     clearTimeout(timer);
     const sky=art.current.closest(".journal")?.querySelector(".star-layer");
     const cycle=sky?.getAnimations?.().find(a=>a.animationName==="night-stars");
     if(motion.matches || !cycle){setResting(true);lastNight=-1;return}
     const elapsed=cycle.currentTime ?? 0;
     const ms=elapsed%60000, minute=Math.floor(elapsed/60000);
     setResting(ms>=14500 && ms<58500);
     if(ms>=58500 && lastNight===minute){
       lastNight=-1;
       if(!busy.current)advance();
     }
     if(ms>=25000 && ms<58500 && minute!==lastNight){
       lastNight=minute;
       cancelAnimationFrame(frame.current);
       busy.current=false;
       fallAsleep();
     }
     const boundary=[14500,25000,58500,60000].find(t=>t>ms);
     timer=setTimeout(sync,Math.ceil(boundary-ms)+16);
   }
   sync();
   const journal=art.current.closest(".journal");
   journal.addEventListener("skychange",sync);
   motion.addEventListener("change",sync);
   document.addEventListener("visibilitychange",sync);
   return ()=>{
     clearTimeout(timer);
     cancelAnimationFrame(frame.current);
     journal.removeEventListener("skychange",sync);
     motion.removeEventListener("change",sync);
     document.removeEventListener("visibilitychange",sync);
   };
 },[fallAsleep,advance]);
 React.useEffect(()=>{
   busy.current=false;
   if(resting)return;
   const timer=setTimeout(next,scene===STAR?10000:6500);
   return ()=>clearTimeout(timer);
 },[scene,next,resting]);
 return h("div",{className:"role-art", ref:art},
   h(CoverSketches),
   h("div",{className:"mundi-pair","data-scene":scene,"aria-hidden":true},
     h("div",{className:"mundi-day",dangerouslySetInnerHTML:day}),
     h("div",{className:"mundi-night",dangerouslySetInnerHTML:night})),
   h("button",{type:"button",className:"cover-map-swap",
     "aria-label":sceneNames[scene-1]+". Toque para mudar a cena do planeta",
     onClick:next})
 );
}

export function useCoverScene(){
 const [turn,setTurn]=React.useState(0);
 const advance=React.useCallback(()=>setTurn(i=>i+1),[]);
 const fallAsleep=React.useCallback(()=>setTurn(i=>i-i%3+STAR-1),[]);
 return {scene:1+turn%3,mapIndex:Math.floor(turn/3)%maps.length,advance,fallAsleep};
}
