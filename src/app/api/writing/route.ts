import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { analyzeWriting } from "@/lib/writing/analyze";
import { getWritingPrompt } from "@/data/writing-prompts";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const recent = await prisma.writingSession.findMany({
    orderBy: { createdAt: "desc" },
    take: 12,
  });
  return NextResponse.json({ recent });
}

export async function POST(req: Request) {
  const body = await req.json();
  const promptId = typeof body.promptId === "string" ? body.promptId : null;
  const content = typeof body.content === "string" ? body.content : "";
  const revisionOf =
    typeof body.revisionOf === "string" ? body.revisionOf : null;

  if (!content.trim()) {
    return NextResponse.json({ error: "Content is required." }, { status: 400 });
  }

  const prompt = getWritingPrompt(promptId);
  const analysis = analyzeWriting(content, {
    minWords: prompt.minWords,
    maxWords: prompt.maxWords,
    prompt: prompt.prompt,
  });

  const today = new Date().toISOString().slice(0, 10);
  const saved = await prisma.writingSession.create({
    data: {
      date: today,
      prompt: prompt.prompt,
      content,
      wordCount: analysis.wordCount,
      scoreTask: analysis.scores.task,
      scoreCoherence: analysis.scores.coherence,
      scoreLexis: analysis.scores.lexis,
      scoreGrammar: analysis.scores.grammar,
      flaggedIssues: JSON.stringify(analysis.flaggedIssues),
      revisionOf,
    },
  });

  const log = await prisma.dailyLog.findUnique({ where: { date: today } });
  if (log) {
    await prisma.dailyLog.update({
      where: { date: today },
      data: { writingWords: log.writingWords + analysis.wordCount },
    });
  } else {
    await prisma.dailyLog.create({
      data: {
        date: today,
        writingWords: analysis.wordCount,
        tasksTotal: 4,
      },
    });
  }

  return NextResponse.json({ id: saved.id, analysis, prompt });
}
