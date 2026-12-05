import type { DeepWritingPack, LessonContent } from "./types";

export const EAP_ATTRIBUTION =
  "Original ExamCoach EAP material (Cambridge-informed pedagogy).";

type PackDraft = Omit<LessonContent, "input"> & {
  input: Omit<LessonContent["input"], "attribution" | "wordCount">;
};

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function writingPack(draft: PackDraft): DeepWritingPack {
  return {
    ...draft,
    input: {
      ...draft.input,
      text: draft.input.text.trim(),
      attribution: EAP_ATTRIBUTION,
      wordCount: countWords(draft.input.text),
    },
  };
}
