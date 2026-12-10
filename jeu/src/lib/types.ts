export type ChoiceIndex = 0 | 1 | 2 | 3;

export type QuestionStatus = "draft" | "pending_review" | "validated" | "rejected";

export interface Question {
  prompt: string;
  choices: [string, string, string, string];
  correct_index: ChoiceIndex;
  theme: string;
  difficulty: number;
  hint: string | null;
  explanation: string | null;
  source: string;
  status: QuestionStatus;
}

/** Ce qui est envoyé au navigateur : jamais la bonne réponse. */
export interface PublicQuestion {
  id: number;
  prompt: string;
  choices: [string, string, string, string];
  difficulty: number;
}

export interface AnswerResult {
  correct: boolean;
  correctIndex: ChoiceIndex;
  explanation: string | null;
}
