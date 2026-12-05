import type { SemesterRecord, SessionProgress, SyllabusSession } from "@prisma/client";
import { SEMESTER_UNLOCK_GPA } from "./grading";

export type SessionWithProgress = SyllabusSession & {
  progress: SessionProgress | null;
};

export function isSemesterUnlocked(
  semester: number,
  records: Pick<SemesterRecord, "semester" | "gpa" | "unlocked">[]
) {
  if (semester <= 1) return true;
  const prev = records.find((r) => r.semester === semester - 1);
  if (!prev) return false;
  return prev.unlocked && prev.gpa >= SEMESTER_UNLOCK_GPA;
}

/**
 * Session N unlocks when:
 * - its semester is unlocked, AND
 * - it is the first session overall, OR previous sortOrder session is completed
 */
export function isSessionUnlocked(
  session: Pick<SyllabusSession, "sortOrder" | "semester">,
  sessions: Pick<SyllabusSession, "sortOrder" | "semester">[],
  completedIds: Set<string>,
  sessionByOrder: Map<number, { id: string }>,
  semesterUnlocked: boolean
) {
  if (!semesterUnlocked) return false;
  if (session.sortOrder === 0) return true;
  const prev = sessionByOrder.get(session.sortOrder - 1);
  if (!prev) return false;
  // Crossing into a new semester is already gated by semesterUnlocked
  return completedIds.has(prev.id);
}

export function buildUnlockMaps(
  sessions: SessionWithProgress[],
  semesterRecords: Pick<SemesterRecord, "semester" | "gpa" | "unlocked">[]
) {
  const completedIds = new Set(
    sessions.filter((s) => s.progress?.completed).map((s) => s.id)
  );
  const byOrder = new Map(sessions.map((s) => [s.sortOrder, { id: s.id }]));

  const unlockedSemester = new Map<number, boolean>();
  for (let sem = 1; sem <= 4; sem++) {
    unlockedSemester.set(sem, isSemesterUnlocked(sem, semesterRecords));
  }

  const unlockedSession = new Map<string, boolean>();
  for (const s of sessions) {
    unlockedSession.set(
      s.id,
      isSessionUnlocked(
        s,
        sessions,
        completedIds,
        byOrder,
        unlockedSemester.get(s.semester) ?? false
      )
    );
  }

  return { completedIds, unlockedSemester, unlockedSession };
}

export function currentSessionId(
  sessions: SessionWithProgress[],
  unlockedSession: Map<string, boolean>
) {
  const sorted = [...sessions].sort((a, b) => a.sortOrder - b.sortOrder);
  const next = sorted.find(
    (s) => unlockedSession.get(s.id) && !s.progress?.completed
  );
  return next?.id ?? sorted.find((s) => unlockedSession.get(s.id))?.id ?? null;
}
