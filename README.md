# Creatively — Web App v7

> Where creative work gets done. Africa's creative talent marketplace — AI-powered matching, dark editorial design, full applicant pipeline.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Syne + DM Sans + DM Mono · Hugging Face AI

---

## Getting started

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## AI Features (Hugging Face)

Get a free API key at **https://huggingface.co/settings/tokens**, then add it to `.env.local`:

```env
HF_API_KEY=your_huggingface_api_key_here
```

### What the AI does
| Feature | Where | Model |
|---------|-------|-------|
| Job–profile match score | Job detail page (creatives) | Mistral-7B-Instruct |
| Brief analysis & suggestions | Post a job — step 3 | Mistral-7B-Instruct |
| Discipline classification | Signup flow | BART-large-MNLI |

All AI calls go through `/api/ai/*` server-side routes. AI output is **never trusted directly** — every response is validated and sanitised before use.

---

## Architecture

```
src/
├── app/
│   ├── api/ai/          # Server-side AI routes (HF calls live here only)
│   │   ├── match/       # Job ↔ profile match
│   │   ├── analyse-brief/  # Brief quality analysis
│   │   └── classify/    # Discipline classification
│   ├── jobs/            # Job feed + detail
│   ├── explore/         # Talent browse + detail
│   ├── applications/    # Creative pipeline tracker
│   ├── brand/           # Brand dashboard + kanban
│   ├── messages/        # Messaging
│   ├── profile/         # Profile + edit
│   ├── post-job/        # Job posting (3-step wizard)
│   ├── saved/           # Saved jobs
│   ├── notifications/   # Role-aware notifications
│   └── auth/            # Login + signup (3-step onboarding)
├── components/
│   ├── layout/AppShell  # Role-split sidebar — single nav config per role
│   ├── jobs/JobCard     # Urgency signals, applicant count, DM Mono rates
│   ├── explore/TalentCard
│   └── ui/              # AIMatchPanel, AIBriefAnalyser, LiveTicker, AnimatedBookmark, ApplyButton
├── context/
│   ├── UserContext      # Role, name, location, discipline — persisted to localStorage
│   ├── ApplicationsContext  # Creative pipeline — seeded + persisted
│   └── BrandListingsContext # Brand jobs + applicants — ALL fields saved, persisted
├── hooks/
│   ├── useAIMatch       # Triggers HF match on job detail open
│   ├── useAIBrief       # On-demand brief analysis
│   ├── useSavedJobs     # localStorage, SSR-safe
│   └── useLocalStorage  # Base hook — hydrates in useEffect (no SSR flash)
├── lib/
│   ├── data.ts          # All seed data + urgency signals
│   └── huggingface.ts   # HF service layer (server-side only)
└── types/index.ts       # Single source of truth — UserRole defined once
```

---

## Bugs fixed in v7

| # | Issue | Fix |
|---|-------|-----|
| 1 | `BrandListingsContext` not persisting | Added `localStorage.setItem` on every mutation |
| 2 | `addListing` dropped description/requirements/usageRights | All fields now passed and saved |
| 3 | `userDiscipline` SSR mismatch | Moved to `useEffect` in jobs page |
| 4 | `UserRole` defined twice | Removed from `UserContext`, imported from `types/index.ts` |
| 5 | Nav arrays duplicated (5 arrays for 2 navs) | Single config per role, mobile derives from it |
| 6 | `useLocalStorage` SSR hydration flash | Start with `initialValue`, hydrate in `useEffect` |
| 7 | Post-job dropped 3 of 9 fields | `addListing` now accepts and saves all fields |
| 8 | `BrandListingsProvider` blocked render before hydration | Returns `null` until hydrated |

---

## Design system

| Token | Value | Usage |
|-------|-------|-------|
| `--font-display` | Syne 700/800 | All headings, card titles, brand initials |
| `--font-sans`    | DM Sans 300–600 | Body text, labels, nav, buttons |
| `--font-mono`    | DM Mono 400/500 | Rates, timestamps, counts, stats |
| `--c-purple`     | `#534AB7` | Primary brand, CTA buttons |
| `--c-urgent`     | `#E63535` | Urgency badges, closing signals |
| `--c-live`       | `#2EC090` | Live/new signals, availability |

All colours live in `globals.css` as CSS custom properties and mirrored in `tailwind.config.ts`. No raw hex strings in components.

---

## Connect to Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Add to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
3. `npm install @supabase/supabase-js`
4. Replace `src/lib/data.ts` exports with Supabase queries
5. Replace Context providers with Supabase real-time subscriptions

### Suggested tables
```sql
users (id, email, role, name, location, discipline, bio, day_rate, instagram, avatar_url)
jobs (id, brand_id, title, category, location, date, rate, duration, description, requirements, usage_rights, skills[], is_paid, is_remote, applicant_count, closing_at, urgency_level)
applications (id, job_id, user_id, status, applied_at)
saved_jobs (id, user_id, job_id)
conversations (id, creative_id, brand_id, job_id)
messages (id, conversation_id, sender_id, text, created_at)
```

---

## Deploy to Vercel (free)

```bash
# 1. Push to GitHub
# 2. Connect repo at vercel.com/new
# 3. Add env vars (HF_API_KEY, Supabase keys) in Vercel dashboard
# 4. Deploy — auto-deploys on every push
```

Built in South Africa 🇿🇦
