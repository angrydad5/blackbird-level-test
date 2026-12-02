"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LandingScreen } from "@/components/LandingScreen";
import { TestScreen } from "@/components/TestScreen";
import { ResultCard } from "@/components/ResultCard";
import { scoreTest, type ScoringResult } from "@/lib/scoring";
import { trackEvent } from "@/lib/analytics";
import { CURRENT_VERSION } from "@/lib/clips";

type Step = "landing" | "test" | "result";

function Home() {
  const searchParams = useSearchParams();
  const src = searchParams.get("src");

  const [step, setStep] = useState<Step>("landing");
  const [result, setResult] = useState<ScoringResult | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);

  if (step === "landing") {
    return (
      <LandingScreen
        onStart={() => {
          trackEvent("test_start");
          setStep("test");
        }}
      />
    );
  }

  if (step === "test") {
    return (
      <TestScreen
        src={src}
        onComplete={async (answers) => {
          const scored = scoreTest(answers);
          trackEvent("test_complete", {
            overall_score: scored.overallScore,
            band_label: scored.band.label,
          });
          try {
            const res = await fetch("/api/test-attempts", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                src,
                answers,
                scores: scored.clipScores,
                overallScore: scored.overallScore,
                band: scored.band.label,
                goals: { v: CURRENT_VERSION },
              }),
            });
            const data = await res.json();
            setAttemptId(data.id ?? null);
          } catch {
            setAttemptId(null);
          }
          setAnswers(answers);
          setResult(scored);
          setStep("result");
        }}
      />
    );
  }

  if (step === "result" && result) {
    return <ResultCard result={result} answers={answers} goal1="goal-listening" goal2={null} attemptId={attemptId} />;
  }

  return null;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  );
}
