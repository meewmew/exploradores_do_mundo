export const characterStorageKey = "exploradores:personagem:v1";

let temporaryCharacter;
export function rememberCharacter(character) {
  temporaryCharacter = character;
  try {
    localStorage.setItem(characterStorageKey, JSON.stringify(character));
    temporaryCharacter = undefined;
  } catch {
    // Ainda é possível usar o personagem enquanto a página estiver aberta.
  }
}
export function readSavedCharacter() {
  if (temporaryCharacter) return temporaryCharacter;
  try {
    const saved = JSON.parse(localStorage.getItem(characterStorageKey));
    if (saved?.role === "Viajante") {
      saved.role = ["Comprido","Cacheado comprido","Coque","Tranças"].includes(saved.hair) ? "Exploradora" : "Explorador";
      if (!saved.background || saved.background === "Padrão") saved.background = "Amarelo neutro";
    }
    if (saved?.background === "Menta" && saved.role === "Explorador") saved.background = "Padrão";
    return saved?.role === "Explorador" || saved?.role === "Exploradora" ? saved : null;
  } catch {
    return null;
  }
}

export function applyCharacterTheme(role, background = readSavedCharacter()?.background) {
  const root = document.documentElement;
  if (background && background !== "Padrão") root.dataset.background = background;
  else delete root.dataset.background;
  if (role === "Exploradora") root.dataset.explorerTheme = "exploradora";
  else if (role === "Explorador") root.dataset.explorerTheme = "explorador";
  else delete root.dataset.explorerTheme;
}

applyCharacterTheme(readSavedCharacter()?.role);
window.addEventListener("storage", event => {
  if (event.key === characterStorageKey || event.key === null) {
    temporaryCharacter = undefined;
    applyCharacterTheme(readSavedCharacter()?.role);
  }
});
