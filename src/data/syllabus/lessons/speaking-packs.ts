import type { LessonContent } from "./types";
import { ENG103_PACKS } from "./speaking/eng103";
import { ENG202_PACKS } from "./speaking/eng202";
import { ENG204_PACKS } from "./speaking/eng204";
import { ENG303_PACKS } from "./speaking/eng303";
import { ENG304_PACKS } from "./speaking/eng304";
import { ENG403_PACKS } from "./speaking/eng403";

export type { LessonContent };

/** Authoring shape: attribution and wordCount are filled in by the loader. */
export type SpeakingPackDraft = Omit<LessonContent, "input"> & {
  input: Omit<LessonContent["input"], "attribution" | "wordCount">;
};

export const SPEAKING_ATTRIBUTION =
  "Original ExamCoach EAP material (Cambridge-informed pedagogy).";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function finalize(draft: SpeakingPackDraft): LessonContent {
  return {
    ...draft,
    input: {
      ...draft.input,
      attribution: SPEAKING_ATTRIBUTION,
      wordCount: countWords(draft.input.text),
    },
  };
}

export const SPEAKING_PACKS_BY_COURSE: Record<string, Record<string, SpeakingPackDraft>> = {
  ENG103: ENG103_PACKS,
  ENG202: ENG202_PACKS,
  ENG204: ENG204_PACKS,
  ENG303: ENG303_PACKS,
  ENG304: ENG304_PACKS,
  ENG403: ENG403_PACKS,
};

export const SPEAKING_PACKS: Record<string, LessonContent> = Object.fromEntries(
  Object.values(SPEAKING_PACKS_BY_COURSE).flatMap((packs) =>
    Object.entries(packs).map(([topic, draft]) => [topic, finalize(draft)] as const),
  ),
);

export function getSpeakingPack(topic: string): LessonContent | null {
  return SPEAKING_PACKS[topic] ?? null;
}
