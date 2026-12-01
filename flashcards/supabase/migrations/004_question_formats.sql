-- Question formats: written answer, true/false, multiple choice, select all that apply, fill in the blank.
alter table public.cards
  add column kind text not null default 'open' check (kind in ('open', 'tf', 'mcq', 'multi', 'cloze')),
  add column options jsonb not null default '[]',
  add column correct jsonb not null default '[]',
  add column accepted_answers jsonb not null default '[]',
  add column explanation text;

-- The share of each format (percent) that the AI makes for new decks.
alter table public.user_settings
  add column question_mix jsonb not null default '{"open": 50, "mcq": 25, "tf": 15, "multi": 10, "cloze": 0}';

-- Quick formats are checked by the app itself ("auto"). "chosen" keeps the option numbers the learner picked.
alter table public.reviews add column chosen jsonb;
alter table public.reviews drop constraint reviews_grader_check;
alter table public.reviews add constraint reviews_grader_check check (grader in ('jev', 'claude', 'openai', 'gemini', 'auto'));
