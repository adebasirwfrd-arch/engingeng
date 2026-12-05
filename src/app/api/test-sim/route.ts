import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { analyzeWriting } from "@/lib/writing/analyze";
import { analyzeFluency } from "@/lib/speaking/analyze";
import { getWritingPrompt } from "@/data/writing-prompts";
import { getSpeakingPrompt } from "@/data/speaking-prompts";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json();
  const mode = body.mode === "DET" ? "DET" : "TOEFL";
  const speakingTranscript =
    typeof body.speakingTranscript === "string" ? body.speakingTranscript : "";
  const speakingDuration = Number(body.speakingDurationSec) || 45;
  const writingContent =
    typeof body.writingContent === "string" ? body.writingContent : "";

  if (!speakingTranscript.trim() || !writingContent.trim()) {
    return NextResponse.json(
      { error: "Complete both speaking and writing sections." },
      { status: 400 }
    );
  }

  const speakPrompt = getSpeakingPrompt(
    mode === "DET" ? "spk-photo" : "spk-problem"
  );
  const writePrompt = getWritingPrompt(
    mode === "DET" ? "wrt-summary" : "wrt-argument"
  );

  const fluency = analyzeFluency(speakingTranscript, speakingDuration);
  const writing = analyzeWriting(writingContent, {
    minWords: writePrompt.minWords,
    maxWords: writePrompt.maxWords,
    prompt: writePrompt.prompt,
  });

  const writingAvg =
    (writing.scores.task +
      writing.scores.coherence +
      writing.scores.lexis +
      writing.scores.grammar) /
    4;

  // SRS proxy: count due cards remaining as pressure signal
  const dueCards = await prisma.card.count({
    where: { nextReview: { lte: new Date() } },
  });
  const srsScore = Math.max(40, 100 - Math.min(60, dueCards));

  const sectionScores = {
    speaking: fluency.fluencyScore,
    writing: Math.round((writingAvg / 5) * 100),
    srsPressure: srsScore,
  };

  const weakest = Object.entries(sectionScores).sort((a, b) => a[1] - b[1])[0];
  const weakestArea =
    weakest[0] === "speaking"
      ? "Speaking fluency / fillers"
      : weakest[0] === "writing"
        ? "Writing rubric average"
        : "SRS backlog (review pressure)";

  const recommendationHref =
    weakest[0] === "speaking"
      ? "/speaking"
      : weakest[0] === "writing"
        ? "/writing"
        : "/srs";

  const saved = await prisma.testSession.create({
    data: {
      mode,
      startedAt: new Date(),
      completedAt: new Date(),
      sectionScores: JSON.stringify(sectionScores),
      weakestArea,
    },
  });

  // Persist productive artifacts too
  const today = new Date().toISOString().slice(0, 10);
  await prisma.speakingSession.create({
    data: {
      date: today,
      prompt: speakPrompt.prompt,
      transcript: speakingTranscript,
      durationSec: speakingDuration,
      wpm: fluency.wpm,
      fillerCount: fluency.fillerCount,
      fluencyScore: fluency.fluencyScore,
      improvementNote: `Test sim ${mode}: focus on ${weakestArea}`,
    },
  });
  await prisma.writingSession.create({
    data: {
      date: today,
      prompt: writePrompt.prompt,
      content: writingContent,
      wordCount: writing.wordCount,
      scoreTask: writing.scores.task,
      scoreCoherence: writing.scores.coherence,
      scoreLexis: writing.scores.lexis,
      scoreGrammar: writing.scores.grammar,
      flaggedIssues: JSON.stringify(writing.flaggedIssues),
    },
  });

  return NextResponse.json({
    id: saved.id,
    mode,
    sectionScores,
    weakestArea,
    recommendationHref,
    speakPrompt,
    writePrompt,
    fluency,
    writing,
  });
}
