"use client";

import Image from "next/image";

// Clean, matching tile for each listening question (replaces the mixed photos).
const LABELS = [
  "카페 주문",
  "여행 계획",
  "집 구경",
  "주말 약속",
  "인터뷰 질문",
  "한국 생활",
  "문화 차이",
  "일상 대화",
  "빠른 혼잣말",
  "실전 대화",
];

// Cut-out photo per question (transparent 600x600 PNG, same framing). Missing entries fall back to the sound-wave tile.
// Sean = 2025 shoot; Q1/Q7/Q9 = the real speakers from the clip; Q4/Q10 = Pexels stock.
const PEOPLE: Record<number, string> = {
  ...Object.fromEntries(
    Array.from({ length: 10 }, (_, i) => [i, `/images/people/q${String(i + 1).padStart(2, "0")}.png`]),
  ),
  0: "/images/people/q01-cafe.png",
};
const WARMUP_PERSON = "/images/people/warmup.png";

const BARS = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.8, 0.5, 0.3];

function Wave({ playing, small }: { playing: boolean; small?: boolean }) {
  return (
    <div className={`flex items-center ${small ? "h-3.5 gap-[2px]" : "h-14 gap-[5px]"}`}>
      {BARS.map((h, i) => (
        <span
          key={i}
          className={`${small ? "w-[2px]" : "w-[5px]"} rounded-full bg-gold ${playing ? "animate-pulse" : ""}`}
          style={{ height: `${h * 100}%`, animationDelay: `${i * 90}ms` }}
        />
      ))}
    </div>
  );
}

export function ClipTile({
  index,
  warmup,
  playing,
}: {
  index: number;
  warmup: boolean;
  playing: boolean;
}) {
  const level = warmup ? 0 : index + 1;
  const label = warmup ? "연습 문제" : LABELS[index];
  const person = warmup ? WARMUP_PERSON : PEOPLE[index];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-48 w-48 overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-b from-navy to-navy-deep shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)]">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-2xl" />
        {person ? (
          <>
            <Image
              src={person}
              alt=""
              fill
              sizes="192px"
              priority
              className="object-cover"
            />
            <div className="absolute left-3 top-3 flex items-center rounded-full bg-navy-deep/80 px-2 py-1.5 backdrop-blur">
              <Wave playing={playing} small />
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-center">
            <Wave playing={playing} />
          </div>
        )}
      </div>

      <p className="text-[15px] font-semibold text-offwhite break-keep">{label}</p>

      <div className="flex items-center gap-1.5">
        <span className="text-[10px] font-medium tracking-wide text-offwhite/45">난이도</span>
        <div className="flex gap-[3px]">
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${i < level ? "bg-gold" : "bg-offwhite/15"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
