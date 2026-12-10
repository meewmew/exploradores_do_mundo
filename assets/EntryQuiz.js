import { r as React, j as jsx, L as Link, A as checkActivity, k as getActivityStore } from "./index-zxHCLM7o.js";
import { continentQuestions } from "./continent-questions.js";

function pickQuestions(bank, previous = []) {
  const pool = [...bank];
  const round = Array.from({ length: 3 }, () =>
    pool.splice(Math.floor(Math.random() * pool.length), 1)[0]
  );
  if (round.every(question => previous.includes(question))) {
    round[2] = pool[Math.floor(Math.random() * pool.length)];
  }
  return round;
}

export default function ContinentQuiz({ activity, onCompleted }) {
  const bank = continentQuestions[activity.continentId];
  const [questions, setQuestions] = React.useState(() => pickQuestions(bank));
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [attempts, setAttempts] = React.useState(0);
  const [feedback, setFeedback] = React.useState("");
  const [locked, setLocked] = React.useState(false);
  const [answerShown, setAnswerShown] = React.useState(false);
  const [completed, setCompleted] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [question, options, correctIndex, explanation, hint] = questions[questionIndex];

  async function answer(optionId) {
    if (busy || locked || completed) return;
    setBusy(true);
    const questionActivity = { ...activity, respostaCorretaId: correctIndex };
    const correct = await checkActivity(
      getActivityStore(),
      questionActivity,
      optionId,
      questionIndex < questions.length - 1,
    );

    if (!correct) {
      setAttempts((count) => count + 1);
      setFeedback(`Pista: ${hint} Tente outra opção.`);
    } else {
      setLocked(true);
      setFeedback(`Você acertou! ${explanation}`);
      if (questionIndex === questions.length - 1) {
        setCompleted(true);
        await onCompleted();
      }
    }
    setBusy(false);
  }

  function nextQuestion() {
    setQuestionIndex((index) => index + 1);
    setAttempts(0);
    setLocked(false);
    setFeedback("");
  }

  function restart() {
    setQuestions(pickQuestions(bank, questions));
    setQuestionIndex(0);
    setAttempts(0);
    setLocked(false);
    setAnswerShown(false);
    setCompleted(false);
    setFeedback("");
  }

  function showAnswer() {
    setAnswerShown(true);
    setLocked(true);
    setFeedback(`Resposta: ${options[correctIndex]}. ${explanation} Esta rodada não conta como concluída.`);
  }

  return jsx.jsxs("section", {
    className: "exercise",
    children: [
      jsx.jsx("p", { className: "eyebrow", children: `Pergunta ${questionIndex + 1} de ${questions.length}` }),
      jsx.jsx("h2", { children: question }),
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
        role: "status",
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
