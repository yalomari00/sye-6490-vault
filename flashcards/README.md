# AI Flashcards

Upload a chapter PDF. Claude makes question cards with a rubric. You check the cards. Then you study:
you type an answer, the AI grades it against the rubric, and the app schedules the card (spaced repetition).

Status: Phase 1 is done and online. Only Jev (TypeSafe AI) grades answers and appeals; it needs `TYPESAFE_API_KEY`. Claude writes the cards and the feedback text.

## What you need (one time)

1. **A Supabase project** (free) at supabase.com.
   1. Open **SQL Editor → New query**. Paste all of `supabase/migrations/001_init.sql`. Click **Run**.
   2. Open **Authentication → Sign In / Providers → Email**. For class testing, turn off **Confirm email**.
   3. Open **Project Settings → API**. Copy the **Project URL** and the **publishable key**.
2. **An Anthropic API key** from console.anthropic.com → API keys.
3. **A TypeSafe API key** for Jev, from the TypeSafe console. Required: without it, answers can't be graded.
4. **Node.js 20.9 or newer.**

## Run it on your computer

1. Copy `.env.example` to `.env.local`.
2. Put your values in `.env.local`. Never commit this file.
3. Run:

```bash
npm install
```

```bash
npm run dev
```

4. Open http://localhost:3000 and make an account.

## Online (Vercel)

Live site: https://ai-flashcards-umber.vercel.app
Vercel project: `ai-flashcards` in the team `ai-project-6d7d` (free Hobby plan). The 3 settings from `.env.example` are saved in the project.

To deploy a new version (you need access to the Vercel team):

1. Log in once:

```bash
npx vercel login
```

2. Copy the folder without git history and secrets, then deploy the copy:

```bash
rm -rf /tmp/flashcards-deploy && rsync -a --exclude node_modules --exclude .next --exclude '.env*' ./ /tmp/flashcards-deploy/ && cd /tmp/flashcards-deploy && npx vercel deploy --prod --yes --scope ai-project-6d7d
```

Why the copy: Vercel blocks a deploy when the last git commit's email doesn't belong to a member of the Vercel team.
If you add your git email to your Vercel account (Account Settings → Emails), you can run `npx vercel deploy --prod` here directly.

Notes:
- `vercel.json` tells Vercel this is a Next.js app. `.vercelignore` keeps `.env.local` out of the upload.
- Making the cards can take 1–4 minutes. The upload route asks for 300 seconds (`maxDuration`).
- In Supabase, **Authentication → URL Configuration → Site URL** is set to the live site.

## Where things are

| Path | What it does |
|---|---|
| `app/decks/new/` | Upload a PDF. The browser sends it straight to Supabase Storage. |
| `app/api/decks/route.ts` | Sends the PDF to Claude (Files API) and saves the cards as drafts. |
| `app/decks/[id]/cards/` | Check the cards: approve, change, delete. |
| `app/study/[deckId]/` | Study: answer, grade, feedback, chapter page, appeal. |
| `app/api/reviews/` | Grading and appeals. |
| `lib/cards.ts` | The card-writing prompt and the card check. |
| `lib/jev.ts` | Calls Jev (TypeSafe `POST /v1/systemone`) to check each rubric point. |
| `lib/grader.ts` | Sets the grade from the points Jev marks as met; Claude writes the feedback text. |
| `lib/schedule.ts` | Spaced repetition (ts-fsrs). |
| `supabase/migrations/` | Database tables and access rules. |

## How the grade is set

**Jev** (`lib/jev.ts`) gets one yes/no question per rubric point ("Does the answer state this idea?") and one more ("Does the answer state something wrong?").
A point is met when Jev's probability is 0.5 or more. Jev doesn't write text, so Claude writes the feedback from Jev's result.
There is no other grader: if Jev has no key, returns an error, or takes more than 15 seconds, the app shows an error and the learner tries again.
Appeals also go to Jev, with the learner's reason added; a point still counts only if the answer itself states it.

The app adds up the weights of the met points:

| Share of points met | Grade |
|---|---|
| all | Easy |
| 75% or more | Good |
| 50% or more | Hard |
| less than 50% | Again |

If the answer says something wrong, the grade is at most Hard.
