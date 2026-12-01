export const TOTAL_CLIPS = 10;
export const MAX_PLAYS = 2;

export type TestVersion = 1 | 2;
export const CURRENT_VERSION: TestVersion = 2;

const DIRS: Record<TestVersion, { audio: string; images: string }> = {
  1: { audio: "/audio", images: "/images" },
  2: { audio: "/audio/v2", images: "/images/v2" },
};

// Attempts saved before v2 have no version in goals; they keep the original clip set.
export function versionOf(goals: unknown): TestVersion {
  return (goals as { v?: unknown } | null)?.v === 2 ? 2 : 1;
}

function pad(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function clipAudioSrc(index: number, version: TestVersion = CURRENT_VERSION) {
  return `${DIRS[version].audio}/clip-${pad(index)}.mp3`;
}

export function clipImageSrc(index: number, version: TestVersion = CURRENT_VERSION) {
  return `${DIRS[version].images}/clip-${pad(index)}.jpg`;
}

export function clipSlowAudioSrc(index: number, version: TestVersion = CURRENT_VERSION) {
  return `${DIRS[version].audio}/slow/clip-${pad(index)}-slow.mp3`;
}

export const WARMUP = {
  audio: "/audio/v2/warmup.mp3",
  image: "/images/v2/warmup.jpg",
  sentence: "I like this house.",
  translation: "이 집 마음에 들어요.",
};
