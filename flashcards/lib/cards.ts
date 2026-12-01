import { z } from "zod";
import { askJson, pdfBlock } from "./claude";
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

const SYSTEM = `You write study flashcards from one chapter of a textbook, attached as a PDF.
Each card asks an open question that the learner answers in their own words in 1-4 sentences.
An AI grader later checks the answer against the card's rubric, so the rubric must be precise.

Rules:
- Use only facts in the PDF. Don't invent facts, numbers, names or examples.
- Ignore page headers, footers and watermarks. Never copy names, email addresses or ID numbers printed in the margins or watermarks into a card.
- Ignore built-in quiz widgets and their hints; write your own questions.
- Make 12-25 cards that cover the chapter's main ideas, in the order the chapter teaches them.
- Prefer "why", "how", "compare" and "apply this to the example" questions over bare definitions, but include the key definitions.
- No yes/no questions. One idea per card. No two cards that test the same thing.
- rubric: 2-5 points that a full answer must contain. Each point is one checkable idea, written as a short statement. weight: 1, 2 or 3 (3 = essential).
- model_answer: a full answer in 1-4 sentences that meets every rubric point.
- topic: a short label (2-5 words) for the part of the chapter the card comes from. Cards from the same part share the same label. Use 3-10 topics in total.
- source_page: the PDF page number (the first page is 1) where the answer is taught.
- source_quote: a short exact quote (at most 30 words) from that page that supports the answer.`;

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

export function validateCards(cards: NewCard[], pageCount: number): string[] {
  const errors: string[] = [];
  if (cards.length < 8 || cards.length > 40) errors.push(`there are ${cards.length} cards; make 12-25`);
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

export async function generateCards(fileId: string, title: string, pageCount: number): Promise<NewCard[]> {
  const doc = pdfBlock(fileId, title);
  const first = await askJson({
    system: SYSTEM,
    content: [doc, { type: "text", text: `Write the flashcards for this chapter ("${title}", ${pageCount} pages).` }],
    schema: GeneratedDeck,
    effort: "high",
    maxTokens: 64000,
  });
  let cards = normalize(first.cards);
  let errors = validateCards(cards, pageCount);
  if (!errors.length) return cards;

  const fixed = await askJson({
    system: SYSTEM,
    content: [
      doc,
      {
        type: "text",
        text: `These flashcards break some rules:\n- ${errors.join("\n- ")}\n\nReturn the corrected set, changing as little as possible.\n\n${JSON.stringify({ cards })}`,
      },
    ],
    schema: GeneratedDeck,
    effort: "medium",
    maxTokens: 64000,
  });
  cards = normalize(fixed.cards);
  errors = validateCards(cards, pageCount);
  if (errors.length) throw new Error(`The cards didn't pass the check twice: ${errors.slice(0, 3).join("; ")}`);
  return cards;
}
