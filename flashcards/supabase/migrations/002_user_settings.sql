-- Each user's own AI choice and API keys. Keys are encrypted by the server (AES-256-GCM) before they are stored.
create table public.user_settings (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  card_provider text not null default 'claude' check (card_provider in ('claude', 'openai', 'gemini')),
  keys jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.user_settings enable row level security;
create policy "own rows" on public.user_settings for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
grant select, insert, update, delete on public.user_settings to authenticated;

-- Answers can now be graded by Jev or by the user's own AI.
alter table public.reviews drop constraint reviews_grader_check;
alter table public.reviews add constraint reviews_grader_check check (grader in ('jev', 'claude', 'openai', 'gemini'));
