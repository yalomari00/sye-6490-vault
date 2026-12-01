import type { RubricPoint } from "./types";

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

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      state: {
        flashcard_question: card.question,
        model_answer: card.model_answer,
        learner_answer: answer,
        ...(appealReason ? { learner_appeal_reason: appealReason } : {}),
      },
      questions,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Jev returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = (await res.json()) as SystemOneResponse;

  const prob = (key: string) => {
    const a = data.answers?.[key];
    if (a?.type !== "noul" || typeof a.noul !== "number") throw new Error(`Jev gave no answer for "${key}"`);
    return a.noul;
  };
  const points = card.rubric.map((p) => ({ id: p.id, p: prob(p.id) }));
  const wrong = prob("misconception");
  const all = [...points.map((x) => x.p), wrong];
  return {
    metIds: points.filter((x) => x.p >= 0.5).map((x) => x.id),
    misconception: wrong >= 0.5,
    // How decisive Jev was: 1 when every probability is 0 or 1, 0.5 when every one is a coin flip.
    confidence: all.reduce((s, p) => s + Math.max(p, 1 - p), 0) / all.length,
    model: data.model,
  };
}
