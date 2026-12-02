import { CURRENT_VERSION, type TestVersion } from "@/lib/clips";
import { MISSED_THRESHOLD } from "@/lib/scoring";

const TRANSLATIONS_V1 = [
  "물 좀 갖다 줄래?",
  "이번 주말에 뭐 하고 싶어?",
  "알았다면 나한테 말해줬을 거야?",
  "우리는 \"다 알아야 해!\"라고 느끼지만, 안 그래도 돼. 너도 그냥 사람이잖아",
  "아마 이름을 잊어버리신 것 같아요, 선생님",
  "왜냐하면 부자들이 더 이상 살고 싶어하지 않는 동네를 너무 많이 다녀봤거든",
  "원래 영국 출신이긴 한데, 맞는 말을 많이 하는 사람이야",
  "그래서 이게 범죄였어? 그냥 네 생각이 궁금해서",
  "그 사람한테 필요한 걸 갖다 주는 데 얼마나 걸릴 것 같아?",
  "사실 우리를 쫓아낸 건 아니고... 경찰을 불러서 우리가 그냥 나온 거야. 그리고 다시 들어가려고 밖에서 기다릴 거야",
];

const TRANSLATIONS_V2 = [
  "이 사진을 설명해 줄 수 있어요?",
  "다음 여름에 무슨 계획 있어요?",
  "아무튼, 거실로 가 볼게요.",
  TRANSLATIONS_V1[1],
  "그래서 한국에 오고 싶었던 이유가 뭐예요?",
  "너무 튀고 싶지는 않은 거죠, 맞죠?",
  "여기서는 그냥 똑같이 하지 않는 것 같아요.",
  "어떨 때는 알아듣는데, 어떨 때는 못 알아들어요.",
  "제 말이 틀리지 않았으면 좋겠어요. 안 그러면 전 망한 거거든요.",
  TRANSLATIONS_V1[9],
];

const TRANSLATIONS_V3 = ["뭐 드릴까요?", ...TRANSLATIONS_V2.slice(1)];

const TRANSLATIONS: Record<TestVersion, string[]> = { 1: TRANSLATIONS_V1, 2: TRANSLATIONS_V2, 3: TRANSLATIONS_V3 };

export function clipTranslations(version: TestVersion = CURRENT_VERSION): string[] {
  return TRANSLATIONS[version];
}

export type PhenomenonKey =
  | "flap-t"
  | "linking"
  | "gotta"
  | "gonna"
  | "wanna"
  | "cause"
  | "glottal-stop";

export const PHENOMENA: Record<PhenomenonKey, { label: string; blurb: string }> = {
  "flap-t": {
    label: "Flap T",
    blurb:
      "원어민들은 T 발음을 부드러운 ㅅ/ㄷ 소리로 바꿔서 말해요. \"get me\"가 \"게레미\"처럼 들리는 이유죠. 교과서에서 배운 또박또박한 T와는 완전히 다른 소리라, 처음엔 아예 다른 단어처럼 들려요.",
  },
  linking: {
    label: "연음",
    blurb:
      "원어민은 단어와 단어 사이를 끊지 않고 이어서 말해요. \"If you knew\"가 \"이퓨뉴\"처럼 들리는 거죠. 단어 하나하나는 아는데 이어지면 안 들리는 이유가 바로 이거예요.",
  },
  gotta: {
    label: "Gotta",
    blurb:
      "\"have got to\"가 줄어들면서 \"gotta\"가 돼요. 원어민 대화의 절반은 이런 축약형이라, 이걸 놓치면 문장 전체의 흐름을 놓치게 돼요.",
  },
  gonna: {
    label: "Gonna",
    blurb:
      "\"going to\"가 빠르게 말하면 \"gonna\"로 줄어들어요. 미드에서 정말 자주 나오는 표현인데, 교과서엔 \"going to\"만 나오니 실전에서 못 알아듣는 경우가 많아요. 가끔 \"going to\"라고 또박하게 적어도 정답으로 인정돼요 — 둘 다 맞는 표현이에요.",
  },
  wanna: {
    label: "Wanna",
    blurb:
      "\"want to\"를 빠르게 말하면 \"wanna\"(워너)로 줄어들어요. \"What do you want to\"는 \"와루유워너\"처럼 한 덩어리로 들리기도 해요. \"want to\"라고 적어도 정답으로 인정돼요.",
  },
  cause: {
    label: "'Cause",
    blurb:
      "\"because\"의 앞부분이 사라지고 \"'cause\"(커즈)만 남아요. 짧고 약하게 지나가서 앞뒤 단어에 묻히기 쉬워요. \"because\"라고 적어도 정답으로 인정돼요.",
  },
  "glottal-stop": {
    label: "글로탈 스톱",
    blurb:
      "어떤 T는 아예 사라지고 목에서 살짝 끊기는 소리로 바뀌어요. \"Britain\"이 \"브리튼\"이 아니라 \"브리인\"처럼 들리는 이유죠. Button, mountain, kitten도 똑같은 패턴이에요.",
  },
};

// 0-indexed clip -> phenomena tested by that clip
const CLIP_PHENOMENA_V1: PhenomenonKey[][] = [
  ["flap-t"],
  [],
  ["linking"],
  ["gotta"],
  [],
  ["linking"],
  ["flap-t", "glottal-stop"],
  ["linking"],
  ["flap-t", "linking"],
  ["gonna"],
];

const CLIP_PHENOMENA_V2: PhenomenonKey[][] = [
  ["linking"],
  ["linking"],
  ["linking"],
  ["wanna"],
  ["wanna", "linking"],
  ["wanna", "linking"],
  ["glottal-stop", "linking"],
  ["flap-t"],
  ["cause", "linking"],
  ["gonna", "cause"],
];

// "What would you" runs together (왓우쥬).
const CLIP_PHENOMENA_V3: PhenomenonKey[][] = [["linking"], ...CLIP_PHENOMENA_V2.slice(1)];

const CLIP_PHENOMENA: Record<TestVersion, PhenomenonKey[][]> = {
  1: CLIP_PHENOMENA_V1,
  2: CLIP_PHENOMENA_V2,
  3: CLIP_PHENOMENA_V3,
};

export function clipPhenomena(version: TestVersion = CURRENT_VERSION): PhenomenonKey[][] {
  return CLIP_PHENOMENA[version];
}

// short name used inside the missed_summary sentence (distinct from the badge label)
const SUMMARY_LABEL: Record<PhenomenonKey, string> = {
  "flap-t": "flap T",
  linking: "연음",
  gotta: "gotta 축약",
  gonna: "gonna 축약",
  wanna: "wanna 축약",
  cause: "'cause 축약",
  "glottal-stop": "글로탈 스톱",
};

export function buildMissedSummary(
  clipScores: number[],
  version: TestVersion = CURRENT_VERSION,
): string {
  const clipsByPhenomenon = new Map<PhenomenonKey, number[]>();
  clipPhenomena(version).forEach((keys, i) => {
    for (const key of keys) clipsByPhenomenon.set(key, [...(clipsByPhenomenon.get(key) ?? []), i]);
  });

  const averages = [...clipsByPhenomenon]
    .map(([key, indices]) => ({
      key,
      avg: indices.reduce((sum, i) => sum + (clipScores[i] ?? 0), 0) / indices.length,
    }))
    .filter(({ avg }) => avg < MISSED_THRESHOLD)
    .sort((a, b) => a.avg - b.avg);

  if (averages.length === 0) {
    return "전반적으로 잘 들으셨어요! 아주 미세한 부분만 놓치셨네요.";
  }

  const names = averages.slice(0, 2).map(({ key }) => SUMMARY_LABEL[key]);
  return `특히 ${names.join("과 ")}에서 많이 놓치셨어요.`;
}
