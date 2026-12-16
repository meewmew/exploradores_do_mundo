import { j as jsx, r as React } from "./index-zxHCLM7o.js";
import { portraitArtwork, explorerHairstyles, outfitOptions, outfitColors, glassesStyles, frameColor } from "./CharacterPortraitArtwork.js";
import { characterStorageKey, readSavedCharacter, applyCharacterTheme } from "./character-theme.js";

const backgrounds = {
  "Padrão":"linear-gradient(135deg,#9de9c4 50%,#cebafa 50%)",
  "Amarelo neutro":"#ffda71", Rosa:"#ffafcd", Azul:"#8dccff",
  Menta:"#72ddc1", Lilás:"#beabff", Pêssego:"#ffb684"
};
const eyes={"Café":"#392c28",Mel:"#c67b26",Castanho:"#885233",Verde:"#39876b",Azul:"#3999d4",Cinza:"#8298a5",Violeta:"#9764ce"};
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
const isHex = value => /^#[0-9a-f]{6}$/i.test(value);
const shirtColor = character => isHex(character.color) ? character.color : colors[character.color] || colors.Verde;
const capColor = character => character.hatColor || (character.accessory === "Chapéu" ? "#dba85e" : "#667f78");
const defaultBowColor = "#edd9af";

const outfits = {...outfitOptions, Viajante:[...new Set([...outfitOptions.Explorador,...outfitOptions.Exploradora])]};
const stylesFor = role => role==="Viajante" ? [...new Set([...explorerHairstyles,...girlHairstyles])] : role==="Exploradora" ? girlHairstyles : explorerHairstyles;
export function readCharacter(role) {
  const saved = readSavedCharacter();
  const selectedRole = ["Viajante","Exploradora"].includes(role || saved?.role) ? role || saved.role : "Explorador";
  const sameRole = saved?.role === selectedRole;
  const explorerGirl = selectedRole === "Exploradora";
  const hairstyles = stylesFor(selectedRole);
  return {
    background: Object.hasOwn(backgrounds,saved?.background) ? saved.background : "Padrão",
    role: selectedRole, name: typeof saved?.name === "string" ? saved.name : "",
    skin: Object.hasOwn(skin, saved?.skin) ? saved.skin : "Dourada",
    eyeColor: isHex(saved?.eyeColor)||["Café","Mel","Castanho","Verde","Azul","Cinza","Violeta"].includes(saved?.eyeColor)?saved.eyeColor:"Café",
    frameColor: isHex(saved?.frameColor)?saved.frameColor:"",
    outfitColors: sameRole && saved?.outfitColors && typeof saved.outfitColors==="object" ? saved.outfitColors : {},
    hairColor: isHex(saved?.hairColor) || Object.hasOwn(hairPalette(selectedRole), saved?.hairColor) ? saved.hairColor : "Castanho",
    color: isHex(saved?.color) || Object.hasOwn(colors, saved?.color) ? saved.color : "Verde",
    hatColor: sameRole && isHex(saved.hatColor) ? saved.hatColor : "",
    bowColor: sameRole && isHex(saved.bowColor) ? saved.bowColor : defaultBowColor,
    accessory: sameRole && (explorerGirl ? girlAccessories : hats).includes(saved.accessory) ? saved.accessory : "Sem acessório",
    expression: expressions.includes(saved?.expression) ? saved.expression : "Feliz",
    glasses: sameRole && glassesStyles.includes(saved.glasses) ? saved.glasses
      : sameRole && saved.glasses === true ? "Clássico" : "Sem óculos",
    hair: sameRole && hairstyles.includes(saved.hair) ? saved.hair : (explorerGirl ? "Comprido" : "Curto"),
    outfit: sameRole && outfits[selectedRole].includes(saved.outfit) ? saved.outfit : (explorerGirl ? "Blusa com gola" : "Camisa de campo"),
  };
}

export function saveCharacter(character) {
  try { localStorage.setItem(characterStorageKey, JSON.stringify(character)); } catch {}
  applyCharacterTheme(character.role,character.background);
}

export function CharacterPortrait({ character, glassesPreview = false, outfitPreview = false }) {
  return portraitArtwork({...character,role:character.role==="Viajante" && !explorerHairstyles.includes(character.hair) ? "Exploradora" : character.role,eyeColor:isHex(character.eyeColor)?character.eyeColor:eyes[character.eyeColor]}, {
    outfitPreview,
    complexion: skin[character.skin], hair: isHex(character.hairColor)?character.hairColor:hairPalette(character.role)[character.hairColor], shirt: shirtColor(character),
    hatColor: capColor(character),
    glassesPreview,
    bowColor: character.bowColor || defaultBowColor,
  });
}

export function CharacterShortcut() {
  const [editing, setEditing] = React.useState(false);
  return jsx.jsxs(React.Fragment, { children: [
    jsx.jsx("button", {
      type: "button", className: "character-nav-button", title: "Editar personagem",
      "aria-label": "Editar personagem", "aria-haspopup": "dialog",
      onClick: () => setEditing(true),
      children: readSavedCharacter()?jsx.jsx(CharacterPortrait,{character:readCharacter()}):jsx.jsxs("svg", {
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
  const drafts = React.useRef({});
  function switchRole(event) {
    const nextRole = event.target.value;
    drafts.current[character.role] = character;
    const next = drafts.current[nextRole] || readCharacter(nextRole);
    const { name, skin, eyeColor, expression, glasses, frameColor, background } = character;
    setCharacter({ ...next, name, skin, eyeColor, expression, glasses, frameColor, background });
  }
  const feminine = character.role === "Exploradora";
  React.useEffect(() => { dialog.current?.showModal(); }, []);
  const set = (field, value) => setCharacter(current => ({ ...current, [field]: value }));
  const select = (label, field, options) => jsx.jsxs("label", {
    children: [label, jsx.jsx("select", {
      value: character[field], onChange: event => set(field, event.target.value),
      children: options.map(option => jsx.jsx("option", { value: option, children: option }, option)),
    })],
  });
  const swatches = (label, field, palette, legend = label) => jsx.jsxs("fieldset", {
    className: "character-swatches", children: [
      jsx.jsx("legend", { children: legend }),
      ...Object.entries(palette).map(([name, value]) => jsx.jsx("button", {
        type: "button", title: name, "aria-label": label + " " + name, "aria-pressed": character[field] === name,
        style: { "--sample": value }, onClick: () => set(field, name),
      }, name)),
    ],
  });
  const [page,turn] = React.useState("Rosto");
  const panel = React.useRef(null);
  const h=React.createElement;
  const picker=(label,value,change)=>h("label",{className:"paint-picker",key:label},
    h("input",{type:"color","aria-label":label,value,onChange:e=>change(e.target.value)}),label);
  const color=(field,label,value)=>picker(label,value,v=>set(field,v));
  const {outfit,outfitColors:wardrobe,glasses}=character;
  const shirt=shirtColor(character);
  const parts=outfitColors(character,shirt);
  const paint=(key,value)=>set("outfitColors",{...wardrobe,[outfit]:{...wardrobe[outfit],[key]:value}});
  const eye=isHex(character.eyeColor)?character.eyeColor:eyes[character.eyeColor]||eyes.Café;
  const panels={
    Rosto:()=>h(React.Fragment,null,
      h("label",null,"Apelido (opcional)",h("input",{value:character.name,maxLength:24,onChange:e=>set("name",e.target.value)})),
      swatches("Cor do fundo","background",backgrounds,"Cor do fundo · "+character.background),
      select("Expressão","expression",expressions),swatches("Tom de pele","skin",skin),
      swatches("Cor dos olhos","eyeColor",eyes),color("eyeColor","Outra cor para os olhos",eye)),
    Cabelo:()=>h(React.Fragment,null,
      h("fieldset",{className:"character-hairstyles"},h("legend",null,"Penteado"),
        stylesFor(character.role).map(hair=>h("button",{type:"button",key:hair,"aria-pressed":character.hair===hair,onClick:()=>set("hair",hair)},
          h(CharacterPortrait,{character:{...character,hair,accessory:"Sem acessório",glasses:false}}),h("span",null,hair)))),
      swatches("Cor do cabelo","hairColor",hairPalette(character.role)),
      color("hairColor","Outra cor para o cabelo",hairPalette(character.role)[character.hairColor]||character.hairColor)),
    Roupa:()=>h(React.Fragment,null,
      select("Roupa","outfit",outfits[character.role]),
      swatches("Cor principal","color",colors),
      h("div",{className:"paint-parts"},color("color","Cor principal",shirt),
        Object.entries(parts).map(([part,value])=>picker(part,value,v=>paint(part,v)))),
      h("button",{type:"button",className:"ink-reset",onClick:()=>set("outfitColors",{...wardrobe,[outfit]:{}})},"Restaurar cores dos detalhes")),
    Óculos:()=>h(React.Fragment,null,
      h("fieldset",{className:"character-hairstyles character-glasses"},h("legend",null,"Armação"),
        glassesStyles.map(style=>h("button",{type:"button",key:style,"aria-pressed":glasses===style,onClick:()=>set("glasses",style)},
          h(CharacterPortrait,{character:{...character,glasses:style},glassesPreview:true}),h("span",null,style)))),
      glasses!=="Sem óculos"&&h(React.Fragment,null,
        color("frameColor","Cor da armação",character.frameColor||frameColor(glasses,feminine,skin[character.skin])),
        h("button",{type:"button",className:"ink-reset",onClick:()=>set("frameColor","")},"Usar cor original"))),
    Extras:()=>h(React.Fragment,null,
      select("Chapéu ou acessório","accessory",feminine?girlAccessories:hats),
      hats.slice(1).includes(character.accessory)&&color("hatColor","Cor do chapéu",capColor(character)),
      feminine&&["Chapéu","Boné","Laço atrás do cabelo"].includes(character.accessory)&&color("bowColor",character.accessory==="Boné"?"Cor da estrela":"Cor do laço",character.bowColor))
  };
  return h("dialog",{"data-background":character.background==="Padrão" && character.role==="Viajante" ? "Amarelo neutro" : character.background,className:"character-editor sketchbook"+(feminine?" character-editor-exploradora":""),ref:dialog,"aria-label":"Editar personagem",
    onCancel:e=>{e.preventDefault();onClose()}},
    h("form",{onSubmit:e=>{e.preventDefault();onSave({...character,name:character.name.trim()})}},
      h("header",{className:"character-editor-heading"},h("h2",null,"Meu personagem"),
        h("button",{type:"button",className:"character-editor-close","aria-label":"Fechar editor de personagem",onClick:onClose},"×")),
      h("div",{className:"character-preview"},
        h(CharacterPortrait,{character}),h("select",{className:"role-switch","aria-label":"Tipo de personagem",value:character.role,onChange:switchRole},
          h("option",null,"Explorador"),h("option",null,"Exploradora"),h("option",null,"Viajante")),
        ["Roupa","Rosto","Óculos"].includes(page)&&h("div",{className:"detail-view"},
          h(CharacterPortrait,{character,glassesPreview:page!=="Roupa",outfitPreview:page==="Roupa"}))),
      h("div",{className:"sketch-tabs",role:"group","aria-label":"Personalizar"},Object.keys(panels).map(label=>
        h("button",{type:"button",key:label,"aria-pressed":page===label,onClick:()=>{turn(label);panel.current.scrollTop=0}},label))),
      h("div",{ref:panel,className:"character-controls",key:page},panels[page]()),
      h("footer",{className:"sketch-footer"},
        h("button",{type:"button",className:"button secondary",onClick:onClose},"Cancelar"),
        h("button",{type:"submit",className:"button primary"},submitLabel))));
}
