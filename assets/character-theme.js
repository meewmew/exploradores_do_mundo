export const characterStorageKey = "exploradores:personagem:v1";

export function readSavedCharacter() {
  try {
    const saved = JSON.parse(localStorage.getItem(characterStorageKey));
    return saved?.role === "Explorador" || saved?.role === "Exploradora" || saved?.role === "Viajante" ? saved : null;
  } catch {
    return null;
  }
}

export function applyCharacterTheme(role, background = readSavedCharacter()?.background) {
  const root = document.documentElement;
  if (role === "Viajante" && (!background || background === "Padrão")) background = "Amarelo neutro";
  if (background && background !== "Padrão") root.dataset.background = background;
  else delete root.dataset.background;
  if (role === "Exploradora") root.dataset.explorerTheme = "exploradora";
  else if (role === "Explorador") root.dataset.explorerTheme = "explorador";
  else delete root.dataset.explorerTheme;
}

applyCharacterTheme(readSavedCharacter()?.role);
window.addEventListener("storage", event => {
  if (event.key === characterStorageKey || event.key === null) {
    applyCharacterTheme(readSavedCharacter()?.role);
  }
});
