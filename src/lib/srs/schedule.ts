/** Ebbinghaus-style intervals from blueprint */
export const SRS_INTERVALS_MS = [
  5 * 60 * 1000,
  30 * 60 * 1000,
  12 * 60 * 60 * 1000,
  1 * 24 * 60 * 60 * 1000,
  2 * 24 * 60 * 60 * 1000,
  4 * 24 * 60 * 60 * 1000,
  7 * 24 * 60 * 60 * 1000,
  15 * 24 * 60 * 60 * 1000,
  30 * 24 * 60 * 60 * 1000,
] as const;

export type SrsRating = "again" | "hard" | "good" | "easy";

export function normalizeAnswer(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^\w\s'-]/g, "")
    .replace(/\s+/g, " ");
}

export function answersMatch(expected: string, given: string) {
  return normalizeAnswer(expected) === normalizeAnswer(given);
}

/** Simple word-level diff tokens for UI highlighting */
export function diffWords(expected: string, given: string) {
  const a = expected.trim().split(/\s+/);
  const b = given.trim().split(/\s+/);
  const max = Math.max(a.length, b.length);
  const rows: { expected?: string; given?: string; ok: boolean }[] = [];
  for (let i = 0; i < max; i++) {
    const e = a[i];
    const g = b[i];
    rows.push({
      expected: e,
      given: g,
      ok: normalizeAnswer(e ?? "") === normalizeAnswer(g ?? "") && Boolean(e || g),
    });
  }
  return rows;
}

export function nextSchedule(
  rating: SrsRating,
  currentInterval: number,
  easeFactor: number,
  reviewCount: number,
  lapses: number
) {
  let interval = currentInterval;
  let ease = easeFactor;
  let nextLapses = lapses;
  const nextReviews = reviewCount + 1;

  if (rating === "again") {
    interval = 0;
    nextLapses += 1;
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === "hard") {
    interval = Math.max(0, interval);
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === "good") {
    interval = Math.min(SRS_INTERVALS_MS.length - 1, interval + 1);
    ease = ease + 0.05;
  } else {
    interval = Math.min(SRS_INTERVALS_MS.length - 1, interval + 2);
    ease = ease + 0.15;
  }

  const ms = SRS_INTERVALS_MS[interval] ?? SRS_INTERVALS_MS[0];
  const nextReview = new Date(Date.now() + ms);

  return {
    interval,
    easeFactor: Math.round(ease * 100) / 100,
    reviewCount: nextReviews,
    lapses: nextLapses,
    nextReview,
  };
}
