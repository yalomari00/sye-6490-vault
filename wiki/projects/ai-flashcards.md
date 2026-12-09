---
type: project
status: active
created: 2026-11-30
updated: 2026-12-09
tags: [project, study, flashcards, spaced-repetition, nextjs, supabase]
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
- Code: `flashcards/` in `yalomari00/sye-6490-vault` (private), branch `flashcards-phase1`. Setup guide: `flashcards/README.md`.
- Run: `npm install` then `npm run dev` in `flashcards/` (needs `.env.local`, see `.env.example`). Preview entry `flashcards` in `.claude/launch.json` (port 4700).
- **Live: https://ai-flashcards-umber.vercel.app** (Vercel project `ai-flashcards`, team `ai-project-6d7d`, Hobby, owner hasanm99; deployed 2026-11-30 with the Vercel CLI from a git-free copy, see `flashcards/README.md`). Settings saved in Vercel: Supabase URL and key (Config), `ANTHROPIC_API_KEY` (Secret, added by the user).
- Supabase: project `ai-flashcards` (ref `acuktkfohzwonxqizseq`, free plan, org "HasanM99's Org"), made 2026-11-30. Migration run; Confirm email off. URL and publishable key are in `flashcards/.env.local`; the database password is with the user.

## Deliverables
- **Systems Engineering Plan** (2026-12-09, Claude doc; > Updated 2026-12-09: merged with the group AGILE-STUDY SEP and renamed "Systems Engineering Plan — AI Study System". It now carries Approach A (AGILE-STUDY) and Approach B (this app) side by side: comparison table, A1–A6 requirements from the KPPs, an Approach A architecture diagram, its 15-day commit-baseline roadmap, risks K9–K12, VCRM rows, and a weighted trade study, A 63 vs B 86 of 100, proposing B as the delivered system with A’s video ingestion, mastery gate and citation checks as later increments; group to confirm): https://claude.ai/artifact/3akuKUiB2k4AXZ96de5DM7 — stakeholders, MOEs, 12 requirements R1–R12 with MOPs, architecture and interfaces, life cycle with TRR and release review gates, roles, risk register K1–K8, VCRM (8 of 12 pass fully), specialty engineering. Built from SEBoK (Planning, Risk Management, System Verification) and [[managing-system-development]].
- **Presentation** "AI Flashcards & the Agent Vault" (2026-12-09, now 16 slides: added Two approaches, Approach A, and Trade study; Approach B slides tagged): https://claude.ai/artifact/CdXNv5gUCwsSYntqDdTe4C — the app (problem, flow, phases, architecture, status) and how the vault aids collaboration (layers, working loop, benefits, a traced decision, vault as SE record).
- Both are private to the owner until shared from their Share menu.
- Related, from the group (2026-12-09 upload): a separate SEP for a different design, [[agile-study]], and the [[sye6490-study-hub]] (its confidence-weighted scoring and calibration quadrants could feed the confidence rating here). Which SEP the group submits is open.

## Stack
- Next.js 16.4.6 (App Router, Cache Components, `proxy.ts` instead of middleware), React 19.3, TypeScript.
- Supabase: email + password login, Postgres with row-level security, private `pdfs` storage bucket. Schema: `flashcards/supabase/migrations/001_init.sql`.
- Claude API (`@anthropic-ai/sdk` 1.15.0), model `claude-opus-5-5`, structured output (zod), server-side refusal fallbacks. PDFs go through the Files API (chapter PDFs are 8–31 MB, too big to send inline).
- ts-fsrs 6.0.1 for spaced repetition; pdf.js 6.5 shows the chapter page.
- Secrets: `ANTHROPIC_API_KEY` and the Supabase keys live in `flashcards/.env.local` (git-ignored) and in Vercel settings. Never in the vault (R6).
- Decision: [[2026-11-30-flashcards-stack]].

## Status
- 2026-11-30: **Phase 1 code written** on branch `flashcards-phase1`: upload PDF → Claude writes 12–25 cards with rubric, page and quote → check page (approve / change / delete / approve all) → study (type answer → grade → feedback, met/missed points, model answer, quote, chapter page) → appeal → FSRS schedule.
- Checked: type-check, lint and production build pass; scheduler tested (Again ≈ minutes, Easy ≈ 8 days); login redirect and 401 on the API checked in the browser.
- **Tested end to end on localhost, 2026-11-30**, with `raw/docs/C5.pdf` (17.9 MB, 31 pages) and two test accounts (logins in the git-ignored `flashcards/.env.local`): 27 cards in ~90 s, pages 1–29, 8 topics, no watermark text; change / delete / approve all work; a full answer got Easy (97%), a partial one Again (1 of 4 points), a swapped answer Again (95%); the chapter page renders; an appeal kept the grade with a fair reason; a second user sees no decks, gets 404 on the first user's deck, and the approve API changes 0 cards.
- Fixed during the test: `Date.now()` prerender error (Cache Components; `connection()` before the auth client), the Files API rejecting ":" in file names, raw API errors shown to users, "1 minutes", point ids ("p3") in feedback.
- Not tested yet: the "changed" result of an appeal (recompute logic is unit-tested), the 31 MB C14.pdf, Vercel.
- **Per-user API keys (2026-12-01)**: each user saves their own keys on the Settings page (tested, then AES-256-GCM encrypted in `user_settings`) and picks Claude, ChatGPT or Gemini for cards and feedback. Jev grades with the user's Jev key; without one, the user's AI grades. The owner's Anthropic and Jev keys were removed from Vercel. Tested: encryption, request formats (fake replies), all 4 key checks against the real servers with fake keys. **Not tested with real ChatGPT or Gemini keys yet.**

- **Save progress and carousel (2026-12-01)**: study sessions (`study_sessions`, migration 005, run in Supabase) keep the cards, done cards, current card and unsent answers; the same day's session continues after the learner leaves. Previous / Later / swipe / arrow keys / dots; a card stays until it is answered. Tested locally: resume after a visit to Settings (same card, draft and confidence kept), swipe and keys.
- **Phase 3 (2026-12-01)**: teach it back (`/decks/[id]/teach`, the user's AI plays a confused student, max 12 messages, feedback lists explained / missed / wrong points) and boss battle (`/decks/[id]/boss`, 10 weakest cards, 3 lives, combo XP, gold/silver/bronze medal, best score in the browser; quick questions only when the user has no key). Tested locally: a full won battle (bronze, 80 XP) and a lost battle with a temporary quick-question deck (since deleted); teach page and topic picker up to the AI call. **Not tested with a real AI key:** the teach-it-back chat and written answers in the boss battle.
- **Jev grades all answers (2026-12-01, user request)**: with a Jev key, quick formats (true/false, multiple choice, select all, fill in the blank) go to Jev too (`jevJudgeQuick`, answer key in the state, yes/no questions; per-option questions for select all). Without a Jev key: the user's AI grades written answers and code checks quick answers. Tested with fake Jev replies (7 cases incl. partial select-all, cloze synonym, 401 error) and on localhost without a Jev key (instant check, session marks the card done). **Not tested with a real Jev key.**
- **More chapter formats (2026-12-01, user request)**: DOCX, TXT and MD next to PDF. The browser reads the text (DOCX with `mammoth` 1.13) and uploads it as `.txt` (bucket now allows `text/plain`; `decks.source_type`, migration 006 run in Supabase). Text is split into ~350-word numbered parts (`lib/parts.ts`) that work like pages: the AI cites the part number, the study page shows "Show part N". Tested: splitter (6 cases), card writer with a fake AI (parts sent, fix pass, part range), localhost upload of DOCX and MD up to the AI-key check, wrong type and too-short file refused, part viewer with a temporary text deck (since deleted). **Not tested: card writing from text with a real AI key.**
- **Manual UI test (2026-12-01)**: guide in `flashcards/testing/README.md` (10 short tests), report template `flashcards/testing/results/_TEMPLATE.md`; reports go in `flashcards/testing/results/YYYY-MM-DD-name.md`.

## Next steps
- [ ] Test the largest chapter, `raw/docs/C14.pdf` (31 MB).
- [ ] Make a deck on the live site and check that card writing finishes within the 300-second limit.
- [ ] Add the git commit email to the Vercel account (or invite deployers to the team) so `vercel deploy --prod` works without the git-free copy.
- [x] Phase 2: confidence rating, voice answers, weak topics (2026-12-01).
- [x] Phase 3: teach it back, boss battle (2026-12-01).
- [ ] Classmates run the manual UI test (`flashcards/testing/README.md`) and put reports in `flashcards/testing/results/`.
- [ ] Test teach it back and written answers in the boss battle with a real AI key.

## Key decisions
- [[2026-12-01-per-user-api-keys]] — each user brings their own AI keys (Claude, ChatGPT, Gemini, Jev); stored encrypted
- [[2026-11-30-flashcards-stack]] — own website: Next.js + Supabase + Vercel, Claude for cards, Jev for grading, ts-fsrs

## Lessons / gotchas
- **ASD-STE100 everywhere (user requirement, 2026-12-01):** every Claude prompt includes `STE_RULES` from `flashcards/lib/ste.ts` (cards, fix pass, feedback, appeal replies); `source_quote` is exempt (exact quote). Sentences over 25 words in a card go to a small text-only "shorten" pass; the deck is kept even if a few stay long (an early version failed a whole deck on one long sentence). The app's own screen text is also written in STE (no contractions, no -ing forms, active voice). Any new text or prompt must follow the same rules.
- Jev API: official reference at https://docs.typesafe.ai/api (OpenAPI 0.2.0). Question types are `noul` (yes/no probability), `choice`, `score`, `box`; third-party pages (Vercel AI Gateway) call the yes/no type `boolean`, TypeSafe's own API calls it `noul`.
- The grade is computed from the rubric points the grader marks as met (weighted share; a wrong statement caps it at Hard), not from the model's overall impression. Rules in `flashcards/README.md`.
- An appeal can change only the latest review of a card, because the schedule is rebuilt from the state before that review.
- Vercel: a project made with `vercel project add` has no framework preset, so the first deploy failed ("Output Directory public is empty"); `flashcards/vercel.json` sets `"framework": "nextjs"`. Vercel also blocks deploys whose last git commit email isn't a team member ("commit author doesn't have access"); deploying from a copy without `.git` avoids it.
- Next.js 16: read `flashcards/node_modules/next/dist/docs/` before coding; middleware is now `proxy.ts`; pages that read cookies must render inside `<Suspense>`; the React lint rule rejects `Date.now()` in components (it lives in `lib/queries.ts`).

## History
- 2026-11-30 — created from the group's idea and a gap analysis against the [[study-buddy]].
- 2026-11-30 — group chose its own website, Claude-only cards, Jev grading, deadline ASAP; Phase 1 written.
- 2026-12-01 — Jev connected; the user chose Jev-only grading (no Claude fallback).
- 2026-12-01 — users can delete a deck (Delete deck button; removes cards, answers and the PDF).
- 2026-12-01 — per-user API keys; ChatGPT and Gemini added; owner keys removed from Vercel.
- 2026-12-01 — study settings: number of cards (5-40), level of detail (basic/standard/detailed), new cards and reviews per day for each deck (Anki-style, midnight in the user's time zone). Migration 003.
- 2026-12-01 — mobile-friendly redesign; Phase 2 done: confidence before each answer, Speak button (Web Speech API), weak topics page and practice mode.
- 2026-12-01 — study progress saved (carousel); Phase 3 done: teach it back and boss battle; manual UI test guide for classmates.
- 2026-12-01 — question formats: true/false, multiple choice, select all, fill in the blank (graded instantly in code) next to written answers; mix set per user in Settings. Migration 004.
