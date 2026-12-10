import countryFacts from './lina-country-facts.js';

const stories = {
  africa: [
    ["Como se guarda uma história sem papel?","No Mali, já se passou de geração em geração, pela fala, um conjunto de ensinamentos conhecido como Carta do Mandén. Ele ensina maneiras de viver juntos e resolver conflitos em paz.","https://ich.unesco.org/en/decisions/4.COM/13.59"],
  ],
  america: [
    ["Como surgiu o milho que comemos?","Há cerca de 9 mil anos, povos do atual México começaram a cultivar uma planta silvestre chamada teosinto. Ao plantar sementes de gerações sucessivas, ajudaram a transformar a planta no milho de hoje.","https://www.si.edu/newsdesk/releases/new-research-reveals-earliest-evidence-corn-new-world"],
    ["O que acontece numa roda de capoeira?","Na roda de capoeira, duas pessoas jogam no centro enquanto as outras cantam, batem palmas e tocam instrumentos. O berimbau ajuda a marcar o ritmo.","https://www.gov.br/cultura/pt-br/assuntos/noticias-defeso-eleitoral/roda-de-capoeira-patrimonio-cultural-do-brasil-une-luta-danca-e-musica/"],
  ],
  asia: [
    ["Dá para fazer papel com casca de árvore?","Na China, artesãos misturam fibras de casca de árvore e palha de arroz para fazer o papel Xuan. Ele absorve tinta e é usado em pinturas e na arte de desenhar letras.","https://ich.unesco.org/en/RL/traditional-handicrafts-of-making-xuan-paper-00201"],
  ],
  europa: [
    ["Como se imprimia um livro na Europa de Gutenberg?","No século 15, Johannes Gutenberg usou letras de metal que podiam ser arrumadas para montar uma página. Depois de imprimir, dava para reaproveitar as mesmas letras em outra página.","https://mainz.de/en/microsite/gutenberg/erfindung/"],
  ],
  oceania: [
    ["Como navegar sem GPS?","Em comunidades do Pacífico, navegadores aprenderam a usar pistas como estrelas e ondas para encontrar o caminho em canoas. Esse conhecimento é ensinado de geração em geração.","https://www.unesco.org/en/links/canoe"],
    ["Como contar histórias desenhando na areia?","Em Vanuatu, há uma tradição de fazer desenhos com o dedo na areia, muitas vezes com uma linha contínua. Os desenhos podem ajudar a lembrar histórias, canções e outros saberes da comunidade.","https://ich.unesco.org/en/RL/vanuatu-sand-drawings-00073?RL=00073"],
  ],
  antartida: [
    ["Por que cientistas estudam bolhas no gelo?","Quando a neve vira gelo, pequenas bolhas de ar ficam presas. Na Antártida, cientistas estudam essas bolhas para descobrir como era o ar da Terra há muito tempo.","https://www.antarctica.gov.au/science/climate-processes-and-change/antarctic-palaeoclimate/million-year-ice-core/"],
    ["Onde o pinguim-imperador guarda o ovo?","O pai equilibra o ovo em cima dos pés e o protege do frio com uma dobra de pele e penas. Assim ele mantém o ovo aquecido enquanto a mãe vai ao mar buscar comida.","https://legacy.bas.ac.uk/about_antarctica/wildlife/birds/penguins/emperor.php"],
  ],
  PER: [
    ["Dá para contar usando nós?","Os incas usavam cordões com nós chamados quipus para guardar informações. A posição dos nós ajudava a registrar quantidades, como a de produtos guardados.","https://www.si.edu/collections/snapshot/quipu"],
    ["Como se faz o ceviche peruano?","No Peru, é comum preparar ceviche com peixe cru, suco de limão, pimenta e sal. Cada região pode usar ingredientes diferentes para acompanhar o prato.","https://ich.unesco.org/es/RL/practicas-y-significados-asociados-a-la-preparacion-y-consumo-del-ceviche-expresion-de-la-cocina-tradicional-peruana-01952"],
    ["Quem tece na ilha de Taquile?","Na ilha peruana de Taquile, crianças e adultos participam de uma tradição antiga de tecer e tricotar. As peças fazem parte da roupa do dia a dia da comunidade.","https://ich.unesco.org/en/RL/taquile-and-its-textile-art-00166"],
  ],
  MEX: [
    ["Como surgiu o milho que comemos?","Há cerca de 9 mil anos, povos do atual México começaram a cultivar uma planta silvestre chamada teosinto. Ao plantar sementes de gerações sucessivas, ajudaram a transformar a planta no milho de hoje.","https://www.si.edu/newsdesk/releases/new-research-reveals-earliest-evidence-corn-new-world"],
  ],
  BRA: [
    ["O que acontece numa roda de capoeira?","Na roda de capoeira, duas pessoas jogam no centro enquanto as outras cantam, batem palmas e tocam instrumentos. O berimbau ajuda a marcar o ritmo.","https://www.gov.br/cultura/pt-br/assuntos/noticias-defeso-eleitoral/roda-de-capoeira-patrimonio-cultural-do-brasil-une-luta-danca-e-musica/"],
  ],
  COL: [
    ["O que se vê no Carnaval de Barranquilla?","Nesse carnaval colombiano, desfilam grupos com fantasias, máscaras e danças como a cumbia. A festa reúne tradições indígenas, africanas e europeias.","https://ich.unesco.org/es/RL/carnaval-de-barranquilla-00051"],
  ],
  MLI: [
    ["Como se guarda uma história sem papel?","No Mali, já se passou de geração em geração, pela fala, um conjunto de ensinamentos conhecido como Carta do Mandén. Ele ensina maneiras de viver juntos e resolver conflitos em paz.","https://ich.unesco.org/en/decisions/4.COM/13.59"],
  ],
  CHN: [
    ["Dá para fazer papel com casca de árvore?","Na China, artesãos misturam fibras de casca de árvore e palha de arroz para fazer o papel Xuan. Ele absorve tinta e é usado em pinturas e na arte de desenhar letras.","https://ich.unesco.org/en/RL/traditional-handicrafts-of-making-xuan-paper-00201"],
  ],
  DEU: [
    ["Como se imprimia um livro na Europa de Gutenberg?","No século 15, Johannes Gutenberg usou letras de metal que podiam ser arrumadas para montar uma página. Depois de imprimir, dava para reaproveitar as mesmas letras em outra página.","https://mainz.de/en/microsite/gutenberg/erfindung/"],
  ],
  VUT: [
    ["Como contar histórias desenhando na areia?","Em Vanuatu, há uma tradição de fazer desenhos com o dedo na areia, muitas vezes com uma linha contínua. Os desenhos podem ajudar a lembrar histórias, canções e outros saberes da comunidade.","https://ich.unesco.org/en/RL/vanuatu-sand-drawings-00073?RL=00073"],
  ],
  FSM: [
    ["Qual dinheiro é usado na Micronésia?","Nos Estados Federados da Micronésia, usa-se o dólar dos Estados Unidos.","https://www.elibrary.imf.org/view/journals/002/2024/066/article-A002-en.xml"],
  ],
};

const countrySource = 'https://github.com/mledoze/countries';
const formatList = new Intl.ListFormat('pt-BR', { type: 'conjunction' });
const generic = /^(?:continente\s*:|regi[aã]o\s*:|no mapa desta cole[cç][aã]o\b|faz parte d[aeo]\s)/i;

export function linaDiscoveries(place, isCountry) {
  const discoveries = [...(stories[place.id] ?? [])];
  const seen = new Set(discoveries.map(([, reply]) => reply.toLowerCase()));
  const append = (question, value, source) => {
    const reply = (Array.isArray(value) ? value.filter(Boolean).join(' ') : value)?.trim();
    if (!reply || generic.test(reply) || seen.has(reply.toLowerCase())) return;
    seen.add(reply.toLowerCase());
    discoveries.push([question, reply, source]);
  };

  append('Você sabia?', isCountry ? place.curiosidade : place.fichaCurta?.curiosidade);
  if (place.id !== 'america') append('Que tradições podemos conhecer?', place.cultura);

  const [languages, currencies] = countryFacts[place.id] ?? [[], []];
  if (languages.length) {
    const examples = formatList.format(languages.slice(0, 4));
    const reply = languages.length === 1
      ? `Uma das línguas usadas no país é ${examples}.`
      : `Entre as línguas usadas no país estão ${examples}.`;
    append('Que línguas são faladas por aqui?', reply, countrySource);
  }
  if (currencies.length) {
    const examples = formatList.format(currencies.slice(0, 3));
    const reply = currencies.length === 1
      ? `Para fazer compras, usa-se a moeda chamada ${examples}.`
      : `Entre as moedas usadas no país estão ${examples}.`;
    append('Que dinheiro se usa por aqui?', reply, countrySource);
  }

  append('Que seres vivos encontramos?', place.faunaFlora);
  append('O que mais posso aprender?', place.saibaMais?.texto);
  return discoveries;
}
