-- AI flashcards: tables, row-level security and the private PDF bucket.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.

create table public.decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null,
  pdf_path text not null,
  page_count int not null,
  status text not null default 'generating' check (status in ('generating', 'ready', 'failed')),
  error text,
  created_at timestamptz not null default now()
);

create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  position int not null default 0,
  question text not null,
  rubric jsonb not null,
  model_answer text not null,
  topic text not null,
  source_page int,
  source_quote text,
  status text not null default 'draft' check (status in ('draft', 'approved', 'deleted')),
  created_at timestamptz not null default now()
);
create index cards_deck_idx on public.cards (deck_id, position);

create table public.card_state (
  card_id uuid primary key references public.cards on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  due timestamptz not null,
  fsrs jsonb not null
);
create index card_state_due_idx on public.card_state (user_id, due);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  card_id uuid not null references public.cards on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  answer_text text not null,
  answer_mode text not null default 'typed' check (answer_mode in ('typed', 'voice')),
  confidence_before int check (confidence_before between 1 and 4),
  grade text not null check (grade in ('again', 'hard', 'good', 'easy')),
  grader text not null check (grader in ('jev', 'claude')),
  grader_confidence real,
  met_points jsonb not null default '[]',
  missed_points jsonb not null default '[]',
  feedback text,
  prev_state jsonb,
  appealed boolean not null default false,
  created_at timestamptz not null default now()
);
create index reviews_card_idx on public.reviews (card_id, created_at desc);

create table public.appeals (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.reviews on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  reason text not null,
  decision text not null check (decision in ('kept', 'changed')),
  old_grade text not null,
  new_grade text not null,
  explanation text not null,
  created_at timestamptz not null default now()
);

-- New Supabase projects may not expose new tables to the API, so grant access explicitly.
grant select, insert, update, delete on public.decks, public.cards, public.card_state, public.reviews, public.appeals to authenticated;

-- Each person reads and writes only their own rows.
do $$
declare t text;
begin
  foreach t in array array['decks', 'cards', 'card_state', 'reviews', 'appeals'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "own rows" on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))',
      t
    );
  end loop;
end $$;

-- Private bucket for chapter PDFs. Files live under "<user id>/".
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pdfs', 'pdfs', false, 52428800, array['application/pdf']);

create policy "own pdfs: read" on storage.objects for select to authenticated
  using (bucket_id = 'pdfs' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "own pdfs: upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'pdfs' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "own pdfs: delete" on storage.objects for delete to authenticated
  using (bucket_id = 'pdfs' and (storage.foldername(name))[1] = (select auth.uid())::text);
