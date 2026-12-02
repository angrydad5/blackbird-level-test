import { Check, X } from "lucide-react";
import { MISSED_THRESHOLD, answerKeys } from "@/lib/scoring";

// Right after the test: every sentence with the correct answer next to what the person typed.
export function AnswerReview({
  answers,
  clipScores,
  attemptId,
}: {
  answers: string[];
  clipScores: number[];
  attemptId: string | null;
}) {
  const keys = answerKeys();

  return (
    <div className="mt-10 text-left">
      <p className="text-center text-[15px] font-semibold text-offwhite">정답 확인</p>
      <p className="mt-1 text-center text-sm text-offwhite/50">내가 쓴 답과 실제 문장을 비교해 보세요</p>

      <div className="mt-4 flex flex-col gap-2.5">
        {keys.map((sentence, i) => {
          const correct = (clipScores[i] ?? 0) >= MISSED_THRESHOLD;
          const mine = (answers[i] ?? "").trim();
          return (
            <div key={i} className="rounded-2xl border border-offwhite/10 bg-offwhite/[0.04] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-offwhite/40">{i + 1}번 문장</span>
                {correct ? (
                  <span className="flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 text-xs font-medium text-gold">
                    <Check size={12} />
                    맞힘
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-offwhite/10 px-2 py-0.5 text-xs font-medium text-offwhite/60">
                    <X size={12} />
                    놓침
                  </span>
                )}
              </div>
              <p className="mt-2 text-[13px] text-offwhite/45">
                정답 <span className="ml-1 text-[15px] font-semibold text-offwhite">{sentence}</span>
              </p>
              <p className="mt-1 text-[13px] text-offwhite/45">
                내 답{" "}
                <span className={`ml-1 text-[15px] ${mine ? "text-offwhite/75" : "text-offwhite/35"}`}>
                  {mine || "(비워 둠)"}
                </span>
              </p>
            </div>
          );
        })}
      </div>

      {attemptId && (
        <a
          href={`/results/${attemptId}`}
          className="mt-4 block text-center text-sm font-medium text-gold underline underline-offset-4"
        >
          문장별로 다시 듣기 (일반 속도 / 느린 속도)
        </a>
      )}
    </div>
  );
}
