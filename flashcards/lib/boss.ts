import type { SupabaseClient } from "@supabase/supabase-js";
import type { CardRow, GradeName } from "./types";

export const BOSS_SIZE = 10;
export const BOSS_LIVES = 3;

type BossCard = Pick<CardRow, "id" | "kind" | "question" | "options" | "topic" | "source_page" | "position">;
type Weakness = { card: BossCard; answers: number; again: number; missRate: number; stability: number };

// The boss uses the learner's weakest cards: most "Again" grades, then the most misses, then the lowest FSRS stability.
// Cards with no answers yet fill the boss when the learner answered fewer cards than BOSS_SIZE.
// With quickOnly (no Jev or AI key to grade written answers), the boss uses only the quick formats.
export async function bossCards(
  supabase: SupabaseClient,
  deckId: string,
  quickOnly = false,
): Promise<{ cards: BossCard[]; answered: number }> {
  let query = supabase
    .from("cards")
    .select("id, kind, question, options, topic, source_page, position")
    .eq("deck_id", deckId)
    .eq("status", "approved");
  if (quickOnly) query = query.neq("kind", "open");
  const { data: cards } = await query.order("position").returns<BossCard[]>();
  const list = cards ?? [];
  if (!list.length) return { cards: [], answered: 0 };
  const ids = list.map((c) => c.id);

  const [{ data: reviews }, { data: states }] = await Promise.all([
    supabase.from("reviews").select("card_id, grade").in("card_id", ids).returns<{ card_id: string; grade: GradeName }[]>(),
    supabase.from("card_state").select("card_id, fsrs").in("card_id", ids).returns<{ card_id: string; fsrs: { stability?: number } }[]>(),
  ]);
  const stability = new Map((states ?? []).map((s) => [s.card_id, s.fsrs?.stability ?? Infinity]));
  const byCard = new Map<string, GradeName[]>();
  for (const r of reviews ?? []) byCard.set(r.card_id, [...(byCard.get(r.card_id) ?? []), r.grade]);

  const scored: Weakness[] = list.map((card) => {
    const grades = byCard.get(card.id) ?? [];
    const misses = grades.filter((g) => g === "again" || g === "hard").length;
    return {
      card,
      answers: grades.length,
      again: grades.filter((g) => g === "again").length,
      missRate: grades.length ? misses / grades.length : 0,
      stability: stability.get(card.id) ?? Infinity,
    };
  });
  scored.sort(
    (a, b) =>
      Number(b.answers > 0) - Number(a.answers > 0) ||
      b.again - a.again ||
      b.missRate - a.missRate ||
      a.stability - b.stability ||
      a.card.position - b.card.position,
  );
  return { cards: scored.slice(0, BOSS_SIZE).map((w) => w.card), answered: scored.filter((w) => w.answers > 0).length };
}
