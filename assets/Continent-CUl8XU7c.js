import {GuideImage} from "./GuideImage.js";
import {reliefCamera} from "./ReliefCamera.js";
import {launchModelAR} from "../ar/spatial.js?v=frente1";
import { geographicName } from "./geographic-articles.js";
import{isNiloPreview,b as ue,r as g,j as e,a as S,g as me,c as pe,d as he,N as fe,L as P,I as J}from"./index-zxHCLM7o.js";import{T as xe,g as be}from"./terrain-DYDeGfHa.js";function ye(a){const l=o=>o*.55*180/(180+Math.abs(o)*.55);return a<0?l(a):a>140?140+l(a-140):a}function Ce(a,l){const t=a+l/1e3*.99/.010000000000000009;return l>=0&&t>90}function ve(a,l,o){const i=l+20*a,f=Math.exp(-20*o);return{position:(a+i*o)*f,velocity:(l-20*i*o)*f}}function Me(a){const l=ue(),o=g.useRef(null),t=g.useRef(null),i=g.useRef({position:0,velocity:0,frame:0}),v=()=>cancelAnimationFrame(i.current.frame),x=()=>{const s=o.current;s&&(s.style.transform=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"":`translateY(${i.current.position}px)`)},y=()=>{if(v(),window.matchMedia("(prefers-reduced-motion: reduce)").matches){i.current.position=0,i.current.velocity=0,x();return}let s=performance.now();const r=m=>{const d=i.current,C=Math.min((m-s)/1e3,1/30);if(s=m,Object.assign(d,ve(d.position,d.velocity,C)),Math.abs(d.position)<.1&&Math.abs(d.velocity)<1){d.position=0,d.velocity=0,x();return}x(),d.frame=requestAnimationFrame(r)};i.current.frame=requestAnimationFrame(r)},b=(s,r)=>{const m=t.current;if(!m||m.pointer!==s.pointerId)return;t.current=null,o.current?.removeAttribute("data-dragging"),s.currentTarget.hasPointerCapture(s.pointerId)&&s.currentTarget.releasePointerCapture(s.pointerId);const d=m.samples.at(-1);d&&s.timeStamp-d.time>80&&(i.current.velocity=0);const C=i.current;!r&&m.moved&&a&&a!=="antartida"&&Ce(C.position,C.velocity)?l(`/paises/${a}`):y()};return g.useEffect(()=>()=>cancelAnimationFrame(i.current.frame),[]),g.useEffect(()=>{v(),t.current=null,i.current.position=0,i.current.velocity=0,o.current?.removeAttribute("data-dragging"),o.current&&(o.current.style.transform="")},[a]),{sheetRef:o,onPointerDown(s){!s.isPrimary||s.button!==0||t.current||!a||a==="antartida"||(v(),t.current={pointer:s.pointerId,startX:s.clientX,startY:s.clientY,origin:i.current.position,threshold:0,moved:!1,samples:[{y:i.current.position,time:s.timeStamp}]},s.currentTarget.setPointerCapture(s.pointerId))},onPointerMove(s){const r=t.current;if(!r||r.pointer!==s.pointerId)return;const m=s.clientY-r.startY;if(!r.moved&&Math.abs(s.clientX-r.startX)>Math.max(10,Math.abs(m))){b(s,!0);return}if(!r.moved&&Math.abs(m)<10)return;r.moved||(r.threshold=Math.sign(m)*10),r.moved=!0;const d=ye(r.origin+m-r.threshold);r.samples.push({y:d,time:s.timeStamp}),r.samples=r.samples.filter(N=>s.timeStamp-N.time<=80);const C=r.samples[0],j=s.timeStamp-C.time;i.current.velocity=j>0?(d-C.y)/j*1e3:0,i.current.position=d,o.current?.setAttribute("data-dragging","true"),x()},onPointerUp(s){b(s,!1)},onPointerCancel(s){b(s,!0)},onLostPointerCapture(s){b(s,!0)}}}
function Ne(a,l,end){const o=new Map,t=a.disableTap;let i=!1,f=0,p;
let lastPinch=-Infinity;
function blockPinchClick(event){
  if(event.pointerType==="touch" && (i || performance.now()-lastPinch<240)){
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}
a.addEventListener("click",blockPinchClick,true);
function h(){const[r,m]=o.values();return{midpoint:{x:(r.x+m.x)/2,y:(r.y+m.y)/2},distance:Math.max(8,Math.hypot(r.x-m.x,r.y-m.y))}}function v(r){r.pointerType!=="touch"||(o.set(r.pointerId,{x:r.clientX,y:r.clientY}),o.size!==1&&(r.stopImmediatePropagation(),a.setPointerCapture(r.pointerId),o.size===2&&(i=!0,a.disableTap=!0,p=h())))}function x(){if(f=0,!p||o.size!==2)return;const r=h();l(p.distance/r.distance,p.midpoint,r.midpoint),p=r}function y(r){o.has(r.pointerId)&&(o.set(r.pointerId,{x:r.clientX,y:r.clientY}),i&&(r.stopImmediatePropagation(),f||(f=requestAnimationFrame(x))))}function b(r){o.has(r.pointerId)&&(f&&(cancelAnimationFrame(f),x()),o.delete(r.pointerId),end(),p=o.size===2?h():void 0,!o.size&&i&&(lastPinch=performance.now(),i=!1,a.disableTap=t))}const s={pointerdown:v,pointermove:y,pointerup:b,pointercancel:b};for(const[r,m]of Object.entries(s))a.addEventListener(r,m,!0);return()=>{a.removeEventListener("click",blockPinchClick,true);for(const[r,m]of Object.entries(s))a.removeEventListener(r,m,!0);f&&cancelAnimationFrame(f),i&&(a.disableTap=t)}}let ee;function ze(){return ee??=new Promise((a,l)=>{function o(){const i=customElements.get("model-viewer");if(!i){ee=void 0,l(new Error("Não foi possível iniciar o visualizador."));return}i.meshoptDecoderLocation=S("vendor/meshopt-decoder-0.22.0.js"),a()}if(customElements.get("model-viewer")){o();return}const t=document.createElement("script");t.type="module",t.src=S("vendor/model-viewer-4.0.0.min.js"),t.onload=o,t.onerror=()=>{ee=void 0,l(new Error("Não foi possível carregar o visualizador."))},document.head.append(t)})}function $e(props) {
  return e.jsx(ReliefModel, props, props.file);
}

function ReliefModel(props) {
  const [regional, setRegional] = g.useState(false);
  if (props.placeId !== "KIR") return e.jsx(ReliefView,props);
  return e.jsxs("div",{children:[
    e.jsx(ReliefView,regional ? {...props,file:"models/countries/KIR-terrain.glb"} :
      {...props,initialFocus:undefined,name:"Kiritimati"},String(regional)),
    e.jsx("button",{type:"button",className:"button secondary",onClick:()=>setRegional(!regional),
      children:regional?"Voltar a Kiritimati":"Ver as ilhas próximas"})
  ]});
}
function ReliefView({file, name, placeId, points = [], listedPoints = points, terrainNote, initialFocus, countriesTo}) {
  const continental = /^models\/(africa|america|antartida|asia|europa|oceania)-terrain\.glb$/.test(file);
  const camera = g.useRef(null);
  const model = g.useRef(null);
  const [source, setSource] = g.useState("");
  const [loaded, setLoaded] = g.useState(false);
  const [error, setError] = g.useState("");
  const [attempt, setAttempt] = g.useState(0);
  const [selectedPoint, selectPoint] = g.useState("");
  const version = placeId==="VAT" ? "?v=edificios" : file === "models/asia-terrain.glb" ? "?v=meshopt-1" :
    file === "models/america-terrain.glb" ? "?v=costa-nares-2" : continental ? "?v=agua-e-groenlandia-1" : "";
  const preview = placeId && (continental ? S("images/silhouettes/" + (placeId==="america"?"america-ampliada":placeId) + ".svg") :
    /^[A-Z]{3}$/.test(placeId) ? S("images/guide-maps/" + placeId + ".svg") : null);
  const loading = !loaded && !error;

  g.useEffect(() => {
    const controller = new AbortController();
    const {signal} = controller;
    let objectUrl;
    async function prepare() {
      const viewer = ze();
      // O visualizador pode guardar a promessa rejeitada para a URL anterior.
      const query = attempt ? version + (version ? "&" : "?") + "retry=" + attempt : version;
      const compressed = continental || /^models\/countries\/(CAN|BRA)-previa-terrain\.glb$/.test(file);
      const result = compressed && typeof DecompressionStream === "function"
        ? fetch(S(file + ".gz") + query, {signal}).then(async response => {
          if (!response.ok || !response.body) throw new Error("Relevo indisponível");
          const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
          const blob = await new Response(stream).blob();
          if (signal.aborted) return;
          objectUrl = URL.createObjectURL(blob);
          return objectUrl;
        }).catch(error => {
          if (signal.aborted) throw error;
          return S(file) + query;
        })
        : S(file) + query;
      const [, url] = await Promise.all([viewer, result]);
      if (!signal.aborted) setSource(url);
    }
    prepare().catch(() => {
      if (!signal.aborted) {
        setError("O modelo 3D não carregou. Você ainda pode explorar a ficha.");
        controller.abort();
      }
    });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [file, version, continental, attempt]);

  g.useLayoutEffect(() => {
    const viewer = model.current;
    if (!viewer) return;
    viewer.a11y = {"interaction-prompt":"Use o mouse, o toque ou as setas do teclado para girar o modelo."};
    const onLoad = () => setLoaded(true);
    const onError = () => setError("O modelo 3D não carregou. Você ainda pode explorar a ficha.");
    viewer.addEventListener("load", onLoad);
    viewer.addEventListener("error", onError);
    if (viewer.loaded) onLoad();
    return () => {
      viewer.removeEventListener("load", onLoad);
      viewer.removeEventListener("error", onError);
    };
  }, [source, error]);

  g.useLayoutEffect(() => {
    if (!loaded || error || !model.current) return;
    const controls = reliefCamera(model.current,initialFocus,continental,Ne,placeId);
    camera.current = controls;
    return () => {controls.dispose(); camera.current=null};
  }, [loaded, error, continental, initialFocus,placeId]);

  function retry() {
    setSource("");
    setLoaded(false);
    setError("");
    setAttempt(value => value + 1);
  }

  return e.jsxs("div", {className:"model-panel" + (terrainNote ? " terrain-panel" : ""), children:[
    e.jsxs("div", {className:"model-viewport", "data-loading":loading, children:[
      source && !error && g.createElement("model-viewer", {
        ref:model, src:source, className:loaded ? "relief-ready" : "relief-preparing",
        alt:"Modelo 3D " + geographicName(placeId,name,"de") + (terrainNote ? " com relevo" : ""),
        "camera-controls":true, "touch-action":"none", "disable-tap":true,
        ar:"", "ar-modes":"quick-look",
        "disable-pan":true, "disable-zoom":true,
        "camera-orbit":continental?"0deg 32deg auto":"0deg 25deg auto",
        "field-of-view":"30deg","min-field-of-view":"30deg","max-field-of-view":"30deg",
        "environment-image":"neutral", "shadow-intensity":"0.5", exposure:terrainNote ? ".85" : "1",
        loading:"eager", "interaction-prompt":"none",
      }, g.createElement("span",{slot:"ar-button",hidden:true}), points.map((point, index) => g.createElement("button",{
        key:point.id, slot:"hotspot-" + point.id, className:"tourist-hotspot",
        "data-position":point.posicao.map(axis => axis + "m").join(" "),
        "data-normal":"0 1 0", "data-visibility-attribute":"visible",
        "aria-label":(index+1) + ". " + point.nome, "aria-pressed":selectedPoint === point.id,
        onPointerDown:event => event.stopPropagation(),
        onClick:event => {event.stopPropagation(); selectPoint(point.id);},
      }, g.createElement("span",{"aria-hidden":true},index+1)))),
      (!loaded || error) && e.jsxs("div", {className:placeId==="america"?"model-preview america-preview":"model-preview", children:[
        preview && e.jsx(GuideImage, {optional:true, src:preview, alt:placeId==="america"?"Contorno da América":(continental ? "Contorno " : "Mapa de localização ")+geographicName(placeId,name,"de")}),
        error ? e.jsxs("div", {className:"relief-error", children:[
          e.jsx("p",{role:"alert",children:error}),
          e.jsx("button",{className:"button secondary",onClick:retry,children:"Tentar novamente"}),
        ]}) : e.jsx("p",{className:"model-loading",role:"status",children:"Carregando o relevo 3D… Você já pode ler a ficha."}),
      ]}),
    ]}),
    e.jsx("div",{className:"model-badge",children:loaded && !error ? file.endsWith("KIR-kiritimati.glb")?"Kiritimati · relevo ampliado 75×":"3D interativo · sem câmera" : "Prévia do mapa · sem câmera"}),
    loaded && !error && e.jsxs("div",{className:"relief-tools",role:"group","aria-label":"Vista do relevo",children:[
      e.jsx("button",{type:"button","aria-label":"Afastar relevo",onClick:()=>camera.current?.zoom(1.25),children:"−"}),
      e.jsx("button",{type:"button",onClick:()=>camera.current?.reset(),children:"Centralizar"}),
      e.jsx("button",{type:"button","aria-label":"Aproximar relevo",onClick:()=>camera.current?.zoom(.8),children:"+"})
    ]}),
    placeId==="VAT" && e.jsx("small",{children:"Edifícios aproximados · © OpenStreetMap contributors"}),
    countriesTo && e.jsxs(P,{className:"button secondary country-entry",to:countriesTo,children:[
      e.jsx(J,{name:"map"}),"Conhecer os países",e.jsx("span",{"aria-hidden":true,children:"→"})
    ]}),
    e.jsx(xe,{points:listedPoints,selected:selectedPoint,onSelect:selectPoint}),
  ]});
}
function Te({image:a}){return e.jsxs("figure",{className:"discovery-guide",children:[e.jsx("img",{src:S(a||"images/guia-qr.svg"),alt:"Folha do continente: QR Code à esquerda e marcador de realidade aumentada à direita"}),e.jsxs("figcaption",{children:[e.jsxs("span",{children:[e.jsx("strong",{children:"QR Code"}),"Abra o link do QR para ganhar o carimbo."]}),e.jsxs("span",{children:[e.jsx("strong",{children:"Marcador"}),"Aponte a câmera para o quadrado preto. O modelo 3D acompanha o quadrado."]})]})]})}function Q({label:a,data:l,unit:o=""}){return e.jsxs("div",{className:"datum",children:[e.jsx("dt",{children:a}),e.jsxs("dd",{children:[l.valor===null||l.verificar?"Dado em verificação":`${new Intl.NumberFormat("pt-BR").format(l.valor)}${o}`,e.jsxs("small",{children:["Fonte: ",l.fonte==="natural-earth"?"Natural Earth":l.fonte]})]})]})}export function ModelARButton({file}) {
  const [busy,setBusy] = g.useState(false);
  const [error,setError] = g.useState("");
  const session = g.useRef(null);
  g.useEffect(() => () => session.current?.abort(), [file]);

  async function launch(event) {
    if (session.current) return;
    const controller = new AbortController();
    session.current = controller;
    setBusy(true);
    setError("");
    const viewer = event.currentTarget.closest("main").querySelector(".model-viewport model-viewer");
    try {
      const warning = await launchModelAR(S(file), viewer, ze, controller.signal);
      if (warning) setError(warning);
    } catch (err) {
      const messages = {
        NotAllowedError:"Autorize a câmera nas permissões do navegador e tente novamente.",
        NotFoundError:"Nenhuma câmera encontrada neste aparelho.",
        NotReadableError:"Feche outros aplicativos que usam a câmera e tente novamente.",
      };
      setError(messages[err.name] || err.message || "Não foi possível abrir a câmera.");
    } finally {
      session.current = null;
      setBusy(false);
    }
  }
  return e.jsxs("div",{className:"model-ar-action",children:[
    e.jsx("button",{type:"button",className:"button secondary",onClick:launch,disabled:busy,
      children:busy ? "Abrindo câmera…" : "Ver sem marcador"}),
    error && e.jsx("p",{role:"alert",children:error}),
  ]});
}
const Guide=g.lazy(()=>import("./field-guide.js?v=descobertas"));function flags(t){
  return e.jsx("a",{className:"button secondary",href:S(t.id==="antartida"?"segredo.html?tema=animais":"segredo.html?tema=bandeiras&regiao="+t.id),children:t.id==="antartida"?"Jogar com animais":"Jogar bandeiras"})
}
function Re(){const{id:a}=me(),l=pe(),o=he(),t=l.continents.find(h=>h.id===a),i=Me(t?.id);if(!t)return e.jsx(fe,{to:"/mapa",replace:!0});const f=isNiloPreview(o)||l.unlocked.includes(t.id),p=be(t);return f?e.jsxs("main",{className:"continent-page",children:[e.jsxs("header",{className:"place-bar",children:[o.state?.organizerPublicView===!0?e.jsxs("div",{className:"organizer-public-preview-bar",children:[e.jsx("span",{children:"Visualização pública do conteúdo publicado"}),e.jsx(P,{className:"button secondary back-button",to:"/organizador",children:"Voltar ao Organizador"})]}):e.jsx(P,{className:"back-link back-button",to:"/mapa",children:"← Voltar ao mapa"}),e.jsx("h1",{children:t.nome}),e.jsx(P,{className:"button secondary",to:"/ar/"+t.id+"?modo=marcador",children:"Ver 3D na folha"})]}),e.jsxs("div",{className:"explore-layout",...(t.id==="america"?{id:"relevo-america",role:"region","aria-label":"Relevo 3D da América",tabIndex:-1}:{}),children:[e.jsx($e,{file:p.file,name:t.nome,placeId:t.id,points:p.points,listedPoints:t.pontosTuristicos,terrainNote:p.note,countriesTo:t.id==="antartida"?null:"/paises/"+t.id+(isNiloPreview(o)?"?previa=guias":"")},t.id),e.jsxs("section",{className:"fact-card country-sheet",ref:i.sheetRef,children:[t.id!=="antartida"&&e.jsx("div",{className:"sheet-grip","aria-hidden":"true",onPointerDown:i.onPointerDown,onPointerMove:i.onPointerMove,onPointerUp:i.onPointerUp,onPointerCancel:i.onPointerCancel,onLostPointerCapture:i.onLostPointerCapture,children:e.jsx("span",{})}),e.jsx("img",{className:"fact-art",src:S(t.fichaCurta.ilustracao),alt:t.fichaCurta.ilustracaoAlt}),e.jsxs("div",{className:"fact-heading",children:[e.jsx(J,{name:"book"}),e.jsx("span",{children:"Sua ficha de descobertas"})]}),e.jsx(g.Suspense,{fallback:null,children:e.jsx(Guide,{place:t,continent:t,points:p.points,year:l.year},t.id)})]})]}),t.id==="america"&&e.jsx(g.Suspense,{fallback:null,children:e.jsx(Guide,{place:t,continent:t,expedition:true})}),e.jsxs("div",{className:"study-actions",children:[flags(t),e.jsx(ModelARButton,{file:p.file}),e.jsx(P,{className:"button primary",to:`/atividade/${t.id}`,children:"Fazer atividade ✦"}),e.jsx(P,{className:"button secondary back-button",to:"/mapa",children:"Voltar ao mapa"})]})]}):e.jsxs("main",{className:"narrow locked-page",children:[o.state?.organizerPublicView===!0?e.jsxs("div",{className:"organizer-public-preview-bar",children:[e.jsx("span",{children:"Visualização pública do conteúdo publicado"}),e.jsx(P,{className:"button secondary back-button",to:"/organizador",children:"Voltar ao Organizador"})]}):null,e.jsxs("header", { className: "discovery-header", children: [
  o.state?.organizerPublicView !== true && e.jsx(P, { className: "back-link back-button", to: "/mapa", children: "← Voltar ao mapa" }),
  e.jsxs("div", { className: "discovery-title", children: [
    e.jsx("h1", { children: t.nome }),
    e.jsxs("span", { className: "discovery-state", children: [e.jsx(J, { name: "lock" }), "Ainda não descoberto"] }),
  ] }),
  e.jsx("p", { className: "discovery-lead", children: "Encontre o QR Code deste continente na escola." }),

] }),e.jsx(Te,{image:t.dicaQr?.imagem}),e.jsx("p",{children:t.dicaQr?.texto}),e.jsxs("div",{className:"actions",children:[e.jsxs(P,{className:"button primary",to:`/qr/${t.id}`,children:[e.jsx(J,{name:"scan"}),"Ler o QR "+geographicName(t.id,t.nome,"de")]})]}),e.jsx("p",{className:"micro",children:"Leia o QR pelo jogo ou pela câmera do celular. Para ver o relevo sobre a folha, escolha Ver 3D na folha e enquadre o quadrado preto."})
]})}const Ie=Object.freeze(Object.defineProperty({__proto__:null,Datum:Q,default:Re},Symbol.toStringTag,{value:"Module"}));export{Ie as C,Q as D,$e as M};
