import discoveries from './country-discoveries.js';
import { geographicName,placeArticle } from "./geographic-articles.js";
import {L as Link,r as React,n as readingForYear} from './index-zxHCLM7o.js';
import {voiceLevels} from './nilo-america.js?v=pingo';
import {GuideImage} from "./GuideImage.js";
import capitalPins from './guide-capitals.js';
import {linaDiscoveries} from './lina-discoveries.js';
import {guideContinentFacts} from './guide-continent-facts.js';

const names={pingo:'Pingo',cora:'Cora',nilo:'Nilo',lina:'Lina',tito:'Tito'};
const andean=new Set(['PER','BOL','CHL','ARG','ECU','COL','VEN']);
const andesSpeech='Os Andes são uma longa cadeia de montanhas na América do Sul. Olhe o lado oeste do mapa, perto do oceano Pacífico. Consegue encontrar a fileira de picos?';
const actionPaths={
  relief:'M2 19 10 4l4.5 8 2.5-4 5 11ZM7 10l3 2 3-2m1.5 2 2 3.5',
  map:'m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16',
  audio:'M3 9h4l5-4v14l-5-4H3Zm13-1q4 4 0 8m3-11q7 7 0 14',
  stop:'M5 5h14v14H5Z',
};
function actionIcon(name){
  return React.createElement('svg',{width:20,height:20,viewBox:'0 0 24 24','aria-hidden':true,
    fill:name==='stop'?'currentColor':'none',stroke:'currentColor',strokeWidth:1.8,
    strokeLinecap:'round',strokeLinejoin:'round'},React.createElement('path',{d:actionPaths[name]}));
}
const text=v=>Array.isArray(v)?v.filter(Boolean).join(' '):v;
function topics(place,continent,photo,points,year){
  const groups=[];
  const section=(label,guide,build)=>{
    const items=[];
    build((q,reply,map,caption,recording=false)=>{if(text(reply))items.push({q,reply:text(reply),map,caption,recording})});
    if(items.length)groups.push({label,guide,items});
  };
  const country=place!==continent;
  const capitalNotes={
    NRU:'Nauru não tem capital oficial. Os escritórios do governo ficam no distrito de Yaren.',
    PSX:'Os palestinos reivindicam Jerusalém Oriental como capital. O futuro da cidade ainda é discutido.',
    ISR:'O governo de Israel fica em Jerusalém. Israel considera a cidade sua capital, e os palestinos reivindicam a parte oriental como capital. A questão continua em disputa.',
    ZAF:'Pretória é a sede do governo. O Parlamento se reúne na Cidade do Cabo, e a Suprema Corte de Apelação fica em Bloemfontein.',
    NLD:'A capital é Amsterdã. A sede do governo fica na cidade de Haia.'
  };
  const info=country && discoveries[place.id];
  const facts=country?undefined:guideContinentFacts[place.id];
  section('Cultura e histórias','lina',add=>{
    if(info){
      add('Que prato podemos conhecer?',info.food);
      add('Que tradição podemos conhecer?',info.tradition);
      add('Você sabia?',info.curiosity);
    }
    for(const [question,reply] of linaDiscoveries(place,country)){
      if(question==='Que seres vivos encontramos?')continue;
      if(country||question!=='O que mais posso aprender?')add(question,reply);
    }
    if(!country){
      const reading=[readingForYear(place,year),place.saibaMais?.texto].map(value=>value?.trim()).filter(Boolean);
      add('O que mais posso aprender?',[...new Set(reading)].join(' '));
      if(place.id==='america')add('Que tradições podemos conhecer?',place.cultura);
    }
  });
  section('Mapa e lugares','cora',add=>{
    add('Onde fica?',country?geographicName(place.id,place.nome).replace(/^./u,c=>c.toLocaleUpperCase('pt-BR'))+( ['os','as'].includes(placeArticle(place.id))?' aparecem':' aparece')+' em verde no mapa. '+(place.id==='RUS'?'A Rússia fica na Europa e na Ásia. Aqui, ela aparece na Ásia porque a maior parte do seu território fica lá.':place.regiao?'Região: '+place.regiao+'.':'Continente: '+continent.nome+'.'):place.fichaCurta.localizacao,'area',place.nome+' em verde');
    if(country){
      const cap=place.capital?.valor;
      add(place.id==='ZAF'?'Quais são as capitais?':'Qual é a capital?',capitalNotes[place.id] || (cap && (cap.endsWith('.') ? cap : cap+'.')),cap&&capitalPins[place.id]===cap?'capital':null,cap+' · em vermelho');
      add('Com quem faz fronteira?',photo?.landBorders,'area','Contorno '+geographicName(place.id,place.nome,'de')+' em verde');
    }else for(const p of points)add('Onde fica '+p.nome+'?',p.descricaoCurta,p.id,p.nome+' · ponto vermelho');
  });
  section('Animais e paisagens','nilo',add=>{
    if(place.id==='america'||andean.has(place.id))add('Onde ficam os Andes?',andesSpeech,'andes','Andes em laranja'+(country?' dentro do país':''),true);
    add('Que animal podemos encontrar?',info?.animal||facts?.animal||place.faunaFlora);
    add('Como é a paisagem?',country?photo?.overview:place.caracteristicasGeograficas);
    if(photo)add('O que aparece na foto?',photo.alt);
  });
  section('População e números','tito',add=>{
    const population=place.populacao;
    const people=population?.valor!=null&&!population.verificar
      ? (population.anoReferencia?'Em '+population.anoReferencia+', a estimativa era de ':'A estimativa é de ')+Math.round(population.valor).toLocaleString('pt-BR')+' habitantes.'
      : facts?.population || 'A ficha ainda não tem uma estimativa de população para este país.';
    add('Quantas pessoas vivem aqui?',place.id==='VAT'
      ? 'No fim de 2024, o Vaticano tinha 882 moradores.' : people);
    add('Como é o clima?',info?.climate||place.climas);
    for(const [q,d,unit] of [['Qual é a área?',place.areaKm2,' km²'],['Quantos países há na coleção?',place.quantidadePaises,' países']]){
      const value=d?.valor!=null&&!d.verificar
        ? (d.anoReferencia?'Em '+d.anoReferencia+', a estimativa era de ':'A ficha registra ')+Number(d.valor).toLocaleString('pt-BR')+unit+'.'
        : country ? '' : '';
      add(q,value);
    }
    if(!country)add('Como a coleção conta os países?',place.quantidadePaises?.criterio);
  });
  section('Missão no mapa','cora',add=>{
    add('Topa um desafio?',facts?.mission||'Encontre '+geographicName(place.id,place.nome)+' no mapa. Observe o contorno e desenhe uma forma que ajude você a reconhecê-lo depois.');
  });
  return groups;
}
export default function FieldGuide({place,continent,photo,points=[],expedition=false,year}){
  const groups=topics(place,continent,photo,points,year);
  const [group,setGroup]=React.useState(-1),[idx,setIdx]=React.useState(0),[playing,setPlaying]=React.useState(false),[notice,setNotice]=React.useState('');
  const listen=React.useRef(null), mascot=React.useRef(null), media=React.useRef(null);
  const active=groups[group],item=active?.items[idx],guide=active?.guide??'pingo';
  function stop(update=true){
    const current=media.current;
    media.current=null;
    if(current){cancelAnimationFrame(current.frame);current.audio?.pause();if(current.utterance)window.speechSynthesis?.cancel()}
    if(update){setPlaying(false);setNotice('')}
  }
  React.useEffect(()=>{const silence=event=>{if(media.current&&event.target.closest?.("button")!==listen.current)stop()};document.addEventListener("click",silence,true);document.addEventListener("change",silence,true);const hide=()=>{if(document.hidden)stop()};document.addEventListener('visibilitychange',hide);return()=>{document.removeEventListener("click",silence,true);document.removeEventListener("change",silence,true);document.removeEventListener('visibilitychange',hide);stop(false)}},[]);
  function read(answer=item){
    if(media.current){stop();return}
    const current={};media.current=current;setNotice('');setPlaying(true);
    const finish=error=>{if(media.current!==current)return;stop();if(error)setNotice('A voz está indisponível neste aparelho. A resposta está escrita acima.')};
    if(answer.recording){
      const audio=new Audio(new URL('./nilo-andes.webm',import.meta.url));current.audio=audio;
      audio.onplaying=()=>{if(media.current!==current)return;setPlaying(true);
        const mouth=mascot.current?.shadowRoot.querySelector('.mouth');
        function sync(){if(media.current!==current||!mouth)return;
          if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&mascot.current?.hasAttribute('visible')){
            mouth.style.animation='none';mouth.style.transform='scaleY('+(1+(voiceLevels.charCodeAt(Math.floor(audio.currentTime*20))||0)/40)+')';
          }
          current.frame=requestAnimationFrame(sync);
        }sync()};
      audio.onended=()=>finish(false);audio.onerror=()=>finish(true);audio.play().catch(()=>finish(true));
    }else if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
      const synth=window.speechSynthesis,u=new SpeechSynthesisUtterance(answer.reply);current.utterance=u;u.lang='pt-BR';u.rate=.92;
      const voice=synth.getVoices().find(v=>/^pt[-_]BR/i.test(v.lang));if(voice)u.voice=voice;
      u.onstart=()=>{if(media.current===current)setPlaying(true)};u.onend=()=>finish(false);u.onerror=()=>finish(true);
      synth.cancel();synth.speak(u);
    }else finish(true);
  }
  const make=React.createElement;
  const resultHeading=React.useRef(null);
  const foundAndes=expedition&&item?.map==='andes';
  React.useEffect(()=>{
    if(foundAndes)resultHeading.current?.focus();
  },[foundAndes]);
  function startExpedition(){
    const landscape = groups.findIndex(topic=>topic.guide==='nilo');
    const andes = groups[landscape].items.findIndex(answer=>answer.map==='andes');
    stop();
    setGroup(landscape);
    setIdx(andes);

  }
  if(expedition) return make('section',{className:'field-guide expedition','aria-labelledby':'expedition-title'},
    make('header',null,
      make('field-mascot',{ref:mascot,guide:'nilo',name:names.nilo,...(playing?{talking:''}:{})}),
      make('div',null,make('h2',{id:'expedition-title'},'Central de expedições'),
        make('p',null,'Você consegue encontrar a maior cadeia de montanhas da América do Sul?'),
        !foundAndes&&make('button',{className:'expedition-start',type:'button','aria-expanded':false,'aria-controls':'expedition-result',onClick:startExpedition},'Explorar com Nilo'))),
    make('div',{id:'expedition-result','aria-live':'polite'},foundAndes&&make('div',{className:'expedition-result'},
      make('div',null,make('h3',{ref:resultHeading,tabIndex:-1},'Descoberta: Cordilheira dos Andes'),make('p',null,item.reply),
        make('div',{className:'expedition-actions'},
          make('button',{type:'button',onClick:()=>document.getElementById('relevo-america')?.focus()},actionIcon('relief'),'Ver relevo 3D'),
          make(Link,{to:'/mapa'},actionIcon('map'),'Outro lugar'),
          make('button',{type:'button',ref:listen,onClick:()=>read()},actionIcon(playing?'stop':'audio'),playing?'Parar áudio':'Ouvir Nilo')),
        notice&&make('p',{role:'status'},notice)),
      make('figure',null,make(GuideImage,{src:new URL('../images/guide-maps/america.svg#andes',import.meta.url).href,alt:'Mapa da América com os Andes destacados em laranja junto ao oceano Pacífico',width:320,height:188}),
        make('figcaption',null,'Andes em laranja')))));
  return make('section',{className:'field-guide','aria-label':'Pergunte aos guias'},
    make('header',null,make('field-mascot',{key:guide,ref:mascot,guide,name:names[guide],...(playing?{talking:''}:{})}),
      make('div',null,make('h2',null,active?'Pergunte '+({cora:'à Cora',lina:'à Lina',nilo:'ao Nilo',tito:'ao Tito'}[guide]):'O que você quer descobrir?'),make('p',null,'Escolha um assunto sobre '+geographicName(place.id,place.nome)+'.'))),
    make('div',{className:'guide-topics'},groups.map((g,i)=>make('button',{key:g.label,type:'button','aria-pressed':group===i,onClick:()=>{stop();setGroup(group===i?-1:i);setIdx(0)}},g.label))),
    item&&make('div',{className:'guide-answer'},active.items.length>1?make('label',null,'Sua pergunta',make('select',{value:idx,onChange:e=>{stop();setIdx(Number(e.target.value))}},active.items.map((it,i)=>make('option',{key:i,value:i},it.q)))):make('strong',null,item.q),
      make('div',{'aria-live':'polite'},make('p',null,item.reply),
        item.map&&make('figure',null,make(GuideImage,{key:place.id+item.map,src:new URL('../images/guide-maps/'+place.id+'.svg'+(item.map==='area'?'':'#'+item.map),import.meta.url).href,alt:item.caption,width:320,height:188}),make('figcaption',null,item.caption))),
      make('button',{type:'button',ref:listen,onClick:()=>read()},playing?'Parar':'Ouvir '+names[guide]),notice&&make('p',{role:'status'},notice)));
}
