---
type: tool
status: active
created: 2026-11-30
updated: 2026-11-30
tags: [tool, course, study]
aliases: [study buddy, /study-buddy, lesson player, study buddy web]
sources: [study/, study/web/, .claude/skills/study-buddy/SKILL.md, "https://claude.ai/artifact/4zFG1oMZJ25ixWZca6EqV7"]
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

## Web version (claude.ai page, added 2026-11-30)
- Live at https://claude.ai/artifact/4zFG1oMZJ25ixWZca6EqV7 (private to the user until shared from its Share menu).
- Source: `study/web/index.html` + `study/web/notes.json` (the chapter notes Claude writes from). After editing wiki
  pages, run `node study/web/build-notes.mjs`, then republish the page with `notes.json` as a file.
- **Opening a chapter with no lesson makes Claude write one** from that chapter's notes (the page's `sample`
  capability, on the viewer's own Claude plan). Finishing a quiz with misses makes Claude write a review aimed at them.
  A chapter at gold offers a new practice set. Lessons are format-checked; one automatic fix pass if they fail.
- Data (page database): `lessons/<id>` shared library; `locks/<id>` so two classmates don't write the same lesson;
  `data/users/<id>/profile` (XP, streak, medals, last attempt per chapter) with `reviews/` under it, private per person;
  `board/<id>` class standings (each person writes only their own; the owner can tidy).
- **Sharing with classmates:** they need a Claude account. Invited as **Editor**, they add to the shared library and
  their scores sync. Invited as **Viewer**, they can still play and get Claude-written lessons, but those lessons and
  their scores stay in their own browser and they don't appear in the standings.
- Seeded with `ch05-lesson-1` from `study/lessons/`. The local player and `/study-buddy` skill still work, separately.

## How we use it
- in [[sye-6490]]: one lesson per chapter, built from its `wiki/concepts/` pages (exact wording
  from `raw/docs/C<n>-ocr.md`). Medals: 60% bronze, 80% silver, 90% gold.
- First lesson: `ch05-lesson-1`, chapter 5 [[needs-analysis]] (6 levels, 13-question quiz).
- Starting point for [[ai-flashcards]] (AI-graded flashcards with spaced repetition); that page lists what carries over and what's missing.

## Gotchas
- Don't edit a lesson after its quiz has been taken; attempts point at lesson ids. Write a new one.
- Lessons must never include zyBooks watermark text or the OCR's "©" quiz hints as answers.
- The browser pane in the Claude app can open the player only while the server is running.
- 2026-11-30 test: the full loop (lesson → quiz with misses → review → retry) was run with simulated
  answers, then the test scores and test review were deleted so real progress starts at zero.
