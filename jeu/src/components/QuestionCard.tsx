"use client";

import { useState, useTransition } from "react";
import { nextQuestion, submitAnswer } from "@/app/actions";
import type { AnswerResult, PublicQuestion } from "@/lib/types";
import { CandidateBadge } from "./CandidateBadge";
import styles from "./QuestionCard.module.css";

const SUSPENSE_MS = 3000;
const LETTERS = ["A", "B", "C", "D"] as const;

type Phase =
  | { kind: "idle" }
  | { kind: "selected"; choice: number }
  | { kind: "suspense"; choice: number }
  | { kind: "revealed"; choice: number; result: AnswerResult };

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function QuestionCard({ initialQuestion }: { initialQuestion: PublicQuestion }) {
  const [question, setQuestion] = useState(initialQuestion);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [error, setError] = useState<string | null>(null);
  const [loadingNext, startNext] = useTransition();

  const locked = phase.kind === "suspense" || phase.kind === "revealed";

  function select(choice: number) {
    if (!locked) setPhase({ kind: "selected", choice });
  }

  async function confirm() {
    if (phase.kind !== "selected") return;
    const { choice } = phase;
    setError(null);
    setPhase({ kind: "suspense", choice });
    try {
      const [result] = await Promise.all([submitAnswer(question.id, choice), wait(SUSPENSE_MS)]);
      setPhase({ kind: "revealed", choice, result });
    } catch {
      setError("Impossible de vérifier la réponse, réessaie.");
      setPhase({ kind: "selected", choice });
    }
  }

  function goNext() {
    startNext(async () => {
      const next = await nextQuestion(question.id);
      setQuestion(next);
      setPhase({ kind: "idle" });
    });
  }

  function answerClass(index: number): string {
    const classes = [styles.answer];
    if (phase.kind === "revealed") {
      if (index === phase.result.correctIndex) classes.push(styles.correct);
      else if (index === phase.choice) classes.push(styles.wrong);
      else classes.push(styles.dimmed);
    } else if (phase.kind !== "idle" && index === phase.choice) {
      classes.push(styles.selected);
      if (phase.kind === "suspense") classes.push(styles.pending);
    }
    return classes.join(" ");
  }

  return (
    <section className={styles.card} aria-live="polite">
      <CandidateBadge level={question.difficulty} />
      <h1 className={styles.prompt}>{question.prompt}</h1>

      <ol className={styles.answers}>
        {question.choices.map((choice, index) => (
          <li key={index}>
            <button
              type="button"
              className={answerClass(index)}
              onClick={() => select(index)}
              disabled={locked}
              aria-pressed={phase.kind !== "idle" && phase.choice === index}
            >
              <span className={styles.letter}>{LETTERS[index]}:</span>
              <span>{choice}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.footer}>
        {phase.kind === "selected" && (
          <button type="button" className={styles.action} onClick={confirm}>
            Valider ma réponse
          </button>
        )}

        {phase.kind === "suspense" && (
          <div className={styles.suspense} role="status">
            <span className={styles.spinner} aria-hidden="true" />
            <span>C&apos;est votre dernier mot ?</span>
          </div>
        )}

        {phase.kind === "revealed" && (
          <div className={styles.result}>
            <p className={phase.result.correct ? styles.verdictOk : styles.verdictKo}>
              {phase.result.correct ? "Bonne réponse !" : "Mauvaise réponse…"}
            </p>
            {phase.result.explanation && (
              <p className={styles.explanation}>{phase.result.explanation}</p>
            )}
            <button type="button" className={styles.action} onClick={goNext} disabled={loadingNext}>
              {loadingNext ? "Chargement…" : "Question suivante"}
            </button>
          </div>
        )}

        {error && <p className={styles.error}>{error}</p>}
      </div>
    </section>
  );
}
