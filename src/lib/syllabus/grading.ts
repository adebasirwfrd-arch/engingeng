import type { CourseGrade, SyllabusSession } from "@prisma/client";

const W_ATTENDANCE = 0.2;
const W_ASSIGNMENT = 0.4;
const W_QUIZ = 0.2;
const W_EXAM = 0.2;

export function coursePercent(g: Pick<
  CourseGrade,
  "attendanceScore" | "assignmentScore" | "quizScore" | "examScore"
>) {
  return (
    g.attendanceScore * W_ATTENDANCE +
    g.assignmentScore * W_ASSIGNMENT +
    g.quizScore * W_QUIZ +
    g.examScore * W_EXAM
  );
}

/** Convert 0-100 course percent to 4.0 scale */
export function percentToGpa(percent: number) {
  return Math.round((percent / 100) * 4 * 100) / 100;
}

export function averageGpa(coursePercents: number[]) {
  if (coursePercents.length === 0) return 0;
  const gpas = coursePercents.map(percentToGpa);
  return Math.round((gpas.reduce((a, b) => a + b, 0) / gpas.length) * 100) / 100;
}

type SessionLite = Pick<
  SyllabusSession,
  "id" | "courseCode" | "assessment" | "semester"
>;

/**
 * Recompute component scores for one semester from completed sessions.
 * Completing a session credits attendance for its course.
 * assessment field also credits assignment / quiz / exam buckets.
 */
export function computeCourseGrades(
  semester: number,
  courseCodes: string[],
  allSessions: SessionLite[],
  completedIds: Set<string>
): Omit<CourseGrade, "id">[] {
  return courseCodes.map((courseCode) => {
    const courseSessions = allSessions.filter(
      (s) => s.semester === semester && s.courseCode === courseCode
    );
    const completed = courseSessions.filter((s) => completedIds.has(s.id));
    const total = Math.max(courseSessions.length, 1);
    const attendanceScore = (completed.length / total) * 100;

    const by = (kind: SessionLite["assessment"]) => {
      const pool = courseSessions.filter((s) => s.assessment === kind);
      if (pool.length === 0) {
        // No dedicated sessions: mirror attendance so GPA can progress fairly
        return attendanceScore;
      }
      const done = pool.filter((s) => completedIds.has(s.id)).length;
      return (done / pool.length) * 100;
    };

    return {
      semester,
      courseCode,
      attendanceScore: round1(attendanceScore),
      assignmentScore: round1(by("assignment")),
      quizScore: round1(by("quiz")),
      examScore: round1(by("exam")),
    };
  });
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

export const SEMESTER_UNLOCK_GPA = 2.0;
