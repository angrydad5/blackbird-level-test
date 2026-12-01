"use client";

import { useEffect, useState } from "react";

type Item = { clip: number; heard: string; pattern: string; tip: string };

export function AiFeedback({ attemptId }: { attemptId: string | null }) {
  const [state, setState] = useState<"loading" | "done">("loading");
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    if (!attemptId) return;
    let cancelled = false;
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptId }),
    })
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d) => {
        if (cancelled) return;
        setItems(Array.isArray(d.items) ? d.items : []);
        setState("done");
      })
      .catch(() => !cancelled && setState("done"));
    return () => {
      cancelled = true;
    };
  }, [attemptId]);

  if (!attemptId || (state === "done" && items.length === 0)) return null;

  return (
    <div className="mt-8 text-left">
      <p className="text-center text-[15px] font-semibold text-offwhite">션쌤의 맞춤 피드백</p>
      {state === "loading" ? (
        <div className="mt-4 rounded-2xl border border-offwhite/10 bg-offwhite/[0.04] p-5 text-center">
          <p className="animate-pulse text-sm text-offwhite/60">답변을 분석하고 있어요...</p>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {items.map((it) => (
            <div
              key={it.clip}
              className="rounded-2xl border border-offwhite/10 bg-offwhite/[0.04] p-4"
            >
              <p className="text-xs font-medium text-gold">{it.clip}번 문장</p>
              <p className="mt-2 text-[14px] leading-relaxed text-offwhite/85">{it.heard}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-offwhite/70">{it.pattern}</p>
              <p className="mt-2 text-[14px] font-medium leading-relaxed text-offwhite">
                연습: {it.tip}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
