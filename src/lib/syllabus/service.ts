import { prisma } from "@/lib/prisma";
import { SEMESTERS } from "@/data/syllabus/catalog";
import {
  averageGpa,
  computeCourseGrades,
  coursePercent,
  SEMESTER_UNLOCK_GPA,
} from "./grading";
import {
  buildUnlockMaps,
  currentSessionId,
  type SessionWithProgress,
} from "./unlock";

export async function getSyllabusBoard() {
  const [sessions, semesterRecords, courseGrades, settings] = await Promise.all([
    prisma.syllabusSession.findMany({
      include: { progress: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.semesterRecord.findMany({ orderBy: { semester: "asc" } }),
    prisma.courseGrade.findMany(),
    prisma.appSettings.findUnique({ where: { id: "default" } }),
  ]);

  const maps = buildUnlockMaps(sessions as SessionWithProgress[], semesterRecords);
  const currentId = currentSessionId(sessions as SessionWithProgress[], maps.unlockedSession);

  const semesters = SEMESTERS.map((def) => {
    const record = semesterRecords.find((r) => r.semester === def.number);
    const grades = courseGrades.filter((g) => g.semester === def.number);
    const sessionRows = sessions.filter((s) => s.semester === def.number);
    const completed = sessionRows.filter((s) => s.progress?.completed).length;

    return {
      number: def.number,
      title: def.title,
      cefr: def.cefr,
      focus: def.focus,
      courses: def.courses.map((c) => {
        const g = grades.find((x) => x.courseCode === c.code);
        const pct = g ? coursePercent(g) : 0;
        return {
          code: c.code,
          name: c.name,
          skillBias: c.skillBias,
          percent: Math.round(pct * 10) / 10,
          gpa: g ? Math.round((pct / 100) * 4 * 100) / 100 : 0,
          components: g
            ? {
                attendance: g.attendanceScore,
                assignment: g.assignmentScore,
                quiz: g.quizScore,
                exam: g.examScore,
              }
            : { attendance: 0, assignment: 0, quiz: 0, exam: 0 },
        };
      }),
      gpa: record?.gpa ?? 0,
      unlocked: maps.unlockedSemester.get(def.number) ?? false,
      completedSessions: completed,
      totalSessions: sessionRows.length,
      weeks: Array.from({ length: 12 }, (_, i) => {
        const week = i + 1;
        const weekSessions = sessionRows
          .filter((s) => s.week === week)
          .map((s) => ({
            id: s.id,
            day: s.day,
            courseCode: s.courseCode,
            courseName: s.courseName,
            topic: s.topic,
            estimatedMinutes: s.estimatedMinutes,
            sessionKind: s.sessionKind,
            completed: Boolean(s.progress?.completed),
            unlocked: maps.unlockedSession.get(s.id) ?? false,
            isCurrent: s.id === currentId,
          }));
        return { week, sessions: weekSessions };
      }),
    };
  });

  let settingsData: Record<string, unknown> = {};
  try {
    settingsData = settings?.data ? JSON.parse(settings.data) : {};
  } catch {
    settingsData = {};
  }

  return {
    programStartDate:
      typeof settingsData.programStartDate === "string"
        ? settingsData.programStartDate
        : new Date().toISOString().slice(0, 10),
    currentSessionId: currentId,
    unlockGpaRequired: SEMESTER_UNLOCK_GPA,
    semesters,
  };
}

export async function getSessionDetail(sessionId: string) {
  const session = await prisma.syllabusSession.findUnique({
    where: { id: sessionId },
    include: { progress: true },
  });
  if (!session) return null;

  const all = await prisma.syllabusSession.findMany({
    include: { progress: true },
    orderBy: { sortOrder: "asc" },
  });
  const records = await prisma.semesterRecord.findMany();
  const maps = buildUnlockMaps(all as SessionWithProgress[], records);
  const unlocked = maps.unlockedSession.get(session.id) ?? false;

  let lesson = null;
  try {
    lesson = session.lessonContent ? JSON.parse(session.lessonContent) : null;
  } catch {
    lesson = null;
  }

  return {
    ...session,
    objectives: JSON.parse(session.objectives) as string[],
    materials: JSON.parse(session.materials) as string[],
    requiredTasks: JSON.parse(session.requiredTasks) as {
      type: string;
      title: string;
      href: string;
    }[],
    lesson: lesson as import("@/data/syllabus/lessons/types").LessonContent | null,
    completed: Boolean(session.progress?.completed),
    unlocked,
    prevId: all.find((s) => s.sortOrder === session.sortOrder - 1)?.id ?? null,
    nextId: all.find((s) => s.sortOrder === session.sortOrder + 1)?.id ?? null,
  };
}

export async function markSessionComplete(sessionId: string) {
  const session = await prisma.syllabusSession.findUnique({
    where: { id: sessionId },
    include: { progress: true },
  });
  if (!session) throw new Error("Session not found");

  const all = await prisma.syllabusSession.findMany({
    include: { progress: true },
    orderBy: { sortOrder: "asc" },
  });
  const records = await prisma.semesterRecord.findMany();
  const maps = buildUnlockMaps(all as SessionWithProgress[], records);

  if (!maps.unlockedSession.get(sessionId)) {
    throw new Error("Session is locked");
  }

  await prisma.sessionProgress.upsert({
    where: { sessionId },
    create: {
      sessionId,
      completed: true,
      completedAt: new Date(),
    },
    update: {
      completed: true,
      completedAt: new Date(),
    },
  });

  await recalculateSemester(session.semester);
  return { ok: true as const };
}

async function recalculateSemester(semester: number) {
  const def = SEMESTERS.find((s) => s.number === semester);
  if (!def) return;

  const sessions = await prisma.syllabusSession.findMany({
    where: { semester },
    include: { progress: true },
  });
  const completedIds = new Set(
    sessions.filter((s) => s.progress?.completed).map((s) => s.id)
  );
  const grades = computeCourseGrades(
    semester,
    def.courses.map((c) => c.code),
    sessions,
    completedIds
  );

  for (const g of grades) {
    await prisma.courseGrade.upsert({
      where: {
        semester_courseCode: { semester: g.semester, courseCode: g.courseCode },
      },
      create: g,
      update: {
        attendanceScore: g.attendanceScore,
        assignmentScore: g.assignmentScore,
        quizScore: g.quizScore,
        examScore: g.examScore,
      },
    });
  }

  const gpa = averageGpa(grades.map((g) => coursePercent(g)));
  const allDone =
    sessions.length > 0 && sessions.every((s) => s.progress?.completed);

  // Semester stays unlocked once opened; GPA updates continuously.
  // Next semester unlocks when this semester GPA meets threshold AND all sessions done.
  await prisma.semesterRecord.upsert({
    where: { semester },
    create: {
      semester,
      gpa,
      unlocked: semester === 1,
    },
    update: { gpa },
  });

  if (allDone && gpa >= SEMESTER_UNLOCK_GPA && semester < 4) {
    await prisma.semesterRecord.upsert({
      where: { semester: semester + 1 },
      create: { semester: semester + 1, gpa: 0, unlocked: true },
      update: { unlocked: true },
    });
  }
}
