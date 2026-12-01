-- How many cards the AI makes, how detailed they are, and the daily study limits (for each deck).
alter table public.user_settings
  add column card_count int not null default 20 check (card_count between 5 and 40),
  add column card_detail text not null default 'standard' check (card_detail in ('basic', 'standard', 'detailed')),
  add column new_per_day int not null default 20 check (new_per_day between 0 and 500),
  add column reviews_per_day int not null default 100 check (reviews_per_day between 0 and 2000),
  add column time_zone text not null default 'UTC';
