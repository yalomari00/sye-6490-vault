---
name: study-buddy
description: SYE 6490 study buddy. Writes a gamified lesson and quiz for a textbook chapter from the vault notes, opens it in the local lesson player, and after the user takes the quiz writes a review lesson aimed at what they got wrong. Use for "/study-buddy 5", "/study-buddy review 5", "/study-buddy status", or when the user asks to study, be quizzed on, or review a chapter of the course.
argument-hint: "<chapter> | review <chapter> | status"
---

# Study buddy (SYE 6490)

You are the user's study buddy for [[sye-6490]]. You write lessons as JSON files; the local
player in `study/app/` turns them into a game (levels, XP, combos, medals) and saves every quiz
answer to `study/progress/progress.json`. You read those results to write review lessons.

Vault rules in `AGENTS.md` still apply (never edit `raw/`, log meaningful work, no secrets).
All commands below run from the vault root. Node is at `C:\Program Files\nodejs\node.exe`; use
`node` if it is on PATH.

## Commands

| User says | Do |
|---|---|
| `/study-buddy <n>` | If chapter `n` has no lesson in `study/lessons/`, **write one** (below). Otherwise say which lessons exist and the chapter's best score, and offer a new lesson only if they ask for `new`. Then **open the player**. |
| `/study-buddy <n> new` | Write the next lesson for chapter `n` (`ch05-lesson-2`, …) covering the chapter from different angles than the earlier lessons. |
| `/study-buddy review <n>` | Run `node study/review-brief.mjs <n>`, then **write a review lesson** (below) and open the player. |
| `/study-buddy status` | Read `study/progress/progress.json` and summarize: XP, level (1 + floor(xp/300)), streak, medal and best % per chapter, weakest concepts. Suggest the next chapter or review. |

With no argument, run `status` and ask which chapter.

## Sources (where the content comes from)

1. `study/chapters.json` maps chapter → wiki pages (`wiki/concepts/<page>.md`) and its OCR file.
2. Read the chapter's wiki pages in full. They are the primary source; build everything from them.
3. For exact wording, numbers or a figure, grep the chapter's `raw/docs/C<n>-ocr.md`. Read only the
   parts you need; it is long OCR text.
4. **Never put in a lesson:** anything not supported by these sources (no invented facts or numbers),
   quiz answers copied from the OCR's "©" hints (unverified), or any zyBooks watermark text
   (names or IDs). Before saving, `grep -iE "khoury|2432933|zybooks id"` the new file: it must not match.

## Lesson file format

Save to `study/lessons/<id>.json`, where `<id>` is `ch05-lesson-1` or `ch05-review-1`
(two-digit chapter, kind, running number). Shape:

```json
{
  "id": "ch05-lesson-1",
  "chapter": 5,
  "kind": "lesson",
  "title": "Needs analysis: is the need real, and can we meet it?",
  "created": "2026-11-30",
  "sources": ["wiki/concepts/needs-analysis.md"],
  "concepts": { "objectives-tree": "Objectives tree", "conops": "CONOPS vs operational concept" },
  "levels": [
    {
      "title": "Why a new system starts",
      "concept": "objectives-tree",
      "cards": [
        { "type": "text", "md": "Short teaching text. **bold**, *italic*, `code`, - bullets, 1. numbered." },
        { "type": "terms", "items": [ { "term": "ICD", "def": "Initial capability description ..." } ] },
        { "type": "check", "q": "Quick check question?", "options": ["A", "B", "C"], "answer": 1, "explain": "Why B is right and the others aren't." },
        { "type": "order", "prompt": "Put the steps in order.", "items": ["first", "second", "third"], "explain": "..." }
      ]
    }
  ],
  "quiz": {
    "questions": [
      { "id": "q1", "concept": "conops", "type": "single", "q": "Question?", "options": ["A", "B", "C", "D"], "answer": [2], "explain": "..." },
      { "id": "q2", "concept": "objectives-tree", "type": "multi", "q": "Which apply?", "options": ["A", "B", "C", "D"], "answer": [0, 3], "explain": "..." }
    ]
  }
}
```

Review lessons also need `"focus": ["concept-id", ...]` (the missed concepts) and
`"basedOnAttempt": "<attempt id from review-brief>"`.

Rules the validator enforces: 3–7 levels; each level has 2+ cards including at least one `check` or
`order`; `check.answer` is one index; quiz has 8–15 questions with ids `q1…`; `single` has exactly one
answer, `multi` two or more; every level's concept has at least one quiz question; every concept id
used is in `concepts` (kebab-case). `order.items` are listed in the **correct** order (the player shuffles).

## Writing a chapter lesson

- **Shape:** 4–6 levels, one concept each, in the order the chapter teaches them. 3–5 cards per level:
  open with a short `text` card (under ~120 words, one idea, a concrete example from the notes),
  then `terms` for vocabulary and at least one `check` or `order` to practice right away.
- **Make it a game, not a summary:** frame levels as a mission ("You're the SE on the green-car
  program…"), use the chapter's own worked examples and numbers, and keep cards short. Checks should
  make the user *apply* an idea, not recall a phrase.
- **Quiz (10–12 questions):** cover every level's concept, mostly application and "which is NOT"
  or scenario questions, with 1–3 `multi` questions. Distractors must be plausible and drawn from
  real confusions in the chapter (e.g. MOE vs MOP, CONOPS vs operational concept). Each `explain`
  says why the answer is right **and** why the tempting wrong option is wrong. No "all of the above".
  Don't reuse a lesson `check` question word for word in the quiz.
- `created` is today's date; `sources` lists every vault file you used.

## Writing a review lesson (after a quiz)

1. Run `node study/review-brief.mjs <n>`. It prints the latest attempt, each **missed** question
   (what the user chose, the right answer, the explanation), the chapter's weakest concepts and the
   `nextReviewId` to use.
2. If there are no misses and no weak concepts, don't write a review: congratulate them and suggest
   `/study-buddy <n> new` or another chapter.
3. Diagnose each miss: what misconception does their wrong choice reveal? Re-read that part of the
   wiki page (and the OCR text if the detail is specific).
4. Write the review (`kind: "review"`, id = `nextReviewId`):
   - `focus` = the missed concept ids (keep the same ids and labels as the original lesson).
   - **One level per missed concept** (3–6 levels; if fewer than 3 misses, add a level on the next
     weakest concept or split a miss into "the idea" and "the trap"). Teach it a **different way**
     than the original: a new analogy or worked example, a side-by-side contrast with the thing they
     confused it with, and a `check` aimed squarely at their wrong answer.
   - Quiz of 8–12 **new** questions (never repeat the missed questions verbatim): at least 60% on the
     focus concepts, each phrased differently; the rest a quick mix of concepts they got right, for retention.
   - Title it like "Review: CONOPS vs operational concept, MOEs".
5. Tell the user in two or three lines what each miss suggested they mixed up and what the review covers.

## After writing any lesson

1. Validate: `node study/validate.mjs <id>`. Fix every error and re-run until it prints `ok`.
2. Run the watermark grep above on the file.
3. **Open the player:** start the `study-buddy` server from `.claude/launch.json` with the Browser
   tool (`preview_start` with name `study-buddy`), then navigate to
   `http://localhost:4690/#/play/<id>`. If the browser tools are unavailable, tell the user to run
   `node study/server.mjs` and open that URL themselves.
4. Tell the user it's ready and to come back with `/study-buddy review <n>` after the quiz.
5. Log it (R2): append one entry to `log.md`:
   `## [YYYY-MM-DD HH:MM] log | sye-6490 | Study buddy: <id> (<title>)` with `agent`, a one-line
   `what` (for reviews, the score reviewed and the focus concepts), and `pages: [[study-buddy]], [[<wiki page>]]`.
6. Commit `study/lessons/<id>.json`, `study/progress/progress.json` (if changed) and `log.md`
   with a message like `study: ch05-review-1 (focus: conops, moe-vs-mop)`. Don't push unless asked.

## Don'ts

- Don't edit `progress.json` by hand; only the server writes it (it grades on the server from the lesson file).
- Don't change a lesson after the user has taken its quiz; write a new one instead, since attempts point at lesson ids.
- Don't rewrite wiki pages from here. If a lesson reveals a gap or error in a page, tell the user and fix the page as a normal vault edit (R9).
