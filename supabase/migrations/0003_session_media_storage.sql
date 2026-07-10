-- ============================================================
-- ANRI Voice — session media storage
-- Public bucket for session photos/videos.
--   • Anyone (anon) can UPLOAD (insert).
--   • Everyone can VIEW (public read).
-- ============================================================

-- Create a public storage bucket with a 500 MB per-file limit.
-- NOTE: also raise the project-wide limit in Supabase → Storage → Settings
-- ("Upload file size limit"), which caps every bucket regardless of this value.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'session-media',
  'session-media',
  true,
  524288000, -- 500 MB
  array[
    'image/jpeg','image/png','image/gif','image/webp','image/avif','image/heic','image/bmp',
    'video/mp4','video/webm','video/quicktime','video/ogg','video/x-msvideo','video/x-matroska'
  ]
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Anyone may upload into the bucket.
drop policy if exists "Anyone can upload session media" on storage.objects;
create policy "Anyone can upload session media"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'session-media');

-- Anyone may view the media (public gallery).
drop policy if exists "Public can view session media" on storage.objects;
create policy "Public can view session media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'session-media');

-- Note: no UPDATE/DELETE policies -> uploaded media cannot be modified or
-- removed by the public. Admins can manage files from the Supabase dashboard.
