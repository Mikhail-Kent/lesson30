import React, { useState } from "react";
import QuestionBlock from "./QuestionBlock";

type AnswerValue = string | string[] | null;
type AnswerState = {
  type: "single" | "multiple" | "text";
  value: AnswerValue;
};
type AnswersMap = Record<number, AnswerState>;

type Question = {
  id: number;
  text: string;
  type: "single" | "multiple" | "text";
  options?: string[];
};

const questions: Question[] = [
  { id: 1, text: "Столица Франции?", type: "single", options: ["Париж", "Лондон", "Берлин"] },
  { id: 2, text: "Выберите языки программирования", type: "multiple", options: ["Python", "HTML", "TypeScript"] },
  { id: 3, text: "Кратко опишите опыт с React", type: "text" },
];

export default function StudentRunTests() {
  const [answers, setAnswers] = useState<AnswersMap>({});

  function handleAnswerChange(questionId: number, value: string | string[]) {
    const q = questions.find((qq) => qq.id === questionId);
    const type = q ? q.type : "text";

    setAnswers((prev) => ({
      ...prev,
      [questionId]: { type, value },
    }));
  }

  function isQuestionAnswered(q: Question): boolean {
    const a = answers[q.id];
    if (!a) return false;
    if (a.type === "text") return typeof a.value === "string" && a.value.trim() !== "";
    if (a.type === "single") return typeof a.value === "string" && a.value !== "";
    if (a.type === "multiple") return Array.isArray(a.value) && a.value.length > 0;
    return false;
  }

  const answeredCount = questions.filter(isQuestionAnswered).length;
  const allAnswered = answeredCount === questions.length;

  function handleSubmit() {
    const payload = {
      testId: 1,
      answers: questions.map((q) => {
        const a = answers[q.id];
        return {
          questionId: q.id,
          type: a?.type ?? q.type,
          value: a?.value ?? null,
        };
      }),
    };

    console.log("Payload for submit:", payload);
    alert("Payload printed to console.\nAll answered: " + String(allAnswered));
  }

  return (
    <div style={{maxWidth: 800, margin: '16px auto', fontFamily: 'Arial, sans-serif'}}>
      <h2>Тест — Урок 30 (контролируемые поля)</h2>
      <div style={{marginBottom: 12}}>Отвечено: {answeredCount} / {questions.length}</div>

      {questions.map((q, i) => (
        <QuestionBlock
          key={q.id}
          index={i}
          question={q}
          value={answers[q.id]?.value ?? null}
          onChange={handleAnswerChange}
        />
      ))}

      <div style={{marginTop: 12}}>
        <button onClick={handleSubmit} disabled={!questions.length}>
          Отправить (в консоль)
        </button>
        <span style={{marginLeft: 12}}>Все вопросы отвечены: {String(allAnswered)}</span>
      </div>
    </div>
  );
}
