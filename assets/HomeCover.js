import {stars,comet,constellation} from "./NotebookSky.js";
import {figures} from "./NightFigures.js";
import CapaTerra, {CoverMoon, useCoverScene} from "./CoverEarthArtwork.js";
import CoverPlane from "./CoverPlane.js";
import {u as useJourney, j as jsx, I as Icon, b as useNavigate, r as React, s as setOrganizer} from "./index-zxHCLM7o.js";
import { CharacterEditor, saveCharacter, CharacterPortrait, readCharacter } from "./ExplorerCharacterCards.js";


import {readSavedCharacter, characterStorageKey} from "./character-theme.js";
import {chooseMode,freePlay,localPreview,c as useData} from "./index-zxHCLM7o.js";
import {Book, Modal} from "./TravelBook.js";
const h=React.createElement;
const coverTitle="Exploradores do Mundo";
const names=["Cruzeiro do Sul","Órion","Ursa Maior","Ursa Menor","Escorpião","Leão","Cassiopeia","Cisne","Pégaso","Andrômeda","Gêmeos","Touro"];
// Same order as NightFigures. Sources: IAU Constellations and NASA Night Sky Network.
const skyNotes=[
  ["Quatro estrelas desenham uma cruz. No hemisfério sul, ela ajuda a descobrir a direção sul.", "Imagine que o braço mais comprido continua além do pé da cruz. Essa linha aponta para perto do polo sul celeste."],
  ["Órion é o caçador. As três estrelas alinhadas no seu cinturão são conhecidas no Brasil como Três Marias.", "Encontre o cinturão. Perto dele fica a Nebulosa de Órion, uma nuvem de gás e poeira onde nascem estrelas."],
  ["Sete estrelas da Ursa Maior lembram uma panela com cabo. Elas formam apenas uma parte da grande ursa.", "Ache as quatro estrelas da panela. As duas da borda oposta ao cabo ajudam a localizar a Estrela Polar."],
  ["Na ponta da cauda da Ursa Menor fica a Estrela Polar. Ela aparece bem perto do polo norte celeste.", "Imagine uma colher pequena. A Estrela Polar fica no fim do cabo. Ao longo da noite, as outras estrelas parecem girar ao redor dela."],
  ["O desenho de Escorpião faz uma curva parecida com a cauda de um escorpião. A estrela avermelhada Antares marca o coração do animal.", "Siga a fileira de estrelas até a ponta que se curva como um anzol. Consegue imaginar o ferrão?"],
  ["O Leão tem uma estrela brilhante chamada Régulo. Ela fica na base de uma curva que lembra uma foice.", "Procure a curva que forma a cabeça e a juba. Do outro lado, três estrelas desenham um triângulo."],
  ["Cinco estrelas formam o zigue-zague de Cassiopeia. Na mitologia grega, Cassiopeia era uma rainha.", "Vire a cabeça para o lado. Dependendo da posição do desenho no céu, você pode enxergar um W ou um M."],
  ["Imagine um cisne voando de asas abertas. Deneb, a estrela mais brilhante dessa constelação, marca a cauda da ave.", "Localize o ponto onde as linhas se cruzam. As asas e o corpo formam um desenho conhecido como Cruz do Norte."],
  ["Pégaso é o cavalo alado da mitologia grega. O desenho mais fácil de reconhecer é o Grande Quadrado de Pégaso.", "Ache os quatro cantos do quadrado. Um deles é Alpheratz, estrela que pertence à constelação vizinha, Andrômeda."],
  ["Na direção dessa constelação vemos a Galáxia de Andrômeda. Ela fica tão longe que sua luz leva cerca de 2,5 milhões de anos para chegar até nós.", "Siga os ramos de estrelas. A galáxia fica ao fundo e, em um céu bem escuro, parece uma pequena mancha de luz."],
  ["Castor e Pólux são duas estrelas brilhantes que representam as cabeças dos irmãos gêmeos da mitologia grega.", "Imagine duas pessoas lado a lado. Siga as linhas a partir das cabeças para encontrar os corpos dos irmãos."],
  ["A estrela alaranjada Aldebarã marca um olho do Touro. Perto dela, vemos um grupo de estrelas chamado Híades.", "Procure um V no desenho. Ele representa o rosto do touro. As duas linhas que se estendem para longe são os chifres."]
];
function nextNight(previous=[]){
  const remaining=previous.length>1?previous.slice(1):figures.map((_,i)=>i);
  const options=remaining.filter(i=>i!==previous[0]);
  const pick=options[Math.floor(Math.random()*options.length)];
  return [pick,...remaining.filter(i=>i!==pick)];
}
function NightSky(){
  const [deck,setDeck]=React.useState(()=>nextNight());
  const [right,setRight]=React.useState(true);
  const [selected,select]=React.useState(null);
  const id=deck[0];
  return h(React.Fragment,null,
    h("button",{type:"button",className:"sky-figure","data-side":right?"right":"left",
      "aria-label":"Conhecer a constelação de "+names[id],"aria-haspopup":"dialog",
      onClick:()=>select(id),onAnimationIteration:e=>{
        if(e.animationName==="sky-reveal"){
          setDeck(nextNight(deck));
          setRight(value=>!value);
        }
      }},h(SkyDrawing,{id})),
    selected!==null&&h(Modal,{title:names[selected],close:()=>select(null)},
      h("section",{className:"sky-notes"},
        h("div",{className:"star-chart"},h(SkyDrawing,{id:selected})),
        h("p",null,skyNotes[selected][0]),
        h("h3",null,"Olhe o desenho"),
        h("p",null,skyNotes[selected][1]),
        h("small",null,"As linhas são imaginárias. Elas ajudam a reconhecer as estrelas no céu."))))
}
function SkyDrawing({id}){
  const d=figures[id];
  const dots=[...new Set(d.match(/\d+,\d+/g))].map(pair=>pair.split(",").map(Number));
  const left=Math.min(...dots.map(p=>p[0]))-6;
  const width=120-2*left;
  return h("svg",{viewBox:`${left} 0 ${width} 60`,"aria-hidden":true},
      h("path",{d,pathLength:1,fill:"none",stroke:"var(--sky-blue)",strokeWidth:1.3,strokeLinejoin:"round"}),
      dots.map(([cx,cy],i)=>h("circle",{key:i,cx,cy,r:i%4===0?2.6:1.7,fill:i%4===0?"var(--sunny)":"var(--star-light)"})));
}
const BackgroundStars=React.memo(function BackgroundStars(){
  const layer=React.useRef(null);
  React.useLayoutEffect(()=>{
    const sky=layer.current.querySelector("svg");
    const cover=layer.current.parentElement;
    const art=cover.querySelector(".role-art");
    function arrange(){
      const bounds=sky.getBoundingClientRect();
      if(!bounds.width)return;
      // Cover the full range of Mundi's poses, including the telescope and boots.
      const band=art.getBoundingClientRect();
      const boxes=Array.from(cover.querySelectorAll(".ink-title,.cover-sketch,.tools,.launch-row"),el=>el.getBoundingClientRect());
      boxes.push({left:band.left+.23*band.width,right:band.right-.23*band.width,
        top:band.top-8,bottom:band.bottom+12});
      const constellation=cover.querySelector(".sky-figure").getBoundingClientRect();
      boxes.push(constellation);
      const frame=layer.current.getBoundingClientRect();
      const stars=Array.from(sky.children);
      for(const star of stars){
        star.dataset.origin ??= star.getAttribute("transform")||"";
        star.setAttribute("transform",star.dataset.origin);
        star.style.visibility="";
      }
      const positions=stars.map(star=>star.getBoundingClientRect());
      const free=(x,y,rx,ry,gap=18)=>boxes.every(b=>x+rx+gap<b.left||x-rx-gap>b.right||y+ry+gap<b.top||y-ry-gap>b.bottom);
      const parked=[];
      const inside=(x,y,rx,ry)=>x>=frame.left+rx+12&&x<=frame.right-rx-12&&y>=frame.top+ry+8&&y<=frame.bottom-ry-8;
      const apart=(x,y,rx)=>parked.every(([u,v,r])=>Math.hypot(x-u,y-v)>rx+r+17);
      // Add small glints in the free pockets next to the drawings, in screen pixels.
      const lights=[];
      for(const side of [-1,1]){
        const center=band.left+band.width/2;
        const span=side<0?center-frame.left:frame.right-center;
        const limit=frame.width<520?4:8;
        let count=0;
        for(let i=1;i<=140&&count<limit;i++){
          const x=center+side*span*(.43+.53*((i*.618034)%1));
          const y=band.top+band.height*((i*.38197+i*i*.0741+(side+1)*.08)%1);
          const radius=count%3===0&&i<65?5:1.6;
          if(!inside(x,y,radius,radius)||!free(x,y,radius,radius,frame.width<360?13:18)||!apart(x,y,8))continue;
          parked.push([x,y,12]);
          lights.push('<g transform="translate('+(x-frame.left)+' '+(y-frame.top)+')">'+
            (radius===5?'<path d="M0 -6 Q1 -1 5 0 Q1 1 0 6 Q-1 1 -5 0 Q-1 -1 0 -6Z"/>':'<circle r="1.6"/>')+'</g>');
          count++;
        }
      }
      positions.forEach((p,i)=>{
        const x=p.x+p.width/2,y=p.y+p.height/2,rx=p.width/2,ry=p.height/2;
        if(free(x,y,rx,ry)&&inside(x,y,rx,ry)&&apart(x,y,rx)){
          parked.push([x,y,rx]);
          return;
        }
        if(frame.width<520 && i%2===0){stars[i].style.visibility="hidden";return}
        // Test locations in expanding rings, including the glow around each star.
        for(let r=16;r<frame.height+frame.width;r+=12){
          for(let j=0;j<16;j++){
            const angle=(j+i)*Math.PI/8;
            const dx=r*Math.cos(angle),dy=r*Math.sin(angle),a=x+dx,b=y+dy;
            if(!inside(a,b,rx,ry))continue;
            if(!free(a,b,rx,ry)||!apart(a,b,rx))continue;
            stars[i].setAttribute("transform","translate("+(dx*640/bounds.width)+" "+(dy*670/bounds.height)+") "+stars[i].dataset.origin);
            parked.push([a,b,rx]);
            return;
          }
        }
        stars[i].style.visibility="hidden";
      });

      // Fill the largest remaining gaps first. Fixed offsets keep the sky stable on resize.
      const pockets=[];
      const limit=Math.min(36,Math.round(frame.width*frame.height/19000));
      for(let i=1;i<=limit*18;i++){
        const x=frame.left+frame.width*((i*.75487767)%1);
        const y=frame.top+frame.height*((i*.56984029)%1);
        if(x<frame.left+36||!inside(x,y,6,6)||!free(x,y,6,6,9))continue;
        let room=Infinity;
        for(const [u,v,r] of parked)room=Math.min(room,Math.hypot(x-u,y-v)-r);
        if(room>24)pockets.push({x,y,room});
      }
      pockets.sort((a,b)=>b.room-a.room);
      let added=0;
      for(const {x,y,room} of pockets){
        if(added>=limit)break;
        const sparkle=added%3===0&&room>32;
        if(!apart(x,y,sparkle?13:9))continue;
        parked.push([x,y,sparkle?9:5]);
        const size=sparkle?1+(added%5)*.12:1.3+(added%4)*.32;
        lights.push(`<g transform="translate(${x-frame.left} ${y-frame.top}) rotate(${added%2?12:-10})" opacity=".85">`+
          (sparkle?`<path transform="scale(${size})" d="M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6Z"/>`:`<circle r="${size}"/>`)+'</g>');
        added++;
      }
      layer.current.querySelector(".side-stars").innerHTML=lights.join("");
    }
    const observer=new ResizeObserver(arrange);
    observer.observe(cover);
    observer.observe(art);
    observer.observe(cover.querySelector(".launch-row"));
    observer.observe(cover.querySelector(".tools"));
    observer.observe(cover.querySelector(".ink-title"));
    observer.observe(sky);
    arrange();
    const changes=new MutationObserver(arrange);
    changes.observe(cover.querySelector(".sky-figure"),{attributes:true,attributeFilter:["data-side"]});
    return ()=>{observer.disconnect();changes.disconnect()};
  },[]);
  return h("span",{ref:layer,className:"star-layer","aria-hidden":true,dangerouslySetInnerHTML:{__html:stars+'<svg class="side-stars" width="100%" height="100%"></svg>'}});
});
export default function Home(){
  const cover = useCoverScene();
  const journey=useJourney(), navigate=useNavigate(), data=useData();

  const loadPlayer=()=>readSavedCharacter()?readCharacter():null;
  const [player,setPlayer]=React.useState(loadPlayer);
  const [destination,setDestination]=React.useState(()=>!player && journey.pending && new URLSearchParams(location.search).get("continente")===journey.pending ? journey.pending : null);
  const [panel,show]=React.useState(destination?"create":"");
  React.useEffect(()=>{
    const sync=event=>{if(event.key===characterStorageKey||event.key===null)setPlayer(loadPlayer())};
    window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[]);
  const close=()=>{
    show("");
    if(destination){
      const url=new URL(location.href);
      url.searchParams.delete("continente");
      history.replaceState(history.state,"",url);
      journey.clearPending();
      setDestination(null);
    }
  };
  async function play(){
    setOrganizer(false);
    chooseMode(localPreview || freePlay());
    await data.refresh();
    journey.choose("explorer");
    journey.clearPending();
    journey.finishInstructions();
    navigate("/mapa");
  }
  return h("main",{className:"role-choice journal","aria-labelledby":"choose-title"},
    h(NightSky),
    h(BackgroundStars),
    h("span",{className:"role-sun","aria-hidden":true},h(CoverMoon,{scene:cover.scene})),h(CoverPlane),
    h("h1",{id:"choose-title",className:"ink-title"},
      h("span",null,coverTitle),h("span",{"aria-hidden":true},coverTitle)),
    h(CapaTerra,cover),
    h("div",{className:"launch-row"},
      h("span",{className:"shooting-star","aria-hidden":true,dangerouslySetInnerHTML:{__html:comet}}),
      h("button",{className:"play-now",onClick:player ? play : ()=>show("create")},h("span",{"aria-hidden":true},"▶ "),"Jogar"),
      h("span",{className:"star-plane","aria-hidden":true,dangerouslySetInnerHTML:{__html:constellation}})),
    h("nav",{className:"tools"},
      h("button",{onClick:()=>show("bag")},h(Icon,{name:"compass"}),"Mochila"),
      h("button",{title:"Personagem",onClick:()=>show("avatar")},player?h(CharacterPortrait,{character:player}):h(Icon,{name:"spark"}),h("span",{className:"player-name"},player?.name||player?.role||"Personagem")),
      h("button",{onClick:()=>navigate("/configuracoes",{state:{fromCover:true}})},h(Icon,{name:"settings"}),"Ajustes")),
    panel==="bag"&&h(Book,{close}),
    (panel==="avatar"||panel==="create")&&h(Modal,{title:"Quem vai viajar?",close},...["Explorador","Exploradora"].map(role=>h("button",{key:role,className:"route-choice",onClick:()=>show(panel==="create"?role+"-play":role)},role))),
    panel.startsWith("Explor")&&h(CharacterEditor,{role:panel.split("-")[0],submitLabel:destination?"Pronto":"Salvar personagem",onSave:character=>{saveCharacter(character);setPlayer(character);close();if(destination)navigate("/continente/"+destination,{replace:true});else if(panel.endsWith("-play"))play()},onClose:close})
  )
}
