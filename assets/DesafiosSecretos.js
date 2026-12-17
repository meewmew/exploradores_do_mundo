import {narrate,stopReading} from './narration.js';
import {countries, extraRounds} from './secret-questions.js?v=expedicao';
import {flagClues, flagAnswer} from './flag-clues.js';

const arts = {
  panda: '<path d="M43 43a19 19 0 1 1 25-22q19-5 37 3a19 19 0 1 1 25 21q13 9 15 24c2 21-21 32-58 32-38 0-58-13-57-34q1-13 13-24Z"/>',
  giraffe: '<path d="m26 61 5-14 47-2 12-11 10-23 13-2 1-7 5 1 1 7 7 1 3-6 5 2-1 7 13 8-4 8-24-4-8 40-6 8 4 23h-9l-7-23-30 1-2 22h-9l-3-26-13-5-7 28h-8l3-34-8 2-5 13-6-3 7-20Z"/>',
  penguin: '<path d="M76 16c10-16 31-12 39 4l18 8-15 4c-1 13 13 30 17 43l-9 5-12-10 3 20 11 7-21 4-11-4-15 3-15-4 11-8-2-19-12 13-9-4 13-31q-5-12 9-31Z"/>',
  deer: '<path d="M83 81C55 77 49 47 63 19c20 13 25 32 20 62Zm9 0c28-4 34-34 20-62-20 13-25 32-20 62Z"/>',
  bear: '<path d="M48 73c6-19 23-26 40-22 19 0 31 13 37 28q0 20-36 17-42 1-41-23Z"/><ellipse cx="48" cy="43" rx="8" ry="10"/><ellipse cx="68" cy="31" rx="8" ry="11"/><ellipse cx="90" cy="28" rx="8" ry="11"/><ellipse cx="111" cy="33" rx="8" ry="10"/><ellipse cx="128" cy="46" rx="8" ry="10"/>',
  cat: '<path d="M54 76c3-11 14-17 23-22 5-4 10-1 13 2 7-4 15-4 21 2 10 8 18 21 11 29-6 7-17 4-25 0q-8 4-16 0c-12 4-31 2-27-11Z"/><ellipse cx="55" cy="43" rx="8" ry="11"/><ellipse cx="76" cy="27" rx="8" ry="12"/><ellipse cx="100" cy="27" rx="8" ry="12"/><ellipse cx="122" cy="43" rx="8" ry="11"/>',
  snow: '<path d="M24 87 73 17l28 40 18-28 41 58Z" fill="#cbe4ed"/><path d="m56 41 17-24 20 29-11-4-6 8-9-11Z" fill="#fffdf6"/><path d="m111 42 8-13 16 23-10-5-5 5Z" fill="#fffdf6"/>',
  desert: '<circle cx="126" cy="25" r="14" fill="#ffcf77"/><path d="M8 85q42-7 68-43 35 38 95 43Z" fill="#efc585"/><path d="M8 85q78-25 112-15 22 10 51 15" fill="none"/>',
  forest: '<path d="M12 84h150M40 84V32m-18 27 18-39 19 40Zm60 25V21m-21 34L82 6l23 50Zm45 29V42m-17 23 17-35 19 35Z" fill="#a4c889"/>',
  river: '<path d="M15 43 41 12l25 31m-31-23 6 5 6-4" fill="none"/><path d="M48 36c0 29 82-11 72 25-6 17 24 8 35 29" stroke="#4699b2" stroke-width="8" fill="none"/><path d="M101 25c-3 15-19 21-13 26" stroke="#4699b2" stroke-width="4" fill="none"/><path d="M128 90q12-8 22 0t21 0m-48 11q12-8 22 0t21 0" stroke="#4699b2" fill="none"/>',
  sky: '<path d="M90 23v48M72 46h37" fill="none" stroke="#e9be69" stroke-dasharray="3 4"/><g fill="#f9d77d" stroke="none"><circle cx="90" cy="23" r="4"/><circle cx="90" cy="71" r="5"/><circle cx="72" cy="46" r="3.5"/><circle cx="109" cy="46" r="3.5"/><circle cx="31" cy="25" r="2"/><circle cx="147" cy="27" r="2"/><circle cx="134" cy="86" r="2"/><circle cx="38" cy="73" r="2"/></g>',
};

const challenges = {
  mochila: {
    title: "Monte sua mochila",
    lead: "Resolva cinco missões. Cada acerto de primeira vale uma estrela. Se errar, use a pista e tente de novo.",
  },
  animais: {
    title: "Que animal é esse?", lead: "Use as pistas para descobrir como cada animal vive.",
    source: ["Smithsonian · Animais", "https://nationalzoo.si.edu/animals"],
    rounds: [
      ["Quem tem orelhas redondas e gosta de bambu?", ["Panda-gigante", "Girafa", "Pinguim"], 0, "Nas montanhas da China, o panda-gigante segura o bambu com a ajuda de um osso do pulso que funciona como um polegar.", "panda", "Silhueta de um rosto com orelhas redondas"],
      ["Quem alcança folhas com esse pescoço comprido?", ["Panda-gigante", "Girafa", "Pinguim"], 1, "Nas savanas africanas, a girafa enrola a língua comprida nos ramos e puxa as folhas para a boca.", "giraffe", "Silhueta com quatro pernas e um pescoço bem comprido"],
      ["Quem tem asas que usa como nadadeiras?", ["Girafa", "Panda-gigante", "Pinguim"], 2, "Pinguins nadam com as asas. O pinguim-imperador vive na Antártida.", "penguin", "Silhueta de uma ave com duas nadadeiras"],
    ],
  },
  bandeiras: {
    title: "De quem é a bandeira?", lead: "Escolha o país e veja onde ele fica.",

  },
  rio: {
    title: "Siga o rio", lead: "Acompanhe o caminho da água do começo ao fim.",
    source: ["USGS · Rios e ciclo da água", "https://www.usgs.gov/water-science-school/science/rivers-streams-and-creeks"],
    rounds: [
      ["Como chamamos o lugar onde um rio começa?", ["Foz", "Nascente", "Oceano"], 1, "Na nascente, a água começa o seu caminho pelo rio.", "river", "Rio que sai perto das montanhas, recebe outro curso de água e chega ao mar"],
      ["Um rio menor se junta ao rio principal. Como chamamos esse rio menor?", ["Afluente", "Foz", "Nascente"], 0, "Um afluente leva água a outro rio.", "river", "Um curso menor se junta ao rio principal"],
      ["O rio chegou ao mar. Que nome damos ao lugar onde ele desemboca?", ["Afluente", "Nascente", "Foz"], 2, "A foz é onde o rio desemboca, por exemplo, no mar.", "river", "O rio termina próximo às ondas do mar"],
    ],
  },
  acampamento: {
    title: "Onde você acamparia?", lead: "Compare as paisagens e imagine como seria acordar em cada uma.",
    rounds: [
      ["Onde você esperaria ver dunas e encontrar pouca água disponível?", ["Floresta úmida", "Deserto arenoso", "Montanha nevada"], 1, "No deserto, há pouca chuva. Alguns desertos têm dunas de areia.", "desert", "Dunas de areia e sol"],
      ["Onde a sombra das copas e a umidade seriam pistas?", ["Deserto arenoso", "Montanha nevada", "Floresta úmida"], 2, "Na floresta úmida, as copas podem fazer muita sombra.", "forest", "Copas de várias árvores"],
      ["Onde seria preciso se preparar para o frio da neve?", ["Montanha nevada", "Deserto arenoso", "Floresta úmida"], 0, "A montanha nevada pede preparo para o frio e para o terreno escorregadio.", "snow", "Montanhas com neve no topo"],
    ],
  },
  pegadas: {
    title: "Quem passou por aqui?", lead: "Repare no número de dedos e no formato de cada marca.",
    source: ["National Park Service · Pegadas de animais", "https://home.nps.gov/articles/000/animal-track-matching-apis.htm"],
    rounds: [
      ["Qual animal deixa uma marca de casco dividido em duas partes?", ["Urso-negro", "Veado-de-cauda-branca", "Lince-vermelho"], 1, "O veado tem o casco dividido em duas partes. A marca pode lembrar um coração.", "deer", "Duas marcas largas, lado a lado, de um casco dividido"],
      ["Quem pode deixar uma pegada grande com cinco dedos?", ["Urso-negro", "Lince-vermelho", "Veado-de-cauda-branca"], 0, "O urso-negro tem cinco dedos em cada pata.", "bear", "Uma almofada grande com marcas de cinco dedos"],
      ["De quem pode ser esta pegada de quatro dedos, sem marcas claras de unhas?", ["Veado-de-cauda-branca", "Urso-negro", "Lince-vermelho"], 2, "O lince-vermelho costuma deixar quatro marcas de dedos e raramente mostra as garras na pegada.", "cat", "Uma almofada com quatro marcas de dedos e sem marcas de unhas"],
    ],
  },
  ceu: {
    title: "O céu do outro lado do mundo", lead: "As estrelas que você consegue ver mudam conforme o lugar de onde você olha.",
    source: ["NASA · Como se orientar pelas estrelas", "https://science.nasa.gov/solar-system/what-is-the-north-star-and-how-do-you-find-it/"],
    rounds: [
      ["Qual formação de estrelas ajuda a encontrar o sul?", ["Cruzeiro do Sul", "Estrela Polar", "Sol"], 0, "O Cruzeiro do Sul pode ajudar a encontrar a direção sul.", "sky", "Quatro estrelas ligadas em forma de cruz"],
      ["Qual estrela ajuda a encontrar o norte no hemisfério norte?", ["A Lua", "Estrela Polar", "Cruzeiro do Sul"], 1, "A Estrela Polar fica perto do ponto do céu que indica o norte."],
      ["Por que o céu parece diferente em lugares distantes?", ["As estrelas trocam de lugar toda noite", "Cada lugar tem uma Lua", "Vemos partes diferentes do céu"], 2, "Como a Terra é redonda, nossa posição muda a parte do céu que conseguimos ver."],
    ],
  },
};

const $ = id => document.getElementById(id);
const key = new URLSearchParams(location.search).get("tema");
const challenge = Object.hasOwn(challenges, key) ? challenges[key] : null;
const regions={africa:"África",america:"América",asia:"Ásia",europa:"Europa",oceania:"Oceania"};
const idRegion=new URLSearchParams(location.search).get("regiao");
const region=key==="bandeiras"&&Object.hasOwn(regions,idRegion)?regions[idRegion]:null;
if(region){
  const back=document.querySelector(".back");
  back.href="./#/continente/"+idRegion;
  back.textContent="‹ "+region;
  challenge.title="Bandeiras";
}
const round = $("secret-round");
const title = $("round-title");
const feedback = $("round-feedback");
const optionsNode = $("round-options");
const next = $("round-next");
let current = 0;
let rounds = [];

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// These pairs are nearly indistinguishable in the flag artwork used here.
const similarFlags = { IDN: "MCO", MCO: "IDN", TCD: "ROU", ROU: "TCD" };

let stars = 0;
function newRound() {
  stars = 0;
  const bank = key === "bandeiras" ? countries.filter(row=>!region||row[2]===region)
    : key === "mochila" ? extraRounds.mochila.map(([question, correct, b, c, d, explanation, hint]) =>
      [question, [correct, b, c, d], 0, explanation, null, null, null, hint])
    : [
    ...challenge.rounds,
    ...extraRounds[key].map(([question, correct, second, third, explanation]) =>
      [question, [correct, second, third], 0, explanation]),
  ];
  const storageKey = "segredo-ultima-rodada-" + key;
  let previous;
  try { previous = sessionStorage.getItem(storageKey); } catch {}
  const pool = key === "mochila" && previous
    ? bank.filter(([question]) => !previous.split("|").includes(question))
    : bank;
  const selected = shuffled(pool.length >= 5 ? pool : bank).slice(0, key === "mochila" ? 5 : 3);
  const signature = rows => rows.map(([id]) => id).sort().join("|");
  if (signature(selected) === previous) {
    selected[2] = shuffled(bank.filter(item => !selected.includes(item)))[0];
  }
  try { sessionStorage.setItem(storageKey, signature(selected)); } catch {}
  rounds = selected.map(item => {
    if (key !== "bandeiras") return item;
    const [id, name, continent] = item;
    const others = shuffled(bank.filter(([otherId]) => otherId !== id && otherId !== similarFlags[id])).slice(0, 2);
    return ["De qual país é esta bandeira?", [name, ...others.map(country => country[1])],
      0, flagAnswer(id, name, continent), id, flagClues[id], id];
  });
}

function image(src, alt) {
  const img = document.createElement("img");
  let attempt = 0;
  function retry() {
    if (!img.isConnected) return;
    const url = new URL(src, document.baseURI);
    url.searchParams.set("retryImage", String(++attempt));
    img.src = url.href;
  }
  img.onerror = () => {
    if (attempt === 0) {
      setTimeout(retry, 450);
      return;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Tentar abrir a imagem de novo";
    button.onclick = () => { button.replaceWith(img); retry(); };
    img.replaceWith(button);
    button.focus({preventScroll:true});
  };
  img.src = src;
  img.alt = alt;
  return img;
}

function showPicture(name, alt) {
  const art = $("round-art");
  art.replaceChildren();
  art.classList.toggle("night", name === "sky");
  if (!name) return;
  if (!arts[name]) { art.append(image("./images/flags/" + name + ".svg", alt)); return; }
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 176 110");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", alt);
  svg.setAttribute("fill", "#315368");
  svg.setAttribute("stroke", "#315368");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("stroke-linecap", "round");
  svg.innerHTML = arts[name];
  art.append(svg);
}


if(key==="bandeiras")document.body.classList.add("flag-journal");
function present() {
  stopReading();
  document.querySelector(".listen-game")?.remove();
  const [question, options, answer, explanation, picture, alt, map, hint] = rounds[current];
  let firstTry = true;
  title.textContent = question;
  $("round-progress").textContent = (region?region+" · ":"")+"Desafio " + (current + 1) + " de " + rounds.length;
  feedback.textContent = "";
  feedback.removeAttribute("data-result");
  $("round-map").replaceChildren();
  optionsNode.replaceChildren();
  next.hidden = true;
  showPicture(picture, alt);
  const clue = $("round-clue");
  clue.hidden = key !== "bandeiras";
  clue.textContent = key === "bandeiras" ? "Pista: " + alt : "";
  {
    const listen=document.createElement("button");
    listen.type="button";
    listen.className="listen-game";
    listen.textContent="♫ Ouvir a pergunta";
    let cancel;
    listen.onclick=()=>{
      if(cancel) return cancel();
      const lines=[question,clue.hidden?"":clue.textContent,...Array.from(optionsNode.children,b=>b.textContent)];
      if(feedback.textContent){
        if(key==="mochila" && feedback.dataset.result==="correct"){
          lines.push(explanation);
          if(current+1===rounds.length)lines.push("Mochila pronta!");
          lines.push(stars+" de "+rounds.length+" acertos de primeira.");
        }else lines.push(feedback.textContent);
      }
      listen.textContent="Parar áudio";
      cancel=narrate(lines,error=>{
        cancel=null;
        listen.textContent=error?"Áudio indisponível. Tentar novamente":"♫ Ouvir a pergunta";
      });
    };
    optionsNode.after(listen);
  }
  for (const [i, label] of shuffled([...options.entries()])) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = () => {
      stopReading();
      if (i !== answer) {
        firstTry = false;
        button.disabled = true;
        feedback.dataset.result = "retry";
        feedback.textContent = hint ? "Pista: " + hint : key === "bandeiras"
          ? "Outra pista! O nome começa com “"+options[answer].slice(0,2)+"…”."
          : "Quase! Observe a pista e tente outra opção.";
        optionsNode.querySelector("button:not(:disabled)")?.focus();
        return;
      }
      for (const choice of optionsNode.children) choice.disabled = true;
      button.dataset.correct = "true";
      feedback.dataset.result = "correct";
      feedback.textContent = explanation;
      if (key === "mochila") {
        if (firstTry) stars++;
        const last = current + 1 === rounds.length;
        feedback.textContent += (last ? " Mochila pronta! " : " ") + "★ " + stars + " de " + rounds.length + " acertos de primeira.";
      }
      if (map) $("round-map").append(image("./images/guide-maps/" + map + ".svg", "Mapa com " + label + " destacado"));
      next.hidden = false;
      next.textContent = current + 1 < rounds.length ? "Próximo desafio" : "Jogar de novo";
      next.focus();
    };
    optionsNode.append(button);
  }
}

if (challenge) {
  $("secret-title").textContent = challenge.title;
  document.title = challenge.title + " · Exploradores do Mundo";
  $("secret-lead").textContent = challenge.lead;
  round.hidden = false;
  if (challenge.source) {
    const source = document.createElement("a");
    source.textContent = challenge.source[0];
    source.href = challenge.source[1];
    $("secret-source").append(source);
  }
  newRound();
  present();
  next.onclick = () => {
    current += 1;
    if (current === rounds.length) { current = 0; newRound(); }
    present();
    title.focus();
  };
} else {
  $("secret-lead").textContent = "Volte à capa e toque em um desenho para descobrir um desafio.";
}
