# ANRI Voice

> Your anonymous feedback helps us improve.

A modern, production-ready anonymous feedback platform for the ANRI community.
Students submit honest feedback anonymously; administrators review it through a
clean, secure dashboard.

Built with React 19, Vite, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion,
React Router, React Hook Form, Zod, Supabase, Lucide, Recharts, and i18next.

Fully trilingual — **English, French and Arabic** (with automatic right-to-left
layout for Arabic) — plus a **session gallery** where anyone can drop photos and
videos from ANRI sessions.

---

## Features

- **Anonymous by design** — no accounts, no emails, no IP tracking for submitters.
- **Beautiful feedback form** — star rating, category, live-counting message field,
  recommendation toggle, optional nickname, respectful-content confirmation.
- **Delightful UX** — success animation, toast notifications, smooth transitions,
  skeleton loaders, and an error boundary.
- **Admin dashboard** — stat cards, three charts (ratings, category, monthly),
  a filterable/searchable table, and CSV export.
- **Trilingual (EN / FR / AR)** — browser-detected language, remembered per user,
  with full RTL layout for Arabic and an in-app language switcher.
- **Session gallery** — pick a session and drag-and-drop photos/videos into a
  public Supabase Storage bucket; browse in a grid, open a full-screen lightbox,
  download files, and like media Instagram-style. Sessions stay **locked until
  their start date**.
- **Content safety** — a multilingual profanity filter (EN / FR / AR / Tunisian
  derja, incl. Arabizi) blocks offensive feedback, plus a Terms & Conditions page
  users must accept before submitting.
- **Secure** — Supabase Row Level Security lets anyone insert but only
  authenticated admins read.
- **Polished** — light/dark mode, glassmorphism, gradients, fully responsive.
- **Accessible** — keyboard navigation, ARIA labels, focus-visible states.

---

## Tech stack

| Area        | Choice                                             |
| ----------- | -------------------------------------------------- |
| Framework   | React 19 + Vite 6 + TypeScript (strict)            |
| Styling     | Tailwind CSS + shadcn/ui (Radix primitives)        |
| Animation   | Framer Motion                                      |
| Routing     | React Router 7                                      |
| Forms       | React Hook Form + Zod                              |
| Backend     | Supabase (Postgres + Auth + RLS)                   |
| Charts      | Recharts                                           |
| Icons       | Lucide React                                       |
| Toasts      | Sonner                                             |
| i18n        | i18next + react-i18next (EN / FR / AR, RTL)        |
| Media       | Supabase Storage (public session-media bucket)     |
| Deployment  | Netlify                                            |

---

## Project structure

```
src/
  assets/          Static assets
  components/       Reusable components
    ui/             shadcn-style primitives (button, card, input, …)
  contexts/         Theme & Auth providers
  hooks/            useTheme, useAuth, useFeedback, useSessionMedia, useMediaQuery
  layouts/          RootLayout, AdminLayout
  lib/              supabase client, env, schema (Zod), i18n, utils (cn)
  locales/          en.json, fr.json, ar.json
  pages/            Home, Feedback, Gallery, ThankYou, NotFound, admin/*
  services/         feedback.service, media.service (typed Supabase helpers)
  types/            database, feedback & media types
  utils/            constants, stats, csv
supabase/
  migrations/       SQL schema + RLS policies
```

---

## Getting started (local)

Prerequisites: **Node 20+** (Node 22 recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env
#    then fill in your Supabase URL and anon key (see below)

# 3. Start the dev server
npm run dev
```

Open http://localhost:5173.

Useful scripts:

```bash
npm run dev        # start Vite dev server
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript only, no emit
npm run lint       # ESLint (if configured)
```

The app runs without Supabase configured — the form shows a helpful notice and
the dashboard shows empty states. Add credentials to enable real submissions.

---

## Supabase setup

1. Create a project at <https://supabase.com>.
2. In **Project Settings → API**, copy the **Project URL** and the
   **anon public** key into your `.env`:

   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

3. Run the schema. Open **SQL Editor** and run the contents of
   `supabase/migrations/0001_init.sql`. This creates the `feedback` table,
   indexes, enables RLS, and adds the policies:
   - **INSERT** — allowed for everyone (`anon` + `authenticated`).
   - **SELECT** — allowed only for `authenticated` users.
   - **UPDATE/DELETE** — denied for everyone (feedback is immutable).

   > Using the Supabase CLI instead? `supabase db push` will apply the
   > migrations in `supabase/migrations/`.

4. Create an admin user. Under **Authentication → Users → Add user**, create an
   email + password. That account can sign in at `/admin/login`.
   - Tip: disable public sign-ups under **Authentication → Providers → Email**
     so only invited admins exist.
   - Optional: to limit reads to specific emails, run
     `supabase/migrations/0002_optional_email_allowlist.sql` after editing the
     allowlisted addresses.

5. Enable the session gallery. In **SQL Editor**, run
   `supabase/migrations/0003_session_media_storage.sql`. This creates a public
   `session-media` storage bucket (500 MB per file, images + video only) and its
   policies:
   - **INSERT** — anyone can upload.
   - **SELECT** — public read (everyone can view the gallery).
   - **UPDATE/DELETE** — denied for the public; manage files from the Supabase
     Storage dashboard if needed.

6. Enable gallery likes. In the **SQL Editor**, run
   `supabase/migrations/0004_media_likes.sql`. This adds a `media_likes` table
   (public read) and a `toggle_media_like` function so anyone can like a photo or
   video (Instagram-style hearts). Each browser remembers what it liked locally.

That's it — submissions land in the dashboard, and session photos/videos (with
likes and in-app download) land in the gallery.

### Languages

The UI ships in **English, French and Arabic**. Language is auto-detected from the
browser, remembered in `localStorage`, and switchable from the globe icon in the
navbar. Arabic automatically switches the layout to right-to-left. Translations
live in `src/locales/{en,fr,ar}.json` — edit those files to adjust any copy.

### Sessions

The gallery's session list is a fixed array in `src/utils/constants.ts`
(`SESSIONS`). Add, remove or reorder entries there, and add a matching label under
`sessions.<id>` in each locale file.

---

## Deploying to Netlify

This repo includes `netlify.toml` with the correct build command, publish
directory, and SPA redirect.

**Option A — Git (recommended)**

1. Push this project to GitHub/GitLab.
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Build settings are auto-detected from `netlify.toml`
   (`npm run build` → publish `dist`).
4. Add environment variables under **Site settings → Environment variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy. The included redirect rule keeps client-side routes working.

**Option B — Netlify CLI**

```bash
npm i -g netlify-cli
netlify init         # link or create a site
netlify env:set VITE_SUPABASE_URL "https://your-project-ref.supabase.co"
netlify env:set VITE_SUPABASE_ANON_KEY "your-anon-public-key"
netlify deploy --build --prod
```

> Remember to add the anon key as an environment variable — never commit `.env`.
> The anon key is safe to expose in the browser; RLS is what protects your data.

---

## Security notes

- Only the **anon public** key is used client-side. Never ship the service-role key.
- Row Level Security enforces access at the database level, so even with the anon
  key, the public can only insert — never read — feedback.
- No personally identifying data is collected from submitters.

---

## License

MIT — free to use for the ANRI community and beyond.
