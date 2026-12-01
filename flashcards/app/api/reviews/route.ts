import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { gradeAnswer, type GradeResult } from "@/lib/grader";
import { gradeObjective } from "@/lib/objective";
import { loadSettings, userAi } from "@/lib/settings";
import { aiErrorMessage } from "@/lib/errors";
import { nextState, type StoredState } from "@/lib/schedule";
import type { CardRow } from "@/lib/types";

export const maxDuration = 120;

const Body = z.object({
  cardId: z.string().uuid(),
  answer: z.string().trim().max(4000).default(""),
  chosen: z.array(z.number().int().min(0).max(9)).max(10).optional(),
  confidence: z.number().int().min(1).max(4),
  mode: z.enum(["typed", "voice"]).default("typed"),
});

type Graded = Omit<GradeResult, "grader"> & { grader: GradeResult["grader"] | "auto"; correct?: boolean; partial?: boolean };

export async function POST(request: Request) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Choose how sure you are. Then give an answer." }, { status: 400 });
  const { cardId, answer, chosen, confidence, mode } = parsed.data;

  const { data: card } = await supabase
    .from("cards")
    .select("*")
    .eq("id", cardId)
    .eq("status", "approved")
    .single<CardRow>();
  if (!card) return NextResponse.json({ error: "The app cannot find the card." }, { status: 404 });

  const choice = card.kind === "tf" || card.kind === "mcq" || card.kind === "multi";
  if (choice && !chosen?.length) return NextResponse.json({ error: "Choose an answer first." }, { status: 400 });
  if (!choice && !answer) return NextResponse.json({ error: "Write an answer first." }, { status: 400 });

  const { data: state } = await supabase
    .from("card_state")
    .select("fsrs")
    .eq("card_id", cardId)
    .maybeSingle<{ fsrs: StoredState }>();

  let result: Graded;
  if (card.kind === "open") {
    const settings = await loadSettings(supabase, user.id);
    try {
      result = await gradeAnswer({ jevKey: settings.keys.typesafe, ai: userAi(settings) }, card, answer);
    } catch (e) {
      console.error("grading failed", e);
      return NextResponse.json({ error: aiErrorMessage(e, "The app could not grade the answer. Try again.") }, { status: 502 });
    }
  } else {
    const o = gradeObjective(card, { chosen, answer }, confidence);
    result = { grade: o.grade, grader: "auto", confidence: 1, met: [], missed: [], feedback: card.explanation ?? "", correct: o.correct, partial: o.partial };
  }

  const now = new Date();
  const next = nextState(state?.fsrs ?? null, result.grade, now);
  const answerText = choice ? (chosen ?? []).map((i) => card.options[i] ?? `option ${i + 1}`).join("; ") : answer;

  const { data: review, error } = await supabase
    .from("reviews")
    .insert({
      card_id: cardId,
      answer_text: answerText,
      answer_mode: mode,
      chosen: choice ? chosen : null,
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
    kind: card.kind,
    grade: result.grade,
    grader: result.grader,
    confidence: result.confidence,
    feedback: result.feedback,
    met: result.met,
    missed: result.missed,
    correct: result.correct ?? null,
    partial: result.partial ?? false,
    chosen: choice ? chosen : null,
    correctOptions: choice ? card.correct : null,
    acceptedAnswers: card.kind === "cloze" ? card.accepted_answers : null,
    modelAnswer: card.model_answer,
    sourcePage: card.source_page,
    sourceQuote: card.source_quote,
    nextDue: next.due,
  });
}
