import type { SupabaseClient } from "@supabase/supabase-js";
import type { CardRow, GradeName } from "./types";

export type SessionMode = "due" | "weak";
export type Draft = { answer?: string; chosen?: number[]; confidence?: number; voice?: boolean };

export type SessionRow = {
  id: string;
  deck_id: string;
  mode: SessionMode;
  card_ids: string[];
  done: Record<string, GradeName>;
  drafts: Record<string, Draft>;
  position: number;
  status: "active" | "finished";
  created_at: string;
};

export type SessionCard = Pick<CardRow, "id" | "kind" | "question" | "options" | "topic" | "source_page" | "position">;

// Read only, so that rendering or prefetching a page never changes data. The browser starts a new session itself.
// A session is resumed when it started today (the learner's day) and still has cards to do.
export async function loadActiveSession(
  supabase: SupabaseClient,
  deckId: string,
  mode: SessionMode,
  dayStart: Date,
): Promise<{ session: SessionRow; cards: SessionCard[] } | null> {
  const { data: session } = await supabase
    .from("study_sessions")
    .select("*")
    .eq("deck_id", deckId)
    .eq("mode", mode)
    .eq("status", "active")
    .gte("created_at", dayStart.toISOString())
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle<SessionRow>();
  if (!session) return null;

  const { data: rows } = await supabase
    .from("cards")
    .select("id, kind, question, options, topic, source_page, position")
    .in("id", session.card_ids)
    .eq("status", "approved")
    .returns<SessionCard[]>();
  const byId = new Map((rows ?? []).map((c) => [c.id, c]));
  const cards = session.card_ids.map((id) => byId.get(id)).filter((c): c is SessionCard => Boolean(c));
  if (!cards.some((c) => !session.done[c.id])) return null;
  return { session, cards };
}
