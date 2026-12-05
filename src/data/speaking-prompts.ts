export type SpeakingPrompt = {
  id: string;
  title: string;
  prompt: string;
  prepSec: number;
  speakSec: number;
  mode: "independent" | "shadow" | "photo" | "opinion";
  sourceNote: string;
  shadowText?: string;
};

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: "spk-problem",
    title: "Independent: difficult problem",
    prompt:
      "Describe a time you solved a difficult problem in your studies or work. What was the problem, what did you do, and what was the result?",
    prepSec: 15,
    speakSec: 45,
    mode: "independent",
    sourceNote: "TOEFL independent speaking shape",
  },
  {
    id: "spk-opinion-campus",
    title: "Opinion: group projects",
    prompt:
      "Some students prefer individual assignments; others prefer group projects. Which do you prefer for learning academic English, and why? Give two reasons.",
    prepSec: 15,
    speakSec: 45,
    mode: "opinion",
    sourceNote: "TOEFL/DET opinion turn",
  },
  {
    id: "spk-process",
    title: "Process: your study routine",
    prompt:
      "Describe your ideal 45-minute English study routine for speaking and writing. Explain the steps in order and why each step matters.",
    prepSec: 15,
    speakSec: 45,
    mode: "independent",
    sourceNote: "Cambridge seminar: describing a process",
  },
  {
    id: "spk-agree",
    title: "Seminar: agree or disagree",
    prompt:
      "Respond to this claim: \"Listening to English podcasts is enough preparation for speaking exams.\" Agree, disagree, or partially agree. Support your position with reasons.",
    prepSec: 20,
    speakSec: 45,
    mode: "opinion",
    sourceNote: "Cambridge seminar agree/disagree language",
  },
  {
    id: "spk-photo",
    title: "DET-style: describe a scene",
    prompt:
      "Imagine a photo of a university library: students studying at long tables, one person presenting a poster, and a screen showing exam dates. Describe the scene clearly and suggest what might happen next.",
    prepSec: 10,
    speakSec: 40,
    mode: "photo",
    sourceNote: "DET speak-about-the-photo tactics",
  },
  {
    id: "spk-summary",
    title: "Oral summary",
    prompt:
      "Summarize in your own words: Spaced repetition schedules reviews at increasing intervals so memory becomes stronger with less total study time. Explain the idea and give one example for vocabulary learning.",
    prepSec: 20,
    speakSec: 45,
    mode: "independent",
    sourceNote: "ADTIS notes-to-speak",
  },
  {
    id: "spk-shadow-1",
    title: "Shadowing: academic sentence",
    prompt:
      "Listen to the model sentence, then repeat it clearly with accurate stress and endings.",
    prepSec: 3,
    speakSec: 20,
    mode: "shadow",
    shadowText:
      "The findings suggest that consistent speaking practice may improve fluency under timed conditions.",
    sourceNote: "Cambridge pronunciation / intelligibility + shadowing lab",
  },
  {
    id: "spk-shadow-2",
    title: "Shadowing: hedging",
    prompt:
      "Shadow the model carefully, keeping the hedging language intact.",
    prepSec: 3,
    speakSec: 20,
    mode: "shadow",
    shadowText:
      "It could be argued that targeted feedback on drafts leads to more accurate academic writing over time.",
    sourceNote: "Academic hedging spoken aloud",
  },
  {
    id: "spk-presentation",
    title: "Mini presentation open",
    prompt:
      "Give a 45-second opening for a short presentation titled \"Why forced output beats passive review.\" Include a hook, a preview of two points, and a clear purpose.",
    prepSec: 20,
    speakSec: 45,
    mode: "independent",
    sourceNote: "Cambridge ADTIS presentation skills",
  },
  {
    id: "spk-rebuttal",
    title: "Timed rebuttal",
    prompt:
      "Your partner said: \"Grammar study should come before any speaking practice.\" Deliver a polite 45-second rebuttal with one concession and one stronger counterpoint.",
    prepSec: 15,
    speakSec: 45,
    mode: "opinion",
    sourceNote: "Debate / critical speaking (C1 track)",
  },
  {
    id: "spk-hse-toolbox",
    title: "HSE: 60s toolbox opening",
    prompt:
      "Open a toolbox talk for pressure testing on location. In about 60 seconds: state the task, the critical hazard, the exclusion zone, and one Stop Work trigger.",
    prepSec: 20,
    speakSec: 60,
    mode: "independent",
    sourceNote: "HSE Advisor · oil & gas drilling services",
  },
  {
    id: "spk-hse-stopwork",
    title: "HSE: Stop Work explanation",
    prompt:
      "Explain to a supervisor why you stopped the job: workers entering a pressure-test exclusion zone. Be firm, factual, and offer the safe-to-resume condition.",
    prepSec: 15,
    speakSec: 50,
    mode: "opinion",
    sourceNote: "HSE Advisor · Stop Work Authority",
  },
  {
    id: "spk-hse-client",
    title: "HSE: brief the client rep",
    prompt:
      "Brief the client representative in 45–60 seconds after a HiPo near miss (dropped object, no injury). Cover what happened, immediate actions, and next investigation step.",
    prepSec: 20,
    speakSec: 55,
    mode: "independent",
    sourceNote: "HSE Advisor · client interface English",
  },
  {
    id: "spk-hse-swa-culture",
    title: "HSE: defend Stop Work culture",
    prompt:
      "A supervisor says: \"Too many stops are slowing the well.\" Respond with one concession and a stronger safety argument tied to life-saving rules and HiPo prevention.",
    prepSec: 15,
    speakSec: 45,
    mode: "opinion",
    sourceNote: "HSE Advisor · professional pushback",
  },
];

export function getSpeakingPrompt(id?: string | null) {
  if (id) {
    const found = SPEAKING_PROMPTS.find((p) => p.id === id);
    if (found) return found;
  }
  const dayIndex = Math.floor(Date.now() / 86_400_000) % SPEAKING_PROMPTS.length;
  return SPEAKING_PROMPTS[dayIndex];
}
