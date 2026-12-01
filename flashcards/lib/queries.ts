import type { SupabaseClient } from "@supabase/supabase-js";
import type { CardRow } from "./types";

type StudyCardRow = Pick<CardRow, "id" | "kind" | "question" | "options" | "topic" | "source_page" | "position">;
type Limits = { new_per_day: number; reviews_per_day: number };

export type DeckPlan = {
  reviewsDue: number; // seen before and due now
  newWaiting: number; // never seen
  reviewsLeft: number; // today's review limit minus reviews done today
  newLeft: number; // today's new-card limit minus new cards started today
  today: number; // cards to study now, within the limits
};

async function dueTimes(supabase: SupabaseClient, cardIds: string[]) {
  if (!cardIds.length) return new Map<string, number>();
  const { data } = await supabase.from("card_state").select("card_id, due").in("card_id", cardIds);
  return new Map((data ?? []).map((s) => [s.card_id as string, new Date(s.due as string).getTime()]));
}

// Answers given since the start of the user's day. An answer with no earlier state started a new card.
async function answersToday(supabase: SupabaseClient, dayStart: Date) {
  const { data } = await supabase.from("reviews").select("card_id, prev_state").gte("created_at", dayStart.toISOString());
  return (data ?? []).map((r) => ({ cardId: r.card_id as string, isNew: r.prev_state == null }));
}

function plan<C extends { id: string; position: number }>(
  cards: C[],
  dueAt: Map<string, number>,
  today: { cardId: string; isNew: boolean }[],
  limits: Limits,
  now: number,
) {
  const ids = new Set(cards.map((c) => c.id));
  const mine = today.filter((r) => ids.has(r.cardId));
  const reviewsLeft = Math.max(0, limits.reviews_per_day - mine.filter((r) => !r.isNew).length);
  const newLeft = Math.max(0, limits.new_per_day - mine.filter((r) => r.isNew).length);
  const seenDue = cards
    .filter((c) => dueAt.has(c.id) && dueAt.get(c.id)! <= now)
    .sort((a, b) => dueAt.get(a.id)! - dueAt.get(b.id)!);
  const fresh = cards.filter((c) => !dueAt.has(c.id)).sort((a, b) => a.position - b.position);
  const queue = [...seenDue.slice(0, reviewsLeft), ...fresh.slice(0, newLeft)];
  const summary: DeckPlan = { reviewsDue: seenDue.length, newWaiting: fresh.length, reviewsLeft, newLeft, today: queue.length };
  return { queue, summary };
}

// Seen cards that are due come first (most overdue first), then new cards in chapter order, within today's limits.
export async function studyPlan(supabase: SupabaseClient, deckId: string, limits: Limits, dayStart: Date) {
  const { data: cards } = await supabase
    .from("cards")
    .select("id, kind, question, options, topic, source_page, position")
    .eq("deck_id", deckId)
    .eq("status", "approved")
    .order("position")
    .returns<StudyCardRow[]>();
  const [dueAt, today] = await Promise.all([dueTimes(supabase, (cards ?? []).map((c) => c.id)), answersToday(supabase, dayStart)]);
  return plan(cards ?? [], dueAt, today, limits, Date.now());
}

export type DeckCounts = { drafts: number; approved: number } & DeckPlan;

export async function deckCounts(supabase: SupabaseClient, limits: Limits, dayStart: Date): Promise<Map<string, DeckCounts>> {
  const { data } = await supabase.from("cards").select("id, deck_id, status, position").neq("status", "deleted");
  const cards = (data ?? []) as { id: string; deck_id: string; status: string; position: number }[];
  const [dueAt, today] = await Promise.all([dueTimes(supabase, cards.map((c) => c.id)), answersToday(supabase, dayStart)]);
  const now = Date.now();
  const byDeck = new Map<string, typeof cards>();
  for (const c of cards) byDeck.set(c.deck_id, [...(byDeck.get(c.deck_id) ?? []), c]);
  const counts = new Map<string, DeckCounts>();
  for (const [deckId, list] of byDeck) {
    const approved = list.filter((c) => c.status === "approved");
    counts.set(deckId, {
      drafts: list.filter((c) => c.status === "draft").length,
      approved: approved.length,
      ...plan(approved, dueAt, today, limits, now).summary,
    });
  }
  return counts;
}
