export const TOTAL_CLIPS = 10;
export const MAX_PLAYS = 2;

export type TestVersion = 1 | 2 | 3;
export const CURRENT_VERSION: TestVersion = 3;

const DIRS: Record<1 | 2, { audio: string; images: string }> = {
  1: { audio: "/audio", images: "/images" },
  2: { audio: "/audio/v2", images: "/images/v2" },
};

// v3 = v2 with an easier, cleaner clip 1. Only that clip has its own files.
function dirs(index: number, version: TestVersion) {
  if (version === 3) {
    return index === 0 ? { audio: "/audio/v3", images: "/images/v3" } : DIRS[2];
  }
  return DIRS[version];
}

// Attempts saved before v2 have no version in goals; they keep the original clip set.
export function versionOf(goals: unknown): TestVersion {
  const v = (goals as { v?: unknown } | null)?.v;
  return v === 3 ? 3 : v === 2 ? 2 : 1;
}

function pad(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function clipAudioSrc(index: number, version: TestVersion = CURRENT_VERSION) {
  return `${dirs(index, version).audio}/clip-${pad(index)}.mp3`;
}

export function clipImageSrc(index: number, version: TestVersion = CURRENT_VERSION) {
  return `${dirs(index, version).images}/clip-${pad(index)}.jpg`;
}

export function clipSlowAudioSrc(index: number, version: TestVersion = CURRENT_VERSION) {
  return `${dirs(index, version).audio}/slow/clip-${pad(index)}-slow.mp3`;
}

export const WARMUP = {
  audio: "/audio/v2/warmup.mp3",
  image: "/images/v2/warmup.jpg",
  sentence: "I like this house.",
  translation: "이 집 마음에 들어요.",
};
