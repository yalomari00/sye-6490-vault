import type { CardKind, RubricPoint } from "./types";

// TypeSafe's Jev answers typed questions about a "state" with probabilities.
// API reference: https://docs.typesafe.ai/api (POST /v1/systemone).
const ENDPOINT = "https://api.typesafe.ai/v1/systemone";
const MODEL = "jev-latest";
const TIMEOUT_MS = 15000;

type NoulQuestion = { type: "noul"; instructions: string };
type SystemOneResponse = { model: string; answers: Record<string, { type: string; noul?: number }> };

export type JevJudgment = { metIds: string[]; misconception: boolean; confidence: number; model: string };

export async function checkJevKey(apiKey: string): Promise<void> {
  const res = await fetch("https://api.typesafe.ai/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Jev returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

type Probs = { prob: (key: string) => number; model: string };

// One call to Jev: a state and a set of yes/no questions. Returns the probability of "yes" for each question.
async function askJev(apiKey: string, state: Record<string, unknown>, questions: Record<string, NoulQuestion>): Promise<Probs> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, state, questions }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Jev returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = (await res.json()) as SystemOneResponse;
  const prob = (key: string) => {
    const a = data.answers?.[key];
    if (a?.type !== "noul" || typeof a.noul !== "number") throw new Error(`Jev gave no answer for "${key}"`);
    return a.noul;
  };
  return { prob, model: data.model };
}

// How decisive Jev was: 1 when every probability is 0 or 1, 0.5 when every one is a coin flip.
const decisiveness = (ps: number[]) => ps.reduce((s, p) => s + Math.max(p, 1 - p), 0) / ps.length;

export async function jevJudge(
  apiKey: string,
  card: { question: string; rubric: RubricPoint[]; model_answer: string },
  answer: string,
  appealReason?: string,
): Promise<JevJudgment> {
  // On appeal the learner's reason is part of the state, but a point still counts only if the answer states it.
  const appealNote = appealReason
    ? " The learner's appeal reason may point to where the answer says it, but count only what the learner's answer itself states."
    : "";
  const questions: Record<string, NoulQuestion> = {};
  for (const p of card.rubric) {
    questions[p.id] = {
      type: "noul",
      instructions: `Does the learner's answer clearly state this idea: "${p.text}"? Different wording is fine. A vague hint or a related but different idea is not.${appealNote}`,
    };
  }
  questions.misconception = {
    type: "noul",
    instructions: "Does the learner's answer state something that is wrong, compared with the model answer?",
  };

  const { prob, model } = await askJev(
    apiKey,
    {
      flashcard_question: card.question,
      model_answer: card.model_answer,
      learner_answer: answer,
      ...(appealReason ? { learner_appeal_reason: appealReason } : {}),
    },
    questions,
  );

  const points = card.rubric.map((p) => ({ id: p.id, p: prob(p.id) }));
  const wrong = prob("misconception");
  return {
    metIds: points.filter((x) => x.p >= 0.5).map((x) => x.id),
    misconception: wrong >= 0.5,
    confidence: decisiveness([...points.map((x) => x.p), wrong]),
    model,
  };
}

export type QuickCard = {
  kind: Exclude<CardKind, "open">;
  question: string;
  options: string[];
  correct: number[];
  accepted_answers: string[];
  explanation: string | null;
};
export type JevQuickJudgment = { correct: boolean; partial: boolean; confidence: number; model: string };

const LETTERS = "ABCDEFGHIJ";
const optionText = (card: QuickCard, k: number) => (card.kind === "tf" ? card.options[k] : `${LETTERS[k]}. ${card.options[k]}`);

// Jev also grades the quick formats. The answer key is part of the state; Jev decides if the learner's answer matches it.
// Select all: one question for each option, so a partly correct answer (only correct picks, some missing) can be found.
export async function jevJudgeQuick(apiKey: string, card: QuickCard, input: { chosen?: number[]; answer?: string }): Promise<JevQuickJudgment> {
  if (card.kind === "cloze") {
    const { prob, model } = await askJev(
      apiKey,
      {
        flashcard_question: card.question,
        accepted_answers: card.accepted_answers,
        learner_answer: input.answer ?? "",
      },
      {
        correct: {
          type: "noul",
          instructions:
            "The flashcard has a blank (_____). Does the learner's answer fill the blank with a term that means the same as one of the accepted answers? A small spelling mistake or a singular/plural difference is fine. A different term, a vague word or an empty answer is not.",
        },
      },
    );
    const p = prob("correct");
    return { correct: p >= 0.5, partial: false, confidence: decisiveness([p]), model };
  }

  const chosen = [...new Set(input.chosen ?? [])].filter((k) => k >= 0 && k < card.options.length).sort((a, b) => a - b);
  const state = {
    flashcard_question: card.question,
    options: card.options.map((_, k) => optionText(card, k)),
    correct_options: card.correct.map((k) => optionText(card, k)),
    learner_chose: chosen.map((k) => optionText(card, k)),
    ...(card.explanation ? { explanation: card.explanation } : {}),
  };

  if (card.kind !== "multi") {
    const { prob, model } = await askJev(apiKey, state, {
      correct: {
        type: "noul",
        instructions: "Is the option that the learner chose the correct option? Use correct_options as the answer key.",
      },
    });
    const p = prob("correct");
    return { correct: p >= 0.5, partial: false, confidence: decisiveness([p]), model };
  }

  const questions: Record<string, NoulQuestion> = {};
  card.options.forEach((_, k) => {
    questions[`option_${k}`] = {
      type: "noul",
      instructions: `Look at option "${optionText(card, k)}". Did the learner handle this option correctly? That is: the learner chose it and it is in correct_options, or the learner did not choose it and it is not in correct_options.`,
    };
  });
  const { prob, model } = await askJev(apiKey, state, questions);
  const ok = card.options.map((_, k) => prob(`option_${k}`) >= 0.5);
  const correct = ok.every(Boolean);
  const partial = !correct && chosen.length > 0 && chosen.every((k) => ok[k]);
  return { correct, partial, confidence: decisiveness(card.options.map((_, k) => prob(`option_${k}`))), model };
}
