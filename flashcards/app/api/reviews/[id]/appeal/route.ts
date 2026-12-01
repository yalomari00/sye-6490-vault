import { NextResponse } from "next/server";
import { z } from "zod";
import { getUser } from "@/lib/supabase/server";
import { reviewAppeal } from "@/lib/grader";
import { loadSettings, userAi } from "@/lib/settings";
import { aiErrorMessage } from "@/lib/errors";
import { nextState, type StoredState } from "@/lib/schedule";
import type { CardRow, GradeName, RubricPoint } from "@/lib/types";

export const maxDuration = 120;

const Body = z.object({ reason: z.string().trim().min(5).max(2000) });

type ReviewRow = {
  id: string;
  card_id: string;
  answer_text: string;
  grade: GradeName;
  met_points: RubricPoint[];
  prev_state: StoredState | null;
  appealed: boolean;
  created_at: string;
};

export async function POST(request: Request, ctx: RouteContext<"/api/reviews/[id]/appeal">) {
  const { id } = await ctx.params;
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Write why the grade is wrong." }, { status: 400 });

  const { data: review } = await supabase.from("reviews").select("*").eq("id", id).single<ReviewRow>();
  if (!review) return NextResponse.json({ error: "The app cannot find the answer." }, { status: 404 });
  if (review.appealed) return NextResponse.json({ error: "You already appealed this grade." }, { status: 409 });

  // The schedule is rebuilt from the state before this review, so only the latest review of a card can change.
  const { data: latest } = await supabase
    .from("reviews")
    .select("id")
    .eq("card_id", review.card_id)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();
  if (latest?.id !== review.id) {
    return NextResponse.json({ error: "You answered this card again after this grade. You cannot appeal it now." }, { status: 409 });
  }

  const { data: card } = await supabase.from("cards").select("*").eq("id", review.card_id).single<CardRow>();
  if (!card) return NextResponse.json({ error: "The app cannot find the card." }, { status: 404 });

  const settings = await loadSettings(supabase, user.id);
  const graders = { jevKey: settings.keys.typesafe, ai: userAi(settings) };
  let result;
  try {
    result = await reviewAppeal(graders, card, review.answer_text, parsed.data.reason);
  } catch (e) {
    console.error("appeal grading failed", e);
    const message = aiErrorMessage(e, "The app could not grade the answer. Try again.");
    return NextResponse.json({ error: message }, { status: 502 });
  }

  const changed = result.grade !== review.grade;
  let nextDue: string | null = null;
  if (changed) {
    const next = nextState(review.prev_state, result.grade, new Date(review.created_at));
    nextDue = next.due;
    await supabase.from("card_state").upsert({ card_id: card.id, due: next.due, fsrs: next });
  }
  await supabase
    .from("reviews")
    .update({ appealed: true, grade: result.grade, met_points: result.met, missed_points: result.missed })
    .eq("id", review.id);
  await supabase.from("appeals").insert({
    review_id: review.id,
    reason: parsed.data.reason,
    decision: changed ? "changed" : "kept",
    old_grade: review.grade,
    new_grade: result.grade,
    explanation: result.feedback,
  });

  return NextResponse.json({
    decision: changed ? "changed" : "kept",
    oldGrade: review.grade,
    newGrade: result.grade,
    explanation: result.feedback,
    met: result.met,
    missed: result.missed,
    nextDue,
  });
}
