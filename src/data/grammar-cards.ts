export type GrammarSeed = {
  front: string;
  back: string;
  rule: string;
};

/** 50 starter grammar cards: type answer = full corrected sentence */
export const GRAMMAR_CARDS: GrammarSeed[] = [
  {
    front: "She ___ (go) to the library every Saturday.",
    back: "She goes to the library every Saturday.",
    rule: "Present simple, third-person singular: add -s/-es to the base verb.",
  },
  {
    front: "I have ___ (see) that film twice already.",
    back: "I have seen that film twice already.",
    rule: "Present perfect uses have/has + past participle for experience up to now.",
  },
  {
    front: "They ___ (arrive) yesterday evening.",
    back: "They arrived yesterday evening.",
    rule: "Past simple for a finished action at a specific past time.",
  },
  {
    front: "If I ___ (be) you, I would accept the offer.",
    back: "If I were you, I would accept the offer.",
    rule: "Second conditional: if + past (were for all persons in formal advice), would + base.",
  },
  {
    front: "The results ___ (publish) last week.",
    back: "The results were published last week.",
    rule: "Passive voice past simple: was/were + past participle.",
  },
  {
    front: "There ___ (be) several reasons for the delay.",
    back: "There are several reasons for the delay.",
    rule: "Subject-verb agreement: plural noun 'reasons' takes are.",
  },
  {
    front: "She has lived here ___ 2019.",
    back: "She has lived here since 2019.",
    rule: "Since + starting point; for + duration.",
  },
  {
    front: "I am interested ___ academic writing.",
    back: "I am interested in academic writing.",
    rule: "Adjective + preposition: interested in + noun/-ing.",
  },
  {
    front: "Neither of the proposals ___ (be) acceptable.",
    back: "Neither of the proposals is acceptable.",
    rule: "Neither of + plural noun usually takes a singular verb in formal English.",
  },
  {
    front: "He suggested that she ___ (apply) early.",
    back: "He suggested that she apply early.",
    rule: "Subjunctive after suggest/recommend/insist: base form without -s.",
  },
  {
    front: "By the time we arrived, the lecture ___ (already / start).",
    back: "By the time we arrived, the lecture had already started.",
    rule: "Past perfect for an action completed before another past action.",
  },
  {
    front: "___ university is an important decision.",
    back: "Choosing a university is an important decision.",
    rule: "Gerund as subject: verb + -ing acts as a noun.",
  },
  {
    front: "She speaks English ___ than her brother.",
    back: "She speaks English better than her brother.",
    rule: "Irregular comparative: good → better (not more good).",
  },
  {
    front: "I look forward to ___ (hear) from you.",
    back: "I look forward to hearing from you.",
    rule: "Look forward to + gerund (to is a preposition here).",
  },
  {
    front: "The committee ___ (meet) every Monday.",
    back: "The committee meets every Monday.",
    rule: "Collective nouns often take singular verbs in American academic English.",
  },
  {
    front: "___ information was useful for the essay.",
    back: "The information was useful for the essay.",
    rule: "Information is uncountable: no plural 'informations'; use the/some.",
  },
  {
    front: "She ___ (study) for three hours when the power went out.",
    back: "She had been studying for three hours when the power went out.",
    rule: "Past perfect continuous: had been + -ing for duration before a past point.",
  },
  {
    front: "If he ___ (study) harder, he would have passed.",
    back: "If he had studied harder, he would have passed.",
    rule: "Third conditional: if + past perfect, would have + past participle.",
  },
  {
    front: "This research focuses ___ climate adaptation.",
    back: "This research focuses on climate adaptation.",
    rule: "Verb + preposition: focus on.",
  },
  {
    front: "___ people believe the policy will help.",
    back: "Many people believe the policy will help.",
    rule: "Many + countable plural; much + uncountable.",
  },
  {
    front: "The professor asked us ___ (submit) the draft by Friday.",
    back: "The professor asked us to submit the draft by Friday.",
    rule: "Ask + object + to-infinitive.",
  },
  {
    front: "I prefer tea ___ coffee.",
    back: "I prefer tea to coffee.",
    rule: "Prefer A to B (not prefer A than B).",
  },
  {
    front: "She is used to ___ (wake) up early.",
    back: "She is used to waking up early.",
    rule: "Be used to + gerund = accustomed to.",
  },
  {
    front: "Hardly ___ the exam begun when the fire alarm rang.",
    back: "Hardly had the exam begun when the fire alarm rang.",
    rule: "Inversion after negative adverbials: Hardly/Scarcely + auxiliary + subject.",
  },
  {
    front: "The data ___ (show) a clear upward trend.",
    back: "The data show a clear upward trend.",
    rule: "In academic English, data is often treated as plural (show).",
  },
  {
    front: "I wish I ___ (know) the answer yesterday.",
    back: "I wish I had known the answer yesterday.",
    rule: "Wish + past perfect for regret about the past.",
  },
  {
    front: "Despite ___ (be) tired, she finished the essay.",
    back: "Despite being tired, she finished the essay.",
    rule: "Despite/in spite of + noun/gerund (not despite of + clause).",
  },
  {
    front: "It is essential that every student ___ (arrive) on time.",
    back: "It is essential that every student arrive on time.",
    rule: "Subjunctive after essential/important/necessary that...",
  },
  {
    front: "She has fewer ___ than her classmates.",
    back: "She has fewer mistakes than her classmates.",
    rule: "Fewer with countable nouns; less with uncountable.",
  },
  {
    front: "The book, ___ was published in 2020, won an award.",
    back: "The book, which was published in 2020, won an award.",
    rule: "Non-defining relative clause: which (with commas), not that.",
  },
  {
    front: "I am agree with the conclusion. (correct the sentence)",
    back: "I agree with the conclusion.",
    rule: "Agree is a verb: I agree (not I am agree).",
  },
  {
    front: "He explained me the problem. (correct the sentence)",
    back: "He explained the problem to me.",
    rule: "Explain something to someone (not explain someone something).",
  },
  {
    front: "She ___ (work) here since she graduated.",
    back: "She has worked here since she graduated.",
    rule: "Present perfect + since for a state continuing to the present.",
  },
  {
    front: "___ apple a day keeps the doctor away. (article)",
    back: "An apple a day keeps the doctor away.",
    rule: "Use an before vowel sounds.",
  },
  {
    front: "I have never ___ (be) to Canada.",
    back: "I have never been to Canada.",
    rule: "Present perfect for life experience with never/ever.",
  },
  {
    front: "If it ___ (rain) tomorrow, we will postpone the hike.",
    back: "If it rains tomorrow, we will postpone the hike.",
    rule: "First conditional: if + present simple, will + base.",
  },
  {
    front: "The students were accused ___ cheating.",
    back: "The students were accused of cheating.",
    rule: "Accused of + noun/gerund.",
  },
  {
    front: "Not only ___ she late, but she also forgot her notes.",
    back: "Not only was she late, but she also forgot her notes.",
    rule: "Inversion after Not only: auxiliary + subject.",
  },
  {
    front: "Each of the applicants ___ (have) a unique background.",
    back: "Each of the applicants has a unique background.",
    rule: "Each of + plural noun takes a singular verb.",
  },
  {
    front: "I suggest ___ (go) earlier to avoid traffic.",
    back: "I suggest going earlier to avoid traffic.",
    rule: "Suggest + gerund (or that-clause); not suggest to go.",
  },
  {
    front: "The lecture was cancelled ___ the storm.",
    back: "The lecture was cancelled because of the storm.",
    rule: "Because of + noun; because + clause.",
  },
  {
    front: "She speaks as if she ___ (know) everything.",
    back: "She speaks as if she knew everything.",
    rule: "As if/as though often take past forms for unreal present.",
  },
  {
    front: "There is a lack ___ evidence for that claim.",
    back: "There is a lack of evidence for that claim.",
    rule: "Lack of + noun.",
  },
  {
    front: "I would rather you ___ (tell) me the truth.",
    back: "I would rather you told me the truth.",
    rule: "Would rather + subject + past simple for preference about others.",
  },
  {
    front: "___ finishing the draft, she took a short break.",
    back: "After finishing the draft, she took a short break.",
    rule: "After + gerund for sequencing actions.",
  },
  {
    front: "The number of applicants ___ (increase) every year.",
    back: "The number of applicants increases every year.",
    rule: "The number of + plural noun takes a singular verb.",
  },
  {
    front: "She succeeded ___ solving the problem.",
    back: "She succeeded in solving the problem.",
    rule: "Succeed in + gerund.",
  },
  {
    front: "I ___ (wait) for an hour when she finally called.",
    back: "I had been waiting for an hour when she finally called.",
    rule: "Past perfect continuous emphasizes duration before a past event.",
  },
  {
    front: "No sooner ___ we sat down than the exam began.",
    back: "No sooner had we sat down than the exam began.",
    rule: "No sooner + had + subject + past participle + than...",
  },
  {
    front: "This is the most challenging task I ___ (ever / face).",
    back: "This is the most challenging task I have ever faced.",
    rule: "Present perfect with superlatives + ever for life experience.",
  },
];
