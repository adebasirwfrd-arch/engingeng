import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG301_PACKS_B: Record<string, DeepWritingPack> = {
  "Using evidence without quote-dumping": writingPack({
    lectureTitle: "Integrating Evidence: Paraphrase, Summary and Selective Quotation",
    learningOutcomes: [
      "Choose appropriately between quotation, paraphrase and summary",
      "Integrate source material grammatically and rhetorically into your own sentences",
      "Frame evidence with your own voice before and after each source",
    ],
    whyItMatters:
      "'Quote-dumping', inserting long quotations with little explanation, is among the most frequent weaknesses markers identify. It suggests the writer has not fully understood the source or lacks confidence in their own analysis. Skilful integration shows command of the material and keeps your argument, not your sources, at the centre.",
    preTask:
      "Look at a paragraph where three quotations follow each other with no commentary. Whose voice dominates? What would you change?",
    input: {
      kind: "model_analysis",
      title: "The Writer's Voice Among Sources: An Analysis of Evidence Integration",
      text: `Evidence is essential to academic argument, but how it is used determines whether it strengthens or weakens a text. A paragraph built mainly from quotations, sometimes called "quote-dumping," gives the impression that sources are speaking for the writer. Markers frequently comment that such work "lacks the student's own voice" or "relies too heavily on quotation." This analysis compares two ways of using the same sources in a paragraph about the effects of homework in primary schools.

The first version read: "Homework is controversial. According to Clarke (2019), 'homework in primary school shows little measurable impact on attainment.' Patel (2020) states that 'parents often report increased family conflict over homework tasks.' Furthermore, Okoye (2021) argues that 'reading at home remains beneficial when it is enjoyable rather than compulsory.' Therefore, homework should be reduced." Each quotation is relevant, but the paragraph is dominated by source voices. The writer contributes only a vague opening and a brief conclusion. Moreover, quotation is unnecessary here: none of the quoted phrases contains distinctive language that could not be paraphrased.

The second version read: "Evidence suggests that the academic case for homework in primary school is weak, while its social costs may be considerable. Clarke's (2019) review of attainment data found little measurable benefit from homework for children under eleven, a finding that challenges the widespread assumption that more practice leads to better results. The costs, by contrast, appear to fall on families: Patel (2020) reports that many parents associate homework with increased conflict at home. Not all home learning is problematic, however. Okoye (2021) distinguishes between compulsory tasks and enjoyable reading, describing the latter as 'a habit rather than a duty' and finding that it remains beneficial. Taken together, these studies suggest that schools should replace routine homework with encouragement for voluntary reading."

Several techniques distinguish the second version. First, the paragraph opens with the writer's own claim, which frames the evidence before it appears. Second, most sources are paraphrased or summarised, which demonstrates understanding and allows smoother integration. Third, the single quotation retained, "a habit rather than a duty," is short and memorable; it captures Okoye's distinctive phrasing in a way that paraphrase would lose. Fourth, each source is followed by commentary: Clarke's finding "challenges the widespread assumption," Patel's report is positioned as evidence of costs, and Okoye's distinction introduces nuance. Finally, the paragraph ends with synthesis, connecting the sources to the writer's recommendation.

A helpful way to think about integration is the "evidence sandwich." The top layer introduces the source and indicates why it matters. The middle layer is the evidence itself, whether quoted, paraphrased, or summarised. The bottom layer explains its significance for the argument. Without the top and bottom layers, evidence floats unanchored in the text.

As a general guideline, quotation should be reserved for three situations: when the exact wording is distinctive or memorable, when the writer intends to analyse the language itself, or when a precise definition must be preserved. In most other cases, paraphrase and summary are more effective, because they demonstrate understanding and keep the writer's voice in control.`,
    },
    genreMoves: [
      { move: "Frame with own claim", signal: "Writer's topic sentence before any source", purpose: "Keeps the writer's argument in control" },
      { move: "Introduce the source", signal: "X's (year) review of... found... / X reports that...", purpose: "Signals source, credibility and function" },
      { move: "Present evidence economically", signal: "Paraphrase/summary; short quotation only if distinctive", purpose: "Demonstrates understanding and avoids over-reliance" },
      { move: "Comment", signal: "a finding that challenges... / This suggests...", purpose: "Explains how the evidence supports the claim" },
      { move: "Synthesise", signal: "Taken together, these studies suggest...", purpose: "Connects multiple sources to the writer's position" },
    ],
    teach: [
      "Default to paraphrase or summary. Quote only when wording is distinctive, analysed as language, or a precise definition.",
      "Never begin or end a paragraph with a quotation; the first and last sentences belong to you.",
      "Use the evidence sandwich: introduce (who and why) → evidence → comment (so what).",
      "Choose reporting verbs that reflect the source's stance and your evaluation: 'claims' (distance), 'demonstrates' (acceptance), 'suggests' (tentative).",
      "Integrate quotations grammatically: the sentence must still be correct if the quotation marks are removed.",
      "Keep quotations short: phrases or clauses rather than whole sentences where possible.",
      "Aim for no more than about 10% quoted material in an essay unless the discipline requires textual analysis.",
    ],
    keyLanguage: [
      { phrase: "X's (year) review of... found that...", meaning: "Introduces research with its type", academicUse: "Signalling source credibility", weakAlternative: "X says..." },
      { phrase: "a finding that challenges / supports...", meaning: "Comments on evidence", academicUse: "Bottom layer of the evidence sandwich", weakAlternative: "(no comment)" },
      { phrase: "X describes Y as '...'", meaning: "Integrates a short quotation", academicUse: "Quoting distinctive phrasing", weakAlternative: "X said: '[long sentence]'." },
      { phrase: "X distinguishes between... and...", meaning: "Reports a conceptual distinction", academicUse: "Summarising a source's argument", weakAlternative: "X talks about two things." },
      { phrase: "X claims / X demonstrates", meaning: "Reporting verbs with different stances", academicUse: "Signalling the writer's evaluation of sources", weakAlternative: "X says (for everything)" },
      { phrase: "Taken together, these studies suggest...", meaning: "Synthesises sources", academicUse: "Concluding an evidence-based paragraph", weakAlternative: "So all the authors agree." },
    ],
    seminarPrompts: [
      "Why do you think students over-quote? Is it about language confidence, fear of plagiarism, or something else?",
      "Are there disciplines where long quotations are expected? How does that change the guidelines?",
      "How does choosing 'claims' instead of 'shows' change the reader's perception of a source?",
    ],
    productionBrief: {
      task: "You are given three short source extracts on screen time and adolescent sleep. Write a paragraph that integrates all three, using paraphrase or summary for at least two and no more than one short quotation. Frame the paragraph with your own claim and end with synthesis.",
      timeMinutes: 30,
      wordOrSpeakTarget: "180-220 words",
      successCriteria: [
        "Opens and closes with the writer's own voice",
        "At least two sources paraphrased or summarised accurately",
        "Any quotation is short, justified and grammatically integrated",
        "Each source is followed by commentary explaining its relevance",
        "Reporting verbs are varied and reflect stance appropriately",
      ],
    },
    annotatedModel: {
      label: "Integrated evidence paragraph: primary school homework",
      text: `Evidence suggests that the academic case for homework in primary school is weak, while its social costs may be considerable. Clarke's (2019) review of attainment data found little measurable benefit from homework for children under eleven, a finding that challenges the widespread assumption that more practice leads to better results. The costs, by contrast, appear to fall on families: Patel (2020) reports that many parents associate homework with increased conflict at home. Not all home learning is problematic, however. Okoye (2021) distinguishes between compulsory tasks and enjoyable reading, describing the latter as "a habit rather than a duty" and finding that it remains beneficial. Taken together, these studies suggest that schools should replace routine homework with encouragement for voluntary reading.`,
      annotations: [
        "The writer's claim opens the paragraph and frames all subsequent evidence.",
        "Clarke is summarised with the source type ('review of attainment data'), followed by commentary ('a finding that challenges...').",
        "Patel is paraphrased and positioned as evidence of costs, using 'by contrast' to structure the argument.",
        "The one quotation is short and distinctive; the rest of Okoye's point is paraphrased. (Sources are fictional for practice.)",
        "'Taken together' synthesises the sources into the writer's recommendation.",
      ],
    },
    pitfalls: [
      "Stacking quotations with no commentary between them",
      "Quoting ordinary language that could easily be paraphrased",
      "Starting or ending a paragraph with someone else's words",
      "Using 'says' for every source regardless of stance",
    ],
    checks: [
      { question: "What are the three layers of the 'evidence sandwich'?", answer: "Introduction of the source (and why it matters), the evidence itself, and commentary explaining its significance." },
      { question: "In which three situations does the analysis recommend quotation?", answer: "When wording is distinctive or memorable, when the language itself will be analysed, or when a precise definition must be preserved." },
      { question: "Integrate this quotation more smoothly: 'Smith (2018). \"Online forums increase participation among quieter students.\"'", answer: "Example: 'Smith (2018) found that online forums can increase participation among quieter students, which suggests digital spaces may complement seminar discussion.' (paraphrased with commentary)" },
      { question: "Choose the best reporting verb if you doubt a source's conclusion: shows / claims / demonstrates.", answer: "'Claims', because it signals distance and that the writer does not necessarily accept the conclusion." },
      { question: "How could the evidence sandwich improve a presentation that uses data or expert quotes?", answer: "Introduce the source and why it matters, present the data or quote briefly, then explain what it means for your argument, so the audience understands its relevance instead of just seeing a slide of numbers or text." },
    ],
    studyMinutes: 27,
  }),

  "Hedging and boosting with precision": writingPack({
    lectureTitle: "Calibrating Certainty: Hedging and Boosting with Precision",
    learningOutcomes: [
      "Identify linguistic devices for hedging (may, suggest, tend to) and boosting (clearly, demonstrate)",
      "Match the strength of a claim to the strength of the evidence",
      "Avoid both overclaiming and excessive hedging",
    ],
    whyItMatters:
      "Academic readers judge writers on how accurately they represent certainty. Overclaiming ('This proves that...') damages credibility; excessive hedging ('It might possibly perhaps be the case...') makes writing evasive. Precise calibration shows that you understand both the evidence and the conventions of academic discourse.",
    preTask:
      "Rank these from least to most certain: 'Exercise improves memory.' / 'Exercise may improve memory.' / 'Exercise clearly improves memory.' / 'Exercise appears to improve memory in older adults.'",
    input: {
      kind: "reading",
      title: "The Language of Academic Caution and Confidence",
      text: `Academic writing is sometimes described as cautious, but this description is incomplete. Skilled academic writers are not uniformly cautious; they are precise about their level of commitment. They express uncertainty where evidence is limited, and they express confidence where evidence is strong. The linguistic devices that reduce commitment are called hedges, and those that increase it are called boosters. Research on academic discourse has shown that both are frequent in published writing and that their use varies systematically across disciplines.

Hedges take many forms. Modal verbs such as "may," "might," and "could" indicate possibility. Lexical verbs such as "suggest," "indicate," and "appear" present findings as interpretations rather than facts. Adverbs such as "possibly," "probably," and "apparently" adjust certainty. Frequency expressions such as "often," "tend to," and "in many cases" avoid universal claims. Writers also hedge by limiting scope: "among first-year students in this sample" is a hedge, because it restricts the claim to a specific group.

Hedging serves several purposes. Most obviously, it allows writers to report findings accurately when evidence is incomplete. A single study with a small sample does not justify a general claim, and a hedge such as "these results suggest" signals this. Hedging also protects writers from criticism, since a modest claim is harder to refute. Finally, it shows respect for the reader and the wider research community by acknowledging that knowledge is provisional and open to further investigation.

Boosters, by contrast, signal strong commitment. They include adverbs such as "clearly," "undoubtedly," and "certainly," verbs such as "demonstrate" and "establish," and phrases such as "it is evident that." Boosters are appropriate when evidence is substantial and consistent, for example when many studies using different methods reach the same conclusion. They allow writers to emphasise well-supported points and to distinguish them from more tentative claims.

Problems arise when the level of certainty does not match the evidence. Overclaiming, using boosters or unhedged statements for weak evidence, is common among novice writers. A student who writes "Social media causes depression" when the evidence shows only an association has misrepresented the research. Equally problematic, though less often discussed, is excessive hedging. A sentence such as "It could perhaps be possible that social media might in some cases be associated with depression" piles up hedges until the claim becomes almost meaningless. Readers may conclude that the writer lacks a position or does not understand the evidence.

Precision therefore involves choosing one appropriate hedge rather than several, and selecting the hedge that best reflects the nature of the uncertainty. If the uncertainty concerns frequency, "often" is appropriate. If it concerns interpretation, "suggests" is better. If it concerns scope, specifying the population is most accurate. Writers should also consider their field: hedging tends to be more frequent in the humanities and social sciences, where claims are interpretive, and somewhat less frequent in some natural sciences, where certain findings are well established. Calibrating certainty is ultimately an ethical as well as a stylistic skill, because it determines whether readers receive an honest account of what is known.`,
    },
    genreMoves: [
      { move: "Report evidence", signal: "X (year) found that...", purpose: "Presents the basis for a claim" },
      { move: "Calibrate the claim", signal: "suggests / indicates / demonstrates", purpose: "Matches certainty to evidence strength" },
      { move: "Limit scope", signal: "among..., in this context, for...", purpose: "Restricts claims to what evidence supports" },
      { move: "Boost well-established points", signal: "clearly, consistently, it is well established that...", purpose: "Emphasises strong, convergent evidence" },
      { move: "Acknowledge uncertainty", signal: "remains unclear, further research is needed", purpose: "Shows honest recognition of limits" },
    ],
    teach: [
      "Match the verb to the evidence: 'shows/demonstrates' for strong, consistent evidence; 'suggests/indicates' for limited or single-study evidence.",
      "Correlation needs hedged causal language: 'is associated with', 'may contribute to', not 'causes'.",
      "Use one hedge per claim. 'May possibly perhaps' is redundant and weakens credibility.",
      "Choose the hedge type that matches the uncertainty: frequency (often), interpretation (suggests), possibility (may), scope (among X).",
      "Scope limiting is often the most precise hedge: 'in urban secondary schools' is more informative than 'may'.",
      "Use boosters sparingly and only where several studies or strong logic support the claim.",
      "Disciplines differ: humanities and social sciences hedge more; check model texts from your field.",
    ],
    keyLanguage: [
      { phrase: "These findings suggest that...", meaning: "Tentative interpretation", academicUse: "Reporting single or limited studies", weakAlternative: "This proves that..." },
      { phrase: "X tends to...", meaning: "Usual but not universal pattern", academicUse: "Hedging frequency", weakAlternative: "X always..." },
      { phrase: "X is associated with Y", meaning: "Correlation without causation", academicUse: "Reporting correlational research", weakAlternative: "X causes Y" },
      { phrase: "It is well established that...", meaning: "Strong consensus", academicUse: "Boosting widely supported findings", weakAlternative: "Everyone knows..." },
      { phrase: "X consistently demonstrates...", meaning: "Robust, repeated evidence", academicUse: "Boosting with justification", weakAlternative: "X definitely totally shows..." },
      { phrase: "at least in the context of...", meaning: "Scope limitation", academicUse: "Restricting a claim's reach", weakAlternative: "in all situations" },
      { phrase: "It remains unclear whether...", meaning: "Acknowledges an open question", academicUse: "Identifying limits of current knowledge", weakAlternative: "Nobody knows anything." },
    ],
    seminarPrompts: [
      "Is hedging a sign of weakness or intellectual honesty? Does your answer change in different cultures or contexts (e.g. journalism vs academia)?",
      "When news headlines report research, how is certainty often changed? What are the consequences?",
      "Can a writer be too confident in academic writing even when they are right?",
    ],
    productionBrief: {
      task: "You receive summaries of three studies with different strengths (a large meta-analysis, a small survey, a single case study) on music and concentration. Write a paragraph reporting all three with calibrated certainty, using at least one booster, two different hedge types, and one scope limitation.",
      timeMinutes: 25,
      wordOrSpeakTarget: "170-200 words",
      successCriteria: [
        "Certainty matches the strength of each study",
        "Uses different types of hedges (modal, lexical, frequency, scope)",
        "Booster is used only for strong, consistent evidence",
        "No overclaiming or stacked hedges",
        "Paragraph reaches a clear overall position despite hedging",
      ],
    },
    annotatedModel: {
      label: "Calibrated paragraph: sleep and academic performance",
      text: `It is well established that sleep plays an important role in memory consolidation, and laboratory studies consistently demonstrate that sleep deprivation impairs recall. The relationship between students' everyday sleep habits and their academic performance, however, is less straightforward. Large surveys of university students indicate that shorter sleep is associated with lower grades, but these studies cannot determine whether poor sleep causes weaker performance or whether academic stress disrupts sleep. A smaller intervention study found that students who followed a consistent sleep schedule for six weeks tended to report better concentration, although the sample was limited to forty volunteers at a single institution. Taken together, this evidence suggests that regular sleep is likely to support academic success, at least among students who are not already managing other health conditions, but further controlled research is needed to clarify the direction of the relationship.`,
      annotations: [
        "Boosters ('well established', 'consistently demonstrate') are reserved for robust laboratory evidence.",
        "'Less straightforward' signals a shift to weaker evidence.",
        "'Indicate... is associated with' hedges correlational survey data; the writer explains why causation is uncertain.",
        "'Tended to report' hedges frequency and self-report; the sample limitation is stated explicitly.",
        "The conclusion uses 'suggests... is likely to' plus a scope limit ('at least among...') and acknowledges remaining uncertainty.",
      ],
    },
    pitfalls: [
      "Using 'prove' for social science research",
      "Treating correlation as causation",
      "Stacking several hedges in one claim",
      "Hedging so heavily that no position is visible",
    ],
    checks: [
      { question: "What are hedges and boosters?", answer: "Hedges are devices that reduce commitment to a claim (e.g. may, suggest, tend to); boosters increase commitment (e.g. clearly, demonstrate, it is evident that)." },
      { question: "According to the reading, what is the problem with excessive hedging?", answer: "It makes the claim almost meaningless and suggests the writer lacks a position or does not understand the evidence." },
      { question: "Calibrate for a single small survey: 'Online learning makes students lonely.'", answer: "Example: 'A small survey suggests that some students studying online may experience greater loneliness.'" },
      { question: "Fix the stacked hedging: 'It could perhaps be possible that exercise might help some students.'", answer: "Example: 'Exercise may help some students' or 'Exercise appears to benefit some students.'" },
      { question: "Why is calibrating certainty important in professional fields such as medicine, journalism or policy-making?", answer: "Because overstating certainty can lead to harmful decisions or loss of trust, while understating strong evidence can prevent necessary action; accurate calibration supports responsible decisions." },
    ],
    studyMinutes: 26,
  }),

  "Coherence across the whole essay": writingPack({
    lectureTitle: "Global Coherence: Making the Whole Essay Hold Together",
    learningOutcomes: [
      "Distinguish local cohesion (between sentences) from global coherence (across the essay)",
      "Use thesis echoes, transitional topic sentences and given-new ordering to connect paragraphs",
      "Diagnose and repair coherence breaks in a full essay draft",
    ],
    whyItMatters:
      "An essay can have well-written paragraphs and still feel disjointed if the paragraphs do not connect to each other and to the thesis. Coherence is assessed explicitly in most rubrics. Global coherence makes the reader feel the argument is progressing towards a destination, rather than presenting a collection of separate points.",
    preTask:
      "Read only the topic sentences of a four-paragraph essay. Can you reconstruct the argument? If not, what is missing?",
    input: {
      kind: "lecture_transcript",
      title: "Lecture Extract: Coherence Beyond the Paragraph",
      text: `Good afternoon. In earlier sessions, we've looked closely at the paragraph: topic sentences, support, analysis, links. Today I want to step back and look at the essay as a whole, because one of the most frequent comments I write on otherwise competent essays is "Each paragraph works well, but I'm not sure how they connect." That's a coherence problem at the global level.

Let me start with a distinction. Cohesion refers to the connections between sentences: linking words, pronouns, repeated key terms. Coherence refers to whether the text makes sense as a whole, whether the reader can see how all the parts contribute to a single purpose. You can have a highly cohesive paragraph full of "however" and "furthermore" that still sits awkwardly in an essay because its relationship to the thesis isn't clear.

So how do skilled writers create global coherence? I'll highlight four techniques.

The first is what I call thesis echoes. Key words or concepts from the thesis reappear in each topic sentence. If your thesis argues that flipped learning increases engagement and helps lecturers address misconceptions, then the topic sentences of your body paragraphs should use those terms, or close synonyms. This lets the reader check, paragraph by paragraph, that the essay is delivering what it promised.

The second technique is the transitional topic sentence. Instead of starting each paragraph as if it were a fresh essay, the writer begins by connecting to the previous paragraph. For example: "While increased engagement benefits students, flipped learning also offers advantages for lecturers." The first clause looks back; the main clause looks forward. Readers experience this as a smooth progression rather than a series of jumps.

The third technique concerns information flow, often called the given-new principle. In English, sentences tend to begin with information the reader already knows and end with new information. Applied across paragraphs, this means that the opening of a new paragraph often picks up an idea from the end of the previous one. If paragraph two ends by mentioning misconceptions, paragraph three might begin "These misconceptions are..." This creates a chain that guides the reader forward.

The fourth technique is meta-discourse, language that comments on the text itself: "As discussed above," "The following section examines," "A second, related concern is..." Used sparingly, meta-discourse helps readers navigate longer essays. Overused, it becomes mechanical. In a 1,500-word essay, a few well-placed signposts are usually enough.

Finally, I want to recommend a diagnostic. When you finish a draft, copy your thesis and all your topic sentences into a separate document, in order. Read them as a single paragraph. Does it make sense? Does it sound like a summary of your argument? If it reads like a list of unrelated statements, you have a coherence problem, and the solution usually lies in revising those topic sentences rather than the detailed content.

Remember, coherence is ultimately about the reader's experience. Your job is to make the logical path through your argument so visible that the reader never has to stop and ask, "Why am I reading this now?"`,
    },
    genreMoves: [
      { move: "Thesis as anchor", signal: "Key concepts stated in the introduction", purpose: "Establishes terms that will recur" },
      { move: "Thesis echo in topic sentences", signal: "Repetition of key terms or synonyms", purpose: "Shows each paragraph's contribution" },
      { move: "Transitional topic sentence", signal: "While X..., Y also... / Beyond X, ...", purpose: "Connects each paragraph to the previous one" },
      { move: "Given-new chaining", signal: "These misconceptions... / This engagement...", purpose: "Carries ideas forward across paragraph boundaries" },
      { move: "Selective meta-discourse", signal: "As discussed above / The following section...", purpose: "Helps navigation in longer texts" },
    ],
    teach: [
      "Cohesion is local (linkers, pronouns); coherence is global (does every part serve the thesis?). Strong cohesion does not guarantee coherence.",
      "Thesis echo: reuse thesis key terms or close synonyms in every topic sentence.",
      "Transitional topic sentences look back in a subordinate clause and forward in the main clause.",
      "Given-new: start sentences and paragraphs with known information; place new information at the end, where it receives emphasis.",
      "Summary nouns ('This shift', 'These concerns', 'Such barriers') are powerful connectors at paragraph openings.",
      "Topic-sentence diagnostic: extract thesis + topic sentences; if they don't read as a coherent summary, revise them.",
      "Use meta-discourse sparingly; one or two signposts per section in longer essays.",
    ],
    keyLanguage: [
      { phrase: "While X..., Y also...", meaning: "Transitional topic sentence frame", academicUse: "Connecting consecutive body paragraphs", weakAlternative: "Secondly, ..." },
      { phrase: "Beyond its effect on X, ...", meaning: "Moves to a new dimension", academicUse: "Transition that builds on a previous point", weakAlternative: "Another point is..." },
      { phrase: "These concerns / Such barriers...", meaning: "Summary noun phrase", academicUse: "Given-new connection between paragraphs", weakAlternative: "This things..." },
      { phrase: "As discussed above, ...", meaning: "Refers back", academicUse: "Meta-discourse in longer essays", weakAlternative: "Like I said before, ..." },
      { phrase: "A second, related concern is...", meaning: "Signals connection and sequence", academicUse: "Linking related arguments", weakAlternative: "Also..." },
      { phrase: "This, in turn, raises the question of...", meaning: "Leads logically to the next point", academicUse: "Bridging paragraphs through implication", weakAlternative: "Now let's talk about..." },
    ],
    seminarPrompts: [
      "Can an essay be coherent without any linking words? What does that tell us about where coherence really comes from?",
      "Is meta-discourse ('This essay will now discuss...') helpful or a sign of weak writing? Does it depend on genre or culture?",
      "How do readers from different backgrounds experience coherence? Are some expectations of 'logical order' culture-specific?",
    ],
    productionBrief: {
      task: "Take a 600-800 word essay you have written. Extract the thesis and topic sentences, diagnose coherence breaks, and rewrite all topic sentences using thesis echoes, transitional structures and given-new chaining. Submit the before/after topic-sentence sequence with brief notes.",
      timeMinutes: 30,
      wordOrSpeakTarget: "Before/after sequences (approx. 200-250 words) + 60-word reflection",
      successCriteria: [
        "Accurate diagnosis of coherence breaks in the original sequence",
        "Revised topic sentences echo thesis concepts consistently",
        "At least two transitional topic sentences connect consecutive paragraphs",
        "Revised sequence reads as a coherent summary of the argument",
        "Reflection identifies the main coherence lesson for future writing",
      ],
    },
    annotatedModel: {
      label: "Thesis + revised topic-sentence sequence",
      text: `THESIS: Although flipped learning demands more independent preparation, universities should adopt it for most introductory courses, since it increases active engagement during class and allows lecturers to address misconceptions before they become entrenched.

P1: The most immediate benefit of flipped learning is that it transforms class time from passive listening into active engagement.

P2: This increase in engagement matters not only for motivation but because it makes students' misconceptions visible to lecturers.

P3: Once misconceptions are visible, lecturers can address them in real time, before they become entrenched in later modules.

P4: These benefits, however, depend on students completing preparation, which critics argue many will not do.

CONCLUSION (opening): Despite concerns about preparation, the evidence suggests that flipped learning's gains in engagement and early correction justify its adoption for introductory courses.`,
      annotations: [
        "P1 echoes 'active engagement' from the thesis and presents the first reason.",
        "P2 uses a summary noun ('This increase in engagement') to chain from P1 and moves towards 'misconceptions'.",
        "P3 picks up 'misconceptions' (given) and adds 'real time... entrenched' (new), echoing the thesis.",
        "P4 uses 'These benefits, however' to pivot to the counterargument previewed by the thesis's concession.",
        "The conclusion echoes all key thesis terms, completing the coherent arc.",
      ],
    },
    pitfalls: [
      "Starting each paragraph with 'Firstly/Secondly' instead of conceptual links",
      "Topic sentences that do not reuse thesis concepts",
      "Assuming linking words alone create coherence",
      "Overusing meta-discourse so the essay talks about itself more than the topic",
    ],
    checks: [
      { question: "What is the difference between cohesion and coherence according to the lecture?", answer: "Cohesion is the connection between sentences (linkers, pronouns, repeated terms); coherence is whether the whole text makes sense and all parts contribute to one purpose." },
      { question: "What diagnostic does the lecturer recommend?", answer: "Copy the thesis and all topic sentences into a separate document and read them as one paragraph to check whether they summarise the argument coherently." },
      { question: "Write a transitional topic sentence moving from a paragraph on the cost benefits of e-books to one on accessibility benefits.", answer: "Example: 'Beyond reducing costs, e-books also make academic texts more accessible to students with visual impairments.'" },
      { question: "Paragraph 2 ends: '...which leads to rising levels of student debt.' Write a given-new opening for paragraph 3.", answer: "Example: 'This growing debt burden has significant consequences for graduates' career choices.'" },
      { question: "How do coherence techniques apply to a long work report or a series of presentation slides?", answer: "Repeating key terms from the executive summary, linking each section to the previous one, and using brief signposts help readers or audiences follow how each section contributes to the main recommendation." },
    ],
    studyMinutes: 26,
  }),

  "Conclusions that synthesize (not repeat)": writingPack({
    lectureTitle: "Conclusions That Synthesise: Bringing the Argument Together",
    learningOutcomes: [
      "Distinguish synthesis from repetition in essay conclusions",
      "Write conclusions that restate the thesis in light of the argument, connect key points, and indicate significance",
      "Avoid common conclusion problems such as new evidence, apology and empty generalisation",
    ],
    whyItMatters:
      "The conclusion is the last thing a marker reads before deciding on a grade. A conclusion that simply repeats the introduction wastes this opportunity. A synthesising conclusion shows how the parts of your argument fit together and why they matter, leaving the reader with a clear sense of what has been achieved.",
    preTask:
      "Compare the introduction and conclusion of an essay you have written. How much of the wording is the same? What did your conclusion add?",
    input: {
      kind: "reading",
      title: "From Summary to Synthesis: What Conclusions Should Do",
      text: `Many students are taught that a conclusion should "summarise the main points." This advice is not wrong, but it is incomplete, and when followed too literally it produces conclusions that repeat the introduction almost word for word, list the topic sentences of each body paragraph, and add nothing new. The difference between an adequate conclusion and a strong one lies in the distinction between summary and synthesis.

Summary restates. It tells the reader what the essay has said: "This essay has discussed the cost of tuition, the impact on access, and alternative funding models." Synthesis connects. It shows how the points work together to support the thesis and what the reader should understand as a result: "Taken together, the evidence on cost, access, and funding suggests that tuition fees function less as a source of revenue than as a filter on who enters higher education." The synthesising sentence does not simply list topics; it draws a conclusion that emerges from their combination.

A synthesising conclusion typically performs three moves. The first is restating the thesis in light of the argument. This is not a copy of the original thesis but a reformulation that reflects what the essay has demonstrated. Where the introduction may have stated "This essay argues that peer assessment can be reliable when students are trained," the conclusion might state "As the evidence reviewed here shows, the reliability of peer assessment depends less on students' innate ability than on the quality of training and the clarity of criteria." The position is the same, but it is now informed by the argument and expressed with greater precision.

The second move is connecting the key points. Instead of listing them in sequence, the writer shows their relationship. Perhaps one point explains another, or two points together address the main counterargument. Phrases such as "Taken together," "In combination," and "These findings converge on" help signal synthesis.

The third move is indicating significance or implications. Why does the argument matter? Who should act on it, and how? What questions remain? This move looks beyond the essay without introducing new arguments or evidence. A conclusion might suggest practical implications for policy, identify a limitation of the argument, or propose a direction for further research. The aim is to leave the reader with a sense of the argument's importance.

Several common problems weaken conclusions. Introducing new evidence or a new argument confuses the reader at the point where closure is expected; if a point is important, it belongs in the body. Apologetic statements such as "This is only my opinion" or "Of course, there are many other views" undermine the argument just made. Empty generalisations such as "Education will always be important for society" add nothing specific. Finally, overly dramatic endings, such as rhetorical questions or calls to action that exceed what the essay has shown, can seem unjustified in academic writing.

In terms of length, a conclusion is typically similar to or slightly shorter than the introduction, approximately ten per cent of the essay. It should be concise, confident, and clearly connected to everything that has come before.`,
    },
    genreMoves: [
      { move: "Restate the thesis in light of the argument", signal: "As the evidence reviewed here shows, ...", purpose: "Reaffirms the position with added precision" },
      { move: "Synthesise key points", signal: "Taken together, / In combination, ...", purpose: "Shows how points work together, not just what they were" },
      { move: "Acknowledge limitation (optional)", signal: "While this essay has focused on..., ...", purpose: "Demonstrates awareness of scope" },
      { move: "Indicate significance or implications", signal: "This suggests that policymakers should... / Further research could...", purpose: "Shows why the argument matters" },
    ],
    teach: [
      "Summary lists; synthesis connects. Replace 'This essay has discussed A, B and C' with 'Taken together, A, B and C suggest...'.",
      "Reformulate the thesis: same position, new wording, informed by what the essay has demonstrated.",
      "Show relationships between points (cause, convergence, complement) rather than repeating them in order.",
      "Implications can be practical (policy), theoretical (understanding) or research-oriented (future questions).",
      "No new evidence or arguments; if a point is important enough to include, it belongs in the body.",
      "Avoid apology ('only my opinion') and empty universals ('Education is important for everyone').",
      "Keep the conclusion's certainty consistent with the body: if evidence was mixed, the conclusion should remain hedged.",
    ],
    keyLanguage: [
      { phrase: "As the evidence reviewed here shows, ...", meaning: "Restates thesis informed by argument", academicUse: "Opening a synthesising conclusion", weakAlternative: "In conclusion, as I said in the introduction..." },
      { phrase: "Taken together, ...", meaning: "Combines multiple points", academicUse: "Synthesis move", weakAlternative: "Firstly I said..., secondly I said..." },
      { phrase: "X depends less on... than on...", meaning: "Precise, refined claim", academicUse: "Reformulated thesis with nuance", weakAlternative: "X is good." },
      { phrase: "These findings converge on...", meaning: "Different points lead to one conclusion", academicUse: "Showing coherence of evidence", weakAlternative: "Everything agrees." },
      { phrase: "This has important implications for...", meaning: "Indicates significance", academicUse: "Looking beyond the essay", weakAlternative: "This is very important for the world." },
      { phrase: "While this essay has focused on..., ...", meaning: "Acknowledges scope limitation", academicUse: "Honest boundary-setting", weakAlternative: "Sorry, I didn't write about everything." },
    ],
    seminarPrompts: [
      "Why do you think 'summarise your main points' is such common advice? When is a summary-style conclusion appropriate?",
      "Should conclusions include limitations? Does acknowledging limitations weaken the final impression?",
      "How do conclusions in academic essays differ from endings in persuasive speeches or opinion articles?",
    ],
    productionBrief: {
      task: "You are given an introduction and the topic sentences of a four-paragraph essay on tuition fees. Write a synthesising conclusion that reformulates the thesis, connects the key points, and indicates one implication. Do not repeat more than five consecutive words from the introduction.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Thesis is reformulated with greater precision, not copied",
        "Key points are connected (synthesis) rather than listed",
        "A clear implication or significance is indicated",
        "No new evidence, apology or empty generalisation",
        "Length and certainty are proportionate to the essay",
      ],
    },
    annotatedModel: {
      label: "Synthesising conclusion: peer assessment",
      text: `As the evidence reviewed here shows, the reliability of peer assessment depends less on students' innate ability to judge writing than on the conditions under which they assess. Studies reporting poor agreement between peer and tutor grades typically involved untrained students working without explicit criteria, whereas those reporting close agreement involved structured training and clear rubrics. Taken together, these findings suggest that concerns about fairness are, in large part, concerns about implementation rather than about the principle of peer assessment itself. While this essay has focused on writing courses, the same logic may apply to other disciplines that rely on qualitative judgement. The implication for course designers is clear: peer assessment should not be introduced as a time-saving measure, but as a skill that requires deliberate teaching, in which case it can offer both reliable grades and valuable learning.`,
      annotations: [
        "The opening reformulates the thesis with greater precision ('depends less on... than on...').",
        "The second sentence connects contrasting findings, showing how they fit together rather than listing them.",
        "'Taken together' synthesises: concerns about fairness are reframed as implementation issues.",
        "'While this essay has focused on...' acknowledges scope and suggests wider relevance without new evidence.",
        "The final sentence gives a practical implication for a specific audience (course designers).",
      ],
    },
    pitfalls: [
      "Copying the introduction or thesis word for word",
      "Listing topic sentences in order",
      "Introducing new evidence or arguments",
      "Ending with apology, empty generalisation or dramatic rhetorical questions",
    ],
    checks: [
      { question: "What is the difference between summary and synthesis according to the reading?", answer: "Summary restates what the essay said; synthesis connects the points to show how they work together and what they mean." },
      { question: "Name the three moves of a synthesising conclusion.", answer: "Restating the thesis in light of the argument, connecting key points, and indicating significance or implications." },
      { question: "Convert to synthesis: 'This essay has discussed costs, student access, and graduate outcomes of free tuition.'", answer: "Example: 'Taken together, the evidence on costs, access and graduate outcomes suggests that free tuition widens participation but must be paired with targeted support to improve completion.'" },
      { question: "What is wrong with ending: 'In conclusion, a new study also shows that tuition fees affect mental health.'?", answer: "It introduces new evidence in the conclusion; if important, it should appear in the body." },
      { question: "How could synthesis improve the final section of a business report or a project review?", answer: "Rather than repeating each section's findings, a synthesis shows how the findings together explain the main issue and what action should follow, making the report more useful for decision-makers." },
    ],
    studyMinutes: 25,
  }),

  "Editing and polishing (Cambridge ADTIS week-4 skill)": writingPack({
    lectureTitle: "Editing and Polishing: From Accurate to Precise and Readable",
    learningOutcomes: [
      "Apply a systematic editing sequence for conciseness, precision and accuracy",
      "Reduce wordiness, nominalisation overload and vague expressions",
      "Polish formatting, referencing and presentation conventions",
    ],
    whyItMatters:
      "In the final stages of an assignment, polishing can raise a competent essay to a strong one. Markers notice when writing is concise, precise and consistently presented, and they notice when it is wordy, vague or careless. Editing is where academic style is refined, not just where errors are corrected.",
    preTask:
      "Shorten this sentence without losing meaning: 'In light of the fact that there are a large number of students who are of the opinion that the library opening hours are insufficient, it is recommended that consideration be given to extending them.'",
    input: {
      kind: "reading",
      title: "The Final Pass: Editing for Precision and Readability",
      text: `Once an essay's argument and structure are settled, the writer moves to editing and polishing. This stage differs from content revision. The question is no longer "What am I arguing?" but "Is every sentence as clear, precise, and accurate as it can be?" Experienced writers approach this stage systematically, working through several focused passes rather than reading once from start to finish.

The first pass targets conciseness. Academic writing values economy: every word should contribute meaning. Common sources of wordiness include redundant phrases ("past history," "future plans," "completely eliminate"), inflated expressions ("in light of the fact that" instead of "because," "a large number of" instead of "many"), and empty openers ("It is important to note that," "There are many people who"). Removing such phrases can reduce a text by ten to fifteen per cent without losing any content, and the result is usually easier to read.

The second pass addresses precision. Vague words such as "things," "aspects," "issues," and "factors" are often placeholders for ideas the writer has not fully specified. "Several factors affect student performance" becomes more informative as "Sleep, part-time work, and access to quiet study space affect student performance." Similarly, evaluative words such as "good," "bad," and "big" should be replaced with terms that specify the nature of the evaluation: "effective," "costly," "substantial." Precision also involves checking that technical terms are used consistently. If an essay defines "blended learning" in the introduction, it should not switch to "hybrid learning" later unless the change is explained.

The third pass examines sentence structure, particularly nominalisation. Academic writing uses nouns derived from verbs ("investigation," "implementation," "reduction") to express processes compactly. Used in moderation, nominalisation creates a formal, dense style. Overused, it produces sentences that are abstract and difficult to process: "The implementation of the reduction of fees led to an increase in the participation of students." Converting some nominalisations back to verbs often improves clarity: "When the university reduced fees, more students participated."

The fourth pass checks grammatical accuracy. By this stage, writers should focus on their known error patterns, such as article use, subject-verb agreement in long noun phrases, or tense consistency in reporting research. Reading aloud and reading sentences out of order remain useful techniques.

The fifth pass concerns conventions and presentation. Are in-text citations and the reference list consistent with the required style? Are headings, numbering, and figure labels formatted correctly? Is the word count within limits? Does the title accurately reflect the content? Small inconsistencies, such as mixing citation formats or forgetting to label a table, may seem minor, but they signal carelessness and can affect marks for presentation.

Finally, writers should be cautious about polishing too early. Editing a paragraph that is later deleted wastes time. Equally, they should be cautious about polishing too late; leaving all editing until an hour before the deadline makes systematic passes impossible. Many experienced writers schedule a separate editing session at least a day before submission, allowing time for focused, unhurried attention to the language.`,
    },
    genreMoves: [
      { move: "Conciseness pass", signal: "Remove redundancy, inflated phrases, empty openers", purpose: "Makes every word contribute" },
      { move: "Precision pass", signal: "Replace vague nouns and evaluative words; check term consistency", purpose: "Specifies meaning exactly" },
      { move: "Structure pass", signal: "Reduce nominalisation chains; vary sentence length", purpose: "Improves readability" },
      { move: "Accuracy pass", signal: "Personal error checklist; read aloud", purpose: "Eliminates grammatical errors" },
      { move: "Conventions pass", signal: "Citations, references, headings, labels, word count", purpose: "Ensures professional presentation" },
    ],
    teach: [
      "Edit in five focused passes: conciseness, precision, structure, accuracy, conventions. One focus per pass.",
      "Wordiness targets: 'due to the fact that' → because; 'in order to' → to; 'it is important to note that' → (delete); 'a large number of' → many.",
      "Replace vague nouns (things, aspects, issues, factors) with the specific items they refer to.",
      "Limit nominalisation chains: no more than two '-tion' nouns linked by 'of' in one phrase.",
      "Keep key terms consistent. Switching between synonyms for a technical term can suggest a change in meaning.",
      "Check reference consistency last: every in-text citation has a matching list entry in the same style.",
      "Schedule editing at least a day before the deadline, after content is final.",
    ],
    keyLanguage: [
      { phrase: "because (not 'due to the fact that')", meaning: "Concise causal connector", academicUse: "Reducing inflated expressions", weakAlternative: "in light of the fact that" },
      { phrase: "many / several (not 'a large number of')", meaning: "Concise quantity", academicUse: "Tightening noun phrases", weakAlternative: "a significant number of" },
      { phrase: "to (not 'in order to')", meaning: "Purpose", academicUse: "Shortening purpose clauses", weakAlternative: "in order to be able to" },
      { phrase: "When X reduced Y, Z increased", meaning: "Verb-based clarity", academicUse: "Unpacking nominalisation chains", weakAlternative: "The reduction of Y by X led to an increase in Z" },
      { phrase: "substantial / costly / effective", meaning: "Precise evaluative adjectives", academicUse: "Replacing vague evaluation", weakAlternative: "big / bad / good" },
      { phrase: "Sleep, workload and access to study space", meaning: "Specific nouns", academicUse: "Replacing 'several factors'", weakAlternative: "various things" },
    ],
    seminarPrompts: [
      "Is nominalisation a feature of good academic style or a barrier to clarity? Can it be both?",
      "Why might some students resist cutting words, especially when there is a word count to meet?",
      "How do you decide when a sentence is 'finished'? What does polishing mean to you?",
    ],
    productionBrief: {
      task: "Edit a 250-word essay extract containing wordiness, vague language, nominalisation overload, two grammar errors and citation inconsistencies. Complete five passes and submit the polished version with a log of changes grouped by pass.",
      timeMinutes: 30,
      wordOrSpeakTarget: "Polished extract (approx. 200-220 words) + change log",
      successCriteria: [
        "Reduces length by at least 10% without losing content",
        "Replaces vague nouns and evaluative words with precise alternatives",
        "Unpacks nominalisation chains for clarity",
        "Corrects all grammatical and citation errors",
        "Change log demonstrates systematic, pass-by-pass editing",
      ],
    },
    annotatedModel: {
      label: "Before/after polish with change log",
      text: `BEFORE (58 words): In light of the fact that there are a large number of students who are of the opinion that various aspects of the library are not good, it is important to note that the implementation of the extension of opening hours could potentially lead to an improvement in the satisfaction of students (Brown 2021; see also Lee, 2020).

AFTER (23 words): Because many students report dissatisfaction with library opening hours and study space, extending opening hours could improve student satisfaction (Brown, 2021; Lee, 2020).

CHANGE LOG
Conciseness: 'In light of the fact that' → Because; 'a large number of' → many; deleted 'it is important to note that'.
Precision: 'various aspects... not good' → 'opening hours and study space'; 'are of the opinion' → 'report dissatisfaction'.
Structure: 'implementation of the extension of' → extending; 'lead to an improvement in the satisfaction of' → improve.
Hedging: 'could potentially' → 'could' (removed double hedge).
Conventions: citations formatted consistently (comma after author); 'see also' removed.`,
      annotations: [
        "The 'before' version shows every target problem: inflated openers, vague nouns, nominalisation chains, double hedge, inconsistent citations.",
        "The 'after' version cuts length by about 60% while keeping all meaning.",
        "Vague 'various aspects' is replaced with the specific features the writer meant.",
        "Nominalisation chains are converted to verbs ('extending', 'improve'), making the causal claim clearer.",
        "The log groups changes by pass, modelling a systematic editing process.",
      ],
    },
    pitfalls: [
      "Editing before content is finalised",
      "Adding words to reach a word count rather than developing ideas",
      "Using synonyms for key technical terms inconsistently",
      "Leaving citation formatting to the last minute",
    ],
    checks: [
      { question: "What are the five editing passes described in the reading?", answer: "Conciseness, precision, sentence structure (nominalisation), grammatical accuracy, and conventions/presentation." },
      { question: "Why can overuse of nominalisation reduce clarity?", answer: "It makes sentences abstract and hard to process because processes are hidden in nouns rather than expressed with clear verbs and agents." },
      { question: "Make concise: 'It is important to note that there are many students who find it difficult to manage their time.'", answer: "'Many students find time management difficult.'" },
      { question: "Make precise: 'Several factors have a big impact on the issue of student retention.'", answer: "Example: 'Financial pressure, poor academic preparation and social isolation substantially affect student retention.'" },
      { question: "How do editing passes apply to professional documents such as grant applications or reports?", answer: "Grant reviewers and managers read many documents; concise, precise, accurately formatted writing makes the content easier to evaluate and signals professionalism, which can affect funding or decisions." },
    ],
    studyMinutes: 26,
  }),

  "Timed argumentative essay (25-30 minutes)": writingPack({
    lectureTitle: "Exam Conditions: The 25-30 Minute Argumentative Essay",
    learningOutcomes: [
      "Apply a rapid planning routine for argumentative essays under time pressure",
      "Produce a complete essay with introduction, developed body paragraphs and synthesising conclusion",
      "Manage time to ensure balance between sections and allow a final accuracy check",
    ],
    whyItMatters:
      "Timed essays appear in academic English exams, university entrance tests and in-course assessments. Under pressure, students often write long introductions, run out of time for conclusions, or produce unbalanced arguments. A practised routine allows you to demonstrate your full ability consistently.",
    preTask:
      "Write the skeleton of an argumentative essay from memory: list each section and what it must contain. Give yourself 90 seconds.",
    input: {
      kind: "lecture_transcript",
      title: "Lecture Extract: Writing a Strong Argument Against the Clock",
      text: `Today we're preparing for the timed argumentative essay. You'll have between twenty-five and thirty minutes to write about two hundred and fifty to three hundred words in response to a question such as "Some people believe universities should focus on preparing students for employment. To what extent do you agree?" I'll share a routine, explain how markers read these essays, and highlight the mistakes I see most often.

Let's begin with time. I recommend roughly five minutes for planning, twenty minutes for writing, and three to five minutes for checking. That might feel like a lot of planning time when the clock is running, but students who plan almost always produce more coherent essays, and coherence is assessed directly.

During planning, do three things. First, analyse the question: identify the instruction, here "to what extent do you agree," and the key terms, here "focus on" and "preparing for employment." Notice that "focus on" implies priority, not exclusivity. That nuance can shape a sophisticated thesis. Second, decide your position. For a "to what extent" question, a partially agreeing position often allows the richest argument, but only if it's clear. Something like: "Universities should integrate employability into their programmes, but making it their primary focus would undermine their role in developing critical thinking and knowledge for its own sake." Third, plan two body paragraphs, one for each side of your position, plus a brief counterargument if appropriate. Note one reason and one example for each.

Now writing. Your introduction should be short: two or three sentences of context leading to your thesis. Around forty to fifty words is enough. Many students spend eight minutes on an elaborate introduction and then rush the body. Don't do that. Markers are looking for your position early and clearly.

Each body paragraph should follow the structure we've practised: a claim in the topic sentence, a reason, an example or evidence, analysis explaining its significance, and a link to the thesis. Under exam conditions, your examples will usually come from general knowledge or reasonable hypothetical cases rather than cited research. That's acceptable, but make them specific. "For example, engineering programmes that include industry placements often report higher graduate employment" is more convincing than "For example, some courses help students get jobs."

Your conclusion should be brief but should synthesise, not just repeat. Reformulate your thesis in light of your argument and, if time allows, add one implication. Even two sentences are far better than no conclusion. An essay without a conclusion often loses marks for task achievement and coherence.

Finally, checking. Use those last few minutes to look for your personal error patterns: articles, agreement, tense, sentence boundaries. Check that your thesis and conclusion express the same position. Do not start rewriting paragraphs at this stage.

Let me end with the three mistakes I see most. One: no clear position, especially in "to what extent" questions. Two: unbalanced structure, with a long introduction and underdeveloped body. Three: generic examples that could appear in any essay. Avoid these, and you'll already be ahead of many candidates.`,
    },
    genreMoves: [
      { move: "Analyse and plan (5 min)", signal: "Instruction, key terms, position, two body plans", purpose: "Secures a coherent, relevant argument" },
      { move: "Brief introduction with thesis", signal: "2-3 sentences of context + clear position", purpose: "Shows the examiner your answer early" },
      { move: "Two developed body paragraphs", signal: "Claim → reason → example → analysis → link", purpose: "Delivers a supported, balanced argument" },
      { move: "Synthesising conclusion", signal: "Reformulated thesis + implication", purpose: "Completes the essay and shows overall judgement" },
      { move: "Targeted check (3-5 min)", signal: "Personal error list; thesis-conclusion alignment", purpose: "Removes errors without destabilising content" },
    ],
    teach: [
      "Recommended timing: 5 min plan, 20 min write, 3-5 min check. Write the clock times on your paper.",
      "Analyse key terms for nuance: 'focus on' implies priority, 'only' implies exclusivity. Nuance supports a sophisticated thesis.",
      "For 'to what extent', a partial position is often strongest, but it must be clear: state where you agree and where you do not.",
      "Keep the introduction to 40-50 words. The body paragraphs carry most of the marks.",
      "Make examples specific even without citations: name a type of programme, a context, a plausible outcome.",
      "Never leave out the conclusion. Two synthesising sentences protect marks for task achievement and coherence.",
      "During checking, align thesis and conclusion and fix known error patterns; do not rewrite paragraphs.",
    ],
    keyLanguage: [
      { phrase: "While X has merit, ...", meaning: "Concedes before stating a partial position", academicUse: "Thesis for 'to what extent' questions", weakAlternative: "I agree and disagree." },
      { phrase: "should integrate X without making it their primary focus", meaning: "Nuanced position", academicUse: "Precise thesis with limits", weakAlternative: "should do X a bit" },
      { phrase: "A clear illustration of this is...", meaning: "Introduces a specific example", academicUse: "Supporting a claim under exam conditions", weakAlternative: "For example, some people..." },
      { phrase: "This matters because...", meaning: "Introduces analysis", academicUse: "Explaining significance of an example", weakAlternative: "This is important." },
      { phrase: "Admittedly, ... Nevertheless, ...", meaning: "Brief counterargument and rebuttal", academicUse: "Efficient balance in timed essays", weakAlternative: "Some people disagree but they are wrong." },
      { phrase: "Ultimately, ...", meaning: "Signals final judgement", academicUse: "Opening a concise conclusion", weakAlternative: "To sum up everything I said..." },
    ],
    seminarPrompts: [
      "Do timed essays reward thinking speed more than thinking quality? How could exams be designed more fairly?",
      "Is it better to choose a position you believe or a position you can argue best under time pressure?",
      "How can you build a 'bank' of specific examples on common topics (education, technology, environment) without memorising whole essays?",
    ],
    productionBrief: {
      task: "Exam simulation. Question: 'Some people believe universities should focus on preparing students for employment. To what extent do you agree?' Write a complete argumentative essay under timed conditions, recording when you finish planning, writing and checking.",
      timeMinutes: 30,
      wordOrSpeakTarget: "250-300 words",
      successCriteria: [
        "Task response: clear, consistent position addressing 'to what extent'",
        "Coherence: logical structure with well-linked paragraphs and a synthesising conclusion",
        "Development: body paragraphs include specific examples and analysis",
        "Language: accurate, varied academic vocabulary and grammar with appropriate hedging",
        "Time management: all sections complete with evidence of planning",
      ],
    },
    annotatedModel: {
      label: "Timed essay extract: introduction and first body paragraph",
      text: `Rising tuition costs have led many students to view university primarily as a route to employment. While universities should integrate employability into their programmes, making it their primary focus would undermine their role in developing critical thinking and broad knowledge.

There are strong reasons for universities to take employability seriously. Graduates increasingly face competitive job markets, and degrees that offer no practical preparation may leave them disadvantaged. A clear illustration of this is engineering and business programmes that include industry placements, which often report higher rates of graduate employment than comparable courses without them. This matters because students who invest heavily in their education reasonably expect it to improve their prospects. Integrating placements, career guidance and transferable skills into degree programmes therefore serves students' legitimate interests, without requiring universities to abandon their wider educational mission.`,
      annotations: [
        "The introduction is concise (about 45 words): context in one sentence, then a nuanced thesis distinguishing 'integrate' from 'primary focus'.",
        "The body paragraph opens with a claim supporting the 'agree' side of the partial position.",
        "The example is specific (programme types, placements, employment rates) without invented statistics.",
        "'This matters because...' provides analysis linking the example to students' interests.",
        "The final sentence links back to the thesis by limiting the claim ('without requiring...'), preparing for the next paragraph.",
      ],
    },
    pitfalls: [
      "Unclear or shifting position in 'to what extent' answers",
      "Spending too long on the introduction",
      "Generic examples that could fit any topic",
      "Running out of time and omitting the conclusion",
    ],
    checks: [
      { question: "How does the lecturer recommend dividing 30 minutes?", answer: "About 5 minutes planning, 20 minutes writing, and 3-5 minutes checking." },
      { question: "Why does the lecturer highlight the phrase 'focus on' in the sample question?", answer: "Because it implies priority, not exclusivity, which allows a nuanced thesis (integrating employability without making it the main focus)." },
      { question: "Make this example more specific: 'For example, technology helps students learn.'", answer: "Example: 'For example, language-learning apps that provide instant pronunciation feedback allow students to practise speaking outside class.'" },
      { question: "You have 3 minutes left and no conclusion. What should you do?", answer: "Write a brief two-sentence conclusion that reformulates the thesis and, if possible, adds an implication; a short conclusion is far better than none." },
      { question: "How could this timed planning routine help you respond to an urgent email or prepare a quick briefing at work?", answer: "Quickly identifying the request, deciding your main position, outlining two supporting points, writing concisely and checking key details produces a clear, credible response even under time pressure." },
    ],
    studyMinutes: 28,
  }),
};
