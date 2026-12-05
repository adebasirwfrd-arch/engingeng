export type TaskType =
  | "grammar_lesson"
  | "vocab_srs"
  | "speaking_prompt"
  | "writing_prompt"
  | "listening_drill"
  | "mock_test";

export type PathTask = {
  id: string;
  type: TaskType;
  title: string;
  estimatedMinutes: number;
};

export type PathDay = {
  day: number;
  phase: "Foundation & Grammar Basics" | "Production & Fluency" | "Test Simulation & Polish";
  focus: string[];
  requiredTasks: PathTask[];
  optionalTasks: PathTask[];
};

const PHASE1 = "Foundation & Grammar Basics" as const;
const PHASE2 = "Production & Fluency" as const;
const PHASE3 = "Test Simulation & Polish" as const;

const FOCUS_ROTATION = [
  ["articles", "present tenses", "academic vocab"],
  ["past simple vs present perfect", "prepositions", "email tone"],
  ["subject-verb agreement", "conditionals intro", "opinion speaking"],
  ["passive voice", "connectors", "paragraph structure"],
  ["modals", "countable nouns", "summarizing aloud"],
  ["relative clauses", "collocations", "timed writing"],
  ["reported speech", "word forms", "shadowing"],
  ["gerunds & infinitives", "academic verbs", "problem-solution talk"],
  ["comparatives", "discourse markers", "listening gist"],
  ["articles review", "error correction", "rewrite practice"],
];

function phaseFor(day: number): PathDay["phase"] {
  if (day <= 30) return PHASE1;
  if (day <= 60) return PHASE2;
  return PHASE3;
}

function buildDay(day: number): PathDay {
  const phase = phaseFor(day);
  const focus = FOCUS_ROTATION[(day - 1) % FOCUS_ROTATION.length];
  const requiredTasks: PathTask[] = [
    {
      id: `d${day}-srs`,
      type: "vocab_srs",
      title: "Review due SRS cards",
      estimatedMinutes: 10,
    },
    {
      id: `d${day}-speak`,
      type: "speaking_prompt",
      title: "Record one speaking response",
      estimatedMinutes: 8,
    },
    {
      id: `d${day}-write`,
      type: "writing_prompt",
      title: "Write one paragraph response",
      estimatedMinutes: 12,
    },
  ];

  if (day % 3 === 1) {
    requiredTasks.unshift({
      id: `d${day}-grammar`,
      type: "grammar_lesson",
      title: `Grammar focus: ${focus[0]}`,
      estimatedMinutes: 8,
    });
  }

  if (phase === PHASE3 && day % 7 === 0) {
    requiredTasks.push({
      id: `d${day}-mock`,
      type: "mock_test",
      title: "Mini mock section",
      estimatedMinutes: 20,
    });
  }

  const optionalTasks: PathTask[] = [
    {
      id: `d${day}-listen`,
      type: "listening_drill",
      title: "Listening drill (TTS)",
      estimatedMinutes: 8,
    },
  ];

  if (phase === PHASE2) {
    optionalTasks.push({
      id: `d${day}-shadow`,
      type: "speaking_prompt",
      title: "Extra shadowing round",
      estimatedMinutes: 5,
    });
  }

  return { day, phase, focus, requiredTasks, optionalTasks };
}

/** Hardcoded 90-day curriculum seed (customize later) */
export const PATH_90_DAYS: PathDay[] = Array.from({ length: 90 }, (_, i) =>
  buildDay(i + 1)
);
