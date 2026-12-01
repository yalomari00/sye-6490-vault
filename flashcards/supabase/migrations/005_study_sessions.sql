-- A study session keeps its cards, what is done, the current card and unsent answers, so the learner can leave and come back.
create table public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  deck_id uuid not null references public.decks on delete cascade,
  mode text not null default 'due' check (mode in ('due', 'weak')),
  card_ids jsonb not null,
  done jsonb not null default '{}',
  drafts jsonb not null default '{}',
  position int not null default 0,
  status text not null default 'active' check (status in ('active', 'finished')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index study_sessions_lookup_idx on public.study_sessions (user_id, deck_id, mode, status, created_at desc);
alter table public.study_sessions enable row level security;
create policy "own rows" on public.study_sessions for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
grant select, insert, update, delete on public.study_sessions to authenticated;
