import "./character-theme.js";

// Points use the viewBox of images/world-map.svg.
const places = {
  brasil: { name: "Brasil", x: 369, y: 294 },
  canada: { name: "Canadá", x: 244, y: 95 },
  portugal: { name: "Portugal", x: 476, y: 108 },
  egito: { name: "Egito", x: 575, y: 152 },
  japao: { name: "Japão", x: 819, y: 121 },
  australia: { name: "Austrália", x: 843, y: 341 },
};
const flights = [
  {
    from: "brasil", to: "portugal", options: ["canada", "portugal", "japao"],
    clue: "O avião cruzou o Atlântico e pousou no país a oeste da Espanha. Onde ele chegou?",
    explanation: "Pouso em Portugal! O país fica do outro lado do Atlântico, ao lado da Espanha.",
  },
  {
    from: "egito", to: "japao", options: ["japao", "australia", "brasil"],
    clue: "Ele voou para o leste e encontrou um país de ilhas cuja capital é Tóquio. Onde ele pousou?",
    explanation: "Pouso no Japão! Tóquio fica numa das ilhas do leste da Ásia.",
  },
  {
    from: "japao", to: "australia", options: ["portugal", "canada", "australia"],
    clue: "Desta vez o avião foi para o sul e pousou no maior país da Oceania. Qual é o destino?",
    explanation: "Pouso na Austrália! Ela fica ao sul do Japão, na Oceania.",
  },
];

const byId = id => document.getElementById("plane-" + id);
const clue = byId("clue");
const trail = byId("trail");
const aircraft = byId("aircraft");
const destinations = byId("destinations");
const feedback = byId("feedback");
const next = byId("next");
let current = 0;
let animationFrame = 0;

function drawFlight(origin, destination) {
  const middleX = (origin.x + destination.x) / 2;
  const middleY = Math.max(20, Math.min(origin.y, destination.y) - 38);
  trail.setAttribute("d", "M" + origin.x + " " + origin.y +
    " Q" + middleX + " " + middleY + " " + destination.x + " " + destination.y);
  trail.removeAttribute("hidden");
  const length = trail.getTotalLength();
  function move(progress) {
    const distance = length * progress;
    const point = trail.getPointAtLength(distance);
    const before = trail.getPointAtLength(Math.max(0, distance - 2));
    const after = trail.getPointAtLength(Math.min(length, distance + 2));
    const degrees = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
    aircraft.setAttribute("transform", "translate(" + point.x + " " + point.y + ") rotate(" + degrees + ")");
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    move(1);
    return;
  }
  let started;
  function step(now) {
    started ??= now;
    const elapsed = Math.min((now - started) / 760, 1);
    move(elapsed);
    animationFrame = elapsed < 1 ? requestAnimationFrame(step) : 0;
  }
  move(0);
  animationFrame = requestAnimationFrame(step);
}

function showFlight() {
  cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  const flight = flights[current];
  const origin = places[flight.from];
  byId("progress").textContent = "Voo " + (current + 1) + " de " + flights.length;
  clue.textContent = flight.clue;
  byId("departure").textContent = "Saída: " + origin.name;
  const originMarker = byId("origin");
  originMarker.setAttribute("cx", origin.x);
  originMarker.setAttribute("cy", origin.y);
  aircraft.setAttribute("transform", "translate(" + origin.x + " " + (origin.y - 14) + ") rotate(-14)");
  trail.setAttribute("hidden", "");
  trail.removeAttribute("d");
  feedback.textContent = "";
  delete feedback.dataset.result;
  next.hidden = true;
  destinations.replaceChildren();
  const legend = byId("legend");
  legend.replaceChildren();

  for (const [index, key] of flight.options.entries()) {
    const place = places[key];
    const number = index + 1;
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "plane-pin";
    pin.style.left = place.x / 10 + "%";
    pin.style.top = place.y / 5 + "%";
    pin.setAttribute("aria-label", number + ". " + place.name);
    const badge = document.createElement("span");
    badge.textContent = number;
    pin.append(badge);
    const label = document.createElement("li");
    label.textContent = place.name;
    legend.append(label);
    pin.addEventListener("click", () => {
      if (key !== flight.to) {
        pin.disabled = true;
        feedback.dataset.result = "retry";
        feedback.textContent = "Ainda não pousou. Releia a pista e tente outro destino.";
        destinations.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
        return;
      }
      for (const option of destinations.children) option.disabled = true;
      pin.dataset.correct = "";
      feedback.dataset.result = "correct";
      feedback.textContent = flight.explanation;
      drawFlight(origin, place);
      next.textContent = current + 1 < flights.length ? "Próximo voo" : "Jogar de novo";
      next.hidden = false;
      next.focus({ preventScroll: true });
    });
    destinations.append(pin);
  }
}

next.addEventListener("click", () => {
  current = (current + 1) % flights.length;
  showFlight();
  clue.focus();
});
showFlight();
