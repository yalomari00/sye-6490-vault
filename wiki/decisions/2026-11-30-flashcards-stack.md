---
type: decision
status: active
created: 2026-11-30
updated: 2026-11-30
tags: [decision, flashcards, stack]
aliases: [flashcards stack]
sources: [flashcards/README.md]
---
# Flashcards stack: own website with Next.js, Supabase, Vercel

Project: [[ai-flashcards]]

## Context
The idea needs a server: Jev grades answers through an API key, and the app stores cards, answers and schedules per user.
The group wants it as soon as possible, and classmates (not developers) will change it with AI tools.

## Decision (group, 2026-11-30)
- **Platform:** our own website, not a claude.ai page like the [[study-buddy]].
- **Cards:** Claude only (`claude-opus-5-5`) reads the PDF and writes the cards.
- **Grading:** Jev only (the group has access), for answers and appeals. > Updated 2026-12-01: previously Claude was the fallback; the user chose no fallback, so a Jev failure shows an error. Claude only writes the feedback text.
- **Stack:** Next.js + TypeScript in `flashcards/` in this repo; Supabase for login, database and PDF storage; Vercel for hosting; ts-fsrs for scheduling.

## Why
- One repo that classmates already have access to.
- Next.js, Supabase and Vercel are free to start and well known to AI coding tools.
- Supabase row-level security keeps each person's decks private without extra server code.

## Consequences
- Each deploy needs 3 secrets in Vercel (Anthropic key, Supabase URL and publishable key).
- On the free Vercel plan, deploys from a private repo may run only for the account owner's commits; if so, the owner merges the pull requests, or we move to Render.
- Card writing can take minutes; the route asks for 300 seconds.
