import "./character-theme.js";

const airplane = new URL("../images/aviao-capa.svg", import.meta.url).href;
let active = false;

export function flyBetweenPages(navigate) {
  if (active) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) {
    navigate();
    return;
  }
  active = true;
  const layer = document.createElement("div");
  layer.className = "page-flight";
  layer.setAttribute("aria-hidden", "true");
  layer.setAttribute("popover", "manual");
  const wave = document.createElement("span");
  wave.className = "cover-transition-wave";
  if (document.documentElement.dataset.explorerTheme === "exploradora") {
    const positions = [[12, 22], [24, 53], [32, 31], [36, 76], [45, 16], [51, 44],
      [58, 67], [64, 32], [72, 70], [76, 18], [80, 51], [87, 39], [88, 82], [93, 32]];
    for (const [index, [x, y]] of positions.entries()) {
      const sparkle = document.createElement("i");
      sparkle.className = "flight-sparkle";
      sparkle.style.setProperty("--spark-x", x + "%");
      sparkle.style.setProperty("--spark-y", y + "%");
      sparkle.style.setProperty("--spark-size", (7 + index % 4 * 3) + "px");
      sparkle.style.setProperty("--spark-delay", (70 + index % 5 * 40) + "ms");
      wave.append(sparkle);
    }
  }
  const plane = document.createElement("img");
  plane.className = "cover-transition-plane";
  plane.src = airplane;
  plane.alt = "";
  layer.append(wave, plane);
  document.body.append(layer);
  layer.showPopover?.();

  const flight = plane.animate([
    { transform: "translate(-12vw, 6vh) rotate(-10deg)", opacity: 0 },
    { offset: .18, transform: "translate(12vw, 2vh) rotate(-10deg)", opacity: 1 },
    { offset: .56, transform: "translate(55vw, -11vh) rotate(4deg)", opacity: 1 },
    { transform: "translate(110vw, -18vh) rotate(-9deg)", opacity: 1 },
  ], { duration: 620, fill: "forwards" });
  const water = wave.animate([
    { transform: "translateX(-100%)" },
    { offset: .12, transform: "translateX(-100%)" },
    { offset: .55, transform: "translateX(-58%)" },
    { offset: .83, transform: "translateX(-26%)" },
    { transform: "translateX(0)" },
  ], { duration: 760, fill: "forwards" });
  Promise.allSettled([flight.finished, water.finished]).then(() => {
    try {
      navigate();
    } finally {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        layer.remove();
        active = false;
      }));
    }
  });
}

document.addEventListener("click", event => {
  if (event.defaultPrevented || !event.detail || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
  const link = event.target.closest("a[data-page-flight][href]");
  if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
  const destination = new URL(link.href, location.href);
  if (destination.origin !== location.origin ||
      (destination.pathname === location.pathname && destination.search === location.search) ||
      !/(?:\/|\.html)$/.test(destination.pathname)) return;
  event.preventDefault();
  flyBetweenPages(() => location.assign(destination.href));
});

