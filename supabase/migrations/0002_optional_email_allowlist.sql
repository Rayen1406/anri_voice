-- ============================================================
-- OPTIONAL — restrict dashboard reads to specific admin emails.
-- Run this migration only if you want to limit SELECT access to
-- an explicit allowlist instead of every authenticated user.
-- ============================================================

drop policy if exists "Authenticated users can read feedback" on public.feedback;

create policy "Admins can read feedback"
  on public.feedback
  for select
  to authenticated
  using (
    (auth.jwt() ->> 'email') in (
      'admin@anri.org'
      -- , 'second-admin@anri.org'
    )
  );
