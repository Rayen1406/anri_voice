-- ============================================================
-- ANRI Voice — media likes (Instagram-style hearts)
-- One global like count per media file. Anonymous, low-stakes:
-- each browser remembers what it liked locally; the count lives here.
-- ============================================================

create table if not exists public.media_likes (
  path       text primary key,
  likes      integer not null default 0 check (likes >= 0),
  updated_at timestamptz not null default now()
);

alter table public.media_likes enable row level security;

-- Everyone can read like counts.
drop policy if exists "Anyone can read media likes" on public.media_likes;
create policy "Anyone can read media likes"
  on public.media_likes
  for select
  to anon, authenticated
  using (true);

-- Writes go exclusively through the SECURITY DEFINER function below,
-- so no direct INSERT/UPDATE policies are needed.

create or replace function public.toggle_media_like(p_path text, p_liked boolean)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  insert into public.media_likes (path, likes)
    values (p_path, case when p_liked then 1 else 0 end)
  on conflict (path) do update
    set likes = greatest(
          public.media_likes.likes + (case when p_liked then 1 else -1 end),
          0
        ),
        updated_at = now()
  returning likes into v_count;
  return v_count;
end;
$$;

grant execute on function public.toggle_media_like(text, boolean) to anon, authenticated;
