"use client";

const KAKAO_OPEN_CHAT_URL = "https://open.kakao.com/o/gT20vvZi";

export function KakaoCommunityCta({ level }: { level: string }) {
  return (
    <div className="rounded-2xl border border-offwhite/10 bg-offwhite/[0.04] p-5 text-center">
      <p className="text-[17px] font-bold leading-snug text-offwhite">
        내 레벨에 딱 맞는 강의가 곧 오픈돼요! 🎉
      </p>
      <p className="mt-2 text-[14px] leading-relaxed text-offwhite/70">
        오픈 소식과 매일 영어 학습 팁을 커뮤니티에서 가장 먼저 받아보세요.
      </p>
      <a
        href={KAKAO_OPEN_CHAT_URL}
        target="_blank"
        rel="noopener"
        onClick={() => window.gtag?.("event", "kakao_community_click", { level })}
        className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-[#FEE500] px-4 py-4 text-[17px] font-semibold text-[#191919] transition active:scale-[0.98]"
      >
        👉 션쌤 영어 커뮤니티 무료 입장
      </a>
    </div>
  );
}
