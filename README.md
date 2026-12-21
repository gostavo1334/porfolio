# Tem Limheang — Developer Portfolio

A dark-slate developer portfolio for **Tem Limheang** (Full-Stack & Automation Engineer) built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, featuring a password-protected **`/admin` dashboard** for managing content and uploading project screenshots.

## Features

- **Public Portfolio (`/`)**
  - **Hero & Sticky Navigation:** Positioning summary, live project/skill counters, and single-row responsive navigation.
  - **Live Projects Grid:** Showcases deployed web apps and dashboards with browser-frame previews (or uploaded screenshots), tech stack tags, highlights, and direct live links.
  - **Automation Spotlight:** Full-width 3-stage pipeline highlight for the Python Telegram Auto-Report Bot (`Order API → Python Pivot Builder → Telegram Groups`).
  - **Experience & Education:** Chronological work history, university/institute degrees, certifications & awards, and languages.
  - **Technical Skills:** 4-pillar grid covering Software Dev, Python Automation, System Design & Data, and Hosting.
  - **Contact Footer:** Direct GitHub and email links.
- **Protected Admin Dashboard (`/admin`)**
  - Hidden from the public navigation bar and gated by server-side authentication (`HttpOnly`, `SameSite=Lax` HMAC-signed session cookie).
  - Full CRUD across 3 tabs: **Projects** (including PNG/JPEG/WebP screenshot upload up to 5 MB with magic-byte validation), **Technical Skills**, and **Experience & Education**.
  - Changes sync immediately to the live portfolio (`force-dynamic`).
- **Dual-Mode Storage**
  - **Local mode (default):** Saves content to `data/portfolio.json` and uploaded images to `public/uploads/` (served via `/api/uploads/[filename]`), seeded automatically from `src/data/portfolio.ts`.
  - **Supabase mode (production / Vercel):** Automatically activates when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, storing content in Postgres (`public.portfolio_content`) and screenshots in Supabase Storage (`project-images` bucket).

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (dark slate design tokens in `src/app/globals.css`)
- **Storage (optional for cloud):** Supabase Postgres + Supabase Storage
- **Hosting:** Vercel-ready

## Getting Started (Local Development)

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and set an admin password:

   ```bash
   cp .env.example .env.local
   ```

   At minimum, set `ADMIN_PASSWORD` in `.env.local` to sign into `/admin`. Leave the Supabase variables blank to use local JSON + local file uploads.

3. **Run the development server**

   ```bash
   npm run dev
   ```

   - Public portfolio: [http://localhost:3000](http://localhost:3000)
   - Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Yes (for `/admin`) | Password used to sign into `/admin`. |
| `ADMIN_SESSION_SECRET` | Recommended | Random 32+ character secret for signing admin session cookies (falls back to a hash of `ADMIN_PASSWORD` if omitted). |
| `SUPABASE_URL` | For Vercel/cloud persistence | Your Supabase project URL (`https://<project-ref>.supabase.co`). |
| `SUPABASE_SERVICE_ROLE_KEY` | For Vercel/cloud persistence | Supabase service role key (server-side only; never expose to the client). |

## Deploying to Vercel (with Supabase Persistence)

Because Vercel's serverless filesystem is ephemeral, enable Supabase persistence before using `/admin` in production:

1. Open your Supabase project's **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql) once. This creates:
   - The `public.portfolio_content` table with Row Level Security (RLS) enabled.
   - The public `project-images` storage bucket (PNG, JPEG, WebP up to 5 MB) with public read access.
2. Push this repository to GitHub and import it into Vercel (or deploy with the Vercel CLI).
3. In **Vercel → Project Settings → Environment Variables**, add:
   - `ADMIN_PASSWORD`
   - `ADMIN_SESSION_SECRET`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Redeploy—the `/admin` header badge will switch from `Local JSON` to `Supabase`.

## Scripts

```bash
npm run dev     # Start local development server
npm run build   # Build production bundle
npm run start   # Run production server
npm run lint    # Run ESLint
```

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── page.tsx                     # Public portfolio page (dynamic)
│   │   ├── admin/page.tsx               # Server-gated admin dashboard route
│   │   └── api/
│   │       ├── admin/                   # login, logout, session, content CRUD, image upload
│   │       └── uploads/[filename]/      # Local uploaded screenshot delivery
│   ├── components/
│   │   ├── Navbar.tsx, Hero.tsx, ProjectsSection.tsx, ProjectPreview.tsx,
│   │   ├── AutomationSpotlight.tsx, ExperienceSection.tsx, SkillsSection.tsx, ContactFooter.tsx
│   │   └── admin/                       # AdminLogin, AdminDashboard, ProjectsEditor, SkillsEditor, ExperienceEditor
│   ├── data/portfolio.ts                # Default typed portfolio seed data
│   └── lib/
│       ├── admin-auth.ts                # Password verification & HMAC cookie helpers
│       └── portfolio-store.ts           # Dual-mode (Local JSON / Supabase) store
├── supabase/schema.sql                  # Supabase table, RLS, and storage bucket setup
└── .env.example                         # Environment variable template
```
