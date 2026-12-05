import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG203_PACKS_B: Record<string, DeepWritingPack> = {
  "Writing a short data-description report": writingPack({
    lectureTitle: "Describing Data: Overview, Key Features and Selective Detail",
    learningOutcomes: [
      "Structure a short data report with introduction, overview and detailed paragraphs",
      "Select and group the most significant features rather than describing every figure",
      "Report data accurately and objectively without unsupported interpretation",
    ],
    whyItMatters:
      "Charts and tables appear in reports, research papers and exams across disciplines. Readers need writers to tell them what is important in the data. The most common weakness in data writing is listing every number without an overview, which leaves the reader to do the analysis.",
    preTask:
      "Look at a simple table showing how students at one university travelled to campus in 2015 and 2025 (bus, car, bicycle, walking). In one sentence, write the single most important change.",
    input: {
      kind: "model_analysis",
      title: "What Makes a Data Description Effective?",
      text: `A data-description report turns visual information into clear prose. Its purpose is not to repeat every number from a chart but to help the reader see the main patterns quickly and accurately. This analysis examines how an effective short report is organised, using an example based on a table showing how students at one university travelled to campus in 2015 and 2025.

The table showed four modes of transport: bus, car, bicycle, and walking. In 2015, 42 per cent of students travelled by bus, 30 per cent by car, 10 per cent by bicycle, and 18 per cent on foot. By 2025, bus use had risen to 48 per cent, car use had fallen to 16 per cent, cycling had more than doubled to 22 per cent, and walking had decreased slightly to 14 per cent.

An effective report begins with a brief introduction that paraphrases what the visual shows. Rather than copying the title, the writer might say: "The table compares the methods of transport used by students to travel to campus in 2015 and 2025." This sentence identifies the type of visual, the subject, and the time frame.

The next element is the overview, which many experienced writers consider the most important sentence in the report. The overview summarises the main trends without detailed figures. In this case: "Overall, car use declined sharply over the period, while bus travel and cycling became more popular, with the bus remaining the most common mode throughout." An overview like this allows a reader to understand the key message in a few seconds. Exam rubrics for data tasks frequently reward a clear overview, and reports without one are often placed in lower bands.

The detailed paragraphs then provide evidence for the overview, using selected figures. A key skill here is grouping. Instead of describing each transport mode in a separate sentence, the writer groups modes that changed in similar ways. One paragraph might cover the modes that increased, the bus and the bicycle, while another covers those that decreased, the car and walking. Within each paragraph, the writer selects the most significant figures, such as the start and end points and the size of the change, rather than every possible number.

Accuracy and objectivity are also essential. The writer should report what the data shows, not speculate about causes unless the task asks for this. A sentence such as "Car use fell because students care about the environment" introduces an explanation that the table cannot support. In contrast, "Car use fell from 30 per cent to 16 per cent" is a factual description. If writers wish to mention a possible reason, they should hedge it carefully and ensure the task allows it.

Finally, data reports often do not need a separate conclusion, especially when the overview has already summarised the main points. In longer reports, a brief closing sentence may restate the most significant change. The key principle throughout is that the writer acts as a guide, deciding what matters and presenting it so that the reader does not have to analyse the raw data alone.`,
    },
    genreMoves: [
      { move: "Introduce the visual", signal: "The table/graph compares/shows... in [place] between [years]", purpose: "Identifies subject, type of data, and time frame" },
      { move: "Give an overview", signal: "Overall, / In general, ... (no detailed figures)", purpose: "States the main trends or contrasts" },
      { move: "Detail group 1", signal: "Selected figures for items with similar patterns", purpose: "Provides evidence for one part of the overview" },
      { move: "Detail group 2", signal: "By contrast, / Meanwhile, ...", purpose: "Provides evidence for the contrasting pattern" },
    ],
    teach: [
      "Paraphrase the title in the introduction: change 'Percentage of students by transport mode' to 'The table compares how students travelled to campus'.",
      "The overview contains no numbers. It names the biggest changes, highest/lowest items, or overall direction.",
      "Group items by pattern (increased vs decreased, highest vs lowest) rather than describing them one by one.",
      "Select figures: start point, end point, and any striking peak or reversal. Not every number needs to appear.",
      "Use precise reference: 'per cent' for percentages, 'percentage points' for the difference between two percentages (30% → 16% is a fall of 14 percentage points).",
      "Do not explain causes unless the task asks. Descriptions should be verifiable from the visual.",
      "Use the past tense for completed periods ('rose in 2025') and the present for what the visual shows ('The table compares').",
    ],
    keyLanguage: [
      { phrase: "The table compares / The graph illustrates...", meaning: "Introduces the visual", academicUse: "First sentence of a data report", weakAlternative: "Here is a table about..." },
      { phrase: "Overall, ...", meaning: "Signals the overview", academicUse: "Summarising main trends without detail", weakAlternative: "In conclusion, (at the start)" },
      { phrase: "X accounted for Y per cent of...", meaning: "X was Y% of the total", academicUse: "Reporting proportions", weakAlternative: "X was having Y%" },
      { phrase: "rose / fell from X to Y", meaning: "Describes change with start and end points", academicUse: "Precise detail on trends", weakAlternative: "went up a lot" },
      { phrase: "more than doubled / nearly halved", meaning: "Describes proportional change", academicUse: "Highlighting the scale of change", weakAlternative: "became very big" },
      { phrase: "remained the most common...", meaning: "Stayed in first place", academicUse: "Describing stable rankings", weakAlternative: "was still number one" },
      { phrase: "By contrast, ...", meaning: "Introduces the opposite pattern", academicUse: "Moving between grouped paragraphs", weakAlternative: "But the other ones..." },
    ],
    seminarPrompts: [
      "Why might report writers be tempted to explain causes that the data does not show? What are the risks?",
      "Is it misleading to select only some figures? How can a writer select fairly?",
      "How could the same data be described in a way that supports two different arguments? What does this suggest about objectivity?",
    ],
    productionBrief: {
      task: "Describe a bar chart showing the percentage of first-year students using four types of study space (library, home, café, campus study rooms) in 2018 and 2024. Write an introduction, an overview, and two grouped detail paragraphs.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Introduction paraphrases the visual accurately",
        "Clear overview of main trends without detailed figures",
        "Items are grouped logically and supported with selected, accurate figures",
        "No unsupported speculation about causes",
        "Accurate use of trend and proportion language",
      ],
    },
    annotatedModel: {
      label: "Short data report: transport to campus",
      text: `The table compares the methods of transport used by students to travel to campus in 2015 and 2025.

Overall, car use declined sharply over the period, while bus travel and cycling became more popular. The bus remained the most common mode of transport in both years.

Bus use rose from 42 per cent of students in 2015 to 48 per cent in 2025, consolidating its position as the main form of transport. The most dramatic increase, however, was in cycling, which more than doubled from 10 per cent to 22 per cent, overtaking walking.

By contrast, the proportion of students who drove to campus nearly halved, falling from 30 per cent to 16 per cent, a drop of 14 percentage points. Walking also decreased, though only slightly, from 18 per cent to 14 per cent. As a result, walking became the least common option by 2025.`,
      annotations: [
        "The introduction paraphrases the visual, giving subject and time frame in one sentence.",
        "The overview identifies the main trends and the stable ranking without any numbers.",
        "Paragraph 2 groups the increases (bus, bicycle), using start and end figures and proportional language ('more than doubled').",
        "Paragraph 3 groups the decreases with 'By contrast'; 'percentage points' is used correctly for the difference.",
        "No causes are suggested; every statement can be verified from the table.",
      ],
    },
    pitfalls: [
      "Omitting the overview or including detailed figures in it",
      "Describing each item separately in the same order as the table",
      "Explaining causes the data does not show",
      "Confusing 'per cent' and 'percentage points'",
    ],
    checks: [
      { question: "What is the function of the overview in a data report?", answer: "To summarise the main trends or features without detailed figures, so the reader understands the key message quickly." },
      { question: "Why should writers group items rather than describe them one by one?", answer: "Grouping by pattern (e.g. increases vs decreases) shows the reader the relationships in the data and avoids a mechanical list." },
      { question: "A figure falls from 25% to 15%. Describe the change in two ways.", answer: "'It fell by 10 percentage points' and 'It decreased by 40 per cent' (or 'fell from 25% to 15%')." },
      { question: "Rewrite objectively: 'Students stopped walking because they are lazy now.'", answer: "'The proportion of students walking to campus decreased from 18% to 14%.'" },
      { question: "How could overview-then-detail structure improve a spoken update to a team or manager?", answer: "Starting with the main message (e.g. 'Sales rose overall, mainly online') before giving selected figures helps listeners grasp the point quickly and remember the key details." },
    ],
    studyMinutes: 26,
  }),

  "Language for trends and comparison": writingPack({
    lectureTitle: "Precise Language for Trends, Change and Comparison",
    learningOutcomes: [
      "Use verb and noun patterns to describe trends accurately (rose steadily / a steady rise)",
      "Describe the degree and speed of change with appropriate adjectives and adverbs",
      "Compare figures using comparatives, superlatives and proportional expressions",
    ],
    whyItMatters:
      "Data writing is judged heavily on lexical range and accuracy. Writers who repeat 'increase' and 'decrease' or misuse prepositions ('increased of 10%') lose marks even when their analysis is good. Precise trend language allows you to express not just direction but degree, speed and relationship.",
    preTask:
      "Write three different ways to express this change: 'The number of online students went from 2,000 to 5,000 between 2020 and 2024.'",
    input: {
      kind: "reading",
      title: "Beyond 'Go Up' and 'Go Down': The Grammar and Vocabulary of Change",
      text: `Describing trends is a specialised language skill. Writers need to express several kinds of information at once: the direction of change, its size, its speed, the time period, and the relationship between different data sets. Developing a range of precise expressions allows writers to convey these details clearly and avoid repetition.

Direction is the most basic element. For upward movement, common verbs include "rise," "increase," "grow," and "climb." For downward movement, writers use "fall," "decrease," "decline," and "drop." When figures stay the same, they "remain stable," "level off," or "plateau." Some movement is irregular, in which case figures "fluctuate." It is important to know which verbs are regular and which are irregular: "rise, rose, risen" and "fall, fell, fallen" are frequent sources of error.

Degree and speed are expressed through adverbs and adjectives. Adverbs modify verbs: "Enrolment rose sharply." Adjectives modify nouns: "There was a sharp rise in enrolment." Writers can therefore use two structures for the same idea. The verb structure is often more direct, while the noun structure allows more information to be packed into a phrase and can add variety. Words for large changes include "sharply," "dramatically," "significantly," and "substantially." For moderate changes, writers use "steadily," "moderately," or "gradually." Small changes are "slight" or "marginal." Speed can be described with "rapidly" or "slowly." These words should be chosen carefully; describing a change of one percentage point as "dramatic" is inaccurate and undermines credibility.

Prepositions carry precise meanings in trend language. "Rose to 40 per cent" gives the end point. "Rose by 10 percentage points" gives the size of the change. "Rose from 30 to 40 per cent" gives the start and end. With nouns, writers say "an increase of 10 per cent" for the amount and "an increase in enrolment" for the thing that increased. Confusing these patterns, such as "an increase of enrolment" or "increased of 10 per cent," is one of the most common errors in student data writing.

Comparison requires another set of tools. Comparatives and superlatives are basic: "higher than," "the lowest." Writers can add precision with modifiers: "slightly higher," "considerably lower," "by far the highest." Proportional expressions are also useful: "twice as many," "three times higher," "half as much." Linkers such as "whereas," "while," and "compared with" allow two figures to be contrasted in a single sentence: "Online enrolment doubled, whereas on-campus numbers remained stable."

Finally, writers should approximate when exact figures are not important. Expressions such as "just under a third," "roughly half," and "approximately 20 per cent" help readers grasp proportions quickly. Approximation is especially useful in the overview, where the focus is on the general picture. In the detailed section, more exact figures are appropriate. Using a mixture of exact and approximate language, verb and noun structures, and carefully chosen adverbs creates data writing that is both accurate and readable.`,
    },
    genreMoves: [
      { move: "State direction", signal: "rose / fell / remained stable / fluctuated", purpose: "Shows which way the data moved" },
      { move: "Specify degree and speed", signal: "sharply, steadily, slightly / a sharp rise", purpose: "Shows how much and how fast" },
      { move: "Anchor with figures", signal: "from X to Y / by X / to Y / peaked at", purpose: "Provides precise evidence" },
      { move: "Compare data sets", signal: "whereas / twice as many / considerably higher than", purpose: "Shows relationships between items" },
      { move: "Approximate for overview", signal: "roughly half / just under a third", purpose: "Helps the reader grasp proportions quickly" },
    ],
    teach: [
      "Two structures for one idea: 'Enrolment rose sharply' (verb + adverb) and 'There was a sharp rise in enrolment' (adjective + noun). Alternate for variety.",
      "Prepositions are meaning: 'to' = end point; 'by' = size of change; 'from... to' = start and end; 'of' = amount after a noun; 'in' = what changed after a noun.",
      "Match intensity to data. Reserve 'dramatic' and 'sharp' for large changes; use 'slight' and 'marginal' for small ones.",
      "'Peak' and 'reach a low' describe highest and lowest points: 'Applications peaked at 8,000 in 2022.'",
      "Proportional comparison: 'twice as many students as', 'three times higher than'. Note 'as... as' with 'twice'.",
      "Avoid 'the number of students increased' when the data is a percentage; say 'the proportion/percentage of students increased'.",
      "Use approximation phrases in the overview and precise figures in details.",
    ],
    keyLanguage: [
      { phrase: "rose sharply / a sharp rise in", meaning: "Large, fast increase (verb/noun forms)", academicUse: "Describing significant growth", weakAlternative: "went up very much" },
      { phrase: "declined steadily / a steady decline in", meaning: "Consistent decrease over time", academicUse: "Describing gradual downward trends", weakAlternative: "went down slowly slowly" },
      { phrase: "levelled off at", meaning: "Stopped changing and became stable", academicUse: "Describing a plateau after change", weakAlternative: "stopped going" },
      { phrase: "peaked at X in [year]", meaning: "Reached its highest point", academicUse: "Highlighting maximum values", weakAlternative: "was the most high" },
      { phrase: "an increase of X% in Y", meaning: "Amount (of) and subject (in) of change", academicUse: "Noun-based trend sentences", weakAlternative: "an increase of Y" },
      { phrase: "twice as many X as Y", meaning: "Proportional comparison", academicUse: "Comparing quantities precisely", weakAlternative: "two times more many" },
      { phrase: "just under / roughly / approximately", meaning: "Approximation", academicUse: "Summarising proportions in overviews", weakAlternative: "about about" },
    ],
    seminarPrompts: [
      "How can word choice ('surged' vs 'rose') influence how readers interpret neutral data? Is this a problem in news reporting?",
      "When is approximation more honest than precision, and when is it less honest?",
      "Why do you think prepositions in trend language cause so many errors for learners?",
    ],
    productionBrief: {
      task: "Write a paragraph describing a line graph of applications to three university faculties (Engineering, Arts, Business) from 2016 to 2024. Use at least two verb-based and two noun-based trend structures, one proportional comparison, and one approximation.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Direction, degree and speed of change are described precisely",
        "Prepositions (to/by/from/of/in) are used accurately",
        "Range: both verb and noun structures, without repetition",
        "At least one accurate proportional comparison",
        "Intensity words match the actual size of changes",
      ],
    },
    annotatedModel: {
      label: "Trend paragraph: online and on-campus enrolment",
      text: `Between 2016 and 2024, enrolment in online degree programmes rose dramatically, whereas on-campus enrolment remained relatively stable. Online numbers grew steadily from roughly 2,000 students in 2016 to around 3,500 in 2019, before a sharp rise in 2020 took the figure to just over 6,000. After this peak, enrolment fell slightly to 5,400 in 2021 and then levelled off at approximately that level. On-campus enrolment, by contrast, fluctuated between 11,000 and 12,000 throughout the period, with a marginal decline of about 4 per cent overall. By 2024, there were almost half as many online students as on-campus students, compared with fewer than one in five in 2016. This represents a substantial shift in the composition of the student body, even though total on-campus numbers changed little.`,
      annotations: [
        "Opening sentence contrasts the two main trends using 'whereas' and intensity words matched to the data.",
        "Verb structures ('grew steadily', 'fell slightly', 'levelled off at') vary with noun structures ('a sharp rise in', 'a marginal decline of').",
        "Prepositions mark precise meaning: 'from... to', 'took the figure to', 'a decline of 4 per cent'.",
        "'Almost half as many... as' gives a proportional comparison; 'fewer than one in five' approximates.",
        "The final sentence interprets the significance of the trend without speculating about causes.",
      ],
    },
    pitfalls: [
      "Using 'increase of' and 'increase in' interchangeably",
      "Describing a tiny change as 'dramatic'",
      "Writing 'two times more' instead of 'twice as many... as'",
      "Irregular verb errors ('rised', 'falled')",
    ],
    checks: [
      { question: "What is the difference between 'rose to 40%' and 'rose by 40%'?", answer: "'To' gives the end point (the figure became 40%); 'by' gives the size of the change (it increased by 40%)." },
      { question: "Give the noun-structure equivalent of 'Prices fell slightly.'", answer: "'There was a slight fall in prices.'" },
      { question: "Correct: 'There was an increase of students of 15% in 2022.'", answer: "'There was an increase of 15% in the number of students in 2022.'" },
      { question: "Engineering had 4,000 applicants and Arts had 2,000. Compare them proportionally.", answer: "'Engineering attracted twice as many applicants as Arts.'" },
      { question: "How might precise trend language help you explain your own progress in a learning journal or performance review?", answer: "Describing change accurately (e.g. 'my writing scores rose steadily from 5.5 to 6.5, with a slight dip in week 6') gives a clear, credible picture of progress rather than vague claims like 'I improved a lot'." },
    ],
    studyMinutes: 25,
  }),

  "Definitions: formal vs everyday wording": writingPack({
    lectureTitle: "Defining Key Terms: From Everyday Meaning to Formal Definition",
    learningOutcomes: [
      "Construct formal definitions using term, class and distinguishing features",
      "Distinguish everyday meanings of words from their specialised academic uses",
      "Integrate extended and stipulative definitions into academic paragraphs",
    ],
    whyItMatters:
      "Many words used in academic writing (stress, culture, literacy, development) have everyday meanings that are vague or different from their disciplinary meanings. Defining key terms shows precision, prevents misunderstanding, and signals that you understand the concepts you are discussing.",
    preTask:
      "Write a one-sentence definition of 'motivation' as you would explain it to a friend. Then try to write a more formal version for an essay.",
    input: {
      kind: "reading",
      title: "Saying Exactly What You Mean: Definitions in Academic Writing",
      text: `In everyday conversation, we rarely define the words we use. If someone says they are "stressed," we assume we understand. In academic writing, however, precision matters. A researcher studying stress may mean a specific physiological response, a psychological state measured by a questionnaire, or a set of external pressures. Without a definition, readers may interpret the term differently from the writer, and the argument becomes unclear.

The most common type of academic definition is the formal definition, which follows a three-part pattern: term, class, and distinguishing features. The term is the word being defined. The class is the general category it belongs to. The distinguishing features are the characteristics that separate it from other members of that class. Consider this definition: "Extensive reading is an approach to language learning in which learners read large quantities of relatively easy material for general understanding and enjoyment." The term is "extensive reading," the class is "an approach to language learning," and the distinguishing features are reading large quantities of easy material for understanding and enjoyment. These features separate extensive reading from intensive reading, which involves close study of shorter, more difficult texts.

Choosing the right class is important. A class that is too broad, such as "Extensive reading is a thing that learners do," gives the reader almost no information. A class that is too narrow may exclude legitimate examples. Formal definitions often use relative clauses, beginning with "which," "in which," or "that," to add distinguishing features efficiently.

The contrast between everyday and formal wording is also significant. Everyday definitions often use personal language, vague words, and examples instead of features: "Extensive reading is when you read lots of books you like." This may communicate the general idea, but it lacks the precision required in academic writing. Formal definitions avoid "when" and "where" constructions, prefer nouns of category over personal pronouns, and choose specific vocabulary. "Lots of books you like" becomes "large quantities of material selected by learners for interest."

Beyond the single-sentence formal definition, academic writers use two other types. An extended definition develops a term over several sentences or a paragraph. It may include examples, comparisons, the term's origin, or what the term does not mean. Extended definitions are useful for complex or contested concepts, such as "academic literacy" or "sustainability." A stipulative definition states how the writer will use a term in a particular text, especially when the term has several possible meanings: "In this essay, 'international student' refers to any student who has moved to another country primarily for the purpose of tertiary study." Stipulative definitions are common in research, where precise boundaries affect data collection and interpretation.

Finally, writers should cite definitions taken from sources. If you use a definition from a dictionary of linguistics or a well-known researcher, acknowledge it. Writers can also compare competing definitions, which shows awareness that key concepts are debated. Defining terms is therefore not just a technical step but an opportunity to demonstrate understanding.`,
    },
    genreMoves: [
      { move: "Name the term", signal: "X is / X refers to / X can be defined as", purpose: "Identifies what is being defined" },
      { move: "Assign the class", signal: "a process / an approach / a condition / a type of...", purpose: "Places the term in a general category" },
      { move: "State distinguishing features", signal: "which / in which / that / characterised by", purpose: "Separates the term from similar concepts" },
      { move: "Extend or stipulate", signal: "For example, / Unlike X, / In this essay, X refers to...", purpose: "Clarifies scope and use in the specific text" },
    ],
    teach: [
      "Formal definition formula: term + class + distinguishing features. 'A seminar (term) is a teaching session (class) in which a small group discusses a topic with a tutor (features).'",
      "Avoid 'X is when...' and 'X is where...'. Replace with a class noun: 'X is a situation in which...' or 'X is a process by which...'.",
      "Choose a class at the right level: not 'a thing' (too broad), not 'a Tuesday activity' (too narrow).",
      "Use 'refers to' or 'can be defined as' for terms with debated meanings; use 'is' for straightforward technical terms.",
      "Contrast with a neighbouring term to sharpen a definition: 'Unlike intensive reading, extensive reading...'.",
      "Use stipulative definitions ('In this essay, X refers to...') whenever a term could be read in more than one way.",
      "Cite definitions taken from sources, and where useful, note that definitions differ between writers.",
    ],
    keyLanguage: [
      { phrase: "X can be defined as...", meaning: "Introduces a formal definition", academicUse: "Defining contested or technical terms", weakAlternative: "X means like..." },
      { phrase: "X refers to...", meaning: "States what a term denotes", academicUse: "Neutral definition of a concept", weakAlternative: "X is when..." },
      { phrase: "a process by which...", meaning: "Class + feature for processes", academicUse: "Defining actions or sequences", weakAlternative: "the thing that happens when..." },
      { phrase: "characterised by...", meaning: "Introduces distinguishing features", academicUse: "Adding key features to a definition", weakAlternative: "and it has..." },
      { phrase: "In this essay, X is used to mean...", meaning: "Stipulative definition", academicUse: "Setting boundaries for a term in your text", weakAlternative: "(no definition given)" },
      { phrase: "Unlike Y, X...", meaning: "Distinguishes from a related term", academicUse: "Extended definitions by contrast", weakAlternative: "X is different from Y." },
    ],
    seminarPrompts: [
      "Choose a term used in the news (e.g. 'digital native', 'work-life balance'). How would its everyday meaning differ from a formal definition?",
      "Can definitions be biased? Think about how terms like 'developed country' or 'native speaker' are defined.",
      "When should a writer use a dictionary definition, and when should they use a disciplinary source?",
    ],
    productionBrief: {
      task: "Write an extended definition paragraph of a term from your field or from education (e.g. 'academic literacy', 'blended learning', 'learner autonomy'). Begin with a formal definition, then extend it with a contrast, an example, and a stipulative note on how you will use the term.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Opening formal definition includes term, appropriate class and distinguishing features",
        "Extension includes at least a contrast and an example",
        "A stipulative statement clarifies use in the writer's text",
        "Formal register throughout (no 'X is when...')",
        "Any source definition is cited",
      ],
    },
    annotatedModel: {
      label: "Extended definition: blended learning",
      text: `Blended learning can be defined as an approach to course design in which face-to-face teaching is systematically combined with online activities, so that each mode performs a distinct role. In a typical blended course, students might watch short recorded explanations online before attending seminars that focus on discussion and problem-solving. Unlike fully online learning, blended learning retains regular in-person contact; unlike traditional teaching that simply posts slides on a website, it requires the online component to be planned as an essential part of the course. The term is therefore broader than "using technology in class" but narrower than "distance education." Definitions vary in how much online work is required, and some researchers specify a minimum proportion. In this essay, blended learning refers to any undergraduate course in which at least a quarter of scheduled learning activities take place online.`,
      annotations: [
        "Sentence 1 is a formal definition: term (blended learning), class (an approach to course design), features (systematic combination, distinct roles).",
        "The example makes the abstract definition concrete.",
        "Two 'Unlike' contrasts separate the term from neighbouring concepts on both sides.",
        "The writer notes that definitions vary, showing awareness of debate.",
        "The stipulative final sentence sets a precise boundary for the essay.",
      ],
    },
    pitfalls: [
      "Defining with 'X is when...' or 'X is where...'",
      "Choosing a class that is too vague ('a thing', 'something')",
      "Using an everyday dictionary definition for a technical concept",
      "Failing to stipulate meaning for ambiguous key terms",
    ],
    checks: [
      { question: "What are the three parts of a formal definition?", answer: "Term, class, and distinguishing features." },
      { question: "What is a stipulative definition?", answer: "A statement of how the writer will use a term in a particular text, especially when it has several possible meanings." },
      { question: "Make this formal: 'Plagiarism is when you take someone's stuff and say it's yours.'", answer: "Example: 'Plagiarism is a form of academic misconduct in which another person's words, ideas or work are presented as one's own without acknowledgement.'" },
      { question: "Identify the class in: 'Code-switching is a linguistic practice in which bilingual speakers alternate between languages within a conversation.'", answer: "'A linguistic practice.'" },
      { question: "Why might clear definitions be important in a workplace contract or policy document?", answer: "Because ambiguous terms (e.g. 'full-time', 'remote work') can lead to disputes; defining them precisely ensures everyone shares the same understanding of rights and obligations." },
    ],
    studyMinutes: 25,
  }),

  "Drafting then revising content (v1 to v2)": writingPack({
    lectureTitle: "Revision Is Rethinking: Moving from Draft 1 to Draft 2",
    learningOutcomes: [
      "Distinguish content revision from sentence-level editing",
      "Evaluate a first draft against the question, thesis and paragraph purpose",
      "Make substantive revisions: adding, cutting, reordering and clarifying content",
    ],
    whyItMatters:
      "Many students treat revision as correcting grammar. Yet the biggest improvements between drafts come from changes to content and organisation: a clearer thesis, better evidence, a more logical order. Learning to revise substantively is what turns an adequate first draft into a strong final piece.",
    preTask:
      "Think about the last piece of writing you revised. What kinds of changes did you make? Sort them into 'ideas/organisation' and 'grammar/spelling'.",
    input: {
      kind: "reading",
      title: "What Expert Writers Do Between Drafts",
      text: `Research comparing novice and expert writers has found a striking difference in how they revise. When novice writers revise, they mostly change individual words, correct spelling, and fix grammar. Expert writers, by contrast, make larger changes to content and structure: they rewrite their thesis, reorganise paragraphs, add new evidence, and delete sections that no longer fit. In other words, experts treat revision as rethinking, while novices treat it as tidying.

This difference matters because the most serious weaknesses in academic writing are usually not grammatical. A paragraph with perfect grammar can still fail to answer the question, rest on weak evidence, or repeat a point already made. These are content problems, and they can only be solved through content revision. Editing for accuracy is important, but it should come at the end of the process. Polishing sentences that may later be deleted is a waste of time.

Effective content revision begins with distance. After finishing a first draft, writers benefit from leaving it for a period, ideally a day, before rereading. This allows them to read more like an outside reader and less like the person who wrote it. During the reread, the writer asks large questions first. Does the draft answer the question that was set? Is the thesis clear, and does it reflect what the essay actually argues? First drafts often end with a clearer position than they began with, because writing helps writers think. In such cases, the thesis in the introduction may need to be rewritten to match the conclusion.

Next, the writer examines each paragraph's purpose. A useful technique is reverse outlining: after drafting, the writer summarises each paragraph in a single phrase in the margin. The resulting outline reveals problems that are hard to see in full text. Two paragraphs may turn out to make the same point. One paragraph may contain two unrelated points. The order may not build logically. Once these problems are visible, the writer can decide to merge, split, reorder, or delete paragraphs.

The writer then checks the evidence. Is each claim supported? Is the evidence relevant and explained, or simply placed in the paragraph? Weak or missing evidence may require returning to sources. Similarly, the writer checks whether an obvious counterargument has been ignored.

Feedback from others is particularly valuable at this stage. A tutor or peer can identify gaps that the writer cannot see, such as assumptions that seem obvious to the writer but are unclear to the reader. However, writers should evaluate feedback rather than accept every suggestion automatically. The final decisions remain the writer's responsibility.

Only after these content decisions are made should the writer move to sentence-level editing. At this point, the structure is stable, so time spent on accuracy and style will not be wasted. A typical revision process might therefore involve three passes: one for argument and structure, one for evidence and paragraph development, and a final one for language and conventions.`,
    },
    genreMoves: [
      { move: "Re-read with distance", signal: "Time gap; read as an outside reader", purpose: "Allows objective evaluation of the draft" },
      { move: "Check global fit", signal: "Question ↔ thesis ↔ conclusion alignment", purpose: "Ensures the draft answers the question consistently" },
      { move: "Reverse outline", signal: "One-phrase summary per paragraph", purpose: "Reveals repetition, gaps and order problems" },
      { move: "Revise content", signal: "Add, cut, merge, split, reorder", purpose: "Makes substantive improvements" },
      { move: "Edit language last", signal: "Accuracy and style pass after structure is stable", purpose: "Avoids polishing text that will be removed" },
    ],
    teach: [
      "Revision order: global (thesis, structure) → paragraph (evidence, development) → sentence (language). Do not reverse it.",
      "Compare your introduction's thesis with your conclusion. If they differ, your thinking developed; rewrite the thesis to match.",
      "Reverse outline: write a 3-6 word summary of each paragraph's point. If two summaries are the same, merge; if one needs two phrases, split.",
      "Ask 'So what?' after each paragraph. If the paragraph does not advance the argument, cut or refocus it.",
      "Check each claim for evidence and each piece of evidence for explanation; add warrants where missing.",
      "Treat feedback as data. Decide which suggestions serve your argument; record why you accepted or rejected each.",
      "Keep v1. Comparing versions shows progress and lets you restore deleted material if needed.",
    ],
    keyLanguage: [
      { phrase: "This essay argues that...", meaning: "Revised, explicit thesis statement", academicUse: "Clarifying the position in v2", weakAlternative: "This essay will look at some ideas about..." },
      { phrase: "A further consideration is...", meaning: "Adds a missing point", academicUse: "Introducing content added during revision", weakAlternative: "Also another thing I forgot..." },
      { phrase: "This is significant because...", meaning: "Explains importance of evidence", academicUse: "Adding warrants to undeveloped evidence", weakAlternative: "This is interesting." },
      { phrase: "Admittedly, ...", meaning: "Acknowledges a counterpoint", academicUse: "Adding a missing counterargument in revision", weakAlternative: "Some people may not agree." },
      { phrase: "More specifically, ...", meaning: "Narrows a vague claim", academicUse: "Clarifying overly general statements", weakAlternative: "I mean..." },
      { phrase: "Taken together, these points suggest...", meaning: "Synthesises paragraph content", academicUse: "Strengthening revised conclusions", weakAlternative: "So all of this is good." },
    ],
    seminarPrompts: [
      "Why do you think novice writers focus on grammar during revision? What would help them shift focus?",
      "Is it possible to revise too much? How do you know when a draft is finished?",
      "How should a writer respond to feedback they disagree with?",
    ],
    productionBrief: {
      task: "Take a 250-word first draft you wrote earlier this course. Create a reverse outline, identify at least three content problems, and produce a revised v2. Submit v1, the reverse outline, v2, and a 60-80 word revision memo explaining your main changes.",
      timeMinutes: 30,
      wordOrSpeakTarget: "v2 of 250-280 words + revision memo of 60-80 words",
      successCriteria: [
        "Reverse outline accurately summarises each paragraph of v1",
        "At least three substantive content changes (not only grammar)",
        "Thesis and conclusion in v2 are aligned and clearer than in v1",
        "Revision memo explains and justifies the changes",
        "v2 is accurate at sentence level after the final editing pass",
      ],
    },
    annotatedModel: {
      label: "v1 → v2 introduction with revision memo",
      text: `V1: Social media is very popular with students. There are good and bad things about it. This essay will discuss social media and studying.

V2: Most university students use social media daily, often for several hours. While these platforms are frequently blamed for distraction, they also support academic collaboration through study groups and resource sharing. This essay argues that the effect of social media on learning depends less on the amount of time spent than on how students use it, and that universities should teach strategies for purposeful use rather than discourage it.

REVISION MEMO: My v1 conclusion argued that 'how' students use social media matters more than 'how much', but my v1 introduction did not say this. I rewrote the thesis to match. I added context with a specific claim and introduced the counterpoint (distraction) so the essay's balance is clear from the start.`,
      annotations: [
        "V1 has no clear position; 'good and bad things' and 'will discuss' signal an undeveloped thesis.",
        "V2 adds context with a specific observation instead of a vague generalisation.",
        "V2 concedes the common view (distraction) before introducing the counterpoint (collaboration).",
        "The revised thesis takes a clear, arguable position and previews a recommendation.",
        "The memo shows that revision was driven by aligning thesis and conclusion, a content-level decision.",
      ],
    },
    pitfalls: [
      "Revising only grammar and spelling between drafts",
      "Polishing sentences before deciding on structure",
      "Keeping an original thesis that no longer matches the argument",
      "Accepting all feedback without evaluating it",
    ],
    checks: [
      { question: "According to research mentioned in the reading, how do expert writers' revisions differ from novices'?", answer: "Experts make large changes to content and structure (thesis, organisation, evidence); novices mainly change words, spelling and grammar." },
      { question: "What is reverse outlining?", answer: "Summarising each paragraph of a completed draft in one phrase to reveal repetition, gaps or problems with order." },
      { question: "Your reverse outline shows: P1 benefits of online tests; P2 online tests are convenient; P3 cheating risks. What revision would you make?", answer: "Merge P1 and P2, since convenience is a benefit; then consider developing another distinct point or strengthening the response to P3." },
      { question: "Your thesis says 'Homework should be banned' but your conclusion says 'Homework should be reduced and redesigned.' What should you do?", answer: "Rewrite the thesis to match the more nuanced position in the conclusion, since the argument developed during drafting." },
      { question: "How could the 'global first, local last' revision principle apply to preparing a presentation or a project proposal?", answer: "First check the overall message and structure (does it address the audience's need? is the order logical?), then content of each section, and only then polish slide wording and design." },
    ],
    studyMinutes: 27,
  }),

  "Peer-style checklist: language/structure/content": writingPack({
    lectureTitle: "Peer Review That Helps: Using a Three-Part Checklist",
    learningOutcomes: [
      "Apply a structured checklist covering content, structure and language",
      "Write feedback comments that are specific, prioritised and actionable",
      "Use peer feedback criteria to evaluate and improve your own writing",
    ],
    whyItMatters:
      "Peer review is common in university courses and research. Done badly, it produces vague praise ('Good job!') or unhelpful criticism ('Grammar bad'). Done well, it improves both the writer's draft and the reviewer's understanding of quality. Learning to give useful feedback also makes you a better self-editor.",
    preTask:
      "Think of a time you received feedback on writing. What made it useful or not useful? List two features of helpful feedback.",
    input: {
      kind: "dialogue",
      title: "A Peer Review Session: Two Students, One Draft",
      text: `The following dialogue took place in an academic writing seminar. Two students, Hana and Tomas, were reviewing each other's 200-word reports on a chart showing library use. They had a checklist with three sections: content, structure, and language.

Tomas: Okay, I've read your report. My first reaction is that it's good. I like it.

Hana: Thanks, but could you be more specific? The tutor said "good" doesn't help us revise.

Tomas: Fair enough. Let me use the checklist. Starting with content. The first question is: does the report answer the task? The task asked us to compare library use across three years. You do compare the years, but you also spend two sentences explaining why students prefer online resources. The chart doesn't show reasons, so I'm not sure that's relevant.

Hana: That's a good point. I added it because I thought it was interesting, but it's speculation. I'll cut it or hedge it.

Tomas: The second content question asks whether key features are identified. You mention the decline in book borrowing, which is the biggest change. But you don't mention that study room bookings increased. I think that's the second most important trend.

Hana: I missed that completely. That's really useful.

Tomas: Now structure. You have an introduction, but I couldn't find an overview. The main trends are spread across the detail paragraphs. A reader skimming the report wouldn't get the main message quickly.

Hana: So I should add an overview sentence after the introduction?

Tomas: I think so. Something like "Overall, book borrowing declined while demand for study spaces rose." Then your detail paragraphs can support that.

Hana: Got it. What about language?

Tomas: Mostly accurate. But I noticed you use "increase" five times. Maybe vary it with "rise" or "grow," or use noun forms. Also, in paragraph two you wrote "decreased of 20 per cent." I think it should be "decreased by 20 per cent."

Hana: Yes, that preposition always confuses me. I'll add it to my personal checklist.

Tomas: So if I prioritise, I'd say the missing overview is the most important issue, then the missing trend, then the speculation. The language points are smaller.

Hana: That's helpful. Prioritising means I know where to start. Now let me review yours. I'll try to follow the same order: content first, then structure, then language, and I'll tell you the top priority at the end.

After the session, the tutor commented on their approach. She noted that Tomas had begun with vague praise but then shifted to specific comments linked to checklist questions. She highlighted that his comments described what he observed ("I couldn't find an overview") rather than judging the writer ("Your report is badly organised"). She also praised the way he suggested possible solutions and prioritised the issues. Finally, she pointed out that Hana's questions helped make the feedback more useful, showing that peer review is a collaborative process in which both writer and reviewer contribute.`,
    },
    genreMoves: [
      { move: "Content check", signal: "Does it answer the task? Are key points included and relevant?", purpose: "Addresses the most important dimension first" },
      { move: "Structure check", signal: "Introduction, overview, logical grouping, paragraph focus", purpose: "Evaluates organisation and reader guidance" },
      { move: "Language check", signal: "Accuracy, range, register, repetition", purpose: "Identifies sentence-level improvements" },
      { move: "Prioritise", signal: "The most important issue is...", purpose: "Tells the writer where to begin revising" },
      { move: "Suggest, don't rewrite", signal: "You could consider... / Perhaps...", purpose: "Keeps ownership with the writer" },
    ],
    teach: [
      "Review in order of importance: content → structure → language. Language comments on a paragraph that should be cut are wasted.",
      "Describe what you observe as a reader ('I couldn't find...', 'I expected...') rather than judging the writer ('You are wrong').",
      "Link every comment to a checklist criterion. This makes feedback objective and easier to act on.",
      "Make comments actionable: name the problem, give its location, and suggest a possible fix.",
      "Prioritise: end with 'the most important change is...'. Writers cannot fix everything at once.",
      "Mention genuine strengths specifically ('Your overview clearly identifies two trends'), so writers know what to keep.",
      "As the writer, ask clarifying questions and decide which feedback to use; peer review is a dialogue.",
    ],
    keyLanguage: [
      { phrase: "As a reader, I expected...", meaning: "Frames feedback as reader experience", academicUse: "Non-judgemental comment on content or structure", weakAlternative: "This is wrong." },
      { phrase: "I wasn't sure how X relates to Y.", meaning: "Identifies a coherence problem", academicUse: "Commenting on unclear links", weakAlternative: "Confusing." },
      { phrase: "You could consider...", meaning: "Polite suggestion", academicUse: "Proposing a revision without imposing", weakAlternative: "Change this." },
      { phrase: "One strength of this draft is...", meaning: "Specific positive feedback", academicUse: "Identifying what to keep", weakAlternative: "Good job!" },
      { phrase: "The most important issue to address is...", meaning: "Prioritises feedback", academicUse: "Concluding a review", weakAlternative: "There are many problems." },
      { phrase: "Could you clarify what you mean by...?", meaning: "Requests clarification", academicUse: "Writer or reviewer seeking precision", weakAlternative: "What?" },
    ],
    seminarPrompts: [
      "Some students feel uncomfortable criticising peers' work. How can a checklist reduce this discomfort?",
      "Is peer feedback as valuable as tutor feedback? What can peers notice that tutors might not?",
      "How can a reviewer stay honest without discouraging the writer?",
    ],
    productionBrief: {
      task: "Review a partner's short report (150-200 words) using the three-part checklist. Write at least six comments (two per section), each linked to a criterion, and finish with a prioritised summary. Then reflect on one thing you will change in your own writing.",
      timeMinutes: 25,
      wordOrSpeakTarget: "6+ comments + prioritised summary (approx. 150-180 words) + 40-word reflection",
      successCriteria: [
        "Comments cover content, structure and language in that order",
        "Each comment is specific, located and actionable",
        "Comments describe reader experience rather than judging the writer",
        "Summary clearly prioritises the most important revision",
        "Reflection applies a criterion to the reviewer's own writing",
      ],
    },
    annotatedModel: {
      label: "Written peer feedback on a data report",
      text: `CONTENT
1. One strength is your accurate description of the fall in book borrowing (2018-2024), with clear start and end figures.
2. As a reader, I expected to see the rise in study-room bookings, which seems to be the second key trend. You could consider adding two sentences on it.
3. Paragraph 3 explains why students prefer e-books. The chart does not show reasons, so this may be speculation; perhaps cut it or hedge it.

STRUCTURE
4. I couldn't find an overview. Adding one after the introduction ('Overall, ...') would help readers see the main message quickly.

LANGUAGE
5. 'Increase' appears five times. You could vary it with 'rise' or a noun structure.
6. Paragraph 2: 'decreased of 20%' → 'decreased by 20%'.

PRIORITY: The most important issue to address is the missing overview, followed by the missing study-room trend.`,
      annotations: [
        "Comments are grouped in priority order: content, then structure, then language.",
        "Comment 1 names a specific strength, so the writer knows what to keep.",
        "Comments 2-4 use reader-based language ('As a reader, I expected...', 'I couldn't find...') and offer suggestions.",
        "Language comments are precise and located, but given lower priority.",
        "The final priority statement tells the writer exactly where to begin revising.",
      ],
    },
    pitfalls: [
      "Vague praise or criticism ('Nice', 'Bad grammar')",
      "Starting with language errors and ignoring content problems",
      "Rewriting the writer's paragraph instead of suggesting changes",
      "Listing many issues without prioritising",
    ],
    checks: [
      { question: "What three sections did the peer review checklist include?", answer: "Content, structure, and language." },
      { question: "What did the tutor praise about how Tomas phrased his comments?", answer: "He described what he observed as a reader rather than judging the writer, suggested solutions, and prioritised issues." },
      { question: "Rewrite this comment to be more useful: 'Your report is confusing.'", answer: "Example: 'As a reader, I wasn't sure what the main trend was because there's no overview. You could add a sentence after the introduction summarising the two biggest changes.'" },
      { question: "A peer gives you twelve comments. How would you decide what to revise first?", answer: "Start with content issues that affect task achievement, then structure, then language; focus on comments linked to the main criteria and ask the reviewer to identify their top priority if unclear." },
      { question: "How can peer review skills help in a workplace team reviewing a colleague's proposal?", answer: "Using clear criteria, focusing on the most important issues, describing your reaction as a reader, and suggesting solutions makes feedback constructive and professional, improving the proposal without damaging relationships." },
    ],
    studyMinutes: 25,
  }),

  "Timed short report exam (150-180 words)": writingPack({
    lectureTitle: "Exam Conditions: A 150-180 Word Data Report Under Time Pressure",
    learningOutcomes: [
      "Apply a reliable plan-write-check routine for a short timed data report",
      "Produce a clear introduction, overview and grouped detail within the word limit",
      "Prioritise accuracy and selection under exam conditions",
    ],
    whyItMatters:
      "Short report tasks are common in academic English exams and assignments. Under time pressure, students often skip the overview, describe every number, or run out of time to check prepositions and tenses. A practised routine allows you to show your full ability even when time is short.",
    preTask:
      "Without notes, write the four parts of a short data report and one key phrase for each. You have two minutes.",
    input: {
      kind: "lecture_transcript",
      title: "Lecture Extract: Strategy for the Timed Short Report",
      text: `Today we're going to focus on the timed short report. In the exam, you'll see a chart or table and have about twenty-five minutes to write between one hundred and fifty and one hundred and eighty words. I want to share a routine that many successful students use, and then I'll talk about the most common mistakes I see when marking.

The routine has four stages. Stage one is analysis, and it should take about four minutes. Before writing anything, study the visual. Read the title, the axes or column headings, and the units. Is the data in percentages, numbers, or thousands? What time period does it cover? Then ask yourself: what are the two or three biggest features? These might be the largest change, the highest and lowest values, or a clear contrast between two groups. Underline or circle them on the question paper.

Stage two is planning, about three minutes. Decide how to group the data. For example, if you have five categories and three increased while two decreased, you'll probably write one paragraph for the increases and one for the decreases. Then jot down your overview sentence. If you can write your overview in planning, the rest of the report will be much easier.

Stage three is writing, about fifteen minutes. Start with a one-sentence introduction that paraphrases the title. Don't copy the title word for word, because examiners won't count copied words in your total and it shows limited vocabulary. Then write your overview. Then write two detail paragraphs, using selected figures to support the overview. Remember, you don't need every number. Choose the ones that prove your points: start and end values, peaks, and the size of key changes.

Stage four is checking, about three minutes. Focus on the errors that are most common in data writing. Check your prepositions: "rose to," "rose by," "an increase in," "an increase of." Check your tenses: past simple for completed time periods, present for what the chart shows. Check that numbers in your text match the visual exactly. And check that you haven't speculated about causes.

Now, the common mistakes. The first is the missing overview. I'd estimate that around a third of scripts I mark either have no overview or bury it at the end, where it's easy to miss. In many marking schemes, a clear overview is essential for a higher band. The second mistake is writing too much. Some students write two hundred and fifty words, trying to include every figure. This usually leads to more errors and less clarity. Stay close to the word range. The third mistake is inaccurate data. If the chart says 34 per cent and you write 43, that's a factual error. The fourth is speculation. Statements like "this is because students prefer technology" are not supported by the visual and can cost marks.

Remember that a clear, well-organised report with accurate, varied language will score better than a long report that lists everything. Selection is a skill, and examiners want to see that you can decide what matters.`,
    },
    genreMoves: [
      { move: "Analyse the visual (4 min)", signal: "Title, units, time period; circle 2-3 key features", purpose: "Identifies what matters before writing" },
      { move: "Plan grouping and overview (3 min)", signal: "Group by pattern; jot overview sentence", purpose: "Creates a clear structure" },
      { move: "Write intro + overview + 2 detail paragraphs (15 min)", signal: "Paraphrased title; 'Overall,'; grouped details", purpose: "Produces a complete, organised report" },
      { move: "Targeted check (3 min)", signal: "Prepositions, tenses, figures, no speculation", purpose: "Removes high-frequency data-writing errors" },
    ],
    teach: [
      "Read units carefully before writing. Confusing 'thousands' with 'per cent' is a serious factual error.",
      "Write the overview sentence during planning; it becomes the anchor for the whole report.",
      "Paraphrase the title in the introduction; copied words may not count towards your total.",
      "Aim for 160-175 words. Very short answers lack detail; very long answers include unnecessary figures and more errors.",
      "Each detail paragraph should contain 2-4 figures that directly support part of the overview.",
      "Final check list: to/by/of/in prepositions; tense; figures match; no 'because' speculation.",
    ],
    keyLanguage: [
      { phrase: "The chart illustrates/compares...", meaning: "Paraphrased introduction", academicUse: "Opening sentence of every report", weakAlternative: "(copying the title exactly)" },
      { phrase: "Overall, the most striking feature is...", meaning: "Overview highlighting key point", academicUse: "Second paragraph or end of introduction", weakAlternative: "In conclusion, (at the start)" },
      { phrase: "X saw the largest increase, rising from... to...", meaning: "Highlights the biggest change", academicUse: "Detail paragraph opener", weakAlternative: "X was going up the most" },
      { phrase: "By contrast, Y fell by...", meaning: "Contrasting group", academicUse: "Second detail paragraph opener", weakAlternative: "But Y went down" },
      { phrase: "remained broadly stable at around...", meaning: "Little change", academicUse: "Describing categories that did not change much", weakAlternative: "didn't do anything" },
      { phrase: "accounting for just over a quarter", meaning: "Proportion with approximation", academicUse: "Describing share of a total", weakAlternative: "was about 25-26%" },
    ],
    seminarPrompts: [
      "Why do you think examiners value the overview so highly? What does it show about a writer's thinking?",
      "Is selecting data a form of bias? How can writers select fairly under time pressure?",
      "What strategies help you stay calm when a chart looks complicated at first?",
    ],
    productionBrief: {
      task: "Exam simulation. Describe a table showing the percentage of students at one university using four main sources of information for assignments (library databases, general web search, AI tools, textbooks) in 2020 and 2025. Follow the four-stage routine and record your stage times.",
      timeMinutes: 25,
      wordOrSpeakTarget: "150-180 words",
      successCriteria: [
        "Task achievement: clear overview and accurate selection of key features",
        "Coherence: logical grouping with clear paragraphing and signposting",
        "Lexical resource: varied and precise trend and comparison language",
        "Grammar: accurate prepositions and tenses with a range of structures",
        "No speculation beyond the data",
      ],
    },
    annotatedModel: {
      label: "Timed report (approx. 165 words): information sources",
      text: `The table compares the proportion of students at one university who used four main sources of information for assignments in 2020 and 2025.

Overall, the use of AI tools and general web search increased considerably, while reliance on textbooks declined. Library databases remained the most frequently used source in both years.

The most dramatic change was in AI tools, which rose from just 5 per cent of students in 2020 to 41 per cent in 2025, an eightfold increase. General web search also grew, though more moderately, from 52 per cent to 63 per cent.

By contrast, the proportion of students consulting textbooks fell sharply, from 48 per cent to 27 per cent, meaning that textbooks moved from third to last place. Library databases, meanwhile, remained broadly stable, with a marginal rise from 68 per cent to 70 per cent, so they continued to be the leading source of information throughout the period.`,
      annotations: [
        "The introduction paraphrases the title with subject, location and time frame.",
        "The overview identifies three key features without figures: two increases, one decline, one stable leader.",
        "Detail paragraph 1 groups the increases and uses a proportional expression ('an eightfold increase').",
        "Detail paragraph 2 groups the decline and the stable category, noting the change in ranking.",
        "Language is varied (rose, grew, fell sharply, remained broadly stable) and prepositions are accurate. No causes are suggested.",
      ],
    },
    pitfalls: [
      "Skipping the analysis stage and misreading units",
      "No overview, or an overview hidden at the end",
      "Listing every figure and exceeding the word limit significantly",
      "Speculating about reasons for trends",
    ],
    checks: [
      { question: "How does the lecturer suggest dividing the 25 minutes?", answer: "About 4 minutes analysis, 3 minutes planning, 15 minutes writing, and 3 minutes checking." },
      { question: "Why should you not copy the chart title word for word?", answer: "Because copied words may not be counted towards your total and it shows limited vocabulary." },
      { question: "A chart shows that café study rose from 10% to 30%, home study fell from 40% to 35%, and library use rose from 25% to 28%. Write an overview sentence.", answer: "Example: 'Overall, café study saw by far the largest increase, while home study declined slightly, though it remained the most common option.'" },
      { question: "Identify and fix the error: 'In 2025, the number of students using AI tools rose to 36 per cent because they are more modern.'", answer: "Two problems: 'number' should be 'proportion/percentage' for per cent data, and 'because they are more modern' is unsupported speculation; remove it." },
      { question: "How could this four-stage routine help you summarise a chart in a work presentation or meeting?", answer: "Analysing the key features, grouping them, stating the main message first, and checking the numbers ensures a clear, accurate summary that colleagues can understand quickly." },
    ],
    studyMinutes: 26,
  }),
};
