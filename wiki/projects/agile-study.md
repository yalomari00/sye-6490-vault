---
type: project
status: active
created: 2026-12-09
updated: 2026-12-09
tags: [project, sep, study, obsidian, gemini]
aliases: [AGILE-STUDY, Agentic Gamified Iterative Learning Engine, group SEP]
sources: ["Systems Engineering Plan UPDATED 11-30-26.docx"]
---
# AGILE-STUDY (group SEP, 2026-11-30)

## Summary
A Systems Engineering Plan written by the group for **AGILE-STUDY** (Agentic Gamified Iterative
Learning Engine): a local-first study system built from an Obsidian vault, Google Gemini, Claude,
Python and GitHub. It turns lecture videos (.mp4) and textbook PDFs into linked concept notes, makes
quizzes from them, grades the answers, and writes remedial "quests" when mastery is under 80%.
Uploaded to the repo root on 2026-12-09 by GitHub user `wwm89575-star` ([[wwm89575-star]]).

## Location
- Source: `Systems Engineering Plan UPDATED 11-30-26.docx` at the repo root (25 KB, Word). Not moved into `raw/docs/`, so the uploader's layout stays as is.

## What the plan says
- **Pipeline (4 decoupled subsystems):** (1) Gemini ingests video and PDFs → timestamped transcripts, slide OCR, markdown; (2) Obsidian stores concept notes, `[[wikilinks]]` act as the prerequisite graph (a DAG); (3) a Python + Gemini engine makes 5-question quizzes, grades them, updates `/Student_Profile/Mastery.md`, and blocks progress under 80%; (4) delivery in Obsidian: checkbox quizzes, XP "quest log", Spaced Repetition plugin flashcards.
- **Tool roles:** Obsidian = database and UI; Claude = architect and code generator (Python, Pydantic schemas, prompts); Gemini = multimodal processor and content creator; GitHub = version control and Golden Benchmark data.
- **Baselines as commits:** functional = vault structure, templates, Pydantic schemas; allocated = Python scripts run Gemini ingestion; product = closed loop (grade → mastery log → remedial quest).
- **KPPs and V&V:** citation provenance 100% (script checks links resolve); context grounding 0% hallucination (Claude audits); closed-loop remediation (dry run: fail a quiz on purpose); equation integrity 100% (visual check of LaTeX).
- **Risks:** R-01 bad distractors (Gemini temperature 0, strict prompts); R-02 broken markdown/LaTeX (Pydantic validation); R-03 prompt injection in free text (multiple choice, `<student_response>` delimiters); R-04 timestamp drift (a "Lecture Index").
- **Roadmap:** a 15-day sprint: Phase 1 structure and storage (days 1–5), Phase 2 ingestion and schemas (6–10), Phase 3 quiz and remediation loop (11–15).

## How it relates to the other work
- It is a **different system** from [[ai-flashcards]] (Next.js + Supabase + Vercel website, AI grading of free-text answers, FSRS). The Claude-doc SEP (link on [[ai-flashcards]]) now covers both: AGILE-STUDY as Approach A, the website as Approach B.
- Shared ideas: rubric/grounded grading, weak-topic remediation, gamification (XP), spaced repetition, Claude + Gemini.
- AGILE-STUDY's design is close to how this vault already works (Obsidian, wikilinks, Git): see [[study-buddy]] and the vault pattern in `AGENTS.md`.
- > Updated 2026-12-09: the two SEPs are now merged into one (see Next steps). Still open: whether the group accepts the proposed baseline (deliver the web app, add A’s strongest parts later).

## Status
- Plan only; no AGILE-STUDY code is in the repo (no Python orchestrator, no `/Student_Profile/`, no `/Quests/`).

## Next steps
- [x] Merged into one SEP (2026-12-09, user request): https://claude.ai/artifact/3akuKUiB2k4AXZ96de5DM7 — AGILE-STUDY is Approach A there.
- [ ] Group confirms the trade study scores (A 63, B 86) and records the merged baseline as a decision.

## History
- 2026-11-30 — SEP written by the group (date in the file name).
- 2026-12-09 — uploaded to `master`; ingested here.
