import { j as jsx } from "./index-zxHCLM7o.js";

const ink = "#403437";
const cream = "#fff3d5";
const path = (d, fill = "none", props = {}) => jsx.jsx("path", { d, fill, ...props });
const dot = (cx, cy, r, fill) => jsx.jsx("circle", { cx, cy, r, fill, stroke: "none" });

function frontCap(color, badge) {
  const seam = {stroke:cream, opacity:.55, strokeWidth:1.4};
  return [
    path("M42 60C41 35 54 20 80 20S119 35 118 60L111 64Q80 54 49 64Z", color),
    path("M60 51Q61 28 80 20Q99 28 100 51", "none", seam),
    path("M76 20Q76 15 80 15Q84 15 84 20Z", color, {strokeWidth:1.4}),
    badge ? path("M80 28L82 34L88 36L82 38L80 44L78 38L72 36L78 34Z",badge,{strokeWidth:1})
      : path("M71 39L78 31L82 36L85 33L90 39Z",cream,{stroke:"none"}),
    path("M46 55Q80 43 114 55L118 63Q117 67 108 65Q80 60 52 65Q43 67 42 63Z",color),
    path("M43 64Q80 55 117 64Q115 67 108 65Q80 61 52 65Q45 67 43 64Z",ink,{strokeWidth:1}),
    path("M47 60Q80 51 113 60","none",seam),
  ];
}

function hat(style, color) {
  const seam = { stroke: "#fff", opacity: .42, strokeWidth: 1.4 };
  switch (style) {
    case "Chapéu": return [
      path("M45 53 Q47 42 51 30 Q53 22 63 26 L74 31 Q81 33 89 27 Q99 20 106 27 L116 54Z", color),
      path("M46 45 Q79 54 113 44 L116 53 Q80 64 44 54Z", "#735749"),
      path("M31 51 Q44 49 52 53 Q82 59 110 51 Q124 46 131 50 Q134 55 120 59 Q82 73 42 61 Q26 57 31 51Z", color),
    ];
    case "Boné": return frontCap(color);
    case "Chapéu de pescador": return [
      path("M50 45 L56 27 Q77 18 99 26 L109 46Z", color),
      path("M50 44 Q77 51 110 43 L122 57 Q86 68 38 58Z", color),
      path("M44 55 Q80 63 116 55", "none", seam),
    ];
    case "Boina": return [
      path("M41 53 C29 42 47 25 68 22 C90 15 114 24 119 36 Q123 48 106 55Z", color),
      path("M43 51 Q73 55 109 47 L109 55 Q80 62 45 60Z", color),
      path("M78 22 Q78 16 83 15", "none", { strokeWidth: 3 }),
    ];
    case "Gorro": return [
      path("M44 53 Q45 24 67 21 Q77 18 81 16 Q109 20 114 51Z", color),
      path("M59 45 Q59 30 71 24 M74 45 Q73 32 80 22 M91 44 Q93 32 87 23", "none", seam),
      path("M43 48 Q75 53 113 46 Q118 46 118 51 L117 59 Q85 65 43 60 Q40 54 43 48Z", color),
      dot(81, 15, 6, color),
    ];
    default: return [];
  }
}

function explorerGirlHat(style, color, bowColor) {
  const ribbon = "#edd9af";
  const stitching = { stroke: cream, opacity: .62, strokeWidth: 1.3 };
  switch (style) {
    case "Chapéu": return [
      path("M48 53 Q48 24 77 22 Q105 21 111 52Z", color),
      path("M48 44 Q80 50 111 42 L113 53 Q81 60 46 53Z", ribbon),
      path("M26 52 Q36 47 53 52 Q77 59 105 51 Q125 45 139 49 Q143 58 127 63 Q103 70 72 66 Q46 66 26 57 Q21 55 26 52Z", color),
      path("M29 55 Q71 73 131 55", "none", stitching),
      path("M104 46 Q94 37 92 42 Q90 48 102 50 Q95 53 95 58 L104 54 L109 58 L108 50 Q124 46 120 40 Q116 37 106 46Z", bowColor, { strokeWidth: 1.4 }),
      dot(105, 48, 2.5, bowColor === "#edd9af" ? "#b99161" : bowColor),
    ];
    case "Boné": return frontCap(color, ribbon);
    case "Chapéu de pescador": return [
      path("M47 49 L52 32 Q56 21 79 22 Q101 22 105 32 L112 47Z", color),
      path("M48 47 Q82 53 110 45 Q115 46 123 57 L126 61 Q118 67 109 62 Q101 66 94 63 Q83 68 75 63 Q66 67 57 62 Q47 66 34 61Z", color),
      path("M43 58 Q80 65 118 56", "none", stitching),
      ...[52, 61, 70, 79, 88, 97, 106].map(x => dot(x, 53.5, 1.15, ribbon)),
    ];
    case "Boina": return [
      path("M38 50 C29 39 40 29 61 22 C81 15 108 18 121 33 Q130 44 114 53 Q105 59 77 57Z", color),
      path("M40 49 Q68 54 109 48 L112 55 Q76 63 43 58Z", color),
      path("M84 20 Q87 15 91 16", "none", { strokeWidth: 2.5 }),
      path("M104 45 Q98 44 101 41 Q100 36 104 37 Q108 34 109 39 Q114 40 110 44 Q109 48 104 45Z", ribbon, { strokeWidth: 1.1 }),
      dot(106, 42, 1.8, "#b99161"),
    ];
    case "Gorro": return [
      path("M44 53 C45 30 61 24 71 20 Q79 16 88 20 Q112 25 116 50Z", color),
      path("M57 44 Q59 32 67 28 M72 44 Q72 33 78 25 M94 44 Q92 33 86 26 M104 45 Q100 35 94 31", "none", stitching),
      path("M44 47 Q78 54 115 47 Q119 50 117 57 Q81 65 44 58 Q40 52 44 47Z", color),
      path("M49 52 Q79 59 110 52", "none", stitching),
      path("M79 22 Q72 25 71 19 Q66 18 69 13 Q67 7 74 8 Q77 3 81 8 Q87 6 88 12 Q94 17 87 20 Q85 24 79 22Z", ribbon, { strokeWidth: 1.4 }),
    ];
    default: return [];
  }
}

const hairShapes = {
  Curto: "M46 75 Q42 66 44 54 Q46 39 60 33 Q70 27 81 28 Q101 27 111 41 Q119 54 115 71 L111 77 L108 62 Q109 47 94 43 Q77 39 59 48 Q50 54 51 69 L48 77Z",
  Comprido: "M40 124 Q45 103 42 74 Q36 29 77 27 Q115 24 118 65 Q118 92 124 118 Q116 128 100 121 L58 124 Q48 128 40 124Z",
  Ondulado: "M40 119 Q46 109 40 100 Q34 91 42 81 Q46 73 41 63 Q37 49 49 38 Q63 23 82 27 Q116 24 119 57 Q114 71 120 83 Q125 91 119 99 Q116 109 126 115 Q114 129 99 120 L59 122 Q48 128 40 119Z",
  Cacheado: "M42 89 Q32 85 38 74 Q28 65 38 56 Q31 44 44 38 Q43 25 57 25 Q62 14 74 21 Q85 11 96 22 Q111 17 116 31 Q130 33 124 47 Q135 59 124 69 Q131 82 119 90 L109 95 L51 98Z",
  "Cacheado comprido": "M39 121 Q29 117 36 105 Q29 98 36 89 Q29 81 37 72 Q28 63 37 54 Q31 43 43 37 Q41 26 55 25 Q61 15 73 21 Q84 12 95 21 Q109 17 115 29 Q128 31 124 43 Q135 50 126 60 Q134 69 126 77 Q134 87 126 95 Q135 105 127 112 Q133 123 122 128 Q113 135 104 128 Q96 134 87 127 L69 127 Q61 134 53 128 Q44 133 39 121Z",
  Crespo: "M41 90 C26 86 24 71 29 62 C18 39 39 20 52 22 C58 8 79 9 88 16 C110 9 128 25 125 38 C141 49 134 73 123 79 Q124 92 111 98 L51 97Z",
  Coque: "M45 80 Q36 28 78 27 Q121 24 114 81 L105 81 L55 85Z",
  Tranças: "M44 80 Q35 29 78 27 Q122 23 115 82 L107 87 L52 88Z",
  "Todo trançado": "M45 77 C40 63 43 46 53 36 Q65 26 80 26 Q99 25 110 37 C119 47 121 65 115 77 L108 79 L52 79Z",
};

const shortBob = "M44 92 C38 86 39 71 39 59 C38 35 55 23 78 23 C107 21 121 40 121 62 Q121 85 116 96 Q107 101 98 94 L62 94 Q51 102 44 92Z";
const strands = {
  Curto: "M44 63 Q43 81 47 90 M115 60 Q117 76 113 90",
  Comprido: "M46 79 Q49 98 44 116 M51 98 L50 111 M114 84 Q112 99 118 114",
  Ondulado: "M44 75 C33 95 54 94 42 112 M117 83 Q124 91 117 101 Q114 108 119 112",
  Cacheado: "M41 57 Q33 64 41 68 M40 78 Q36 84 44 87 M119 65 Q127 70 121 76",
  "Cacheado comprido": "M39 79 Q35 86 41 91 M117 78 Q123 84 118 89 M40 102 Q37 109 43 115 M121 99 Q127 105 121 112",
  Crespo: "M39 56 Q32 63 37 68 M38 80 Q37 88 45 89 M119 58 Q128 61 124 70 M121 83 Q120 88 114 90",
};
const crownDetail = {
  Curto: "M78 31 Q64 47 48 51 M86 34 Q95 47 107 50",
  Comprido: "M79 34 Q65 49 54 51 M88 35 Q92 43 104 47",
  Ondulado: "M76 33 Q66 47 52 49 M89 34 Q96 44 105 44",
  Cacheado: "M47 41 Q44 34 54 33 M61 30 Q66 21 73 27 M92 29 Q99 22 105 32 M65 50 Q70 42 76 47",
  "Cacheado comprido": "M48 50 Q44 42 54 39 M62 32 Q68 25 74 30 M82 29 Q89 23 95 30 M105 33 Q114 35 114 42",
  Crespo: "M39 44 Q37 33 48 32 M58 28 Q62 18 74 23 M91 23 Q101 18 107 27 M113 35 Q122 37 119 43",
  Coque: "M54 48Q66 43 75 34 M89 34Q95 43 106 46 M85 21Q94 11 103 22",
  Tranças: "M80 30 L80 42 M70 34 Q52 43 50 65 M89 34 Q106 42 110 64",
};
const sidePart = "M42 84 Q37 66 43 47 C51 28 71 25 88 30 Q111 31 117 52 Q122 69 116 88 Q113 94 106 94 Q111 81 108 62 Q92 61 81 43 Q71 57 51 63 Q47 75 51 91 Q46 91 42 84Z";
const braidedHairline = "M43 75 C39 62 41 44 51 36 C61 28 70 27 80 28 C92 26 105 30 112 39 C120 49 120 63 117 75 L108 75 C110 57 100 49 80 42 C64 45 53 56 52 75Z";
const cornrowHairline = "M45 70 C42 55 47 43 54 37 Q63 28 78 28 Q98 27 109 38 C117 47 119 58 115 70 L110 73 Q111 63 108 56 L104 58 L100 53 L95 55 L90 51 L85 54 L80 50 L75 54 L70 51 L65 55 L60 53 L55 58 L52 57 Q49 64 50 73Z";
const scalpBraids = [
  "M48 62 Q47 47 59 37", "M56 54 Q56 40 67 33", "M65 51 Q65 36 74 31",
  "M74 49 Q73 37 79 31", "M83 49 Q86 38 84 31", "M92 51 Q93 40 90 32",
  "M102 54 Q103 42 96 34", "M111 63 Q112 48 104 39",
].join(" ");

const partedBraidCrown = "M46 69 C41 56 47 39 59 32 Q70 26 80 31 Q91 26 103 33 C114 41 119 56 114 69 L107 70 C105 53 94 45 80 39 C66 45 55 53 53 70Z";
const partedBraidRows = [
  "M80 32 Q62 35 49 58", "M76 36 Q58 44 48 65", "M70 43 Q55 54 51 69",
  "M82 32 Q101 35 112 58", "M86 36 Q104 44 113 65", "M93 43 Q106 54 109 69",
].join(" ");

function hangingBraid(hair, transform) {
  return jsx.jsxs("g", { transform, children: [
    path("M-2 0 Q1 -2 4 0 L5 5 Q7 7 6 11 Q8 13 7 17 Q9 19 8 23 Q10 25 9 29 Q10 32 9 35 Q10 39 8 41 L7 44 Q4 44 4 41 Q2 39 3 36 Q1 34 2 30 Q0 27 1 24 Q-1 21 0 18 Q-2 15 -1 12 Q-3 9 -2 6 Q-4 3 -2 0Z", hair, { strokeWidth: 1.35 }),
    path("M-2 5 L2 8 L5 6 M-1 12 L4 15 L7 12 M0 19 L5 22 L8 19 M1 26 L6 29 L9 26 M3 33 L7 36 L9 33 M4 39 L8 41", "none", { stroke: cream, opacity: .36, strokeWidth: .95 }),
    path("M4 42 L8 41.5", "none", { stroke: "#b58e61", strokeWidth: 1.4 }),
  ] }, transform);
}
// Each silhouette includes its own hairline and tapered sides.
const explorerCuts = {
  Curto: [
    "M46 72 L44 58 Q44 44 50 38 L46 39 Q52 30 63 27 L60 25 Q70 20 82 23 L81 20 Q101 21 110 34 Q118 44 116 59 L113 72 L110 72 L108 55 L102 47 Q81 50 62 48 L53 55 L50 72Z",
    "M54 41 Q66 28 85 28 M67 40 Q83 31 96 33",
  ],
  Degradê: [
    "M46 71 L44 56 Q44 43 52 35 Q63 26 81 26 Q102 25 111 37 Q118 45 116 59 L113 71 L110 70 L108 54 L102 46 L60 46 L53 53 L50 70Z",
    "M47 56 L51 51 M110 50 L114 55 M60 35 Q77 29 93 33",
  ],
  Topete: [
    "M46 72 L43 55 Q43 43 49 36 Q43 36 40 32 Q49 31 54 24 Q51 24 48 21 Q60 20 72 14 Q92 9 105 23 Q115 32 117 49 L115 69 L111 73 L108 55 L102 45 Q91 48 80 44 Q71 42 65 38 Q61 47 53 52 L50 71Z",
    "M51 33 Q66 30 77 21 Q86 16 94 21 M68 35 Q82 25 94 26",
  ],
  Ondulado: [
    "M46 72 L43 57 Q42 44 48 39 Q43 35 48 30 Q52 25 59 27 Q63 17 74 22 Q82 14 92 21 Q104 17 109 29 Q120 31 116 44 Q120 51 115 68 L111 72 L108 56 L103 47 Q96 54 87 46 Q80 52 71 44 Q63 52 56 48 L52 54 L50 71Z",
    "M50 36 Q55 30 62 32 Q68 25 74 29 M79 29 Q86 24 93 29",
  ],
  Cacheado: [
    "M46 70 L44 57 Q39 54 43 46 Q37 41 44 34 Q42 26 51 24 Q53 16 62 20 Q67 12 76 18 Q85 10 93 18 Q103 15 107 23 Q117 22 117 33 Q125 38 118 46 Q121 52 116 57 L114 70 L110 72 L108 55 L103 48 Q95 55 90 47 Q83 53 77 46 Q69 54 63 47 Q57 53 53 50 L50 71Z",
    "M48 39 Q47 32 54 32 M59 29 Q61 23 67 26 M76 25 Q81 20 86 25 M96 31 Q101 26 105 32",
  ],
  Crespo: [
    "M45 72 L43 55 Q38 51 41 45 Q34 37 40 30 Q38 22 46 19 Q51 12 60 15 Q68 9 77 13 Q85 7 93 13 Q105 10 110 19 Q120 19 121 29 Q128 35 121 44 Q124 51 117 56 L114 71 L110 72 L108 53 L102 46 L60 46 L53 52 L50 71Z",
    "M45 33 Q45 27 51 27 M56 23 Q59 19 64 22 M76 20 Q80 16 85 20 M103 24 Q109 22 111 29",
  ],
};

export const explorerHairstyles = [...Object.keys(explorerCuts), "Todo trançado"];

// With a hat, draw the volume behind the ears separately from the fringe.
// Both start inside the crown so short and full cuts meet the same brim.
const tuckedBack = {
  Curto: "M49 43H111 Q124 59 117 93 Q110 102 97 94 H62 Q43 103 41 90 Q36 58 49 43Z",
  Comprido: "M49 43H111 C125 61 113 91 125 119 Q116 129 100 121 L58 124 Q48 129 37 121 C47 88 34 68 49 43Z",
  Ondulado: "M49 43H111 Q124 55 119 70 C115 81 130 85 121 102 Q117 110 126 116 Q114 130 99 121 H58 Q45 130 34 117 C47 99 27 97 40 79 Q33 60 49 43Z",
  Cacheado: "M49 43H111 Q124 46 123 58 Q135 66 125 77 Q132 89 114 96 H47 Q29 91 35 79 Q24 70 37 59 Q36 50 49 43Z",
  "Cacheado comprido": "M49 43H111 Q125 49 124 60 Q136 68 126 77 Q134 87 126 95 Q135 105 127 112 Q133 123 122 128 Q113 135 104 128 Q96 134 87 127 H69 Q61 134 53 128 Q44 133 39 121 Q29 117 36 105 Q29 98 36 89 Q29 81 37 72 Q28 62 38 56 Q37 48 49 43Z",
  Crespo: "M50 43H110 C125 45 137 60 131 75 Q133 95 110 99 H51 Q26 97 29 76 C23 64 32 48 50 43Z",
};
const tuckedFringe = {
  Curto: "L104 56 96 59 98 55 78 56 81 53 57 57",
  Degradê: "L106 55 55 55",
  Topete: "Q106 56 98 53 Q90 62 70 60 L75 56 Q66 59 55 55",
  Ondulado: "Q102 62 95 56 Q86 63 78 56 Q70 64 61 56 Q57 60 53 57",
  Cacheado: "Q103 64 96 57 Q90 64 84 57 Q78 64 71 57 Q65 64 59 57 Q55 63 52 58",
  Crespo: "Q106 63 99 58 Q94 62 89 58 Q83 63 79 58 Q73 63 68 58 Q62 62 57 58 L52 61",
  "Todo trançado": "L105 60 99 56 94 59 89 55 83 58 78 55 72 59 66 56 60 60 55 57",
};
function fittedHair(style, feminine) {
  const curls = style === "Cacheado comprido" ? "Cacheado" : style;
  const fringe = feminine && ["Curto","Comprido","Ondulado"].includes(style)
    ? "Q93 62 84 53 Q72 61 54 61"
    : tuckedFringe[curls] || "Q94 55 80 51 Q66 55 54 59";
  return "M48 41 H112 Q119 53 115 72 L110 74 L108 57 " + fringe + " L50 74 45 71 Q41 55 48 41Z";
}

const basics = ["Camisa de campo", "Blusa com gola", "Camiseta"];
export const outfitOptions = {
  Exploradora: [...basics, "Jardineira", "Vestido com laço", "Moletom de gatinho", "Blusa de marinheira", "Camisa de futebol"],
  Explorador: [...basics, "Colete de trilha", "Jaqueta esportiva", "Moletom espacial", "Camisa de futebol"],
};

// Cada peça conserva as próprias combinações ao alternar de roupa.
const details = {
  "Camisa de campo": {Gola:"base",Bolso:"base",Botões:cream},
  "Blusa com gola": {Gola:cream},
  "Camiseta": {Gola:ink},
  "Jardineira": {Blusa:cream,Alças:"base",Bolso:"base",Botões:"#ffcf64",Coração:"#fa9bad"},
  "Vestido com laço": {Gola:cream,Laço:"#fa9bad",Centro:"#ffcf64"},
  "Blusa de marinheira": {Gola:"#395472",Friso:cream,Lenço:"#fa9bad"},
  "Colete de trilha": {Camiseta:cream,Gola:"base",Bolsos:"base",Botões:"#ffcf64"},
  "Jaqueta esportiva": {Gola:"base",Friso:cream,Zíper:cream,Puxador:cream,Listras:cream,Escudo:"#ffcf64",Símbolo:ink},
  "Camisa de futebol": {Mangas:"#213e56",Gola:cream,Listras:cream,Friso:"#ffcf64",Escudo:"#ffcf64",Estrela:"#213e56",Número:cream},
  "Moletom espacial": {Capuz:"base",Cordões:cream,Planeta:"#ffcf64",Anel:cream},
  "Moletom de gatinho": {Capuz:"base",Cordões:cream,Gatinho:cream,Focinho:"#fa9bad",Olhinhos:ink},
};
export function outfitColors(character,shirt) {
  const outfit=character.outfit;
  const defaults={Mangas:outfit==="Jardineira"?"blusa":"base",...details[outfit]};
  const custom=character.outfitColors?.[outfit] || {};
  const valid=c=>typeof c==="string" && /^#[a-f0-9]{6}$/i.test(c);
  return Object.fromEntries(Object.entries(defaults).map(([name,c])=>[
    name, valid(custom[name]) ? custom[name] : c==="base" ? shirt :
      c==="blusa" ? (valid(custom.Blusa)?custom.Blusa:cream) : c
  ]));
}
function outfitDetails(outfit, shirt, parts) {
  const stitch = {strokeWidth:1.3};
  switch (outfit) {
    case "Camisa de campo": return [
      path("M65 116 L79 130 L69 140 L54 123Z M94 116 L80 130 L91 139 L106 123Z", parts.Gola),
      path("M80 132 V160","none",stitch),
      path("M101 141 L118 143 L117 151 L108 154 L101 149Z", parts.Bolso, stitch),
      dot(84,137,1.6,parts.Botões), dot(84,148,1.6,parts.Botões),
    ];
    case "Blusa com gola": return [
      path("M63 117 Q65 125 80 131 Q76 143 64 138 Q56 135 54 123Z M96 117 Q93 126 80 131 Q85 143 96 137 Q103 133 106 123Z", parts.Gola),
    ];
    case "Jardineira": return [
      path("M46 124L57 120 63 137H97L103 120 114 124 107 141V162H53V141Z",shirt),
      path("M46 124L57 120 63 137H53Z M103 120L114 124 107 137H97Z",parts.Alças,{stroke:"none"}),
      path("M69 145H91V154L80 159 69 154Z",parts.Bolso,stitch),
      dot(58,137,3,parts.Botões), dot(102,137,3,parts.Botões),
      path("M80 154Q69 144 80 149Q91 144 80 154",parts.Coração,{stroke:"none"}),
    ];
    case "Vestido com laço": return [
      path("M61 118Q80 146 99 118L105 121Q80 154 55 121Z",parts.Gola),
      path("M80 137Q59 121 65 144L77 141 72 153 80 149 88 153 84 141Q101 150 95 131Q92 128 80 137Z",parts.Laço,stitch),
      dot(80,138,3.6,parts.Centro),
      path("M41 128Q54 132 50 151 M119 128Q106 132 110 151","none",stitch),
    ];
    case "Blusa de marinheira": return [
      path("M61 118L80 134 99 118 115 124 80 153 45 124Z",parts.Gola),
      path("M52 124L80 147 108 124","none",{stroke:parts.Friso,strokeWidth:2}),
      path("M80 134L93 127 85 138 89 155 80 151 72 155 76 138 67 127Z",parts.Lenço,stitch),
    ];
    case "Colete de trilha": return [
      path("M60 118L72 139V162H88V139L100 118 94 117Q80 145 66 117Z",parts.Camiseta),
      path("M52 121L65 115 72 139 55 133Z M108 121L95 115 88 139 105 133Z",parts.Gola),
      path("M45 135H65V151H45Z M95 135H115V151H95Z M45 135L55 143 65 135 M95 135L105 143 115 135",parts.Bolsos,stitch),
      dot(55,141,2,parts.Botões),dot(105,141,2,parts.Botões),
    ];
    case "Jaqueta esportiva": return [
      path("M60 119L61 111Q80 130 99 111L100 119L80 133Z",parts.Gola),
      path("M63 116Q80 132 97 116","none",{stroke:parts.Friso,strokeWidth:3}),
      path("M80 128V161","none",{stroke:parts.Zíper,strokeWidth:3}),
      path("M80 128V161","none",stitch),
      path("M78 128H82L83 135H77Z",parts.Puxador,stitch),
      path("M51 125Q34 132 29 148 M110 125Q127 132 133 148","none",{stroke:parts.Listras,strokeWidth:3.6}),
      path("M95 134L101 132L107 134V139Q107 143 101 146Q95 143 95 139Z",parts.Escudo,stitch),
      path("M97 140L100 136L102 139L104 137L105 140Z",parts.Símbolo,{stroke:"none"}),
    ];
    case "Camisa de futebol": return [
      path("M46 124L61 118Q43 133 46 162H33L32 139Z M116 124L99 118Q117 133 114 162H127L129 139Z",parts.Mangas,{stroke:"none"}),
      path("M61 119Q43 133 46 161 M99 119Q117 133 114 161","none",{stroke:parts.Friso,strokeWidth:2.3}),
      path("M56 122Q39 129 31 143 M51 129Q40 135 35 145 M104 122Q121 129 130 143 M109 129Q120 135 126 145","none",{stroke:parts.Listras,strokeWidth:2.4}),
      path("M65 116Q80 139 95 116L101 119Q96 132 80 135Q64 132 59 119Z",parts.Gola,{strokeWidth:1.5}),
      path("M62 120Q67 130 80 132Q93 130 98 120","none",{stroke:parts.Friso,strokeWidth:1.8}),
      path("M94 133L102 131L110 133V140Q110 146 102 150Q94 146 94 140Z",parts.Escudo,stitch),
      path("M102 133.5L103.9 137.5L108 138L105 141L105.7 145L102 143L98.3 145L99 141L96 138L100.1 137.5Z",parts.Estrela,{stroke:"none"}),
      path("M52 137L57 133H61V149H56.5V138L52 141Z M66 133H73L75 135V147L73 149H66L64 147V135Z M68 137V145H71V137Z",parts.Número,{fillRule:"evenodd",strokeWidth:.8}),
    ];
    case "Moletom espacial":
    case "Moletom de gatinho": return [
      path("M65 114Q31 107 51 128L72 140 80 135 88 140 109 128Q129 107 95 114Q94 125 80 131Q66 125 65 114Z",parts.Capuz),
      path("M52 118Q66 127 80 134Q94 126 108 118","none",{opacity:.42}),
      path("M64 133L62 147 M96 133L98 147","none",{stroke:parts.Cordões,strokeWidth:2.5}),
      outfit === "Moletom espacial" ? jsx.jsxs("g",{children:[
        dot(80,148,7.5,parts.Planeta),
        path("M72 147C56 160 103 144 89 144","none",{stroke:parts.Anel,strokeWidth:2.4}),
      ]}) : jsx.jsxs("g",{children:[
        path("M71 149L72 140 78 144H82L88 140 89 149Q89 156 80 156Q71 156 71 149Z",parts.Gatinho,stitch),
        dot(76,149,1.2,parts.Olhinhos),dot(84,149,1.2,parts.Olhinhos),dot(80,152,1.4,parts.Focinho),
      ]}),
    ];
    default: return [path("M61 120 Q79 143 99 120", "none", { stroke:parts.Gola,strokeWidth: 3 })];
  }
}

const mouths = {
  Feliz: "M69 92 Q79 101 91 90",
  Triste: "M71 96 Q80 87 90 95",
  Bravo: "M72 94 Q80 92 89 92",
  Surpreso: "M75 93 C75 85 87 85 87 93 C87 102 75 102 75 93Z",
  "Sorriso aberto": "M67 90 Q80 94 94 88 Q92 103 82 103 Q72 104 67 90Z",
};
const explorerGirlMouths = {
  Feliz: "M72 94 C77 98 83 98 89 93",
  Triste: "M72 98 Q79 90 87 96",
  Bravo: "M73 96 Q80 92 88 94",
  Surpreso: "M76 94 C76 87 85 87 85 94 C85 100 76 101 76 94Z",
  "Sorriso aberto": "M69 92 Q77 94 90 89 Q87 102 80 102 Q74 102 69 92Z",
};
const explorerGirlFace = "M47 67 C46 46 61 34 80 34 C101 34 115 47 113 67 C115 87 109 96 97 104 Q87 112 80 112 Q73 112 63 104 C51 96 45 87 47 67Z";
const explorerGirlBrows = "M56 67 Q62 61 71 65 M89 65 Q98 61 104 67";

// Both halves are drawn relative to the centre of the eye, then mirrored.
const frames = {
  Gatinho: {
    rim:"M-15-10Q-5-6 4-7Q14-8 12 1C10 13-9 13-12 2Z",
    arm:"M-18-5L-13-4",bridge:"M76 75Q80 72 84 75",
    light:["#ffadce","#99efe3"],color:["#91345b","#284860"],weight:2.3,
  },
  Hexagonal: {
    rim:"M-12-5L-2-10L10-6L12 4L2 10L-10 6Z",
    arm:"M-17-3H-12",bridge:"M75 75H85",
    light:["#fed98a","#8be6ee"],color:["#784298","#236360"],weight:1.9,
  },
  Oval: {
    rim:"M-13 0A13 7 0 1 0 13 0A13 7 0 1 0-13 0Z",
    arm:"M-17-2H-13",bridge:"M76 75Q80 72 84 75",
    light:["#ffe4a5","#e4e7ed"],color:["#814352","#674735"],weight:1.7,
  },
  Coração: {
    rim:"M0 11C-24-3-10-15 0-7C10-15 22-3 0 11Z",
    arm:"M-17-3H-12",bridge:"M75 76Q80 72 85 76",
    light:["#ffbdce","#fac979"],color:["#b33458","#a6424e"],weight:2,
  },
  "Clássico": {
    rim: "M-13-6 Q-5-10 7-7.5 Q13-6.5 12 0 C11 7 8 9 1 9 Q-10 10-12 2Z",
    arm: "M-17-4 L-12-3", bridge: "M76 75 Q80 72 84 75",
    light: ["#efabd2", "#93e1cf"],
    color: ["#6b385e", "#214e56"], weight: 2.15,
  },
  Quadrado: {
    rim: "M-9-7.5 H9 Q13-7.5 12.5-3 L12 4 Q12 8 8 8 H-8 Q-12 8-12 4 L-13-3 Q-13-7.5-9-7.5Z",
    arm: "M-17-4 H-12", bridge: "M76.5 74 H83.5",
    light: ["#c7b8fa", "#95c8f3"],
    color: ["#494179", "#283c60"], weight: 2.35,
  },
  Redondo: {
    rim: "M-11 0 A11 10.2 0 1 0 11 0 A11 10.2 0 1 0-11 0Z",
    arm: "M-17-3 L-11-1", bridge: "M75 76 Q80 71 85 76",
    light: ["#ffbcaf", "#ffd593"],
    color: ["#8a4552", "#74472c"], weight: 1.85,
  },
  Aviador: {
    rim: "M-12.5-3 Q-12-8-5-8 H7 Q14-8 12-1 C10 6 3 11-4 10 Q-14 9-12.5-3Z",
    arm: "M-17-4 L-12-3", bridge: "M76 75 Q80 72 84 75 M71 68.5 H89",
    light: ["#ecd2f1", "#c0dce5"],
    color: ["#644263", "#3c464f"], weight: 1.8,
  },
};
export const glassesStyles = ["Sem óculos", "Clássico", "Quadrado", "Redondo", "Aviador", "Gatinho", "Hexagonal", "Oval", "Coração"];
export function frameColor(style, feminine, complexion) {
  const frame = frames[style];
  const rgb = parseInt(complexion.slice(1), 16);
  const lightness = .299 * (rgb >> 16) + .587 * ((rgb >> 8) & 255) + .114 * (rgb & 255);
  return (lightness < 113 ? frame.light : frame.color)[feminine ? 0 : 1];
}
function eyewear(style, feminine, complexion, custom) {
  const frame = frames[style];
  const color = custom || frameColor(style,feminine,complexion);
  const tinted = style === "Aviador";
  return jsx.jsxs("g", {
    "data-glasses":style, stroke:color, strokeWidth:frame.weight, children:[
      path(frame.bridge, "none", {strokeWidth:1.9}),
      ...[64,96].map(x => jsx.jsxs("g", {
        transform:`translate(${x} 76.5) scale(${x === 96 ? -1 : 1} 1)`,
        children:[
          path(frame.arm),
          path(frame.rim, tinted ? (feminine ? "#b688e6" : "#52babc") : "#fffdf4", {
            fillOpacity:tinted ? .22 : .09,
          }),
          path("M6-4.4 L8-2", "none", {stroke:"#fff", opacity:.8, strokeWidth:1.35}),
          dot(style === "Redondo" ? -10.7 : -12.4, -2.7, .95, "#ffd98a"),
        ],
      }, x)),
    ],
  });
}

export function portraitArtwork(character, { complexion, hair, shirt, hatColor, bowColor, glassesPreview, outfitPreview }) {
  const parts=outfitColors(character,shirt);
  const wearingGlasses = Object.hasOwn(frames, character.glasses);
  const style = character.hair;
  const feminine = character.role === "Exploradora";
  const bob = feminine && style === "Curto";
  const cut = !feminine && style !== "Todo trançado" ? (explorerCuts[style] || explorerCuts.Curto) : null;
  const fullyBraided = style === "Todo trançado";
  const hangingBraids = fullyBraided && feminine;
  const curly = style === "Cacheado" || style === "Cacheado comprido" || style === "Crespo";
  const rearBow = feminine && character.accessory === "Laço atrás do cabelo";
  const tiara = feminine && character.accessory === "Tiara prateada";
  const bare = character.accessory === "Sem acessório" || rearBow || tiara;
  const back = bare ? (!cut && (bob ? shortBob : hairShapes[style])) : (feminine && tuckedBack[style]);
  const lift = {"Chapéu":9, "Boné":2, "Chapéu de pescador":8, Boina:5, Gorro:3}[character.accessory];
  const openMouth = ["Surpreso", "Sorriso aberto"].includes(character.expression);
  const curlEdge = "M45 64 Q51 69 56 62 Q62 65 67 58 Q73 64 79 56 Q84 62 90 57 Q96 65 102 62 Q107 70 115 65";
  const hairline = hangingBraids ? partedBraidCrown
    : fullyBraided ? cornrowHairline
    : style === "Tranças" ? braidedHairline
    : bob ? sidePart : cut ? cut[0] : curly
    ? curlEdge + " L115 52 Q112 35 96 32 Q78 26 62 33 Q45 38 45 55Z"
    : "M46 72 Q40 35 72 30 Q111 23 115 66 L110 78 Q105 68 104 55 Q89 57 82 48 Q71 62 51 63 L49 77Z";
  return jsx.jsxs("svg", {
    className: "character-portrait", viewBox: outfitPreview ? "21 109 118 50" : glassesPreview ? "38 53 84 50" : "0 0 160 160", "aria-hidden": true,
    focusable: false, strokeLinejoin: "round", strokeLinecap: "round", stroke: ink, strokeWidth: 2,
    children: [
      jsx.jsx("circle", { cx: 80, cy: 80, r: 79, fill: "#f8eaca", stroke: "#b39c75" }),
      path("M8 114 Q39 91 70 111 T149 110 L147 138 L13 138Z", "#ecddb9", { stroke: "none" }),
      rearBow && jsx.jsxs("g", {"data-accessory": "rear-bow", children: [
        path("M109 55 Q99 43 103 36 Q111 33 119 51 Q128 34 137 38 Q142 45 129 59 L137 77 L126 73 L122 80 L117 62Z", bowColor),
        dot(121, 55, 4, bowColor),
      ]}),
      back && path(back, hair),
      style === "Coque" && jsx.jsx("ellipse", { cx: bare ? 93 : 111, cy: bare ? 25 : 84, rx: bare ? 18 : 14, ry: 15, fill: hair }),
      path("M22 162 Q24 136 46 124 L67 116 H93 L116 124 Q138 134 140 162Z", parts.Blusa || shirt),
      path("M22 162Q24 136 46 124Q38 135 45 162Z M116 124Q138 134 140 162H113Q122 135 116 124Z",parts.Mangas,{strokeWidth:1.25}),
      path("M65 106 L65 118 Q66 129 79 131 Q92 130 95 118 L94 104Z", complexion),
      ...outfitDetails(character.outfit, shirt, parts),

      jsx.jsx("ellipse", { cx: 48, cy: 77, rx: 6, ry: 9, fill: complexion }),
      jsx.jsx("ellipse", { cx: 112, cy: 77, rx: 6, ry: 9, fill: complexion }),
      path(feminine
        ? explorerGirlFace
        : "M46 64 C46 42 61 33 80 33 C100 33 115 45 114 65 L113 81 L110 94 Q109 99 105 102 L92 112 Q88 115 82 115 L76 115 Q71 115 67 112 L54 102 Q50 99 49 93 L46 80Z",
      complexion, { strokeWidth: feminine ? 1.6 : 2 }),
      path(bare ? hairline : fittedHair(style, feminine), hair, { stroke: bare && feminine && (curly || bob) ? "none" : ink }),
      bare && bob && path("M108 62 Q92 61 81 43 Q71 57 51 63 Q47 75 51 91 M108 62 Q111 81 108 90","none",{strokeWidth:1.65}),
      bare && feminine && curly && path(curlEdge, "none", { strokeWidth: 1.55 }),
      feminine && strands[style] && path(strands[style], "none", { stroke: cream, opacity: .33, strokeWidth: 1.65 }),
      feminine && bare && crownDetail[style] && path(crownDetail[style], "none", { stroke: cream, opacity: .31, strokeWidth: 1.6 }),
      bare && hangingBraids && jsx.jsxs("g", { children: [
        path(partedBraidRows, "none", { strokeWidth: 1.35 }),
        path(partedBraidRows, "none", { stroke: cream, opacity: .36, strokeWidth: .9, strokeDasharray: "2 2.4" }),
        path("M80 32 L80 39", "none", { stroke: complexion, opacity: .65, strokeWidth: 1.1 }),
      ] }),
      bare && fullyBraided && !hangingBraids && jsx.jsxs("g", { children: [
        path(scalpBraids, "none", { opacity: .95, strokeWidth: 2.7 }),
        path(scalpBraids, "none", { stroke: cream, opacity: .64, strokeWidth: 1.5, strokeDasharray: "1.5 2.5" }),
      ] }),
      hangingBraids && [-1, 1].map(side => jsx.jsxs("g", {
        transform: "translate(" + (80 + side * 31) + " 0) scale(" + side + " 1)",
        children: [
          hangingBraid(hair, "translate(6 55) rotate(-5) scale(.8 1.48)"),
          hangingBraid(hair, "translate(1 62) rotate(-2) scale(.86 1.53)"),
          hangingBraid(hair, "translate(-4 67) rotate(3) scale(.92 1.42)"),
        ],
      }, side)),
      cut && bare && path(cut[1], "none", { stroke: cream, opacity: .32, strokeWidth: 1.45 }),
      style === "Tranças" && [-1, 1].map(side => jsx.jsxs("g", {
        transform: "translate(" + (80 + side * 32) + " 69) scale(" + side + " 1)",
        children: [
          path("M-4 0 Q0 -4 6 -2 Q12 1 9 8 Q14 11 11 17 Q16 21 13 26 Q16 30 13 36 Q15 40 11 45 L6 46 Q2 44 3 39 Q-1 36 1 31 Q-3 27 0 22 Q-5 17 -2 13 Q-6 9 -3 5 Q-6 3 -4 0Z", hair),
          path("M-4 3 Q1 3 9 8 M-3 11 Q5 11 11 17 M-2 19 Q5 19 13 26 M0 28 Q7 28 13 36 M2 36 Q8 37 13 41", "none", { opacity: .8, strokeWidth: 1.3 }),
          path("M5 45 L11 44 L12 48 L5 49Z", shirt, { strokeWidth: 1.1 }),
          path("M5 49 L11 48 Q11 52 14 56 Q8 59 4 55Z", hair, { strokeWidth: 1.3 }),
        ],
      }, side)),
      !bare && jsx.jsx("g", {
        transform: "translate(80 " + (-lift) + ") scale(" + (character.accessory==="Boné"?1.02:1.08) + " 1) translate(-80 0)",
        children: feminine ? explorerGirlHat(character.accessory, hatColor, bowColor) : hat(character.accessory, hatColor),
      }),
      tiara && jsx.jsxs("g", {"data-accessory": "silver-tiara",
        transform:curly ? "translate(80 -5) scale(1.13 1) translate(-80 0)" : undefined,
        stroke:"#596580",strokeWidth:1.4,children: [
        path("M42 57Q43 42 62 39L58 30L72 36L80 23L88 36L102 30L98 39Q117 42 118 57Q104 44 80 44Q56 44 42 57Z","#e2e8f5"),
        path("M43 56Q53 40 80 40Q107 40 117 56Q101 45 80 45Q59 45 43 56Z","#b7c6e0"),
        path("M80 29L84 36L80 41L76 36Z","#94d6ed"),
        dot(66,38,1.7,"#fff"),dot(94,38,1.7,"#fff"),
      ]}),
      path(character.expression === "Bravo" ? (wearingGlasses ? "M56 62 L70 65 M90 65 L104 62" : "M58 67 L70 71 M90 71 L102 66")
        : wearingGlasses ? "M56 65 Q62 60 71 64 M89 64 Q98 60 104 65"
        : feminine ? explorerGirlBrows
        : "M56 67 L62 65 L70 67 M90 67 L98 65 L104 66", "none", { strokeWidth: feminine ? 1.65 : wearingGlasses ? 2.35 : 3.1 }),
      ...[64, 96].map(x => jsx.jsxs("g", { transform: "translate(" + x + " 76)", children: feminine ? [
        path("M-7 0 Q-1 -10 7 0 Q1 10 -7 0Z", "#fff9ea", {stroke:"none"}),
        jsx.jsx("ellipse", {cx:0,cy:0,rx:4.1,ry:4.8,fill:character.eyeColor || "#3d2b2c",stroke:ink,strokeWidth:.55}),
        dot(0,0,2,"#241f27"),
        dot(1,-1.8,1.45,"#fff"),dot(-1.5,1.5,.65,cream),
        path("M-9 -3L-6 -1Q-1 -9 7 0 M-6 -5L-4 -3","none",{strokeWidth:1.9,transform:x===96?"scale(-1 1)":undefined}),
        jsx.jsx("ellipse",{cx:x===64?-4:4,cy:wearingGlasses?13:10,rx:5.6,ry:2.9,stroke:"none",fill:"#ed7377",opacity:.48}),
      ] : [
        jsx.jsx("ellipse", { cx: 0, cy: 0, rx: 5.6, ry: 4.5, fill: "#fff4db", stroke: "none" }),
        jsx.jsx("ellipse", { cx: 0, cy: 0, rx: 3.9, ry: 4.2, fill: character.eyeColor || "#322b31", stroke:ink,strokeWidth:.55 }),
        dot(0,0,1.8,"#241f27"),
        dot(1, -1.7, 1.1, "#fff7e1"),
      ] }, x)),
      path(feminine ? "M79 80 Q78 84 77 86 Q79 88 83 86" : "M80 76 L77 84 Q79 87 84 85", "none", { opacity: .65, strokeWidth: feminine ? 1.2 : 1.5 }),
      path(feminine ? (explorerGirlMouths[character.expression] || explorerGirlMouths.Feliz)
        : (mouths[character.expression] || mouths.Feliz), openMouth ? "#553238" : "none",
        { strokeWidth: feminine ? 1.5 : 2 }),
      wearingGlasses && eyewear(character.glasses, feminine, complexion,character.frameColor),
    ],
  });
}
