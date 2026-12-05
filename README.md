# ExamCoach (engingeng)

Cambridge-informed EAP study app: syllabus (288 sessions), SRS vocab, timed speaking, long MNC meeting conversations, and C1 workplace writing. Local-first UI, production DB on **PostgreSQL** (Vercel-ready).

## Stack

Next.js 14 · TypeScript · Tailwind · Prisma 5 · PostgreSQL · Capacitor (Android APK)

## Quick start (local)

```bash
# Postgres required (Homebrew example)
# brew services start postgresql@16
# createdb examcoach

cp .env.example .env
# edit DATABASE_URL if needed

pnpm install
pnpm db:push
pnpm db:seed
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Vercel (manual deploy)

1. Create a free Postgres DB ([Neon](https://neon.tech), Vercel Postgres, or Supabase).
2. In Vercel project → **Settings → Environment Variables**:
   - `DATABASE_URL` = your Postgres URL (`?sslmode=require` for Neon/Supabase)
   - `NEXT_PUBLIC_APP_URL` = `https://YOUR-PROJECT.vercel.app`
3. Import this GitHub repo / deploy. Build uses `prisma generate && next build` (`vercel.json`).
4. **One-time seed** against production (from your machine):

```bash
DATABASE_URL="postgresql://...sslmode=require" pnpm db:push
DATABASE_URL="postgresql://...sslmode=require" pnpm db:seed
```

5. Open the Vercel URL. On Android Chrome: **Add to Home Screen** (PWA) or install the APK below.

SQLite is **not** used in production — Vercel’s filesystem is ephemeral.

## Android APK

Capacitor wraps the **deployed HTTPS URL** (not localhost).

```bash
# after Vercel is live — set the real URL
export CAPACITOR_SERVER_URL="https://YOUR-PROJECT.vercel.app"
pnpm apk:sync
pnpm apk:debug
```

Debug APK output:

`android/app/build/outputs/apk/debug/app-debug.apk`

Also copied to `releases/ExamCoach-debug.apk` when using `pnpm apk:debug`.

Install on phone: enable **Install unknown apps**, transfer the APK, open it.

Rebuild the APK whenever `CAPACITOR_SERVER_URL` changes.

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` | Production build |
| `pnpm start` | Run production server |
| `pnpm db:push` | Sync Prisma schema |
| `pnpm db:seed` | Seed syllabus + SRS |
| `pnpm apk:sync` | Capacitor sync Android |
| `pnpm apk:debug` | Assemble debug APK |

## Study guide

- PDF: [`docs/ExamCoach-Panduan-Kuliah.pdf`](docs/ExamCoach-Panduan-Kuliah.pdf)
- Sources / licenses: [`SOURCES.md`](SOURCES.md)

## Language policy

UI and learning content are English. Indonesian appears only on vocab card backs.
