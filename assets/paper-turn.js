export function turnPaper(event, direction, navigate, destination) {
  if (!event.detail || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  event.preventDefault();
  const root = document.documentElement;
  if (root.dataset.paperTurn) return;
  root.dataset.paperTurn = direction;

  const transition = document.startViewTransition(() => new Promise(resolve => {
    const finish = () => {
      observer.disconnect();
      clearTimeout(timeout);
      resolve();
    };
    const observer = new MutationObserver(() => {
      if (document.querySelector(destination)) finish();
    });
    const timeout = setTimeout(finish, 450);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    navigate();
    if (document.querySelector(destination)) finish();
  }));
  transition.finished.catch(() => {}).finally(() => delete root.dataset.paperTurn);
}
