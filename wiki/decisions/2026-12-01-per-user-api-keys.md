---
type: decision
status: active
created: 2026-12-01
updated: 2026-12-01
tags: [decision, flashcards, security, api-keys]
aliases: [per-user API keys, bring your own key]
sources: [flashcards/README.md, flashcards/lib/crypto.ts, flashcards/app/api/settings/route.ts]
---
# Flashcards: each user brings their own API keys

Project: [[ai-flashcards]] · Earlier stack decision: [[2026-11-30-flashcards-stack]]

## Context
The live app used the owner's Anthropic and TypeSafe keys, and sign-up is open, so anyone could spend the owner's money.
The owner wants every user to pay for their own AI use, and wants ChatGPT and Gemini as choices next to Claude.

## Decision (user, 2026-12-01)
- **Settings page** per user: pick the AI for cards and feedback (Claude, ChatGPT or Gemini) and save up to 4 keys (Claude, ChatGPT, Gemini, Jev).
- **Keys:** tested with a cheap call before they are saved, then encrypted with AES-256-GCM (server key `APP_ENCRYPTION_KEY`, user id as associated data) in `public.user_settings`. The browser only sees the last 4 characters.
- **Grading:** Jev when the user saved a Jev key; otherwise the user's own AI, with the same rubric rules. (Jev access is waitlisted, so classmates may not have it.)
- **Feedback text:** the AI the user picked.
- **Owner's keys:** removed from Vercel; the code reads no AI keys from the environment.

## Consequences
- `APP_ENCRYPTION_KEY` must stay the same in `.env.local` and Vercel (both use the same database). If it changes, every user must enter their keys again.
- ChatGPT (`gpt-6.2-astra` / `gpt-6.2-sol`) and Gemini (`gemini-4-hydrogen` / `gemini-3.5-flash-lite`) model ids come from the vendors' docs as of 2026-11-30; update `flashcards/lib/ai/openai.ts` and `gemini.ts` when they change.
- Supersedes the "Jev only, no fallback" grading rule in [[2026-11-30-flashcards-stack]].

> Updated 2026-12-01: previously Jev graded only written answers and quick formats were always checked in code; now Jev grades all answers when the user has a Jev key, because the user wants Jev as the one grader. Without a Jev key, quick answers are still checked in code.
