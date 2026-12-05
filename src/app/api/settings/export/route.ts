import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const [
    cards,
    dailyLogs,
    speakingSessions,
    writingSessions,
    testSessions,
    syllabusSessions,
    sessionProgress,
    courseGrades,
    semesterRecords,
    pathProgress,
    appSettings,
  ] = await Promise.all([
    prisma.card.findMany(),
    prisma.dailyLog.findMany(),
    prisma.speakingSession.findMany(),
    prisma.writingSession.findMany(),
    prisma.testSession.findMany(),
    prisma.syllabusSession.findMany(),
    prisma.sessionProgress.findMany(),
    prisma.courseGrade.findMany(),
    prisma.semesterRecord.findMany(),
    prisma.pathProgress.findMany(),
    prisma.appSettings.findMany(),
  ]);

  return NextResponse.json({
    exportedAt: new Date().toISOString(),
    app: "ExamCoach",
    data: {
      cards,
      dailyLogs,
      speakingSessions,
      writingSessions,
      testSessions,
      syllabusSessions,
      sessionProgress,
      courseGrades,
      semesterRecords,
      pathProgress,
      appSettings,
    },
  });
}
