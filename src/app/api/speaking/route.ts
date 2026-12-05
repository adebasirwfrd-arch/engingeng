import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { analyzeFluency } from "@/lib/speaking/analyze";
import { getSpeakingPrompt } from "@/data/speaking-prompts";
import { getMeetingConversation } from "@/data/meeting-conversations";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const recent = await prisma.speakingSession.findMany({
    orderBy: { createdAt: "desc" },
    take: 12,
  });
  return NextResponse.json({ recent });
}

export async function POST(req: Request) {
  const body = await req.json();
  const promptId = typeof body.promptId === "string" ? body.promptId : null;
  const transcript = typeof body.transcript === "string" ? body.transcript : "";
  const durationSec = Number(body.durationSec) || 0;
  const improvementNote =
    typeof body.improvementNote === "string" ? body.improvementNote : "";
  const audioBlobId =
    typeof body.audioBlobId === "string" ? body.audioBlobId : null;

  if (!transcript.trim()) {
    return NextResponse.json(
      { error: "Transcript is required. Allow microphone speech recognition." },
      { status: 400 }
    );
  }
  if (!improvementNote.trim()) {
    return NextResponse.json(
      { error: "Write one improvement note before saving." },
      { status: 400 }
    );
  }

  const meeting =
    promptId?.startsWith("mtg-") || promptId?.startsWith("hse-")
      ? getMeetingConversation(promptId)
      : null;
  const prompt = getSpeakingPrompt(meeting ? null : promptId);
  const promptText = meeting
    ? `Long meeting: ${meeting.title} — ${meeting.objective}`
    : prompt.prompt;
  const analysis = analyzeFluency(transcript, Math.max(durationSec, 1));
  const today = new Date().toISOString().slice(0, 10);

  const saved = await prisma.speakingSession.create({
    data: {
      date: today,
      prompt: promptText,
      transcript,
      durationSec: Math.max(durationSec, 1),
      wpm: analysis.wpm,
      fillerCount: analysis.fillerCount,
      fluencyScore: analysis.fluencyScore,
      improvementNote: improvementNote.trim(),
      audioBlobId,
    },
  });

  const log = await prisma.dailyLog.findUnique({ where: { date: today } });
  if (log) {
    await prisma.dailyLog.update({
      where: { date: today },
      data: { speakingSeconds: log.speakingSeconds + Math.max(durationSec, 1) },
    });
  } else {
    await prisma.dailyLog.create({
      data: {
        date: today,
        speakingSeconds: Math.max(durationSec, 1),
        tasksTotal: 4,
      },
    });
  }

  return NextResponse.json({ id: saved.id, analysis, prompt });
}
