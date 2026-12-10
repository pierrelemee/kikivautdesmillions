"use server";

import { checkAnswer, pickRandomQuestion } from "@/lib/questions";
import type { AnswerResult, PublicQuestion } from "@/lib/types";

export async function submitAnswer(id: number, choiceIndex: number): Promise<AnswerResult> {
  return checkAnswer(id, choiceIndex);
}

export async function nextQuestion(currentId: number): Promise<PublicQuestion> {
  return pickRandomQuestion(currentId);
}
