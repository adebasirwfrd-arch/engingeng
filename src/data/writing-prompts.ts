export type WritingPrompt = {
  id: string;
  title: string;
  prompt: string;
  minWords: number;
  maxWords: number;
  minutes: number;
  genre:
    | "email"
    | "paragraph"
    | "essay"
    | "summary"
    | "report"
    | "argument";
  sourceNote: string;
};

/** Production writing bank (Cambridge EAP / ADTIS skill shapes, original prompts). */
export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: "wrt-email-extension",
    title: "Academic email: deadline extension",
    prompt:
      "Write an email to your professor requesting a one-week extension for a research assignment. State the reason politely, propose a new deadline, and show you have a concrete plan. 100-150 words.",
    minWords: 100,
    maxWords: 150,
    minutes: 15,
    genre: "email",
    sourceNote: "ADTIS professional communication / academic email tone",
  },
  {
    id: "wrt-topic-sentence",
    title: "Paragraph: controlling idea",
    prompt:
      "Write one academic paragraph arguing that daily speaking practice improves exam fluency more than passive listening alone. Start with a precise topic sentence, give two reasons with examples, and end with a concluding sentence. 110-140 words.",
    minWords: 110,
    maxWords: 140,
    minutes: 15,
    genre: "paragraph",
    sourceNote: "Cambridge Academic English: paragraph building",
  },
  {
    id: "wrt-cause-effect",
    title: "Cause-effect paragraph",
    prompt:
      "Explain the main causes of hesitation (fillers, long pauses) in second-language speaking tests and the effects on listener perception. Use clear cause-effect language. 120-150 words.",
    minWords: 120,
    maxWords: 150,
    minutes: 15,
    genre: "paragraph",
    sourceNote: "Cambridge EAP cause-effect writing moves",
  },
  {
    id: "wrt-compare",
    title: "Compare-contrast: TOEFL vs DET speaking",
    prompt:
      "Compare and contrast TOEFL independent speaking and DET speak-about-the-photo tasks. Discuss timing, preparation, and scoring pressure. End with which skill transfer is most useful for both. 140-180 words.",
    minWords: 140,
    maxWords: 180,
    minutes: 18,
    genre: "paragraph",
    sourceNote: "Cambridge compare-contrast patterns",
  },
  {
    id: "wrt-argument",
    title: "Mini argument essay",
    prompt:
      "Some universities should require international students to complete an EAP writing course before credit modules. To what extent do you agree? Write a short argumentative essay with thesis, two body paragraphs (including one counterargument), and a conclusion. 220-280 words.",
    minWords: 220,
    maxWords: 280,
    minutes: 25,
    genre: "essay",
    sourceNote: "Cambridge Academic English: drafting arguments + ADTIS essay process",
  },
  {
    id: "wrt-paraphrase",
    title: "Paraphrase without plagiarism",
    prompt:
      'Paraphrase the following idea in academic English (do not copy phrases): "Students who revise their drafts after targeted feedback make faster progress in grammatical accuracy than students who only write new texts." Then add two sentences explaining why paraphrase skill matters in research writing. 100-130 words total.',
    minWords: 100,
    maxWords: 130,
    minutes: 12,
    genre: "paragraph",
    sourceNote: "Cambridge paraphrase / avoiding plagiarism",
  },
  {
    id: "wrt-summary",
    title: "Lecture-notes summary",
    prompt:
      "Imagine you took notes on a lecture about spaced repetition and memory. Write a 120-word academic summary covering: definition, why intervals matter, and one classroom implication for language learners. Use hedging where appropriate.",
    minWords: 110,
    maxWords: 140,
    minutes: 12,
    genre: "summary",
    sourceNote: "ADTIS notes-to-writing / lecture summary",
  },
  {
    id: "wrt-report-trends",
    title: "Short data report",
    prompt:
      "Write a short report paragraph describing this trend: over 8 weeks, a learner's average fluency score rose from 52 to 74, while filler-word rate fell from 9% to 3%. Describe the trend objectively, then interpret one implication. 100-140 words.",
    minWords: 100,
    maxWords: 140,
    minutes: 12,
    genre: "report",
    sourceNote: "Cambridge language for trends / short report",
  },
  {
    id: "wrt-problem-solution",
    title: "Problem-solution paragraph",
    prompt:
      "Identify one common problem Indonesian learners face in academic writing (for example: article errors, weak topic sentences, or limited hedging). Propose two practical solutions a student can apply this week. 120-150 words.",
    minWords: 120,
    maxWords: 150,
    minutes: 15,
    genre: "paragraph",
    sourceNote: "EAP problem-solution paragraphing",
  },
  {
    id: "wrt-hedging",
    title: "Hedged academic claim",
    prompt:
      "Rewrite a bold claim into careful academic English, then expand into a short paragraph. Start from: \"Daily forced output always guarantees a high TOEFL score.\" Produce a hedged, evidence-aware paragraph of 110-140 words.",
    minWords: 110,
    maxWords: 140,
    minutes: 12,
    genre: "paragraph",
    sourceNote: "Cambridge hedging / levels of certainty",
  },
  // —— C1 multinational workplace layer (keeps academic bank; adds corporate) ——
  {
    id: "wrt-status-report",
    title: "C1 work report: weekly status to leadership",
    prompt:
      "Write a weekly status report for a multinational leadership audience. Context: your team shipped two fixes, one feature is at risk because a vendor is late, and you need a decision on whether to cut scope. Structure: Outcome / Progress / Risk+mitigation / Ask. Use concise professional English. 180-240 words.",
    minWords: 180,
    maxWords: 240,
    minutes: 20,
    genre: "report",
    sourceNote: "MNC leadership writing · ExamCoach C1 workplace track",
  },
  {
    id: "wrt-email-boss",
    title: "C1 email: escalate a blocker to your boss",
    prompt:
      "Email your manager to escalate a blocker. State the business impact in the first two sentences, what you already tried, the decision you need, and a recommended option. Tone: calm, accountable, not dramatic. 140-180 words.",
    minWords: 140,
    maxWords: 180,
    minutes: 15,
    genre: "email",
    sourceNote: "Upward communication · multinational workplace",
  },
  {
    id: "wrt-meeting-notes",
    title: "C1 meeting notes: decisions and owners",
    prompt:
      "Convert this rough discussion into clean meeting notes a global team can act on: (1) Launch date under pressure from sales. (2) Engineering recommends cutting Feature C. (3) Legal needs 5 days for review. (4) Next sync Thursday 10:00 UTC. Produce: Decisions / Actions(owner+date) / Open questions. 150-200 words.",
    minWords: 150,
    maxWords: 200,
    minutes: 15,
    genre: "report",
    sourceNote: "Meeting documentation · ExamCoach C1",
  },
  {
    id: "wrt-client-incident",
    title: "C1 client note after an incident",
    prompt:
      "Write a short client-facing incident update. Include: apology focused on impact, what you know vs still investigating, customer data status, next update time, and named contact. Do not over-promise. 160-210 words.",
    minWords: 160,
    maxWords: 210,
    minutes: 18,
    genre: "email",
    sourceNote: "Enterprise client communication · ExamCoach C1",
  },
  {
    id: "wrt-proposal-onepager",
    title: "C1 proposal: one-page recommendation",
    prompt:
      "Write a one-page style recommendation memo: Should the team hire one contractor for six weeks to recover a slipped milestone? Include context, options, recommendation, risks, and success metric. Audience: director-level. 220-280 words.",
    minWords: 220,
    maxWords: 280,
    minutes: 25,
    genre: "argument",
    sourceNote: "Decision memo · multinational workplace",
  },
  {
    id: "wrt-pushback",
    title: "C1 written pushback on scope",
    prompt:
      "A stakeholder emailed asking for three extra features in the same release. Write a polite but firm reply that: acknowledges the request, explains the constraint, offers a sequenced alternative, and asks for an explicit decision. 150-190 words.",
    minWords: 150,
    maxWords: 190,
    minutes: 15,
    genre: "email",
    sourceNote: "Professional disagreement in writing · ExamCoach C1",
  },
  // —— HSE Advisor · oil & gas drilling services ——
  {
    id: "wrt-hse-incident",
    title: "HSE: HiPo near-miss flash report",
    prompt:
      "Write a flash report for a HiPo near miss on a wellsite. Scenario: during a trip, a hand tool fell from the derrick monkey board area into a clear exclusion zone; no injury; potential for serious injury. Include: what / when / where, immediate actions, potential, and notification status. Objective tone. 160-220 words.",
    minWords: 160,
    maxWords: 220,
    minutes: 18,
    genre: "report",
    sourceNote: "HSE Advisor · drilling services flash report",
  },
  {
    id: "wrt-hse-stopwork-email",
    title: "HSE: email after Stop Work intervention",
    prompt:
      "Email the superintendent and client representative summarizing a Stop Work: incomplete energy isolation before breaking containment. State facts, life-saving rule relevance, actions before safe-to-resume, and that SWA was supported. Calm, non-blaming. 140-190 words.",
    minWords: 140,
    maxWords: 190,
    minutes: 15,
    genre: "email",
    sourceNote: "HSE Advisor · Stop Work documentation",
  },
  {
    id: "wrt-hse-audit-cap",
    title: "HSE: corrective action plan (client audit)",
    prompt:
      "Write a short CAP for two client findings: (1) incomplete hot-work gas-test records; (2) SSE without visible mentor on the floor. For each: correction, corrective action, owner, due date, evidence. 180-240 words.",
    minWords: 180,
    maxWords: 240,
    minutes: 20,
    genre: "report",
    sourceNote: "HSE Advisor · audit closure English",
  },
  {
    id: "wrt-hse-toolbox",
    title: "HSE: toolbox talk outline (critical lift)",
    prompt:
      "Write a toolbox talk script/outline for a critical lift over live process equipment. Include: task, biggest hazard, roles (banksman), exclusion zone, Stop Work triggers, and safe-to-start condition. Suitable to read aloud in 3–4 minutes. 150-200 words.",
    minWords: 150,
    maxWords: 200,
    minutes: 15,
    genre: "paragraph",
    sourceNote: "HSE Advisor · toolbox talk English",
  },
  {
    id: "wrt-hse-observation",
    title: "HSE: quality safety observation",
    prompt:
      "Write one quality observation (unsafe condition + safe behaviour recognition). Site: pipe deck. Include what you saw, risk if ignored, conversation with the person, and agreed action with owner. Avoid vague 'be careful'. 120-160 words.",
    minWords: 120,
    maxWords: 160,
    minutes: 12,
    genre: "paragraph",
    sourceNote: "HSE Advisor · observation quality",
  },
  {
    id: "wrt-hse-daily",
    title: "HSE: daily HSE report to leadership",
    prompt:
      "Write a daily HSE summary for a drilling-services location: 1 Stop Work (positive), 2 PTW audits (1 gap closed), 1 SIMOPS alignment, leading indicators focus. End with tomorrow's priority. 150-200 words.",
    minWords: 150,
    maxWords: 200,
    minutes: 15,
    genre: "report",
    sourceNote: "HSE Advisor · daily reporting",
  },
];

export function getWritingPrompt(id?: string | null) {
  if (id) {
    const found = WRITING_PROMPTS.find((p) => p.id === id);
    if (found) return found;
  }
  const dayIndex = Math.floor(Date.now() / 86_400_000) % WRITING_PROMPTS.length;
  return WRITING_PROMPTS[dayIndex];
}
