import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG301_PACKS_A: Record<string, DeepWritingPack> = {
  "What counts as good academic writing": writingPack({
    lectureTitle: "What Counts as Good Academic Writing? Criteria, Conventions and Reader Expectations",
    learningOutcomes: [
      "Articulate the core qualities markers associate with good academic writing",
      "Distinguish surface formality from genuine academic quality",
      "Evaluate sample texts against explicit criteria and justify judgements",
    ],
    whyItMatters:
      "Students often believe academic writing means long words and complex sentences. Markers, however, reward clarity, argument, evidence and critical engagement. Understanding the real criteria allows you to direct effort where it counts and avoid imitating features that make writing harder to read without making it better.",
    preTask:
      "Write down three adjectives you think describe 'good academic writing'. Then compare with a partner: are your adjectives about language, thinking, or both?",
    input: {
      kind: "reading",
      title: "Beyond Big Words: Rethinking Academic Quality",
      text: `Ask a group of first-year students to describe academic writing, and many will mention formality: long sentences, technical vocabulary, the passive voice, and the absence of "I." Ask experienced markers the same question, and their answers tend to be different. They speak of clarity, a well-supported argument, critical engagement with sources, and a structure that guides the reader. Formality is part of the picture, but it is not the centre of it. This mismatch between student assumptions and marker expectations explains many disappointing grades.

At the heart of good academic writing is a clear position. Whether the task is an essay, a report, or a literature review, readers expect the writer to answer a question and to make that answer explicit. A text that surveys a topic without committing to a view may be informative, but it rarely meets the expectations of an argumentative task. Markers frequently comment that an essay "describes rather than argues" or "lacks a clear thesis," and these comments are usually more serious than remarks about language.

A second quality is evidence-based reasoning. Academic readers are sceptical by profession; they want to know not only what the writer thinks but why they should believe it. Claims must therefore be supported with relevant evidence from credible sources, and the connection between evidence and claim must be explained. Simply listing quotations or statistics does not constitute reasoning. The writer's own analysis, the interpretation of what the evidence means and how it bears on the question, is what distinguishes strong work.

Third, good academic writing engages critically with sources. This does not mean finding fault with everything. It means evaluating sources, recognising limitations, comparing perspectives, and positioning one's own argument in relation to existing work. A student who writes "Smith argues X, but this conclusion rests on a small sample from a single institution" is engaging critically. A student who writes "Smith says X" and moves on is merely reporting.

Fourth, organisation and coherence matter at every level. Readers should be able to follow the argument from the introduction to the conclusion, with each paragraph contributing clearly to the whole. Signposting, topic sentences, and logical progression reduce the effort required to read, which frees the reader to focus on the ideas.

Finally, there is language. Academic language is precise rather than ornate. A sentence such as "The utilisation of digital modalities facilitates enhanced pedagogical outcomes" may appear sophisticated, but "Using digital tools can improve learning" says the same thing more clearly. Good academic style favours accurate vocabulary, appropriate hedging, and sentences whose structure matches their meaning. Complexity is justified when the ideas are complex, not as decoration.

These qualities are reflected in most university marking criteria, which typically assess argument, use of evidence, critical analysis, structure, and language, often with language weighted no more heavily than the others. Understanding this balance helps students allocate their effort: a clear argument expressed in plain, accurate English will usually outperform an elaborately worded text with no clear point.`,
    },
    genreMoves: [
      { move: "Take a position", signal: "This essay argues that... / It will be argued that...", purpose: "Makes the writer's answer explicit" },
      { move: "Support with evidence", signal: "Research by X (year) indicates...", purpose: "Grounds claims in credible sources" },
      { move: "Interpret and evaluate", signal: "This suggests... / However, this rests on...", purpose: "Shows the writer's own analysis and critical engagement" },
      { move: "Guide the reader", signal: "Topic sentences, signposts, logical sequencing", purpose: "Makes the argument easy to follow" },
    ],
    teach: [
      "Markers typically weight argument, evidence, critical analysis, structure and language roughly equally. Language alone rarely lifts a weak argument.",
      "'Describes rather than argues' is among the most common marker comments. Check that every paragraph advances a position, not just presents information.",
      "Critical engagement means evaluating sources (sample, method, context, date), not simply disagreeing with them.",
      "Precision beats ornament: replace nominalised jargon chains ('utilisation of digital modalities') with clear verbs and concrete nouns where possible.",
      "Complex sentences are justified when they express complex relationships (cause, concession, condition); otherwise, prefer clarity.",
      "Academic does not always mean impersonal. Many disciplines accept limited use of 'I' for stating positions; check the conventions of your field.",
      "Read marking criteria before you write and use them as a planning tool, not only as a grading tool.",
    ],
    keyLanguage: [
      { phrase: "This essay argues that...", meaning: "States the writer's position explicitly", academicUse: "Thesis statement in the introduction", weakAlternative: "This essay will talk about..." },
      { phrase: "The evidence suggests that...", meaning: "Interprets evidence with caution", academicUse: "Linking data to a claim", weakAlternative: "The evidence proves 100%..." },
      { phrase: "However, this conclusion rests on...", meaning: "Identifies a limitation in a source", academicUse: "Critical evaluation of research", weakAlternative: "But this writer is wrong." },
      { phrase: "In relation to the question of..., ...", meaning: "Connects material to the question", academicUse: "Keeping analysis relevant", weakAlternative: "Another interesting fact is..." },
      { phrase: "Using X can improve Y", meaning: "Clear, direct claim", academicUse: "Precise expression without jargon", weakAlternative: "The utilisation of X facilitates enhanced Y" },
      { phrase: "It is therefore reasonable to conclude that...", meaning: "Draws a justified conclusion", academicUse: "Moving from evidence to judgement", weakAlternative: "So obviously..." },
    ],
    seminarPrompts: [
      "Why do you think many students associate academic writing with difficult vocabulary? Where does this belief come from?",
      "Can writing be 'too clear' for an academic audience? Are there disciplines where complexity is expected?",
      "How do criteria for good writing differ across educational cultures you know? What adjustments have you had to make?",
    ],
    productionBrief: {
      task: "You will read two 200-word responses to the same essay question. Write an evaluative comparison explaining which is stronger, using the five criteria from the reading (position, evidence, critical engagement, organisation, language). Support each judgement with a short quotation from the samples.",
      timeMinutes: 30,
      wordOrSpeakTarget: "250-300 words",
      successCriteria: [
        "Clear overall judgement stated early",
        "Each of the five criteria addressed with specific textual evidence",
        "Distinguishes surface formality from substantive quality",
        "Organised logically with clear topic sentences",
        "Precise, appropriately hedged academic language",
      ],
    },
    annotatedModel: {
      label: "Evaluative paragraph comparing two student responses",
      text: `Although Response A appears more sophisticated at first glance, Response B is the stronger piece of academic writing. Response A contains dense, formal phrasing such as "the multifaceted ramifications of digitalisation," yet it never states a position on whether online assessment is fair; instead, it lists advantages and disadvantages without reaching a judgement. Response B, by contrast, opens with a clear thesis: "Online assessment can be fair only if institutions address unequal access to technology." Its use of evidence is also more effective. Rather than inserting a statistic and moving on, the writer explains that the survey cited was limited to urban students and may therefore understate the problem. This is precisely the kind of critical engagement that markers reward. Response B's language is plainer, but it is consistently accurate and appropriately hedged. Overall, the comparison illustrates that academic quality depends more on argument and analysis than on vocabulary that sounds impressive.`,
      annotations: [
        "Opening concedes A's surface appeal, then states the evaluative judgement clearly.",
        "The writer uses short quotations as evidence for each criterion.",
        "Position and evidence criteria are addressed explicitly, with A and B contrasted point by point.",
        "Critical engagement is identified and named ('precisely the kind of critical engagement').",
        "The final sentence generalises from the comparison, linking back to the lesson's central idea.",
      ],
    },
    pitfalls: [
      "Equating long words and passive sentences with high quality",
      "Surveying a topic without stating a position",
      "Reporting sources without evaluating them",
      "Ignoring the marking criteria until after submission",
    ],
    checks: [
      { question: "According to the reading, what qualities do experienced markers emphasise when describing good academic writing?", answer: "Clarity, a well-supported argument, critical engagement with sources, and a structure that guides the reader." },
      { question: "What does 'critical engagement' mean in the reading?", answer: "Evaluating sources, recognising limitations, comparing perspectives and positioning one's own argument, not simply finding fault." },
      { question: "Rewrite more clearly: 'The implementation of collaborative modalities facilitates the enhancement of learner outcomes.'", answer: "Example: 'Working in groups can help students learn more effectively.'" },
      { question: "A paragraph reads: 'Jones (2019) found that 60% of students prefer online lectures. Lee (2020) found that 45% prefer them.' How could you make it more critical?", answer: "Compare and evaluate: e.g. 'The difference may reflect sample differences: Jones surveyed postgraduate students, whereas Lee focused on first-years, which suggests preferences may change with experience.'" },
      { question: "How might the criteria of position, evidence and clarity apply to professional writing such as a policy brief?", answer: "A policy brief must make a clear recommendation, support it with credible evidence, acknowledge limitations, and be organised and plainly worded so busy decision-makers can act on it quickly." },
    ],
    studyMinutes: 26,
  }),

  "Thesis statements that control the essay": writingPack({
    lectureTitle: "The Controlling Thesis: Position, Reasons and Scope in One Sentence",
    learningOutcomes: [
      "Distinguish between topic announcements, factual statements and arguable theses",
      "Construct theses that state a position, signal reasons and define scope",
      "Use the thesis to test the relevance and order of body paragraphs",
    ],
    whyItMatters:
      "The thesis is the most important sentence in an argumentative essay. It tells the reader what you will argue and allows them to judge whether each paragraph contributes. A vague thesis produces a wandering essay; a precise thesis makes the essay almost organise itself.",
    preTask:
      "Rank these from weakest to strongest thesis: (a) 'This essay will discuss remote work.' (b) 'Remote work has advantages and disadvantages.' (c) 'Remote work benefits experienced employees but can slow the professional development of graduates, so firms should adopt hybrid models for new staff.'",
    input: {
      kind: "model_analysis",
      title: "From Announcement to Argument: Four Thesis Drafts Analysed",
      text: `A thesis statement is a sentence, or occasionally two, that expresses the central claim of an essay. In academic writing, it typically appears at the end of the introduction, where it acts as a bridge between the context the writer has established and the argument that follows. Its function is not merely to inform the reader of the topic but to commit the writer to a position that the rest of the essay will defend. To illustrate how theses vary in quality, this analysis examines four drafts written in response to the question: "Should universities replace traditional lectures with flipped learning?"

The first draft read: "This essay will discuss flipped learning in universities." This is an announcement, not a thesis. It identifies the topic but offers no position. A reader cannot predict what the essay will argue, and the writer has no criterion for deciding what to include.

The second draft read: "Flipped learning has both advantages and disadvantages." This sentence is true of almost every educational approach. It does not answer the question, which asks whether universities should replace lectures. Such "both sides" theses often lead to essays that list points on each side and then conclude vaguely. They avoid the intellectual risk that argumentative writing requires.

The third draft read: "Universities should replace lectures with flipped learning." This is an improvement because it takes a clear position. However, it remains broad. Should all lectures be replaced, in all disciplines, for all students? The claim is also unsupported within the sentence, so the reader does not know on what grounds it rests. A thesis need not contain every reason, but signalling the main lines of argument helps both reader and writer.

The fourth draft read: "Although flipped learning demands more preparation from students, universities should adopt it for most introductory courses, since it increases active engagement during class time and allows lecturers to address misconceptions directly." This thesis has several strengths. It takes a clear position. It defines the scope ("most introductory courses") rather than claiming universal application. It signals two reasons that will form the core body paragraphs. It also acknowledges a counterargument in the opening concessive clause, which indicates that the essay will engage with opposing views.

This final version also demonstrates how a thesis controls an essay. A writer who later considers adding a paragraph on the history of lecture theatres can test it against the thesis: does it help show that flipped learning increases engagement or addresses misconceptions? If not, the paragraph does not belong. Similarly, the order of reasons in the thesis can suggest the order of body paragraphs, creating a predictable structure that readers find easy to follow.

Finally, a thesis is often revised during writing. As writers draft, their thinking develops, and the conclusion they reach may be more nuanced than the thesis they began with. Experienced writers treat the initial thesis as a working hypothesis and revise it once the argument is complete, ensuring that the introduction accurately promises what the essay delivers.`,
    },
    genreMoves: [
      { move: "Concede (optional)", signal: "Although / While + counterpoint", purpose: "Shows awareness of opposing views from the start" },
      { move: "State the position", signal: "X should / X is largely / X is more effective than...", purpose: "Answers the question directly" },
      { move: "Define scope", signal: "for most introductory courses / in urban contexts", purpose: "Limits the claim to what can be defended" },
      { move: "Signal reasons", signal: "since / because / as + two or three reasons", purpose: "Previews the structure of the body" },
    ],
    teach: [
      "Three non-theses to avoid: the announcement ('This essay will discuss...'), the fact ('Many universities use flipped learning'), and the fence ('There are advantages and disadvantages').",
      "Test arguability: could an informed reader reasonably disagree? If not, it is not yet a thesis.",
      "Define scope with a qualifying phrase: which group, context, or condition does the claim apply to?",
      "Signal reasons with 'since', 'because' or 'as'. Their order should match the order of body paragraphs.",
      "An opening concessive clause ('Although X, ...') previews the counterargument paragraph and signals balance.",
      "Keep the thesis to one or two sentences. If it needs three, the claim may be too complex or the reasons too many.",
      "Revise the thesis after drafting. The final thesis must match the conclusion's position.",
    ],
    keyLanguage: [
      { phrase: "Although X, Y should..., since...", meaning: "Concession + position + reasons", academicUse: "Full, controlling thesis structure", weakAlternative: "X has pros and cons." },
      { phrase: "X is more effective than Y in...", meaning: "Comparative thesis", academicUse: "Positions in compare-contrast essays", weakAlternative: "X and Y are both useful." },
      { phrase: "to a large / limited extent", meaning: "Degree of agreement", academicUse: "Thesis for 'to what extent' questions", weakAlternative: "Yes, I agree." },
      { phrase: "primarily because...", meaning: "Identifies the main reason", academicUse: "Signalling the most important line of argument", weakAlternative: "because of many reasons" },
      { phrase: "particularly in the context of...", meaning: "Narrows scope", academicUse: "Limiting a thesis to a defined context", weakAlternative: "in all situations" },
      { phrase: "It will be argued that...", meaning: "Impersonal thesis framing", academicUse: "Formal alternative to 'I will argue'", weakAlternative: "I think that maybe..." },
    ],
    seminarPrompts: [
      "Is a 'both sides' thesis ever appropriate? Consider questions that ask you to 'discuss' rather than 'argue'.",
      "Should a thesis always include reasons, or can it be stronger as a simple, bold claim?",
      "How might thesis conventions differ between disciplines, for example history and engineering?",
    ],
    productionBrief: {
      task: "For each of three essay questions (on education, technology and society), write (a) a weak 'fence' thesis and (b) a strong controlling thesis with position, scope and reasons. Then, for one strong thesis, outline the body paragraphs it implies.",
      timeMinutes: 25,
      wordOrSpeakTarget: "6 thesis statements + body outline (approx. 200-250 words)",
      successCriteria: [
        "Strong theses take a clear, arguable position",
        "Scope is appropriately limited",
        "Reasons are signalled and match the outlined body paragraphs",
        "At least one thesis integrates a concession effectively",
        "Language is concise and grammatically controlled",
      ],
    },
    annotatedModel: {
      label: "Introduction ending with a controlling thesis",
      text: `Over the past decade, many universities have experimented with flipped learning, in which students study core content online before class and use face-to-face sessions for discussion and problem-solving. Advocates claim that this model makes better use of limited contact time, while critics warn that it shifts too much responsibility onto students who may lack the skills or time to prepare. The debate is particularly relevant to introductory courses, where large numbers of students encounter foundational concepts for the first time and where passive listening is most likely to leave misunderstandings undetected. Although flipped learning demands more independent preparation, universities should adopt it for most introductory courses, since it increases active engagement during class and allows lecturers to identify and correct misconceptions before they become entrenched.`,
      annotations: [
        "Sentence 1 defines flipped learning, establishing shared understanding.",
        "Sentence 2 presents both sides of the debate, preparing the reader for the concession in the thesis.",
        "Sentence 3 narrows the context to introductory courses, preparing the thesis's scope.",
        "The thesis concedes ('Although...'), states a position ('should adopt'), limits scope ('most introductory courses'), and signals two reasons.",
        "The two reasons predict two body paragraphs; the concession predicts a counterargument paragraph.",
      ],
    },
    pitfalls: [
      "Announcing the topic instead of stating a position",
      "Writing a 'both sides' thesis for an argumentative question",
      "Making the claim universal when evidence supports only a specific context",
      "Failing to revise the thesis after the argument changes during drafting",
    ],
    checks: [
      { question: "What is wrong with the thesis 'Flipped learning has both advantages and disadvantages'?", answer: "It is true of almost anything, does not answer the question, and avoids taking a position." },
      { question: "Name four strengths of the fourth draft thesis.", answer: "It takes a clear position, defines scope, signals two reasons, and acknowledges a counterargument." },
      { question: "Improve: 'Social media affects young people.'", answer: "Example: 'Although social media can strengthen peer support, heavy use is likely to harm adolescents' sleep and concentration, so schools should teach strategies for managing screen time.'" },
      { question: "A thesis signals reasons A and B. A body paragraph discusses reason C. What should the writer do?", answer: "Either remove the paragraph or revise the thesis to include C if it is genuinely central to the argument." },
      { question: "How is a thesis statement similar to the 'key message' in a business presentation or proposal?", answer: "Both state the main claim early, define what it applies to, and signal the reasons, so the audience knows what to expect and can judge whether each section supports it." },
    ],
    studyMinutes: 26,
  }),

  "Introductions: context, gap, map": writingPack({
    lectureTitle: "Introductions That Work: Context, Gap and Map",
    learningOutcomes: [
      "Analyse academic introductions using a context-gap-map framework",
      "Write introductions that move from general context to a specific thesis and essay map",
      "Avoid common introduction weaknesses such as over-generalisation and excessive background",
    ],
    whyItMatters:
      "Introductions shape a reader's first impression and determine whether they understand your purpose. Markers often form an initial judgement of an essay's quality from its introduction. A well-structured introduction shows control, establishes relevance and prepares the reader to follow your argument.",
    preTask:
      "Read two opening sentences: (a) 'Since the dawn of time, humans have tried to learn.' (b) 'Over the last decade, peer assessment has become a common feature of university writing courses.' Which is more effective, and why?",
    input: {
      kind: "reading",
      title: "Creating a Space: The Rhetorical Structure of Introductions",
      text: `Researchers who study academic writing have long noticed that introductions in many disciplines follow a recognisable pattern. In research articles, writers typically establish the importance of a field, show that something within it remains unknown or problematic, and then explain how their own work responds. This pattern, often described as "creating a research space," can be adapted for student essays as three moves: context, gap, and map.

The context move situates the topic. It tells the reader why the subject matters and provides necessary background. Effective context is specific and relevant. Openings such as "In today's modern world" or "Since ancient times" are widely discouraged because they are so general that they could introduce almost any essay. Stronger openings refer to a particular development, trend, or debate: "Over the last decade, peer assessment has become a common feature of university writing courses." This sentence immediately signals the topic, the time frame, and the setting.

Context may also include definitions of key terms, especially when they are contested, and a brief indication of the scale of an issue. However, writers should resist the temptation to provide extensive background. An introduction is not the place for a detailed history; background that does not prepare the reader for the argument should be omitted or moved to the body.

The gap move identifies a problem, tension, debate, or unanswered question. It provides the reason the essay needs to be written. In research writing, the gap is often a lack of studies on a particular population or method. In student essays, it is more often a disagreement or an unresolved issue: "While advocates argue that peer assessment develops critical reading skills, others question whether students are capable of providing reliable feedback." Gap sentences frequently use contrastive signals such as "however," "although," or "despite," and verbs such as "remains unclear" or "is contested."

The map move responds to the gap. It states the writer's position, usually as a thesis, and often outlines the structure of the essay. A map might read: "This essay argues that peer assessment can be reliable when students are trained and given clear criteria. It first examines evidence on feedback quality, then considers the role of training, and finally addresses concerns about fairness." Not every essay requires an explicit structural outline, particularly shorter ones, but the thesis itself is essential.

The proportions of an introduction matter. In a 1,500-word essay, an introduction of 150 to 200 words is typical. The context should be brief enough that the reader reaches the gap and thesis quickly. If a reader must work through three paragraphs of background before discovering the essay's purpose, the introduction has failed in its main function.

Finally, many writers find it useful to draft the introduction last, or at least to revise it after completing the body. Because thinking develops during writing, the introduction drafted at the start may no longer reflect the essay's actual argument. Revising it at the end ensures that context, gap, and map align with what the essay delivers.`,
    },
    genreMoves: [
      { move: "Context: establish the territory", signal: "Over the last decade, X has become...", purpose: "Shows the topic's relevance with specific background" },
      { move: "Context: define key terms", signal: "X refers to... / In this essay, X means...", purpose: "Establishes shared understanding" },
      { move: "Gap: identify the problem or debate", signal: "However, / remains contested / it is unclear whether...", purpose: "Creates the need for the essay" },
      { move: "Map: state the thesis", signal: "This essay argues that...", purpose: "Responds to the gap with a clear position" },
      { move: "Map: outline structure (optional)", signal: "It first examines..., then..., and finally...", purpose: "Guides the reader through the essay" },
    ],
    teach: [
      "Ban the 'dawn of time' opening. The first sentence should mention your specific topic and, ideally, a time frame or setting.",
      "Context answers 'Why does this matter now?' in one to three sentences, not a paragraph of history.",
      "The gap creates tension: use contrast signals (however, although, while) and uncertainty verbs (remains unclear, is debated).",
      "The thesis responds directly to the gap. If the gap is a debate, the thesis takes a side or offers a resolution.",
      "Structural maps are useful in longer essays (1,000+ words). In short essays, a strong thesis with signalled reasons may be enough.",
      "Proportion guideline: about 10% of the total word count for the introduction.",
      "Draft the introduction last or revise it last, so it promises exactly what the essay delivers.",
    ],
    keyLanguage: [
      { phrase: "In recent years, X has attracted considerable attention...", meaning: "Establishes current relevance", academicUse: "Context opening sentence", weakAlternative: "Nowadays X is a hot topic." },
      { phrase: "X has become an increasingly common feature of...", meaning: "Shows a trend", academicUse: "Specific contextual opening", weakAlternative: "Everybody is using X now." },
      { phrase: "However, it remains unclear whether...", meaning: "Identifies an unanswered question", academicUse: "Gap sentence", weakAlternative: "But nobody knows." },
      { phrase: "While some argue that..., others contend that...", meaning: "Presents a debate", academicUse: "Gap through disagreement", weakAlternative: "Some people think yes, some think no." },
      { phrase: "This essay argues that...", meaning: "States position", academicUse: "Thesis in the map move", weakAlternative: "In this essay I will try to write about..." },
      { phrase: "It first examines..., then considers..., and finally...", meaning: "Outlines structure", academicUse: "Essay map for longer texts", weakAlternative: "Firstly I will..., secondly I will..." },
    ],
    seminarPrompts: [
      "Why do you think 'since the dawn of time' openings are so common in student writing? What need are they meeting?",
      "Is an explicit essay map helpful or patronising to readers? Does your answer depend on length or discipline?",
      "How does the 'gap' in a student essay differ from the gap in a published research article?",
    ],
    productionBrief: {
      task: "Write an introduction for the essay question: 'To what extent should universities use AI tools to provide feedback on student writing?' Include context, gap and map, and label each move in the margin.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Context is specific and relevant (no over-general opening)",
        "Gap clearly identifies a debate, problem or uncertainty",
        "Thesis responds directly to the gap and the question (including degree)",
        "Map previews structure appropriately for essay length",
        "Proportions are balanced; background does not dominate",
      ],
    },
    annotatedModel: {
      label: "Introduction: peer assessment in writing courses",
      text: `Over the last decade, peer assessment has become a common feature of university writing courses, with students regularly reviewing and grading each other's drafts. Proponents argue that the practice develops critical reading skills and reduces the marking load on tutors, which allows feedback to be given more frequently. However, the reliability of student feedback remains contested. Some studies report close agreement between peer and tutor grades, whereas others find that students tend to be overly generous or focus on surface errors rather than argument. This essay argues that peer assessment can be both reliable and educationally valuable, provided that students receive explicit training and work with clear criteria. It first examines evidence on the quality of peer feedback, then considers how training affects reliability, and finally addresses concerns about fairness in peer grading.`,
      annotations: [
        "Context: a specific opening sentence naming the topic, setting and time frame.",
        "Context continues with the case in favour, establishing why the topic matters.",
        "Gap: 'However... remains contested' introduces the tension; the contrasting findings explain why.",
        "Map: the thesis responds to the gap with a conditional position ('provided that...').",
        "Map: the structural outline previews three body sections in the order they will appear.",
      ],
    },
    pitfalls: [
      "Opening with over-general statements unrelated to the specific topic",
      "Spending most of the introduction on background",
      "Omitting the gap, so the thesis seems to come from nowhere",
      "Writing an essay map that does not match the actual body order",
    ],
    checks: [
      { question: "What are the three moves of an introduction described in the reading?", answer: "Context, gap, and map." },
      { question: "What is the function of the gap move?", answer: "To identify a problem, debate or unanswered question that creates the need for the essay." },
      { question: "Rewrite this opening to be more specific: 'Technology is very important in the modern world.'", answer: "Example: 'Since 2020, many universities have introduced AI-based writing tools into their academic support services.'" },
      { question: "Write a gap sentence for an essay on whether homework benefits primary school children.", answer: "Example: 'However, the benefits of homework for children under eleven remain unclear, with some studies finding little effect on achievement.'" },
      { question: "How could the context-gap-map structure be used in a cover letter or project pitch?", answer: "Context: the organisation's situation or goal; gap: a need or challenge; map: how you or your project will address it and what you will cover. This makes the purpose clear and persuasive." },
    ],
    studyMinutes: 26,
  }),

  "Body paragraphs: claim, support, link": writingPack({
    lectureTitle: "The Argumentative Body Paragraph: Claim, Support, Analysis and Link",
    learningOutcomes: [
      "Construct body paragraphs that advance a single claim in support of a thesis",
      "Integrate evidence with analysis that explains its significance",
      "Write link sentences that connect each paragraph to the thesis and to the next paragraph",
    ],
    whyItMatters:
      "Body paragraphs carry the weight of your argument. At B2-C1, markers expect paragraphs that do more than present information: they should interpret evidence and show how it advances the thesis. The difference between a descriptive paragraph and an analytical one is often the difference between a pass and a good grade.",
    preTask:
      "Read a paragraph that contains only a topic sentence followed by three statistics. What is missing? Discuss with a partner.",
    input: {
      kind: "model_analysis",
      title: "Dissecting a Body Paragraph: Description vs Analysis",
      text: `In argumentative essays, each body paragraph functions as a unit of the overall argument. It advances one claim that supports the thesis, provides evidence for that claim, explains the evidence, and connects the claim back to the essay's central position. The underlying moves are claim, support, analysis, and link. This analysis compares two versions of the same paragraph from an essay arguing that universities should offer free mental health support.

The first version read: "Mental health problems are common among students. A national survey found that 42 per cent of students reported symptoms of anxiety. Another study showed that one in five students considered leaving university because of mental health difficulties. Waiting times for counselling services can be up to eight weeks." Each sentence is accurate and relevant, but the paragraph is descriptive. It presents a series of facts without explaining what they mean or how they support the thesis. The reader must infer the connection between high anxiety rates and the case for free support. Furthermore, the topic sentence is a general observation rather than a claim that advances the argument.

The second version read: "Free mental health support is justified, first, because untreated mental health difficulties pose a significant threat to student retention. A national survey found that one in five students had considered leaving university because of mental health problems. This figure is important not only for individual wellbeing but for institutions, since each student who withdraws represents both a personal setback and a loss of investment. The problem is compounded by access barriers: where counselling waiting times reach eight weeks, students in crisis may disengage from their studies long before they receive help. Removing financial barriers and expanding capacity would therefore allow earlier intervention, precisely when it is most likely to prevent withdrawal. In this respect, free support should be understood not as an additional cost but as a strategy for protecting student success."

The revised paragraph differs in four ways. First, its opening sentence is a claim directly connected to the thesis, with "first" signalling its place in the argument. Second, the evidence is selected for relevance: the retention statistic is used because it supports the specific claim, while the general anxiety figure, though interesting, is omitted. Third, and most importantly, the paragraph includes analysis. Sentences such as "This figure is important not only for... but for..." and "students in crisis may disengage... long before they receive help" interpret the evidence, explaining its implications. Fourth, the final sentence links the paragraph back to the thesis by reframing the issue: free support as a strategy rather than a cost.

A useful rule of thumb is that analysis should take up at least as much space as evidence. If a paragraph contains three sentences of evidence and one of explanation, it is likely to read as descriptive. Analysis can explain why evidence matters, identify implications, compare it with other evidence, or note its limitations. The link sentence, meanwhile, prevents paragraphs from becoming isolated units. By explicitly connecting each claim to the thesis, the writer ensures that the reader sees how the argument accumulates.`,
    },
    genreMoves: [
      { move: "Claim", signal: "Topic sentence advancing the thesis (often with 'first', 'a further reason')", purpose: "States the paragraph's contribution to the argument" },
      { move: "Support", signal: "X (year) found that... / For example,...", purpose: "Provides relevant, selected evidence" },
      { move: "Analysis", signal: "This is significant because... / This suggests... / not only... but...", purpose: "Interprets evidence and explains implications" },
      { move: "Extension or complication", signal: "This problem is compounded by... / However, ...", purpose: "Deepens the argument" },
      { move: "Link", signal: "In this respect, / Therefore, ... (returns to thesis)", purpose: "Connects the claim back to the central position" },
    ],
    teach: [
      "The topic sentence must be a claim that supports the thesis, not a general fact. Test: does it contain the paragraph's argumentative point?",
      "Select evidence for relevance to the specific claim. Interesting but tangential data weakens focus.",
      "Aim for analysis at least equal in length to evidence. Analysis explains why evidence matters, what it implies, or how it compares.",
      "Analysis verbs and frames: suggests, indicates, implies; 'This is significant because...'; 'The implication is that...'.",
      "Use complication ('This problem is compounded by...', 'However, this effect is limited to...') to show depth.",
      "The link sentence should return to the thesis language, often reframing the claim in broader terms.",
      "Signal the paragraph's place in the argument ('first', 'a further', 'perhaps most importantly') to aid coherence.",
    ],
    keyLanguage: [
      { phrase: "X is justified, first, because...", meaning: "Claim signalling its place in the argument", academicUse: "Topic sentence for the first body paragraph", weakAlternative: "Firstly, X is a problem." },
      { phrase: "This figure is significant because...", meaning: "Introduces analysis of data", academicUse: "Interpreting statistics", weakAlternative: "This number is big." },
      { phrase: "not only... but also...", meaning: "Shows double significance", academicUse: "Extending the implications of evidence", weakAlternative: "and also" },
      { phrase: "The problem is compounded by...", meaning: "Adds a factor that worsens the issue", academicUse: "Complicating and deepening analysis", weakAlternative: "Also there is another problem." },
      { phrase: "The implication is that...", meaning: "States what follows from evidence", academicUse: "Drawing conclusions within a paragraph", weakAlternative: "So it means..." },
      { phrase: "In this respect, ...", meaning: "Connects to the broader argument", academicUse: "Link sentence at paragraph end", weakAlternative: "So that is why I am right." },
    ],
    seminarPrompts: [
      "Why do you think students often include more evidence than analysis? Is it a confidence issue, a language issue, or a misunderstanding of the task?",
      "Can a paragraph contain too much analysis and too little evidence? What would that look like?",
      "How explicit should link sentences be? Can they become repetitive?",
    ],
    productionBrief: {
      task: "You are given a descriptive paragraph that lists four facts about student debt. Rewrite it as an argumentative body paragraph supporting the thesis 'Governments should cap interest rates on student loans.' Include claim, selected support, analysis, a complication, and a link.",
      timeMinutes: 25,
      wordOrSpeakTarget: "170-200 words",
      successCriteria: [
        "Topic sentence is a claim clearly linked to the thesis",
        "Evidence is selected for relevance; tangential facts are removed",
        "Analysis is at least as substantial as evidence",
        "Includes a complication or extension that deepens the argument",
        "Final sentence links explicitly to the thesis",
      ],
    },
    annotatedModel: {
      label: "Analytical body paragraph: free mental health support",
      text: `Free mental health support is justified, first, because untreated mental health difficulties pose a significant threat to student retention. A national survey found that one in five students had considered leaving university because of mental health problems. This figure is important not only for individual wellbeing but also for institutions, since each student who withdraws represents both a personal setback and a loss of investment. The problem is compounded by access barriers: where counselling waiting times reach eight weeks, students in crisis may disengage from their studies long before they receive help. Removing financial barriers and expanding capacity would therefore allow earlier intervention, precisely when it is most likely to prevent withdrawal. In this respect, free support should be understood not as an additional cost but as a strategy for protecting student success.`,
      annotations: [
        "Claim: the topic sentence advances the thesis and signals its position ('first').",
        "Support: one selected statistic directly relevant to retention.",
        "Analysis: 'not only... but also...' interprets the figure from two perspectives.",
        "Complication: 'compounded by' adds waiting times as a related barrier, deepening the argument.",
        "Link: 'In this respect' reframes the claim and returns to the thesis.",
      ],
    },
    pitfalls: [
      "Topic sentences that state facts rather than claims",
      "Stacking statistics with no interpretation",
      "Including evidence that is interesting but irrelevant to the claim",
      "Ending paragraphs abruptly without linking to the thesis",
    ],
    checks: [
      { question: "What four moves make up an argumentative body paragraph according to the analysis?", answer: "Claim, support, analysis, and link." },
      { question: "Why was the first version of the paragraph described as 'descriptive'?", answer: "It presented facts without explaining what they meant or how they supported the thesis, and its topic sentence was a general observation, not a claim." },
      { question: "Write an analysis sentence for: 'Students who work more than 20 hours a week are twice as likely to fail a module.'", answer: "Example: 'This suggests that financial pressure can directly undermine academic progress, which means that support for living costs is also a form of academic support.'" },
      { question: "Add a link sentence to a paragraph arguing that group work develops employability skills, for a thesis that universities should assess more group projects.", answer: "Example: 'Assessing group projects more often would therefore help graduates develop the collaborative skills that employers consistently prioritise.'" },
      { question: "How could the claim-support-analysis-link pattern improve your answers in a job interview?", answer: "State your strength (claim), give a specific example (support), explain what it shows about you (analysis), and connect it to the role (link), which makes answers persuasive rather than just descriptive." },
    ],
    studyMinutes: 27,
  }),

  "Counterargument and rebuttal": writingPack({
    lectureTitle: "Engaging the Opposition: Counterargument and Rebuttal Strategies",
    learningOutcomes: [
      "Identify the strongest counterarguments to a thesis",
      "Present opposing views fairly before responding",
      "Apply different rebuttal strategies: refutation, qualification and outweighing",
    ],
    whyItMatters:
      "Essays that ignore opposing views appear one-sided and less credible. Engaging fairly with counterarguments demonstrates critical thinking, which is central to higher marking bands. A well-handled rebuttal can actually strengthen your argument by showing it survives scrutiny.",
    preTask:
      "Thesis: 'Universities should abolish unpaid internships as a requirement for degrees.' List two strong objections someone might raise.",
    input: {
      kind: "reading",
      title: "Why Strong Arguments Need Opponents",
      text: `A common assumption among inexperienced writers is that acknowledging opposing views weakens an argument. If the goal is to persuade, why give space to the other side? Yet in academic writing, the opposite is generally true. Readers trust writers who show awareness of complexity, and they are suspicious of arguments that seem to ignore obvious objections. Engaging with counterarguments is therefore not a sign of weakness but a demonstration of intellectual honesty and critical thinking.

The first step is selecting the right counterargument. Writers sometimes choose a weak or exaggerated version of the opposing view, which is easy to defeat. This tactic, known as the "straw man," may feel effective, but informed readers recognise it immediately and lose confidence in the writer. A more credible approach is to address the strongest objection, the one a thoughtful critic would actually raise. Some writers call this "steel-manning": presenting the opposing view in its most persuasive form before responding.

The second step is presenting the counterargument fairly. This means using neutral language and, where possible, attributing the view to a source or a group: "Critics of compulsory attendance policies argue that adult learners should be free to manage their own time." Dismissive phrasing such as "Some people wrongly believe" signals bias before the argument has been made. A fair presentation may even acknowledge the evidence supporting the opposing view.

The third step is the rebuttal, the writer's response. There are three main strategies. The first is refutation, which shows that the counterargument is factually incorrect or logically flawed. For example, a writer might show that evidence cited by critics comes from a different context or has been misinterpreted. Refutation is powerful but requires strong evidence; claiming that an opposing view is simply wrong without demonstrating it is unconvincing.

The second strategy is qualification. Here the writer accepts that the counterargument has some validity but argues that it applies only in limited circumstances or can be addressed through modifications to the proposal. For instance: "While attendance policies may frustrate some mature students, they can be designed with exemptions for documented work or caring responsibilities." Qualification often produces a more nuanced and realistic position.

The third strategy is outweighing. The writer accepts the counterargument but argues that the benefits of their own position are greater. "Although compulsory attendance limits individual choice, the evidence that it improves completion rates among first-year students suggests that the benefits outweigh this cost." Outweighing is particularly useful when the opposing point is genuinely valid and cannot be refuted.

The placement of counterarguments varies. They may appear in a dedicated paragraph, typically just before the conclusion, or be addressed within individual body paragraphs as each claim is made. A concession can also be signalled in the thesis itself, preparing the reader for later engagement. Whichever structure is chosen, the rebuttal should end by returning to the writer's position, so that the reader is left with the thesis rather than the objection. A counterargument paragraph that ends with the opposing view, without a clear response, can leave the impression that the writer has been persuaded by the other side.`,
    },
    genreMoves: [
      { move: "Signal the counterargument", signal: "Critics argue that... / It could be objected that...", purpose: "Introduces the opposing view clearly" },
      { move: "Present it fairly", signal: "Neutral attribution, acknowledgement of supporting evidence", purpose: "Builds credibility and avoids straw man" },
      { move: "Pivot", signal: "However, / While this concern is legitimate, ...", purpose: "Marks the transition to the writer's response" },
      { move: "Rebut", signal: "Refute / qualify / outweigh with evidence", purpose: "Responds to the objection with reasoning" },
      { move: "Reaffirm", signal: "Therefore, / On balance, ... (thesis language)", purpose: "Returns the reader to the writer's position" },
    ],
    teach: [
      "Choose the strongest objection, not the easiest. Ask: what would a well-informed critic actually say?",
      "Present the counterargument neutrally with attribution ('Critics of X argue...'); avoid 'Some people wrongly think'.",
      "Refutation needs evidence. Saying 'this is not true' without proof weakens your credibility.",
      "Qualification accepts part of the objection and modifies your proposal; this often produces the most sophisticated position.",
      "Outweighing works when the objection is valid: compare the scale or importance of costs and benefits explicitly.",
      "Always end the counterargument paragraph with your position, not the opponent's.",
      "Consider signalling the concession in your thesis ('Although X, ...') so the reader expects it.",
    ],
    keyLanguage: [
      { phrase: "Critics of X argue that...", meaning: "Attributes the opposing view", academicUse: "Introducing a counterargument fairly", weakAlternative: "Some stupid people think..." },
      { phrase: "It could be objected that...", meaning: "Introduces a hypothetical objection", academicUse: "Anticipating criticism", weakAlternative: "Maybe someone disagrees." },
      { phrase: "This concern is not without merit; however, ...", meaning: "Acknowledges validity before responding", academicUse: "Pivot to qualification or outweighing", weakAlternative: "OK but no." },
      { phrase: "This argument overlooks...", meaning: "Identifies a flaw", academicUse: "Refutation", weakAlternative: "This is wrong." },
      { phrase: "The benefits of X outweigh...", meaning: "Compares costs and benefits", academicUse: "Outweighing strategy", weakAlternative: "X is better anyway." },
      { phrase: "This objection applies only where...", meaning: "Limits scope of the objection", academicUse: "Qualification strategy", weakAlternative: "Sometimes it's true, sometimes not." },
      { phrase: "On balance, ...", meaning: "Reaffirms position after weighing", academicUse: "Final sentence of a rebuttal", weakAlternative: "Finally I still think I'm right." },
    ],
    seminarPrompts: [
      "Is steel-manning always possible? What happens when you cannot find a strong counterargument?",
      "Which rebuttal strategy is most persuasive to you as a reader, and why?",
      "Can engaging with counterarguments ever be a rhetorical trick rather than genuine openness?",
    ],
    productionBrief: {
      task: "Write a counterargument-rebuttal paragraph for the thesis 'Universities should require all students to complete a module on sustainability.' Present the strongest objection fairly, then rebut it using qualification or outweighing. Label the strategy you used.",
      timeMinutes: 25,
      wordOrSpeakTarget: "170-200 words",
      successCriteria: [
        "Counterargument is the strongest plausible objection, presented fairly",
        "Clear pivot from counterargument to rebuttal",
        "Rebuttal strategy is identifiable and supported with reasoning or evidence",
        "Paragraph ends by reaffirming the thesis",
        "Neutral, academic tone without dismissive language",
      ],
    },
    annotatedModel: {
      label: "Counterargument paragraph: compulsory attendance (qualification + outweighing)",
      text: `Critics of compulsory attendance policies argue that university students are adults who should be free to manage their own learning. This concern is not without merit. Many students work part-time or have caring responsibilities, and rigid attendance requirements may penalise those who are already under pressure. Moreover, some highly motivated learners study more efficiently using recorded materials than in live sessions. However, this objection applies most strongly to experienced students and less to those in their first year, when study habits are still forming. Research on first-year transitions consistently links regular attendance with higher completion rates, suggesting that early structure helps students integrate into academic life. Policies can also be designed flexibly, with exemptions for documented work or caring commitments. On balance, the benefits of compulsory attendance for first-year students outweigh the limits it places on individual choice, provided that the policy accommodates those with legitimate constraints.`,
      annotations: [
        "Counterargument is attributed ('Critics... argue') and stated in its strongest form (autonomy of adults).",
        "'This concern is not without merit' acknowledges validity; supporting reasons are given fairly.",
        "'However, this objection applies most strongly to...' qualifies the scope of the objection.",
        "Evidence on first-year completion supports the response; exemptions further qualify the proposal.",
        "'On balance... outweigh' combines outweighing with qualification and ends on the writer's position.",
      ],
    },
    pitfalls: [
      "Choosing a weak 'straw man' version of the opposing view",
      "Using dismissive language when presenting the counterargument",
      "Rebutting without evidence ('This is simply untrue')",
      "Ending the paragraph with the counterargument instead of your position",
    ],
    checks: [
      { question: "What is a 'straw man' argument?", answer: "A weak or exaggerated version of the opposing view that is easy to defeat; informed readers recognise it and lose confidence in the writer." },
      { question: "Name and briefly define the three rebuttal strategies.", answer: "Refutation (showing the objection is wrong or flawed), qualification (accepting it applies only in limited circumstances or can be addressed), and outweighing (accepting it but arguing the benefits are greater)." },
      { question: "Rewrite fairly: 'Some people stupidly believe that online degrees are worthless.'", answer: "Example: 'Some employers and academics question whether online degrees provide the same depth of learning as campus-based programmes.'" },
      { question: "Write an outweighing rebuttal to: 'Free public transport for students is too expensive for cities.'", answer: "Example: 'Although free transport involves significant costs, the benefits of reduced traffic, lower emissions and improved access to education may outweigh this expense over time.'" },
      { question: "How could steel-manning improve a negotiation or a team decision at work?", answer: "Stating the other side's position in its strongest form shows respect, ensures you understand their real concerns, and allows you to propose solutions that address them, making agreement more likely." },
    ],
    studyMinutes: 27,
  }),

  "Compare-contrast essay patterns": writingPack({
    lectureTitle: "Compare-Contrast Essays: Criteria, Structure and Evaluative Purpose",
    learningOutcomes: [
      "Select meaningful criteria for comparing two concepts, policies or approaches",
      "Choose between block and point-by-point structures for full essays",
      "Move from comparison to evaluation with a clear comparative thesis",
    ],
    whyItMatters:
      "Comparative essays are common across disciplines: two theories, two policies, two methods. A weak comparison lists features of each item without drawing conclusions. A strong comparison uses criteria to reveal significant differences and reaches a reasoned judgement about which is more effective, appropriate or convincing in a given context.",
    preTask:
      "Compare two approaches to language teaching you have experienced (e.g. grammar-focused vs communicative). What criteria would you use to decide which was more effective?",
    input: {
      kind: "reading",
      title: "Comparison as Argument",
      text: `Comparison is one of the most fundamental operations in academic thinking. To understand any concept, we often need to know how it differs from related concepts. To choose a policy, we must compare alternatives. Yet comparison in academic writing is rarely an end in itself. Most comparative essay questions expect the writer to use the comparison to reach a conclusion: which approach is more effective, under what conditions one is preferable, or what the differences reveal about a broader issue.

The quality of a comparative essay depends heavily on its criteria. Criteria are the dimensions along which items are compared, such as cost, effectiveness, equity, or feasibility. Without explicit criteria, writers tend to describe each item separately, mentioning features that do not correspond. One paragraph might discuss the cost of a national testing system while the next discusses the teacher satisfaction associated with school-based assessment. Because these points do not align, the reader cannot see a clear comparison. Effective writers select two to four criteria that are relevant to the question and apply each criterion to both items.

Criteria should also be justified. If an essay compares standardised national exams with continuous school-based assessment, why focus on reliability, fairness, and impact on learning rather than, say, administrative convenience? A brief justification in the introduction, often linked to the purpose of assessment, strengthens the essay by showing that the comparison is principled rather than arbitrary.

Comparative essays can be organised in two main ways. In the block structure, the first half of the essay discusses one item across all criteria, and the second half discusses the other. This works well when the items are complex and each requires sustained explanation, but it risks producing two separate descriptions with the comparison appearing only in the conclusion. To avoid this, writers using block structure should make explicit comparisons in the second block, referring back to points made in the first.

In the point-by-point structure, each body paragraph addresses one criterion and discusses both items. This structure keeps the comparison visible throughout and is generally preferred for essays of moderate length. It also supports evaluation, since each paragraph can conclude with a mini-judgement on which item performs better on that criterion. The conclusion then synthesises these judgements into an overall evaluation.

The thesis of a comparative essay should be comparative and evaluative. A thesis such as "National exams and school-based assessment both have strengths and weaknesses" offers no direction. A stronger alternative might read: "While national exams offer greater reliability, school-based assessment provides a fairer and more educationally valuable measure of student achievement, particularly for students who perform poorly under exam conditions." This thesis previews the criteria, acknowledges the strength of one option, and states a clear judgement.

Finally, effective comparisons attend to similarities as well as differences. Recognising where two approaches overlap can prevent oversimplification and lend credibility to the writer's evaluation of where they genuinely diverge.`,
    },
    genreMoves: [
      { move: "Introduce items and justify criteria", signal: "This essay compares X and Y in terms of A, B and C, since...", purpose: "Establishes a principled basis for comparison" },
      { move: "Comparative thesis", signal: "While X offers..., Y provides a more... measure of...", purpose: "Previews the evaluation" },
      { move: "Criterion paragraph", signal: "In terms of reliability, X..., whereas Y...", purpose: "Compares both items on one dimension" },
      { move: "Mini-judgement", signal: "On this criterion, X therefore has the advantage...", purpose: "Evaluates within each paragraph" },
      { move: "Synthesise", signal: "Taken together, these comparisons suggest...", purpose: "Combines mini-judgements into an overall evaluation" },
    ],
    teach: [
      "Choose criteria that matter for the question's purpose; justify them in one sentence in the introduction.",
      "Apply every criterion to both items. If a criterion only fits one item, replace it.",
      "Point-by-point is usually better for 800-1,500 word essays; block works for very complex items but needs explicit cross-reference.",
      "End each criterion paragraph with a mini-judgement; this turns description into evaluation.",
      "Acknowledge similarities before differences where relevant; it signals fairness and precision.",
      "The thesis must be comparative and evaluative, not 'both have strengths and weaknesses'.",
      "Use contextual conclusions ('for students who...', 'in systems where...') when neither item is universally better.",
    ],
    keyLanguage: [
      { phrase: "in terms of / with regard to...", meaning: "Introduces a criterion", academicUse: "Opening criterion paragraphs", weakAlternative: "About the thing of..." },
      { phrase: "X..., whereas Y...", meaning: "Direct contrast within one sentence", academicUse: "Point-by-point comparison", weakAlternative: "X is like this. Y is not like this." },
      { phrase: "Both X and Y share...", meaning: "States similarity", academicUse: "Acknowledging overlap", weakAlternative: "They are the same." },
      { phrase: "X is considerably more... than Y", meaning: "Comparative with degree", academicUse: "Precise evaluation", weakAlternative: "X is very better" },
      { phrase: "On this criterion, X has the advantage.", meaning: "Mini-judgement", academicUse: "Concluding a criterion paragraph", weakAlternative: "So X wins." },
      { phrase: "Taken together, ...", meaning: "Synthesises multiple points", academicUse: "Overall evaluation in the conclusion", weakAlternative: "All in all, both are OK." },
      { phrase: "particularly in contexts where...", meaning: "Specifies conditions", academicUse: "Contextual evaluation", weakAlternative: "sometimes" },
    ],
    seminarPrompts: [
      "How can the choice of criteria predetermine the outcome of a comparison? Give an example from education or policy.",
      "Is it acceptable for a comparative essay to conclude that neither option is better? What would make that conclusion credible?",
      "Why might block structure be preferred in some disciplines, such as literature?",
    ],
    productionBrief: {
      task: "Write the introduction and one point-by-point body paragraph for the question: 'Compare national standardised exams and school-based continuous assessment as measures of student achievement. Which is more effective?' Justify your criteria and end the body paragraph with a mini-judgement.",
      timeMinutes: 30,
      wordOrSpeakTarget: "250-300 words",
      successCriteria: [
        "Criteria are explicitly stated and justified",
        "Thesis is comparative and evaluative",
        "Body paragraph applies one criterion to both items with contrast language",
        "Paragraph ends with a clear mini-judgement",
        "Acknowledges at least one similarity or nuance",
      ],
    },
    annotatedModel: {
      label: "Point-by-point body paragraph: assessment fairness",
      text: `In terms of fairness, school-based assessment appears to offer a more equitable measure of achievement than national exams, although both systems face significant challenges. Both approaches aim to provide consistent standards, and both can be influenced by students' socioeconomic background. National exams, however, concentrate assessment into a few high-stakes sessions, which disadvantages students who experience test anxiety or illness on the day. School-based assessment, by contrast, distributes evidence across a longer period, allowing students to demonstrate learning in varied formats such as projects and presentations. Critics rightly note that teacher judgement may introduce inconsistency between schools, but moderation procedures, in which samples are cross-checked externally, can reduce this risk considerably. On this criterion, therefore, school-based assessment has the advantage, particularly for students whose abilities are not well captured by timed written exams.`,
      annotations: [
        "Topic sentence names the criterion, gives a tentative judgement, and signals nuance.",
        "A similarity is acknowledged before differences, showing balance.",
        "Point-by-point contrast: national exams (concentrated) vs school-based (distributed).",
        "A counterpoint (teacher inconsistency) is raised and qualified with a solution (moderation).",
        "The mini-judgement concludes the paragraph with a contextual qualification ('particularly for...').",
      ],
    },
    pitfalls: [
      "Comparing items on criteria that do not correspond",
      "Writing two separate descriptions with comparison only in the conclusion",
      "A thesis that states both items have strengths and weaknesses without judgement",
      "Ignoring similarities and creating a false opposition",
    ],
    checks: [
      { question: "Why does the reading say criteria should be justified?", answer: "To show the comparison is principled rather than arbitrary, often by linking criteria to the purpose of what is being compared." },
      { question: "What is the main risk of block structure, and how can writers reduce it?", answer: "It can produce two separate descriptions with comparison only in the conclusion; writers should make explicit comparisons in the second block that refer back to the first." },
      { question: "Choose three justified criteria to compare online and campus-based degrees.", answer: "Example: learning outcomes (main purpose of a degree), accessibility (who can participate), and employer recognition (affects graduate value)." },
      { question: "Write a mini-judgement for a paragraph comparing the cost of public and private universities.", answer: "Example: 'On the criterion of cost, public universities therefore offer clear advantages for most students, although scholarships narrow the gap for some.'" },
      { question: "How could criteria-based comparison help an organisation choose between two software systems?", answer: "Defining relevant criteria (cost, usability, security, support), comparing both systems on each, and making mini-judgements creates a transparent, defensible decision rather than one based on impressions." },
    ],
    studyMinutes: 27,
  }),
};
