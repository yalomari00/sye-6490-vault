# AI Flashcards

Upload a chapter PDF. Claude makes question cards with a rubric. You check the cards. Then you study:
you type an answer, the AI grades it against the rubric, and the app schedules the card (spaced repetition).

Status: Phase 1 code is done. Jev is not connected yet: Claude grades every answer until we have the Jev API docs.

## What you need (one time)

1. **A Supabase project** (free) at supabase.com.
   1. Open **SQL Editor → New query**. Paste all of `supabase/migrations/001_init.sql`. Click **Run**.
   2. Open **Authentication → Sign In / Providers → Email**. For class testing, turn off **Confirm email**.
   3. Open **Project Settings → API**. Copy the **Project URL** and the **publishable key**.
2. **An Anthropic API key** from console.anthropic.com → API keys.
3. **Node.js 20.9 or newer.**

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

## Put it online (Vercel)

1. On vercel.com, click **Add New → Project** and select this GitHub repo.
2. Set **Root Directory** to `flashcards`.
3. Add the 3 values from `.env.example` under **Environment Variables**.
4. Click **Deploy**.
5. In Supabase, open **Authentication → URL Configuration** and set **Site URL** to the Vercel address.

Note: making the cards can take 1–4 minutes. The upload route asks for 300 seconds (`maxDuration`).

## Where things are

| Path | What it does |
|---|---|
| `app/decks/new/` | Upload a PDF. The browser sends it straight to Supabase Storage. |
| `app/api/decks/route.ts` | Sends the PDF to Claude (Files API) and saves the cards as drafts. |
| `app/decks/[id]/cards/` | Check the cards: approve, change, delete. |
| `app/study/[deckId]/` | Study: answer, grade, feedback, chapter page, appeal. |
| `app/api/reviews/` | Grading and appeals. |
| `lib/cards.ts` | The card-writing prompt and the card check. |
| `lib/grader.ts` | The grading prompt. The grade comes from the rubric points met. |
| `lib/schedule.ts` | Spaced repetition (ts-fsrs). |
| `supabase/migrations/` | Database tables and access rules. |

## How the grade is set

The grader marks each rubric point as met or not. The app adds up the weights of the met points:

| Share of points met | Grade |
|---|---|
| all | Easy |
| 75% or more | Good |
| 50% or more | Hard |
| less than 50% | Again |

If the answer says something wrong, the grade is at most Hard.
