const FILLERS = [
  "um",
  "uh",
  "er",
  "ah",
  "like",
  "you know",
  "i mean",
  "sort of",
  "kind of",
];

export type FluencyAnalysis = {
  wpm: number;
  fillerCount: number;
  fillerRatio: number;
  repeatedWords: { word: string; count: number }[];
  fluencyScore: number;
  wordCount: number;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function analyzeFluency(
  transcript: string,
  durationSec: number
): FluencyAnalysis {
  const cleaned = transcript.trim().toLowerCase();
  const words = cleaned.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const minutes = Math.max(durationSec / 60, 1 / 60);
  const wpm = Math.round((wordCount / minutes) * 10) / 10;

  let fillerCount = 0;
  for (const f of FILLERS) {
    const re = new RegExp(`\\b${f.replace(" ", "\\s+")}\\b`, "gi");
    fillerCount += (cleaned.match(re) ?? []).length;
  }
  const fillerRatio = wordCount === 0 ? 0 : fillerCount / wordCount;

  const freq = new Map<string, number>();
  for (const w of words) {
    const key = w.replace(/[^a-z'-]/g, "");
    if (key.length < 4) continue;
    freq.set(key, (freq.get(key) ?? 0) + 1);
  }
  const repeatedWords = Array.from(freq.entries())
    .filter(([, c]) => c >= 3)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word, count]) => ({ word, count }));

  // Target academic speaking pace ~120-150 WPM
  let paceScore = 100;
  if (wpm < 90) paceScore = clamp(60 + wpm / 3, 40, 85);
  else if (wpm > 170) paceScore = clamp(100 - (wpm - 170) * 1.2, 50, 95);
  else paceScore = 92;

  const fillerPenalty = clamp(fillerRatio * 220, 0, 40);
  const repeatPenalty = clamp(repeatedWords.length * 4, 0, 15);
  const fluencyScore = Math.round(
    clamp(paceScore - fillerPenalty - repeatPenalty, 0, 100)
  );

  return {
    wpm,
    fillerCount,
    fillerRatio: Math.round(fillerRatio * 1000) / 1000,
    repeatedWords,
    fluencyScore,
    wordCount,
  };
}

/** Levenshtein distance for shadowing accuracy. */
export function levenshtein(a: string, b: string) {
  const s = a.toLowerCase().trim();
  const t = b.toLowerCase().trim();
  const m = s.length;
  const n = t.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0)
  );
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

export function pronunciationAccuracy(target: string, spoken: string) {
  const dist = levenshtein(target, spoken);
  const maxLen = Math.max(target.length, spoken.length, 1);
  return Math.round(clamp(100 - (dist / maxLen) * 100, 0, 100));
}
