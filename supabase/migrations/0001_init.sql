-- ============================================================
-- ANRI Voice — initial schema
-- Anonymous feedback table with row-level security.
-- ============================================================

create extension if not exists "pgcrypto";

create table if not exists public.feedback (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  rating      integer not null check (rating between 1 and 5),
  category    text not null,
  message     text not null check (char_length(message) between 20 and 2000),
  nickname    text check (nickname is null or char_length(nickname) <= 30),
  recommend   boolean not null
);

comment on table public.feedback is 'Anonymous feedback submissions from ANRI students.';

-- Helpful indexes for the admin dashboard.
create index if not exists feedback_created_at_idx on public.feedback (created_at desc);
create index if not exists feedback_category_idx  on public.feedback (category);
create index if not exists feedback_rating_idx    on public.feedback (rating);

-- ------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------
alter table public.feedback enable row level security;

-- Anyone (anon + authenticated) may INSERT feedback.
drop policy if exists "Anyone can submit feedback" on public.feedback;
create policy "Anyone can submit feedback"
  on public.feedback
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated admins may SELECT feedback.
drop policy if exists "Authenticated users can read feedback" on public.feedback;
create policy "Authenticated users can read feedback"
  on public.feedback
  for select
  to authenticated
  using (true);

-- No UPDATE or DELETE policies -> those operations are denied for everyone
-- (feedback is immutable once submitted).
