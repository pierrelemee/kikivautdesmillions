import "server-only";
import rawQuestions from "../../../questions.json";
import type { AnswerResult, ChoiceIndex, PublicQuestion, Question } from "./types";

function isChoiceIndex(value: number): value is ChoiceIndex {
  return Number.isInteger(value) && value >= 0 && value <= 3;
}

function parseQuestion(raw: unknown): Question {
  const q = raw as Question;
  if (!Array.isArray(q.choices) || q.choices.length !== 4 || !isChoiceIndex(q.correct_index)) {
    throw new Error(`Question invalide : ${String(q.prompt)}`);
  }
  return q;
}

/** Provisoire : l'id est l'index dans cette liste, en attendant les uuid Postgres. */
const questions: readonly Question[] = (rawQuestions as unknown[])
  .map(parseQuestion)
  .filter((q) => q.theme === "football" && q.status === "validated");

function toPublic(id: number): PublicQuestion {
  const { prompt, choices, difficulty } = questions[id];
  return { id, prompt, choices, difficulty };
}

export function questionCount(): number {
  return questions.length;
}

export function getPublicQuestion(id: number): PublicQuestion | null {
  return Number.isInteger(id) && id >= 0 && id < questions.length ? toPublic(id) : null;
}

export function pickRandomQuestion(excludeId?: number): PublicQuestion {
  const candidates = questions.map((_, id) => id).filter((id) => id !== excludeId);
  const id = candidates[Math.floor(Math.random() * candidates.length)];
  return toPublic(id);
}

export function checkAnswer(id: number, choiceIndex: number): AnswerResult {
  const question = questions[id];
  if (!Number.isInteger(id) || !question || !isChoiceIndex(choiceIndex)) {
    throw new Error("Réponse invalide");
  }
  return {
    correct: choiceIndex === question.correct_index,
    correctIndex: question.correct_index,
    explanation: question.explanation,
  };
}
