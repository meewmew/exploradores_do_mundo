import {companion} from "./CoverEarthArtwork.js";
import {CharacterPortrait, readCharacter} from "./ExplorerCharacterCards.js";
import {readSavedCharacter} from "./character-theme.js";
import {r as React, c as useTravel, e as completedIds, freePlay, localPreview} from "./index-zxHCLM7o.js";
const h=React.createElement;
export function Mundi(){
  return h("div",{className:"buddy","aria-hidden":true,dangerouslySetInnerHTML:{__html:companion}});
}
function Avatar(){
  return readSavedCharacter()?h(CharacterPortrait,{character:readCharacter()}):null;
}
export function Modal({title,close,children}){
  const ref=React.useRef(null);
  React.useEffect(()=>{
    const dialog=ref.current;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  return h("dialog",{ref,className:"travel-dialog","aria-label":title,onCancel:close,
    onClick:event=>{if(event.target===ref.current)close()}},
    h("div",null,
      h("div",{className:"travel-heading"},
        h(Avatar),h("h2",{tabIndex:-1},title),
        h("button",{className:"exit-book",type:"button","aria-label":"Fechar",onClick:close},
          h("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":true},
            h("path",{d:"M3.5 3.5l9 9m0-9-9 9",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round"})))),
      children))
}
const inks={africa:"#ab551b",america:"#246442",antartida:"#296887",asia:"#a3374f",europa:"#674899",oceania:"#93421a"};
export function Seal({id,nome,active=true,done=false}){
  const shape = new URL("../images/silhouettes/"+id+".svg",import.meta.url);
  return h("span",{className:"seal"+(active?" stamped":""),title:nome,style:{"--stamp":inks[id],"--shape":"url('"+shape.href+"')"}},
    h("i",{"aria-hidden":true}),h("b",null,nome),done&&h("strong",{"aria-label":"Atividade concluída"},"★"));
}
function stamps(data){
  const done=completedIds(data.completed);
  return h("div",{className:"seals"},...data.continents.map(place=>
    h(Seal,{key:place.id,id:place.id,nome:place.nome,active:data.discoveries.includes(place.id),done:done.includes(place.id)})))
}
export function Book({close}){
  const data=useTravel();
  const [game,setGame]=React.useState(0);
  if(game)return h(Memory,{key:game,continents:data.continents,reset:()=>setGame(game+1),close:()=>setGame(0)});
  return h(Modal,{title:"Passaporte",close},
    h("p",null,localPreview?"Prévia local · Todos os continentes liberados":(freePlay()?"Exploração livre":"Aventura da turma")+" · "+data.unlocked.length+" de 6 carimbos"),
    stamps(data),
    h("div",{className:"book-tip"},h(Mundi),h("p",null,"Cada QR Code dá um carimbo e libera o continente e seus países. Termine a atividade para ganhar uma estrela.")),
    completedIds(data.completed).length===6&&h("button",{className:"button primary",onClick:()=>window.print()},"Imprimir certificado"),
    completedIds(data.completed).length===6&&h("strong",{className:"certificate"},"Grande explorador do mundo · Completei as atividades dos seis continentes!"),
    h("button",{className:"button primary",onClick:()=>setGame(1)},"Jogo da memória"),
    h("a",{className:"button secondary",href:"./segredo.html?tema=mochila"},"Desafio da mochila"),
    h("p",null,h("a",{href:"./fontes.html",target:"_blank",rel:"noopener noreferrer"},"Fontes e licenças ↗")))
}
export function MapHeader(){
  const [opened,set]=React.useState(false);
  const {discoveries,continents}=useTravel();
  const prompt=discoveries.length===continents.length?"Você descobriu todos os continentes!":"Leia o QR Code da folha para colorir o mapa.";
  return h("header",{className:"travel-bar"},
    h("img",{className:"travel-compass",src:"./images/bussola-capa.svg",alt:""}),
    h("h1",{id:"world-map-title"},freePlay()?"Meu mapa":"Aventura da turma"),
    h("div",{className:"map-prompt"},prompt),
    h("button",{className:"pass",type:"button","aria-haspopup":"dialog",onClick:()=>set(true)},
      h("svg",{viewBox:"0 0 46 54","aria-hidden":true},
        h("rect",{x:6,y:7,width:35,height:42,rx:5,fill:"#fffdf6"}),
        h("rect",{x:4,y:4,width:35,height:42,rx:5,fill:"var(--sky-blue)"}),
        h("path",{d:"M10 5v40M18 38h13M15 23h18M24 14q-9 9 0 18 9-9 0-18"}),
        h("circle",{cx:24,cy:23,r:9})),
      h("span",null,"Passaporte",h("small",null,discoveries.length+" de "+continents.length+" carimbos"),
        h("span",{className:"stamp-track","aria-hidden":true},h("span",{style:{width:(100*discoveries.length/continents.length)+"%"}}))),
      h("span",{"aria-hidden":true},"›")),
    opened&&h(Book,{close:()=>set(false)}))
}

function Memory({continents,close,reset}){
  const [deck]=React.useState(()=>{
    const cards=[...continents,...continents];
    for(let i=cards.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [cards[i],cards[j]]=[cards[j],cards[i]];
    }
    return cards;
  });
  const [open,flip]=React.useState([]);
  const [pairs,collect]=React.useState([]);
  React.useEffect(()=>{
    if(open.length!==2)return;
    const [a,b]=open.map(index=>deck[index].id);
    const timer=setTimeout(()=>{
      if(a===b)collect(prev=>[...prev,a]);
      flip([]);
    },a===b?300:1350);
    return ()=>clearTimeout(timer);
  },[open,deck]);
  return h(Modal,{title:"Jogo da memória",close},
    h("p",{role:"status"},pairs.length===6?"Você encontrou todos os continentes!":"Encontre os pares · "+pairs.length+" de 6"),
    h("div",{className:"memory-cards"},...deck.map(({nome,id},index)=>{
      const found=pairs.includes(id),visible=found||open.includes(index);
      return h("button",{key:index,className:found?"match":"",disabled:visible,
        "aria-label":visible?nome:"Virar carta "+(index+1),
        onClick:()=>{if(open.length<2)flip([...open,index])}},
        h("span",{className:"card-flip","aria-hidden":true},
          h("span",{className:"card-back"},h("svg",{viewBox:"0 0 72 54",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"},
            h("path",{d:"M24 18 66 7 53 39 41 30 35 39 35 27Z M35 27 66 7 41 30 M27 37q-4 2-6 4m-6 3-4 2m-5 1-3 1"}))),
          h("span",{className:"card-face"},h(Seal,{id,nome}))))
    })),
    h("button",{className:"button primary",onClick:reset},"Jogar de novo"),
    h("button",{className:"button secondary",onClick:close},"Voltar ao passaporte"))
}
