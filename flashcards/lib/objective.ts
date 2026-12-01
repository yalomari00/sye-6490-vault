import type { CardRow, GradeName } from "./types";

// Quick formats are graded by Jev when the user has a Jev key (lib/jev.ts, jevJudgeQuick).
// Without a Jev key they are graded here, in code: no AI call, instant and free.
export type ObjectiveResult = { grade: GradeName; correct: boolean; partial: boolean };

const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

function normalizeAnswer(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b(the|a|an)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

// Accepts the listed answers, singular/plural, and one small typo in answers of 5 letters or more.
export function clozeMatches(answer: string, accepted: string[]): boolean {
  const given = normalizeAnswer(answer);
  if (!given) return false;
  return accepted.some((acc) => {
    const want = normalizeAnswer(acc);
    if (!want) return false;
    if (given === want || given === `${want}s` || `${given}s` === want) return true;
    return want.length >= 5 && editDistance(given, want) <= 1;
  });
}

// Right = Good, or Easy when the learner was very sure. Select-all: some right and nothing wrong = Hard.
export function quickGrade(correct: boolean, partial: boolean, confidence: number): GradeName {
  return correct ? (confidence === 4 ? "easy" : "good") : partial ? "hard" : "again";
}

export function gradeObjective(
  card: Pick<CardRow, "kind" | "correct" | "accepted_answers">,
  input: { chosen?: number[]; answer?: string },
  confidence: number,
): ObjectiveResult {
  let correct = false;
  let partial = false;
  if (card.kind === "cloze") {
    correct = clozeMatches(input.answer ?? "", card.accepted_answers);
  } else {
    const chosen = [...new Set(input.chosen ?? [])];
    correct = sameSet(chosen, card.correct);
    if (!correct && card.kind === "multi") {
      const picksRight = chosen.filter((i) => card.correct.includes(i)).length;
      partial = picksRight > 0 && chosen.every((i) => card.correct.includes(i));
    }
  }
  return { grade: quickGrade(correct, partial, confidence), correct, partial };
}
