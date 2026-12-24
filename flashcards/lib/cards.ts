import { z } from "zod";
import type { AiClient } from "./ai";
import type { CardDetail } from "./settings";
import { longSentences, MAX_STE_WORDS, STE_RULES } from "./ste";
import { KINDS, KIND_LABEL, type CardKind, type QuestionMix, type RubricPoint } from "./types";

// One flat shape for every format, because strict JSON output (OpenAI) needs every field.
// Fields that a format does not use are empty. No length or range limits here: validateCards() checks them.
const GeneratedCard = z.object({
  kind: z.enum(KINDS),
  question: z.string(),
  rubric: z.array(z.object({ text: z.string(), weight: z.number() })),
  model_answer: z.string(),
  options: z.array(z.string()),
  correct: z.array(z.number()),
  accepted_answers: z.array(z.string()),
  explanation: z.string(),
  topic: z.string(),
  source_page: z.number(),
  source_quote: z.string(),
});
const GeneratedDeck = z.object({ cards: z.array(GeneratedCard) });

export type NewCard = {
  kind: CardKind;
  question: string;
  rubric: RubricPoint[];
  model_answer: string;
  options: string[];
  correct: number[];
  accepted_answers: string[];
  explanation: string;
  topic: string;
  source_page: number;
  source_quote: string;
};

// count is the most cards the AI can make, not a target.
export type CardOptions = { count: number; detail: CardDetail; mix: QuestionMix };

const DETAIL: Record<CardDetail, { focus: string; rubric: string; answer: string }> = {
  basic: {
    focus: "Cover only the most important concepts. Keep each card simple.",
    rubric: "2-3 points",
    answer: "1-2 sentences",
  },
  standard: {
    focus: "Cover the main concepts and the decisions that they support.",
    rubric: "2-5 points",
    answer: "1-4 sentences",
  },
  detailed: {
    focus: "Cover the main concepts and also the conditions, exceptions, steps, comparisons and trade-offs that change a decision.",
    rubric: "3-5 points",
    answer: "2-4 sentences",
  },
};

// How many cards of each format, from the user's percentages (largest remainder, so they add up to `count`).
export function mixCounts(count: number, mix: QuestionMix): Record<CardKind, number> {
  const total = KINDS.reduce((s, k) => s + Math.max(0, mix[k] ?? 0), 0) || 1;
  const raw = KINDS.map((k) => ({ k, exact: (count * Math.max(0, mix[k] ?? 0)) / total }));
  const out = Object.fromEntries(raw.map((r) => [r.k, Math.floor(r.exact)])) as Record<CardKind, number>;
  let left = count - KINDS.reduce((s, k) => s + out[k], 0);
  for (const r of [...raw].sort((a, b) => (b.exact % 1) - (a.exact % 1))) {
    if (left <= 0) break;
    if (r.exact > 0) {
      out[r.k]++;
      left--;
    }
  }
  return out;
}

function systemPrompt({ count, detail, mix }: CardOptions) {
  const d = DETAIL[detail];
  const counts = mixCounts(count, mix);
  const plan = KINDS.filter((k) => counts[k] > 0)
    .map((k) => `${counts[k]} ${KIND_LABEL[k].toLowerCase()} (kind "${k}")`)
    .join(", ");
  return `You write study flashcards from one source: a textbook chapter, notes or a transcript. The cards test transferable concepts, mental models and decisions. They never test trivia about the source.

What to test:
- Each card tests one reusable idea that stays valid outside the source. No two cards test the same idea.
- Prefer scenario, "what do you do", "why" and trade-off questions over questions that only ask for a fact. This applies to every format: a true/false statement or a multiple-choice question also tests a rule, a reason or a decision.
- Ask for the definition of a term only when the learner needs the term to use the concept.
- Do not ask what the source said, claimed or advised. Change advice into a direct action question or a scenario question.
- Analogies, stories and examples are teaching aids, not facts to memorize. Ask about the rule or principle behind them, not about their details.
- Code shows a concept. Do not ask about syntax, names, or if the code uses a function, a loop or a specific structure. Ask about the concept, the trade-off or the behavior that the code shows.
- ${d.focus}

How many cards:
- Make at most ${count} cards. This number is a limit, not a target.
- Make fewer cards when the source has few different concepts. Stop when no new concept is left.
- Never split one line, one example or one small detail into more cards to get nearer to the limit.
- Return an empty list of cards when the source has no concept that you can test.
- For ${count} cards, the formats are: ${plan}. When you make fewer cards, keep about the same shares and use only these formats.
- Follow the order of the source, and spread each format over the whole source.

Never refer to the source in a card:
- Do not write "transcript", "video", "lecture", "speaker", "presenter", "author", "chapter", "text" or "page" to refer to the source. A learner who never saw the source must understand each question.

Examples of bad questions:
- "True or false: The speaker said to ask if the design level is unclear."
- "In the coffee-shop example, what did the manager do?"
- "Did the example use a function?"
Examples of good questions:
- "The scope of a system design interview is not clear. What steps do you take?"
- "Which principle explains this trade-off, and when does it fail?"
- "Why does this design pattern prevent this failure?"

Rules for every card:
- Use only facts in the source. Don't invent facts, numbers or names. You can write a short, general scenario to test a concept from the source, but the correct answer must come from the source.
- The answer (model_answer or explanation) is concise and gives the core reason, not only the fact.
- Ignore page headers, footers and watermarks. Never copy names, email addresses or ID numbers printed in the margins or watermarks into a card.
- Ignore built-in quiz widgets and their hints; write your own questions. In a transcript, also ignore timestamps, names of the people who speak, greetings and advertisements.
- topic: a short label (2-5 words) for the subject of the card. Cards about the same subject share the same label. Use at most 10 topics in total.
- source_page: the PDF page number (the first page is 1) where the answer is taught. When the source is text in numbered parts ("[Part 3]"), use the part number.
- source_quote: a short exact quote (at most 30 words) from that page or part that supports the answer.
- Fields that a format does not use must be empty: "" for text, [] for lists.

Formats:
- "open" (written answer): an open question that the learner answers in their own words in ${d.answer}. No yes/no questions. rubric: ${d.rubric} that a full answer must contain; each point is one checkable idea, written as a short statement; weight 1, 2 or 3 (3 = essential). model_answer: a full answer in ${d.answer} that meets every rubric point and gives the core reason. An AI grader checks the answer against the rubric, so the rubric must be precise. explanation: "".
- "tf" (true or false): question is one clear statement, not a question. options: ["True", "False"]. correct: [0] if the statement is true, [1] if it is false. Make about half of the statements false. A false statement changes one important fact, so that it is clearly false from the source; no tricks with small words.
- "mcq" (multiple choice): a question with exactly 4 options and exactly 1 correct option. correct: the index of the correct option (0-3). The wrong options must be plausible and come from real confusions about the concept. Never use "all of the above" or "none of the above". Options have the same style and about the same length.
- "multi" (select all that apply): a question that ends with "Select all that apply." 4 or 5 options, and 2 or 3 of them correct. correct: the indexes of all correct options.
- "cloze" (fill in the blank): one sentence that states a concept or a rule from the source, with one key term replaced by "_____" (5 underscores). The missing term is 1-3 words. accepted_answers: the term, and its common variants (abbreviation, full name, singular and plural). options and correct: [].
- For "tf", "mcq", "multi" and "cloze": rubric: [], model_answer: the correct answer in a few words, explanation: 1-2 sentences that say why the answer is correct (and, for tf, mcq and multi, why the most tempting wrong choice is wrong).

${STE_RULES}
These rules apply to question, rubric, model_answer, options, explanation and topic. They do not apply to source_quote: copy it exactly from the source, also when it has words such as "speaker".`;
}

function normalize(raw: z.infer<typeof GeneratedCard>[]): NewCard[] {
  return raw.map((c) => {
    const objective = c.kind !== "open";
    const options = c.kind === "tf" ? ["True", "False"] : objective && c.kind !== "cloze" ? c.options.map((o) => o.trim()) : [];
    const correct = c.kind === "cloze" || c.kind === "open" ? [] : [...new Set(c.correct.map((n) => Math.round(n)))].sort((a, b) => a - b);
    const model_answer =
      c.model_answer.trim() || (objective && c.kind !== "cloze" ? correct.map((i) => options[i]).filter(Boolean).join("; ") : c.accepted_answers[0] ?? "");
    return {
      kind: c.kind,
      question: c.question.trim(),
      rubric: objective
        ? []
        : c.rubric
            .map((p) => ({ text: p.text.trim(), weight: Math.min(3, Math.max(1, Math.round(p.weight))) }))
            .filter((p) => p.text)
            .map((p, i) => ({ id: `p${i + 1}`, ...p })),
      model_answer,
      options,
      correct,
      accepted_answers: c.kind === "cloze" ? [...new Set(c.accepted_answers.map((a) => a.trim()).filter(Boolean))] : [],
      explanation: objective ? c.explanation.trim() : "",
      topic: c.topic.trim(),
      source_page: Math.round(c.source_page),
      source_quote: c.source_quote.trim(),
    };
  });
}

type CardShape = Pick<NewCard, "kind" | "question" | "rubric" | "model_answer" | "options" | "correct" | "accepted_answers" | "explanation">;

// The rules of each format. Also used when a learner edits a card.
export function cardShapeErrors(c: CardShape): string[] {
  const e: string[] = [];
  if (!c.question.trim()) e.push("question is empty");
  if (!c.model_answer.trim()) e.push("model_answer is empty");
  const optionsOk = c.options.every((o) => o.trim()) && new Set(c.options.map((o) => o.toLowerCase())).size === c.options.length;
  const indexesOk = c.correct.every((i) => Number.isInteger(i) && i >= 0 && i < c.options.length);
  switch (c.kind) {
    case "open":
      if (c.rubric.length < 1 || c.rubric.length > 8) e.push("a written-answer card needs 1-8 rubric points");
      break;
    case "tf":
      if (c.options.length !== 2 || c.options[0] !== "True" || c.options[1] !== "False") e.push('a true/false card needs the options "True" and "False"');
      if (c.correct.length !== 1 || !indexesOk) e.push('a true/false card needs correct [0] (true) or [1] (false)');
      break;
    case "mcq":
      if (c.options.length !== 4 || !optionsOk) e.push("a multiple-choice card needs 4 different options");
      if (c.correct.length !== 1 || !indexesOk) e.push("a multiple-choice card needs exactly 1 correct option");
      break;
    case "multi":
      if (c.options.length < 4 || c.options.length > 5 || !optionsOk) e.push("a select-all card needs 4-5 different options");
      if (c.correct.length < 2 || c.correct.length >= c.options.length || !indexesOk) e.push("a select-all card needs 2 or more correct options, but not all of them");
      break;
    case "cloze":
      if (!c.question.includes("_____")) e.push('a fill-in-the-blank card needs "_____" in the sentence');
      if (!c.accepted_answers.length) e.push("a fill-in-the-blank card needs accepted_answers");
      break;
  }
  if (c.kind !== "open" && !c.explanation.trim()) e.push("explanation is empty");
  return e;
}

export function validateCards(cards: NewCard[], pageCount: number, count: number): string[] {
  const errors: string[] = [];
  if (cards.length > count) errors.push(`there are ${cards.length} cards; the limit is ${count}. Keep the cards that test the most important concepts`);
  const seen = new Set<string>();
  cards.forEach((c, i) => {
    const at = `card ${i + 1} (${c.kind})`;
    for (const err of cardShapeErrors(c)) errors.push(`${at}: ${err}`);
    if (c.kind === "open" && (c.rubric.length < 2 || c.rubric.length > 6)) errors.push(`${at}: rubric needs 2-5 points`);
    const key = c.question.toLowerCase();
    if (seen.has(key)) errors.push(`${at}: same question as an earlier card`);
    seen.add(key);
    if (!c.topic || c.topic.length > 60) errors.push(`${at}: topic must be a short label`);
    if (c.source_page < 1 || c.source_page > pageCount) errors.push(`${at}: source_page must be between 1 and ${pageCount}`);
    if (!c.source_quote || c.source_quote.length > 300) errors.push(`${at}: source_quote must be a short quote`);
  });
  const topics = new Set(cards.map((c) => c.topic));
  if (topics.size > 12) errors.push(`there are ${topics.size} topics; use at most 10 shared labels`);
  return errors;
}

// A question or answer that talks about the source ("the speaker said", "according to the text") and not about the concept.
// Some of these words can also be the subject of a card, so a match only sends the text to the edit pass; it never fails a deck.
const SOURCE_MENTION =
  /\b(?:transcripts?|presenters?|lecturers?)\b|\b(?:the|this) (?:speaker|author|lecture|video|chapter|textbook|passage)s?\b|\b(?:according to|in|from) (?:the|this) (?:text|page|source)\b/i;
export const mentionsSource = (text: string) => SOURCE_MENTION.test(text);

const textProblems = (text: string) => longSentences(text).length + (mentionsSource(text) ? 1 : 0);

type TextRef = { id: string; text: string; set: (t: string) => void };

// Every learner-facing text in the cards that breaks the STE length limit or talks about the source.
function textsToEdit(cards: NewCard[]): TextRef[] {
  const refs: TextRef[] = [];
  cards.forEach((c, i) => {
    const add = (id: string, text: string, set: (t: string) => void) => {
      if (textProblems(text)) refs.push({ id, text, set });
    };
    add(`c${i}.question`, c.question, (t) => (c.question = t));
    add(`c${i}.model_answer`, c.model_answer, (t) => (c.model_answer = t));
    add(`c${i}.explanation`, c.explanation, (t) => (c.explanation = t));
    c.rubric.forEach((p) => add(`c${i}.${p.id}`, p.text, (t) => (p.text = t)));
  });
  return refs;
}

// A small text-only pass (no PDF) that splits over-long sentences and removes references to the source.
// The cards are kept even if some texts stay as they are.
async function editTexts(ai: AiClient, cards: NewCard[]) {
  const refs = textsToEdit(cards);
  if (!refs.length) return;
  try {
    const { items } = await ai.askJson({
      system: `You edit flashcard text to follow ASD-STE100. Rewrite each item so that:
- No sentence has more than ${MAX_STE_WORDS} words. Split long sentences into shorter ones.
- The item does not refer to its source ("the speaker said", "according to the text", "in this chapter"). State the idea directly. Keep such a word only when it is the subject itself, for example "the video" in a card about video compression.
Keep every fact, every technical name, every "_____" blank and the meaning. Return every item with the same id.\n\n${STE_RULES}`,
      text: JSON.stringify({ items: refs.map(({ id, text }) => ({ id, text })) }),
      schema: z.object({ items: z.array(z.object({ id: z.string(), text: z.string() })) }),
      effort: "low",
      maxTokens: 16000,
    });
    const byId = new Map(items.map((x) => [x.id, x.text.trim()]));
    for (const ref of refs) {
      const t = byId.get(ref.id);
      const keepsBlank = !ref.text.includes("_____") || t?.includes("_____");
      if (t && keepsBlank && textProblems(t) < textProblems(ref.text)) ref.set(t);
    }
  } catch (e) {
    console.error("editing the card texts failed; keeping the cards as written", e);
  }
}

// The chapter is a PDF (sent as a file) or text split into numbered parts (sent in the message).
export type ChapterSource = { pdf: ArrayBuffer } | { parts: string[] };

const partsText = (parts: string[]) => parts.map((p, i) => `[Part ${i + 1}]\n${p}`).join("\n\n");

// Returns an empty list when the source has no concept to test.
export async function generateCards(
  ai: AiClient,
  source: ChapterSource,
  title: string,
  pageCount: number,
  options: CardOptions,
): Promise<NewCard[]> {
  const SYSTEM = systemPrompt(options);
  const pdf = "pdf" in source ? await ai.uploadPdf(source.pdf, title) : undefined;
  // For text, the chapter goes with each request, because there is no uploaded file to point to.
  const chapter =
    "parts" in source
      ? `\n\nThe chapter is plain text in ${pageCount} numbered parts. Use the part number as source_page.\n\nCHAPTER:\n<<<\n${partsText(source.parts)}\n>>>`
      : "";
  const first = await ai.askJson({
    system: SYSTEM,
    pdf,
    text: `Write the flashcards for this chapter ("${title}", ${pageCount} ${pdf ? "pages" : "parts"}).${chapter}`,
    schema: GeneratedDeck,
    effort: "high",
    maxTokens: 64000,
  });
  let cards = normalize(first.cards);
  if (!cards.length) return []; // no concept to test
  let errors = validateCards(cards, pageCount, options.count);
  if (!errors.length) {
    await editTexts(ai, cards);
    return cards;
  }

  const fixed = await ai.askJson({
    system: SYSTEM,
    pdf,
    text: `These flashcards break some rules:\n- ${errors.join("\n- ")}\n\nReturn the corrected set, changing as little as possible. Remove a card that you cannot correct.\n\n${JSON.stringify({ cards })}${chapter}`,
    schema: GeneratedDeck,
    effort: "medium",
    maxTokens: 64000,
  });
  cards = normalize(fixed.cards).slice(0, options.count);
  errors = cards.length ? validateCards(cards, pageCount, options.count) : ["no cards are left"];
  if (errors.length) throw new Error(`The cards did not pass the check two times: ${errors.slice(0, 3).join("; ")}`);
  await editTexts(ai, cards);
  return cards;
}
