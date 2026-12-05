import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG203_PACKS_A: Record<string, DeepWritingPack> = {
  "Understanding essay/report questions": writingPack({
    lectureTitle: "Reading the Question: Instruction Words, Focus and Scope",
    learningOutcomes: [
      "Analyse essay and report questions into instruction word, topic, focus and scope",
      "Distinguish the demands of key instruction words such as discuss, evaluate, compare and describe",
      "Rewrite a question as a working thesis or report purpose statement",
    ],
    whyItMatters:
      "Markers consistently report that the single biggest reason for low marks is not answering the question that was set. A well-written essay on a slightly different question can still fail. Analysing the question takes two minutes and shapes every decision that follows.",
    preTask:
      "Compare these two questions: (a) 'Describe the use of online learning in universities.' (b) 'Evaluate the effectiveness of online learning in universities.' What would each answer need to include that the other would not?",
    input: {
      kind: "reading",
      title: "What Is the Question Really Asking?",
      text: `University assignments are usually set as questions or instructions, and each one contains more information than students first notice. Experienced writers treat a question almost like a contract: it specifies what must be delivered, in what form, and within what limits. Breaking a question into its parts is therefore the first step of any successful assignment.

Most questions contain four elements. The first is the instruction word, the verb that tells the writer what kind of thinking is required. The second is the topic, the broad subject area. The third is the focus, the particular aspect of the topic the question wants discussed. The fourth is the scope, which limits the answer in time, place, population, or number. Consider the question: "To what extent has the expansion of online learning improved access to higher education for working adults in the last decade?" The instruction phrase is "to what extent," the topic is online learning, the focus is access to higher education, and the scope is working adults over the last decade. A student who writes generally about the advantages and disadvantages of online learning has addressed the topic but ignored the focus and the scope.

Instruction words deserve particular attention because they determine the structure of the answer. "Describe" asks for an account of features or processes, with little judgement. "Explain" asks for reasons or causes: why or how something happens. "Compare" asks for similarities and differences, while "contrast" emphasises differences. "Discuss" asks the writer to consider different perspectives and usually to reach a reasoned position. "Evaluate" and "assess" ask for a judgement of value or effectiveness, supported by evidence and criteria. "To what extent" asks for a judgement of degree, so a simple yes or no is inadequate; the answer should explain where the claim holds true and where it does not.

Report questions have additional features. A report brief may specify an audience, such as a university committee, and a purpose, such as recommending improvements to student services. It may also require particular sections, such as an introduction, findings, and recommendations. Ignoring the audience can lead to the wrong tone, and ignoring the required sections can cost marks for organisation even when the content is strong.

Once the question has been analysed, a useful next step is to rewrite it in the writer's own words as a working thesis or purpose statement. For the online learning question, a working thesis might be: "Online learning has substantially widened access for working adults, although digital inequality and limited support have reduced its impact for some groups." This sentence responds directly to "to what extent," stays within the focus and scope, and gives the essay a clear direction.

Finally, writers should return to the question at each stage of the process. During planning, drafting, and revision, a quick check of the instruction word, focus, and scope helps prevent drift. Many successful students write the question at the top of every page of their notes for precisely this reason.`,
    },
    genreMoves: [
      { move: "Identify the instruction word", signal: "describe / explain / compare / discuss / evaluate / to what extent", purpose: "Determines the type of thinking and structure required" },
      { move: "Separate topic from focus", signal: "Broad subject vs particular aspect", purpose: "Prevents general answers that miss the point" },
      { move: "Note the scope", signal: "Limits of time, place, group, number", purpose: "Keeps the answer within boundaries" },
      { move: "Check genre requirements", signal: "Audience, purpose, required sections (reports)", purpose: "Ensures appropriate tone and organisation" },
      { move: "Draft a working thesis or purpose", signal: "One sentence answering the question", purpose: "Gives the whole text direction" },
    ],
    teach: [
      "Mark up every question in four colours or symbols: instruction word, topic, focus, scope. Do this before reading any sources.",
      "'Discuss' and 'evaluate' both require a position. Purely descriptive answers to these instruction words usually score in the lower bands.",
      "'To what extent' requires a judgement of degree: largely, partly, only to a limited extent. Plan where the claim holds and where it fails.",
      "The focus is often hidden in a noun phrase: 'the effectiveness of', 'the impact on', 'the role of'. Underline it.",
      "Scope words such as 'in the last decade', 'in developing countries' or 'for first-year students' are part of the question, not background.",
      "In report briefs, the audience defines the tone. A report for a student union can be less formal than one for a university board, but both remain objective.",
      "Rewrite the question as a one-sentence working thesis and keep it visible while planning.",
    ],
    keyLanguage: [
      { phrase: "This essay will argue that...", meaning: "States the writer's position", academicUse: "Working thesis responding to discuss/evaluate questions", weakAlternative: "This essay is about..." },
      { phrase: "to a considerable / limited extent", meaning: "Expresses degree", academicUse: "Answering 'to what extent' questions precisely", weakAlternative: "yes and no" },
      { phrase: "The purpose of this report is to...", meaning: "States a report's aim", academicUse: "Opening sentence of a report introduction", weakAlternative: "I am going to write about..." },
      { phrase: "with particular reference to...", meaning: "Narrows focus", academicUse: "Signals the specific focus or scope", weakAlternative: "and also talking about..." },
      { phrase: "the effectiveness / impact / role of X", meaning: "Focus noun phrases", academicUse: "Identifies what aspect of the topic is examined", weakAlternative: "the things about X" },
      { phrase: "in the context of...", meaning: "Defines setting or scope", academicUse: "Limits the argument to a place, period or group", weakAlternative: "in general" },
    ],
    seminarPrompts: [
      "Why do you think so many students answer a different question from the one set? Is it a language problem, a thinking problem, or a time problem?",
      "Are some instruction words ambiguous? Compare 'discuss' and 'evaluate': where do they overlap?",
      "Should students ever challenge the assumptions in an essay question? How could this be done appropriately?",
    ],
    productionBrief: {
      task: "Analyse four assignment questions (two essay, two report) by identifying instruction word, topic, focus and scope. For each, write a one-sentence working thesis or report purpose statement.",
      timeMinutes: 25,
      wordOrSpeakTarget: "4 analyses + 4 thesis/purpose sentences (approx. 150-200 words total)",
      successCriteria: [
        "Instruction words are correctly identified and their demands explained",
        "Focus and scope are distinguished from the general topic",
        "Each thesis directly answers its question, including degree for 'to what extent'",
        "Report purpose statements reflect the specified audience",
        "Language is concise and formal",
      ],
    },
    annotatedModel: {
      label: "Question analysis and working thesis",
      text: `QUESTION: "Evaluate the effectiveness of peer tutoring schemes in improving first-year students' academic writing."

Instruction word: evaluate → judge effectiveness using criteria and evidence; reach a conclusion.
Topic: peer tutoring schemes.
Focus: effectiveness in improving academic writing (not general wellbeing or social benefits).
Scope: first-year students only.

WORKING THESIS: Peer tutoring schemes appear to be effective in improving first-year students' academic writing, particularly in organisation and referencing, although their impact on grammatical accuracy is more limited and depends heavily on the training tutors receive.

CRITERIA TO USE: improvement in assignment grades; student and tutor perceptions; types of writing skill affected; cost and sustainability.

OUT OF SCOPE: postgraduate writing centres; peer tutoring in mathematics; general friendship benefits. These may appear in sources but will be mentioned only if they help judge writing outcomes for first-years.`,
      annotations: [
        "The analysis separates the four elements so that nothing in the question is overlooked.",
        "The note on focus explicitly excludes related but irrelevant aspects (social benefits).",
        "The thesis evaluates: it judges effectiveness, specifies where it is strongest, and notes a limitation.",
        "Hedging ('appear to be', 'more limited') reflects the evaluative, evidence-based stance required.",
        "Listing criteria in advance prepares a structure for the evaluation and makes it systematic.",
      ],
    },
    pitfalls: [
      "Writing about the topic in general instead of the specific focus",
      "Treating 'discuss' or 'evaluate' as 'describe'",
      "Answering 'to what extent' with a simple yes or no",
      "Ignoring audience and required sections in report briefs",
    ],
    checks: [
      { question: "What four elements does the reading identify in most assignment questions?", answer: "Instruction word, topic, focus, and scope." },
      { question: "What does 'to what extent' require that 'describe' does not?", answer: "A judgement of degree, showing where a claim holds true and where it does not, rather than a neutral account of features." },
      { question: "Identify topic, focus and scope: 'Discuss the impact of social media on political participation among young people in urban areas.'", answer: "Topic: social media; focus: impact on political participation; scope: young people in urban areas." },
      { question: "Write a working thesis for: 'To what extent do part-time jobs harm university students' academic performance?'", answer: "Example: 'Part-time work harms academic performance only to a limited extent; moderate hours can develop useful skills, but working more than about fifteen hours a week tends to reduce study time and grades.'" },
      { question: "How might question analysis help when you receive a task at work, such as 'Review our social media strategy'?", answer: "Clarifying the instruction (review = evaluate), the focus (which aspect of strategy), the scope (which platforms, what time period) and the audience prevents producing the wrong kind of document." },
    ],
    studyMinutes: 26,
  }),

  "Planning main paragraphs before drafting": writingPack({
    lectureTitle: "Paragraph Plans: Designing the Body Before You Draft",
    learningOutcomes: [
      "Convert a working thesis into a sequence of main paragraph claims",
      "Plan each paragraph with a claim, support and link to the thesis",
      "Evaluate a plan for logical order, balance and relevance before drafting",
    ],
    whyItMatters:
      "In a 400-800 word assignment, the body paragraphs carry the argument. Without a plan, students often repeat points, put strong evidence in the wrong place, or discover halfway through that their argument has changed. A paragraph-level plan acts as a blueprint and makes drafting faster and more coherent.",
    preTask:
      "Working thesis: 'Universities should provide free mental health support because it improves retention, academic performance and long-term wellbeing.' How many body paragraphs does this thesis suggest, and in what order would you put them?",
    input: {
      kind: "model_analysis",
      title: "From Thesis to Blueprint: Analysing a Paragraph Plan",
      text: `A working thesis tells the reader what an essay will argue. A paragraph plan shows how it will be argued. This analysis follows one student, Amira, as she moves from thesis to plan for a 600-word essay answering the question: "Discuss whether universities should require all students to take a course in academic integrity."

Amira's working thesis was: "Although compulsory integrity courses add to students' workload, they should be required because they reduce unintentional plagiarism and build a shared understanding of academic standards." This thesis already contains the skeleton of the essay. It acknowledges an objection (workload) and offers two reasons for her position (reducing unintentional plagiarism and building shared standards).

Her first plan simply listed topics: "workload, plagiarism, standards, conclusion." This is a common starting point, but it is not yet useful. Topics tell the writer what each paragraph is about, not what it will claim. Amira therefore rewrote each topic as a full claim sentence, a draft topic sentence that could be argued. "Workload" became "Critics argue that an additional course places unfair pressure on students who are already adjusting to university demands." "Plagiarism" became "Many cases of plagiarism among new students result from misunderstanding citation conventions rather than deliberate cheating." "Standards" became "A compulsory course ensures that all students, regardless of educational background, begin with the same understanding of what academic honesty requires."

Next, she listed support under each claim. For the plagiarism paragraph, she noted a reason (different educational systems teach different citation norms), an example (a student who copied definitions believing that textbook definitions are common knowledge), and evidence from a university report she had read. She also wrote a link sentence to connect the paragraph back to the thesis: "This suggests that education, not punishment, is the appropriate first response."

Then Amira considered order. She had several options. She could begin with the objection and then present her reasons, which creates a concession-then-argument structure. Alternatively, she could present her reasons first and deal with the objection near the end. She chose to address the objection first because it allowed her to finish with her strongest argument, shared standards, which also led naturally into her conclusion.

Finally, she checked balance. Her plan gave roughly 120 words to the objection, 150 to unintentional plagiarism, and 150 to shared standards, leaving space for an introduction and conclusion of about 90 words each. This distribution matched the importance of each point. She also checked relevance by asking whether every piece of support answered the question. A note about the history of plagiarism detection software was interesting but not directly relevant, so she removed it.

The final plan occupied less than half a page, yet it contained every argument, example and link she needed. Drafting became a matter of turning notes into sentences rather than deciding what to say. This separation of planning and drafting is one of the most reliable habits of successful academic writers.`,
    },
    genreMoves: [
      { move: "Derive claims from the thesis", signal: "Each reason or concession in the thesis becomes one paragraph", purpose: "Ensures the body delivers what the thesis promises" },
      { move: "Write claims, not topics", signal: "Full draft topic sentence for each paragraph", purpose: "Forces a decision about what each paragraph argues" },
      { move: "Assign support", signal: "Reason / example / evidence under each claim", purpose: "Checks there is enough material to develop each point" },
      { move: "Plan links", signal: "One sentence connecting each paragraph to the thesis", purpose: "Maintains coherence across the essay" },
      { move: "Order and balance", signal: "Concession first, strongest last; word allocation", purpose: "Creates a persuasive, proportionate structure" },
    ],
    teach: [
      "Mine your thesis: each 'because' reason and each 'although' concession is a candidate body paragraph.",
      "Upgrade topic labels to claim sentences. 'Cost' is a topic; 'The cost of the scheme is justified by lower dropout rates' is a claim.",
      "Under each claim, list at least one reason and one example or piece of evidence. If you cannot, the paragraph may not be viable.",
      "Two common orders: concession → reasons (finish strong) or strongest reason first (in reports or exams where readers may skim).",
      "Allocate approximate word counts. A paragraph plan with one 300-word paragraph and two 60-word paragraphs signals imbalance.",
      "Test relevance: remove any note that does not help answer the question, however interesting.",
      "Write the link sentence in the plan; it is the sentence most often forgotten in drafts.",
    ],
    keyLanguage: [
      { phrase: "Critics argue that...", meaning: "Introduces an opposing view", academicUse: "Topic sentence for a concession paragraph", weakAlternative: "Some people say that..." },
      { phrase: "A further reason to... is that...", meaning: "Introduces an additional supporting reason", academicUse: "Topic sentence for a later body paragraph", weakAlternative: "Another thing is..." },
      { phrase: "Perhaps the most compelling reason is...", meaning: "Signals the strongest argument", academicUse: "Topic sentence for the final body paragraph", weakAlternative: "The best reason is..." },
      { phrase: "This suggests that...", meaning: "Interprets support", academicUse: "Link sentence back to the thesis", weakAlternative: "So that's why." },
      { phrase: "result from X rather than Y", meaning: "Identifies the true cause", academicUse: "Precise claim that distinguishes two explanations", weakAlternative: "are because of X and not Y" },
      { phrase: "regardless of...", meaning: "Without being affected by", academicUse: "Emphasises universality of a claim", weakAlternative: "no matter what" },
    ],
    seminarPrompts: [
      "Is it better to deal with counterarguments first or last? Does it depend on the audience?",
      "Some writers say detailed plans make writing rigid. How much flexibility should a plan allow during drafting?",
      "How would a paragraph plan for a report differ from one for an argumentative essay?",
    ],
    productionBrief: {
      task: "Question: 'Discuss whether universities should replace some final exams with continuous assessment.' Write a working thesis and a full paragraph plan for a 600-word essay: claim sentence, support notes, link sentence, and word allocation for each body paragraph.",
      timeMinutes: 25,
      wordOrSpeakTarget: "Thesis + plan for 3 body paragraphs (approx. 200-250 words of notes)",
      successCriteria: [
        "Each body paragraph is derived from the thesis",
        "Each paragraph has a full claim sentence, not just a topic label",
        "Support includes reasons and examples/evidence for every paragraph",
        "Order is justified and word allocation is balanced",
        "Link sentences connect each paragraph to the thesis",
      ],
    },
    annotatedModel: {
      label: "Paragraph plan extract (one body paragraph)",
      text: `THESIS: Although compulsory integrity courses add to workload, they should be required because they reduce unintentional plagiarism and build shared standards.

BODY PARAGRAPH 2 (approx. 150 words)
CLAIM: Many cases of plagiarism among new students result from misunderstanding citation conventions rather than deliberate cheating.
SUPPORT:
- Reason: school systems differ; some treat textbook definitions as common knowledge.
- Example: first-year student copies a definition without citation, believing it is standard practice.
- Evidence: university integrity office report (first-year cases mostly 'poor practice', not intentional).
LINK: This suggests that education, not punishment, is the appropriate first response, which a compulsory course provides.
CUT: history of detection software (interesting but not relevant to 'should be required').

BODY PARAGRAPH 3 (approx. 150 words)
CLAIM: A compulsory course gives all students, regardless of background, the same starting understanding of academic honesty.
LINK: Shared standards make penalties fairer, which leads into the conclusion.`,
      annotations: [
        "The plan begins by restating the thesis so every paragraph can be checked against it.",
        "The claim is a full, arguable sentence, ready to become the topic sentence.",
        "Support is organised by type (reason, example, evidence), showing the paragraph can be developed.",
        "The link sentence ties the paragraph explicitly back to the thesis position.",
        "The 'CUT' note records a relevance decision, showing that planning includes exclusion.",
      ],
    },
    pitfalls: [
      "Planning with single-word topics that do not commit to a claim",
      "Including paragraphs that do not come from the thesis",
      "Forgetting to plan support, then discovering a paragraph has nothing in it",
      "Leaving the strongest argument buried in the middle without reason",
    ],
    checks: [
      { question: "What was wrong with Amira's first plan ('workload, plagiarism, standards, conclusion')?", answer: "It listed topics, not claims; it did not say what each paragraph would argue." },
      { question: "Why did Amira put the objection paragraph first?", answer: "So she could finish with her strongest argument (shared standards), which also led naturally into her conclusion." },
      { question: "Turn this topic into a claim sentence: 'Cost of campus housing.'", answer: "Example: 'The rising cost of campus housing is forcing many students to live far from university, which reduces their participation in academic life.'" },
      { question: "A plan allocates 50 words to the main argument and 250 words to background. What advice would you give?", answer: "Rebalance: background should be brief (mainly in the introduction), and the main argument needs most of the words to be developed with reasons and evidence." },
      { question: "How could paragraph planning help you prepare slides for a group presentation?", answer: "Each slide or section can be planned as one claim with support and a link to the overall message, which prevents repetition and ensures the presentation builds logically." },
    ],
    studyMinutes: 26,
  }),

  "Drafting and building a short argument": writingPack({
    lectureTitle: "Building a Short Argument: Claim, Reasons, Evidence and Response",
    learningOutcomes: [
      "Identify the components of an argument: claim, reasons, evidence and response to objection",
      "Draft a short argument that moves logically from position to support",
      "Use appropriate stance language to present a position confidently but fairly",
    ],
    whyItMatters:
      "At university, writing is rarely just description: you are expected to take positions and defend them. A short argument is the building block of essays, reports and even exam answers. Learning to draft one clearly develops both your thinking and your academic voice.",
    preTask:
      "Decide whether you agree or disagree: 'All university lectures should be available online.' Write your position in one sentence and list two reasons.",
    input: {
      kind: "reading",
      title: "The Shape of an Academic Argument",
      text: `In everyday conversation, the word "argument" often suggests conflict. In academic writing, it means something different: a reasoned case for a position, supported by evidence and presented in a way that a sceptical but fair reader could accept. Understanding the parts of an argument helps writers draft more convincingly, even in short texts of two or three paragraphs.

At the centre of every argument is a claim, the position the writer wants the reader to accept. Good claims are debatable. "Many universities offer online courses" is a fact, not a claim, because no reasonable reader would dispute it. "Universities should make all introductory courses available online" is a claim, because reasonable people could disagree. A claim should also be specific enough to defend. "Online learning is good" is too vague; the reader cannot tell what kind of online learning, good for whom, or good in what way.

Claims need reasons, which explain why the writer holds the position. For the claim about online introductory courses, one reason might be that recorded lectures allow students to review difficult material at their own pace. Another might be that online access reduces barriers for students who work or have caring responsibilities. Each reason is, in effect, a smaller claim that also needs support.

Support comes in the form of evidence: data, research findings, expert opinion, or well-chosen examples. Evidence answers the reader's question, "How do you know?" Without it, reasons are only assertions. However, evidence does not speak for itself. Writers must explain how the evidence supports the reason. This explanation, sometimes called the warrant, connects the data to the claim. For example, if a study found that students who reviewed recorded lectures scored higher in exams, the writer should explain why this supports making courses available online, perhaps noting that review opportunities are only possible if recordings exist.

A strong argument also anticipates objections. A thoughtful reader might ask whether online access reduces attendance or limits interaction with lecturers. Rather than ignoring such concerns, an effective writer acknowledges them and responds. The response might show that the objection is less serious than it seems, that it can be managed, or that the benefits outweigh it. This move, known as concession and rebuttal, makes the writer appear fair and increases credibility.

Finally, the writer's stance should be clear throughout. Stance refers to how the writer positions themselves in relation to their claims. Stance can be expressed through modal verbs (should, may), evaluative adjectives (significant, limited), and reporting verbs (argue, suggest, demonstrate). A short argument with clear stance tells the reader not only what the writer thinks but how confident they are.

When drafting, it can help to write the claim first, then the reasons, then the evidence, and finally the objection and response. The order in the final text may change, but drafting component by component ensures that nothing essential is missing.`,
    },
    genreMoves: [
      { move: "State the claim", signal: "should / it is reasonable to argue that...", purpose: "Presents a debatable, specific position" },
      { move: "Give reasons", signal: "First, / This is because... / A further reason...", purpose: "Explains why the claim should be accepted" },
      { move: "Support with evidence and warrant", signal: "Research suggests... This indicates that...", purpose: "Shows how the reader can know the reason is valid" },
      { move: "Concede and rebut", signal: "It could be argued that... However,...", purpose: "Addresses objections and builds credibility" },
      { move: "Reaffirm the position", signal: "On balance, / Therefore,...", purpose: "Brings the argument to a reasoned conclusion" },
    ],
    teach: [
      "Test your claim: could a reasonable reader disagree? If not, it is a fact, not a claim.",
      "Make claims specific in three dimensions: what exactly, for whom, and in what way.",
      "Every piece of evidence needs a warrant sentence explaining why it supports the reason ('This indicates that...').",
      "Choose the strongest objection to respond to, not the weakest. Responding to a weak objection looks evasive.",
      "Rebuttal options: the objection is less serious, it can be managed, or the benefits outweigh it. Name which strategy you are using.",
      "Calibrate stance: 'should' recommends, 'could' suggests a possibility, 'must' is rarely justified in academic writing.",
      "Draft component by component (claim → reasons → evidence → objection) even if the final order changes.",
    ],
    keyLanguage: [
      { phrase: "It is reasonable to argue that...", meaning: "Presents a claim with measured confidence", academicUse: "Opening a position in a short argument", weakAlternative: "Everybody must agree that..." },
      { phrase: "This indicates that...", meaning: "Explains what evidence shows (warrant)", academicUse: "Connecting data to a reason", weakAlternative: "This proves everything." },
      { phrase: "It could be argued that...", meaning: "Introduces an objection", academicUse: "Opening the concession move", weakAlternative: "Some people think differently." },
      { phrase: "While this concern is valid, ...", meaning: "Acknowledges an objection before rebutting", academicUse: "Transition from concession to rebuttal", weakAlternative: "But they are wrong." },
      { phrase: "the benefits outweigh...", meaning: "Advantages are greater than disadvantages", academicUse: "Rebuttal by comparison", weakAlternative: "the good is more than the bad" },
      { phrase: "On balance, ...", meaning: "After considering both sides", academicUse: "Reaffirming the position at the end", weakAlternative: "Finally, I think..." },
    ],
    seminarPrompts: [
      "Is it more persuasive to admit weaknesses in your own argument or to present only supporting points? Does culture affect your answer?",
      "What is the difference between a strong opinion and a strong argument?",
      "Can an argument be logically sound but still unconvincing? What else, apart from logic, persuades readers?",
    ],
    productionBrief: {
      task: "Write a short argument (two paragraphs) on 'Should universities ban mobile phones in lectures?' Include a clear claim, two reasons with evidence or examples, warrants, and one objection with rebuttal.",
      timeMinutes: 30,
      wordOrSpeakTarget: "220-260 words",
      successCriteria: [
        "Claim is debatable, specific and clearly stated",
        "Two reasons are each supported and connected with a warrant",
        "A genuine objection is acknowledged and rebutted with a stated strategy",
        "Stance is consistent and appropriately calibrated",
        "Logical progression with appropriate cohesive devices",
      ],
    },
    annotatedModel: {
      label: "Short argument: introductory courses online",
      text: `It is reasonable to argue that universities should make all introductory courses available online alongside face-to-face teaching. First, online materials allow students to review difficult concepts at their own pace. Introductory courses often move quickly through foundational ideas, and students who miss one concept may struggle with everything that follows. Recorded lectures and online exercises give them a second chance to understand. Studies of blended courses suggest that students who use recordings for review tend to perform better in final assessments, which indicates that access to repeatable material supports learning.

It could be argued that online availability encourages students to skip live classes, reducing interaction with lecturers and peers. While this concern is valid, it can be managed by designing live sessions around discussion and problem-solving rather than repeating recorded content. In this model, online materials prepare students for active participation instead of replacing it. On balance, the benefits of flexible review outweigh the risk of lower attendance, particularly for working students.`,
      annotations: [
        "Claim: debatable and specific (introductory courses, alongside face-to-face).",
        "Reason 1 is explained through the problem it solves (fast pace, cumulative content).",
        "Evidence is reported cautiously ('suggest', 'tend to'); 'which indicates that' provides the warrant.",
        "Paragraph 2 raises a genuine objection and rebuts it using the 'can be managed' strategy.",
        "'On balance' reaffirms the claim and specifies a group for whom it is strongest.",
      ],
    },
    pitfalls: [
      "Stating facts instead of debatable claims",
      "Giving evidence without explaining how it supports the claim",
      "Ignoring obvious objections or responding to a trivial one",
      "Using 'must' and 'always' where evidence only supports 'should' or 'often'",
    ],
    checks: [
      { question: "What is the difference between a fact and a claim according to the reading?", answer: "A fact would not be disputed by a reasonable reader; a claim is a debatable position that reasonable people could disagree with." },
      { question: "What is a warrant?", answer: "The explanation that connects evidence to the claim, showing why the evidence supports it." },
      { question: "Make this claim more specific: 'Technology is good for education.'", answer: "Example: 'Automated feedback tools can help first-year students improve the accuracy of their academic writing.'" },
      { question: "Write a rebuttal to the objection 'Online courses reduce student motivation.'", answer: "Example: 'While this concern is valid, motivation can be supported through weekly deadlines, discussion forums and short live sessions, which give students structure and contact with peers.'" },
      { question: "How could the claim-reason-evidence-rebuttal structure help you in a debate or a meeting where you propose a new idea?", answer: "It helps you state your proposal clearly, justify it with reasons and evidence, and show you have considered colleagues' concerns, which makes you more persuasive and credible." },
    ],
    studyMinutes: 27,
  }),

  "Linking words 2: concession and emphasis": writingPack({
    lectureTitle: "Concession and Emphasis: Signalling Balance and Strength",
    learningOutcomes: [
      "Use concessive structures (although, despite, while, admittedly) accurately",
      "Use emphasis markers (indeed, in fact, particularly, notably) to highlight key points",
      "Combine concession and emphasis to build balanced but confident arguments",
    ],
    whyItMatters:
      "At B2, examiners look for writers who can acknowledge other views while still making a strong point. Concession shows fairness; emphasis shows what matters most. Used well, they make an argument sound mature and controlled. Used badly, they create grammatical errors and confusing logic.",
    preTask:
      "Combine these ideas in one sentence that admits the first point but emphasises the second: 'Online exams are convenient.' 'They are difficult to supervise fairly.'",
    input: {
      kind: "reading",
      title: "Giving Ground and Standing Firm: Concession and Emphasis in Academic Prose",
      text: `Academic writing is often described as a conversation. Writers respond to other researchers, acknowledge alternative views, and indicate which points they consider most important. Two families of linking devices make this possible: concession markers, which allow writers to admit a point before making their own, and emphasis markers, which highlight what the writer considers significant.

Concession involves accepting that something is true or reasonable while arguing that it does not change the main conclusion. Common concession markers include "although," "even though," "while," "despite," "in spite of," "admittedly," and "granted." Each has its own grammar. "Although," "even though," and "while" introduce a full clause with a subject and verb: "Although online exams are convenient, they are difficult to supervise." "Despite" and "in spite of" are followed by a noun phrase or an -ing form, not a clause: "Despite their convenience, online exams are difficult to supervise" or "Despite being convenient, online exams..." A frequent learner error is "Despite online exams are convenient," which mixes the two patterns. "Admittedly" and "granted" are sentence adverbs that usually begin a sentence and are often followed later by "however" or "but": "Admittedly, online exams save time. However, ensuring fairness remains a serious challenge."

Concession has a rhetorical function as well as a grammatical one. By admitting a reasonable counterpoint, writers show that they have considered other perspectives. This builds trust with the reader. At the same time, the structure places the writer's main point in the more prominent position, usually the main clause or the following sentence. In "Although online exams are convenient, they are difficult to supervise," the reader understands that difficulty of supervision is the writer's real concern.

Emphasis markers serve a different purpose: they signal that a point is particularly important or that it strengthens what has just been said. "Indeed" and "in fact" often introduce a point that confirms and intensifies the previous one: "Supervision is difficult. Indeed, several institutions have reported a rise in misconduct cases after moving exams online." "In particular," "particularly," "especially," and "notably" focus attention on a specific case within a general statement: "This problem is particularly serious in large first-year courses." "Above all" and "most importantly" rank one point above others.

Emphasis should be used sparingly. If every sentence contains "indeed" or "especially," the markers lose their effect, and the writing begins to sound exaggerated. In academic writing, emphasis is usually achieved through precise vocabulary and careful structure rather than strong adverbs such as "extremely" or "totally."

The most effective writers often combine concession and emphasis. A typical pattern begins by conceding a point, then turning to the main argument, and finally emphasising its importance: "While digital textbooks reduce costs, they may also reduce comprehension. Indeed, several studies suggest that readers remember less from screens, particularly when texts are long and complex." This sequence gives ground, stands firm, and highlights the key evidence, all within three sentences.`,
    },
    genreMoves: [
      { move: "Concede a point", signal: "Although / While / Admittedly / Despite...", purpose: "Acknowledges a reasonable opposing view" },
      { move: "Assert the main point", signal: "Main clause or 'However,...'", purpose: "Places the writer's position in prominent position" },
      { move: "Intensify with evidence", signal: "Indeed, / In fact,...", purpose: "Strengthens the main point with confirming support" },
      { move: "Focus on a specific case", signal: "particularly / especially / notably", purpose: "Highlights where the point matters most" },
    ],
    teach: [
      "Clause vs phrase: 'although/even though/while + subject + verb'; 'despite/in spite of + noun or -ing'. Never 'despite + clause'.",
      "'Despite the fact that' + clause is correct but wordy; prefer 'although' in concise writing.",
      "Place your main point in the main clause. 'Although X, Y' means the writer emphasises Y.",
      "'Admittedly' and 'Granted' concede in one sentence; follow with 'However' or 'Nevertheless' in the next.",
      "'Indeed' and 'In fact' add a stronger confirming point; they do not introduce contrast. 'In fact' can also correct a misconception.",
      "Use 'particularly' and 'especially' to narrow a claim to a key case; this is more academic than 'very'.",
      "Limit strong emphasis to one or two markers per paragraph so that they retain force.",
    ],
    keyLanguage: [
      { phrase: "Although X, Y", meaning: "Concedes X, emphasises Y", academicUse: "Balanced claims in one sentence", weakAlternative: "Although X, but Y" },
      { phrase: "Despite + noun/-ing", meaning: "Concession with a phrase", academicUse: "Concise concession: 'Despite rising costs, ...'", weakAlternative: "Despite costs are rising, ..." },
      { phrase: "Admittedly, ... However, ...", meaning: "Two-sentence concession and rebuttal", academicUse: "Fair acknowledgement before a counter-point", weakAlternative: "OK, maybe... but..." },
      { phrase: "Indeed, ...", meaning: "Confirms and strengthens the previous point", academicUse: "Adding stronger evidence for a claim", weakAlternative: "Really, ..." },
      { phrase: "In fact, ...", meaning: "Adds a surprising or corrective detail", academicUse: "Introducing evidence that strengthens or corrects", weakAlternative: "Actually, ... (informal)" },
      { phrase: "particularly / notably", meaning: "Focuses on a specific case", academicUse: "Highlighting the most important instance", weakAlternative: "very very" },
      { phrase: "Nevertheless, ...", meaning: "Despite what was just said", academicUse: "Returning to the main point after concession", weakAlternative: "But anyway, ..." },
    ],
    seminarPrompts: [
      "Does conceding a point ever weaken your argument? When might it be better not to concede?",
      "Why might emphasis adverbs like 'extremely' and 'totally' be considered less academic than 'particularly' or 'notably'?",
      "In your first language, how do writers show that they acknowledge another view? Is it similar to English?",
    ],
    productionBrief: {
      task: "Write a paragraph responding to 'Universities should replace printed libraries with digital-only collections.' Concede at least one point, assert your position, and emphasise your strongest evidence using at least three different concession/emphasis devices.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Concession markers are grammatically accurate (clause vs phrase)",
        "The writer's main point is placed in the prominent position",
        "Emphasis markers highlight genuinely important points without overuse",
        "The paragraph is balanced but has a clear position",
        "Range of at least three different devices used appropriately",
      ],
    },
    annotatedModel: {
      label: "Paragraph: digital-only libraries",
      text: `Although digital collections offer clear advantages in cost and accessibility, replacing printed libraries entirely would be a mistake. Admittedly, digital resources can be accessed at any time and from any location, which is particularly valuable for distance learners. However, not all academic material is available digitally, and licensing agreements mean that universities may lose access to e-books when contracts end. In fact, several libraries have reported losing entire journal archives after subscription changes. Despite improvements in screen technology, many readers also find long, complex texts easier to process on paper. Indeed, research on reading comprehension suggests that understanding of lengthy arguments tends to be stronger with printed texts, especially when readers need to compare sections. Nevertheless, a balanced collection, with digital resources for convenience and print for deep reading, would serve students more effectively than either format alone.`,
      annotations: [
        "'Although' + clause concedes the benefits; the main clause states the position.",
        "'Admittedly' concedes again, with 'particularly' focusing on the group that benefits most; 'However' returns to the argument.",
        "'In fact' introduces a concrete case that strengthens the licensing point.",
        "'Despite' + noun phrase is used correctly; 'Indeed' intensifies with research evidence; 'especially' narrows the claim.",
        "'Nevertheless' signals the final balanced recommendation after the concessions.",
      ],
    },
    pitfalls: [
      "'Despite' followed by a full clause ('Despite it is expensive')",
      "'Although... but...' in the same sentence",
      "Using 'indeed' or 'in fact' to introduce a contrasting idea",
      "Overusing emphasis so that every point seems equally important",
    ],
    checks: [
      { question: "What grammatical structure follows 'despite'?", answer: "A noun phrase or an -ing form, not a full clause." },
      { question: "In 'Although X, Y', which idea does the writer emphasise?", answer: "Y, the idea in the main clause." },
      { question: "Correct: 'Despite the course is difficult, most students pass.'", answer: "'Despite the difficulty of the course, most students pass.' or 'Although the course is difficult, most students pass.'" },
      { question: "Add an emphasis marker to strengthen the second sentence: 'Group work develops communication skills. Employers rank teamwork as one of the most important graduate attributes.'", answer: "'Group work develops communication skills. Indeed, employers rank teamwork as one of the most important graduate attributes.'" },
      { question: "How can concession help you in a difficult conversation, such as responding to feedback from a manager?", answer: "Acknowledging the valid part of the feedback first ('I agree the report was late') before explaining your view ('however, the data arrived late') shows openness and makes your point more likely to be heard." },
    ],
    studyMinutes: 25,
  }),

  "Paraphrasing without changing meaning": writingPack({
    lectureTitle: "Paraphrasing: Same Meaning, New Language",
    learningOutcomes: [
      "Apply a sequence of paraphrasing techniques: synonyms, word forms, structure and order",
      "Check that a paraphrase preserves the original meaning, stance and certainty",
      "Distinguish an acceptable paraphrase from patchwriting",
    ],
    whyItMatters:
      "Paraphrasing is one of the most important academic skills: it shows understanding, allows you to integrate sources smoothly, and protects you from plagiarism. But many paraphrases either copy too much of the original or change its meaning. Both are serious problems in university writing.",
    preTask:
      "Paraphrase this sentence in under one minute: 'Students who sleep fewer than six hours a night tend to perform worse in exams.' Then compare with a partner: did either of you change the meaning?",
    input: {
      kind: "model_analysis",
      title: "Anatomy of a Paraphrase: From Original to Acceptable Version",
      text: `A paraphrase expresses another writer's idea in your own words and sentence structure while keeping the original meaning. It is usually about the same length as the original, which distinguishes it from a summary. This analysis examines one original sentence and four attempts to paraphrase it.

The original sentence comes from an imagined article on language learning: "Learners who regularly engage in extensive reading appear to acquire vocabulary more rapidly than those who rely solely on explicit instruction, although the effect is less pronounced for academic vocabulary."

Attempt one reads: "Learners who often engage in extensive reading seem to acquire vocabulary more quickly than those who rely only on explicit instruction, although the effect is less pronounced for academic vocabulary." This version changes only a few words: "regularly" to "often," "appear" to "seem," "rapidly" to "quickly," and "solely" to "only." The structure is identical, and long phrases are copied. This is known as patchwriting. Even with a citation, it is not an acceptable paraphrase, because it relies too heavily on the original wording.

Attempt two reads: "Reading a lot is the best way to learn vocabulary, and it works for all types of words." This version uses new language, but it changes the meaning in three ways. "The best way" is stronger than the original comparison. "Appear to" has been lost, so the writer's caution has disappeared. Most seriously, the limitation about academic vocabulary has been reversed. This attempt is a misrepresentation of the source.

Attempt three reads: "Vocabulary is acquired more rapidly by learners who engage in extensive reading." This version changes the structure to the passive voice but omits the comparison with explicit instruction and the limitation. It is too incomplete to represent the original idea accurately.

Attempt four reads: "According to the study, frequent reading for pleasure seems to help learners build their vocabulary faster than relying on direct teaching alone; however, this advantage is smaller when it comes to the specialised words used in academic contexts." This version is successful. It uses different vocabulary ("reading for pleasure," "direct teaching," "specialised words used in academic contexts"), a different structure (two clauses joined by a semicolon), and a reporting phrase that attributes the idea. Crucially, it keeps the comparison, the cautious "seems to," and the limitation.

From these attempts, a practical process emerges. First, read the original until you understand it fully, then look away. Second, note the key ideas, including any comparisons, conditions, and hedges. Third, write your version without looking at the original, using different structures such as changing active to passive, nouns to verbs, or the order of clauses. Fourth, compare your version with the original. Check that you have not copied any distinctive phrases of three or more words, and check that the meaning, strength of claim, and limitations are identical. Technical terms that have no real synonym, such as "extensive reading," can usually be kept. Finally, add a citation, because a paraphrase still uses someone else's idea.`,
    },
    genreMoves: [
      { move: "Understand and set aside", signal: "Read, note key ideas, cover the original", purpose: "Prevents copying the original structure" },
      { move: "Identify meaning components", signal: "Main claim, comparison, condition, hedge, limitation", purpose: "Ensures nothing essential is lost" },
      { move: "Reconstruct", signal: "Change structure, word class, and order; use synonyms", purpose: "Produces genuinely new language" },
      { move: "Verify fidelity", signal: "Compare meaning, certainty and scope with the original", purpose: "Prevents distortion" },
      { move: "Attribute", signal: "According to X (year), / X (year) suggests...", purpose: "Credits the source of the idea" },
    ],
    teach: [
      "Paraphrase from memory, not from the page. Cover the original after reading; this is the single most effective technique against patchwriting.",
      "List the meaning components before rewriting: the main claim, any comparison, conditions, hedges, and limitations. Tick each one off in your version.",
      "Change structure, not just words: active ↔ passive, noun ↔ verb ('acquisition' ↔ 'acquire'), clause order, one sentence ↔ two.",
      "Keep hedges at the same strength. 'Appear to' should become 'seem to' or 'apparently', not disappear or become 'proves'.",
      "Technical terms and proper nouns (extensive reading, photosynthesis, the European Union) can stay. Do not invent awkward synonyms.",
      "Check for copied strings of three or more distinctive words. Common phrases ('in the past') are acceptable.",
      "A paraphrase still needs a citation. New words do not make an idea your own.",
    ],
    keyLanguage: [
      { phrase: "According to X (year), ...", meaning: "Attributes the idea to a source", academicUse: "Opening a paraphrase with neutral reporting", weakAlternative: "X says in his book that..." },
      { phrase: "X (year) suggests that...", meaning: "Reports a tentative claim", academicUse: "Paraphrasing hedged findings while keeping caution", weakAlternative: "X proves that..." },
      { phrase: "X found that...", meaning: "Reports a research result", academicUse: "Paraphrasing empirical findings", weakAlternative: "X discovered the truth that..." },
      { phrase: "acquire → acquisition; rapid → rapidly", meaning: "Word-form changes", academicUse: "Restructuring sentences while keeping meaning", weakAlternative: "Only swapping synonyms" },
      { phrase: "this advantage is smaller when...", meaning: "Preserves a limitation", academicUse: "Keeping conditions from the original", weakAlternative: "(omitting the limitation)" },
      { phrase: "seems to / appears to / is likely to", meaning: "Equivalent hedges", academicUse: "Matching the original's level of certainty", weakAlternative: "definitely" },
    ],
    seminarPrompts: [
      "Why do you think patchwriting is so common among students, even those who do not intend to plagiarise?",
      "Is it ever acceptable to keep some of the original wording in a paraphrase? Where should the line be drawn?",
      "How can automated paraphrasing tools create problems for both meaning and academic integrity?",
    ],
    productionBrief: {
      task: "Paraphrase three sentences from a short source text on student wellbeing. For each, list the meaning components first, then write your paraphrase with a citation. Finally, explain one structural change you made in each.",
      timeMinutes: 25,
      wordOrSpeakTarget: "3 paraphrases (approx. 30-50 words each) + brief notes",
      successCriteria: [
        "Meaning, comparisons, conditions and hedges are fully preserved",
        "No copied strings of three or more distinctive words",
        "At least one structural change per paraphrase (not only synonyms)",
        "Each paraphrase includes an appropriate citation",
        "Language is grammatically accurate and natural",
      ],
    },
    annotatedModel: {
      label: "Paraphrase with process notes",
      text: `ORIGINAL (Lee, 2021): "Students who participate in campus clubs report higher levels of belonging, but this association is weaker among students who commute long distances."

MEANING COMPONENTS: (1) club participation ↔ belonging; (2) self-reported; (3) weaker for long-distance commuters; (4) association, not cause.

PARAPHRASE: Lee (2021) found that involvement in university societies is linked to a stronger sense of belonging, according to students' own accounts; however, this connection appears less marked for those who travel far to campus.

STRUCTURAL CHANGES: subject changed from 'students' to 'involvement'; 'participate' → 'involvement' (verb → noun); contrast moved to a separate clause with 'however'.

FIDELITY CHECK: comparison kept (higher vs weaker); certainty kept ('report' → 'own accounts', 'association' → 'linked'); no string of three or more words copied from the original; citation included.`,
      annotations: [
        "Listing meaning components first ensures the limitation and the self-report detail are not lost.",
        "'Is linked to' preserves 'association' and avoids claiming that clubs cause belonging.",
        "'According to students' own accounts' keeps the self-report nature of the data.",
        "'Appears less marked' preserves the comparative limitation with appropriate caution.",
        "The process notes show structural change (subject, word class, clause order), not just synonym swapping.",
      ],
    },
    pitfalls: [
      "Patchwriting: keeping the original structure and swapping a few synonyms",
      "Removing hedges and making the claim stronger than the source",
      "Omitting limitations or conditions",
      "Forgetting to cite because the words are now 'mine'",
    ],
    checks: [
      { question: "What is patchwriting?", answer: "Copying the original structure and much of its wording while changing only a few words; it is not acceptable even with a citation." },
      { question: "What three changes in meaning made Attempt two unacceptable?", answer: "It overstated the claim ('the best way'), removed the hedge ('appear to'), and reversed the limitation about academic vocabulary." },
      { question: "Paraphrase: 'Online courses may increase access to education, but completion rates remain low.'", answer: "Example: 'Although studying online could allow more people to enter education, relatively few learners finish these courses.'" },
      { question: "What is wrong with this paraphrase of 'Exercise is likely to improve mood'? → 'Exercise improves mood.'", answer: "The hedge 'is likely to' has been removed, making the claim stronger and more certain than the original." },
      { question: "How is paraphrasing useful in spoken communication, such as checking understanding in a seminar?", answer: "Restating someone's point in your own words ('So you're suggesting that...') shows you understood, gives them a chance to correct you, and helps the discussion build accurately." },
    ],
    studyMinutes: 27,
  }),

  "Avoiding plagiarism: citation habits (basic)": writingPack({
    lectureTitle: "Citation Habits: Crediting Sources from Notes to Final Draft",
    learningOutcomes: [
      "Recognise the main forms of plagiarism, including unintentional plagiarism",
      "Apply basic in-text citation and reference list conventions consistently",
      "Develop note-taking habits that keep your words and source words separate",
    ],
    whyItMatters:
      "Plagiarism can result in failed assignments or more serious penalties, and many cases among new students are accidental. Most accidental plagiarism begins at the note-taking stage, not at the writing stage. Good citation habits protect you and also make your writing more credible.",
    preTask:
      "Decide whether each is plagiarism: (a) copying a sentence with quotation marks and a citation; (b) paraphrasing an idea without a citation; (c) reusing your own essay from another course without permission; (d) stating that water boils at 100°C at sea level without a citation.",
    input: {
      kind: "reading",
      title: "Where Plagiarism Really Begins",
      text: `Most universities define plagiarism as presenting someone else's words, ideas, or work as your own without proper acknowledgement. This definition includes obvious cases, such as buying an essay or copying a classmate's work, but it also covers less obvious ones: paraphrasing a source without citing it, copying a sentence and forgetting the quotation marks, or reusing parts of an assignment you submitted for another course. Because the definition is broad, students can plagiarise without intending to deceive anyone. Integrity offices at many universities report that a large share of first-year cases involve poor academic practice rather than deliberate cheating.

Understanding why accidental plagiarism happens is the first step towards avoiding it. In most cases, the problem begins long before the essay is written. When students take notes, they often copy useful sentences from sources directly into their notebooks or documents. Days or weeks later, when they write the essay, they no longer remember which sentences are copied and which are their own summaries. The copied wording then appears in the final text without quotation marks or citation. The student did not intend to plagiarise, but the result is the same.

The solution is a set of note-taking habits. First, whenever you copy exact words, put them in quotation marks immediately and record the page number. Second, when you summarise or paraphrase, write the notes in your own words from the start, ideally without looking at the source. Third, record full source details, including author, year, title, and publisher or web address, at the moment you take the note. Some students use a simple colour code: one colour for direct quotations, another for paraphrases, and a third for their own ideas and reactions. This system makes it easy to see the origin of every sentence later.

When writing, sources are acknowledged in two places. Inside the text, an in-text citation shows where an idea comes from. In author-date systems such as APA or Harvard, this usually includes the author's surname and the year, for example (Nguyen, 2022), and a page number for direct quotations. At the end of the document, a reference list gives full details of every source cited, allowing readers to find them. The in-text citation and the reference list must match: every source cited in the text should appear in the list, and every source in the list should be cited in the text.

Not everything requires a citation. Common knowledge, such as widely known historical dates or basic facts that appear in many general sources, usually does not. Your own original ideas, analysis, and conclusions also do not need citing. However, students are often unsure where common knowledge ends. A useful rule is: if in doubt, cite. Over-citing is a minor stylistic issue; under-citing is an integrity issue.

Finally, remember that citation is not only about avoiding penalties. Citing sources shows that your argument is informed by research, lets readers check your evidence, and positions your ideas within a wider academic conversation.`,
    },
    genreMoves: [
      { move: "Capture source details", signal: "Author, year, title, publisher/URL, page", purpose: "Makes accurate citation possible later" },
      { move: "Mark source language", signal: "Quotation marks + page number in notes", purpose: "Prevents accidental copying" },
      { move: "Integrate with in-text citation", signal: "(Author, year) or Author (year) found...", purpose: "Credits the source at the point of use" },
      { move: "Compile reference list", signal: "Alphabetical list in one consistent style", purpose: "Allows readers to locate every source" },
    ],
    teach: [
      "Plagiarism is defined by the result, not the intention. Accidental copying is still treated as plagiarism.",
      "Quotation marks go in your notes at the moment you copy, not later when you write.",
      "Record full bibliographic details with every note. Searching for a source after the essay is finished wastes time and leads to errors.",
      "Use a colour or symbol system: Q for quotation, P for paraphrase, ME for your own ideas.",
      "Two citation patterns: information-prominent '(Nguyen, 2022)' at the end of a sentence; author-prominent 'Nguyen (2022) argues that...' at the start.",
      "Every in-text citation must match a reference list entry, and vice versa. Check this as a final step.",
      "Common knowledge needs no citation, but specific statistics, interpretations and arguments always do. If in doubt, cite.",
    ],
    keyLanguage: [
      { phrase: "(Author, year)", meaning: "Information-prominent citation", academicUse: "Placing emphasis on the information rather than the author", weakAlternative: "(from the internet)" },
      { phrase: "Author (year) argues that...", meaning: "Author-prominent citation", academicUse: "Placing emphasis on who made the claim", weakAlternative: "A writer says that..." },
      { phrase: "As noted by Author (year), ...", meaning: "Introduces a supporting source", academicUse: "Linking your point to existing research", weakAlternative: "Like the book says..." },
      { phrase: "\"...\" (Author, year, p. X)", meaning: "Direct quotation with page", academicUse: "Quoting exact words with precise location", weakAlternative: "quote without page or marks" },
      { phrase: "This view is supported by...", meaning: "Adds a further source", academicUse: "Showing multiple sources agree", weakAlternative: "Other people also think so." },
      { phrase: "It is widely accepted that...", meaning: "Signals common knowledge or consensus", academicUse: "Introducing well-established facts carefully", weakAlternative: "Everyone knows..." },
    ],
    seminarPrompts: [
      "Different educational cultures have different attitudes to using others' words. How might this affect international students' understanding of plagiarism?",
      "Should unintentional plagiarism be treated differently from deliberate cheating? Why?",
      "How do AI writing tools complicate traditional definitions of plagiarism and authorship?",
    ],
    productionBrief: {
      task: "You receive notes from two sources and a short student paragraph that contains three citation problems. Identify and correct the problems, then write the matching reference list entries in one consistent author-date style.",
      timeMinutes: 25,
      wordOrSpeakTarget: "Corrected paragraph (120-150 words) + 2 reference entries",
      successCriteria: [
        "All three citation problems are correctly identified",
        "In-text citations are accurate and consistently formatted",
        "Direct quotations have quotation marks and page numbers",
        "Reference entries match in-text citations and follow one style",
        "Paraphrased content is clearly distinguished from the writer's own ideas",
      ],
    },
    annotatedModel: {
      label: "Paragraph with correct citation practice",
      text: `Many first-year students find the transition to university writing challenging. According to Nguyen (2022), a key difficulty is that school assessments often reward reproducing information, whereas university tasks expect students to evaluate and combine sources. This shift can lead to unintentional plagiarism, as students may not yet understand that ideas, not only words, must be acknowledged. Indeed, one integrity office report describes most first-year cases as "poor practice rather than deliberate deception" (Harlow University, 2021, p. 4). In my view, this evidence suggests that universities should focus on teaching citation skills early, rather than relying mainly on detection software.

References
Harlow University. (2021). Academic integrity annual report. Harlow University Press.
Nguyen, T. (2022). Writing across borders: International students in transition. Northfield Academic.`,
      annotations: [
        "The opening sentence is the writer's own general observation, so it needs no citation.",
        "'According to Nguyen (2022)' gives an author-prominent citation for a paraphrased idea.",
        "The direct quotation is in quotation marks with author, year and page number.",
        "'In my view' clearly marks the writer's own conclusion, separating it from source material.",
        "The reference list is alphabetical and every entry matches an in-text citation. (Sources are fictional for practice.)",
      ],
    },
    pitfalls: [
      "Copying text into notes without quotation marks",
      "Citing a quotation but omitting the page number",
      "Assuming paraphrased ideas do not need citation",
      "In-text citations that do not appear in the reference list",
    ],
    checks: [
      { question: "According to the reading, where does most accidental plagiarism begin?", answer: "At the note-taking stage, when copied sentences are not marked and later appear in the essay as the student's own words." },
      { question: "What are the two places where sources are acknowledged?", answer: "In-text citations within the writing and a reference list at the end." },
      { question: "Is a citation needed: 'Over 40% of students in one national survey reported feeling lonely'?", answer: "Yes. It is a specific statistic from a particular source, not common knowledge." },
      { question: "Rewrite as an author-prominent citation: 'Group work improves communication (Smith, 2020).'", answer: "'Smith (2020) suggests that group work improves communication.'" },
      { question: "How do citation habits relate to professional honesty outside university, for example in a workplace report?", answer: "Crediting colleagues' ideas and data sources builds trust, allows others to verify information, and avoids taking credit for others' work, all of which matter for professional reputation." },
    ],
    studyMinutes: 26,
  }),
};
