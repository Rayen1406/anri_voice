# ANRI Voice — Go-Live Checklist

Follow these in order. Steps 1–6 get it running locally; 7–8 put it online.

## 1. Clean install dependencies
- [ ] In Finder, delete the existing `node_modules` folder inside `Feedback` (it's a partial leftover from setup).
- [ ] Open a terminal in the project folder and run:
  ```bash
  npm install
  ```

## 2. Create a Supabase project
- [ ] Go to https://supabase.com and create a new project (free tier is fine).
- [ ] Wait for it to finish provisioning.

## 3. Add your Supabase keys
- [ ] In Supabase: **Project Settings → API**, copy the **Project URL** and the **anon public** key.
- [ ] In the project folder, copy `.env.example` to `.env`:
  ```bash
  cp .env.example .env
  ```
- [ ] Paste your values into `.env`:
  ```
  VITE_SUPABASE_URL=https://your-project-ref.supabase.co
  VITE_SUPABASE_ANON_KEY=your-anon-public-key
  ```

## 4. Create the database table (fixes the "table not found" error)
- [ ] In Supabase: **SQL Editor → New query**.
- [ ] Paste the full contents of `supabase/migrations/0001_init.sql` and click **Run**.

## 5. Enable the session gallery storage
- [ ] In the **SQL Editor**, paste the contents of `supabase/migrations/0003_session_media_storage.sql` and click **Run**.
- [ ] (This creates the public `session-media` bucket so photos/videos can be uploaded and viewed.)
- [ ] In **Storage → Settings**, raise the **"Upload file size limit"** to at least **500 MB** (the free tier defaults to 50 MB, which caps every bucket).
- [ ] Run `supabase/migrations/0004_media_likes.sql` to enable Instagram-style likes on gallery media.

## 6. Create your admin login
- [ ] In Supabase: **Authentication → Users → Add user**. Enter an email + password and check "Auto Confirm User".
- [ ] (Recommended) **Authentication → Providers → Email**: turn OFF public sign-ups so only invited admins exist.
- [ ] Run the app locally:
  ```bash
  npm run dev
  ```
- [ ] Open http://localhost:5173 — submit a test feedback, upload to the gallery, and sign in at `/admin/login`.

## 7. Push to GitHub
- [ ] Create a new GitHub repo and push this project to it.
  ```bash
  git init && git add . && git commit -m "ANRI Voice"
  git branch -M main
  git remote add origin https://github.com/<you>/<repo>.git
  git push -u origin main
  ```

## 8. Deploy on Netlify
- [ ] Go to https://netlify.com → **Add new site → Import an existing project** → pick your repo.
- [ ] Build settings auto-detect from `netlify.toml` (`npm run build`, publish `dist`).
- [ ] Under **Site settings → Environment variables**, add:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
- [ ] Click **Deploy**. Your site is live 🎉

---

### Optional
- [ ] Restrict dashboard reads to specific admin emails: edit and run `supabase/migrations/0002_optional_email_allowlist.sql`.
- [ ] Edit the session list in `src/utils/constants.ts` (`SESSIONS`) + labels in `src/locales/{en,fr,ar}.json`.
- [ ] Adjust any wording in the three `src/locales/*.json` files.
