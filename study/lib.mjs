// Shared logic for the SYE 6490 study buddy: lesson validation, grading, progress.
// No dependencies. Used by server.mjs and validate.mjs.
import { readFile, writeFile, mkdir, readdir, rename } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const STUDY_DIR = dirname(fileURLToPath(import.meta.url));
export const LESSONS_DIR = join(STUDY_DIR, "lessons");
export const PROGRESS_FILE = join(STUDY_DIR, "progress", "progress.json");

export const ID_RE = /^ch(0[1-9]|1[0-9]|2[0-3])-(lesson|review)-[1-9][0-9]*$/;
const CONCEPT_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const XP = { check: 10, correct: 20, comboStep: 5, perfect: 50 };
export const LEVEL_XP = 300;

export function medalFor(pct) {
  if (pct >= 90) return "gold";
  if (pct >= 80) return "silver";
  if (pct >= 60) return "bronze";
  return "none";
}

// ---------- validation ----------
export function validateLesson(l, fileId) {
  const errs = [];
  const need = (cond, msg) => { if (!cond) errs.push(msg); };
  const str = (v) => typeof v === "string" && v.trim().length > 0;

  need(l && typeof l === "object", "lesson must be an object");
  if (errs.length) return errs;
  need(ID_RE.test(l.id || ""), `id "${l.id}" must look like ch05-lesson-1 or ch05-review-2`);
  if (fileId) need(l.id === fileId, `id "${l.id}" must match file name "${fileId}"`);
  need(Number.isInteger(l.chapter) && l.chapter >= 1 && l.chapter <= 23, "chapter must be 1-23");
  if (ID_RE.test(l.id || "")) need(Number(l.id.slice(2, 4)) === l.chapter, "id chapter number must match chapter");
  need(l.kind === "lesson" || l.kind === "review", 'kind must be "lesson" or "review"');
  if (l.id && l.kind) need(l.id.includes(`-${l.kind}-`), "id must contain the kind");
  need(str(l.title), "title required");
  need(/^\d{4}-\d{2}-\d{2}$/.test(l.created || ""), "created must be YYYY-MM-DD");
  need(Array.isArray(l.sources) && l.sources.length > 0 && l.sources.every(str), "sources must list the vault files used");

  const concepts = l.concepts && typeof l.concepts === "object" ? l.concepts : null;
  need(concepts && Object.keys(concepts).length >= 2, "concepts map (id -> label) needs at least 2 entries");
  const cids = new Set(concepts ? Object.keys(concepts) : []);
  for (const c of cids) {
    need(CONCEPT_RE.test(c), `concept id "${c}" must be kebab-case`);
    need(str(concepts[c]), `concept "${c}" needs a label`);
  }

  if (l.kind === "review") {
    need(Array.isArray(l.focus) && l.focus.length > 0, "review needs a non-empty focus list");
    need(str(l.basedOnAttempt), "review needs basedOnAttempt (the attempt id it reviews)");
  }
  for (const f of l.focus || []) need(cids.has(f), `focus concept "${f}" is not in concepts`);

  need(Array.isArray(l.levels) && l.levels.length >= 3 && l.levels.length <= 7, "levels: 3-7 required");
  let checks = 0;
  (l.levels || []).forEach((lv, i) => {
    const at = `levels[${i}]`;
    need(str(lv.title), `${at}.title required`);
    need(cids.has(lv.concept), `${at}.concept "${lv.concept}" not in concepts`);
    need(Array.isArray(lv.cards) && lv.cards.length >= 2, `${at} needs at least 2 cards`);
    let hasPractice = false;
    (lv.cards || []).forEach((c, j) => {
      const ct = `${at}.cards[${j}]`;
      switch (c && c.type) {
        case "text": need(str(c.md), `${ct}.md required`); break;
        case "terms":
          need(Array.isArray(c.items) && c.items.length >= 2 && c.items.every((t) => str(t.term) && str(t.def)), `${ct}.items need term+def (2+)`);
          break;
        case "check":
          checks++; hasPractice = true;
          need(str(c.q), `${ct}.q required`);
          need(Array.isArray(c.options) && c.options.length >= 2 && c.options.length <= 5 && c.options.every(str), `${ct}.options: 2-5 strings`);
          need(Number.isInteger(c.answer) && c.answer >= 0 && c.answer < (c.options || []).length, `${ct}.answer must index options`);
          need(str(c.explain), `${ct}.explain required`);
          break;
        case "order":
          checks++; hasPractice = true;
          need(str(c.prompt), `${ct}.prompt required`);
          need(Array.isArray(c.items) && c.items.length >= 3 && c.items.length <= 7 && c.items.every(str), `${ct}.items: 3-7 strings in the correct order`);
          need(new Set(c.items || []).size === (c.items || []).length, `${ct}.items must be unique`);
          need(str(c.explain), `${ct}.explain required`);
          break;
        default: errs.push(`${ct}.type must be text, terms, check or order`);
      }
    });
    need(hasPractice, `${at} needs at least one check or order card`);
  });

  const qs = l.quiz && Array.isArray(l.quiz.questions) ? l.quiz.questions : null;
  need(qs && qs.length >= 8 && qs.length <= 15, "quiz.questions: 8-15 required");
  const qids = new Set();
  (qs || []).forEach((q, i) => {
    const at = `quiz.questions[${i}]`;
    need(/^q[1-9][0-9]*$/.test(q.id || ""), `${at}.id must be q1, q2, ...`);
    need(!qids.has(q.id), `${at}.id "${q.id}" duplicated`); qids.add(q.id);
    need(cids.has(q.concept), `${at}.concept "${q.concept}" not in concepts`);
    need(q.type === "single" || q.type === "multi", `${at}.type must be single or multi`);
    need(str(q.q), `${at}.q required`);
    need(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 6 && q.options.every(str), `${at}.options: 2-6 strings`);
    need(new Set(q.options || []).size === (q.options || []).length, `${at}.options must be unique`);
    const ans = Array.isArray(q.answer) ? q.answer : null;
    need(ans && ans.length >= 1 && ans.every((a) => Number.isInteger(a) && a >= 0 && a < (q.options || []).length), `${at}.answer must be an array of option indexes`);
    need(ans && new Set(ans).size === ans.length, `${at}.answer has duplicates`);
    if (q.type === "single") need(ans && ans.length === 1, `${at}: single needs exactly one answer`);
    if (q.type === "multi") need(ans && ans.length >= 2, `${at}: multi needs 2+ answers (use single otherwise)`);
    need(str(q.explain), `${at}.explain required`);
  });
  if (qs && l.kind === "review" && Array.isArray(l.focus)) {
    const onFocus = qs.filter((q) => l.focus.includes(q.concept)).length;
    need(onFocus / qs.length >= 0.6, `review quiz: at least 60% of questions must target focus concepts (now ${onFocus}/${qs.length})`);
  }
  // every taught concept should be tested
  const tested = new Set((qs || []).map((q) => q.concept));
  for (const lv of l.levels || []) need(tested.has(lv.concept), `level concept "${lv.concept}" has no quiz question`);
  return errs;
}

// ---------- files ----------
export async function readJson(file, fallback) {
  if (!existsSync(file)) return fallback;
  return JSON.parse(await readFile(file, "utf8"));
}

async function writeJsonAtomic(file, data) {
  await mkdir(dirname(file), { recursive: true });
  const tmp = file + ".tmp";
  await writeFile(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
  await rename(tmp, file);
}

export async function listLessons() {
  if (!existsSync(LESSONS_DIR)) return [];
  const out = [];
  for (const f of (await readdir(LESSONS_DIR)).sort()) {
    if (!f.endsWith(".json")) continue;
    const id = f.slice(0, -5);
    if (!ID_RE.test(id)) continue;
    try {
      const l = await readJson(join(LESSONS_DIR, f));
      out.push({ id: l.id, chapter: l.chapter, kind: l.kind, title: l.title, created: l.created, focus: l.focus || [], basedOnAttempt: l.basedOnAttempt || null, questions: l.quiz?.questions?.length || 0 });
    } catch { /* skip unreadable lesson */ }
  }
  return out;
}

export async function loadLesson(id) {
  if (!ID_RE.test(id)) return null;
  const file = join(LESSONS_DIR, id + ".json");
  return existsSync(file) ? readJson(file) : null;
}

export function emptyProgress() {
  return { version: 1, xp: 0, streak: { current: 0, best: 0, lastDay: null }, chapters: {}, attempts: [] };
}

export async function loadProgress() {
  return readJson(PROGRESS_FILE, emptyProgress());
}

// ---------- grading ----------
function localDay(d) {
  const z = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

function sameSet(a, b) {
  if (a.length !== b.length) return false;
  const s = new Set(a);
  return b.every((x) => s.has(x));
}

// body: { lessonId, answers: [{qid, chosen:[int]}], lessonChecksCorrect: int }
export async function recordAttempt(body) {
  const lesson = await loadLesson(String(body?.lessonId || ""));
  if (!lesson) throw Object.assign(new Error("unknown lesson"), { status: 404 });
  const given = new Map((Array.isArray(body.answers) ? body.answers : []).map((a) => [a.qid, Array.isArray(a.chosen) ? a.chosen.filter(Number.isInteger) : []]));

  let combo = 0, comboXp = 0, score = 0;
  const answers = lesson.quiz.questions.map((q) => {
    const chosen = given.get(q.id) || [];
    const correct = sameSet(chosen, q.answer);
    if (correct) { score++; combo++; if (combo >= 3) comboXp += XP.comboStep * (combo - 2); } else combo = 0;
    return { qid: q.id, concept: q.concept, chosen, answer: q.answer, correct };
  });
  const total = answers.length;
  const pct = Math.round((score / total) * 100);
  const checksTotal = lesson.levels.reduce((n, lv) => n + lv.cards.filter((c) => c.type === "check" || c.type === "order").length, 0);
  const checksCorrect = Math.max(0, Math.min(checksTotal, Number.parseInt(body.lessonChecksCorrect, 10) || 0));
  const xp = checksCorrect * XP.check + score * XP.correct + comboXp + (score === total ? XP.perfect : 0);

  const p = await loadProgress();
  const now = new Date();
  const today = localDay(now);
  if (p.streak.lastDay !== today) {
    const y = new Date(now); y.setDate(y.getDate() - 1);
    p.streak.current = p.streak.lastDay === localDay(y) ? p.streak.current + 1 : 1;
    p.streak.best = Math.max(p.streak.best, p.streak.current);
    p.streak.lastDay = today;
  }
  const prevLevel = 1 + Math.floor(p.xp / LEVEL_XP);
  p.xp += xp;

  const key = String(lesson.chapter);
  const ch = p.chapters[key] || { best: 0, medal: "none", attempts: 0, lastPct: null, lastAttempt: null, concepts: {} };
  const prevMedal = ch.medal;
  const attempt = {
    id: `a${now.getTime()}`, lessonId: lesson.id, chapter: lesson.chapter, kind: lesson.kind,
    date: now.toISOString(), score, total, pct, xp, checksCorrect, checksTotal, answers,
  };
  ch.attempts += 1;
  ch.lastPct = pct;
  ch.lastAttempt = attempt.id;
  ch.best = Math.max(ch.best, pct);
  ch.medal = medalFor(ch.best);
  for (const a of answers) {
    const c = ch.concepts[a.concept] || { label: lesson.concepts[a.concept], seen: 0, correct: 0, last: null };
    c.label = lesson.concepts[a.concept] || c.label;
    c.seen++; if (a.correct) c.correct++;
    c.last = a.correct;
    ch.concepts[a.concept] = c;
  }
  p.chapters[key] = ch;
  p.attempts.push(attempt);
  await writeJsonAtomic(PROGRESS_FILE, p);

  const missed = answers.filter((a) => !a.correct).map((a) => a.concept);
  return {
    attempt, chapter: ch, totalXp: p.xp, streak: p.streak,
    levelUp: 1 + Math.floor(p.xp / LEVEL_XP) > prevLevel,
    newMedal: ch.medal !== prevMedal ? ch.medal : null,
    weakConcepts: [...new Set(missed)].map((id) => ({ id, label: lesson.concepts[id] || id })),
  };
}
