import { PrismaClient } from "@prisma/client";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { GRAMMAR_CARDS } from "../src/data/grammar-cards";
import { VOCAB_CARDS } from "../src/data/vocab-cards";
import { TOEFL_DAILY_VOCAB } from "../src/data/toefl-daily-vocab";
import { HSE_OILGAS_VOCAB } from "../src/data/hse-oilgas-vocab";
import { PATH_90_DAYS } from "../src/data/path-90day";
import { SEMESTERS } from "../src/data/syllabus/catalog";
import { generateAllSessions, syllabusMeta } from "../src/data/syllabus/generate";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding ExamCoach...");

  await prisma.sessionProgress.deleteMany();
  await prisma.syllabusSession.deleteMany();
  await prisma.courseGrade.deleteMany();
  await prisma.semesterRecord.deleteMany();
  await prisma.speakingSession.deleteMany();
  await prisma.writingSession.deleteMany();
  await prisma.testSession.deleteMany();
  await prisma.card.deleteMany();
  await prisma.pathProgress.deleteMany();
  await prisma.dailyLog.deleteMany();
  await prisma.appSettings.deleteMany();

  const grammar = GRAMMAR_CARDS.slice(0, 50).map((c) => ({
    type: "grammar",
    front: c.front,
    back: c.back,
    rule: c.rule,
    interval: 0,
    nextReview: new Date(),
    easeFactor: 2.5,
    reviewCount: 0,
    lapses: 0,
  }));

  const seen = new Set<string>();
  const mergedVocab = [
    ...VOCAB_CARDS,
    ...TOEFL_DAILY_VOCAB,
    ...HSE_OILGAS_VOCAB,
  ].filter((c) => {
    const key = c.front.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const vocab = mergedVocab.map((c) => ({
    type: "vocab",
    front: c.front,
    back: c.back,
    example: c.example,
    translation: c.translation,
    interval: 0,
    nextReview: new Date(),
    easeFactor: 2.5,
    reviewCount: 0,
    lapses: 0,
  }));

  await prisma.card.createMany({ data: [...grammar, ...vocab] });
  console.log(`SRS cards: ${grammar.length} grammar + ${vocab.length} vocab`);

  // Keep legacy 90-day path rows for reference; primary progression is syllabus.
  await prisma.pathProgress.createMany({
    data: PATH_90_DAYS.map((d) => ({
      day: d.day,
      completionPct: 0,
      unlocked: d.day === 1,
      completedTaskIds: "[]",
    })),
  });

  const sessions = generateAllSessions();
  if (sessions.length !== 288) {
    throw new Error(`Expected 288 sessions, got ${sessions.length}`);
  }

  await prisma.syllabusSession.createMany({
    data: sessions.map((s) => ({
      id: s.id,
      sortOrder: s.sortOrder,
      semester: s.semester,
      week: s.week,
      day: s.day,
      dayIndex: s.dayIndex,
      courseCode: s.courseCode,
      courseName: s.courseName,
      topic: s.topic,
      objectives: JSON.stringify(s.objectives),
      materials: JSON.stringify(s.materials),
      requiredTasks: JSON.stringify(s.requiredTasks),
      lessonContent: JSON.stringify(s.lesson),
      estimatedMinutes: s.estimatedMinutes,
      assessment: s.assessment,
      sessionKind: s.sessionKind,
    })),
  });

  await prisma.sessionProgress.createMany({
    data: sessions.map((s) => ({
      sessionId: s.id,
      completed: false,
    })),
  });

  for (const sem of SEMESTERS) {
    await prisma.semesterRecord.create({
      data: {
        semester: sem.number,
        gpa: 0,
        unlocked: sem.number === 1,
      },
    });
    for (const course of sem.courses) {
      await prisma.courseGrade.create({
        data: {
          semester: sem.number,
          courseCode: course.code,
          attendanceScore: 0,
          assignmentScore: 0,
          quizScore: 0,
          examScore: 0,
        },
      });
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  await prisma.appSettings.create({
    data: {
      id: "default",
      activeDay: 1,
      data: JSON.stringify({
        programStartDate: today,
        curriculum: "cambridge-informed-eap-writing-speaking",
      }),
    },
  });

  await prisma.dailyLog.create({
    data: {
      date: today,
      tasksCompleted: 0,
      tasksTotal: 4,
      speakingSeconds: 0,
      writingWords: 0,
      streakDay: 0,
    },
  });

  const dataDir = join(process.cwd(), "src", "data", "syllabus");
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(
    join(dataDir, "sessions.json"),
    JSON.stringify(sessions, null, 2),
    "utf8"
  );
  writeFileSync(
    join(dataDir, "meta.json"),
    JSON.stringify(syllabusMeta(), null, 2),
    "utf8"
  );

  console.log("Seed complete:", {
    grammar: grammar.length,
    vocab: vocab.length,
    syllabusSessions: sessions.length,
    semesters: 4,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
