import { z } from "zod";
import type { AiClient } from "./ai";
import type { CardDetail } from "./settings";
import { longSentences, MAX_STE_WORDS, STE_RULES } from "./ste";
import type { RubricPoint } from "./types";

// No length or range limits in the schema: structured output ignores most of them,
// so validateCards() checks them instead.
const GeneratedCard = z.object({
  question: z.string(),
  rubric: z.array(z.object({ text: z.string(), weight: z.number() })),
  model_answer: z.string(),
  topic: z.string(),
  source_page: z.number(),
  source_quote: z.string(),
});
const GeneratedDeck = z.object({ cards: z.array(GeneratedCard) });

export type NewCard = {
  question: string;
  rubric: RubricPoint[];
  model_answer: string;
  topic: string;
  source_page: number;
  source_quote: string;
};

export type CardOptions = { count: number; detail: CardDetail };

const DETAIL: Record<CardDetail, { focus: string; rubric: string; answer: string }> = {
  basic: {
    focus: "Cover only the most important ideas and the key terms of the chapter. Keep each card simple.",
    rubric: "2-3 points",
    answer: "1-2 sentences",
  },
  standard: {
    focus: 'Cover the chapter\'s main ideas. Prefer "why", "how", "compare" and "apply this to the example" questions over bare definitions, but include the key definitions.',
    rubric: "2-5 points",
    answer: "1-4 sentences",
  },
  detailed: {
    focus: "Cover the main ideas and also the important details: numbers, examples, lists, steps, conditions and exceptions that the chapter gives. Include definitions, comparisons and application questions.",
    rubric: "3-5 points",
    answer: "2-4 sentences",
  },
};

export function countRange(count: number): [number, number] {
  return [Math.max(3, Math.round(count * 0.7)), Math.round(count * 1.3) + 2];
}

function systemPrompt({ count, detail }: CardOptions) {
  const d = DETAIL[detail];
  return `You write study flashcards from one chapter of a textbook, attached as a PDF.
Each card asks an open question that the learner answers in their own words in ${d.answer}.
An AI grader later checks the answer against the card's rubric, so the rubric must be precise.

Rules:
- Use only facts in the PDF. Don't invent facts, numbers, names or examples.
- Ignore page headers, footers and watermarks. Never copy names, email addresses or ID numbers printed in the margins or watermarks into a card.
- Ignore built-in quiz widgets and their hints; write your own questions.
- Make ${count} cards (a few more or fewer is fine if the chapter needs it), in the order the chapter teaches them.
- ${d.focus}
- No yes/no questions. One idea per card. No two cards that test the same thing.
- rubric: ${d.rubric} that a full answer must contain. Each point is one checkable idea, written as a short statement. weight: 1, 2 or 3 (3 = essential).
- model_answer: a full answer in ${d.answer} that meets every rubric point.
- topic: a short label (2-5 words) for the part of the chapter the card comes from. Cards from the same part share the same label. Use 3-10 topics in total.
- source_page: the PDF page number (the first page is 1) where the answer is taught.
- source_quote: a short exact quote (at most 30 words) from that page that supports the answer.

${STE_RULES}
These rules apply to question, rubric, model_answer and topic. They do not apply to source_quote: copy it exactly from the page.`;
}

function normalize(raw: z.infer<typeof GeneratedCard>[]): NewCard[] {
  return raw.map((c) => ({
    question: c.question.trim(),
    rubric: c.rubric
      .map((p) => ({ text: p.text.trim(), weight: Math.min(3, Math.max(1, Math.round(p.weight))) }))
      .filter((p) => p.text)
      .map((p, i) => ({ id: `p${i + 1}`, ...p })),
    model_answer: c.model_answer.trim(),
    topic: c.topic.trim(),
    source_page: Math.round(c.source_page),
    source_quote: c.source_quote.trim(),
  }));
}

export function validateCards(cards: NewCard[], pageCount: number, count: number): string[] {
  const errors: string[] = [];
  const [min, max] = countRange(count);
  if (cards.length < min || cards.length > max) errors.push(`there are ${cards.length} cards; make about ${count} (${min}-${max})`);
  const seen = new Set<string>();
  cards.forEach((c, i) => {
    const at = `card ${i + 1}`;
    if (!c.question) errors.push(`${at}: question is empty`);
    const key = c.question.toLowerCase();
    if (seen.has(key)) errors.push(`${at}: same question as an earlier card`);
    seen.add(key);
    if (c.rubric.length < 2 || c.rubric.length > 6) errors.push(`${at}: rubric needs 2-5 points`);
    if (!c.model_answer) errors.push(`${at}: model_answer is empty`);
    if (!c.topic || c.topic.length > 60) errors.push(`${at}: topic must be a short label`);
    if (c.source_page < 1 || c.source_page > pageCount) errors.push(`${at}: source_page must be between 1 and ${pageCount}`);
    if (!c.source_quote || c.source_quote.length > 300) errors.push(`${at}: source_quote must be a short quote`);
  });
  const topics = new Set(cards.map((c) => c.topic));
  if (topics.size > 12) errors.push(`there are ${topics.size} topics; use 3-10 shared labels`);
  return errors;
}

type TextRef = { id: string; text: string; set: (t: string) => void };

// Every learner-facing text in the cards whose sentences break the STE length limit.
function longTexts(cards: NewCard[]): TextRef[] {
  const refs: TextRef[] = [];
  cards.forEach((c, i) => {
    const add = (id: string, text: string, set: (t: string) => void) => {
      if (longSentences(text).length) refs.push({ id, text, set });
    };
    add(`c${i}.question`, c.question, (t) => (c.question = t));
    add(`c${i}.model_answer`, c.model_answer, (t) => (c.model_answer = t));
    c.rubric.forEach((p) => add(`c${i}.${p.id}`, p.text, (t) => (p.text = t)));
  });
  return refs;
}

// A small text-only pass (no PDF) that splits over-long sentences; cards are kept even if some stay long.
async function shortenLongSentences(ai: AiClient, cards: NewCard[]) {
  const refs = longTexts(cards);
  if (!refs.length) return;
  try {
    const { items } = await ai.askJson({
      system: `You edit flashcard text to follow ASD-STE100. Rewrite each item so that no sentence has more than ${MAX_STE_WORDS} words: split long sentences into shorter ones. Keep every fact, every technical name and the meaning. Return every item with the same id.\n\n${STE_RULES}`,
      text: JSON.stringify({ items: refs.map(({ id, text }) => ({ id, text })) }),
      schema: z.object({ items: z.array(z.object({ id: z.string(), text: z.string() })) }),
      effort: "low",
      maxTokens: 16000,
    });
    const byId = new Map(items.map((x) => [x.id, x.text.trim()]));
    for (const ref of refs) {
      const t = byId.get(ref.id);
      if (t && longSentences(t).length < longSentences(ref.text).length) ref.set(t);
    }
  } catch (e) {
    console.error("shortening sentences failed; keeping the cards as written", e);
  }
}

export async function generateCards(
  ai: AiClient,
  pdfBytes: ArrayBuffer,
  title: string,
  pageCount: number,
  options: CardOptions,
): Promise<NewCard[]> {
  const SYSTEM = systemPrompt(options);
  const pdf = await ai.uploadPdf(pdfBytes, title);
  const first = await ai.askJson({
    system: SYSTEM,
    pdf,
    text: `Write the flashcards for this chapter ("${title}", ${pageCount} pages).`,
    schema: GeneratedDeck,
    effort: "high",
    maxTokens: 64000,
  });
  let cards = normalize(first.cards);
  let errors = validateCards(cards, pageCount, options.count);
  if (!errors.length) {
    await shortenLongSentences(ai, cards);
    return cards;
  }

  const fixed = await ai.askJson({
    system: SYSTEM,
    pdf,
    text: `These flashcards break some rules:\n- ${errors.join("\n- ")}\n\nReturn the corrected set, changing as little as possible.\n\n${JSON.stringify({ cards })}`,
    schema: GeneratedDeck,
    effort: "medium",
    maxTokens: 64000,
  });
  cards = normalize(fixed.cards);
  errors = validateCards(cards, pageCount, options.count);
  if (errors.length) throw new Error(`The cards did not pass the check two times: ${errors.slice(0, 3).join("; ")}`);
  await shortenLongSentences(ai, cards);
  return cards;
}
