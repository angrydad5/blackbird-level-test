"use client";

const KAKAO_OPEN_CHAT_URL = "https://open.kakao.com/o/gT20vvZi";

export function KakaoCommunityCta({
  level,
  source,
}: {
  level: string;
  source: "results" | "post_email";
}) {
  const postEmail = source === "post_email";
  return (
    <div className="rounded-2xl border border-offwhite/10 bg-offwhite/[0.04] p-5 text-center break-keep">
      <p className="text-[17px] font-bold leading-snug text-offwhite">
        {postEmail
          ? "분석 결과를 이메일로 보내드렸어요! 📩"
          : `🎧 ${level} 레벨 추천 듣기 영상 리스트, 무료로 받아가세요!`}
      </p>
      <p className="mt-2 text-[14px] leading-relaxed text-offwhite/70">
        {postEmail
          ? `${level} 레벨 추천 영상 리스트는 커뮤니티에서 받아가세요 👇`
          : "션쌤이 직접 고른 내 레벨 맞춤 영상 + 매일 1분 듣기 챌린지"}
      </p>
      <a
        href={KAKAO_OPEN_CHAT_URL}
        target="_blank"
        rel="noopener"
        onClick={() => window.gtag?.("event", "kakao_community_click", { level, source })}
        className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-[#FEE500] px-4 py-4 text-[17px] font-semibold text-[#191919] transition active:scale-[0.98]"
      >
        👉 무료 리스트 받고 입장하기
      </a>
    </div>
  );
}
