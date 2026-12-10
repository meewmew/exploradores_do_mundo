import { j as jsx } from "./index-zxHCLM7o.js";

const ink = "#403437";
const cream = "#fff3d5";
const path = (d, fill = "none", props = {}) => jsx.jsx("path", { d, fill, ...props });
const dot = (cx, cy, r, fill) => jsx.jsx("circle", { cx, cy, r, fill, stroke: "none" });

function hat(style, color) {
  const seam = { stroke: "#fff", opacity: .42, strokeWidth: 1.4 };
  switch (style) {
    case "Chapéu": return [
      path("M45 53 Q47 42 51 30 Q53 22 63 26 L74 31 Q81 33 89 27 Q99 20 106 27 L116 54Z", color),
      path("M46 45 Q79 54 113 44 L116 53 Q80 64 44 54Z", "#735749"),
      path("M31 51 Q44 49 52 53 Q82 59 110 51 Q124 46 131 50 Q134 55 120 59 Q82 73 42 61 Q26 57 31 51Z", color),
    ];
    case "Boné": return [
      path("M43 56 Q43 19 80 19 Q112 19 118 51 Q91 62 44 59Z", color),
      path("M78 23 Q95 31 96 50", "none", seam),
      path("M43 55 Q79 46 117 50 Q133 50 134 55 Q135 61 113 60 Q79 54 44 61Z", color),
    ];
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
    case "Boné": return [
      path("M43 57 C43 37 57 24 80 24 C102 24 112 35 115 51 Q90 56 49 61Z", color),
      path("M73 27 Q88 34 90 49", "none", stitching),
      path("M47 57 Q76 50 108 49 Q127 48 136 54 Q136 61 115 62 Q87 57 55 62Z", color),
      path("M89 55 Q117 52 131 56", "none", stitching),
      path("M68 40 L70 35 L72 40 L77 42 L72 44 L70 49 L68 44 L63 42Z", ribbon, { strokeWidth: 1 }),
    ];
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
const explorerGirlFace = "M47 67 C46 46 61 34 80 34 C101 34 115 47 113 67 C114 81 112 90 104 99 C97 107 89 113 81 114 C73 114 64 108 57 100 C50 92 46 80 47 67Z";
const explorerGirlBrows = "M55 68 C60 64 67 62 72 66 M88 66 C93 62 100 64 105 68";

const glassesLenses = {
  "Clássico": "M-5 67.5 H5 Q12 67.5 12 75 V77 Q12 84.5 5 84.5 H-5 Q-12 84.5-12 77 V75 Q-12 67.5-5 67.5Z",
  Quadrado: "M-11 67 H11 Q13 67 13 69 V83 Q13 85 11 85 H-11 Q-13 85-13 83 V69 Q-13 67-11 67Z",
  Redondo: "M11 76 A11 11 0 1 1-11 76 A11 11 0 1 1 11 76Z",
  Aviador: "M-13 70 Q-12 65 1 66 Q13 66 13 71 Q12 84 3 87 Q-6 88-13 70Z",
};

export function portraitArtwork(character, { complexion, hair, shirt, hatColor, bowColor, hairClipId }) {
  const style = character.hair;
  const feminine = character.role === "Exploradora";
  const bob = feminine && style === "Curto";
  const cut = !feminine && style !== "Todo trançado" ? (explorerCuts[style] || explorerCuts.Curto) : null;
  const longCurls = style === "Cacheado comprido";
  const fullyBraided = style === "Todo trançado";
  const hangingBraids = fullyBraided && feminine;
  const curly = style === "Cacheado" || style === "Cacheado comprido" || style === "Crespo";
  const rearBow = feminine && character.accessory === "Laço atrás do cabelo";
  const tiara = feminine && character.accessory === "Tiara prateada";
  const bare = character.accessory === "Sem acessório" || rearBow || tiara;
  const underHat = bare ? undefined : "url(#" + hairClipId + ")";
  const blouse = character.outfit === "Blusa com gola";
  const fieldShirt = character.outfit === "Camisa de campo";
  const openMouth = ["Surpreso", "Sorriso aberto"].includes(character.expression);
  const curlEdge = "M45 64 Q51 69 56 62 Q62 65 67 58 Q73 64 79 56 Q84 62 90 57 Q96 65 102 62 Q107 70 115 65";
  const hairline = hangingBraids ? partedBraidCrown
    : fullyBraided ? cornrowHairline
    : style === "Tranças" ? braidedHairline
    : longCurls ? curlEdge + " L115 52 Q112 35 96 32 Q78 26 62 33 Q45 38 45 55Z"
    : bob ? sidePart : cut ? cut[0] : curly
    ? "M46 70 Q39 48 57 37 Q77 25 103 37 Q117 43 114 70 Q106 72 103 61 Q95 66 90 57 Q80 65 75 55 Q66 66 60 59 Q54 71 49 65Z"
    : "M46 72 Q40 35 72 30 Q111 23 115 66 L110 78 Q105 68 104 55 Q89 57 82 48 Q71 62 51 63 L49 77Z";
  return jsx.jsxs("svg", {
    className: "character-portrait", viewBox: "0 0 160 160", "aria-hidden": true,
    focusable: false, strokeLinejoin: "round", strokeLinecap: "round", stroke: ink, strokeWidth: 2,
    children: [
      !bare && jsx.jsx("defs", { children: jsx.jsx("clipPath", {
        id: hairClipId,
        children: path("M47 53 Q80 49 113 53 C116 57 116 64 119 69 Q132 86 135 107 L143 145 H17 L25 107 Q28 86 41 69 C44 64 44 57 47 53Z"),
      }) }),
      jsx.jsx("circle", { cx: 80, cy: 80, r: 79, fill: "#f8eaca", stroke: "#b39c75" }),
      path("M8 114 Q39 91 70 111 T149 110 L147 138 L13 138Z", "#ecddb9", { stroke: "none" }),
      rearBow && jsx.jsxs("g", {"data-accessory": "rear-bow", children: [
        path("M109 55 Q99 43 103 36 Q111 33 119 51 Q128 34 137 38 Q142 45 129 59 L137 77 L126 73 L122 80 L117 62Z", bowColor),
        dot(121, 55, 4, bowColor),
      ]}),
      !cut && path(bob ? shortBob : (hairShapes[style] || hairShapes.Curto), hair, { clipPath: underHat }),
      bare && style === "Coque" && jsx.jsx("ellipse", { cx: 93, cy: 25, rx: 18, ry: 15, fill: hair }),
      path("M22 162 Q24 136 46 124 L67 116 H93 L116 124 Q138 134 140 162Z", shirt),
      path("M65 106 L65 118 Q66 129 79 131 Q92 130 95 118 L94 104Z", complexion),
      fieldShirt && path("M65 116 L79 130 L69 140 L54 123Z M94 116 L80 130 L91 139 L106 123Z", shirt),
      fieldShirt && path("M80 132 V160 M101 141 L118 143 L117 151 L108 154 L101 149Z", "none", { strokeWidth: 1.4 }),
      fieldShirt && [137, 148].map(y => dot(84, y, 1.6, cream)),
      blouse && path("M63 117 Q65 125 80 131 Q76 143 64 138 Q56 135 54 123Z M96 117 Q93 126 80 131 Q85 143 96 137 Q103 133 106 123Z", cream),
      !blouse && !fieldShirt && path("M61 120 Q79 143 99 120", "none", { strokeWidth: 3 }),
      path("M40 141 L45 159 M118 141 L113 159", "none", { opacity: .35 }),
      jsx.jsx("ellipse", { cx: 48, cy: 77, rx: 6, ry: 9, fill: complexion }),
      jsx.jsx("ellipse", { cx: 112, cy: 77, rx: 6, ry: 9, fill: complexion }),
      path(feminine
        ? explorerGirlFace
        : "M46 64 C46 42 61 33 80 33 C100 33 115 45 114 65 L113 81 L110 94 Q109 99 105 102 L92 112 Q88 115 82 115 L76 115 Q71 115 67 112 L54 102 Q50 99 49 93 L46 80Z",
      complexion, { strokeWidth: feminine ? 1.6 : 2 }),
      path(hairline, hair, { clipPath: underHat, stroke: longCurls ? "none" : undefined }),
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
      longCurls && path(curlEdge, "none", { strokeWidth: 1.55 }),
      bare && longCurls && path("M48 50 Q44 42 54 39 M62 32 Q68 25 74 30 M82 29 Q89 23 95 30 M105 33 Q114 35 114 42 M39 79 Q35 86 41 91 M117 78 Q123 84 118 89 M40 102 Q37 109 43 115 M121 99 Q127 105 121 112", "none", { stroke: cream, opacity: .27, strokeWidth: 1.4 }),
      bare && style === "Tranças" && path("M80 30 L80 42 M70 34 Q52 43 50 65 M89 34 Q106 42 110 64", "none", { stroke: cream, opacity: .28, strokeWidth: 1.3 }),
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
      !bare && (feminine ? explorerGirlHat(character.accessory, hatColor, bowColor) : hat(character.accessory, hatColor)),
      tiara && jsx.jsxs("g", {"data-accessory": "silver-tiara", children: [
        path("M49 52 Q75 38 110 50 L109 55 Q78 45 51 56Z", "#c8d1df", {stroke: "#566375", strokeWidth: 1.5}),
        path("M65 46 L67 36 L75 41 L80 30 L85 41 L93 36 L96 46 Q79 42 65 46Z", "#e5eaf2", {stroke: "#566375", strokeWidth: 1.5}),
        dot(80, 39, 2, "#8eacc7"),
      ]}),
      path(character.expression === "Bravo" ? "M58 67 L70 71 M90 71 L102 66"
        : feminine ? explorerGirlBrows
        : "M56 67 L62 65 L70 67 M90 67 L98 65 L104 66", "none", { strokeWidth: feminine ? 1.65 : 3.1 }),
      ...[64, 96].map(x => jsx.jsxs("g", { transform: "translate(" + x + " 76)", children: feminine ? [
        path("M-6 0 C-3 -4 2 -4 6 0 C3 3.6 -3 3.6 -6 0Z", "#fff4db", { stroke: "none" }),
        jsx.jsx("ellipse", { cx: 0, cy: -.1, rx: 2.8, ry: 3, fill: "#3e2d28", stroke: "none" }),
        dot(.7, -1.1, .8, "#fff7e1"),
      ] : [
        jsx.jsx("ellipse", { cx: 0, cy: 0, rx: 4.7, ry: 3.8, fill: "#fff4db", stroke: "none" }),
        jsx.jsx("ellipse", { cx: 0, cy: 0, rx: 3.1, ry: 3.5, fill: "#322b31", stroke: "none" }),
        dot(1, -1.7, 1.1, "#fff7e1"),
      ] }, x)),
      path(feminine ? "M79 80 Q78 84 77 86 Q79 88 83 86" : "M80 76 L77 84 Q79 87 84 85", "none", { opacity: .65, strokeWidth: feminine ? 1.2 : 1.5 }),
      path(feminine ? (explorerGirlMouths[character.expression] || explorerGirlMouths.Feliz)
        : (mouths[character.expression] || mouths.Feliz), openMouth ? "#553238" : "none",
        { strokeWidth: feminine ? 1.5 : 2 }),
      Object.hasOwn(glassesLenses, character.glasses) && jsx.jsxs("g", { "data-glasses":character.glasses, fill: "none", stroke: "#3b3c48", strokeWidth: 2.6, children: [
        path("M46 72 L51 74 M75 75 Q80 72 85 75 M109 74 L114 71"),
        character.glasses === "Aviador" && path("M74 68 H86", "none", {strokeWidth: 1.8}),
        ...[64, 96].map(x => jsx.jsx("path", {
          d: glassesLenses[character.glasses],
          transform: `translate(${x} 0) scale(${x === 96 ? -1 : 1} 1)`,
        }, x)),
      ] }),
    ],
  });
}
