# DevTrack AI — Architecture & Folder Structure

## Overview

Production SaaS for developer productivity and career tracking.  
**Stack:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Shadcn UI, Supabase, Recharts.  
**Deploy:** Vercel only. **AI:** Free HuggingFace inference only.

---

## Folder Structure

```
DevTrack-AI/
├── app/
│   ├── (auth)/                    # Auth layout group
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/               # Protected dashboard layout
│   │   ├── layout.tsx             # Sidebar + theme provider
│   │   ├── page.tsx               # Dashboard home
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── applications/
│   │   │   └── page.tsx
│   │   ├── logs/
│   │   │   └── page.tsx
│   │   └── insights/
│   │       └── page.tsx
│   ├── api/
│   │   └── ai/
│   │       └── insights/
│   │           └── route.ts       # HuggingFace inference
│   ├── layout.tsx                 # Root layout
│   ├── loading.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   └── globals.css
├── components/
│   ├── ui/                        # Shadcn components
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   └── theme-toggle.tsx
│   ├── dashboard/
│   │   ├── stats-cards.tsx
│   │   ├── productivity-chart.tsx
│   │   └── skill-progress-chart.tsx
│   ├── projects/
│   ├── skills/
│   ├── applications/
│   ├── logs/
│   └── insights/
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser client
│   │   ├── server.ts              # Server client
│   │   └── middleware.ts          # Auth refresh
│   ├── validations/
│   │   ├── project.ts
│   │   ├── skill.ts
│   │   ├── application.ts
│   │   └── daily-log.ts
│   ├── utils.ts
│   └── constants.ts
├── types/
│   └── database.ts                # DB types (from Supabase gen or manual)
├── hooks/
│   └── use-user.ts
├── middleware.ts                  # Route protection
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── .env.example
├── .env.local                     # Gitignored
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Data Model (Summary)

| Table        | Purpose |
|-------------|---------|
| `users`     | Supabase Auth (we use `auth.users`; app tables reference `id`) |
| `profiles`  | Optional: display_name, avatar_url (extends auth.users) |
| `projects`  | title, description, tech_stack[], status, github_link, live_link, user_id |
| `skills`    | name, progress_pct, deadline, user_id |
| `applications` | company, position, status, notes, date_applied, user_id |
| `daily_logs` | user_id, log_date, hours_studied, problems_solved, notes |

All app tables: `user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE`, RLS enabled.

---

## Feature Build Order

1. **Scaffold** — Next.js, Tailwind, Shadcn, Supabase client/server/middleware
2. **Auth** — Email/password, session, middleware, protected dashboard
3. **Dashboard** — Stats (projects, applications, skill progress, weekly score), Recharts
4. **Projects** — CRUD, status filter, Zod + RHF
5. **Skills** — Add skill, progress %, deadline, progress bar
6. **Applications** — CRUD, status, notes, date
7. **Daily Logs** — Log day, hours, problems, notes; feed productivity score
8. **AI Insights** — Server route → HuggingFace free inference, insights from user data

---

## Key Decisions

- **Auth:** Supabase Auth only; no custom users table; app tables use `auth.uid()` for RLS.
- **Productivity score:** Derived from `daily_logs` (e.g. weekly hours + problems); computed in Server Components or server actions.
- **AI:** Single server-side route `/api/ai/insights`; free HuggingFace inference API only; no OpenAI.
- **Forms:** Zod schemas in `lib/validations`, React Hook Form for all forms.
- **Styling:** Tailwind + Shadcn; dark/light via next-themes (or Shadcn theme).
- **Vercel:** No server-side only Node APIs; use Server Actions + Route Handlers compatible with serverless.

---

## Next Steps After Confirmation

1. Generate full Supabase SQL schema (tables, RLS, indexes).
2. Add `.env.example` with required variables.
3. Scaffold app (Next.js, Tailwind, Shadcn, Supabase).
4. Implement features in the order above.

Please confirm this structure and the feature order before we proceed to SQL schema and implementation.
