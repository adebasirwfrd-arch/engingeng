import type { LessonContent } from "./lessons/types";

export type SyllabusTaskType =
  | "grammar_lesson"
  | "vocab_srs"
  | "speaking_prompt"
  | "writing_prompt"
  | "listening_drill"
  | "mock_test"
  | "review";

export type SyllabusTask = {
  type: SyllabusTaskType;
  title: string;
  href: string;
};

export type GeneratedSession = {
  id: string;
  sortOrder: number;
  semester: number;
  week: number;
  day: string;
  dayIndex: number;
  courseCode: string;
  courseName: string;
  topic: string;
  objectives: string[];
  materials: string[];
  requiredTasks: SyllabusTask[];
  lesson: LessonContent;
  estimatedMinutes: number;
  assessment: "attendance" | "assignment" | "quiz" | "exam";
  sessionKind: "class" | "lab";
};

export const TASK_HREF: Record<SyllabusTaskType, string> = {
  grammar_lesson: "/srs",
  vocab_srs: "/srs",
  speaking_prompt: "/speaking",
  writing_prompt: "/writing",
  listening_drill: "/speaking",
  mock_test: "/test-sim",
  review: "/srs",
};
