import type { CourseDef } from "../catalog";
import type { LessonContent, LessonLanguage } from "./types";

const ATTRIBUTION =
  "Original ExamCoach EAP material (Cambridge-informed pedagogy).";

function words(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function hashTopic(topic: string): number {
  let h = 0;
  for (let i = 0; i < topic.length; i++) h = (h * 31 + topic.charCodeAt(i)) >>> 0;
  return h;
}

function grammarLanguages(topic: string): LessonLanguage[] {
  return [
    {
      phrase: `In academic writing, ${topic.split(" ")[0]?.toLowerCase() ?? "this"} forms often appear when...`,
      meaning: "Frames the target form by discourse function, not only by rule name",
      academicUse: "Open a grammar-for-production note before drafting or speaking",
      weakAlternative: "Just remember the rule and hope it appears.",
    },
    {
      phrase: "A precise pattern is: Subject + form + complement",
      meaning: "Gives a reusable production skeleton",
      academicUse: "Build 3 exam-ready sentences before free writing",
      weakAlternative: "Make a sentence somehow.",
    },
    {
      phrase: "A common L1-transfer error is...",
      meaning: "Names the predictable mistake so you can audit drafts",
      academicUse: "Self-edit pass focused only on this form",
      weakAlternative: "My English is just bad.",
    },
    {
      phrase: "Under time pressure, prefer the safer pattern...",
      meaning: "Chooses accuracy over rare complexity in exams",
      academicUse: "Speaking and timed writing triage",
      weakAlternative: "Always use the most advanced form.",
    },
    {
      phrase: "Notice the meaning difference between A and B",
      meaning: "Form choice changes stance or time reference",
      academicUse: "Compare two near-synonymous sentences before choosing",
      weakAlternative: "They mean the same, so either is fine.",
    },
    {
      phrase: "Reuse the form immediately in speech: ...",
      meaning: "Moves grammar from recognition to retrieval",
      academicUse: "Say two sentences aloud without reading",
      weakAlternative: "Highlight the rule in your notes only.",
    },
  ];
}

function vocabLanguages(): LessonLanguage[] {
  return [
    {
      phrase: "This term refers to...",
      meaning: "Gives a precise academic definition",
      academicUse: "Open a paragraph or seminar turn with a clear definition",
      weakAlternative: "It is kind of like...",
    },
    {
      phrase: "It commonly collocates with...",
      meaning: "Teaches word partners, not isolated translations",
      academicUse: "Record verb+noun / adj+noun pairs in SRS",
      weakAlternative: "Memorise the Indonesian gloss only.",
    },
    {
      phrase: "The evidence suggests that...",
      meaning: "Reporting + hedging stance verb",
      academicUse: "Introduce findings without overclaiming",
      weakAlternative: "The evidence proves that...",
    },
    {
      phrase: "A further implication is...",
      meaning: "Moves from fact to significance",
      academicUse: "Close a body paragraph or oral summary",
      weakAlternative: "And also another thing is...",
    },
    {
      phrase: "In contrast to X, Y...",
      meaning: "Compare-contrast academic linker",
      academicUse: "Seminar disagreement and compare paragraphs",
      weakAlternative: "But Y is different.",
    },
    {
      phrase: "I will use this word to mean...",
      meaning: "Forces productive intention before output",
      academicUse: "Plan 5 target words before speaking/writing",
      weakAlternative: "I might use some advanced words if I remember.",
    },
  ];
}

function listeningLanguages(): LessonLanguage[] {
  return [
    {
      phrase: "The lecturer first defines...",
      meaning: "Reports structure from notes",
      academicUse: "Oral summary opening",
      weakAlternative: "So the lecture was about many things...",
    },
    {
      phrase: "An example given is...",
      meaning: "Transfers example column from notes",
      academicUse: "Support a concept in 90-second summary",
      weakAlternative: "There was some example I forgot.",
    },
    {
      phrase: "The key implication is...",
      meaning: "Ends with significance, not a list",
      academicUse: "Written and spoken lecture summaries",
      weakAlternative: "That is all I heard.",
    },
    {
      phrase: "The speaker sounds certain / tentative when...",
      meaning: "Tracks stance and hedging in lectures",
      academicUse: "Listening for attitude questions",
      weakAlternative: "Ignore tone; only copy nouns.",
    },
    {
      phrase: "According to the lecture,...",
      meaning: "Attribution without plagiarism of exact wording",
      academicUse: "Integrated speaking/writing openings",
      weakAlternative: "Copy the lecturer's sentence word for word.",
    },
    {
      phrase: "This connects to my earlier point that...",
      meaning: "Integrates notes across sections",
      academicUse: "Longer oral reconstructions",
      weakAlternative: "Next random point...",
    },
  ];
}

function integratedLanguages(): LessonLanguage[] {
  return [
    {
      phrase: "According to the source,...",
      meaning: "Attributes before evaluating",
      academicUse: "Integrated TOEFL-style responses",
      weakAlternative: "Someone said something about...",
    },
    {
      phrase: "This connects to my earlier point that...",
      meaning: "Links reading/listening to your claim",
      academicUse: "Speak/write after notes",
      weakAlternative: "Also, unrelated idea...",
    },
    {
      phrase: "In other words,...",
      meaning: "Paraphrase control under time",
      academicUse: "Avoid copying source language",
      weakAlternative: "Copy long chunks from the text.",
    },
    {
      phrase: "The sources agree that...; however,...",
      meaning: "Synthesis + contrast",
      academicUse: "Multi-source writing",
      weakAlternative: "Source 1 says A. Source 2 says B.",
    },
    {
      phrase: "A limitation of this evidence is...",
      meaning: "Critical academic stance",
      academicUse: "C1 discussion and debate",
      weakAlternative: "The evidence is perfect.",
    },
    {
      phrase: "Overall, the most defensible claim is...",
      meaning: "Closes with calibrated certainty",
      academicUse: "Timed integrated conclusions",
      weakAlternative: "So yeah, that is it.",
    },
  ];
}

function grammarReading(topic: string): string {
  return `Grammar in a Cambridge-style EAP classroom is not a museum of rules. It is a production resource. Today's focus — ${topic} — matters because lecturers, essay markers and seminar partners judge you on whether the form you choose matches the meaning you intend under time pressure.

Start with meaning. Before you name the tense, article or clause type, ask what job the sentence must do. Does it define a general truth, report a completed study, soften a claim, pack a definition into a noun phrase, or mark a hypothetical critique? Form follows function. Students who memorise metalanguage without this question often produce sentences that are locally correct and globally wrong for the task.

Next, notice authentic academic examples. In published academic prose, ${topic.toLowerCase()} typically clusters in predictable discourse moves: definitions, methods, limitations, and evaluations. Your job is to steal the pattern, not the citation. Write the skeleton on a card: subject slot, form slot, complement slot. Then fill it three times with your own course content.

Third, confront transfer. Indonesian and many other L1s push English toward article omission, tense flattening, or word-order calques. For this topic, expect a high-frequency error and design a two-minute audit that looks only for that error in your last paragraph or transcript. Narrow audits beat vague "check grammar" advice.

Fourth, rehearse under retrieval conditions. Recognition (choosing the right option in a quiz) is cheaper than production (writing and saying the form while thinking about ideas). After three accurate written sentences, cover them and speak two aloud. If you hesitate, the form is not yet exam-ready.

Finally, connect today's form to this week's writing or speaking assignment. Grammar that never leaves the exercise page will not appear when you need hedging in an essay or clarity in a seminar turn. The seminar question is always: where will I use this before tomorrow?`;
}

function vocabReading(topic: string): string {
  return `Academic vocabulary learning fails when it stops at translation. Cambridge-informed EAP vocabulary teaching treats words as tools for stance, precision and paraphrase. This session's set — ${topic} — should leave your notes as meaning + collocation + one sentence you could actually use in a paragraph or seminar turn.

Precision beats decoration. Markers prefer a common verb used accurately (suggest, indicate, argue, assess) over a rare synonym used wrongly. Build a small productive core: reporting verbs, abstract nouns for topic sentences, and linkers that show logical relation rather than spoken filler.

Collocation is the difference between sounding academic and sounding translated. Record partners: conduct research, draw a distinction, raise a concern, pose a challenge. When you review SRS cards, cover the collocation and produce it, then produce a full sentence. A word without a partner is only half learned.

Stance vocabulary matters as much as content vocabulary. Clearly, arguably, in my view, the evidence suggests — these phrases control how strongly you commit. Over-boosting (proves, always, never) is a common CEFR B2 ceiling. Practice rewriting absolute claims into hedged academic claims without emptying them of meaning.

Finally, force reuse today. Choose five targets from this set. Speak for sixty seconds using all five. Then write 100 words using the same five. Immediate dual-mode reuse is closer to exam demands than a quiet highlight session. Vocabulary becomes yours only when retrieval is effortful and purposeful.`;
}

function listeningReading(topic: string): string {
  return `Lecturer: Good morning. Today we practise a lecture skill that separates students who survive university listening from students who only recognise words: ${topic}. I will model the habit, then you will recreate it from notes.

First, prepare. Before a lecture starts, read the title and any slide headings. Predict likely sections: definition, example, contrast, caveat, implication. Prediction is not guessing the content perfectly; it is warming the categories your notes will use.

Second, listen for structure, not for a transcript. When I say "The key point is" or "By contrast" or "What this suggests," those are signposts. Capture concept / example / result in a grid. If you try to write full sentences, you will miss the next move.

Third, track stance. Academic speakers often hedge: may, appears to, one interpretation. Certainty language and tentativeness language change what you should report later. A summary that turns a cautious claim into a fact is inaccurate even if the nouns are right.

Fourth, convert notes immediately. A ninety-second oral summary and a one-hundred-twenty-word written summary force you to choose what mattered. That conversion is the real test of listening for EAP, because seminars and exams rarely ask you to replay audio; they ask you to use what you understood.

To summarise: predict, note by move, watch stance, then produce. That cycle is the lecture-skills method we will reuse for the rest of the semester.`;
}

function integratedReading(topic: string): string {
  return `Integrated academic tasks ask you to do what university assessment actually does: understand a source, hold the ideas in notes, then speak and write without dumping the original wording. Today's briefing focuses on ${topic}.

Begin with source structure. Whether the input is a reading, a short lecture, or both, identify the controlling claim, the support, and any limitation. Your notes should be paraphrase-ready: keywords and relations, not copied clauses.

Next, decide your response architecture before you open your mouth or start typing. For a speaking turn: position, support from source, implication, close. For a paragraph: topic sentence, attributed support, your link, conclusion. Architecture reduces panic when the clock is running.

Then manage attribution and paraphrase together. "According to the source" is necessary but not sufficient; you must change structure and vocabulary while keeping meaning. If your sentence still follows the source's clause order, rewrite it.

Under time pressure, triage errors. Meaning and task completion outrank rare grammar. A clear, attributed, coherent response with simple accurate forms usually scores higher than a broken attempt at complexity.

Close with a calibrated claim. Integrated tasks reward students who can say what the source supports — and what it does not. That critical finish is a C1 habit, and it is trainable with short daily chains: notes → speak → write → one improvement note.`;
}

function buildSupportLesson(
  course: CourseDef,
  topic: string,
  week: number
): LessonContent {
  const bias = course.skillBias;
  const n = hashTopic(topic) + week;

  const inputText =
    bias === "grammar"
      ? grammarReading(topic)
      : bias === "vocab"
        ? vocabReading(topic)
        : bias === "listening"
          ? listeningReading(topic)
          : integratedReading(topic);

  const kind =
    bias === "listening"
      ? ("lecture_transcript" as const)
      : bias === "grammar"
        ? ("model_analysis" as const)
        : ("reading" as const);

  const keyLanguage =
    bias === "grammar"
      ? grammarLanguages(topic)
      : bias === "vocab"
        ? vocabLanguages()
        : bias === "listening"
          ? listeningLanguages()
          : integratedLanguages();

  const productionTask =
    bias === "grammar"
      ? `Write 6 accurate academic sentences using today's focus (${topic}), then speak 3 of them aloud without reading. Submit one before/after edit pair showing a transfer error you fixed.`
      : bias === "vocab"
        ? `Select 8 targets from "${topic}". Write one 120-word paragraph using all 8, then deliver a 60-second talk using at least 5.`
        : bias === "listening"
          ? `Using a concept/example/result grid on "${topic}", deliver a 90-second oral summary and a 120-word written summary. Do not invent details not in your notes.`
          : `Complete an integrated chain on "${topic}": notes from the input → 60-90s oral response → 120-150 word written response, with clear attribution and paraphrase.`;

  return {
    lectureTitle: `${course.code} seminar: ${topic}`,
    learningOutcomes: [
      `Explain the academic function of today's focus (${topic}) in writing or speaking`,
      "Produce accurate examples under light time pressure, not only recognise them",
      "Transfer the target into this week's productive assignment with a short self-audit",
    ],
    whyItMatters:
      bias === "grammar"
        ? "In Cambridge-informed EAP, grammar is taught for academic production: essays, reports, and seminar turns — not for isolated multiple-choice glory."
        : bias === "vocab"
          ? "University markers reward precise, collocationally natural vocabulary used to build stance and argument."
          : bias === "listening"
            ? "Lecture listening at university is tested by what you can say and write afterwards, not by how many words you scribbled."
            : "Integrated tasks mirror real assessment: understand sources, then produce speech and writing from notes.",
    preTask: `In 90 seconds, write what you already believe "${topic}" requires you to do in an exam. You will revise that belief after the input.`,
    input: {
      kind,
      title: `Input briefing — ${topic}`,
      attribution: ATTRIBUTION,
      wordCount: words(inputText),
      text: inputText,
    },
    genreMoves: [
      {
        move: "Establish function",
        signal: "Why this language appears in essays/seminars",
        purpose: "Stops rule memorisation without discourse purpose",
      },
      {
        move: "Analyse examples",
        signal: "Strong vs weak academic realisations",
        purpose: "Makes criteria visible",
      },
      {
        move: "Name the trap",
        signal: "Transfer error or paraphrase failure",
        purpose: "Focuses the edit pass",
      },
      {
        move: "Force production",
        signal: "Write then speak / notes then summarise",
        purpose: "Builds exam retrieval",
      },
    ],
    teach: [
      `Today's technical focus is "${topic}". Treat it as a seminar input before drills.`,
      "Meaning and discourse function come before metalanguage labels.",
      "Build three reusable patterns you can deploy in an essay sentence and a spoken turn.",
      "Run a narrow audit for the single most likely error related to this topic.",
      "Produce under time: accuracy first, then speed.",
      "End with a transfer note: where this appears in your next writing or speaking task.",
      n % 2 === 0
        ? "Compare a weak student attempt with a stronger academic rewrite; list two upgrades."
        : "Explain the target to an imaginary peer in 45 seconds using one example.",
    ],
    keyLanguage,
    seminarPrompts: [
      `When does overusing patterns related to "${topic}" make writing sound unnatural?`,
      "Should accuracy or fluency win when time is almost gone? Defend a triage rule.",
      "How would you teach today's point to a classmate who only wants translations?",
    ],
    productionBrief: {
      task: productionTask,
      timeMinutes: bias === "listening" ? 25 : 20,
      wordOrSpeakTarget:
        bias === "speaking"
          ? "60-90 seconds + short note"
          : "120-150 words and/or 60-90 seconds spoken",
      successCriteria: [
        "Task completion: every required output is present",
        "Accuracy of today's target forms or vocabulary in context",
        "Academic tone: hedging, attribution, or definition where relevant",
        "Evidence of transfer: at least one sentence usable in an essay or seminar",
        "Self-audit note names one concrete improvement for tomorrow",
      ],
    },
    annotatedModel: {
      label: "Model productive turn",
      text:
        bias === "listening"
          ? "The lecturer defined the target skill, gave one concrete example, and closed with an implication for exam study. A useful example was capturing concept, example and result instead of full sentences. The key implication is that listening scores in EAP are really production scores after listening."
          : `The central claim is that "${topic}" must be practised as production, not only recognition. For instance, a student who writes three accurate sentences and then speaks two without notes is rehearsing exam retrieval. A common weakness is translating word-for-word from the first language, which often breaks collocation or article use. Overall, a short forced-output routine after every grammar or vocabulary input is more efficient than rereading notes.`,
      annotations: [
        "Opens with a controlling academic claim tied to the session topic.",
        "Adds an example that shows the production method.",
        "Names a typical learner weakness (transfer or recognition-only study).",
        "Closes with a transferable study implication.",
      ],
    },
    pitfalls: [
      "Studying the label for the form without producing a full academic sentence",
      "Copying model wording instead of rebuilding meaning in your own structure",
      "Skipping the spoken retrieval step after writing",
      "Trying to learn too many rare items instead of mastering high-utility patterns",
    ],
    checks: [
      {
        question: `What academic job does today's focus ("${topic}") help you perform?`,
        answer:
          "It supports a specific discourse function in essays or seminars (define, hedge, report, compare, summarise, etc.), not only a grammar quiz item.",
      },
      {
        question: "Why is recognition practice insufficient for EAP?",
        answer:
          "Exams and university tasks require retrieval while you also manage ideas, audience and time.",
      },
      {
        question: "What should a narrow edit audit look for?",
        answer:
          "One high-frequency error pattern related to today's focus, checked across the whole draft or transcript.",
      },
      {
        question: "Name two outputs that prove you can use today's language.",
        answer:
          "A written academic sentence/paragraph and a spoken turn produced without reading the model.",
      },
      {
        question: "What belongs in your transfer note before you leave the session?",
        answer:
          "Where you will reuse the target in the next writing or speaking assignment, plus one phrase you will try.",
      },
    ],
    studyMinutes: 22,
  };
}

export function getSupportLesson(
  course: CourseDef,
  topic: string,
  week: number
): LessonContent {
  return buildSupportLesson(course, topic, week);
}
