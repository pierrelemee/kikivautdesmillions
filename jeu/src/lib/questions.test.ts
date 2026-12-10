import { describe, expect, it } from "vitest";
import rawQuestions from "../../../questions.json";
import { checkAnswer, getPublicQuestion, pickRandomQuestion, questionCount } from "./questions";
import type { Question } from "./types";

const football = (rawQuestions as Question[]).filter(
  (q) => q.theme === "football" && q.status === "validated",
);

describe("questions", () => {
  it("ne sert que les questions football validées", () => {
    expect(questionCount()).toBe(football.length);
    expect(questionCount()).toBeGreaterThan(0);
    for (let id = 0; id < questionCount(); id++) {
      expect(getPublicQuestion(id)?.prompt).toBe(football[id].prompt);
    }
  });

  it("n'expose jamais la bonne réponse dans la question publique", () => {
    const q = pickRandomQuestion();
    expect(Object.keys(q).sort()).toEqual(["choices", "difficulty", "id", "prompt"]);
  });

  it("vérifie les réponses", () => {
    football.forEach((q, id) => {
      expect(checkAnswer(id, q.correct_index)).toMatchObject({ correct: true, correctIndex: q.correct_index });
      expect(checkAnswer(id, (q.correct_index + 1) % 4).correct).toBe(false);
    });
  });

  it("rejette les entrées invalides", () => {
    expect(() => checkAnswer(-1, 0)).toThrow();
    expect(() => checkAnswer(0, 4)).toThrow();
    expect(() => checkAnswer(0.5, 0)).toThrow();
  });

  it("respecte excludeId", () => {
    for (let i = 0; i < 200; i++) {
      expect(pickRandomQuestion(0).id).not.toBe(0);
    }
  });
});
