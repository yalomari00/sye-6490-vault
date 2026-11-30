// Print what a review lesson should focus on, from the saved quiz results.
// Usage (from the vault root):  node study/review-brief.mjs 5
// Output is JSON: the latest attempt for the chapter, each missed question with the
// learner's choice and the right answer, and the chapter's weakest concepts overall.
import { loadProgress, loadLesson, listLessons } from "./lib.mjs";

const n = Number(process.argv[2]);
if (!Number.isInteger(n) || n < 1 || n > 23) { console.error("usage: node study/review-brief.mjs <chapter 1-23>"); process.exit(2); }

const p = await loadProgress();
const attempts = p.attempts.filter((a) => a.chapter === n);
const lessons = (await listLessons()).filter((l) => l.chapter === n);
const nextReview = 1 + lessons.filter((l) => l.kind === "review").length;
if (!attempts.length) {
  console.log(JSON.stringify({ chapter: n, attempts: 0, lessons: lessons.map((l) => l.id), nextReviewId: null, note: "No quiz results yet for this chapter: take the lesson quiz first." }, null, 2));
  process.exit(0);
}
const last = attempts[attempts.length - 1];
const lesson = await loadLesson(last.lessonId);
const qById = new Map((lesson?.quiz.questions || []).map((q) => [q.id, q]));
const missed = last.answers.filter((a) => !a.correct).map((a) => {
  const q = qById.get(a.qid);
  return {
    qid: a.qid, concept: a.concept, conceptLabel: lesson?.concepts[a.concept] || a.concept,
    question: q?.q, chose: a.chosen.map((i) => q?.options[i]), correctAnswer: a.answer.map((i) => q?.options[i]), explanation: q?.explain,
  };
});
const ch = p.chapters[String(n)] || { concepts: {} };
const weakest = Object.entries(ch.concepts)
  .map(([id, c]) => ({ id, label: c.label, seen: c.seen, correct: c.correct, rate: Math.round((100 * c.correct) / c.seen), lastCorrect: c.last }))
  .filter((c) => c.rate < 100 || c.lastCorrect === false)
  .sort((a, b) => a.rate - b.rate);

console.log(JSON.stringify({
  chapter: n,
  lastAttempt: { id: last.id, lessonId: last.lessonId, kind: last.kind, date: last.date, score: `${last.score}/${last.total}`, pct: last.pct },
  bestPct: ch.best, medal: ch.medal, attempts: attempts.length,
  nextReviewId: `ch${String(n).padStart(2, "0")}-review-${nextReview}`,
  missed, weakestConcepts: weakest,
  previousLessons: lessons.map((l) => l.id),
}, null, 2));
