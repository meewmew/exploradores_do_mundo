import{j as e,a as y,I as p,L as N,c as x,b as C,r as c,d as k,u as E,i as $,e as S,f as R}from"./index-zxHCLM7o.js";import{W as w}from"./WorldMap-CGSkSXUN.js?v=mapa-inteiro";import{s as h}from"./preferences-BbItp_3J.js";function I({continent:n,discovered:a,completed:d,selected:o,onSelect:i}){return e.jsxs("article",{className:`continent-card destination-${n.id} ${a?"discovered":""} ${o?"selected":""}`,children:[e.jsxs("button",{className:"continent-select",onClick:i,"aria-label":`${n.nome}, ${a?"descoberto. Revisitar continente":"ainda não descoberto. Ver dica do QR"}`,children:[e.jsx("span", { className: "destination-art", "aria-hidden": true, children: e.jsx("span", {
    className: "destination-silhouette",
    style: { "--silhouette-image": `url("${y(`images/silhouettes/${n.id}.svg`)}")` },
  }),
}),e.jsxs("span",{className:"destination-copy",children:[e.jsx("span",{className:"destination-name",children:n.nome}),e.jsx("span",{className:"card-state",children:a?"✓ Descoberto":e.jsxs(e.Fragment,{children:[e.jsx(p,{name:"lock"}),"A descobrir"]})})]}),e.jsx(p,{name:"chevron-right"})]}),a&&e.jsxs(N,{className:"card-activity",to:`/atividade/${n.id}`,children:[d?"★ Concluída · refazer":"Fazer atividade",e.jsxs("span",{className:"sr-only",children:[" de ",n.nome]})]})]})}function L(){const{unlocked:n}=x(),a=Math.round(n.length/6*100);return e.jsxs("section",{className:"adventure-progress","aria-label":"Seu progresso de exploração",children:[e.jsxs("div",{className:"adventure-progress-label",children:[e.jsxs("span",{children:["Continentes descobertos: ",e.jsxs("strong",{children:[n.length," de 6"]})]}),e.jsxs("strong",{children:[a,"%"]})]}),e.jsx("progress",{max:"6",value:n.length,"aria-label":`Continentes descobertos: ${n.length} de 6, ${a}%`})]})}function Q({selected:n,beforeOpen:a,initiallyOpen:d=!1}){const{continents:o}=x(),i=C(),[r,l]=c.useState(d),[m,s]=c.useState(!1),j=c.useRef(null),g=c.useRef(null);c.useEffect(()=>{const t=document.getElementById("root");if(!t)return;const u=()=>s(t.clientWidth/parseFloat(getComputedStyle(document.documentElement).fontSize)<18),v=new ResizeObserver(u);return v.observe(t),window.addEventListener("resize",u),u(),()=>{v.disconnect(),window.removeEventListener("resize",u)}},[]),c.useEffect(()=>{r&&j.current?.focus()},[r]);const b=()=>{l(!1),g.current?.focus()},f=t=>{h("exploradores:selected:v1",t),a?.(),i(`/qr/${t}`)};return e.jsxs("aside",{className:`camera-shortcut${m?" camera-shortcut-inline":""}`,"aria-label":"Leitura de QR Code",children:[r&&e.jsxs("div",{className:"camera-picker",ref:j,tabIndex:-1,role:"region","aria-label":"Escolha o continente do QR",onKeyDown:t=>{t.key==="Escape"&&b()},children:[e.jsx("h2",{children:"Qual continente vamos descobrir?"}),e.jsx("p",{children:"Escolha o nome que está na sua folha."}),e.jsx("div",{className:"camera-picker-options",children:o.map(t=>e.jsx("button",{className:"button secondary",onClick:()=>f(t.id),children:t.nome},t.id))}),e.jsx("button",{className:"button secondary camera-cancel",onClick:b,children:"Cancelar"})]}),e.jsxs("button",{ref:g,className:"button camera-trigger","aria-expanded":r,onClick:()=>n?f(n):l(t=>!t),children:[e.jsx(p,{name:"camera"}),e.jsx("span",{children:"Ler QR Code"})]})]})}
function MapTitle() {
  return e.jsx("h1", { id: "world-map-title", children: "Mapa de exploração" });
}

const LocalGlobe = c.lazy(() => import("./Globe-2323.js?v=legenda-no-azul"));

function MapViews({ selected, onSelect, continents, unlocked }) {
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
  return e.jsxs(e.Fragment, { children: [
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
        children: label,
      }, id)),
    }),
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
        children: e.jsx(LocalGlobe, { continents, unlocked, onSelect }),
      }),
    }),
  ] });
}
function O(){const n=x(),a=C(),d=k(),o=E(),[i,r]=c.useState(()=>{const s=o.pending??h("exploradores:selected:v1");return $(s)?s:void 0}),l=S(n.completed),m=s=>{r(s),o.clearPending(),h("exploradores:selected:v1",s),a(`/continente/${s}`)};return e.jsxs("main",{className:"collection-page adventure-map-page",children:[e.jsxs("section",{className:"exploration-map exploration-board","aria-labelledby":"world-map-title",children:[e.jsx(MapTitle,{}),e.jsx(L,{}),e.jsx("p",{className:"map-mission",children:n.unlocked.length===6?"Qual continente você quer visitar de novo?": "Qual continente aparece na sua folha? Toque nele."}),e.jsx(MapViews,{selected:i,onSelect:m,continents:n.continents,unlocked:n.unlocked})]}),o.pending&&!n.unlocked.includes(o.pending)&&e.jsxs("section",{className:"notice pending-destination",children:[e.jsxs("p",{children:["Seu destino é ",e.jsx("strong",{children:n.continents.find(s=>s.id===o.pending)?.nome}),". Para descobrir o continente, leia a folha aqui no app."]}),e.jsx("button",{className:"button secondary",onClick:()=>m(o.pending),children:"Ver continente"})]}),R(n.unlocked)&&e.jsxs(N,{className:"celebration",to:"/conclusao",children:["✦ ",l.length===6?"Exploração e atividades completas!":"Os seis continentes estão no seu mapa!"," Ver conquista ↗"]}),e.jsxs("p",{className:"activity-progress",children:[e.jsx(p,{name:"spark"}),"Atividades concluídas: ",e.jsxs("strong",{children:[l.length," de 6"]})]}),e.jsx("p",{className:"map-invitation",children:n.unlocked.length<6?"Encontre os QR codes para descobrir os continentes.":"Você descobriu os seis continentes. Continue aprendendo!"}),e.jsx("div",{className:"section-label",children:e.jsx("h2",{children:"Os seis continentes"})}),e.jsx("div",{className:"continent-grid",children:n.continents.map(s=>e.jsx(I,{continent:s,discovered:n.unlocked.includes(s.id),completed:l.includes(s.id),selected:i===s.id,onSelect:()=>m(s.id)},s.id))}),e.jsx(Q,{selected:i,initiallyOpen:d.state?.chooseQr===!0})]})}export{O as default};
