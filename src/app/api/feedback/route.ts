import Anthropic from "@anthropic-ai/sdk";
import { getSupabaseAdmin } from "@/lib/supabase";
import { versionOf } from "@/lib/clips";
import { MISSED_THRESHOLD, answerKeys } from "@/lib/scoring";
import { PHENOMENA, clipPhenomena, clipTranslations } from "@/lib/phenomena";

export const maxDuration = 60;

const MAX_ITEMS = 3;

const SYSTEM = `You are Sean, an American English teacher who has taught Koreans for years. You write short, warm, practical listening feedback in natural Korean (polite 해요체), the way a friendly teacher talks to a student.

For each clip you get the real sentence, what the student typed, and the sound patterns in the clip. For each clip write:
- heard: one sentence explaining what the student most likely heard and why it differs from the real sentence (point to the exact words). If the answer is (blank), do not mention that it was blank; just say kindly which part of the sentence is the hardest to catch and why.
- pattern: one sentence naming the sound change that tripped them up, with one Korean-letter approximation of how the chunk actually sounds (for example "What do you want to" 와루유워너). Give each approximation once; no arrows, no repeated spellings.
- tip: one short, concrete practice tip they can do today (shadowing a specific chunk, saying it 5 times, etc.).

Rules: Korean only, except the English words you quote. No emojis. Never make fun of the answer. Keep each field under 90 Korean characters. Say 한국어, never 우리말.`;

const FORMAT = {
  type: "json_schema" as const,
  schema: {
    type: "object",
    properties: {
      items: {
        type: "array",
        items: {
          type: "object",
          properties: {
            clip: { type: "integer" },
            heard: { type: "string" },
            pattern: { type: "string" },
            tip: { type: "string" },
          },
          required: ["clip", "heard", "pattern", "tip"],
          additionalProperties: false,
        },
      },
    },
    required: ["items"],
    additionalProperties: false,
  },
};

type Item = { clip: number; heard: string; pattern: string; tip: string };

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ items: [] });
  }

  const { attemptId } = await request.json().catch(() => ({}));
  if (typeof attemptId !== "string") {
    return Response.json({ error: "attemptId required" }, { status: 400 });
  }

  const { data: attempt } = await getSupabaseAdmin()
    .from("test_attempts")
    .select("answers, scores, goals")
    .eq("id", attemptId)
    .single();
  if (!attempt) return Response.json({ error: "not found" }, { status: 404 });

  const version = versionOf(attempt.goals);
  const keys = answerKeys(version);
  const translations = clipTranslations(version);
  const phenomena = clipPhenomena(version);
  const answers: string[] = attempt.answers ?? [];
  const scores: number[] = attempt.scores ?? [];

  // Easiest missed clips first: those are the ones a student can fix soonest.
  const picks = keys
    .map((_, i) => i)
    .filter((i) => (scores[i] ?? 0) < MISSED_THRESHOLD)
    .slice(0, MAX_ITEMS);
  if (picks.length === 0) return Response.json({ items: [] });

  const clipsText = picks
    .map((i) =>
      [
        `Clip ${i + 1}`,
        `Real sentence: ${keys[i]}`,
        `Korean meaning: ${translations[i]}`,
        `Student typed: ${(answers[i] ?? "").trim().length > 2 ? answers[i] : "(blank)"}`,
        `Sound patterns: ${phenomena[i].map((p) => PHENOMENA[p].label).join(", ")}`,
      ].join("\n"),
    )
    .join("\n\n");

  try {
    const client = new Anthropic();
    const response = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 4000,
      output_config: { effort: "low", format: FORMAT },
      system: SYSTEM,
      messages: [{ role: "user", content: clipsText }],
    });
    if (response.stop_reason !== "end_turn") return Response.json({ items: [] });
    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") return Response.json({ items: [] });
    const parsed = JSON.parse(text.text) as { items: Item[] };
    const valid = new Set(picks.map((i) => i + 1));
    const items = parsed.items.filter((it) => valid.has(it.clip));
    return Response.json({ items });
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      console.error(`feedback: Claude API ${error.status}`, error.message);
    } else {
      console.error("feedback failed", error);
    }
    return Response.json({ items: [] });
  }
}
