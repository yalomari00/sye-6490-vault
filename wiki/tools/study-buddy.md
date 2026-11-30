---
type: tool
status: active
created: 2026-11-30
updated: 2026-11-30
tags: [tool, course, study]
aliases: [study buddy, /study-buddy, lesson player]
sources: [study/, .claude/skills/study-buddy/SKILL.md]
---
# Study buddy (gamified lessons and quizzes)

## What it is
A study agent for [[sye-6490]]. Claude writes a gamified lesson and quiz for a chapter from the
wiki notes; a local web player runs it (levels, XP, combos, chapter medals, day streak) and saves
every quiz answer. After a quiz, Claude reads the results and writes a **review lesson** aimed at
what the user got wrong, with new questions on those concepts.

## Setup on this machine
- **Node.js 26.13.1** at `C:\Program Files\nodejs\node.exe` (installed with winget 2026-11-30). No npm packages.
- Skill: `.claude/skills/study-buddy/SKILL.md`. Commands: `/study-buddy <n>`, `/study-buddy <n> new`,
  `/study-buddy review <n>`, `/study-buddy status`.
- Player and server: `study/` (from the vault root).
  - `node study/server.mjs` serves `http://localhost:4690`. It's also the `study-buddy` entry in `.claude/launch.json`.
  - `study/lessons/<id>.json`: lesson files, e.g. `ch05-lesson-1`, `ch05-review-1`.
  - `study/progress/progress.json`: XP, streak, per-chapter best score, medal and concept stats, and
    every attempt. Only the server writes it; it grades on the server from the lesson file.
  - `node study/validate.mjs [id]`: checks lesson files against the format.
  - `node study/review-brief.mjs <n>`: prints the latest attempt's misses and weakest concepts for a review.
  - `study/chapters.json`: chapter to wiki page map, mirroring the hub page.
- No secrets involved.

## How we use it
- in [[sye-6490]]: one lesson per chapter, built from its `wiki/concepts/` pages (exact wording
  from `raw/docs/C<n>-ocr.md`). Medals: 60% bronze, 80% silver, 90% gold.
- First lesson: `ch05-lesson-1`, chapter 5 [[needs-analysis]] (6 levels, 13-question quiz).

## Gotchas
- Don't edit a lesson after its quiz has been taken; attempts point at lesson ids. Write a new one.
- Lessons must never include zyBooks watermark text or the OCR's "©" quiz hints as answers.
- The browser pane in the Claude app can open the player only while the server is running.
- 2026-11-30 test: the full loop (lesson → quiz with misses → review → retry) was run with simulated
  answers, then the test scores and test review were deleted so real progress starts at zero.
