"use client";

// 션잉글리시 KakaoTalk channel, add-friend link
const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_TxfGBn/friend";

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
          ? `${level} 레벨 추천 영상 리스트는 카카오톡 채널에서 받아가세요 👇`
          : "션쌤이 직접 고른 내 레벨 맞춤 영상 + 매일 1분 듣기 챌린지"}
      </p>
      {!postEmail && (
        <p className="mt-3 rounded-xl bg-gold/[0.08] px-3 py-2.5 text-[13px] leading-relaxed text-offwhite/85">
          그리고 곧, 듣기는 물론 영어 실력 전체를 확 끌어올려 줄 새로운 방법을 공개해요.
          오픈 소식은 카카오톡 채널에서 가장 먼저 알려드릴게요!
        </p>
      )}
      <a
        href={KAKAO_CHANNEL_URL}
        target="_blank"
        rel="noopener"
        onClick={() => window.gtag?.("event", "kakao_channel_click", { level, source })}
        className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-[#FEE500] px-4 py-4 text-[17px] font-semibold text-[#191919] transition active:scale-[0.98]"
      >
        👉 채널 추가하고 내 레벨 플레이리스트 받기
      </a>
    </div>
  );
}
