import type { SupabaseClient } from "@supabase/supabase-js";
import type { CardRow, GradeName } from "./types";

// A topic is weak when fewer than 70% of its answers got Good or Easy.
export const WEAK_RATE = 0.7;
const PRACTICE_SIZE = 20;

type ReviewRow = { card_id: string; grade: GradeName; confidence_before: number | null };
type TopicCard = Pick<CardRow, "id" | "kind" | "question" | "options" | "topic" | "source_page" | "position">;

export type TopicStat = {
  topic: string;
  cards: number;
  answered: number;
  right: number;
  rate: number | null; // null until a card in the topic is answered
  sureButWrong: number;
  weak: boolean;
};

export type DeckInsights = {
  topics: TopicStat[];
  sure: number; // answers given with "Sure" or "Very sure"
  sureButWrong: number;
  unsure: number; // answers given with "I do not know" or "Not sure"
  unsureButRight: number;
  practice: TopicCard[]; // cards from weak topics, the most missed first
};

const isRight = (g: GradeName) => g === "good" || g === "easy";

export async function deckInsights(supabase: SupabaseClient, deckId: string): Promise<DeckInsights> {
  const { data: cards } = await supabase
    .from("cards")
    .select("id, kind, question, options, topic, source_page, position")
    .eq("deck_id", deckId)
    .eq("status", "approved")
    .order("position")
    .returns<TopicCard[]>();
  const list = cards ?? [];
  const { data: reviews } = list.length
    ? await supabase
        .from("reviews")
        .select("card_id, grade, confidence_before")
        .in("card_id", list.map((c) => c.id))
        .returns<ReviewRow[]>()
    : { data: [] as ReviewRow[] };

  const byCard = new Map<string, ReviewRow[]>();
  for (const r of reviews ?? []) byCard.set(r.card_id, [...(byCard.get(r.card_id) ?? []), r]);

  const topics = new Map<string, TopicStat>();
  for (const c of list) {
    const t = topics.get(c.topic) ?? { topic: c.topic, cards: 0, answered: 0, right: 0, rate: null, sureButWrong: 0, weak: false };
    t.cards++;
    for (const r of byCard.get(c.id) ?? []) {
      t.answered++;
      if (isRight(r.grade)) t.right++;
      else if ((r.confidence_before ?? 0) >= 3) t.sureButWrong++;
    }
    topics.set(c.topic, t);
  }
  for (const t of topics.values()) {
    t.rate = t.answered ? t.right / t.answered : null;
    t.weak = t.rate !== null && t.rate < WEAK_RATE;
  }
  // Weakest first; topics with no answers yet go last.
  const sorted = [...topics.values()].sort((a, b) => (a.rate ?? 2) - (b.rate ?? 2) || a.topic.localeCompare(b.topic));

  const all = reviews ?? [];
  const sure = all.filter((r) => (r.confidence_before ?? 0) >= 3);
  const unsure = all.filter((r) => r.confidence_before != null && r.confidence_before <= 2);

  const weakTopics = new Set(sorted.filter((t) => t.weak).map((t) => t.topic));
  const missRate = (id: string) => {
    const rs = byCard.get(id) ?? [];
    return rs.length ? rs.filter((r) => !isRight(r.grade)).length / rs.length : 0;
  };
  const practice = list
    .filter((c) => weakTopics.has(c.topic))
    .sort((a, b) => missRate(b.id) - missRate(a.id) || a.position - b.position)
    .slice(0, PRACTICE_SIZE);

  return {
    topics: sorted,
    sure: sure.length,
    sureButWrong: sure.filter((r) => !isRight(r.grade)).length,
    unsure: unsure.length,
    unsureButRight: unsure.filter((r) => isRight(r.grade)).length,
    practice,
  };
}
