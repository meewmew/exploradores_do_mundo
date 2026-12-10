import {g as useParams,c as useProgress,j as jsx,N as Navigate,z as activitiesForYear,L as Link} from "./index-zxHCLM7o.js";
import ContinentQuiz from "./EntryQuiz.js";

export default function Activity() {
  const {id} = useParams();
  const progress = useProgress();
  const continent = progress.continents.find(item => item.id === id);
  if (!continent) return jsx.jsx(Navigate, {to:"/mapa",replace:true});
  if (!progress.unlocked.includes(id)) {
    return jsx.jsx(Navigate, {to:`/continente/${id}`,replace:true});
  }

  const year = progress.year === "geral" ? "3" : progress.year;
  const available = activitiesForYear(progress.activities.filter(item => item.continentId === id), year);
  const activity = available.find(item => item.anosEscolares.includes(year)) || available[0];

  return jsx.jsxs("main", {className:"activity-page",children:[
    jsx.jsx(Link, {className:"back-link back-button",to:`/continente/${id}`,children:"← Voltar ao continente"}),
    jsx.jsx("span", {className:"eyebrow",children:continent.nome}),
    jsx.jsx("h1", {children:"Vamos praticar?"}),
    activity
      ? jsx.jsx(ContinentQuiz, {activity,onCompleted:progress.refresh},activity.id)
      : jsx.jsx("p", {children:"Atividade indisponível para este ano."}),
  ]});
}
