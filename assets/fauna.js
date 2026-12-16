const topics = [...document.querySelectorAll(".fauna-topic")];
const requestedTopic = new URLSearchParams(location.search).get("tema");
const current = topics.find(topic => topic.id === requestedTopic) ?? topics[0];

for (const topic of topics) topic.hidden = topic !== current;
document.title = current.querySelector("h1").textContent + " · Exploradores do Mundo";
