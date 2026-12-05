export type LessonLanguage = {
  phrase: string;
  meaning: string;
  academicUse: string;
  weakAlternative: string;
};

export type GenreMove = {
  move: string;
  signal: string;
  purpose: string;
};

export type LessonCheck = { question: string; answer: string };

export type LessonContent = {
  lectureTitle: string;
  learningOutcomes: string[];
  whyItMatters: string;
  preTask: string;
  input: {
    kind: "reading" | "lecture_transcript" | "dialogue" | "model_analysis";
    title: string;
    attribution: string;
    wordCount: number;
    text: string;
  };
  genreMoves: GenreMove[];
  teach: string[]; // 6-8 seminar teaching points specific to THIS topic
  keyLanguage: LessonLanguage[]; // 6-8 items
  seminarPrompts: string[]; // 3 critical discussion prompts
  productionBrief: {
    task: string;
    timeMinutes: number;
    wordOrSpeakTarget: string;
    successCriteria: string[]; // 4-5 rubric bullets Cambridge-style
  };
  annotatedModel: {
    label: string;
    text: string;
    annotations: string[]; // what each section/move does
  };
  pitfalls: string[];
  checks: LessonCheck[]; // 5 questions: 2 factual, 2 applied, 1 transfer
  studyMinutes: number; // 22-28 for class
};

export type DeepWritingPack = LessonContent;
