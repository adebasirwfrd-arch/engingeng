export type WritingScores = {
  task: number;
  coherence: number;
  lexis: number;
  grammar: number;
};

export type WritingAnalysis = {
  wordCount: number;
  scores: WritingScores;
  flaggedIssues: string[];
  metrics: {
    sentenceCount: number;
    avgSentenceLen: number;
    sentenceLenVariance: number;
    passiveRatio: number;
    transitionCount: number;
    topRepeated: { word: string; count: number }[];
  };
};

const TRANSITIONS = [
  "however",
  "therefore",
  "moreover",
  "furthermore",
  "in addition",
  "for example",
  "for instance",
  "on the other hand",
  "as a result",
  "in contrast",
  "consequently",
  "meanwhile",
  "nevertheless",
  "in conclusion",
  "overall",
];

const ESL_PATTERNS: { re: RegExp; message: string }[] = [
  { re: /\bi am agree\b/i, message: 'ESL: use "I agree" (not "I am agree").' },
  { re: /\binformations\b/i, message: 'ESL: "information" is uncountable.' },
  { re: /\badvices\b/i, message: 'ESL: "advice" is uncountable.' },
  { re: /\bequipments\b/i, message: 'ESL: "equipment" is uncountable.' },
  { re: /\bdiscuss about\b/i, message: 'ESL: use "discuss something" (no "about").' },
  { re: /\bcomprise of\b/i, message: 'ESL: use "comprise" or "consist of".' },
  { re: /\bmore easy\b/i, message: 'ESL: use "easier".' },
  { re: /\bvery unique\b/i, message: "Style: avoid intensifying absolute adjectives like unique." },
];

const STOP = new Set([
  "the", "a", "an", "and", "or", "but", "to", "of", "in", "on", "for", "with",
  "is", "are", "was", "were", "be", "been", "being", "that", "this", "these",
  "those", "it", "as", "at", "by", "from", "i", "you", "we", "they", "he", "she",
  "my", "our", "their", "his", "her", "not", "have", "has", "had", "will", "would",
  "can", "could", "should", "may", "might", "do", "does", "did", "into", "about",
]);

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function score5(n: number) {
  return Math.round(clamp(n, 0, 5) * 10) / 10;
}

export function analyzeWriting(
  content: string,
  opts: { minWords: number; maxWords: number; prompt: string }
): WritingAnalysis {
  const text = content.replace(/\r/g, "").trim();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const sentenceCount = Math.max(sentences.length, 1);
  const lengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
  const avgSentenceLen =
    lengths.reduce((a, b) => a + b, 0) / Math.max(lengths.length, 1);
  const variance =
    lengths.reduce((a, b) => a + (b - avgSentenceLen) ** 2, 0) /
    Math.max(lengths.length, 1);

  const passiveHits = (text.match(/\b(be|been|being|is|are|was|were)\s+\w+ed\b/gi) ?? [])
    .length;
  const passiveRatio = passiveHits / sentenceCount;

  const lower = text.toLowerCase();
  const transitionCount = TRANSITIONS.reduce(
    (n, t) => n + (lower.includes(t) ? 1 : 0),
    0
  );

  const freq = new Map<string, number>();
  for (const w of words) {
    const key = w.toLowerCase().replace(/[^a-z'-]/g, "");
    if (!key || STOP.has(key) || key.length < 4) continue;
    freq.set(key, (freq.get(key) ?? 0) + 1);
  }
  const topRepeated = Array.from(freq.entries())
    .filter(([, c]) => c >= 3)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([word, count]) => ({ word, count }));

  const flaggedIssues: string[] = [];

  if (wordCount < opts.minWords) {
    flaggedIssues.push(
      `Task length short: ${wordCount} words (target ${opts.minWords}-${opts.maxWords}).`
    );
  } else if (wordCount > opts.maxWords + 20) {
    flaggedIssues.push(
      `Task length long: ${wordCount} words (target ${opts.minWords}-${opts.maxWords}).`
    );
  }

  if (variance < 4 && sentenceCount >= 3) {
    flaggedIssues.push(
      "Sentence length variance is low; vary short and long sentences for coherence."
    );
  }
  if (passiveRatio > 0.45) {
    flaggedIssues.push(
      `High passive-like pattern ratio (${Math.round(passiveRatio * 100)}%). Prefer active voice where clearer.`
    );
  }
  if (transitionCount === 0 && wordCount >= 80) {
    flaggedIssues.push(
      "No common transition markers found (however, therefore, for example, ...)."
    );
  }
  for (const r of topRepeated) {
    flaggedIssues.push(`Overused word: "${r.word}" (${r.count}x).`);
  }
  if (/\s{2,}/.test(text)) flaggedIssues.push("Formatting: double spaces detected.");
  if (/[.!?]\s+[a-z]/.test(text)) {
    flaggedIssues.push("Capitalization: lowercase letter after sentence end.");
  }
  for (const p of ESL_PATTERNS) {
    if (p.re.test(text)) flaggedIssues.push(p.message);
  }

  // Rubric 0-5 heuristics
  const inRange =
    wordCount >= opts.minWords && wordCount <= opts.maxWords + 10;
  const nearRange =
    wordCount >= opts.minWords * 0.75 && wordCount <= opts.maxWords * 1.25;
  let task = inRange ? 4.5 : nearRange ? 3.2 : wordCount > 40 ? 2 : 1;
  if (/dear\s|subject:|sincerely|regards/i.test(text) && /email/i.test(opts.prompt)) {
    task += 0.3;
  }
  if (/thesis|argue|however|therefore/i.test(text) && /essay|argument/i.test(opts.prompt)) {
    task += 0.2;
  }

  let coherence = 2.5;
  coherence += Math.min(1.5, transitionCount * 0.35);
  coherence += variance >= 6 ? 0.8 : variance >= 3 ? 0.4 : 0;
  coherence -= sentenceCount < 3 && wordCount > 100 ? 0.8 : 0;

  const uniqueRatio = freq.size / Math.max(words.filter((w) => w.length > 3).length, 1);
  let lexis = 2.2 + uniqueRatio * 2.5;
  lexis -= Math.min(1.2, topRepeated.length * 0.4);

  let grammar = 4.2;
  grammar -= Math.min(2.5, ESL_PATTERNS.filter((p) => p.re.test(text)).length * 0.7);
  grammar -= /\s{2,}/.test(text) ? 0.3 : 0;
  grammar -= /[.!?]\s+[a-z]/.test(text) ? 0.4 : 0;
  grammar -= passiveRatio > 0.5 ? 0.3 : 0;

  const scores: WritingScores = {
    task: score5(task),
    coherence: score5(coherence),
    lexis: score5(lexis),
    grammar: score5(grammar),
  };

  return {
    wordCount,
    scores,
    flaggedIssues,
    metrics: {
      sentenceCount,
      avgSentenceLen: Math.round(avgSentenceLen * 10) / 10,
      sentenceLenVariance: Math.round(variance * 10) / 10,
      passiveRatio: Math.round(passiveRatio * 100) / 100,
      transitionCount,
      topRepeated,
    },
  };
}
