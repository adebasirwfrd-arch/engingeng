import type { CourseDef } from "../catalog";
import type { LessonContent } from "./types";
import { getSpeakingPack } from "./speaking-packs";
import { getSupportLesson } from "./support-builder";
import { getWritingPack } from "./writing-packs";

export type { LessonContent, LessonLanguage, GenreMove, LessonCheck } from "./types";

function asLab(lesson: LessonContent, topic: string): LessonContent {
  return {
    ...lesson,
    lectureTitle: `Lab briefing: ${topic}`,
    whyItMatters:
      "Saturday labs still begin with academic input. Then you produce speaking and writing in one timed block — the Cambridge seminar-to-assignment rhythm.",
    preTask:
      "Skim key language for two minutes. Circle three chunks you will force into both speech and writing today.",
    teach: [
      "Re-read genre moves and key language; do not skip straight to the timer.",
      "Speak first under time, then write from the same plan — dual-mode reuse.",
      "In your improvement note, name one phrase and one structural fix for Monday.",
      ...lesson.teach.slice(0, 4),
    ],
    productionBrief: {
      ...lesson.productionBrief,
      task: `${lesson.productionBrief.task} Lab rule: complete both a spoken and a written output before you finish.`,
      timeMinutes: Math.min(35, lesson.productionBrief.timeMinutes + 10),
    },
    studyMinutes: Math.min(18, lesson.studyMinutes),
  };
}

/**
 * Cambridge-informed EAP lesson for a syllabus session.
 * Writing + speaking courses use deep handcrafted packs; other courses use
 * a substantial support seminar builder.
 */
export function buildLessonContent(
  course: CourseDef,
  topic: string,
  week: number,
  sessionKind: "class" | "lab"
): LessonContent {
  let lesson: LessonContent | null = null;

  if (course.skillBias === "writing") {
    lesson = getWritingPack(topic);
  } else if (course.skillBias === "speaking") {
    lesson = getSpeakingPack(topic);
  }

  if (!lesson) {
    lesson = getSupportLesson(course, topic, week);
  }

  if (sessionKind === "lab") {
    return asLab(lesson, topic);
  }

  return lesson;
}
