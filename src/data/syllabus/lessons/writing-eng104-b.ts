import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG104_PACKS_B: Record<string, DeepWritingPack> = {
  "Cause-effect paragraph (100-130 words)": writingPack({
    lectureTitle: "Cause and Effect: Writing Clear Causal Chains in 100-130 Words",
    learningOutcomes: [
      "Choose between a causes-focused and an effects-focused paragraph",
      "Build a logical causal chain rather than a list of unrelated causes",
      "Use cause-effect language accurately and with appropriate caution",
    ],
    whyItMatters:
      "Cause-effect reasoning appears in almost every discipline: why students drop out, what happens when fees rise, how technology changes habits. Examiners reward writers who show how one thing leads to another, not just that two things are connected.",
    preTask:
      "List three possible causes of students feeling stressed in their first semester. Then pick one and write down two effects it might have.",
    input: {
      kind: "reading",
      title: "Chains, Not Lists: How Cause-Effect Paragraphs Work",
      text: `Cause-effect paragraphs explain why something happens or what happens as a result of something. Although they seem simple, they require careful thinking, because real-world causes are rarely single or direct. A strong cause-effect paragraph does not just list reasons; it shows the reader how one event leads to another.

The first decision is focus. A paragraph can concentrate on causes, explaining why something happens, or on effects, explaining its consequences. Trying to do both in one hundred and thirty words usually results in a shallow paragraph. If the question is "Why do many first-year students struggle with time management?", the focus is causes. If it is "What are the effects of poor time management on first-year students?", the focus is effects. Reading the question carefully prevents a mismatch.

The second decision is structure. One option is a list structure: the writer presents two or three separate causes, each with brief support. Another option is a chain structure, in which each effect becomes the cause of the next. For example, moving away from home means that students no longer have parents structuring their day; as a result, they make more of their own decisions about sleep and study; consequently, some students stay up late, miss morning classes, and fall behind. Chains are often more convincing because they show a mechanism. For a short paragraph, a chain of three or four links is usually enough.

The third consideration is caution. Many things happen at the same time without one causing the other. If students who use social media heavily also have lower grades, it does not automatically mean social media causes low grades. Perhaps stressed students use social media more as a distraction. Careful writers therefore use language such as "may contribute to," "is one factor in," or "is often associated with" when the causal link is not certain. They reserve stronger verbs like "causes" or "leads to" for links that are well established or clearly logical.

Cause-effect language includes verbs, nouns, and linkers. Verbs include "cause," "lead to," "result in," and "contribute to." Nouns include "cause," "effect," "consequence," and "factor." Linkers include "because," "as a result," "therefore," and "consequently." Notice the direction: "A leads to B" places the cause first, while "B results from A" places the effect first. Choosing the correct direction is a common difficulty for learners.

Finally, a cause-effect paragraph should end by stating the significance of the chain. Why does it matter that the reader understands this connection? A concluding sentence might suggest what could break the chain, such as orientation workshops on planning, or emphasise how small changes in routine can have large academic effects. This gives the paragraph a purpose beyond description and shows the writer is thinking critically about the relationship.`,
    },
    genreMoves: [
      { move: "Identify the phenomenon and focus", signal: "Topic sentence naming causes OR effects", purpose: "Tells the reader which direction the paragraph will go" },
      { move: "Present the first link", signal: "because / One main cause is...", purpose: "Starts the causal chain or list" },
      { move: "Extend the chain", signal: "As a result, / This in turn leads to...", purpose: "Shows how one effect becomes the next cause" },
      { move: "Qualify the claim", signal: "may contribute to / is one factor in", purpose: "Avoids overclaiming a direct cause" },
      { move: "State significance", signal: "Therefore, breaking this chain...", purpose: "Shows why the relationship matters" },
    ],
    teach: [
      "Match the focus to the question: 'Why...?' asks for causes; 'What are the effects/consequences...?' asks for effects. Do not mix both in 130 words.",
      "A chain structure (A → B → C) shows understanding of mechanism; a list structure (A, B, C all cause X) is acceptable but often less developed.",
      "Use 'This in turn...' to signal that an effect is now acting as a cause; it keeps a chain readable.",
      "Direction matters: 'Poor sleep leads to low concentration' (cause first) vs 'Low concentration results from poor sleep' (effect first). Check the subject of 'result from' and 'result in'.",
      "Correlation is not causation. When two things simply appear together, use 'is associated with' rather than 'causes'.",
      "'Effect' is usually a noun and 'affect' is usually a verb: 'Stress affects sleep; one effect is tiredness.'",
      "With a 100-130 word limit, plan three or four links only. Each link needs one sentence of explanation.",
    ],
    keyLanguage: [
      { phrase: "X leads to Y", meaning: "X causes Y (cause first)", academicUse: "Moving forward along a causal chain", weakAlternative: "X makes Y happen" },
      { phrase: "Y results from X", meaning: "Y is caused by X (effect first)", academicUse: "Starting from an effect and explaining its cause", weakAlternative: "Y is because of X" },
      { phrase: "X contributes to Y", meaning: "X is one of several causes of Y", academicUse: "Hedged causal claim when causes are multiple", weakAlternative: "X is the reason of Y" },
      { phrase: "This in turn...", meaning: "The previous effect now causes something else", academicUse: "Linking steps in a chain", weakAlternative: "And then after that..." },
      { phrase: "One consequence of X is...", meaning: "Names an effect", academicUse: "Topic or support sentence in an effects paragraph", weakAlternative: "A thing that happens is..." },
      { phrase: "X is often associated with Y", meaning: "X and Y appear together; cause not certain", academicUse: "Reporting a correlation cautiously", weakAlternative: "X causes Y (when unproven)" },
      { phrase: "Consequently, ...", meaning: "As a result", academicUse: "Formal linker for an effect", weakAlternative: "So, ..." },
    ],
    seminarPrompts: [
      "Choose a common claim in the news (e.g. 'smartphones cause poor sleep'). Is it causation or correlation? What evidence would you need to decide?",
      "Are chain structures always better than list structures? When might a list be clearer?",
      "Why do people prefer simple single-cause explanations, and what risks does that create in policy or education?",
    ],
    productionBrief: {
      task: "Answer: 'What are the effects of long commutes on university students?' Write a cause-effect paragraph using a chain of at least three links, hedging any uncertain causal claims.",
      timeMinutes: 20,
      wordOrSpeakTarget: "100-130 words",
      successCriteria: [
        "Focus matches the question (effects, not causes)",
        "Shows a clear causal chain with at least three linked steps",
        "Uses cause-effect verbs in the correct direction",
        "Hedges at least one uncertain claim appropriately",
        "Ends with a sentence on significance or a way to break the chain",
      ],
    },
    annotatedModel: {
      label: "Effects paragraph: first-year independence",
      text: `Moving away from home can have a significant effect on first-year students' academic routines. Without parents structuring meals, bedtimes and study hours, many students must make these decisions for the first time. This new freedom often leads to irregular sleep, particularly when social events continue late into the night. Irregular sleep, in turn, makes it harder to attend early lectures or concentrate when present. As a result, students may miss key content in the first weeks, which is when foundational concepts are usually introduced. Falling behind early is associated with lower confidence and, for some students, a reluctance to ask for help. Consequently, a small change in daily routine can grow into a serious academic problem. Short orientation sessions on planning a weekly schedule could help break this chain before it begins.`,
      annotations: [
        "Topic sentence names the cause (moving away) and the focus (effects on routines). Word count: about 125.",
        "Links 1-2: independence → irregular sleep ('leads to').",
        "Link 3 uses 'in turn' to show sleep becoming a cause of poor attendance and concentration.",
        "Link 4 is hedged ('is associated with') because confidence and help-seeking have multiple causes.",
        "The final two sentences state significance and suggest how to break the chain.",
      ],
    },
    pitfalls: [
      "Writing about causes when the question asks for effects",
      "Listing four causes with one short sentence each and no explanation",
      "Confusing 'result in' and 'result from'",
      "Claiming a definite cause for something that is only correlated",
    ],
    checks: [
      { question: "What is the difference between a list structure and a chain structure?", answer: "A list presents separate causes or effects; a chain shows each effect becoming the cause of the next step." },
      { question: "Why does the reading warn against assuming social media causes low grades?", answer: "Because the two may simply occur together; stressed students might use social media more, so the direction of cause is uncertain (correlation is not causation)." },
      { question: "Correct the sentence: 'Low attendance results in poor sleep' (meaning poor sleep causes low attendance).", answer: "'Low attendance results from poor sleep' or 'Poor sleep results in low attendance.'" },
      { question: "Hedge this claim: 'Video games cause violent behaviour in teenagers.'", answer: "Example: 'Some studies suggest that violent video games may be associated with aggressive behaviour in a minority of teenagers.'" },
      { question: "How might cause-effect chains be useful when explaining a problem in a group project report?", answer: "They show the team or supervisor how a small issue (e.g. missed meeting) led to later problems (delayed tasks, rushed work), which makes it easier to identify where to intervene next time." },
    ],
    studyMinutes: 25,
  }),

  "Compare-contrast paragraph": writingPack({
    lectureTitle: "Comparing with Purpose: Block and Point-by-Point Paragraphs",
    learningOutcomes: [
      "Choose clear criteria for comparing two items",
      "Organise a paragraph using block or point-by-point structure",
      "Use comparison and contrast language accurately and with a clear purpose",
    ],
    whyItMatters:
      "Comparison is central to academic thinking: two methods, two policies, two theories. A comparison without criteria becomes a list of random facts. Markers reward paragraphs that compare on meaningful points and reach a judgement.",
    preTask:
      "Compare studying in the library with studying at home. Write down three criteria (for example, noise) that would make a fair comparison.",
    input: {
      kind: "model_analysis",
      title: "Two Ways to Compare: An Analysis of Paragraph Structures",
      text: `Comparison paragraphs examine how two things are similar, different, or both. Before writing, a skilled writer makes two decisions: which criteria to compare, and which structure to use. This analysis looks at both decisions using one topic: printed textbooks and digital textbooks.

Criteria are the points of comparison. Without them, a writer may mention that printed books are heavy and that digital books have search functions, but these facts do not match. One is about physical weight, the other about finding information. The reader cannot compare them directly. A better approach is to select two or three criteria and discuss both items on each one. For textbooks, useful criteria might be cost, ease of reading, and convenience. Every sentence then has a clear purpose: it tells the reader how the two items perform on the same measure.

The first structure is the block method. The writer discusses all criteria for the first item, then all criteria for the second item. A block paragraph might first explain that printed textbooks are expensive, comfortable to read for long periods, and heavy to carry; it would then explain that digital textbooks are cheaper, more tiring for the eyes, and easy to carry on a laptop. The advantage of this method is that each item is described as a whole. The disadvantage is that the reader must remember the first half while reading the second, and the comparison may feel like two separate descriptions.

The second structure is point-by-point. The writer takes one criterion at a time and discusses both items before moving on. For example: "Digital textbooks are usually cheaper than printed ones. In terms of reading comfort, however, many students find printed pages easier on the eyes. Regarding convenience, digital versions have a clear advantage, since an entire library fits on one device." This structure keeps the comparison visible in every sentence, which makes it especially effective in short paragraphs. The disadvantage is that it can feel repetitive if the writer does not vary the language.

For a single paragraph of around one hundred and twenty words, point-by-point usually works better, because the reader sees the contrast immediately. Block structure is more useful in longer essays, where each item may need its own paragraph.

A final point concerns purpose. A comparison should lead somewhere. After comparing textbooks on three criteria, a writer might conclude that digital textbooks are better for students on a tight budget, while printed books suit those who read for long periods. Without such a judgement, the reader may wonder why the comparison was made. The topic sentence can signal this purpose in advance: "Although digital textbooks are cheaper and more convenient, printed textbooks remain better for sustained reading." This sentence previews both the criteria and the overall evaluation, guiding the reader through the paragraph.`,
    },
    genreMoves: [
      { move: "Introduce items and purpose", signal: "Topic sentence naming both items and the judgement", purpose: "Tells the reader what is compared and why" },
      { move: "Compare on criterion 1", signal: "In terms of X, A..., whereas B...", purpose: "Shows a clear point of similarity or difference" },
      { move: "Compare on criterion 2-3", signal: "Regarding Y, / Similarly, / In contrast,", purpose: "Develops the comparison systematically" },
      { move: "Evaluate", signal: "Overall, A is more suitable for...", purpose: "Turns description into a judgement" },
    ],
    teach: [
      "Choose criteria before writing. Each criterion must apply to both items; otherwise the comparison is unbalanced.",
      "In short paragraphs, prefer point-by-point. The reader sees each contrast in the same or adjacent sentence.",
      "Use 'In terms of...' or 'Regarding...' to introduce each new criterion; this acts as a mini-signpost.",
      "'Whereas' and 'while' contrast two items in one sentence: 'Printed books are heavy, whereas digital books weigh nothing extra.'",
      "Comparatives need a clear second item: 'Digital books are cheaper than printed books', not just 'Digital books are cheaper'.",
      "Similarity language matters too: 'Both A and B...', 'Similarly,', 'Like A, B...'. Many students only practise contrast.",
      "End with an evaluation tied to a context or user ('for students on a budget'), not a vague 'both have advantages and disadvantages'.",
    ],
    keyLanguage: [
      { phrase: "In terms of X, ...", meaning: "Regarding the criterion X", academicUse: "Introduces each criterion in point-by-point structure", weakAlternative: "About X, ..." },
      { phrase: "A..., whereas B...", meaning: "Contrasts two items in one sentence", academicUse: "Compact point-by-point contrast", weakAlternative: "A is like this. But B is not." },
      { phrase: "Both A and B...", meaning: "States a similarity", academicUse: "Shows shared features before contrasting", weakAlternative: "A and B are the same." },
      { phrase: "A is considerably more/less ... than B", meaning: "Comparative with degree", academicUse: "Precise comparison", weakAlternative: "A is very much better" },
      { phrase: "Similarly, ...", meaning: "Introduces a parallel point", academicUse: "Links two similar features", weakAlternative: "Same with..." },
      { phrase: "Unlike A, B...", meaning: "Highlights a difference", academicUse: "Opening a contrast sentence", weakAlternative: "Different from A, B..." },
      { phrase: "Overall, A is better suited to...", meaning: "Gives a contextual judgement", academicUse: "Concluding evaluation", weakAlternative: "Both are good and bad." },
    ],
    seminarPrompts: [
      "Is it ever fair to conclude 'both have advantages and disadvantages'? What would make that conclusion acceptable?",
      "Who chooses the criteria in a comparison, and how can criteria choice bias the result?",
      "When might block structure be clearer than point-by-point, even in a short text?",
    ],
    productionBrief: {
      task: "Compare face-to-face and online language classes on three criteria of your choice. Write a point-by-point paragraph that ends with a judgement for a specific type of learner.",
      timeMinutes: 20,
      wordOrSpeakTarget: "110-130 words",
      successCriteria: [
        "Three clear criteria, each applied to both items",
        "Point-by-point organisation with signposts for each criterion",
        "Accurate comparatives and contrast language (whereas, unlike, both)",
        "Ends with a judgement linked to a specific learner or context",
        "Topic sentence previews the items and the evaluation",
      ],
    },
    annotatedModel: {
      label: "Point-by-point paragraph: printed vs digital textbooks",
      text: `Although digital textbooks are cheaper and more convenient, printed textbooks remain better suited to sustained, careful reading. In terms of cost, digital versions are usually considerably less expensive, and some are available free through university libraries. Printed books, by contrast, can represent a heavy expense, particularly in science subjects. Regarding convenience, digital textbooks also have a clear advantage, since students can carry many titles on one device and search for key terms instantly. However, when it comes to reading comfort, printed pages are often easier on the eyes, and many students report that they remember information better from paper. Both formats allow note-taking, but handwritten notes in margins may encourage deeper engagement. Overall, digital textbooks suit students on a tight budget, whereas printed books are preferable for those who read difficult material for long periods.`,
      annotations: [
        "Topic sentence previews criteria (cost, convenience, reading) and the overall judgement.",
        "Criterion 1, cost: 'In terms of' signposts; 'by contrast' sets up the second item.",
        "Criterion 2, convenience: 'Regarding' signposts; the advantage is explained, not just stated.",
        "Criterion 3, reading comfort: 'However' marks the turn in favour of print; 'Both' adds a similarity.",
        "'Overall... whereas...' gives a contextual judgement for two types of student.",
      ],
    },
    pitfalls: [
      "Comparing unmatched facts (weight of one item vs price of the other)",
      "Writing two separate descriptions with no explicit comparison language",
      "Using comparatives without stating what they compare to",
      "Ending with a vague 'both are good' instead of a judgement",
    ],
    checks: [
      { question: "What are the two structures described in the analysis?", answer: "Block method (all criteria for item A, then all for item B) and point-by-point (one criterion at a time for both items)." },
      { question: "Why does the analysis recommend point-by-point for a single paragraph?", answer: "Because the reader sees each contrast immediately, without having to remember the first half while reading the second." },
      { question: "Choose three criteria to compare living in student halls and renting a private flat.", answer: "Example: cost, social opportunities, and independence/privacy." },
      { question: "Combine into one sentence using 'whereas': 'Buses are cheap. Taxis are expensive.'", answer: "'Buses are cheap, whereas taxis are expensive.'" },
      { question: "How could comparison criteria help you decide between two universities or courses?", answer: "Choosing criteria first (cost, location, course content, support services) lets you compare options fairly and reach a decision that matches your priorities rather than being influenced by random facts." },
    ],
    studyMinutes: 25,
  }),

  "Problem-solution paragraph": writingPack({
    lectureTitle: "From Problem to Proposal: The Problem-Solution Paragraph",
    learningOutcomes: [
      "Define a problem precisely, including who is affected and why it matters",
      "Propose a solution that addresses the cause of the problem",
      "Evaluate a solution briefly, including one limitation",
    ],
    whyItMatters:
      "Problem-solution writing appears in reports, proposals, and exam essays. Weak answers describe a problem vaguely and offer an obvious solution with no explanation. Strong answers show the link between the cause of the problem and the proposed action, and they recognise limits.",
    preTask:
      "Think of one practical problem on your campus (for example, crowded study spaces). Who does it affect, and what causes it? Note your ideas in two minutes.",
    input: {
      kind: "reading",
      title: "Situation, Problem, Solution, Evaluation",
      text: `Many academic and professional texts follow a familiar pattern: they describe a situation, identify a problem, propose a solution, and evaluate that solution. Linguists have studied this pattern in reports, news articles, and research papers, and it also works well for a single paragraph. Understanding each stage helps writers move beyond simply complaining about a problem or listing ideas for change.

The situation is the background. It gives the reader enough context to understand why the problem matters. For example: "Most first-year students at large universities attend lectures with more than two hundred people." This sentence is neutral; it does not yet suggest anything is wrong. In a short paragraph, the situation might be combined with the problem in a single topic sentence.

The problem stage identifies what is wrong and, ideally, why. A vague problem statement such as "Big lectures are bad" gives the reader little to work with. A precise statement explains the effect and who is affected: "In such large classes, many students hesitate to ask questions, so misunderstandings remain unresolved until the exam." This version names the group (students), the behaviour (hesitating to ask questions), and the consequence (misunderstandings). Precision here is essential, because a solution can only be judged against a clearly defined problem.

The solution stage proposes an action. The strongest solutions address the cause rather than just the symptom. If the cause of the problem is that students feel embarrassed to speak in front of hundreds of peers, then a solution such as "add more lectures" does not help. A better solution targets the embarrassment directly: "Lecturers could use anonymous online question tools, allowing students to submit questions during the lecture without speaking publicly." The writer should explain how the solution works, not simply name it.

The evaluation stage assesses the solution. It may describe benefits, mention evidence that the solution has worked elsewhere, or note a limitation. For instance: "This approach has been adopted in several universities and appears to increase the number of questions asked, although lecturers need time to read and respond to them." Including a limitation shows critical thinking. It tells the reader that the writer has considered the solution realistically and is not simply being optimistic.

In exams, problem-solution prompts often ask students to "suggest ways to" or "propose a solution to" an issue. A common error is to offer three or four solutions in one paragraph, each with only a few words. This creates a list without depth. For a single paragraph, one well-explained solution with a brief evaluation is usually more effective than several undeveloped ones. Another error is to forget the evaluation completely, ending the paragraph immediately after the solution. A final sentence that balances benefit and limitation gives the paragraph a mature, academic conclusion.`,
    },
    genreMoves: [
      { move: "Situation", signal: "Neutral background: 'Most first-year students...'", purpose: "Provides context for the reader" },
      { move: "Problem", signal: "However, / As a result, many students...", purpose: "Identifies what is wrong, for whom, and why" },
      { move: "Solution", signal: "One way to address this is... / X could...", purpose: "Proposes an action that targets the cause" },
      { move: "Mechanism", signal: "This would allow... / By doing so,...", purpose: "Explains how the solution works" },
      { move: "Evaluation", signal: "Although..., / This may..., but...", purpose: "Assesses benefits and a limitation" },
    ],
    teach: [
      "Define the problem with three elements: who is affected, what happens, and what the consequence is.",
      "Identify the cause before proposing a solution; a solution should target the cause, not just the visible symptom.",
      "Use modal verbs for proposals: 'Universities could/should/might...'. 'Could' and 'might' are more cautious; 'should' is a recommendation.",
      "Explain the mechanism: one sentence describing how the solution actually reduces the problem.",
      "In one paragraph, develop one solution well rather than listing three briefly.",
      "Always include evaluation. A limitation introduced with 'although' or 'however' shows realistic, critical thinking.",
    ],
    keyLanguage: [
      { phrase: "A key problem facing X is...", meaning: "Introduces the main problem", academicUse: "Topic sentence for a problem-solution paragraph", weakAlternative: "There is a big problem with X." },
      { phrase: "This is largely due to...", meaning: "Identifies the main cause", academicUse: "Links the problem to its cause", weakAlternative: "It's because of lots of things." },
      { phrase: "One way to address this would be to...", meaning: "Proposes a solution cautiously", academicUse: "Introduces the solution stage", weakAlternative: "The solution is easy: just..." },
      { phrase: "This would allow X to...", meaning: "Explains how the solution works", academicUse: "Describes the mechanism", weakAlternative: "This is good." },
      { phrase: "X could be encouraged to...", meaning: "Suggests a change in behaviour (passive)", academicUse: "Polite, impersonal recommendation", weakAlternative: "X must..." },
      { phrase: "Although this may..., it...", meaning: "Balances a limitation with a benefit", academicUse: "Evaluation sentence", weakAlternative: "This is perfect." },
    ],
    seminarPrompts: [
      "Why do people often propose solutions that address symptoms rather than causes? Can you think of an example in education?",
      "Is it a weakness or a strength to mention a limitation of your own solution?",
      "Who should be responsible for solving campus problems: students, staff, or university leadership? How does this affect the language of your proposal?",
    ],
    productionBrief: {
      task: "Choose one problem: (a) students missing 8 a.m. classes, (b) noise in shared accommodation, (c) long queues at campus food outlets. Write a problem-solution paragraph using all five moves.",
      timeMinutes: 20,
      wordOrSpeakTarget: "110-130 words",
      successCriteria: [
        "Problem is defined precisely (who, what, consequence)",
        "Solution targets the cause of the problem, not only the symptom",
        "Includes a sentence explaining how the solution works",
        "Evaluation includes one realistic limitation",
        "Uses modal verbs appropriately for proposals",
      ],
    },
    annotatedModel: {
      label: "Problem-solution paragraph: questions in large lectures",
      text: `A key problem in large university lectures is that many students hesitate to ask questions, so misunderstandings often remain unresolved until the exam. This is largely due to the social pressure of speaking in front of hundreds of peers, particularly for students who are new or less confident in English. One way to address this would be for lecturers to use anonymous online question tools during class. These tools allow students to type questions on their phones, which the lecturer can view and answer at natural pauses. Because no one knows who asked, students are more likely to admit confusion. Several universities have adopted this approach with positive feedback. Although it requires lecturers to manage an extra screen, it offers a simple way to make large classes more interactive and inclusive.`,
      annotations: [
        "Sentence 1 combines situation and problem, naming the group, behaviour and consequence.",
        "Sentence 2 identifies the cause (social pressure), which the solution must target.",
        "Sentence 3 proposes a solution with cautious modality ('would be').",
        "Sentences 4-5 explain the mechanism: how anonymity removes the cause.",
        "Sentences 6-7 evaluate: mini-evidence of adoption plus a limitation introduced with 'Although'.",
      ],
    },
    pitfalls: [
      "Describing the problem vaguely ('Lectures are bad')",
      "Proposing a solution that does not match the cause",
      "Listing many solutions with no explanation",
      "Ending without any evaluation or limitation",
    ],
    checks: [
      { question: "What are the four stages of the pattern described in the reading?", answer: "Situation, problem, solution, evaluation." },
      { question: "Why does the reading say 'add more lectures' is a weak solution to students not asking questions?", answer: "Because it does not address the cause (embarrassment about speaking publicly); it targets the wrong thing." },
      { question: "Make this problem statement precise: 'The library is a problem.'", answer: "Example: 'During exam weeks, the main library often runs out of seats by 10 a.m., so many students cannot find a quiet place to study.'" },
      { question: "Write an evaluation sentence for the solution 'introduce an online seat-booking system for the library.'", answer: "Example: 'Although some students may book seats and not use them, a booking system could reduce wasted time searching for space.'" },
      { question: "How could the situation-problem-solution-evaluation pattern help you write an email to a manager about a workplace issue?", answer: "It lets you give brief context, state the issue clearly, propose a practical action, and acknowledge any cost or limitation, which makes the request more professional and persuasive." },
    ],
    studyMinutes: 25,
  }),

  "Email to a professor: request and tone": writingPack({
    lectureTitle: "Writing to Academic Staff: Clear Requests in an Appropriate Tone",
    learningOutcomes: [
      "Structure a short academic email: subject line, greeting, context, request, closing",
      "Use polite request forms and appropriate levels of formality",
      "Revise an email to remove overly casual, demanding, or vague language",
    ],
    whyItMatters:
      "Emails are often your first written contact with lecturers and supervisors. A clear, polite email gets a faster and more helpful reply. An email that is too casual, too long, or unclear about what you want can create a poor impression before you have even met.",
    preTask:
      "Read this email: 'hey prof, i missed the class can u send me the slides asap thx.' List three things that make it inappropriate.",
    input: {
      kind: "model_analysis",
      title: "Two Emails, One Request: Analysing Tone and Structure",
      text: `Academic staff receive many emails each day, often dozens during busy periods. Because their time is limited, they tend to respond fastest to messages that are clear, brief, and polite. This analysis compares two emails written by students with the same request: an extension for an assignment.

The first email had the subject line "Help!!" and began: "Hi, I really need more time for the essay because I have been so busy and stressed lately, there is a lot going on. Can you give me an extension until next week? I need to know today. Thanks." The writer's need is clear, but several features weaken the message. The subject line does not tell the lecturer what the email is about, so it may be ignored or opened late. There is no name or course information, so the lecturer must search to identify the student. The reason is vague, and "I need to know today" sounds like a demand. Finally, the email does not show awareness of any policy or procedure.

The second email had the subject line "Extension request: ENG104 paragraph portfolio (Student ID 22145)." It began: "Dear Dr Rahman, I am a student in your Thursday ENG104 seminar. I am writing to ask whether it would be possible to have a short extension for the paragraph portfolio, which is due this Friday. Unfortunately, I was unwell last week and missed two days of study; I can provide a medical note if needed. Would it be possible to submit the portfolio next Tuesday instead? I understand if this is not possible under the course policy. Thank you for considering my request. Kind regards, Lina Hartono."

This email follows a clear structure. The subject line states the purpose and includes identifying information. The greeting uses the lecturer's title and surname. The first sentence gives context: who the student is and which class. The next sentence states the purpose directly, using an indirect question ("I am writing to ask whether it would be possible") that is polite but not overly long. The reason is specific and brief, and the offer of evidence shows responsibility. The request proposes a concrete new date, which makes it easy for the lecturer to answer yes or no. The acknowledgement of course policy shows respect for the lecturer's position. The closing is polite and standard.

Tone in academic email depends on several choices. Indirect forms such as "Would it be possible..." and "I was wondering if..." soften requests. Modal verbs like "could" sound more polite than "can." Contractions, emojis, and abbreviations like "u" or "asap" are usually inappropriate in a first contact. At the same time, students should avoid being excessively formal or apologetic; three sentences of apology make an email longer without making it more effective. The ideal tone is respectful, clear, and efficient. In general, a student email should be readable in under thirty seconds and should make the requested action obvious.`,
    },
    genreMoves: [
      { move: "Informative subject line", signal: "Purpose + course code + ID", purpose: "Lets the recipient identify and prioritise the email" },
      { move: "Greeting and identification", signal: "Dear Dr/Professor + surname; I am a student in...", purpose: "Shows respect and gives context immediately" },
      { move: "State purpose", signal: "I am writing to ask whether...", purpose: "Makes the request clear in the first lines" },
      { move: "Brief reason and concrete request", signal: "Unfortunately, ... Would it be possible to... by [date]?", purpose: "Justifies the request and makes it easy to answer" },
      { move: "Polite close", signal: "Thank you for considering... Kind regards, [full name]", purpose: "Ends professionally and identifies the sender" },
    ],
    teach: [
      "Write a subject line that could be understood without opening the email: purpose + course + identifier.",
      "Use a title and surname (Dear Dr Rahman, Dear Professor Lee) unless the lecturer has invited you to use their first name.",
      "State your purpose in the first two sentences. Lecturers should not have to read a paragraph of background to find the request.",
      "Make requests answerable: propose a specific date, time, or option rather than 'Can you help me?'",
      "Soften with indirect forms (Would it be possible..., I was wondering whether...) but do not over-apologise.",
      "Avoid text-message features: lower-case 'i', 'u', 'pls', emojis, multiple exclamation marks.",
      "Check that the request is appropriate. Do not ask a lecturer for information easily found in the course handbook.",
    ],
    keyLanguage: [
      { phrase: "I am writing to ask whether...", meaning: "States the purpose of the email", academicUse: "First or second sentence of a request email", weakAlternative: "I want to ask you..." },
      { phrase: "Would it be possible to...?", meaning: "Polite request", academicUse: "Asking for an extension, meeting, or resource", weakAlternative: "Can you give me...?" },
      { phrase: "I was wondering if you might...", meaning: "Very polite, indirect request", academicUse: "Asking for a favour such as feedback or a reference", weakAlternative: "Please do..." },
      { phrase: "Unfortunately, ...", meaning: "Introduces a problem or reason", academicUse: "Giving a brief, factual reason", weakAlternative: "Sorry sorry, I had big problems..." },
      { phrase: "I understand if this is not possible.", meaning: "Acknowledges the recipient's position", academicUse: "Shows respect for policy and avoids sounding demanding", weakAlternative: "I need this today." },
      { phrase: "Thank you for considering my request.", meaning: "Polite closing sentence", academicUse: "Final line before the sign-off", weakAlternative: "Thx!" },
      { phrase: "Kind regards, / Best regards,", meaning: "Standard sign-off", academicUse: "Closing a semi-formal academic email", weakAlternative: "Bye / Cheers" },
    ],
    seminarPrompts: [
      "Email norms vary between countries and universities. What expectations about addressing teachers did you bring from previous schooling?",
      "When is it better to visit office hours than to send an email?",
      "Can an email be too polite? What happens to clarity when a writer adds many apologies and softeners?",
    ],
    productionBrief: {
      task: "Write an email to your seminar tutor asking for a 15-minute meeting to discuss feedback on your last paragraph. Propose two possible times and explain briefly what you want to discuss.",
      timeMinutes: 15,
      wordOrSpeakTarget: "90-130 words (including subject line)",
      successCriteria: [
        "Subject line states purpose and course",
        "Appropriate greeting, identification, and sign-off with full name",
        "Purpose stated within the first two sentences",
        "Request is concrete (two proposed times) and politely phrased",
        "Tone is respectful and efficient: no text-speak, no excessive apology",
      ],
    },
    annotatedModel: {
      label: "Email requesting a meeting",
      text: `Subject: Meeting request: feedback on ENG104 cause-effect paragraph

Dear Dr Okafor,

I am a student in your Monday ENG104 seminar (Group B). I am writing to ask whether it would be possible to meet briefly to discuss your feedback on my cause-effect paragraph.

Your comments mentioned that my causal chain was unclear in the middle section. I have tried to revise it, but I am not sure whether my new version solves the problem, and I would value ten to fifteen minutes of your advice.

Would either Wednesday at 2 p.m. or Thursday at 11 a.m. be convenient? If neither time suits you, I would be happy to attend your regular office hours instead.

Thank you for your time.

Kind regards,
Daniel Mensah
Student ID: 22318`,
      annotations: [
        "Subject line gives purpose, course, and assignment so it can be prioritised without opening.",
        "Greeting uses title and surname; first sentence identifies the student and seminar group.",
        "Purpose appears in the second sentence using the indirect 'I am writing to ask whether...'.",
        "Second paragraph gives a specific reason linked to the feedback, showing the student has already tried to improve.",
        "Two concrete options plus an alternative make the request easy to answer; the sign-off includes full name and ID.",
      ],
    },
    pitfalls: [
      "Vague subject lines such as 'Question' or 'Help'",
      "Starting with 'Hey' or no greeting at all",
      "Burying the request at the end of a long explanation",
      "Demanding language ('I need this today') or text-message abbreviations",
    ],
    checks: [
      { question: "What information did the effective email's subject line include?", answer: "The purpose (extension request), the course and assignment (ENG104 paragraph portfolio), and the student ID." },
      { question: "Why does proposing a specific new date make a request more effective?", answer: "It makes the request concrete and easy to answer with yes or no, saving the lecturer time." },
      { question: "Rewrite more politely: 'Send me the reading list. I can't find it.'", answer: "Example: 'Would it be possible to send me the reading list? I have checked the course page but could not find it.'" },
      { question: "Write a subject line for an email asking to change seminar groups in ENG104.", answer: "Example: 'Request to change seminar group: ENG104 (Student ID 22145)'." },
      { question: "How would you adapt this email structure when writing to a possible employer about an internship?", answer: "Keep the informative subject line, formal greeting, early statement of purpose, brief relevant background, a concrete request (e.g. a call or application details), and a polite close with full name and contact details." },
    ],
    studyMinutes: 24,
  }),

  "Self-edit checklist: ESL error patterns": writingPack({
    lectureTitle: "Editing Your Own Writing: A Checklist for Common Learner Errors",
    learningOutcomes: [
      "Identify your most frequent personal error patterns using teacher feedback",
      "Apply a focused, multi-pass self-editing checklist to a paragraph",
      "Correct common B1-B2 errors in articles, agreement, tense, and sentence boundaries",
    ],
    whyItMatters:
      "Most learners make the same small set of errors repeatedly. Markers notice repeated errors more than occasional ones, and these errors can lower grades even when ideas are strong. A personal checklist turns vague 'check your grammar' advice into a practical routine.",
    preTask:
      "Look at feedback on two of your previous paragraphs. Count which error types appear most often. Write your top three.",
    input: {
      kind: "reading",
      title: "Why Reading Once Is Not Enough: Strategies for Self-Editing",
      text: `Many students finish a paragraph, read it once from start to finish, and decide it is correct. Unfortunately, this kind of reading rarely finds errors. When we read our own writing, our brain already knows what we meant, so it automatically fills gaps and corrects small mistakes without noticing them. Effective self-editing therefore requires deliberate strategies that make familiar text look unfamiliar.

The first strategy is to edit in separate passes. Instead of looking for every possible error at once, the writer reads the paragraph several times, each time with one focus. One pass might check only verbs: are tenses consistent, and do verbs agree with their subjects? Another pass might check only nouns: are articles used correctly, and are plural forms marked? A final pass might check sentence boundaries: does each sentence have a subject and a main verb, and are there run-on sentences joined only with commas? Research on proofreading suggests that narrowing attention in this way catches significantly more errors than general reading.

The second strategy is to know your own patterns. Learners of English do not all make the same mistakes. Error patterns often depend on the writer's first language. Speakers of languages without articles may omit "a" and "the." Speakers of languages without verb inflections may forget the "-s" on third-person verbs or the "-ed" on past forms. Others may transfer word order or use direct translations of fixed phrases. By reviewing teacher feedback over several assignments, students can identify their three or four most common errors and create a personal checklist. A personal checklist is more useful than a long generic list because it focuses effort where it is most needed.

The third strategy is to change the format. Reading the text aloud slows the reader down and often reveals missing words or awkward phrasing. Printing the paragraph or changing the font size can also help, because the text no longer looks exactly as it did during writing. Some writers read sentences in reverse order, from the last to the first, so that they focus on grammar rather than meaning.

The fourth strategy is to leave time. Even a short break of ten minutes allows the brain to forget some of the exact wording, making errors easier to see. In timed exams this is difficult, but writers can still reserve the last two or three minutes for a focused check of their personal error list.

It is also important to know what not to do during editing. Editing is not the time to rewrite the whole argument. If a writer starts changing ideas at the final stage, new errors are often introduced. Content revision should happen earlier; editing is for accuracy. Finally, students should be cautious with automatic grammar tools. They can catch some surface errors, but they also make incorrect suggestions and do not teach the writer to recognise patterns independently.`,
    },
    genreMoves: [
      { move: "Diagnose", signal: "Review past feedback; tally error types", purpose: "Identifies the writer's personal error patterns" },
      { move: "Pass 1: verbs", signal: "Check tense consistency and subject-verb agreement", purpose: "Catches the most frequent grammar errors" },
      { move: "Pass 2: nouns and articles", signal: "a/an/the/zero article; plural -s; countable vs uncountable", purpose: "Fixes noun phrase errors" },
      { move: "Pass 3: sentence boundaries", signal: "Subject + verb in every sentence; no comma splices or fragments", purpose: "Ensures sentences are complete and correctly joined" },
      { move: "Final read aloud", signal: "Slow reading aloud or reverse order", purpose: "Catches missing words and awkward phrasing" },
    ],
    teach: [
      "Your brain autocorrects your own writing. Make the text unfamiliar: read aloud, change font, or read sentence by sentence from the end.",
      "One pass, one focus. A verb-only pass finds more verb errors than a general read.",
      "Subject-verb agreement trap: find the real subject in long noun phrases. 'The number of students who use phones is rising' (subject = number).",
      "Article check: singular countable nouns almost always need a/an/the/my. 'Student needs support' → 'A student needs support' or 'Students need support'.",
      "Comma splice check: if you can put a full stop at a comma and both halves are full sentences, you need a full stop, semicolon, or conjunction.",
      "Uncountable academic nouns (research, evidence, information, advice, feedback) have no plural -s and take no 'a'.",
      "Editing is not revising. Do not add new ideas at the final stage; fix accuracy only.",
    ],
    keyLanguage: [
      { phrase: "research / evidence / information (uncountable)", meaning: "Nouns with no plural form", academicUse: "Reporting findings accurately", weakAlternative: "researches / evidences / informations" },
      { phrase: "The number of X is...", meaning: "Singular subject despite plural noun after 'of'", academicUse: "Describing quantities in data writing", weakAlternative: "The number of X are..." },
      { phrase: "A number of X are...", meaning: "Means 'several X'; plural verb", academicUse: "Reporting several cases", weakAlternative: "A number of X is..." },
      { phrase: "...; however, ...", meaning: "Joins two sentences with a contrast correctly", academicUse: "Avoiding comma splices with connectors", weakAlternative: "..., however ..." },
      { phrase: "Studies have shown that...", meaning: "Present perfect for research up to now", academicUse: "Summarising existing research", weakAlternative: "Studies showed that... (when meaning general findings)" },
      { phrase: "Each / Every student has...", meaning: "Singular verb after each/every", academicUse: "Making general statements about individuals", weakAlternative: "Every students have..." },
    ],
    seminarPrompts: [
      "Should grammar-checking software be allowed in language assessments? What are the risks for learners' development?",
      "Which of your errors do you think come from your first language, and which come from English itself being irregular?",
      "Is it better for teachers to correct every error or only patterns? Which helps you learn more?",
    ],
    productionBrief: {
      task: "Build a personal five-item editing checklist from your feedback. Then apply it to a paragraph you wrote earlier this course in three separate passes, recording every correction with the error type.",
      timeMinutes: 25,
      wordOrSpeakTarget: "Checklist (5 items) + corrected paragraph (100-130 words) + correction log",
      successCriteria: [
        "Checklist items are specific and based on the writer's actual feedback",
        "Evidence of separate passes (log shows corrections grouped by type)",
        "Corrections are accurate and do not introduce new errors",
        "Content is unchanged; edits focus on accuracy",
        "Brief reflection names the most frequent error found",
      ],
    },
    annotatedModel: {
      label: "Edited paragraph with correction log",
      text: `ORIGINAL: The number of student who use phone in class are increasing, this is a problem for teachers. Many research show that phone reduce concentration.

EDITED: The number of students who use phones in class is increasing, and this creates a problem for teachers. A growing body of research suggests that phones can reduce concentration, especially when notifications interrupt reading. For example, a student who checks messages during a lecture may miss a key definition and then struggle to follow the next section.

LOG:
1. student → students; phone → phones (plural after 'number of' / general reference)
2. are → is (subject = 'the number')
3. comma splice fixed with 'and this creates'
4. Many research → A growing body of research (uncountable noun)
5. phone reduce → phones can reduce (agreement + hedge)`,
      annotations: [
        "Pass 1 (nouns): plural forms added; 'research' treated as uncountable.",
        "Pass 2 (verbs): 'are' corrected to 'is' because the head noun is 'number'.",
        "Pass 3 (boundaries): the comma splice is repaired with a conjunction.",
        "The modal 'can' was added during editing to avoid overclaiming; no new ideas were introduced into the first two sentences.",
        "The log groups corrections by type, building awareness of personal patterns for next time.",
      ],
    },
    pitfalls: [
      "Reading once quickly and assuming the paragraph is correct",
      "Trying to check everything at the same time",
      "Rewriting ideas during editing and creating new errors",
      "Accepting every grammar-tool suggestion without understanding it",
    ],
    checks: [
      { question: "Why, according to the reading, is it hard to see errors in our own writing?", answer: "Because our brain knows what we meant and automatically fills gaps and corrects small mistakes without noticing them." },
      { question: "Name two ways to make your text look unfamiliar during editing.", answer: "Reading aloud, printing it, changing the font size, or reading sentences in reverse order (any two)." },
      { question: "Correct: 'The informations from the survey shows that every students need more support.'", answer: "'The information from the survey shows that every student needs more support.'" },
      { question: "Fix the comma splice: 'Many students work part-time, they have less time to study.'", answer: "'Many students work part-time, so they have less time to study.' or 'Many students work part-time; as a result, they have less time to study.'" },
      { question: "How could a personal error checklist help you in a non-writing context, such as preparing slides or a CV?", answer: "You can check slides or a CV for the same recurring errors (articles, plurals, tense consistency), which makes them look more professional and avoids repeated mistakes that readers notice quickly." },
    ],
    studyMinutes: 26,
  }),

  "Timed paragraph exam (120 words, 20 minutes)": writingPack({
    lectureTitle: "Exam Conditions: Planning, Writing and Checking a 120-Word Paragraph in 20 Minutes",
    learningOutcomes: [
      "Divide 20 minutes into planning, drafting, and checking stages",
      "Apply topic sentence, support, and concluding sentence skills under time pressure",
      "Use a final two-minute check focused on high-frequency errors",
    ],
    whyItMatters:
      "Exam writing tests whether you can use your paragraph skills automatically, without extra time to think. Students who write well at home often lose marks in exams because they skip planning, run out of time, or fail to check. A practised routine reduces panic and protects your score.",
    preTask:
      "Without looking at notes, write down the five parts of a strong academic paragraph you have studied this course. Time yourself: can you do it in 60 seconds?",
    input: {
      kind: "lecture_transcript",
      title: "Lecture Extract: Strategy for the Timed Paragraph",
      text: `Good morning, everyone. Today we are going to talk about something many of you have been asking about: how to manage a timed paragraph exam. You will have twenty minutes to write around one hundred and twenty words. That may sound like plenty of time. After all, one hundred and twenty words is only six or seven sentences. But in my experience, the most common problem in these exams is not language. It is time management.

Let me describe what usually goes wrong. Many students read the question and immediately start writing. After about eight minutes, they realise they have drifted away from the question, so they cross out half the paragraph and start again. Then they rush the second version and have no time to check it. The result is a paragraph that is shorter than required, less focused, and full of errors they could have caught.

So here is a routine I recommend. Divide the twenty minutes into three stages. The first stage is planning, about four minutes. Read the question twice. Underline the task verb and any limits. Brainstorm quickly for one minute, then choose your controlling idea and two supporting points. Write a one-line plan. If you do this well, the rest of the exam becomes much easier.

The second stage is drafting, about thirteen minutes. Begin with a clear topic sentence. Do not waste time on a dramatic opening; the examiner wants to know your point immediately. Then develop your two supports, each with a reason and an example or a brief piece of evidence. Finish with a concluding sentence that closes the loop. Aim for slightly more than the minimum, perhaps one hundred and twenty-five to one hundred and forty words, but do not go far over. Longer is not automatically better, and very long answers often contain more errors.

The third stage is checking, about three minutes. This is not the moment to rewrite your ideas. Instead, run through a short personal checklist. Check verb agreement. Check articles and plurals. Check that every sentence has a subject and a main verb and that you have not joined sentences with only a comma. Finally, count your words roughly by counting lines and multiplying by your average words per line.

A few additional tips. First, write the time for each stage at the top of your paper, for example "start drafting by ten past" and "start checking by twenty-seven past." Second, if you feel stuck while planning, choose the idea you have the best example for, not the idea that sounds most impressive. Third, if you make a mistake while drafting, cross it out neatly with a single line rather than spending time erasing.

Remember that examiners usually assess four areas: how well you answer the task, how well your paragraph is organised, the range and accuracy of your vocabulary, and the range and accuracy of your grammar. A planned, checked paragraph with simple but accurate language will often score higher than an ambitious paragraph that runs out of time.`,
    },
    genreMoves: [
      { move: "Decode and plan (4 min)", signal: "Underline task verb; one-line plan", purpose: "Secures task achievement before writing" },
      { move: "Topic sentence", signal: "Direct claim answering the question", purpose: "Shows the examiner your point immediately" },
      { move: "Two developed supports", signal: "Reason + example/evidence for each", purpose: "Provides depth within the word limit" },
      { move: "Concluding sentence", signal: "In short, / Overall, / therefore", purpose: "Closes the loop and completes the structure" },
      { move: "Targeted check (3 min)", signal: "Personal checklist: agreement, articles, boundaries", purpose: "Removes high-frequency errors" },
    ],
    teach: [
      "Write stage deadlines on your paper before starting: planning ends at minute 4, drafting at minute 17.",
      "The topic sentence should answer the question directly using the question's key words, adjusted to your own phrasing.",
      "Two supports developed with reasons and examples beat four undeveloped supports in a 120-word task.",
      "Aim for 125-140 words. Far below the limit risks penalties for task achievement; far above usually adds errors.",
      "Estimate word count by counting words in three lines, averaging, and multiplying by the number of lines.",
      "Use your safest structures under pressure. Exams reward accuracy; experiment with new grammar in homework, not in the exam.",
      "If stuck, pick the idea with the clearest example. Concrete examples are faster to write than abstract arguments.",
    ],
    keyLanguage: [
      { phrase: "One major advantage/disadvantage of X is...", meaning: "Direct topic sentence frame", academicUse: "Quick, accurate opening for opinion or explanation prompts", weakAlternative: "Nowadays, X is a very hot topic in society." },
      { phrase: "The main reason for this is that...", meaning: "Introduces the first support", academicUse: "Moves directly into development", weakAlternative: "There are many reasons..." },
      { phrase: "A clear example of this is...", meaning: "Introduces an example", academicUse: "Fast, reliable example frame", weakAlternative: "Like for example..." },
      { phrase: "Another important factor is...", meaning: "Introduces the second support", academicUse: "Signals the second developed point", weakAlternative: "Second thing is..." },
      { phrase: "For these reasons, ...", meaning: "Signals conclusion", academicUse: "Efficient concluding sentence opener", weakAlternative: "In conclusion I want to say that..." },
      { phrase: "It can therefore be argued that...", meaning: "Formal conclusion with mild hedging", academicUse: "Closing a paragraph with a balanced claim", weakAlternative: "So it is 100% true that..." },
    ],
    seminarPrompts: [
      "Are timed writing exams a fair measure of academic writing ability? What do they test well, and what do they miss?",
      "What strategies help you manage anxiety in timed tasks? Share one that works for you.",
      "If you had to choose between finishing a paragraph with errors and leaving it unfinished but accurate, which would you choose and why?",
    ],
    productionBrief: {
      task: "Exam simulation. Prompt: 'Explain one way universities can help international students adapt to a new academic culture.' Write a paragraph under exam conditions. Record the time you finish each stage.",
      timeMinutes: 20,
      wordOrSpeakTarget: "120-140 words",
      successCriteria: [
        "Task achievement: answers the exact question with one clear way",
        "Organisation: topic sentence, two developed supports, concluding sentence",
        "Vocabulary: appropriate academic word choice with few repetitions",
        "Grammar: mostly accurate with no sentence-boundary errors",
        "Process: evidence of a plan and stage times recorded",
      ],
    },
    annotatedModel: {
      label: "Exam paragraph (130 words): supporting international students",
      text: `One effective way universities can help international students adapt is by offering workshops on local academic expectations. Many international students come from systems where memorising lecture content is the main route to success. The main reason these workshops help is that they make unwritten rules visible, such as the expectation to question sources or participate in seminars. A clear example is a short session on paraphrasing and citation, which can prevent accidental plagiarism in a student's first assignment. Another important factor is confidence. When students understand what tutors expect, they are more likely to speak in class and ask for help early instead of waiting until problems become serious. For these reasons, academic culture workshops in the first weeks of term can make the transition smoother and support stronger results from the start.`,
      annotations: [
        "Plan used: explain / one way → workshops → (1) make rules visible + paraphrasing example, (2) confidence → result.",
        "Topic sentence uses key words from the prompt ('help international students adapt') with a specific answer.",
        "Support 1: reason ('make unwritten rules visible') plus a concrete example (paraphrasing session).",
        "Support 2: 'Another important factor' signals confidence; the effect on behaviour is explained.",
        "'For these reasons' closes the loop. Structures are simple and accurate, suited to exam pressure.",
      ],
    },
    pitfalls: [
      "Starting to write immediately without decoding the question",
      "Spending too long on an elaborate first sentence",
      "Writing far more than required and running out of checking time",
      "Using checking time to change ideas rather than fix accuracy",
    ],
    checks: [
      { question: "How does the lecturer recommend dividing the 20 minutes?", answer: "About 4 minutes planning, 13 minutes drafting, and 3 minutes checking." },
      { question: "What four areas do examiners usually assess, according to the lecture?", answer: "Task achievement, organisation, vocabulary range and accuracy, and grammar range and accuracy." },
      { question: "You have 3 minutes left and notice your second support has no example. What should you do?", answer: "Add one short, simple example sentence if it can be done accurately, then use remaining time to check agreement, articles and sentence boundaries; do not rewrite the whole paragraph." },
      { question: "Your average line has 11 words and you have written 10 lines. Is your answer within the 120-140 target?", answer: "Yes, approximately 110 words. It is slightly below the target, so one more developed sentence would help if time allows." },
      { question: "How could the plan-draft-check routine help in a timed spoken exam or a job application with a time limit?", answer: "Spending a short time planning the main point and examples, delivering it clearly, and leaving a moment to review or summarise prevents rambling and reduces errors under pressure." },
    ],
    studyMinutes: 26,
  }),
};
