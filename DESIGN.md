# ExamCoach Design Direction

## Product
Local-first EAP + TOEFL/DET coach with a Gojek-inspired consumer-app feel: fast, friendly, high-clarity.

## Visual language
Mimic Gojek / Asphalt (public brand cues only): hero green, light surfaces, bold rounded CTAs, soft elevation, playful but clean motion.

## Dial
ENERGY 2 / RHYTHM 2 / MOTION 2

## Palette (Gojek-informed)
- Brand green: `#00AA13`
- Green pressed / deep: `#00880D`
- Green soft fill: `#E9F8EB`
- Background: `#F5F5F5`
- Surface / card: `#FFFFFF`
- Border: `#E8E8E8`
- Text: `#1C1D1D`
- Muted: `#6B6B6B`
- Danger: `#E5243F`
- Warning: `#F15A22` (orange family from brand book)
- Success: `#00AA13`

## Typography
- UI: Plus Jakarta Sans (public stand-in for Maison Neue; geometric, friendly, high recall)
- Mono: JetBrains Mono for GPA, timers, course codes

## Motion (GSAP)
- Page enter: fade + 16px rise, 0.45s, power2.out
- List stagger: 60ms
- Primary CTA: micro scale 0.98 on press
- Nav active: color + soft green pill
- Respect `prefers-reduced-motion`

## Layout
- Desktop sidebar + mobile bottom tabs (unchanged IA)
- Cards: 16–20px radius (Gojek-like), not pill-everything
- One green primary CTA per screen
