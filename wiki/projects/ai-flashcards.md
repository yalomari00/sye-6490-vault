---
type: project
status: active
created: 2026-11-30
updated: 2026-11-30
tags: [project, study, flashcards, spaced-repetition, idea]
aliases: [AI flashcard website, AI-graded flashcards]
sources: [study/, study/web/index.html, study/lib.mjs, .claude/skills/study-buddy/SKILL.md]
---
# AI flashcard website (group project idea)

## Summary
A flashcard website with spaced repetition, like Anki, except **the AI grades each answer, not
the user**. In Anki-style apps, users often grade themselves too high, so the app shows the card
again too late. The idea builds on the [[study-buddy]] we already made for [[sye-6490]].

## The idea
1. The user uploads a PDF of a book chapter.
2. Claude or Gemini reads it and makes question cards, with a **rubric** for each card.
3. The user checks the cards: approve, edit or delete each one.
4. Before each answer, the user says how sure they are (confidence).
5. The user types or speaks the answer.
6. **Jev** (TypeSafe AI) compares the answer with the rubric and picks a grade (Again / Hard /
   Good / Easy), plus a confidence score.
7. Claude or Gemini says what the user missed and shows that part of the chapter.
8. The user can appeal a grade they think is wrong.

Extras: **weak topics** (find topics the user often misses, tell them to review), **teach it back**
(the AI plays a confused student and the user explains the topic), **boss battle** (end-of-chapter
test from the weakest cards; the boss has a health bar, right answers damage it, wrong answers
cost a life).

Build order: (1) main features; (2) voice answers, confidence ratings, weak topics; (3) teach it
back and boss battle.

## Where we are (gap analysis, 2026-11-30)
What exists is the [[study-buddy]]: a gamified **multiple-choice** lesson and quiz app for
SYE 6490 only. It is **not** a flashcard or spaced-repetition app yet. The core of the idea
(AI grades a free-text answer → that grade schedules the card) has not been started.

| # | Feature | Status | What the repo has |
|---|---|---|---|
| 1 | PDF upload | ❌ | Content comes from notes written ahead of time (`study/web/notes.json`); the PDFs were OCR'd by hand and that setup isn't in the repo |
| 2 | AI cards + rubric | 🟡 | Claude writes lessons and multiple-choice quizzes with explanations; no rubrics, no open-answer cards |
| 3 | Approve / edit / delete cards | ❌ | Only an automatic format check with one automatic fix pass |
| 4 | Confidence before answering | ❌ | — |
| 5 | Typed or spoken answers | ❌ | Multiple choice and put-in-order only |
| 6 | Jev grades Again/Hard/Good/Easy | ❌ | Grading only checks whether the right options were picked; **no spaced-repetition schedule** (no intervals, no due dates) |
| 7 | Explain misses + show chapter passage | 🟡 | Results page lists misses with explanations and Claude writes a review lesson; no source passage shown |
| 8 | Appeal a grade | ❌ | Not needed with multiple choice |
| + | Weak topics | ✅ mostly | Per-topic right/wrong counts, "Concept mastery" chart with weak topics in red, reviews aimed at them |
| + | Teach it back | ❌ | — |
| + | Boss battle | 🟡 | A "boss quiz" with XP, combos and medals; no health bar or lives, not built from the weakest cards |

Against the build order: step 1 about 25–30% done; step 2 has weak topics only; step 3 has a
rough start on the boss battle.

**Reusable from the study buddy:** the "Claude writes JSON → check it → one automatic fix" loop,
per-topic tracking, review lessons from mistakes, XP/medals/streak, the shared storage on the
claude.ai page.
**Needs a rework:** the unit changes from "lesson + quiz" to "card + rubric + schedule", and it
must stop being tied to SYE 6490 (23 fixed chapters, `notes.json`).

## Location
- Repo: `yalomari00/sye-6490-vault` (private). Nothing built for this idea yet; the starting point is `study/`.
- Current study buddy page: https://claude.ai/artifact/4zFG1oMZJ25ixWZca6EqV7

## Stack
- Today: the study buddy runs as a claude.ai page on each viewer's own Claude plan, with no server and no API keys.
- The idea needs Jev and possibly Gemini, so it likely needs its own server holding API keys (keys go in `.env`, never in the vault, per R6).

## Status
- Idea written down and compared with the repo (2026-11-30). No code written for it yet.

## Next steps
- [ ] Ask TypeSafe AI for Jev early access now (biggest risk). Until then, Claude can grade against the rubric so step 1 isn't blocked.
- [ ] Decide the platform: keep building on the claude.ai page, or a standalone site with its own server.
- [ ] Design the card format: question, rubric, source passage, topic, schedule fields.
- [ ] Pick the spaced-repetition scheduler (how Again/Hard/Good/Easy change the next due date).

## Key decisions
_none yet_

## Lessons / gotchas
- Jev hasn't been checked by an agent; nothing in the repo uses it yet.

## History
- 2026-11-30 — created from the group's idea and a gap analysis against the [[study-buddy]].
