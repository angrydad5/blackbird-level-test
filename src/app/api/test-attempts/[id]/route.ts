import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { addToSequence, applyConvertKitTags } from "@/lib/convertkit";
import { buildMissedSummary } from "@/lib/phenomena";
import { MISSED_THRESHOLD, answerKeys } from "@/lib/scoring";
import { versionOf } from "@/lib/clips";

// One line per clip for the results email: correct sentence next to what the person typed.
function buildAnswersReview(answers: string[], scores: number[], goals: unknown): string {
  return answerKeys(versionOf(goals))
    .map((key, i) => {
      const mark = (scores[i] ?? 0) >= MISSED_THRESHOLD ? "맞힘" : "놓침";
      const mine = (answers[i] ?? "").trim() || "(비워 둠)";
      return `${i + 1}번 (${mark})\n정답: ${key}\n내 답: ${mine}`;
    })
    .join("\n\n");
}

export async function PATCH(request: Request, ctx: RouteContext<"/api/test-attempts/[id]">) {
  const { id } = await ctx.params;
  const body = await request.json();
  const { email, band, overallScore, cefr, opic, clipScores, version } = body;
  console.log("[test-attempts PATCH] id:", id, "body:", JSON.stringify(body));

  if (typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ error: "invalid email" }, { status: 400 });
  }

  let answersReview: string | undefined;
  try {
    const supabase = getSupabaseAdmin();
    const { data: updated, error } = await supabase
      .from("test_attempts")
      .update({ email })
      .eq("id", id)
      .select("answers, scores, goals")
      .single();
    if (updated) {
      answersReview = buildAnswersReview(updated.answers ?? [], updated.scores ?? [], updated.goals);
    }

    if (error) {
      console.error("[test-attempts PATCH] supabase update failed:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[test-attempts PATCH] unexpected supabase error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }

  let convertkit: "ok" | "error" | "skipped" = "skipped";
  let convertkitError: string | null = null;

  // Courses are paused: everyone gets the one results email and the zeroxflow tag, nothing else.
  // No band/goal tags, so the old SEQ-* course automations in Kit never fire.
  const tagNames = ["zeroxflow"];

  const siteUrl = process.env.SITE_URL ?? "https://test.blackbirdenglish.co";
  const resultsUrl = new URL(`${siteUrl}/results/${id}`);
  resultsUrl.searchParams.set("utm_source", "kit");
  resultsUrl.searchParams.set("utm_medium", "email");
  resultsUrl.searchParams.set("utm_campaign", "level-test-results");
  resultsUrl.searchParams.set("utm_content", "results-link");

  const fields = {
    score: typeof overallScore === "number" ? Math.round(overallScore * 10) / 10 : undefined,
    band_label: typeof band === "string" ? band : undefined,
    cefr: typeof cefr === "string" ? cefr : undefined,
    opic: typeof opic === "string" ? opic : undefined,
    missed_summary: Array.isArray(clipScores) ? buildMissedSummary(clipScores, version === 3 || version === 2 ? version : 1) : undefined,
    results_url: resultsUrl.toString(),
    answers_review: answersReview,
  };

  console.log(
    "[test-attempts PATCH] computed tagNames:",
    tagNames,
    "fields:",
    fields,
  );

  if (tagNames.length > 0) {
    try {
      console.log("[test-attempts PATCH] calling applyConvertKitTags for", email);
      await applyConvertKitTags(email, tagNames, fields);
      // Results email (Kit sequence SEQ-Listening, email 1 only). Env var can override.
      await addToSequence(email, process.env.KIT_RESULTS_SEQUENCE_ID ?? "2848956");
      convertkit = "ok";
      console.log("[test-attempts PATCH] ConvertKit tagging succeeded for", email);
    } catch (err) {
      convertkit = "error";
      convertkitError = err instanceof Error ? err.message : String(err);
      console.error("[test-attempts PATCH] ConvertKit tagging failed:", convertkitError);
    }
  } else {
    console.warn("[test-attempts PATCH] skipping ConvertKit: no tag names derived from body", body);
  }

  return NextResponse.json({ ok: true, convertkit, convertkitError });
}
