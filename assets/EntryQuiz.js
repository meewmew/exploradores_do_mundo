import { freePlay,localPreview,G as organizerActive,r as React, j as jsx, L as Link, A as checkActivity, k as getActivityStore } from "./index-zxHCLM7o.js";
import { continentQuestions } from "./continent-questions.js";

function pickQuestions(bank, previous = []) {
  const selected = [];
  const answer = row => row[1][row[2]].toLocaleLowerCase("pt-BR");
  const mentions = (row, other) =>
    [row[0], row[3], row[4]].some(text => text.toLocaleLowerCase("pt-BR").includes(answer(other)));
  while (selected.length < 3) {
    const available = bank.filter(row => !previous.includes(row) && !selected.includes(row));
    const distinct = available.filter(row => selected.every(other =>
      answer(row) !== answer(other) && !mentions(row, other) && !mentions(other, row)));
    const pool = distinct.length ? distinct : available;
    selected.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  return selected;
}

const roundPrefix = "exploradores:rodada:v1:";

function roundScope() {
  return roundPrefix + (organizerActive() ? "organizador" : localPreview ? "previa" : freePlay() ? "livre" : "turma") + ":";
}
export function clearQuizRounds() {
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith(roundScope())) sessionStorage.removeItem(key);
    }
  } catch {}
}

function freshRound(bank, previous = []) {
  return {questions:pickQuestions(bank, previous), questionIndex:0, attempts:0, result:null};
}

function readRound(key, bank) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    const questions = saved?.indexes?.map(index => bank[index]);
    if (questions?.length === 3 && questions.every(Boolean) && new Set(questions).size === 3
      && Number.isInteger(saved.questionIndex) && saved.questionIndex >= 0 && saved.questionIndex < 3
      && Number.isInteger(saved.attempts) && saved.attempts >= 0
      && [null,"correct","shown"].includes(saved.result)) {
      return {questions, questionIndex:saved.questionIndex, attempts:saved.attempts, result:saved.result};
    }
  } catch {}
  return freshRound(bank);
}

export default function ContinentQuiz({ activity, onCompleted }) {
  const bank = continentQuestions[activity.continentId];
  const key = roundScope() + activity.id;
  const [round, setRound] = React.useState(() => readRound(key,bank));
  const {questions, questionIndex, attempts, result} = round;
  const [busy, setBusy] = React.useState(false);
  const pending = React.useRef(false);
  const [question, options, correctIndex, explanation, hint] = questions[questionIndex];
  const locked = result !== null;
  const answerShown = result === "shown";
  const last = questionIndex === questions.length - 1;
  const completed = result === "correct" && last;
  const feedback = result === "correct" ? "Você acertou! " + explanation
    : answerShown ? "Resposta: " + options[correctIndex] + ". " + explanation + " Esta rodada não conta como concluída."
    : attempts ? "Pista: " + hint + " Tente outra opção." : "";

  const heading = React.useRef(null);
  const feedbackBox = React.useRef(null);
  const previous = React.useRef(round);
  React.useLayoutEffect(() => {
    if (previous.current === round) return;
    previous.current = round;
    if (!feedback) heading.current?.focus();
    else feedbackBox.current?.scrollIntoView({block:"nearest"});
  }, [round, feedback]);

  function remember(next) {
    try {
      const {questions, ...progress} = next;
      sessionStorage.setItem(key, JSON.stringify({...progress, indexes:questions.map(item => bank.indexOf(item))}));
    } catch {}
  }

  React.useEffect(() => { remember(round); }, [key, round]);

  function update(next) {
    remember(next);
    setRound(next);
  }

  async function answer(optionId) {
    if (pending.current || locked) return;
    pending.current = true;
    setBusy(true);
    try {
      const correct = await checkActivity(getActivityStore(), {...activity, respostaCorretaId:correctIndex}, optionId, !last);
      update(correct ? {...round,result:"correct"} : {...round,attempts:attempts+1});
      if (correct && last) await onCompleted();
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function nextQuestion() {
    if (!locked || last) return;
    update({...round, questionIndex:questionIndex+1, attempts:0, result:null});
  }

  function restart() { update(freshRound(bank, questions)); }

  function showAnswer() { update({...round,result:"shown"}); }

  return jsx.jsxs("section", {
    className: "exercise",
    children: [
      jsx.jsx("p", { className: "eyebrow", children: `Pergunta ${questionIndex + 1} de ${questions.length}` }),
      jsx.jsx("h2", { ref:heading, tabIndex:-1, children: question }),
      jsx.jsx("p", { className: "micro", children: "Pode tentar quantas vezes quiser. Aprender faz parte da viagem." }),
      jsx.jsx("div", {
        className: "answer-options",
        children: options.map((option, index) => jsx.jsx("button", {
          disabled: busy || locked || completed,
          onClick: () => void answer(index),
          children: jsx.jsx("span", { children: option }),
        }, option)),
      }),
      feedback && jsx.jsx("div", {
        className: `notice ${completed ? "success" : ""}`,
        role: "status", ref:feedbackBox,
        children: feedback,
      }),
      !completed && !answerShown && (locked || attempts >= 3) && jsx.jsxs("div", {
        className: "actions",
        children: [
          attempts >= 3 && !locked && jsx.jsx("button", {
            className: "button secondary",
            disabled: busy,
            onClick: showAnswer,
            children: "Mostrar a resposta",
          }),
          locked && questionIndex < questions.length - 1 && jsx.jsx("button", {
            className: "button primary",
            onClick: nextQuestion,
            children: "Próxima pergunta →",
          }),
        ],
      }),
      (completed || answerShown) && jsx.jsxs("div", {
        className: "actions",
        children: [
          jsx.jsx(Link, {
            className: "button primary",
            to: "/mapa",
            children: completed ? "Continuar a viagem →" : "Voltar ao mapa",
          }),
          answerShown && jsx.jsx("button", {
            className: "button secondary",
            onClick: restart,
            children: "Refazer do início",
          }),
          completed && jsx.jsx("button", {
            className: "button secondary",
            onClick: restart,
            children: "Refazer atividade",
          }),
        ],
      }),
      !completed && !answerShown && jsx.jsx(Link, {
        className: "back-link back-button",
        to: "/mapa",
        children: "Voltar ao mapa",
      }),
    ],
  });
}
