import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { gradeAnswer } from "@/lib/grader";
import { loadSettings, userAi } from "@/lib/settings";
import { aiErrorMessage } from "@/lib/errors";
import { nextState, type StoredState } from "@/lib/schedule";
import type { CardRow } from "@/lib/types";

export const maxDuration = 120;

const Body = z.object({
  cardId: z.string().uuid(),
  answer: z.string().trim().min(1).max(4000),
  confidence: z.number().int().min(1).max(4),
  mode: z.enum(["typed", "voice"]).default("typed"),
});

export async function POST(request: Request) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Choose how sure you are. Then write an answer." }, { status: 400 });
  const { cardId, answer, confidence, mode } = parsed.data;

  const { data: card } = await supabase
    .from("cards")
    .select("*")
    .eq("id", cardId)
    .eq("status", "approved")
    .single<CardRow>();
  if (!card) return NextResponse.json({ error: "The app cannot find the card." }, { status: 404 });

  const { data: state } = await supabase
    .from("card_state")
    .select("fsrs")
    .eq("card_id", cardId)
    .maybeSingle<{ fsrs: StoredState }>();

  const settings = await loadSettings(supabase, user.id);
  const graders = { jevKey: settings.keys.typesafe, ai: userAi(settings) };
  let result;
  try {
    result = await gradeAnswer(graders, card, answer);
  } catch (e) {
    console.error("grading failed", e);
    const message = aiErrorMessage(e, "The app could not grade the answer. Try again.");
    return NextResponse.json({ error: message }, { status: 502 });
  }

  const now = new Date();
  const next = nextState(state?.fsrs ?? null, result.grade, now);

  const { data: review, error } = await supabase
    .from("reviews")
    .insert({
      card_id: cardId,
      answer_text: answer,
      answer_mode: mode,
      confidence_before: confidence,
      grade: result.grade,
      grader: result.grader,
      grader_confidence: result.confidence,
      met_points: result.met,
      missed_points: result.missed,
      feedback: result.feedback,
      prev_state: state?.fsrs ?? null,
      created_at: now.toISOString(),
    })
    .select("id")
    .single();
  if (error || !review) return NextResponse.json({ error: "The app could not save your answer." }, { status: 500 });

  await supabase.from("card_state").upsert({ card_id: cardId, due: next.due, fsrs: next });

  return NextResponse.json({
    reviewId: review.id,
    grade: result.grade,
    grader: result.grader,
    confidence: result.confidence,
    feedback: result.feedback,
    met: result.met,
    missed: result.missed,
    modelAnswer: card.model_answer,
    sourcePage: card.source_page,
    sourceQuote: card.source_quote,
    nextDue: next.due,
  });
}
