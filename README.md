# DevTrack AI

Developer productivity & career tracking SaaS. Built with Next.js 14, TypeScript, Tailwind CSS, Shadcn UI, and Supabase. Deploys on Vercel.

---

## What you need to do (your side)

| Step | What to do |
|------|------------|
| **1. Supabase** | Create a free project at [supabase.com](https://supabase.com). In **SQL Editor**, run the entire file `supabase/migrations/001_initial_schema.sql`. In **Project Settings → API**, copy the **Project URL** and **anon** (or publishable) key. |
| **2. Env vars** | Create `.env.local` (see `.env.example`). Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Optional: set `HUGGINGFACE_API_KEY` for AI Insights (free token at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)). |
| **3. Run** | `npm install` then `npm run dev`. Open [http://localhost:3000](http://localhost:3000), sign up, and use the app. |
| **4. Deploy** | Connect the repo to [Vercel](https://vercel.com), add the same env vars in the project settings, and deploy. |

That’s it. No paid services required.

---

## Setup (detailed)

1. **Install**
   ```bash
   npm install
   ```

2. **Supabase**
   - Create a project at [supabase.com](https://supabase.com) (free tier).
   - In the **SQL Editor**, run the full migration: `supabase/migrations/001_initial_schema.sql`.
   - In **Project Settings → API**, copy the **Project URL** and **anon** (or publishable) key.

3. **Environment**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL  
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/publishable key  
   - `HUGGINGFACE_API_KEY` — (optional) for AI Insights; get a free token at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)

4. **Run**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000). Sign up, then use the dashboard.

---

## Features

- **Auth** — Email/password (Supabase), protected routes, session refresh.
- **Dashboard** — Weekly productivity score, projects/applications/skills stats, Recharts (weekly productivity + skill progress).
- **Projects** — CRUD, tech stack, status (Building/Completed/Paused), GitHub/live links, filter by status.
- **Skills** — Add/edit/delete, progress %, deadline, progress bar.
- **Job applications** — CRUD, company/position/status (Applied/Interview/Rejected/Offer), notes, date applied, filter by status.
- **Daily logs** — Log hours studied, problems solved, notes per day; one entry per day; feeds dashboard productivity chart.
- **AI Insights** — Free HuggingFace model generates a short productivity tip from your data (requires `HUGGINGFACE_API_KEY`).

---

## Tech stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn UI, Supabase (Postgres + Auth), Recharts, Zod, React Hook Form. Deploy: Vercel. AI: HuggingFace free inference only.