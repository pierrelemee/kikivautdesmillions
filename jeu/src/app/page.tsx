import { Suspense } from "react";
import { io } from "next/cache";
import { QuestionCard } from "@/components/QuestionCard";
import { pickRandomQuestion } from "@/lib/questions";

async function RandomQuestion() {
  await io();
  const question = pickRandomQuestion();
  return <QuestionCard initialQuestion={question} />;
}

export default function Page() {
  return (
    <main className="stage">
      <Suspense fallback={<p className="stage-loading">Chargement de la question…</p>}>
        <RandomQuestion />
      </Suspense>
    </main>
  );
}
