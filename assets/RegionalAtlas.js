import {r as React, L as Link, a as asset} from './index-zxHCLM7o.js';
import {GuideImage} from "./GuideImage.js";
import {feature,geoOrthographic,geoPath} from '../vendor/globo-geo.js';
const h=React.createElement;
const views={america:[-84,12,176],africa:[20,2,258],europa:[16,53,420],asia:[87,42,195],oceania:[151,-22,310]};
let request;
function shapes(){
  request??=fetch(asset("content/globo-geografia.json")).then(r=>r.json()).then(t=>feature(t,t.objects.world).features).catch(err=>{request=null;throw err});
  return request;
}
function useShapes(){
  const [data,load]=React.useState(null);
  React.useEffect(()=>{let active=true;shapes().then(d=>active&&load(d)).catch(()=>active&&load([]));return ()=>{active=false}},[]);
  return data;
}

export function CountryLocation({place,country}){
  const data=useShapes();
  const frame=React.useRef(null);
  const controls=React.useRef(null);
  const map=React.useMemo(()=>{
    const target=data?.find(f=>f.properties.id===country.id);
    if(!target || !views[place.id])return null;
    const canada=country.id==='CAN';
    const [lng,lat,z]=canada?[-99,23,171]:views[place.id];
    const projection=geoOrthographic().rotate([-lng,-lat]).translate([300,178]).scale(z).precision(.18);
    const draw=geoPath(projection);
    const center=target.properties.center;
    if(!draw({type:'Point',coordinates:center}))projection.rotate([-center[0],-center[1]]);
    const [x,y]=projection(center);
    const outline=draw(target);
    // Inclui todas as ilhas do país na vista inicial.
    const [[left,top],[right,bottom]]=draw.bounds(target);
    const width=right-left,height=bottom-top;
    const scale=outline?Math.min(54,450/width,225/height):12;
    const home=outline?[(left+right)/2,(top+bottom)/2,scale]:[x,y,scale];
    const k=Math.max(1,Math.abs(x-300)/275,Math.abs(y-178)/149,1/scale);
    const content=h('svg',{viewBox:'0 0 600 356',role:'img','aria-label':country.nome+' em destaque no mapa de '+place.nome},
      h('g',{fillRule:'evenodd'},data.filter(f=>f!==target).map((f,i)=>{
        const d=draw(f);
        return d?h('path',{key:i,d}):null;
      })),
      outline&&h('path',{className:'land chosen',d:outline,fillRule:'evenodd'}),
      h('g',{'data-pin':'',transform:'translate('+x+' '+y+')'},
        h('circle',{r:14,stroke:'#fff',strokeWidth:4,fill:'none'}),
        h('circle',{r:12,stroke:'#173d40',strokeWidth:2.5,fill:'none'}),
        h('circle',{r:6,stroke:'#173d40',strokeWidth:1.5,fill:'#ffce57'})));
    return {home,content,k,x,y,area:draw.area(target)};
  },[data,country.id,place.id]);
  React.useLayoutEffect(()=>{
    if(!map)return;
    const svg=frame.current.querySelector('svg'),pin=svg.querySelector('[data-pin]');
    const pointers=new Map(),clamp=(a,b,c)=>Math.max(b,Math.min(a,c));
    let cx,cy,zoom;
    function set(x,y,s){
      zoom=clamp(s,1/map.k,Math.max(8,map.home[2]*3));
      const w=300/zoom,h=178/zoom;
      const slack=Math.min(120,Math.max(0,(zoom-1/map.k)*60));
      cx=clamp(x,Math.min(map.home[0],300-300*map.k+w-slack),Math.max(map.home[0],300+300*map.k-w+slack));
      cy=clamp(y,Math.min(map.home[1],178-178*map.k+h-slack),Math.max(map.home[1],178+178*map.k-h+slack));
      svg.setAttribute('viewBox',[cx-w,cy-h,2*w,2*h].join(' '));
      pin.setAttribute('transform','translate('+map.x+' '+map.y+') scale('+1/zoom+')');
      pin.style.display=map.area*zoom*zoom<120?'':'none';
    }
    function change(factor,x=0,y=0,dx=0,dy=0){
      const s=clamp(zoom*factor,1/map.k,Math.max(8,map.home[2]*3));
      set(cx+x/zoom-(x+dx)/s,cy+y/zoom-(y+dy)/s,s);
    }
    function point(e){
      const r=svg.getBoundingClientRect();
      return [(e.clientX-r.left)*600/r.width-300,(e.clientY-r.top)*356/r.height-178];
    }
    function wheel(e){
      if(e.ctrlKey||e.metaKey)return;
      e.preventDefault();
      change(Math.exp(clamp(-e.deltaY*(e.deltaMode?16:1)*.002,-.5,.5)),...point(e));
    }
    function down(e){
      if(e.button!==0||pointers.size>=2)return;
      svg.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,point(e));
    }
    function move(e){
      if(!pointers.has(e.pointerId))return;
      const [x,y]=pointers.get(e.pointerId),[a,b]=point(e);
      pointers.set(e.pointerId,[a,b]);
      const other=[...pointers].find(([id])=>id!==e.pointerId);
      if(!other)return change(1,x,y,a-x,b-y);
      const [u,v]=other[1];
      change(Math.max(5,Math.hypot(a-u,b-v))/Math.max(5,Math.hypot(x-u,y-v)),(x+u)/2,(y+v)/2,(a-x)/2,(b-y)/2);
    }
    const end=e=>pointers.delete(e.pointerId);
    const events={pointerdown:down,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end,wheel,dblclick:e=>change(1.8,...point(e))};
    for(const [type,fn] of Object.entries(events))svg.addEventListener(type,fn,{passive:false});
    controls.current={home:()=>set(...map.home),all:()=>set(300,178,1/map.k),change};
    set(...map.home);
    return ()=>{for(const [type,fn] of Object.entries(events))svg.removeEventListener(type,fn);controls.current=null};
  },[map]);
  return h('figure',{className:'country-location'},
    h('figcaption',null,country.nome+' · '+place.nome),
    h('div',{className:'regional-globe',ref:frame},map?.content||(data?
      h(GuideImage,{src:asset('images/guide-maps/'+country.id+'.svg'),alt:'Localização de '+country.nome}):
      h('p',{role:'status'},'Abrindo o mapa…'))),
    map&&h('div',{className:'location-tools'},
      h('button',{type:'button','aria-label':'Afastar mapa',onClick:()=>controls.current.change(.6)},'−'),
      h('button',{type:'button',onClick:()=>controls.current.home()},'País'),
      h('button',{type:'button',onClick:()=>controls.current.all()},'Continente'),
      h('button',{type:'button','aria-label':'Ampliar localização',onClick:()=>controls.current.change(1.65)},'+')));
}

export function Region({place,filtered,suffix}){
  const [selected,set]=React.useState(''),data=useShapes();
  const paths=React.useMemo(()=>{
    if(!data || !views[place.id])return [];
    const [lng,lat,z]=views[place.id];
    const projection=geoOrthographic().rotate([-lng,-lat]).translate([300,178]).scale(z).precision(.6);
    const draw=geoPath(projection);
    const paths=data.map(f=>[f.properties.id,draw(f)]).filter(([,path])=>path);
    // O polígono do Vaticano pode desaparecer na simplificação do mapa.
    if(place.id==='europa' && !paths.some(([id])=>id==='VAT')){
      const center=data.find(f=>f.properties.id==='VAT')?.properties.center;
      if(center){
        const [x,y]=projection(center);
        paths.push(['VAT',`M${x-5},${y}a5,5 0 1,0 10,0a5,5 0 1,0 -10,0Z`]);
      }
    }
    return paths;
  },[data,place]);
  const list=new Map(filtered.map(o=>[o.id,o]));
  const country=list.get(selected)??(filtered.length===1?filtered[0]:null);
  if(!views[place.id])return null;
  return h('section',{className:'regional','aria-label':'Mapa regional'},
    h('div',{className:'regional-globe'},data?.length?h('svg',{viewBox:'0 0 600 356',role:'group','aria-label':'Escolha um país ou use a busca'},
    paths.map(([id,d],index)=>{
      const p=list.get(id);
      return h('path',{key:id+'-'+index,d,fillRule:'evenodd',className:p?'land'+(id===country?.id?' chosen':''):'neighbor',
        role:p?"button":undefined,"aria-pressed":p?id===country?.id:undefined,tabIndex:p?0:undefined,"aria-label":p?.nome,onKeyDown:p?e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();set(id);requestAnimationFrame(()=>document.querySelector(".country-tip a")?.focus())}}:undefined,onClick:p?()=>set(id):undefined},h('title',null,p?.nome||''));})):h('p',null,data?'Mapa indisponível. Use a lista abaixo.':'Abrindo o mapa…')),
    h('div',{className:'country-tip','aria-live':'polite'},country?h(React.Fragment,null,
      h('img',{width:56,src:asset('images/flags/'+country.id+'.svg'),alt:''}),
      h('h2',null,country.nome),country.capital?.valor&&h('p',null,'Capital · '+country.capital.valor),
      h(Link,{className:'button primary',to:'/paises/'+place.id+'/'+country.id+suffix},'Abrir ficha →')):
      h(React.Fragment,null,h('h2',null,'Para onde vamos?'),h('p',null,'Toque em um país colorido. A lista abaixo inclui também as ilhas e os países menores.'))));
}
