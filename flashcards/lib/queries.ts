import type { SupabaseClient } from "@supabase/supabase-js";
import type { CardRow } from "./types";

type StudyCardRow = Pick<CardRow, "id" | "question" | "topic" | "source_page" | "position">;

async function dueTimes(supabase: SupabaseClient, cardIds: string[]) {
  if (!cardIds.length) return new Map<string, number>();
  const { data } = await supabase.from("card_state").select("card_id, due").in("card_id", cardIds);
  return new Map((data ?? []).map((s) => [s.card_id as string, new Date(s.due as string).getTime()]));
}

// Cards seen before and now due come first (most overdue first), then new cards in chapter order.
export async function dueCards(supabase: SupabaseClient, deckId: string, limit: number): Promise<StudyCardRow[]> {
  const { data: cards } = await supabase
    .from("cards")
    .select("id, question, topic, source_page, position")
    .eq("deck_id", deckId)
    .eq("status", "approved")
    .order("position")
    .returns<StudyCardRow[]>();
  const dueAt = await dueTimes(supabase, (cards ?? []).map((c) => c.id));
  const now = Date.now();
  return (cards ?? [])
    .filter((c) => (dueAt.get(c.id) ?? 0) <= now)
    .sort((a, b) => {
      const da = dueAt.get(a.id);
      const db = dueAt.get(b.id);
      if (da !== undefined && db !== undefined) return da - db;
      if (da !== undefined) return -1;
      if (db !== undefined) return 1;
      return a.position - b.position;
    })
    .slice(0, limit);
}

export type DeckCounts = { drafts: number; approved: number; due: number };

export async function deckCounts(supabase: SupabaseClient): Promise<Map<string, DeckCounts>> {
  const { data: cards } = await supabase.from("cards").select("id, deck_id, status").neq("status", "deleted");
  const dueAt = await dueTimes(supabase, (cards ?? []).map((c) => c.id as string));
  const now = Date.now();
  const counts = new Map<string, DeckCounts>();
  for (const c of cards ?? []) {
    const k = counts.get(c.deck_id) ?? { drafts: 0, approved: 0, due: 0 };
    if (c.status === "draft") k.drafts++;
    if (c.status === "approved") {
      k.approved++;
      if ((dueAt.get(c.id) ?? 0) <= now) k.due++;
    }
    counts.set(c.deck_id, k);
  }
  return counts;
}
