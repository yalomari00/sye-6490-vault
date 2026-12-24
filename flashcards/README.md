# AI Flashcards

Upload a chapter PDF. Your AI (Claude, ChatGPT or Gemini) makes question cards with a rubric. You check the cards. Then you study:
you type an answer, the AI grades it against the rubric, and the app schedules the card (spaced repetition).

Status: Phase 1 is done and online. **Each user adds their own API keys on the Settings page.** The app has no AI keys of its own.
- The user picks the AI for cards and feedback: Claude, ChatGPT or Gemini.
- Jev grades **all** answers (written and quick formats) and appeals when the user saved a Jev key. Without a Jev key, the user's own AI grades written answers and the app checks quick answers in code.
- Keys are tested before they are saved, then stored encrypted (AES-256-GCM, `lib/crypto.ts`). The browser never gets them back.

## What you need (one time)

1. **A Supabase project** (free) at supabase.com.
   1. Open **SQL Editor → New query**. Paste all of `supabase/migrations/001_init.sql`. Click **Run**. Do the same with `002_user_settings.sql`, `003_study_settings.sql` and `004_question_formats.sql`, in order.
   2. Open **Authentication → Sign In / Providers → Email**. For class testing, turn off **Confirm email**.
   3. Open **Project Settings → API**. Copy the **Project URL** and the **publishable key**.
2. **An encryption key** for `APP_ENCRYPTION_KEY`: run `openssl rand -base64 32`. Keep it. If it changes, users must enter their keys again.
3. **Node.js 20.9 or newer.**

No AI key is needed to run the app. Each user adds their own keys in **Settings** after they sign in.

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
Vercel project: `ai-flashcards` in the team `ai-project-6d7d` (free Hobby plan). The 3 settings from `.env.example` are saved in the project (`APP_ENCRYPTION_KEY` as a Secret).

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
| `app/decks/new/`, `lib/source-file.ts` | Upload a chapter: PDF, DOCX, TXT or MD. The browser sends it straight to Supabase Storage (a PDF as is; other files as the plain text it reads from them). |
| `lib/parts.ts`, `components/SourcePart.tsx` | Text chapters are split into numbered parts of about 350 words; a part works like a PDF page. |
| `app/api/decks/route.ts` | Sends the PDF to the user's AI and saves the cards as drafts. |
| `app/decks/[id]/cards/` | Check the cards: approve, change, delete. |
| `app/study/[deckId]/` | Study: answer, grade, feedback, chapter page, appeal. The cards are a carousel that saves progress. |
| `app/api/sessions/`, `lib/sessions.ts` | Study sessions: which cards, which are done, the current card, unsent answers. |
| `app/decks/[id]/teach/`, `app/api/teach/` | Teach it back: the user's AI plays a confused student. |
| `app/decks/[id]/boss/`, `lib/boss.ts` | Boss battle with the weakest cards. |
| `testing/` | Manual UI test guide and the folder for test reports. |
| `app/api/reviews/` | Grading and appeals. |
| `app/settings/`, `app/api/settings/` | Each user's AI choice, API keys (tested, then saved encrypted), number of cards, level of detail, and daily limits. |
| `lib/ai/` | One client each for Claude (SDK), ChatGPT (Responses API) and Gemini (generateContent), all with the user's key. |
| `lib/settings.ts`, `lib/crypto.ts` | Load and decrypt a user's keys on the server. |
| `lib/cards.ts` | The card-writing prompt and the card check. |
| `lib/jev.ts` | Calls Jev (TypeSafe `POST /v1/systemone`) to check each rubric point. |
| `lib/grader.ts` | Jev grades if the user has a Jev key, else the user's AI; sets the grade from the points met. |
| `lib/schedule.ts` | Spaced repetition (ts-fsrs). |
| `supabase/migrations/` | Database tables and access rules. |

## How the grade is set

**Jev** (`lib/jev.ts`) gets one yes/no question per rubric point ("Does the answer state this idea?") and one more ("Does the answer state something wrong?").
A point is met when Jev's probability is 0.5 or more. Jev doesn't write text, so the user's AI writes the feedback from Jev's result.
If Jev returns an error or takes more than 15 seconds, the app shows an error and the learner tries again.
Appeals also go to Jev, with the learner's reason added; a point still counts only if the answer itself states it.

**Without a Jev key**, the user's own AI (Claude, ChatGPT or Gemini) marks each rubric point as met or not, with the same rules.

The app adds up the weights of the met points:

| Share of points met | Grade |
|---|---|
| all | Easy |
| 75% or more | Good |
| 50% or more | Hard |
| less than 50% | Again |

If the answer says something wrong, the grade is at most Hard.

## Study settings (Settings page)

- **Maximum number of cards** (5 to 40; a limit, not a target) and **level of detail** (Basic, Standard, Detailed) change the prompt for new decks only (`lib/cards.ts`).
- **New cards per day** and **reviews per day** apply to each deck. A day starts at midnight in the user's time zone (saved from the browser). The study page shows overdue reviews first, then new cards, within what is left of each limit (`lib/queries.ts`, `lib/day.ts`).

## Phase 2: confidence, voice, weak topics

- **Confidence:** before each answer the learner picks "I do not know", "Not sure", "Sure" or "Very sure" (required). It is saved in `reviews.confidence_before`. The result shows a note when the learner was sure but wrong, or not sure but right. It does not change the schedule.
- **Voice:** the Speak button (`components/SpeakButton.tsx`) uses the browser's Web Speech API (Chrome, Edge, Safari; hidden in browsers without it). Speech becomes text in the answer box; the learner can change it before sending. Answers that used speech are saved with `answer_mode = 'voice'`. In Chrome the browser sends the audio to its own speech service.
- **Weak topics:** `/decks/[id]/topics` (`lib/topics.ts`) shows the share of Good or Easy answers for each topic; below 70% is weak. It also shows how often the learner was sure but wrong. **Practice weak topics** opens `/study/[id]?practice=weak`: up to 20 cards from weak topics, most missed first, outside the daily limits (answers still update each card's schedule).

## Question formats

| Format (`cards.kind`) | The learner | Graded by (with a Jev key: always Jev; without one:) |
|---|---|---|
| Written answer (`open`) | writes 1-4 sentences or speaks | Jev, or the user's AI, against the rubric |
| True or false (`tf`) | taps True or False | the app, instantly (`lib/objective.ts`) |
| Multiple choice (`mcq`) | picks 1 of 4 options | the app, instantly |
| Select all that apply (`multi`) | picks 2+ of 4-5 options | the app: exact = Good, only right picks but some missing = Hard, any wrong pick = Again |
| Fill in the blank (`cloze`) | writes 1-3 words | the app: accepted answers, singular/plural, one typo in words of 5+ letters |

**With a Jev key**, quick answers go to Jev too (`jevJudgeQuick` in `lib/jev.ts`). The answer key is in the state, and Jev answers yes/no questions: true/false and multiple choice get one question ("Is the chosen option correct?"); select all gets one question for each option ("Did the learner handle this option correctly?"), so partly correct still gives Hard; fill in the blank gets one question ("Does the answer mean the same as an accepted answer?"), so a synonym can count. A probability of 0.5 or more is yes. If Jev fails, the app shows an error and the learner tries again (no fallback). The feedback text is the card's explanation.

A right quick answer is Good, or Easy when the learner chose "Very sure". The share of each format is set in Settings ("Question types", must total 100%); the AI gets the counts for a full deck (`mixCounts` in `lib/cards.ts`) and keeps about the same shares when it makes fewer cards. Correct answers stay on the server until the learner answers. Appeals are possible for written answers and wrong fill-in-the-blank answers (the grader checks if the word means the same).

## Study sessions (save progress)

- A study session keeps its list of cards, the cards that are done (with grades), the current card and the unsent answers (table `study_sessions`, migration 005).
- The browser starts a session on the first real visit (`POST /api/sessions`). The page itself only reads, so a prefetch never starts one.
- The current card and the unsent answers are saved 0.8 s after a change (`PATCH /api/sessions/[id]`). An answer marks its card done (`/api/reviews` with `sessionId`).
- When the learner comes back on the same day, the study page continues the newest session that has cards to do. A new day starts a new session.
- The cards are a carousel: **Previous** / **Later** buttons, swipe left or right on a phone, ← and → keys, and dots to jump to a card. A card is never skipped: it stays until the learner answers it. After an answer, **Next card** goes to the next card that is not done.

## Phase 3: teach it back, boss battle

- **Teach it back** (`/decks/[id]/teach`): the learner picks a topic (weak topics first). The user's AI plays a confused student and asks one short question in each turn. It gets the topic's cards (questions, rubric points, model answers) as its only facts. The learner can send up to 12 messages (`lib/teach.ts`), then selects **Finish and get feedback**: the AI lists the points explained well, the points missed and the wrong statements. Needs an AI key. Nothing is saved.
- **Boss battle** (`/decks/[id]/boss`): the boss uses the 10 weakest cards (`lib/boss.ts`: most "Again" grades, then most misses, then the lowest FSRS stability; unanswered cards fill the rest). Boss health = number of cards. A right answer (Good or Easy) takes 1 health. "Again" costs 1 of 3 lives. "Hard" does no damage and costs no life. A missed card comes back at the end of the line. XP: 10 for each hit, +5 for each step of a combo, +5 for Easy, +25 for each life left at the win. Medal: gold (3 lives left), silver (2), bronze (1). The best score is kept in the browser only. Answers go through `/api/reviews`, so they update the schedule. Without a Jev or AI key, the boss uses only quick questions.

## Manual testing

See [testing/README.md](testing/README.md). Reports go in `testing/results/` (copy `_TEMPLATE.md`).

## Chapter files: PDF, DOCX, TXT, MD

- **PDF** goes to the AI as a file. Cards point to a page (`source_page`), and the study page shows that page (pdf.js).
- **DOCX, TXT and MD**: the browser reads the text (DOCX with `mammoth`), checks it (at least 50 words, at most 600,000 characters) and uploads it as a `.txt` file to the same storage bucket. `decks.source_type` is `text` (migration 006).
- The text is split into numbered parts of about 350 words (`splitParts` in `lib/parts.ts`; the browser and the server use the same function). The AI gets the text with "[Part 1]", "[Part 2]" … markers and uses the part number as `source_page`. The study page shows **Show part N of the chapter**, with the text of that part.
- Pictures and tables in a DOCX are not read. For a scan or a file with many pictures, use PDF.

## What the cards test

The rules are in `systemPrompt` in `lib/cards.ts`. They apply to every file type.

- Cards test transferable concepts, mental models and decisions, not trivia about the source. Scenario, "why" and trade-off questions come first, in every format.
- Advice becomes a direct action or scenario question. Analogies, stories, examples and code are teaching aids: the card asks about the rule behind them.
- A card never refers to its source ("the speaker said", "according to the text"). `mentionsSource` finds such texts, and the small edit pass (the same one that shortens long sentences) rewrites them. This check never fails a deck. `source_quote` stays an exact quote.
- The number of cards is a limit. A short file gives fewer cards. A file with no concept to test gives no cards, and the app shows a message.
