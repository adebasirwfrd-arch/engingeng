export type CourseDef = {
  code: string;
  name: string;
  skillBias: "writing" | "speaking" | "grammar" | "vocab" | "listening" | "integrated";
  topics: string[]; // 12 week topics (index 0 = week 1)
};

export type SemesterDef = {
  number: 1 | 2 | 3 | 4;
  title: string;
  cefr: string;
  focus: string;
  courses: CourseDef[];
};

export const PROGRAM = {
  code: "EAP-HSE",
  name: "EAP + HSE Oil & Gas Professional English (Drilling Services)",
  description:
    "Four-semester Cambridge-informed EAP path (writing & speaking) plus an HSE Advisor track for oil & gas drilling services: toolbox talks, Stop Work, incident English, client audits, SIMOPS. Original ExamCoach content — not official operator/OEM training.",
} as const;

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export type DayName = (typeof DAYS)[number];

/**
 * God-tier path emphasis:
 * - Every week forces writing AND speaking (Fri deep-dive + Sat lab).
 * - Semesters follow Cambridge EAP progression: paragraph → argument → research authoring;
 *   short turns → seminar → presentation → debate.
 */
export const SEMESTERS: SemesterDef[] = [
  {
    number: 1,
    title: "Foundation",
    cefr: "B1 → B2",
    focus:
      "Accurate cores for production: grammar that serves writing/speaking, AWL starters, short spoken turns, sentence-to-paragraph writing",
    courses: [
      {
        code: "ENG101",
        name: "Grammar for Academic Production",
        skillBias: "grammar",
        topics: [
          "Articles and noun phrases in academic sentences",
          "Present simple for definitions and general truths",
          "Past simple vs present perfect in academic recount",
          "Subject-verb agreement under complex subjects",
          "Countable/uncountable nouns (evidence, research, data)",
          "Prepositions in academic chunks (in terms of, with regard to)",
          "Modals for advice, possibility, and soft claims",
          "Comparatives for evaluation (more effective than)",
          "Zero and first conditionals for cause-result",
          "Question forms for seminars and clarification",
          "Clause combining: and/but/so/because with precision",
          "Error clinic: high-frequency ESL mistakes in drafts and speech",
        ],
      },
      {
        code: "ENG102",
        name: "Core Academic Vocabulary",
        skillBias: "vocab",
        topics: [
          "Survival academic verbs (analyze, assess, argue, claim)",
          "Education and study collocations",
          "Cause-effect language for paragraphs",
          "Compare-contrast language for speaking turns",
          "Stance markers (clearly, arguably, in my view)",
          "Research nouns (method, finding, limitation)",
          "Sequence markers for oral explanations",
          "Problem-solution vocabulary sets",
          "Abstract nouns for topic sentences",
          "Word families: noun/verb/adj for paraphrasing",
          "Reporting verbs (show, suggest, indicate)",
          "Active recall exam: B1 to B2 productive vocab",
        ],
      },
      {
        code: "ENG103",
        name: "Spoken Interaction Foundations",
        skillBias: "speaking",
        topics: [
          "Asking for study help clearly and politely",
          "Checking understanding and repairing breakdowns",
          "15s prep / 45s speak: personal academic narrative",
          "Describing a simple process step by step",
          "Giving a short opinion with one reason",
          "Agreeing and disagreeing with soft language",
          "Asking clarifying questions in a seminar",
          "Summarizing a short text in 60 seconds",
          "Emphasizing key words for intelligibility",
          "Reducing fillers with silent pauses",
          "Pace control: target 120-150 WPM",
          "Spoken portfolio: three best recordings review",
        ],
      },
      {
        code: "ENG104",
        name: "Sentences to Paragraphs",
        skillBias: "writing",
        topics: [
          "Organising ideas before writing (Cambridge-style planning)",
          "Linking words for addition, contrast, result",
          "Topic sentence precision",
          "Paragraph unity: one controlling idea",
          "Support: example, reason, mini-evidence",
          "Concluding sentences that close the loop",
          "Cause-effect paragraph (100-130 words)",
          "Compare-contrast paragraph",
          "Problem-solution paragraph",
          "Email to a professor: request and tone",
          "Self-edit checklist: ESL error patterns",
          "Timed paragraph exam (120 words, 20 minutes)",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Production",
    cefr: "B2",
    focus:
      "Cambridge Academic English B2 skills: seminar talk, process presentations, drafting arguments, paraphrasing, academic style grammar",
    courses: [
      {
        code: "ENG201",
        name: "Grammar for Academic Style",
        skillBias: "grammar",
        topics: [
          "Noun phrases for dense academic meaning",
          "Present perfect vs past simple in literature mentions",
          "Passive voice for process and objectivity",
          "Relative clauses to pack definitions",
          "Modal expressions for levels of certainty (hedging)",
          "Second and third conditionals for hypothetical critique",
          "Reported speech and reporting clauses",
          "Participle clauses for concise style",
          "Inversion for emphasis (rare but useful)",
          "Cohesion: reference, substitution, ellipsis",
          "Sentence variety under timed writing",
          "Grammar for speaking: accurate chunks under pressure",
        ],
      },
      {
        code: "ENG202",
        name: "Seminar Speaking & Presentations",
        skillBias: "speaking",
        topics: [
          "Outlining an issue and stating your position",
          "Putting forward a point with a warrant",
          "Agreeing, disagreeing, and partial agreement",
          "Describing a process in a mini-presentation",
          "Signposting language for short talks",
          "Referring to a simple visual (chart/table)",
          "Handling one follow-up question",
          "Seminar turn-taking and polite interruption",
          "DET/TOEFL-style independent speaking templates",
          "Listen-then-speak: note capture to oral summary",
          "Self-critique with fluency rubric",
          "Speaking midterm: 3-minute recorded talk",
        ],
      },
      {
        code: "ENG203",
        name: "Paragraphs, Reports & Paraphrase",
        skillBias: "writing",
        topics: [
          "Understanding essay/report questions",
          "Planning main paragraphs before drafting",
          "Drafting and building a short argument",
          "Linking words 2: concession and emphasis",
          "Paraphrasing without changing meaning",
          "Avoiding plagiarism: citation habits (basic)",
          "Writing a short data-description report",
          "Language for trends and comparison",
          "Definitions: formal vs everyday wording",
          "Drafting then revising content (v1 to v2)",
          "Peer-style checklist: language/structure/content",
          "Timed short report exam (150-180 words)",
        ],
      },
      {
        code: "ENG204",
        name: "Intelligibility & Fluency Lab",
        skillBias: "speaking",
        topics: [
          "Word stress in academic vocabulary",
          "Sentence stress on content words",
          "Thought-group chunking",
          "Linking and weak forms for natural flow",
          "Intonation: statements, lists, questions",
          "Shadowing academic model sentences",
          "Consonant endings that carry grammar (-ed/-s)",
          "Clarity over accent: listener-first goals",
          "Repair phrases when you lose a word",
          "Filler audit from your own transcripts",
          "Fluency sets: 4x45s with improvement note",
          "Pronunciation portfolio check",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Academic",
    cefr: "B2 → C1",
    focus:
      "ADTIS-style academic skills: essay architecture, lecture notes to output, presentations with Q&A, seminar strategies",
    courses: [
      {
        code: "ENG301",
        name: "Essay Writing & Argument",
        skillBias: "writing",
        topics: [
          "What counts as good academic writing",
          "Thesis statements that control the essay",
          "Introductions: context, gap, map",
          "Body paragraphs: claim, support, link",
          "Counterargument and rebuttal",
          "Compare-contrast essay patterns",
          "Using evidence without quote-dumping",
          "Hedging and boosting with precision",
          "Coherence across the whole essay",
          "Conclusions that synthesize (not repeat)",
          "Editing and polishing (Cambridge ADTIS week-4 skill)",
          "Timed argumentative essay (25-30 minutes)",
        ],
      },
      {
        code: "ENG302",
        name: "Lecture to Speaking/Writing",
        skillBias: "listening",
        topics: [
          "Preparing for lectures: predict from title/visuals",
          "Signposting language in lectures",
          "Note grids: concept / example / result",
          "Listening for definitions and key terms",
          "Listening for stance and certainty",
          "Post-lecture discussion turns",
          "Notes to 90-second oral summary",
          "Notes to 120-word written summary",
          "Campus/conversation listening (TOEFL shape)",
          "Paraphrase traps in comprehension questions",
          "Integrated listening-to-speak set",
          "Integrated listening-to-write mini-mock",
        ],
      },
      {
        code: "ENG303",
        name: "Presentation Skills",
        skillBias: "speaking",
        topics: [
          "What makes a good academic presentation",
          "Opening hooks that earn attention",
          "Structure: preview, body, takeaway",
          "Signposting and slide talk-track",
          "Describing visuals without reading them",
          "Voice: pace, pause, projection",
          "Persuasive mini-presentation (2-3 min)",
          "Teaching a concept to a peer",
          "Q&A: answering clearly under pressure",
          "Polishing a presentation (content + delivery)",
          "Record, transcript, rubric self-score",
          "Presentation exam: 3-4 minutes + one question",
        ],
      },
      {
        code: "ENG304",
        name: "Seminar, Debate & Test Speaking",
        skillBias: "speaking",
        topics: [
          "Seminar strategies: from notes to contribution",
          "Verbal dexterity: short debate rounds",
          "Steel-manning the other side",
          "Timed rebuttal (45 seconds)",
          "TOEFL independent speaking templates",
          "DET speak-about-image tactics",
          "Read-then-speak paraphrase control",
          "Common topic banks: education & technology",
          "Common topic banks: environment & society",
          "Scoring rubrics: what raters punish",
          "Weak-to-strong sample upgrades",
          "Full speaking mini-mock (multi-task)",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Mastery",
    cefr: "C1",
    focus:
      "Research authoring, full integrated sims, debate leadership, capstone writing+speaking portfolio (Cambridge in-sessional productive focus)",
    courses: [
      {
        code: "ENG401",
        name: "Research Writing",
        skillBias: "writing",
        topics: [
          "Research question clarity",
          "Source evaluation and credibility",
          "Synthesizing across sources",
          "Literature-review paragraph moves",
          "Methods/results language patterns",
          "Discussion and limitation moves",
          "Abstracts and executive summaries",
          "Discipline tone: science vs humanities habits",
          "Advanced paraphrase and citation discipline",
          "Writing surgery: sentence-level clarity",
          "Peer-style review: language/structure/content/conventions",
          "Short research paper timed draft (400-600 words)",
        ],
      },
      {
        code: "ENG402",
        name: "Integrated Skills Simulation",
        skillBias: "integrated",
        topics: [
          "Reading-listening-writing chain (TOEFL shape)",
          "DET interactive writing patterns",
          "Note-to-essay in 20 minutes",
          "Note-to-speak in 60 seconds",
          "Multi-section stamina and pacing",
          "Mode-switching without panic",
          "Error triage under time pressure",
          "Rubric-based self score prediction",
          "Weakest-skill targeting plan",
          "Half mock: speaking-heavy day",
          "Half mock: writing-heavy day",
          "Full-length timed simulation day",
        ],
      },
      {
        code: "ENG403",
        name: "Debate & Critical Speaking",
        skillBias: "speaking",
        topics: [
          "Claim, warrant, evidence in speech",
          "Spotting weak arguments live",
          "Concession without collapse",
          "Structured disagreement phrases",
          "Policy debate: education access",
          "Policy debate: technology and society",
          "Ethical dilemma short response",
          "Chairing a short seminar segment",
          "Critical questions to ask a text aloud",
          "Persuasion vs manipulation cues",
          "Recorded debate round + transcript audit",
          "Debate final: opening + rebuttal + close",
        ],
      },
      {
        code: "ENG404",
        name: "Capstone Portfolio",
        skillBias: "integrated",
        topics: [
          "Audit speaking portfolio samples",
          "Audit writing portfolio samples",
          "Personal error profile (grammar + discourse)",
          "Target score gap analysis (TOEFL/DET)",
          "Full speaking block under exam timing",
          "Full writing block under exam timing",
          "DET-style mixed productive block",
          "Rewrite weakest essay to C1 standard",
          "Re-record weakest speaking set",
          "Capstone mock exam day 1",
          "Capstone mock exam day 2",
          "Graduation review: next native-level goals",
        ],
      },
    ],
  },
];
