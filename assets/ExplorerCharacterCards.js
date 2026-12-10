import { j as jsx, r as React } from "./index-zxHCLM7o.js";
import { portraitArtwork, explorerHairstyles } from "./CharacterPortraitArtwork.js";
import { characterStorageKey, readSavedCharacter, applyCharacterTheme } from "./character-theme.js";

const skin = {
  Porcelana: "#f7dfcd", Clara: "#f5cda8", Pêssego: "#edbead", Bege: "#dbb295",
  Dourada: "#cc9365", Bronze: "#b98869", Morena: "#a66b4a", Cobre: "#945e47",
  Castanha: "#865b4e", Escura: "#75452f", Ébano: "#593b32", Profunda: "#432e29",
};
const hairColors = {
  Preto: "#302b30", Castanho: "#5d3d32", Chocolate: "#794e37",
  Acobreado: "#a15a3b", Loiro: "#c59c63", Grisalho: "#948d86",
};
const explorerGirlHairColors = {
  ...hairColors, "Castanho escuro": "#45332f", Ruivo: "#bd6039", "Loiro claro": "#e4c88e",
  Rosa: "#d678a1", Roxo: "#8667ad", Azul: "#4c7fa8",
};
const explorerHairColors = { ...hairColors, "Loiro branco": "#f4ead1" };
const hairPalette = role => role === "Exploradora" ? explorerGirlHairColors : explorerHairColors;
const colors = {
  Verde: "#52836a", Azul: "#4d759b", Roxo: "#896da3", Goiaba: "#bc665e",
  Amarelo: "#e2b343", Laranja: "#d68743", Rosa: "#d883a4", Turquesa: "#489d9b",
  Vermelho: "#ba504c", Marinho: "#364e76",
};
const hats = ["Sem acessório", "Chapéu", "Boné", "Chapéu de pescador", "Boina", "Gorro"];
const girlAccessories = [...hats, "Laço atrás do cabelo", "Tiara prateada"];
const expressions = ["Feliz", "Triste", "Bravo", "Surpreso", "Sorriso aberto"];
const girlHairstyles = ["Curto", "Comprido", "Ondulado", "Cacheado", "Cacheado comprido", "Crespo", "Coque", "Tranças", "Todo trançado"];
const outfits = ["Camisa de campo", "Blusa com gola", "Camiseta"];
const glassesStyles = ["Sem óculos", "Clássico", "Quadrado", "Redondo", "Aviador"];
const isHex = value => /^#[0-9a-f]{6}$/i.test(value);
const shirtColor = character => isHex(character.color) ? character.color : colors[character.color] || colors.Verde;
const capColor = character => character.hatColor || (character.accessory === "Chapéu" ? "#dba85e" : "#667f78");
const defaultBowColor = "#edd9af";

export function readCharacter(role) {
  const saved = readSavedCharacter();
  const selectedRole = (role || saved?.role) === "Exploradora" ? "Exploradora" : "Explorador";
  const sameRole = saved?.role === selectedRole;
  const explorerGirl = selectedRole === "Exploradora";
  const hairstyles = explorerGirl ? girlHairstyles : explorerHairstyles;
  return {
    role: selectedRole, name: typeof saved?.name === "string" ? saved.name : "",
    skin: Object.hasOwn(skin, saved?.skin) ? saved.skin : "Dourada",
    hairColor: Object.hasOwn(hairPalette(selectedRole), saved?.hairColor) ? saved.hairColor : "Castanho",
    color: isHex(saved?.color) || Object.hasOwn(colors, saved?.color) ? saved.color : "Verde",
    hatColor: sameRole && isHex(saved.hatColor) ? saved.hatColor : "",
    bowColor: sameRole && isHex(saved.bowColor) ? saved.bowColor : defaultBowColor,
    accessory: sameRole && (explorerGirl ? girlAccessories : hats).includes(saved.accessory) ? saved.accessory : "Sem acessório",
    expression: expressions.includes(saved?.expression) ? saved.expression : "Feliz",
    glasses: sameRole && glassesStyles.includes(saved.glasses) ? saved.glasses
      : sameRole && saved.glasses === true ? "Clássico" : "Sem óculos",
    hair: sameRole && hairstyles.includes(saved.hair) ? saved.hair : (explorerGirl ? "Comprido" : "Curto"),
    outfit: sameRole && outfits.includes(saved.outfit) ? saved.outfit : (explorerGirl ? "Blusa com gola" : "Camisa de campo"),
  };
}

export function saveCharacter(character) {
  try { localStorage.setItem(characterStorageKey, JSON.stringify(character)); } catch {}
  applyCharacterTheme(character.role);
}

export function CharacterPortrait({ character }) {
  const hairClipId = React.useId();
  return portraitArtwork(character, {
    complexion: skin[character.skin], hair: hairPalette(character.role)[character.hairColor], shirt: shirtColor(character),
    hatColor: capColor(character),
    bowColor: character.bowColor || defaultBowColor,
    hairClipId,
  });
}

export function CharacterShortcut() {
  const [editing, setEditing] = React.useState(false);
  return jsx.jsxs(React.Fragment, { children: [
    jsx.jsx("button", {
      type: "button", className: "character-nav-button", title: "Editar personagem",
      "aria-label": "Editar personagem", "aria-haspopup": "dialog",
      onClick: () => setEditing(true),
      children: jsx.jsxs("svg", {
        className: "interface-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
        strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
        children: [
          jsx.jsx("circle", { cx: 12, cy: 7.5, r: 3.5 }),
          jsx.jsx("path", { d: "M4.5 20v-1a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v1z" }),
        ],
      }),
    }),
    editing && jsx.jsx(CharacterEditor, {
      onSave: character => { saveCharacter(character); setEditing(false); },
      onClose: () => setEditing(false),
    }),
  ] });
}

export function CharacterEditor({ role, onSave, onClose, submitLabel = "Salvar personagem" }) {
  const dialog = React.useRef(null);
  const [character, setCharacter] = React.useState(() => readCharacter(role));
  const feminine = character.role === "Exploradora";
  React.useEffect(() => { dialog.current?.showModal(); }, []);
  const set = (field, value) => setCharacter(current => ({ ...current, [field]: value }));
  const select = (label, field, options) => jsx.jsxs("label", {
    children: [label, jsx.jsx("select", {
      value: character[field], onChange: event => set(field, event.target.value),
      children: options.map(option => jsx.jsx("option", { value: option, children: option }, option)),
    })],
  });
  const swatches = (label, field, palette) => jsx.jsxs("fieldset", {
    className: "character-swatches", children: [
      jsx.jsx("legend", { children: label }),
      ...Object.entries(palette).map(([name, value]) => jsx.jsx("button", {
        type: "button", title: name, "aria-label": label + " " + name, "aria-pressed": character[field] === name,
        style: { "--sample": value }, onClick: () => set(field, name),
      }, name)),
    ],
  });
  return jsx.jsx("dialog", {
    className: feminine ? "character-editor character-editor-exploradora" : "character-editor",
    ref: dialog, "aria-label": "Editar personagem",
    onCancel: event => { event.preventDefault(); onClose(); },
    children: jsx.jsxs("form", {
      onSubmit: event => { event.preventDefault(); onSave({ ...character, name: character.name.trim() }); },
      children: [
        jsx.jsxs("header", { className: "character-editor-heading", children: [
          jsx.jsx("h2", { children: "Monte seu personagem" }),
          jsx.jsx("button", {
            type: "button", className: "character-editor-close",
            "aria-label": "Fechar editor de personagem", onClick: onClose, children: "×",
          }),
        ] }),
        jsx.jsx("div", { className: "character-actions", children:
          jsx.jsx("button", { type: "submit", className: "button primary", children: submitLabel }),
        }),
        jsx.jsxs("div", { className: "character-preview", children: [
          jsx.jsx(CharacterPortrait, { character }),
          jsx.jsx("strong", { children: character.name.trim() || character.role }),
        ] }),
        jsx.jsxs("div", { className: "character-controls", children: [
        jsx.jsxs("label", { children: ["Apelido (opcional)", jsx.jsx("input", {
          value: character.name, maxLength: 24, onChange: event => set("name", event.target.value),
        })] }),
        feminine && jsx.jsxs("fieldset", { className: "character-hairstyles", children: [
          jsx.jsx("legend", { children: "Cabelo" }),
          ...girlHairstyles.map(hair => jsx.jsxs("button", {
            type: "button", "aria-pressed": character.hair === hair,
            onClick: () => set("hair", hair),
            children: [
              jsx.jsx(CharacterPortrait, { character: { ...character, hair, accessory: "Sem acessório", glasses: false } }),
              jsx.jsx("span", { children: hair }),
            ],
          }, hair)),
        ] }),
        jsx.jsx("div", { className: "character-options", children: [
          !feminine && select("Cabelo", "hair", explorerHairstyles),
          jsx.jsxs("div", { className: "character-hat-options", children: [
            select(feminine ? "Chapéu ou acessório" : "Chapéu", "accessory", feminine ? girlAccessories : hats),
            feminine && ["Chapéu", "Laço atrás do cabelo"].includes(character.accessory) && jsx.jsxs("label", {
              className: "character-custom-color", children: [
                character.accessory === "Chapéu" ? "Cor do laço do chapéu" : "Cor do laço do cabelo",
                jsx.jsx("input", {
                  type: "color", value: character.bowColor,
                  onChange: event => set("bowColor", event.target.value),
                }),
              ],
            }),
          ] }),
          select("Roupa", "outfit", outfits),
          select("Expressão", "expression", expressions),
        ] }),
        swatches("Tom de pele", "skin", skin),
        swatches("Cor do cabelo", "hairColor", hairPalette(character.role)),
        swatches("Cor da roupa", "color", colors),
        jsx.jsxs("label", { className: "character-custom-color", children: ["Outra cor para a roupa", jsx.jsx("input", {
          type: "color", value: shirtColor(character), onChange: event => set("color", event.target.value),
        })] }),
        hats.slice(1).includes(character.accessory) && jsx.jsxs("label", { className: "character-custom-color", children: ["Cor do chapéu", jsx.jsx("input", {
          type: "color", value: capColor(character), onChange: event => set("hatColor", event.target.value),
        })] }),
        jsx.jsxs("fieldset", { className: "character-hairstyles character-glasses", children: [
          jsx.jsx("legend", { children: "Óculos" }),
          ...glassesStyles.map(glasses => jsx.jsxs("button", {
            type: "button", "aria-pressed": character.glasses === glasses,
            onClick: () => set("glasses", glasses),
            children: [
              jsx.jsx(CharacterPortrait, { character: { ...character, glasses, accessory: "Sem acessório" } }),
              jsx.jsx("span", { children: glasses }),
            ],
          }, glasses)),
        ] }),
        ] }),
        jsx.jsx("div", { className: "character-actions", children:
          jsx.jsx("button", { type: "button", className: "button secondary", onClick: onClose, children: "Cancelar" }),
        }),
      ],
    }),
  });
}
