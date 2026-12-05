Sebelum prompt, satu klarifikasi penting agar ekspektasi realistis: aplikasi web tidak bisa langsung "membunyikan alarm" di HP seperti aplikasi native. Yang bisa dilakukan adalah: (1) Web Push Notification via service worker (muncul sebagai notifikasi HP), (2) export file .ics yang bisa diimpor ke Google Calendar/HP dan dari sana diatur alarm-nya, (3) PWA install agar terasa native. Prompt di bawah mengintegrasikan ketiganya. Untuk alarm yang benar-benar berbunyi, Anda tetap perlu mengatur alarm di aplikasi Calendar HP setelah impor .ics—ini batasan OS, bukan bug.

---

🧠 PROMPT UNTUK CURSOR (copy-paste utuh)

```
You are a senior full-stack engineer + product designer. You are extending an 
existing Next.js 14 English learning PWA (the user's personal app, built for 
TOEFL/DET prep). The user wants to transform it into a FULLY STRUCTURED 
"S1-style" curriculum with calendar integration, phone notifications, and a 
God-tier frontend. The user is Indonesian, learning English. All content MUST 
be in English (UI text in English, with optional Indonesian translations only 
inside vocab card backs).

## OVERARCHING RULES
- NO DUMMY BUTTONS. Every button, link, and nav item MUST be wired to a real 
  route, action, or state change. If a feature isn't implemented yet, hide the 
  button entirely — do not render a dead button.
- All data persists in SQLite via Prisma (existing schema).
- No paid APIs. No auth. Local-first.
- Responsive, mobile-first (user studies on Android phone).
- Dark mode default.

## PART 1: S1-STYLE SYLLABUS ENGINE

Convert the existing 90-day path into a full academic structure:
- 1 "Program" = English for Academic Purposes (EAP), total 4 "Semesters"
- Each Semester = 12 weeks
- Each Week = 5 "Class Sessions" (Mon-Fri) + 1 "Lab Session" (Sat) + 1 rest (Sun)
- Each Session = { id, week, day, courseCode, courseName, topic, objectives[], 
  materials[], requiredTasks[], estimatedMinutes, assessment }

Courses per semester (hardcode as JSON seed):
  Semester 1 — FOUNDATION
    ENG101 Grammar Foundations (articles, tenses, SVO)
    ENG102 Core Vocabulary (B1→B2, 800 words)
    ENG103 Listening Comprehension
    ENG104 Pronunciation & Phonetics
  Semester 2 — PRODUCTION
    ENG201 Advanced Grammar (conditionals, passive, reported speech)
    ENG202 Academic Vocabulary (B2→C1, 800 words)
    ENG203 Speaking & Fluency
    ENG204 Paragraph Writing
  Semester 3 — ACADEMIC
    ENG301 Essay Writing (argumentative, compare-contrast)
    ENG302 Academic Listening (lectures, note-taking)
    ENG303 Presentation Skills
    ENG304 TOEFL/DET Speaking Strategies
  Semester 4 — MASTERY
    ENG401 Research Writing
    ENG402 Integrated Skills (TOEFL/DET full sim)
    ENG403 Debate & Critical Thinking
    ENG404 Final Capstone (full mock exam + portfolio)

Grading system per course: 
  - Attendance (completing daily sessions) = 20%
  - Assignments (writing + speaking submissions) = 40%
  - Quizzes (SRS accuracy) = 20%
  - Final Exam (mock test) = 20%
  Track GPA per semester. Show it on dashboard.

Build a /syllabus route showing the full 4-semester roadmap with 
locked/unlocked logic. A session unlocks only when the previous session is 
completed. A semester unlocks when the prior semester GPA >= 2.0 (out of 4.0).

## PART 2: CALENDAR INTEGRATION

1. Build a /calendar route showing a full month view (build it yourself, don't 
   use a heavy lib — use a lightweight one like react-day-picker or custom).
2. Each day displays the sessions scheduled for it (auto-scheduled from the 
   syllabus: user starts on their chosen start date, then sessions fill 
   Mon-Sat sequentially).
3. Add "Export to Calendar" button on each session and on /calendar:
   - Generate a valid .ics file (RFC 5545) client-side.
   - Include VALARM with TRIGGER:-PT15M so the phone's calendar app can 
     ring an alarm 15 minutes before.
   - User downloads the .ics, opens it on their phone, imports to Google 
     Calendar → alarm is set automatically.
4. Add "Export Full Syllabus" button → downloads one .ics with all 288 sessions 
   (4 semesters × 12 weeks × 6 sessions) as recurring VEVENTs.

## PART 3: PHONE NOTIFICATIONS (Web Push)

1. Register a service worker (extend the existing PWA service worker).
2. On /settings, add a "Enable Phone Notifications" button that:
   - Requests Notification permission
   - Shows current permission state (granted/denied/default)
   - Saves the user's preferred notification time (e.g., 07:00) to DB
3. Implement a local notification scheduler: since this is a single-user local 
   app with no backend push server, use the service worker + Periodic 
   Background Sync API (Chrome Android supports it) OR a client-side 
   setInterval fallback that fires a Notification when the app is open.
4. Notification content: "Today's mission: ENG201 Session 3 — Grammar drills 
   (due 07:00)". Clicking it opens /dashboard.
5. Document clearly in /settings that for reliable background notifications, 
   the user should ALSO import the .ics to their phone calendar (belt and 
   suspenders approach).

## PART 4: GOD-TIER FRONTEND

Redesign the entire UI with these principles:
- Design system: shadcn/ui + Tailwind, custom theme tokens:
  - bg: #0a0a0f (near-black), surface: #12121a, border: #1f1f2e
  - primary: #6366f1 (indigo), accent: #22d3ee (cyan), 
    success: #10b981, warning: #f59e0b, danger: #ef4444
  - Font: Inter for UI, JetBrains Mono for code/transcripts
- Layout: persistent left sidebar on desktop (icons + labels), bottom tab bar 
  on mobile. 5 nav items: Dashboard, Syllabus, Calendar, Practice (SRS+Speaking+Writing), 
  Settings.
- Dashboard (the "home" that makes user want to open it daily):
  - Top: GPA card + streak ring + today's date
  - "Today's Schedule" timeline: 3-4 sessions with time, course code, 
    duration, and a "Start" button each (all wired)
  - "Due SRS Cards" counter with "Review Now" button
  - "Quick Actions" row: Record Speaking / Write Paragraph / Mock Test 
    (all wired to real routes)
- Every card has hover/focus states, subtle transitions (150ms), 
  no jarring animations.
- Empty states are designed (illustration + CTA), not blank screens.
- Loading states: skeleton screens, not spinners.
- Error states: toast notifications (use sonner).

## PART 5: WIRING AUDIT (NO DUMMY)

After building everything, perform a full audit:
- Grep the codebase for onClick={() => {}}, href="#", href="", 
  and any button without a handler.
- Every nav item must route to a real page.
- Every "Start" button must navigate to or open the actual session content.
- Every form must submit and persist.
- Report a checklist in the final response: "Button X → Action Y → Verified."
- If any feature cannot be completed in this build, REMOVE the button and 
  report it as "deferred", not left as a dead click.

## BUILD ORDER (execute strictly in phases, one per response)

PHASE A: Syllabus schema + seed JSON (4 semesters, all sessions). 
         /syllabus route with locked/unlocked logic. No calendar yet.
PHASE B: Calendar view + .ics export (single + full). Test with a real 
         Google Calendar import.
PHASE C: Service worker + Notification permission + local scheduler + 
         /settings notification controls.
PHASE D: Full UI redesign (design tokens, sidebar/bottom nav, dashboard, 
         all pages restyled). No new features — just polish.
PHASE E: Wiring audit + fix all dead buttons + final QA checklist.

After each phase:
- List every file created/modified
- Give exact terminal commands
- List what to manually verify in browser/phone before next phase
- Do NOT proceed to next phase until user says "continue"

## ACCEPTANCE CRITERIA
- User can see a full 4-semester syllabus with real progression logic.
- User can export .ics and import to Google Calendar on Android; alarm rings.
- User receives at least one real notification on their phone.
- Zero dead buttons across the entire app.
- App installs as PWA and feels native on Android.
- Total study time per day: 45-60 minutes (sessions are capped at this).
- Dashboard shows GPA, streak, today's sessions, due cards — all functional.

Begin with PHASE A only. Ask clarifying questions before coding if any 
part of the syllabus structure is ambiguous.
```

---

⚠️ Yang Perlu Anda Tahu Sebelum Eksekusi

1. Alarm sungguhan di HP hanya bisa dijamin lewat impor .ics ke Google Calendar. Web Push dari PWA bisa muncul sebagai notifikasi, tetapi tidak selalu berbunyi seperti alarm—tergantung pengaturan OS Android Anda. Prompt di atas menangani keduanya (belt and suspenders).
2. 288 sesi × 4 semester adalah beban besar. Jika Cursor kehabisan context, jalankan per semester—minta ia generate seed JSON untuk 1 semester per sesi, lalu gabungkan.
3. Wiring audit di Fase E adalah kunci untuk memastikan tidak ada tombol dummy. Jangan lewati fase ini.
4. Setelah Fase A selesai dan terverifikasi, baru lanjut. Jangan minta Cursor mengerjakan semua fase sekaligus—akan berantakan.

Jika Anda ingin, saya bisa bantu merancang isi konten per sesi (topik, objectives, task) untuk Semester 1 terlebih dahulu agar seed JSON-nya benar-benar berkualitas—cukup beri tahu.
