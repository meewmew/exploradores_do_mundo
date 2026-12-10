export const characterStorageKey = "exploradores:personagem:v1";

export function readSavedCharacter() {
  try {
    const saved = JSON.parse(localStorage.getItem(characterStorageKey));
    return saved?.role === "Explorador" || saved?.role === "Exploradora" ? saved : null;
  } catch {
    return null;
  }
}

export function applyCharacterTheme(role) {
  const root = document.documentElement;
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
