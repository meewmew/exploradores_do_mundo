import { geographicName } from "./geographic-articles.js";
import{l as I,r as n,a as F,j as e,g as P,c as U,N as M,L as S}from"./index-zxHCLM7o.js";import{g as D,T as W}from"./terrain-DYDeGfHa.js";import{g as B,C as Q,viewerFile}from"./countryTerrain-DNKdkgLh.js";var G=I();const H=["ar:tap","ar:opening","ar:ready","ar:camera-denied","ar:camera-error","ar:marker-found","ar:marker-lost","ar:model-loaded","ar:model-error","ar:point-selected","ar:stopped"];function Y(i,m,f,r){if(!m||i.origin!==f||i.source!==m||!i.data||typeof i.data!="object")return null;const s=i.data;if(s.app!=="exploradores-ar"||s.version!==1||!H.includes(s.type)||s.payload!==void 0&&(!s.payload||typeof s.payload!="object"||Array.isArray(s.payload)))return null;const c=s.payload;return s.type==="ar:marker-found"&&(!c||c.continentId!==r||typeof c.stableMs!="number"||!Number.isFinite(c.stableMs)||c.stableMs<500)||s.type==="ar:marker-lost"&&c?.continentId!==r||s.type==="ar:point-selected"&&(!c||c.continentId!==r||typeof c.pointId!="string"||!/^[a-z0-9-]{1,100}$/.test(c.pointId))||s.type==="ar:camera-error"&&c?.code!==void 0&&typeof c.code!="string"?null:s}function E(i,m,f){i?.postMessage({app:"exploradores-ar",version:1,type:m,payload:f},window.location.origin)}function _({continent:i,onMessage:m,onWindow:f,session:r=0,modelFile:s,countryId:c,modelName:u,children:b,fullscreen:h=!1,onExitFullscreen:j}){const p=n.useRef(null),T=n.useRef(m),C=n.useRef(f);T.current=m,C.current=f;const y=n.useRef(null),[d,$]=n.useState(null),w=n.useRef(h),A=n.useRef(j),v=n.useRef(null);w.current=h,A.current=j;const t=n.useRef(()=>{});n.useLayoutEffect(()=>{t.current()}),n.useLayoutEffect(()=>{if(!d||!y.current)return;const l=()=>{p.current&&y.current&&(w.current||(p.current.style.height=`${y.current.getBoundingClientRect().height}px`),t.current())},o=new ResizeObserver(l);return o.observe(y.current),l(),()=>o.disconnect()},[d]),n.useLayoutEffect(()=>{if(!d||(d.classList.toggle("ar-expanded",h),t.current(),!h))return;v.current=document.activeElement instanceof HTMLElement?document.activeElement:null;const l=document.body.style.overflow;document.body.style.overflow="hidden";const o=document.getElementById("root"),g=o?.inert??!1;o&&(o.inert=!0),d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label",`Câmera em tela cheia: ${u??i.nome}`);const x=N=>{N.key==="Escape"&&(N.preventDefault(),A.current?.())};return window.addEventListener("keydown",x),()=>{document.body.style.overflow=l,o&&(o.inert=g),d.removeAttribute("role"),d.removeAttribute("aria-modal"),d.removeAttribute("aria-label"),window.removeEventListener("keydown",x),v.current?.focus({preventScroll:!0})}},[d,h,u,i.nome]),n.useLayoutEffect(()=>{const l=document.createElement("div");l.className="ar-layer",document.body.append(l);const o=document.createElement("iframe");o.allow="camera; fullscreen",o.title="Realidade aumentada "+geographicName(c??i.id,u??i.nome,"de"),o.src=`${F("ar/scene.html")}?v=folha-luz3&continente=${i.id}&model=${encodeURIComponent(s??i.modelo.arquivo)}${c?`&pais=${encodeURIComponent(c)}`:""}`;let g=!1,x;o.onload=()=>{g&&E(o.contentWindow,"ar:stop")};const N=()=>{x&&clearTimeout(x),window.removeEventListener("message",L),l.remove()},L=R=>{const z=Y(R,o.contentWindow,location.origin,i.id);if(z){if(z.type==="ar:stopped"){N();return}g||T.current(z)}},a=()=>{if(w.current){Object.assign(l.style,{left:"0px",top:"0px",width:"100%",height:"100dvh"});return}const R=p.current?.getBoundingClientRect();R&&Object.assign(l.style,{left:`${R.left+window.scrollX}px`,top:`${R.top+window.scrollY}px`,width:`${R.width}px`,height:`${R.height}px`})};t.current=a;const k=new ResizeObserver(a);return p.current&&k.observe(p.current),window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0,capture:!0}),window.addEventListener("message",L),l.append(o),$(l),a(),C.current(o.contentWindow),()=>{g=!0,k.disconnect(),window.removeEventListener("resize",a),window.removeEventListener("scroll",a,!0),t.current=()=>{},C.current(null),l.hidden=!0,E(o.contentWindow,"ar:stop"),x=setTimeout(()=>{console.warn("AR: sem confirmação de parada em 1500 ms; removendo iframe."),N()},1500)}},[i.id,i.modelo.arquivo,s,c,u,r]);const q=e.jsx("div",{ref:y,className:"ar-overlay",children:b});return e.jsxs(e.Fragment,{children:[e.jsx("div",{ref:p,className:"ar-frame",children:!d&&q}),d&&G.createPortal(q,d)]})}
function MarkerControls({target}) {
  const buttons = [
    ["＋", "Ampliar modelo", "ar:set-scale", {delta:.25}],
    ["−", "Reduzir modelo", "ar:set-scale", {delta:-.25}],
    ["↺", "Girar mapa para a esquerda", "ar:rotate", {degrees:-30}],
    ["↻", "Girar mapa para a direita", "ar:rotate", {degrees:30}],
    ["⟲", "Restaurar modelo", "ar:reset", {}],
  ];
  return e.jsx("div", {
    className:"ar-view-toolbar",
    style:{justifyContent:"center",gap:6,flexWrap:"wrap"},
    role:"group",
    "aria-label":"Zoom e rotação do mapa",
    children:buttons.map(([symbol,label,type,payload])=>e.jsx("button", {
      className:"button secondary",
      type:"button",
      style:{minWidth:44},
      "aria-label":label,
      onClick:()=>E(target.current,type,payload),
      children:symbol,
    },label)),
  });
}
function Z(){const{id:i,countryId:m}=P(),f=U(),r=f.continents.find(a=>a.id===i),s=n.useRef(null),[c,u]=n.useState("Carregando a cena. Autorize o uso da câmera quando o navegador pedir."),[b,h]=n.useState(!1),[j,p]=n.useState(!1),[T,C]=n.useState(0),[y,d]=n.useState(""),[$,w]=n.useState(!1),failure=n.useRef(null),[cameraReady,setCameraReady]=n.useState(false);;
 const [slow,setSlow]=n.useState(false),[tap,setTap]=n.useState(false);
 n.useEffect(()=>{
  setSlow(false);
  if(cameraReady||b||tap)return;
  const timer=setTimeout(()=>setSlow(true),10000);
  return ()=>clearTimeout(timer);
 },[T,i,m,cameraReady,b,tap]);
 if(n.useEffect(()=>{failure.current=null,setTap(false),setCameraReady(false),p(!1),h(!1),d(""),w(!1),u("Carregando a cena. Autorize o uso da câmera quando o navegador pedir.")},[i,m]),!r)return e.jsx(M,{to:"/mapa",replace:!0});const A=r,v=f.unlocked.includes(r.id),t=m?r.paises.find(a=>a.id===m):void 0,l=t?B(t.id,r.id,!0):void 0;if(!v||(m&&(!t||!l)))return e.jsx(M,{to:`/continente/${r.id}`,replace:!0});const o=l?{file:viewerFile(l),points:[],note:Q}:D(r),g=t?.nome??r.nome,x=t?`/paises/${r.id}/${t.id}`:`/continente/${r.id}`;
async function N(a){
  const cameraFailure = a.type === "ar:camera-denied" || a.type === "ar:camera-error";
  if (cameraFailure) failure.current = "camera";
  if (a.type === "ar:model-error" && !failure.current) failure.current = "model";
  if (failure.current && !cameraFailure && !(a.type === "ar:model-error" && failure.current === "model")) return;
  switch(a.type){
    case "ar:tap":
      setTap(true);
      u("Toque em Abrir c\u00e2mera para continuar.");
      break;
    case "ar:opening":
      setTap(false);
      u("Autorize a c\u00e2mera quando o navegador pedir.");
      break;
    case "ar:ready":
      setCameraReady(true);
      u("Aponte para o quadrado preto da folha.");
      break;
    case "ar:marker-found":
      p(true);
      u("O modelo acompanha o marcador.");
      break;
    case "ar:marker-lost":
      p(false);
      u("Enquadre novamente o quadrado preto da folha.");
      break;
    case "ar:model-loaded":
      if(cameraReady&&!j)u("Modelo pronto. Procurando o marcador da folha…");
      break;
    case"ar:point-selected":o.points.some(k=>k.id===a.payload?.pointId)&&d(String(a.payload?.pointId));break;case"ar:camera-denied":h(!0),u("Câmera bloqueada. Autorize a câmera no ícone de permissões do navegador e tente novamente.");break;case"ar:camera-error":h(!0),u(a.payload?.code==="NotFoundError"?"Não encontramos uma câmera neste aparelho.":a.payload?.code==="unsupported"?"Este navegador não oferece câmera/WebGL. Use um navegador compatível com HTTPS.":"Não foi possível iniciar a câmera. Feche outros aplicativos que a estejam usando e tente novamente.");break;case"ar:model-error":h(!0),u("O modelo não carregou. Verifique sua conexão e tente novamente.");break}}return e.jsxs("main",{className:"ar-page",children:[e.jsxs("div",{className:"ar-heading",children:[e.jsx(S,{className:"back-link back-button",to:t?x:"/mapa",children:t?"← Voltar ao país":"← Voltar ao mapa"}),e.jsxs("h1",{children:[g,e.jsx("span",{children:"Realidade aumentada"})]})]}),e.jsx("p",{className:"ar-gesture-hint",children:`Enquadre o quadrado preto da folha ${geographicName(r.id,r.nome,"de")}. Arraste para girar ou inclinar. Com dois dedos, faça pinça para ajustar o zoom ou gire o mapa.`}),e.jsx("div",{className:`ar-stage ${j?"recognized":""}`,children:e.jsxs(_,{continent:r,modelFile:o.file,countryId:t?.id,modelName:g,session:T,fullscreen:$,onExitFullscreen:()=>w(!1),onMessage:a=>void N(a),onWindow:a=>{s.current=a},children:[e.jsx("div",{className:"ar-view-toolbar",children:e.jsx("button",{className:"button secondary","aria-pressed":$,onClick:()=>w(a=>!a),children:$?"Sair da tela cheia":"Tela cheia"})}),e.jsxs("div",{className:b||!cameraReady?"ar-status":"sr-only",role:b?"alert":"status",children:[j?"✓ ":"",c]}),e.jsx("div",{className:"ar-gesture-space",children:(b||slow&&!cameraReady&&!tap)?e.jsx("a",{className:"button secondary",style:{pointerEvents:"auto"},href:`${F("ar/scene.html")}?v=folha-luz3&continente=${r.id}&model=${encodeURIComponent(o.file)}${t?`&pais=${t.id}`:""}&full=1${f.organizerPreview?"&preview=1":""}`,children:"Abrir em p\u00e1gina inteira"}):cameraReady&&!j&&!b&&e.jsxs("div",{className:"marker-framing-guide",children:[e.jsxs("div",{className:"marker-framing-square","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})}),j&&!b&&e.jsx(MarkerControls,{target:s}),e.jsxs("div",{className:"ar-exit",children:[e.jsx(S,{className:"button primary",to:x,children:v?"Ver sem câmera":"Ver dica do QR"}),e.jsx(S,{className:"button secondary back-button",to:"/mapa",children:"Voltar ao mapa"})]})]})}),v&&e.jsx("section",{className:"ar-fact","aria-label":t?"Ficha do país":"Ficha do continente",children:e.jsxs("details",{children:[e.jsxs("summary",{children:["Sobre ",geographicName(t?.id??r.id,g)]}),t?e.jsx("p",{children:t.curiosidade}):e.jsxs(e.Fragment,{children:[e.jsx("p",{children:r.fichaCurta.localizacao}),e.jsx("p",{children:r.fichaCurta.curiosidade})]})]})}),e.jsxs("details",{className:"ar-controls",children:[e.jsx("summary",{children:"Ajustar modelo"}),e.jsxs("div",{className:"ar-toolbar",role:"group","aria-label":"Controles do modelo em realidade aumentada",children:[e.jsx("button",{onClick:()=>E(s.current,"ar:reset"),children:"Restaurar"})]})]}),v&&!t&&e.jsx(W,{points:r.pontosTuristicos??o.points,selected:y,onSelect:a=>{d(a),o.points.some(k=>k.id===a)&&E(s.current,"ar:select-point",{pointId:a})}}),e.jsx("p",{className:"terrain-note",children:e.jsx("a",{href:F("fontes.html"),children:"Fontes do relevo"})}),e.jsxs("div",{className:"ar-summary",children:[e.jsx("p",{className:"micro",children:"Mantenha o quadrado inteiro na câmera. Se o mapa sumir, mire nele de novo."}),b&&!v&&e.jsxs("div",{className:"camera-help",children:[e.jsx("img",{className:"guide-image",src:F(r.dicaQr?.imagem||"images/guia-qr.svg"),alt:"Procure a folha: o QR fica ao lado do marcador preto"}),e.jsx("p",{children:r.dicaQr?.texto}),e.jsx("p",{children:"Para estudar sem câmera, descubra primeiro este continente. Se a câmera não abrir, volte ao mapa ou peça ajuda ao professor."})]}),e.jsxs("div",{className:"actions",children:[v&&e.jsx(S,{className:"button primary",to:x,children:b?"Ver em 3D sem câmera":"Ver sem câmera"}),b&&e.jsx("button",{className:"button secondary",onClick:()=>{failure.current=null,setTap(false),setCameraReady(false),p(!1),h(!1),C(a=>a+1),u("Reiniciando a câmera…")},children:"Tentar novamente"}),e.jsx(S,{className:"button secondary",to:"/mapa",children:"Minha coleção"})]}),e.jsxs("details",{children:[e.jsx("summary",{children:"Precisa de ajuda com a câmera?"}),e.jsx("p",{children:"Se a câmera não abrir aqui, tente a realidade aumentada em uma página inteira."}),e.jsx("a",{className:"button secondary",href:`${F("ar/scene.html")}?v=folha-luz3&continente=${r.id}&model=${encodeURIComponent(o.file)}${t?`&pais=${t.id}`:""}&full=1${f.organizerPreview?"&preview=1":""}`,children:"Abrir RA em página inteira"})]})]})]})}export{Z as default};
