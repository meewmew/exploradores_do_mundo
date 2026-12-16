import {j as jsx,r as React} from "./index-zxHCLM7o.js";

const footprint = {
  "pad": "M-5 5Q-6 2-3 0Q0-3 3 0Q6 2 5 5Q3 8 0 7Q-3 8-5 5Z",
  "toes": "M-6-1a1.4 1.4 0 1 0-2.8 0a1.4 1.4 0 1 0 2.8 0Zm4-4a1.5 1.5 0 1 0-3 0a1.5 1.5 0 1 0 3 0Zm7 0a1.5 1.5 0 1 0-3 0a1.5 1.5 0 1 0 3 0Zm4 4a1.4 1.4 0 1 0-2.8 0a1.4 1.4 0 1 0 2.8 0Z"
};

const flagSketch = { link: ["segredo.html?tema=bandeiras", "Descobrir os países pelas bandeiras"], pencil: "#a16a52", nightPencil: "#ff9781", paths: ["M8 43q12-12 24-7t30-3M14 41 20 9m0 1q7-2 12 2t10-1l-3 17q-7 4-13-1l-9 1", "m24 14 9 3m-10 1 12 3m-14 2 8 2m24 19 5 2m-21 1 8-1"] };

const sketches = [
  { link: ["segredo-montanhas.html", "Descobrir as maiores montanhas do mundo"], pencil: "#687f5e", nightPencil: "#b5ee87", paths: ["M6 44 26 16l10 14 9-20 21 34M20 24l6 4 4-4m10-2 5 3 5-4M9 48q30-4 54-1", "m9 42 5-6m35-7 9 11m-6-13 9 12"] },
  { link: ["segredo.html?tema=mochila", "Montar a mochila da viagem"], pencil: "#90704e", nightPencil: "#ffc168", paths: ["M23 16q0-9 9-9 8 0 8 8M17 44l-1-18q0-12 15-12 18-1 20 12l2 17q-2 5-16 5H24q-5 0-7-4Zm7-25q8 7 21 1m-20 10q8-3 18 0l-1 11-16-1Zm-9-4q-9-5-10 13m46-13q9-3 12 10", "m28 36 10-1m-16 10 11 1m13-21 1 9"] },
  { link: ["segredo.html?tema=animais", "Adivinhar os animais pelas silhuetas"], pencil: "#526f8b", nightPencil: "#8cdcff", paths: ["m10 32 7-17q3-5 12-3 5 2 3 9l-4 11m13 0-2-13q0-8 9-8 7 0 9 7l6 13M32 21q3-4 8-1M8 36q0-11 11-12 12 0 12 12-1 11-12 11T8 36Zm32 0q0-10 11-10 13 0 13 10T53 47q-13 0-13-11Zm-9 1q3-4 9-1", "M13 37q2-7 8-7m24 7q3-6 8-6"] },
  { link: ["segredo.html?tema=ceu", "Explorar o céu dos dois hemisférios"], pencil: "#87769a", nightPencil: "#ffe169", paths: ["M36 5 42 20l17 1-13 11 4 15-14-9-14 10 4-16-13-10 17-1Z", "m35 9 3 11m-7 18-6 5M6 28l6-1m50 8 6 3"] },
  { link: ["segredo.html?tema=rio", "Seguir o rio"], pencil: "#648571", nightPencil: "#59e8f7", paths: ["M5 40q9-14 22-12 13 2 22-7 7-6 18-7M12 43q10-8 15-6 12 2 23-6", "M18 28v-9m-6 2 6-14 6 14Zm29 1V13m-4 2 4-11 5 11m11 20 4-2m-7 7 5-2"] },
  { link: ["segredo-arvores.html", "Descobrir as árvores do mundo"], pencil: "#588067", nightPencil: "#6effaa", paths: ["M35 47V31m-7 16 7-4 8 4M19 34l10-12-6 1L35 8l11 15-6-1 12 12q-17 3-33 0Z", "m31 21 4-5m-7 13 4-4m9 3 5 4M15 49l9-1m23 1 8 1"] },
  { link: ["segredo.html?tema=acampamento", "Escolher onde acampar"], pencil: "#a37254", nightPencil: "#ffa36b", paths: ["m7 44 26-32 30 32q-28 3-56 0Zm26-32 5 33m-3-19-9 19M8 43l-5 3m60-2 5 2", "M15 43l17-22m11 8 10 12m-22 2 2-5"] },
  { link: ["segredo.html?tema=pegadas", "Investigar pegadas de animais"], pencil: "#655975", nightPencil: "#dcabff", paw: true },
  { link: ["segredo-aviao.html", "Encontrar o aviãozinho perdido"], pencil: "#996055", nightPencil: "#ff91c8", paths: [
    "M24 18 66 7 53 39 41 30 35 39 35 27Z M35 27 66 7 41 30",
    "M27 37q-4 2-6 4m-6 3-4 2m-5 1-3 1",
  ] },
];

const wildlifeSketches = [
  { link: ["fauna.html?tema=terrestres", "Animais terrestres"], pencil: "#806149", nightPencil: "#ffd08a", paths: ["M11 31q2-11 15-12h16q2-7 9-8 8 0 11 6l2 8-4 4-7-2-4 6-2 14h-6l-1-11H25l-3 11h-6l-1-13q-6 2-9-5m43-16 1-6 5 5m-18 24 1 9m-13-9-1 9", "M57 18h.5m-13 5 3 4m-23-5 7 1m-2 5 7 1M9 49l14-1m15 1 14-1"] },
  { link: ["fauna.html?tema=oceanos", "Peixes e vida nos oceanos"], pencil: "#39738a", nightPencil: "#67dfff", paths: ["M11 28q13-19 30-12 8 3 13 10l12-8-1 21-12-8q-19 21-42-3Zm15-13 8-8 9 9m-14 23 9 7 5-10M23 20q5 9 0 15", "M18 26h.6m14 0 8-2m-8 7 9-3M11 46q8-3 16 0m21 2 13-4"] },
  { link: ["fauna.html?tema=aves", "Aves do mundo"], pencil: "#79618b", nightPencil: "#f8a2ee", paths: ["M8 36l12-11Q27 12 43 16q3-8 10-7 8 1 9 8l7 4-9 3q-4 12-17 15-9 2-20-2L10 44l4-9m27 4 1 8 5 2m-14-9-2 8 5 1", "M55 16h.5m-32 13q12 0 20-8-2 10-14 13m-8 17 32-2"] },
];

const historyKey = "exploradores:rabiscos:v1";
const maxConsecutive = 3;

function shuffle(items) {
  const remaining = [...items];
  return items.map(() => remaining.splice(Math.floor(Math.random() * remaining.length), 1)[0]);
}

function readSketchHistory() {
  try {
    return JSON.parse(localStorage.getItem(historyKey)) ?? {};
  } catch {
    return {};
  }
}

function consecutiveCount(history, href) {
  const count = history[href];
  return Number.isInteger(count) && count > 0 && count <= maxConsecutive ? count : 0;
}

function pickSketches(pool, count, history) {
  const eligible = pool.filter(({ link: [href] }) => consecutiveCount(history, href) < maxConsecutive);
  return shuffle(eligible.length >= count ? eligible : pool).slice(0, count);
}

export default function CoverSketches() {
  const [{ chosen, history }] = React.useState(() => {
    const previous = readSketchHistory();
    const selection = shuffle([
      flagSketch,
      ...pickSketches(sketches, 4, previous),
      ...pickSketches(wildlifeSketches, 1, previous),
    ]);
    return {
      chosen: selection.map(sketch => ({
        ...sketch,
        shift: Math.round(Math.random() * 8 - 4),
        tilt: Math.round(Math.random() * 24 - 12),
      })),
      history: Object.fromEntries(selection.map(({ link: [href] }) => [href, consecutiveCount(previous, href) + 1])),
    };
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(historyKey, JSON.stringify(history));
    } catch {
      // The cover can still show sketches if storage is unavailable.
    }
  }, [history]);

  return jsx.jsx("div", { className: "cover-sketches", children:
    chosen.map(({ link, pencil, nightPencil, paths, paw, shift, tilt }, index) => {
      const drawing = jsx.jsxs("svg", {
        viewBox: "0 0 72 54", fill: "none", stroke: "currentColor", "aria-hidden": true,
        strokeLinecap: "round", strokeLinejoin: "round",
        children: paw ? [[13, 38, -22], [35, 27, 5], [57, 15, -22]].map(([x, y, angle]) => jsx.jsxs("g", {
          transform: "translate(" + x + " " + y + ") rotate(" + angle + ")",
          children: [
            jsx.jsx("path", { d: footprint.pad, strokeWidth: 2.55 }),
            jsx.jsx("path", { d: footprint.toes, strokeWidth: 1.95 }),
          ],
        }, x)) : [
          jsx.jsx("path", { d: paths[0], strokeWidth: 3.5, opacity: .2, transform: "translate(.7 .45)" }),
          jsx.jsx("path", { d: paths[0], strokeWidth: 2.55 }),
          jsx.jsx("path", { d: paths[1], strokeWidth: 1.85, opacity: .95 }),
        ],
      });
      const position = {
        className: "cover-sketch cover-sketch-" + (index + 1),
        style: { "--pencil": pencil, "--night-pencil": nightPencil, "--sketch-shift": shift + "px", "--sketch-tilt": tilt + "deg" },
        children: drawing,
      };
      return jsx.jsx("a", { ...position, href: link[0], "aria-label": link[1], title: link[1] }, link[0]);
    }),
  });
}
