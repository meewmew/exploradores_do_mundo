import CapaTerra from "./CoverEarthArtwork.js";
import CoverPlane from "./CoverPlane.js";
import {preloadInstructions, u as useJourney, j as jsx, I as Icon, b as useNavigate, r as React, s as setOrganizer} from "./index-zxHCLM7o.js";
import { CharacterEditor, saveCharacter } from "./ExplorerCharacterCards.js";
import { readSavedCharacter } from "./character-theme.js";

const compass = new URL("../images/bussola-capa.svg", import.meta.url).href;

export default function Home() {
  const journey = useJourney();
  const navigate = useNavigate();
  const [role, setRole] = React.useState("");
  const [entering, setEntering] = React.useState(false);
  const enteringRef = React.useRef(false);
  const saved = readSavedCharacter();

  function warmInstructions() { void preloadInstructions().catch(() => {}); }
  function enter(character) {
    if (enteringRef.current) return;
    enteringRef.current = true;
    if (character) saveCharacter(character);
    setEntering(true);
    setRole("");
    setOrganizer(false);
    journey.choose("explorer");
    navigate("/orientacao", { state: { characterArrival: true } });
  }

  return jsx.jsxs("main", { className: "role-choice", "aria-labelledby": "choose-title", children: [
    jsx.jsx("span", { className: "role-sun", "aria-hidden": true }),
    jsx.jsx(CoverPlane, {}),
    jsx.jsxs("h1", { id: "choose-title", className: "role-brand", children: [
      jsx.jsx(Icon, { name: "compass" }), jsx.jsx("span", { children: "Explorador de Mundos" }),
    ] }),
    jsx.jsx(CapaTerra, {}),
    jsx.jsx("p", { className: "role-prompt",
      children: saved ? (saved.role === "Exploradora" ? "Pronta para explorar?" : "Pronto para explorar?") : "Eu sou...",
    }),
    jsx.jsxs("div", { className: "role-options", children: [
      ...["Explorador", "Exploradora"].map(option => jsx.jsxs("button", {
        type: "button", className: saved?.role === option ? "button primary role-button resume-role" : "button primary role-button",
        "data-explorer-role": option === "Exploradora" ? "exploradora" : undefined,
        disabled: entering,
        onFocus: warmInstructions,
        onClick: () => {
          warmInstructions();
          if (saved?.role === option) enter();
          else setRole(option);
        },
        children: [jsx.jsx("img", { src: compass, alt: "", width: 26, height: 26 }), saved?.role === option ? "Continuar como " + option : option],
      }, option)),
    ] }),
    entering && jsx.jsx("p", {className:"role-entry-status",role:"status",children:"Preparando a aventura…"}),
    role && jsx.jsx(CharacterEditor, {
      role, submitLabel: "Usar este personagem",
      onSave: enter,
      onClose: () => setRole(""),
    }, role),
  ] });
}
