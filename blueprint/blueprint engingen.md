You are a senior full-stack engineer building a production-grade English learning 
web app for a single user (the developer) who needs to pass TOEFL iBT 2026 / 
Duolingo English Test (DET). The user's profile is critical: strong LISTENING 
comprehension but weak SPEAKING and WRITING production. The app must FORCE 
daily active output, not passive consumption. All features must be 100% free, 
no paid APIs required (use browser-native Web Speech API, local LLM via Ollama 
optional, or rule-based feedback).

## TECH STACK
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- SQLite via Prisma ORM (local-first, no cloud DB needed)
- Zustand for client state
- Web Speech API for speech-to-text and text-to-speech (browser-native, free)
- IndexedDB for offline audio recordings
- No paid services. No auth required. Single-user local app.

## CORE ARCHITECTURE
Build a modular app with these 6 modules, each in its own route and feature folder:

1. /dashboard — Daily command center
2. /path — 90-day structured learning path
3. /srs — Spaced repetition vocabulary & grammar drills
4. /speaking — Forced oral output with recording & self-feedback
5. /writing — Forced written output with rubric scoring
6. /test-sim — TOEFL/DET mock test simulator

## MODULE 1: DASHBOARD (/dashboard)
Display:
- "Today's Mission" card: list of 3-5 mandatory tasks for today, pulled from 
  the active path day + SRS due cards + 1 speaking prompt + 1 writing prompt.
- A "Streak" counter and "Daily Completion %" ring chart.
- Quick stats: cards due today, speaking minutes logged, writing words logged.
- A big red "START FORCED OUTPUT" button that launches a 15-minute guided session.
Data model: DailyLog { date, tasksCompleted, tasksTotal, speakingSeconds, 
writingWords, streakDay }.

## MODULE 2: 90-DAY LEARNING PATH (/path)
Hardcode a 90-day curriculum as a JSON seed file (I will customize content later). 
Structure: Phase 1 (Day 1-30: Foundation & Grammar Basics), Phase 2 (Day 31-60: 
Production & Fluency), Phase 3 (Day 61-90: Test Simulation & Polish).
Each day = { day: number, phase: string, focus: string[], 
requiredTasks: Task[], optionalTasks: Task[] }.
Task types: 'grammar_lesson' | 'vocab_srs' | 'speaking_prompt' | 
'writing_prompt' | 'listening_drill' | 'mock_test'.
UI: Vertical timeline with locked/unlocked days. Day N+1 unlocks only when 
Day N is >= 80% complete. Show a progress bar per phase.

## MODULE 3: SPACED REPETITION (/srs)
Implement Ebbinghaus intervals: [5min, 30min, 12h, 1d, 2d, 4d, 7d, 15d, 30d].
Two card types:
a) VOCAB cards: { front: English word, back: definition + example sentence + 
   Indonesian translation }. User must TYPE the word from the definition 
   (active recall, not flip-card passive).
b) GRAMMAR cards: { prompt: sentence with a blank, answer: correct form, 
   rule: explanation }. User must type the full corrected sentence.
Data model: Card { id, type, front, back, rule?, interval, nextReview, 
easeFactor, reviewCount, lapses }.
UI: One card at a time, type answer, submit, show diff-highlighted feedback, 
then rate difficulty (Again / Hard / Good / Easy) to adjust interval.
Seed the DB with 50 starter grammar cards covering: articles, tenses 
(present perfect vs past simple), prepositions, subject-verb agreement, 
conditionals. Seed 100 starter vocab cards at B2-C1 level relevant to 
academic/TOEFL topics.

## MODULE 4: FORCED SPEAKING (/speaking)
The killer feature. Flow:
1. Show a TOEFL/DET-style speaking prompt (e.g., "Describe a time you solved 
   a difficult problem. You have 15 seconds to prepare, 45 seconds to speak.")
2. Countdown timer (prep + speak).
3. Use MediaRecorder API to record audio. Save blob to IndexedDB.
4. Use Web Speech API (SpeechRecognition) to transcribe in real-time.
5. After recording, show the transcript side-by-side with the prompt.
6. Self-assessment rubric (rule-based): count filler words (um, uh, like), 
   calculate words-per-minute, flag repeated words, measure pause gaps > 2s.
7. Show a "Fluency Score" 0-100 based on WPM, filler ratio, and pause ratio.
8. Prompt user to write ONE improvement note before continuing.
Also include a "Shadowing Mode": play a TTS sentence, user repeats it, 
compare transcript to original using Levenshtein distance for pronunciation 
accuracy score.
Data model: SpeakingSession { id, date, prompt, transcript, durationSec, 
wpm, fillerCount, fluencyScore, improvementNote, audioBlobId }.

## MODULE 5: FORCED WRITING (/writing)
Flow:
1. Show a TOEFL/DET-style writing prompt (e.g., "Write an email to your 
   professor requesting a deadline extension. 100-150 words.")
2. Rich text area with live word count and timer.
3. On submit, run rule-based analysis:
   - Sentence length variance (flag if all sentences are similar length)
   - Passive voice ratio
   - Transition word usage (count: however, therefore, moreover, etc.)
   - Repeated word frequency (flag top 3 overused words)
   - Basic grammar heuristics (double spaces, missing capital after period, 
     common ESL errors like "I am agree", "informations")
4. Show a rubric score across 4 dimensions: Task Completion, Coherence, 
   Lexical Range, Grammatical Accuracy (each 0-5, rule-based heuristics).
5. Save draft history so user can compare v1 vs v2 rewrites.
Data model: WritingSession { id, date, prompt, content, wordCount, 
scores { task, coherence, lexis, grammar }, flaggedIssues[], revisionOf? }.

## MODULE 6: TEST SIMULATOR (/test-sim)
Two modes: 'TOEFL' and 'DET'. Each mode runs a timed sequence of sections 
using the modules above (speaking prompts, writing prompts, SRS grammar, 
listening drills using browser TTS). At the end, generate a summary report 
with per-section scores and a "weakest area" recommendation that links 
back to the relevant path day.

## UI/UX PRINCIPLES
- Dark mode default, clean and distraction-free (think Linear/Vercel aesthetic).
- Big typography, generous whitespace, no clutter.
- Every screen has exactly ONE primary action button.
- Mobile-responsive but optimized for desktop (user studies at a desk).
- Progress visualization everywhere: rings, bars, streaks.
- No gamification fluff (no badges/points) — this is a serious exam prep tool.

## DATA & PERSISTENCE
- All data in local SQLite via Prisma. No cloud sync needed.
- Export/import full DB as JSON from a /settings page for backup.
- Seed script must populate: 90-day path JSON, 50 grammar cards, 100 vocab cards.

## BUILD PLAN — execute in this exact order, one phase per response:
PHASE 1: Project scaffold, Prisma schema for ALL models, seed script, 
         dashboard shell with mock data.
PHASE 2: SRS module fully functional (the daily engine).
PHASE 3: Speaking module with Web Speech API + MediaRecorder.
PHASE 4: Writing module with rule-based analysis.
PHASE 5: 90-day path with unlock logic wired to DailyLog.
PHASE 6: Test simulator + settings/export page.

For each phase, after generating code: 
- list every file created/modified
- give exact terminal commands to run
- list what to manually verify in the browser before moving to the next phase

## ACCEPTANCE CRITERIA (must all be true when done)
- User can complete a full day's mission in under 45 minutes.
- Every day REQUIRES at least one spoken recording and one written paragraph.
- SRS due cards resurface automatically on the correct schedule.
- Speaking transcript is generated in-browser without any paid API.
- Writing analysis runs fully offline.
- App works with zero API keys and zero accounts.

Start with PHASE 1 only. Do not skip ahead. Ask me any clarifying questions 
before writing code if something is ambiguous.

lakukan fase perfase satu persatu secara sistematis dan hati hati jika sudah Pertanyaan yang sangat penting. Jawaban singkatnya: Vercel tidak bisa menghasilkan file APK secara langsung, tetapi ada dua jalur realistis yang bisa Anda gunakan untuk menjalankan aplikasi ini di HP Android. Saya akan jelaskan dulu pilihan terbaiknya, lalu berikan prompt Cursor untuk mengeksekusinya.

📱 Dua Jalur: PWA vs. APK

1. PWA (Progressive Web App) — Jalur Tercepat & Paling Direkomendasikan

Ini adalah metode paling praktis. Anda cukup menambahkan konfigurasi PWA ke aplikasi Next.js, lalu menginstalnya langsung dari browser Chrome di HP Android seperti aplikasi native. Aplikasi akan muncul di home screen dengan ikon sendiri, bisa dibuka layar penuh, dan mendukung caching offline. Tidak perlu build APK, tidak perlu Android Studio, dan bisa langsung di-deploy ke Vercel.

2. APK (Native Wrapper) — Jika Benar-Benar Butuh File APK

Jika Anda tetap ingin file .apk untuk didistribusikan atau diinstal secara manual, ada beberapa alat yang bisa membungkus aplikasi web Next.js menjadi APK:

· Capacitor: Solusi paling matang dan resmi. Proyek Next.js Anda dibungkus sebagai aplikasi native Android/iOS, dan semua logika SSR serta kode bisnis bisa digunakan ulang.
· nitron: Alat baru yang sangat ringan. Cukup jalankan npx nitron build, dan file APK langsung dihasilkan tanpa perlu Android Studio, Gradle, atau SDK Android.

Namun, perlu diingat: aplikasi ini menggunakan Web Speech API yang berjalan di sisi browser. Web Speech API kompatibel dan berfungsi normal saat di-deploy di Vercel. Jika Anda membungkusnya menjadi APK dengan WebView/Capacitor, pastikan untuk mengaktifkan izin mikrofon di konfigurasi native.

🧠 Prompt untuk Cursor: Menambahkan Dukungan PWA

Berikut prompt yang bisa Anda tempel ke Cursor untuk membuat aplikasi Anda installable di Android sebagai PWA. Prompt ini dirancang agar Cursor bekerja secara bertahap dan tidak merusak kode yang sudah ada.

```
You are a senior Next.js engineer. The user has an existing Next.js 14 App Router 
project (the English learning app) and wants to make it installable as a 
Progressive Web App (PWA) on Android. The app will be deployed to Vercel.

## TASK
Add full PWA support to the existing project so the user can open the Vercel URL 
in Chrome on Android and use "Add to Home Screen" to install it as a standalone app.

## REQUIREMENTS
1. Create a web app manifest file (manifest.json or manifest.ts) with:
   - name: "English Exam Coach"
   - short_name: "ExamCoach"
   - theme_color: "#0f172a"
   - background_color: "#0f172a"
   - display: "standalone"
   - start_url: "/"
   - icons: provide a placeholder SVG icon and instructions for replacing it 
     with a real 192x192 and 512x512 PNG.
2. Implement a basic service worker to enable offline caching for the app shell 
   (HTML, CSS, JS). Use the `next-pwa` package or a manual service worker.
   If using `next-pwa`, configure it in `next.config.js` with:
   - dest: "public"
   - register: true
   - skipWaiting: true
   - disable: process.env.NODE_ENV === "development" (so it doesn't interfere 
     with local dev).
3. Add the necessary meta tags in the root layout (layout.tsx) for PWA 
   compatibility (theme-color, apple-mobile-web-app-capable, etc.).
4. Ensure the app remains fully functional after these changes (no breaking 
   changes to existing routes or components).

## DELIVERABLES
- List every file created or modified.
- Provide the exact terminal commands to install any new dependencies.
- Give step-by-step instructions for the user to:
  a) Deploy to Vercel
  b) Open the deployed URL in Chrome on Android
  c) Install the app to the home screen
- Note any limitations (e.g., Web Speech API may require HTTPS and user gesture).

## IMPORTANT
Do NOT modify any existing business logic, components, or API routes. Only add 
PWA-related configuration and files. Execute this as a single, self-contained task.
```

💎 Ringkasan Keputusan

Untuk kebutuhan Anda saat ini—menjalankan aplikasi dari HP Android untuk belajar harian—cukup gunakan PWA. Deploy ke Vercel, buka di Chrome Android, lalu "Add to Home Screen". Aplikasi akan terasa seperti aplikasi native tanpa perlu repot build APK. Jika nanti Anda benar-benar membutuhkan file APK, barulah pertimbangkan Capacitor atau nitron sebagai langkah lanjutan.