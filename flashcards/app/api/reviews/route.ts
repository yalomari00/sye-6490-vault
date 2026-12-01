import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { gradeAnswer, type GradeResult } from "@/lib/grader";
import { gradeObjective, quickGrade } from "@/lib/objective";
import { jevJudgeQuick } from "@/lib/jev";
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
  sessionId: z.string().uuid().optional(),
});

// The card is done in the study session; its unsent answer is gone. The session ends when every card is done.
async function markDone(supabase: Awaited<ReturnType<typeof getUser>>["supabase"], sessionId: string, cardId: string, grade: string) {
  const { data: session } = await supabase
    .from("study_sessions")
    .select("card_ids, done, drafts")
    .eq("id", sessionId)
    .maybeSingle<{ card_ids: string[]; done: Record<string, string>; drafts: Record<string, unknown> }>();
  if (!session || !session.card_ids.includes(cardId)) return;
  const done = { ...session.done, [cardId]: grade };
  const drafts = { ...session.drafts };
  delete drafts[cardId];
  const finished = session.card_ids.every((id) => done[id]);
  await supabase
    .from("study_sessions")
    .update({ done, drafts, status: finished ? "finished" : "active", updated_at: new Date().toISOString() })
    .eq("id", sessionId);
}

type Graded = Omit<GradeResult, "grader"> & { grader: GradeResult["grader"] | "auto"; correct?: boolean; partial?: boolean };

export async function POST(request: Request) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Choose how sure you are. Then give an answer." }, { status: 400 });
  const { cardId, answer, chosen, confidence, mode, sessionId } = parsed.data;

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

  // Jev grades every answer when the user saved a Jev key. Without one: the user's AI grades written answers,
  // and the app checks quick answers in code.
  const settings = await loadSettings(supabase, user.id);
  const jevKey = settings.keys.typesafe;
  let result: Graded;
  if (card.kind === "open") {
    try {
      result = await gradeAnswer({ jevKey: settings.keys.typesafe, ai: userAi(settings) }, card, answer);
    } catch (e) {
      console.error("grading failed", e);
      return NextResponse.json({ error: aiErrorMessage(e, "The app could not grade the answer. Try again.") }, { status: 502 });
    }
  } else if (jevKey) {
    let j;
    try {
      j = await jevJudgeQuick(jevKey, { ...card, kind: card.kind }, { chosen, answer });
    } catch (e) {
      console.error("Jev grading failed", e);
      return NextResponse.json({ error: "Jev did not answer. Check your Jev key in Settings, then try again." }, { status: 502 });
    }
    result = {
      grade: quickGrade(j.correct, j.partial, confidence),
      grader: "jev",
      confidence: j.confidence,
      met: [],
      missed: [],
      feedback: card.explanation ?? "",
      correct: j.correct,
      partial: j.partial,
    };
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
  if (sessionId) await markDone(supabase, sessionId, cardId, result.grade);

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
