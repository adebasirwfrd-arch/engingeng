import type { DeepWritingPack, LessonContent } from "./types";
import { ENG104_PACKS_A } from "./writing-eng104-a";
import { ENG104_PACKS_B } from "./writing-eng104-b";
import { ENG203_PACKS_A } from "./writing-eng203-a";
import { ENG203_PACKS_B } from "./writing-eng203-b";
import { ENG301_PACKS_A } from "./writing-eng301-a";
import { ENG301_PACKS_B } from "./writing-eng301-b";
import { ENG401_PACKS_A } from "./writing-eng401-a";
import { ENG401_PACKS_B } from "./writing-eng401-b";

/** Keyed by exact topic strings from catalog.ts (ENG104, ENG203, ENG301, ENG401). */
export const WRITING_PACKS: Record<string, DeepWritingPack> = {
  ...ENG104_PACKS_A,
  ...ENG104_PACKS_B,
  ...ENG203_PACKS_A,
  ...ENG203_PACKS_B,
  ...ENG301_PACKS_A,
  ...ENG301_PACKS_B,
  ...ENG401_PACKS_A,
  ...ENG401_PACKS_B,
};

export function getWritingPack(topic: string): LessonContent | null {
  return WRITING_PACKS[topic] ?? null;
}
