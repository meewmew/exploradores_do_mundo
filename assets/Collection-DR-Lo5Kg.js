import {freePlay} from "./index-zxHCLM7o.js";
import {MapHeader,Modal} from "./TravelBook.js";
import { geographicName } from "./geographic-articles.js";
import{j as e,a as y,I as p,L as N,c as x,b as C,r as c,d as k,u as E,i as $,e as S,f as R}from"./index-zxHCLM7o.js";import{W as w}from"./WorldMap-CGSkSXUN.js?v=mapa-inteiro";import{s as h}from"./preferences-BbItp_3J.js";function I({continent:n,discovered:a,completed:d,selected:o,onSelect:i}){return e.jsxs("article",{className:`continent-card destination-${n.id} ${a?"discovered":""} ${o?"selected":""}`,children:[e.jsxs("button",{className:"continent-select",onClick:i,"aria-label":`${n.nome}, ${a?"disponível. Abrir continente":"ainda não descoberto. Ver dica do QR"}`,children:[e.jsx("span", { className: "destination-art", "aria-hidden": true, children: e.jsx("span", {
    className: "destination-silhouette",
    style: { "--silhouette-image": `url("${y(`images/silhouettes/${n.id}.svg`)}")` },
  }),
}),e.jsxs("span",{className:"destination-copy",children:[e.jsx("span",{className:"destination-name",children:n.nome}),e.jsx("span",{className:"card-state",children:a?"✓ Disponível":e.jsxs(e.Fragment,{children:[e.jsx(p,{name:"lock"}),"A descobrir"]})})]}),e.jsx(p,{name:"chevron-right"})]}),a&&e.jsxs(N,{className:"card-activity",to:`/atividade/${n.id}`,children:[d?"★ Concluída · refazer":"Fazer atividade",e.jsxs("span",{className:"sr-only",children:" "+geographicName(n.id,n.nome,"de")})]})]})}function Q({beforeOpen:a,initiallyOpen:d=!1}){const{continents:o}=x(),i=C(),[r,l]=c.useState(d),j=c.useRef(null),g=c.useRef(null);c.useEffect(()=>{if(!r)return;const frame=requestAnimationFrame(()=>j.current?.focus());return()=>cancelAnimationFrame(frame)},[r]);const b=()=>{l(!1),g.current?.focus()},f=t=>{h("exploradores:selected:v1",t),a?.(),i(`/qr/${t}`)};return e.jsxs("aside",{className:"camera-shortcut camera-shortcut-inline","aria-label":"Leitura de QR Code",children:[e.jsxs("button",{ref:g,className:"button camera-trigger","aria-expanded":r,onClick:()=>l(t=>!t),children:[e.jsx(p,{name:"camera"}),e.jsx("span",{children:"Ler QR Code"})]}),r&&e.jsxs("div",{className:"camera-picker",ref:j,tabIndex:-1,role:"region","aria-label":"Escolha o continente do QR",onKeyDown:t=>{t.key==="Escape"&&b()},children:[e.jsx("h2",{children:"Qual continente vamos descobrir?"}),e.jsx("p",{children:"Escolha o nome que está na sua folha."}),e.jsx("div",{className:"camera-picker-options",children:o.map(t=>e.jsx("button",{className:"button secondary",onClick:()=>f(t.id),children:t.nome},t.id))}),e.jsx("button",{className:"button secondary camera-cancel",onClick:b,children:"Cancelar"})]})]})}
const LocalGlobe = c.lazy(() => import("./Globe-2323.js?v=paises7"));

function MapViews({ selected, onSelect, continents, unlocked, discoveries, completed }) {
  const [choosing,showChoices]=c.useState(false);
  const icon = d => e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":true,children:e.jsx("path",{d})});
  const [view, setView] = c.useState("map");
  const tabs = [["map", "Mapa"], ["globe", "Globo 3D"]];
  function navigateTabs(event, index) {
    const next = {
      ArrowLeft: 1 - index,
      ArrowRight: 1 - index,
      Home: 0,
      End: 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setView(tabs[next][0]);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next].focus();
  }
  return e.jsxs("div", { className:"map-views","data-view":view, children: [
    e.jsx("div", {
      className: "map-view-tabs",
      role: "tablist",
      "aria-label": "Modo de exploração",
      children: tabs.map(([id, label], index) => e.jsx("button", {
        id: "view-" + id,
        type: "button",
        role: "tab",
        "aria-selected": view === id,
        "aria-controls": "panel-" + id,
        tabIndex: view === id ? 0 : -1,
        onClick: () => setView(id),
        onKeyDown: event => navigateTabs(event, index),
        children: [
          icon(id==="map"?"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17":"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-10 10 0 20 10-10 0-20"),
          label
        ],
      }, id)),
    }),
    e.jsxs("button",{className:"choose-place",type:"button","aria-haspopup":"dialog",onClick:()=>showChoices(true),
      children:[icon("M4 6h.1M4 12h.1M4 18h.1M9 6h12M9 12h12M9 18h12"),"Continentes",icon("M6 9l6 6 6-6")]}),
    choosing&&e.jsxs(Modal,{title:"Continentes",close:()=>showChoices(false),children:[
      e.jsx("p",{children:"Atividades concluídas · "+completed.length+" de "+continents.length}),
      e.jsx("div",{className:"continent-grid atlas-list",children:continents.map(place=>
        e.jsx(I,{continent:place,discovered:unlocked.includes(place.id),completed:completed.includes(place.id),
          selected:selected===place.id,onSelect:()=>onSelect(place.id)},place.id))})
    ]}),
    e.jsx("div", {
      id: "panel-map", role: "tabpanel", "aria-labelledby": "view-map",
      hidden: view !== "map",
      children: e.jsx(w, { selected, onSelect, interactive: true }),
    }),
    e.jsx("div", {
      id: "panel-globe", role: "tabpanel", "aria-labelledby": "view-globe",
      className: "globe-panel", hidden: view !== "globe",
      children: view === "globe" && e.jsx(c.Suspense, {
        fallback: e.jsx("p", { role: "status", children: "Carregando o globo…" }),
        children: e.jsx(LocalGlobe, { continents, unlocked, discoveries, onSelect }),
      }),
    }),
  ] });
}
function O(){const n=x(),a=C(),d=k(),o=E(),[i,r]=c.useState(()=>{const s=o.pending??h("exploradores:selected:v1");return $(s)?s:void 0}),l=S(n.completed),m=s=>{r(s),o.clearPending(),h("exploradores:selected:v1",s),a(`/continente/${s}`)};return e.jsxs("main",{className:"collection-page adventure-map-page",children:[e.jsxs("section",{className:"exploration-map exploration-board","aria-labelledby":"world-map-title",children:[e.jsx(MapHeader,{}),e.jsx(Q,{initiallyOpen:d.state?.chooseQr===!0}),e.jsx(MapViews,{selected:i,onSelect:m,continents:n.continents,unlocked:n.unlocked,discoveries:n.discoveries,completed:l})]}),!freePlay()&&o.pending&&!n.unlocked.includes(o.pending)&&e.jsxs("section",{className:"notice pending-destination",children:[e.jsxs("p",{children:["Seu destino é ",e.jsx("strong",{children:n.continents.find(s=>s.id===o.pending)?.nome}),". Para descobrir o continente, leia a folha aqui no app."]}),e.jsx("button",{className:"button secondary",onClick:()=>m(o.pending),children:"Ver continente"})]}),R(n.discoveries)&&e.jsxs(N,{className:"celebration",to:"/conclusao",children:["✦ ",l.length===6?"Exploração e atividades completas!":"Os seis continentes estão no seu mapa!"," Ver conquista ↗"]})]})}export{O as default};
