import { geographicName } from "./geographic-articles.js";
import{isNiloPreview,b as ue,r as g,j as e,a as S,g as me,c as pe,d as he,N as fe,L as P,I as J}from"./index-zxHCLM7o.js";import{T as xe,g as be}from"./terrain-DYDeGfHa.js";function ye(a){const l=o=>o*.55*180/(180+Math.abs(o)*.55);return a<0?l(a):a>140?140+l(a-140):a}function Ce(a,l){const t=a+l/1e3*.99/.010000000000000009;return l>=0&&t>90}function ve(a,l,o){const i=l+20*a,f=Math.exp(-20*o);return{position:(a+i*o)*f,velocity:(l-20*i*o)*f}}function Me(a){const l=ue(),o=g.useRef(null),t=g.useRef(null),i=g.useRef({position:0,velocity:0,frame:0}),v=()=>cancelAnimationFrame(i.current.frame),x=()=>{const s=o.current;s&&(s.style.transform=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"":`translateY(${i.current.position}px)`)},y=()=>{if(v(),window.matchMedia("(prefers-reduced-motion: reduce)").matches){i.current.position=0,i.current.velocity=0,x();return}let s=performance.now();const r=m=>{const d=i.current,C=Math.min((m-s)/1e3,1/30);if(s=m,Object.assign(d,ve(d.position,d.velocity,C)),Math.abs(d.position)<.1&&Math.abs(d.velocity)<1){d.position=0,d.velocity=0,x();return}x(),d.frame=requestAnimationFrame(r)};i.current.frame=requestAnimationFrame(r)},b=(s,r)=>{const m=t.current;if(!m||m.pointer!==s.pointerId)return;t.current=null,o.current?.removeAttribute("data-dragging"),s.currentTarget.hasPointerCapture(s.pointerId)&&s.currentTarget.releasePointerCapture(s.pointerId);const d=m.samples.at(-1);d&&s.timeStamp-d.time>80&&(i.current.velocity=0);const C=i.current;!r&&m.moved&&a&&a!=="antartida"&&Ce(C.position,C.velocity)?l(`/paises/${a}`):y()};return g.useEffect(()=>()=>cancelAnimationFrame(i.current.frame),[]),g.useEffect(()=>{v(),t.current=null,i.current.position=0,i.current.velocity=0,o.current?.removeAttribute("data-dragging"),o.current&&(o.current.style.transform="")},[a]),{sheetRef:o,onPointerDown(s){!s.isPrimary||s.button!==0||t.current||!a||a==="antartida"||(v(),t.current={pointer:s.pointerId,startX:s.clientX,startY:s.clientY,origin:i.current.position,threshold:0,moved:!1,samples:[{y:i.current.position,time:s.timeStamp}]},s.currentTarget.setPointerCapture(s.pointerId))},onPointerMove(s){const r=t.current;if(!r||r.pointer!==s.pointerId)return;const m=s.clientY-r.startY;if(!r.moved&&Math.abs(s.clientX-r.startX)>Math.max(10,Math.abs(m))){b(s,!0);return}if(!r.moved&&Math.abs(m)<10)return;r.moved||(r.threshold=Math.sign(m)*10),r.moved=!0;const d=ye(r.origin+m-r.threshold);r.samples.push({y:d,time:s.timeStamp}),r.samples=r.samples.filter(N=>s.timeStamp-N.time<=80);const C=r.samples[0],j=s.timeStamp-C.time;i.current.velocity=j>0?(d-C.y)/j*1e3:0,i.current.position=d,o.current?.setAttribute("data-dragging","true"),x()},onPointerUp(s){b(s,!1)},onPointerCancel(s){b(s,!0)},onLostPointerCapture(s){b(s,!0)}}}const X=(a,l,o)=>Math.max(l,Math.min(o,a)),q=a=>`${a}m`;function Pe(a,l,o,t=!1,i){const{phi:f,radius:p}=a.getCameraOrbit(),h=a.getFieldOfView(),v=p*(o||t?.0325:.24),x=i===void 0?v:Math.min(v,i*.32),y=p*(t?.92:1),b=a.getCameraTarget();a.minCameraOrbit=`auto auto ${q(x)}`,a.maxCameraOrbit=`auto 75deg ${q(y)}`;let s=0,r=0,m={x:0,y:0},d,C=!0,j=l;if(o){const{x:n,z:c}=a.getCameraTarget(),u=a.getDimensions().z/2,z=Math.sin(f),$=2*z*u**2/(p+Math.hypot(p,2*z*u));j=`${q(n)} 0m ${q(c+$)}`,N(),a.jumpCameraToGoal()}function N(){a.cameraTarget=a.cameraTarget===j?`${j} `:j}function w(){const{radius:n}=a.getCameraOrbit(),u=n*Math.tan(a.getFieldOfView()*Math.PI/360)>=p*Math.tan(h*Math.PI/360)*.99;u&&!C&&N(),C=u}function G(n,c,u=c){const{left:z,top:$,width:A,height:T}=a.getBoundingClientRect();if(!T)return;const{theta:k,phi:I,radius:D}=a.getCameraOrbit(),M=a.getCameraTarget();if(t&&n>1&&c===u){O(n);return}const R=Math.sin(k),H=Math.cos(k),B=Math.sin(I),W=Math.cos(I),F={x:B*R,y:W,z:B*H};let L=0;if((o||t)&&n<1){const K=performance.now();if((!d||K-d.time>240||Math.hypot(d.point.x-c.x,d.point.y-c.y)>3)&&(d={point:c,hit:a.positionAndNormalFromPoint(c.x,c.y)?.position,time:K}),d.time=K,d.hit){const{x:ce,y:de,z:le}=d.hit;L=(ce-M.x)*F.x+(de-M.y)*F.y+(le-M.z)*F.z}}else n>1&&(d=void 0);const _=D-L,Y=X(_*n,x,y),ae=n>1&&Y>=y;if(D===Y&&Math.abs(L)<1e-8&&c===u&&!ae)return;const te=2*Math.tan(a.getFieldOfView()*Math.PI/360)/T,re=z+A/2,se=$+T/2,ne=((c.x-re)*_-(u.x-re)*Y)*te,Z=((se-c.y)*_-(se-u.y)*Y)*te;ae?N():a.cameraTarget=[M.x+L*F.x+ne*H-Z*W*R,M.y+L*F.y+Z*B,M.z+L*F.z-ne*R-Z*W*H].map(q).join(" "),a.cameraOrbit=`${k}rad ${I}rad ${Y}m`,a.jumpCameraToGoal()}function O(n){const{theta:c,phi:u,radius:z}=a.getCameraOrbit(),$=a.getCameraTarget(),A=X(z*n,x,y),T=M=>{const R=X((M/y-.75)/.25,0,1);return R*R*(3-2*R)},k=T(z),I=T(A),D=I===1?1:Math.max(0,(I-k)/(1-k));a.cameraTarget=["x","y","z"].map(M=>q($[M]+(b[M]-$[M])*D)).join(" "),a.cameraOrbit=`${c}rad ${u*(1-D)}rad ${A}m`,a.jumpCameraToGoal()}function V(n){if(!n.deltaY)return;n.preventDefault(),n.stopImmediatePropagation();const c=n.deltaMode;r+=n.deltaY*(c===1?16:c===2?a.clientHeight:1),m={x:n.clientX,y:n.clientY},s||(s=requestAnimationFrame(()=>{s=0;const u=o?250:180;r&&G(Math.exp(X(r,-u,u)*(o?.0018:.0011)),m),r=0}))}a.addEventListener("wheel",V,{capture:!0,passive:!1}),a.addEventListener("camera-change",w);const E=o||t?Ne(a,(n,c,u)=>{t&&n>1?O(n):G(n,c,u)}):void 0;function U(){E?.(),a.removeEventListener("wheel",V,!0),a.removeEventListener("camera-change",w),s&&cancelAnimationFrame(s)}return{dispose:U,restoreTarget:N,pullBack:O}}function Ne(a,l){const o=new Map,t=a.disableTap;let i=!1,f=0,p;function h(){const[r,m]=o.values();return{midpoint:{x:(r.x+m.x)/2,y:(r.y+m.y)/2},distance:Math.max(8,Math.hypot(r.x-m.x,r.y-m.y))}}function v(r){r.pointerType!=="touch"||r.target.closest("button")||(o.set(r.pointerId,{x:r.clientX,y:r.clientY}),o.size!==1&&(r.stopImmediatePropagation(),a.setPointerCapture(r.pointerId),o.size===2&&(i=!0,a.disableTap=!0,p=h())))}function x(){if(f=0,!p||o.size!==2)return;const r=h();l(p.distance/r.distance,p.midpoint,r.midpoint),p=r}function y(r){o.has(r.pointerId)&&(o.set(r.pointerId,{x:r.clientX,y:r.clientY}),i&&(r.stopImmediatePropagation(),f||(f=requestAnimationFrame(x))))}function b(r){o.has(r.pointerId)&&(f&&(cancelAnimationFrame(f),x()),o.delete(r.pointerId),p=o.size===2?h():void 0,!o.size&&i&&(i=!1,a.disableTap=t))}const s={pointerdown:v,pointermove:y,pointerup:b,pointercancel:b};for(const[r,m]of Object.entries(s))a.addEventListener(r,m,!0);return()=>{for(const[r,m]of Object.entries(s))a.removeEventListener(r,m,!0);f&&cancelAnimationFrame(f),i&&(a.disableTap=t)}}let ee;function ze(){return ee??=new Promise((a,l)=>{function o(){const i=customElements.get("model-viewer");if(!i){ee=void 0,l(new Error("Não foi possível iniciar o visualizador."));return}i.meshoptDecoderLocation=S("vendor/meshopt-decoder-0.22.0.js"),a()}if(customElements.get("model-viewer")){o();return}const t=document.createElement("script");t.type="module",t.src=S("vendor/model-viewer-4.0.0.min.js"),t.onload=o,t.onerror=()=>{ee=void 0,l(new Error("Não foi possível carregar o visualizador."))},document.head.append(t)})}function ie(a,l){a.cameraTarget=l.target.map(o=>`${o}m`).join(" "),a.cameraOrbit=`0deg 25deg ${l.distance}m`,a.jumpCameraToGoal()}function $e(props) {
  return e.jsx(ReliefModel, props, props.file);
}

function ReliefModel({file, name, placeId, points = [], listedPoints = points, terrainNote, initialFocus}) {
  const relief = file.endsWith("-terrain.glb");
  const continental = /^models\/(africa|america|antartida|asia|europa|oceania)-terrain\.glb$/.test(file);
  const regionalPreview = file.endsWith("-previa-terrain.glb");
  const cameraOrbit = continental ? "0deg 32deg 84%" : relief ? "0deg 45deg 86%" : terrainNote ? "0deg 45deg 90%" : "0deg 35deg auto";
  const cameraTarget = relief ? "auto 0m auto" : "auto auto auto";
  const model = g.useRef(null);
  const [source, setSource] = g.useState("");
  const [loaded, setLoaded] = g.useState(false);
  const [error, setError] = g.useState("");
  const [attempt, setAttempt] = g.useState(0);
  const [selectedPoint, selectPoint] = g.useState("");
  const version = file === "models/asia-terrain.glb" ? "?v=meshopt-1" :
    file === "models/america-terrain.glb" ? "?v=costa-nares-2" : continental ? "?v=agua-e-groenlandia-1" : "";
  const preview = placeId && (continental ? S("images/silhouettes/" + placeId + ".svg") :
    /^[A-Z]{3}$/.test(placeId) ? S("images/guide-maps/" + placeId + ".svg") : null);
  const loading = !loaded && !error;

  g.useEffect(() => {
    const controller = new AbortController();
    const {signal} = controller;
    let objectUrl;
    async function prepare() {
      const viewer = ze();
      const result = continental && typeof DecompressionStream === "function"
        ? fetch(S(file + ".gz") + version, {signal}).then(async response => {
          if (!response.ok || !response.body) throw new Error("Relevo indisponível");
          const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
          const blob = await new Response(stream).blob();
          if (signal.aborted) return;
          objectUrl = URL.createObjectURL(blob);
          return objectUrl;
        })
        : S(file) + version;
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
    if (!relief || !loaded || error || !model.current) return;
    const viewer = model.current;
    const controls = Pe(viewer, cameraTarget, continental, regionalPreview, initialFocus?.distance);
    if (initialFocus) ie(viewer, initialFocus);
    return () => controls.dispose();
  }, [relief, loaded, error, cameraTarget, continental, regionalPreview, initialFocus]);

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
        "camera-controls":true, "touch-action":"none", "max-camera-orbit":"auto 75deg auto",
        "camera-orbit":cameraOrbit, "camera-target":cameraTarget,
        ...(continental ? {"field-of-view":"30deg","min-field-of-view":"30deg","max-field-of-view":"30deg","zoom-sensitivity":.8}
          : relief ? {"zoom-sensitivity":.4,"min-field-of-view":"23deg","max-field-of-view":"31deg"} : {}),
        "environment-image":"neutral", "shadow-intensity":"0.5", exposure:terrainNote ? ".85" : "1",
        loading:"eager", "interaction-prompt":"none",
      }, points.map((point, index) => g.createElement("button",{
        key:point.id, slot:"hotspot-" + point.id, className:"tourist-hotspot",
        "data-position":point.posicao.map(axis => axis + "m").join(" "),
        "data-normal":"0 1 0", "data-visibility-attribute":"visible",
        "aria-label":(index+1) + ". " + point.nome, "aria-pressed":selectedPoint === point.id,
        onPointerDown:event => event.stopPropagation(),
        onClick:event => {event.stopPropagation(); selectPoint(point.id);},
      }, g.createElement("span",{"aria-hidden":true},index+1)))),
      (!loaded || error) && e.jsxs("div", {className:"model-preview", children:[
        preview && e.jsx("img", {src:preview, alt:(continental ? "Contorno " : "Mapa de localização ")+geographicName(placeId,name,"de"), onError:event => { event.currentTarget.hidden = true; }}),
        error ? e.jsxs("div", {className:"relief-error", children:[
          e.jsx("p",{role:"alert",children:error}),
          e.jsx("button",{className:"button secondary",onClick:retry,children:"Tentar novamente"}),
        ]}) : e.jsx("p",{className:"model-loading",role:"status",children:"Carregando o relevo 3D… Você já pode ler a ficha."}),
      ]}),
    ]}),
    e.jsx("div",{className:"model-badge",children:loaded && !error ? "3D interativo · sem câmera" : "Prévia do mapa · sem câmera"}),
    e.jsx(xe,{points:listedPoints,selected:selectedPoint,onSelect:selectPoint}),
  ]});
}
function Te({image:a}){return e.jsxs("figure",{className:"discovery-guide",children:[e.jsx("img",{src:S(a||"images/guia-qr.svg"),alt:"Folha do continente: QR Code à esquerda e marcador de realidade aumentada à direita"}),e.jsxs("figcaption",{children:[e.jsxs("span",{children:[e.jsx("strong",{children:"QR Code"}),"Leia aqui no app para descobrir."]}),e.jsxs("span",{children:[e.jsx("strong",{children:"Marcador"}),"Aponte a câmera para o quadrado preto. O modelo 3D acompanha o quadrado."]})]})]})}function Q({label:a,data:l,unit:o=""}){return e.jsxs("div",{className:"datum",children:[e.jsx("dt",{children:a}),e.jsxs("dd",{children:[l.valor===null||l.verificar?"Dado em verificação":`${new Intl.NumberFormat("pt-BR").format(l.valor)}${o}`,e.jsxs("small",{children:["Fonte: ",l.fonte]})]})]})}export function ModelARButton({markerRoute}) {
  return e.jsx(P,{className:"button secondary",to:markerRoute,children:"Ver com a câmera"});
}
const Guide=g.lazy(()=>import("./field-guide.js?v=descobertas"));function Re(){const{id:a}=me(),l=pe(),o=he(),t=l.continents.find(h=>h.id===a),i=Me(t?.id);if(!t)return e.jsx(fe,{to:"/mapa",replace:!0});const f=isNiloPreview(o)||l.unlocked.includes(t.id),p=be(t);return f?e.jsxs("main",{className:"continent-page",children:[o.state?.organizerPublicView===!0?e.jsxs("div",{className:"organizer-public-preview-bar",children:[e.jsx("span",{children:"Visualização pública do conteúdo publicado"}),e.jsx(P,{className:"button secondary back-button",to:"/organizador",children:"Voltar ao Organizador"})]}):e.jsx(P,{className:"back-link back-button",to:"/mapa",children:"← Voltar ao mapa"}),o.state?.discovered===!0&&e.jsxs("div",{className:"notice success discovery-notice",role:"status",children:[e.jsx("span",{"aria-hidden":"true",children:"✦"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Continente descoberto!"}),e.jsxs("p",{children:[t.nome," agora faz parte da sua coleção. Vamos conhecer?"]})]}),e.jsx(P,{className:"button secondary",to:"/mapa",children:"Minha coleção"})]}),e.jsxs("div",{className:"page-heading",children:[e.jsxs("div",{children:[e.jsx("span",{className:"eyebrow",children:isNiloPreview(o)?"Prévia da ficha":"✓ Continente descoberto"}),e.jsxs("h1",{children:[t.nome,e.jsx("span",{className:"title-dot",style:{background:t.cor}})]})]}),e.jsx(ModelARButton,{markerRoute:"/ar/"+t.id+"?modo=marcador"})]}),t.id==="america"&&e.jsx(g.Suspense,{fallback:null,children:e.jsx(Guide,{place:t,continent:t,expedition:true})}),e.jsxs("div",{className:"explore-layout",...(t.id==="america"?{id:"relevo-america",role:"region","aria-label":"Relevo 3D da América",tabIndex:-1}:{}),children:[e.jsx($e,{file:p.file,name:t.nome,placeId:t.id,points:p.points,listedPoints:t.pontosTuristicos,terrainNote:p.note},t.id),e.jsxs("section",{className:"fact-card country-sheet",ref:i.sheetRef,children:[t.id!=="antartida"&&e.jsx("div",{className:"sheet-grip","aria-hidden":"true",onPointerDown:i.onPointerDown,onPointerMove:i.onPointerMove,onPointerUp:i.onPointerUp,onPointerCancel:i.onPointerCancel,onLostPointerCapture:i.onLostPointerCapture,children:e.jsx("span",{})}),e.jsx("img",{className:"fact-art",src:S(t.fichaCurta.ilustracao),alt:t.fichaCurta.ilustracaoAlt}),e.jsxs("div",{className:"fact-heading",children:[e.jsx(J,{name:"book"}),e.jsx("span",{children:"Sua ficha de descobertas"})]}),e.jsx(g.Suspense,{fallback:null,children:e.jsx(Guide,{place:t,continent:t,points:p.points,year:l.year},t.id)}),t.id!=="antartida"&&e.jsx(P,{className:"button secondary country-entry",to:`/paises/${t.id}`+(isNiloPreview(o)?"?previa=guias":""),children:"Conhecer os países →"})]})]}),e.jsxs("div",{className:"study-actions",children:[e.jsx(P,{className:"button primary",to:`/atividade/${t.id}`,children:"Fazer atividade ✦"}),e.jsx(P,{className:"button secondary back-button",to:"/mapa",children:"Voltar ao mapa"})]})]}):e.jsxs("main",{className:"narrow locked-page",children:[o.state?.organizerPublicView===!0?e.jsxs("div",{className:"organizer-public-preview-bar",children:[e.jsx("span",{children:"Visualização pública do conteúdo publicado"}),e.jsx(P,{className:"button secondary back-button",to:"/organizador",children:"Voltar ao Organizador"})]}):null,e.jsxs("header", { className: "discovery-header", children: [
  o.state?.organizerPublicView !== true && e.jsx(P, { className: "back-link back-button", to: "/mapa", children: "← Voltar ao mapa" }),
  e.jsxs("div", { className: "discovery-title", children: [
    e.jsx("h1", { children: t.nome }),
    e.jsxs("span", { className: "discovery-state", children: [e.jsx(J, { name: "lock" }), "Ainda não descoberto"] }),
  ] }),
  e.jsx("p", { className: "discovery-lead", children: "Encontre o QR Code na folha da turma." }),
  e.jsx("a", { className: "button secondary", href: S("segredo.html?tema=bandeiras"), children: "Jogar bandeiras" }),
] }),e.jsx(Te,{image:t.dicaQr?.imagem}),e.jsx("p",{children:t.dicaQr?.texto}),e.jsxs("div",{className:"actions",children:[e.jsxs(P,{className:"button primary",to:`/qr/${t.id}`,children:[e.jsx(J,{name:"scan"}),"Ler o QR "+geographicName(t.id,t.nome,"de")]}),e.jsx(P,{className:"button secondary",to:`/ar/${t.id}?modo=marcador`,children:"Usar marcador da folha"})]}),e.jsx("p",{className:"micro",children:"Para guardar este continente na coleção, leia o QR aqui no app ou aponte a câmera para o marcador da folha."})
]})}const Ie=Object.freeze(Object.defineProperty({__proto__:null,Datum:Q,default:Re},Symbol.toStringTag,{value:"Module"}));export{Ie as C,Q as D,$e as M};
