import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG401_PACKS_B: Record<string, DeepWritingPack> = {
  "Abstracts and executive summaries": writingPack({
    lectureTitle: "Compressing Research: Abstracts and Executive Summaries",
    learningOutcomes: [
      "Identify the rhetorical moves of research abstracts and executive summaries",
      "Distinguish the audiences and purposes of academic abstracts and professional executive summaries",
      "Write concise, informative summaries of research within strict word limits",
    ],
    whyItMatters:
      "Abstracts and executive summaries are often the only part of a document that readers see. Researchers decide which articles to read based on abstracts; managers decide what to act on from executive summaries. Writing them well requires extreme selectivity and precision, two hallmarks of C1-level writing.",
    preTask:
      "Read two abstracts for the same study: one describes only the topic and method; the other includes findings and implications. Which is more useful to a reader deciding whether to read the full paper? Why?",
    input: {
      kind: "reading",
      title: "Saying Everything in Two Hundred Words",
      text: `Abstracts and executive summaries share a core function: to condense a longer document into a short, self-contained text that allows readers to grasp its essential content quickly. Yet they serve different audiences and therefore follow different conventions. Understanding these differences is increasingly important for researchers, who may need to write for both academic and professional readers.

A research abstract typically accompanies a journal article, thesis, or conference paper. Its readers are usually other researchers, who scan abstracts in databases to decide whether a full article is relevant to their work. Most abstracts range from 150 to 300 words, often with strict limits set by the publisher. Studies of abstracts across disciplines have identified a common sequence of moves. The first establishes the background or purpose: why the study was conducted. The second describes the method: how the research was carried out, including key details of participants, data, or materials. The third reports the main results. The fourth presents conclusions or implications. Some abstracts begin with a brief statement of the research gap, and some include keywords at the end.

A frequent weakness in student abstracts is the omission of results. Writers describe what they intended to study and how, but end with vague statements such as "The results are discussed." This is sometimes called an indicative abstract, and while it is acceptable in some humanities contexts, informative abstracts that state actual findings are generally preferred, especially in empirical research. A reader who learns that "automated feedback increased sentence-level revisions by more than a factor of two but had no measurable effect on structural revision" knows far more than one told that "the effects of automated feedback were examined."

Executive summaries, by contrast, are written for decision-makers, such as managers, funders, or policymakers, who may not read the full report. Their focus is on implications and recommendations rather than methods. A typical executive summary briefly states the purpose of the report, summarises key findings, and presents recommendations clearly, often as a short list. Methodological detail is minimised; the reader needs to know that the findings are credible but does not need procedural information. Executive summaries may be longer than abstracts, often one page, and can use headings or bullet points to aid rapid reading.

Both genres demand extreme selectivity. Every sentence must carry essential information. Background should be compressed to one or two sentences. Citations are usually omitted. Abbreviations should be avoided or defined. The text must make sense independently, because readers may encounter it without the full document.

Language choices also matter. Abstracts often use the past simple for methods and results ("Participants completed..." "Scores increased...") and the present simple for conclusions and implications ("These findings suggest..."). Executive summaries tend to use more direct, action-oriented language: "We recommend that the university..." Writers should also ensure that claims in the summary match those in the full document; overstating findings in an abstract to attract readers is a form of misrepresentation.

Many writers find it effective to draft abstracts and summaries last, once the full document is complete and its main contribution is clear.`,
    },
    genreMoves: [
      { move: "Background / purpose", signal: "This study examines... / The purpose of this report is to...", purpose: "States why the work was done" },
      { move: "Method (abstract) or scope (summary)", signal: "Data were collected from... / This report draws on...", purpose: "Establishes credibility of findings" },
      { move: "Key findings", signal: "Results showed that... / The analysis found...", purpose: "Reports the main outcomes concretely" },
      { move: "Conclusion / implication", signal: "These findings suggest... ", purpose: "States significance for the field" },
      { move: "Recommendations (summary)", signal: "We recommend that... (often listed)", purpose: "Directs decision-makers to action" },
    ],
    teach: [
      "Abstract move sequence: purpose → method → results → conclusion. Allocate roughly 20/25/35/20% of the word count.",
      "Always include concrete findings in informative abstracts. 'Results are discussed' gives readers nothing.",
      "Executive summaries prioritise findings and recommendations; methods get one sentence at most.",
      "Make the text self-contained: no citations, no undefined abbreviations, no references to figures.",
      "Tense pattern: past for what was done and found; present for what it means.",
      "Claims must match the full document. Do not boost certainty in the abstract to attract readers.",
      "Draft last, then cut: write freely, then reduce to the word limit by removing anything not essential.",
    ],
    keyLanguage: [
      { phrase: "This study examines / investigates...", meaning: "States purpose", academicUse: "Opening move of an abstract", weakAlternative: "In this paper I will try to look at..." },
      { phrase: "Using data from..., ...", meaning: "Compact method statement", academicUse: "Method move in limited space", weakAlternative: "We used a lot of methods to find out..." },
      { phrase: "Results indicate that...", meaning: "Reports findings", academicUse: "Results move", weakAlternative: "The results are discussed." },
      { phrase: "These findings suggest that...", meaning: "States implication", academicUse: "Conclusion move", weakAlternative: "This is very important." },
      { phrase: "We recommend that...", meaning: "Direct recommendation", academicUse: "Executive summary action item", weakAlternative: "Maybe it would be nice if..." },
      { phrase: "more than doubled / had no measurable effect on", meaning: "Precise, compact result phrasing", academicUse: "Conveying findings concisely", weakAlternative: "had some effects" },
    ],
    seminarPrompts: [
      "Should abstracts be written to attract readers or to inform them accurately? Is there a conflict?",
      "How might AI summarisation tools affect the way researchers write abstracts and the way readers use them?",
      "What can academic writers learn from the executive summary's focus on action and implication?",
    ],
    productionBrief: {
      task: "Using a research report provided (or one of your own), write (a) a 150-200 word informative abstract for an academic audience and (b) a 150-200 word executive summary for the university's student services director, with no more than three recommendations.",
      timeMinutes: 35,
      wordOrSpeakTarget: "Abstract 150-200 words + executive summary 150-200 words",
      successCriteria: [
        "Abstract includes all four moves with concrete results",
        "Executive summary prioritises findings and actionable recommendations",
        "Both texts are self-contained and within word limits",
        "Tense and register are appropriate to each genre and audience",
        "Claims accurately reflect the full report",
      ],
    },
    annotatedModel: {
      label: "Informative abstract (approx. 165 words)",
      text: `Automated writing feedback tools are increasingly available to university students, but little is known about how they influence the revision of extended academic texts. This study examines the effect of automated feedback on the extent and type of revision undertaken by first-year undergraduates writing in English as an additional language. Thirty-two students at one English-medium university were randomly assigned to a feedback group, which used an automated tool, or a control group. Both groups wrote and revised a 400-word argumentative essay, and all revisions were tracked and categorised by two independent raters. Students in the feedback group revised more than twice as many sentences as those in the control group, with the difference concentrated in grammatical and lexical changes. No measurable difference was found in revisions to paragraph structure or argument. These findings suggest that automated feedback may effectively support sentence-level editing but is unlikely, on its own, to promote higher-order revision. Implications for integrating automated and human feedback in writing instruction are discussed.`,
      annotations: [
        "Background and gap in one sentence; purpose in the next.",
        "Method compressed into two sentences: participants, design, task and analysis.",
        "Results stated concretely ('more than twice as many sentences') with the type of change specified.",
        "A null result is reported honestly, adding precision.",
        "Conclusion uses present tense and hedging ('suggest', 'may', 'unlikely'), matching the evidence. (Data are illustrative.)",
      ],
    },
    pitfalls: [
      "Omitting results and ending with 'The results are discussed'",
      "Spending most of the word count on background",
      "Including citations, abbreviations or figure references",
      "Overstating findings compared with the full text",
    ],
    checks: [
      { question: "What four moves typically structure a research abstract?", answer: "Background/purpose, method, results, and conclusion/implications." },
      { question: "How does the focus of an executive summary differ from that of an abstract?", answer: "An executive summary focuses on implications and recommendations for decision-makers with minimal method detail; an abstract serves researchers and includes method and results." },
      { question: "Improve this results sentence for an abstract: 'Some interesting results were found about student motivation.'", answer: "Example: 'Students who set weekly goals reported significantly higher motivation than those who did not, particularly in the second half of the semester.'" },
      { question: "Convert to an executive-summary recommendation: 'The study found that students who attended orientation workshops were less likely to withdraw.'", answer: "Example: 'We recommend that orientation workshops be made available to all incoming students, as attendance is associated with lower withdrawal rates.'" },
      { question: "How could abstract-writing skills help you write a LinkedIn summary or a project update for stakeholders?", answer: "Both require compressing a lot of information into a short, self-contained text that states purpose, what was done, key results and their significance, tailored to the audience's needs." },
    ],
    studyMinutes: 27,
  }),

  "Discipline tone: science vs humanities habits": writingPack({
    lectureTitle: "Disciplinary Voices: How Writing Conventions Differ Across Fields",
    learningOutcomes: [
      "Identify key differences in writing conventions between sciences, social sciences and humanities",
      "Analyse how voice, hedging, citation and structure reflect disciplinary values",
      "Adapt your writing style to the expectations of a target discipline",
    ],
    whyItMatters:
      "There is no single 'academic English'. A paragraph praised in a history essay might be criticised in a biology report, and vice versa. Advanced writers recognise that conventions reflect how disciplines build and share knowledge, and they adjust their style accordingly, especially in interdisciplinary programmes.",
    preTask:
      "Compare two short extracts on the topic of memory: one from a psychology journal and one from a literary studies essay. List three differences in how they are written.",
    input: {
      kind: "reading",
      title: "One Language, Many Voices: Writing Across the Disciplines",
      text: `Students often learn "academic writing" as if it were a single, uniform style. In practice, academic disciplines have developed distinct writing conventions that reflect their ways of producing and validating knowledge. Research comparing published writing across fields has documented systematic differences in structure, voice, citation, and stance. Recognising these differences helps writers move between disciplines and avoid applying the conventions of one field inappropriately to another.

Structure is one obvious area of variation. In the natural sciences and many social sciences, empirical research is typically reported using a standardised format often summarised as IMRaD: Introduction, Methods, Results, and Discussion. This structure reflects the importance of replicable procedures and the separation of data from interpretation. In the humanities, by contrast, essays and articles usually follow an argumentative structure shaped by the writer's thesis. Sections are often titled thematically rather than functionally, and evidence and interpretation are interwoven throughout.

Voice and the use of the first person also differ. Scientific writing has traditionally favoured impersonal constructions and the passive voice ("Samples were analysed..."), reflecting an ideal of objectivity in which findings, not researchers, are central. This convention is changing, and many scientific journals now accept "we," particularly for decisions and interpretations. In the humanities, the first person singular is more common and often expected, because the writer's interpretive perspective is central to the argument: "I argue that the novel's fragmented structure mirrors its theme of displacement."

Citation practices reflect different relationships to sources. Scientific writing tends to cite many sources briefly, often grouping several references in parentheses to establish consensus, and direct quotation is rare. Recency matters, since knowledge advances rapidly. Humanities writing cites fewer sources but engages with them more extensively, frequently using direct quotation, especially of primary texts, which may themselves be the object of analysis. Older works remain highly relevant, and writers often position themselves in debates with specific scholars.

Stance and hedging vary as well. Sciences hedge claims carefully in relation to statistical evidence and methodological limitations. Humanities writers also hedge, but they are more likely to use explicit evaluative language and to present arguments as interpretations rather than findings. A historian might write, "This reading, while persuasive, overlooks the economic context," engaging directly with another scholar's interpretation. Social sciences often occupy a middle position, combining empirical reporting conventions with interpretive argument.

Sentence style can differ too. Scientific prose often features dense noun phrases and technical terminology designed for precision and economy. Humanities prose may display greater syntactic variety and more figurative language, though clarity remains a central value.

These differences are tendencies, not rules. Disciplines contain subfields with their own norms, and conventions change over time. The most reliable guide is the writing of the target field itself. Advanced writers develop the habit of reading model texts from their discipline analytically, noticing how experts structure arguments, cite sources, and express stance, and adapting their own writing accordingly.`,
    },
    genreMoves: [
      { move: "Science: report procedure and data", signal: "Samples were analysed... / Results showed...", purpose: "Foregrounds replicable evidence" },
      { move: "Science: establish consensus", signal: "(A, 2021; B, 2022; C, 2023)", purpose: "Shows the claim rests on multiple studies" },
      { move: "Humanities: state interpretive claim", signal: "I argue that... / This reading suggests...", purpose: "Foregrounds the writer's interpretation" },
      { move: "Humanities: engage with a scholar", signal: "X's reading, while persuasive, overlooks...", purpose: "Positions the writer in a debate" },
      { move: "Humanities: analyse primary text", signal: "Short quotation + close analysis", purpose: "Grounds interpretation in textual evidence" },
    ],
    teach: [
      "Structure: IMRaD for empirical science and social science; thesis-driven thematic structure for humanities.",
      "Voice: passive or 'we' in sciences; 'I' often accepted or expected in humanities when stating interpretations.",
      "Citation density: sciences cite many sources briefly and group them; humanities cite fewer sources but discuss them in depth.",
      "Quotation: rare in sciences; central in humanities, especially of primary texts that are the object of analysis.",
      "Recency: sciences favour recent sources; humanities value foundational and older works alongside new scholarship.",
      "Stance: sciences hedge relative to data; humanities argue interpretively and evaluate other scholars explicitly.",
      "Learn conventions from expert texts in your target field, not from generic rules.",
    ],
    keyLanguage: [
      { phrase: "Samples were analysed using...", meaning: "Impersonal procedure", academicUse: "Science methods", weakAlternative: "I took the samples and looked at them." },
      { phrase: "These results are consistent with (A, year; B, year)", meaning: "Grouped citation for consensus", academicUse: "Science discussion", weakAlternative: "A agrees and B agrees." },
      { phrase: "I argue that...", meaning: "First-person interpretive claim", academicUse: "Humanities thesis", weakAlternative: "It can be maybe said that..." },
      { phrase: "X's reading, while persuasive, overlooks...", meaning: "Evaluative engagement with a scholar", academicUse: "Humanities argument", weakAlternative: "X is wrong." },
      { phrase: "The image of... suggests...", meaning: "Close textual analysis", academicUse: "Humanities analysis of primary source", weakAlternative: "This part is about..." },
      { phrase: "The data indicate a moderate association between...", meaning: "Hedged empirical claim", academicUse: "Science/social science results", weakAlternative: "The data prove X causes Y." },
    ],
    seminarPrompts: [
      "Why do you think scientific writing traditionally avoided 'I'? Is the shift towards 'we' a change in values or just style?",
      "In interdisciplinary fields such as education or environmental studies, which conventions should writers follow?",
      "Have you experienced conflicting feedback because of disciplinary differences? How did you resolve it?",
    ],
    productionBrief: {
      task: "Write two short paragraphs on the same topic (e.g. how students use social media for learning): one in the style of an empirical social science report and one in the style of a humanities/cultural studies essay. Then write a 60-80 word commentary explaining the conventions you adapted.",
      timeMinutes: 30,
      wordOrSpeakTarget: "2 paragraphs of 100-130 words each + 60-80 word commentary",
      successCriteria: [
        "Each paragraph reflects the voice, citation and stance conventions of its discipline",
        "Structure and evidence type are appropriate to each discipline",
        "Commentary accurately identifies at least three adapted conventions",
        "Both paragraphs remain clear and accurate",
        "Demonstrates awareness that conventions are tendencies, not rigid rules",
      ],
    },
    annotatedModel: {
      label: "Paired paragraphs: social sciences vs humanities",
      text: `SOCIAL SCIENCE: Survey data from 412 undergraduates indicate that 68% use social media platforms weekly for course-related communication, most frequently for sharing notes and coordinating group work. Usage was significantly higher among first-year students than among final-year students (p < .01). These findings are consistent with previous research on informal digital learning (Ahmed, 2021; Park & Liu, 2022) and suggest that institutions may underestimate the role of unofficial channels in student collaboration.

HUMANITIES: I argue that student group chats function as a form of what might be called a "shadow seminar," a space where the hierarchies of the classroom are temporarily suspended. Kumar's (2020) reading of such spaces as merely supplementary, while persuasive in its attention to practicalities, overlooks the way students use them to rehearse arguments before risking them in front of tutors. The informal register of these chats is not incidental; it is precisely what allows tentative ideas to be voiced.`,
      annotations: [
        "Social science: data-led opening with sample size and percentages; impersonal voice.",
        "Social science: statistical significance and grouped citations establish consensus; implications are hedged ('suggest', 'may').",
        "Humanities: first-person interpretive claim with a coined conceptual term.",
        "Humanities: extended evaluative engagement with one scholar ('while persuasive... overlooks').",
        "Humanities: interpretive claim about meaning rather than measurement. (Sources and data are fictional for practice.)",
      ],
    },
    pitfalls: [
      "Assuming one set of academic conventions applies everywhere",
      "Using 'I argue' in a lab report or passive data reporting in a literary essay without considering conventions",
      "Over-quoting in science writing or under-engaging with sources in humanities writing",
      "Learning conventions from generic rules rather than expert texts in the field",
    ],
    checks: [
      { question: "What does IMRaD stand for, and in which disciplines is it typical?", answer: "Introduction, Methods, Results and Discussion; typical in the natural sciences and many social sciences." },
      { question: "How do citation practices typically differ between sciences and humanities?", answer: "Sciences cite many sources briefly, often grouped, with little quotation and a focus on recency; humanities cite fewer sources in more depth, quote frequently (especially primary texts), and value older works." },
      { question: "Rewrite for a science report: 'I looked at the results and I think they show the treatment worked.'", answer: "Example: 'The results indicate that the treatment was associated with a significant improvement in outcomes.'" },
      { question: "Rewrite for a humanities essay: 'The data indicate that the poem uses nature imagery 14 times.'", answer: "Example: 'The poem's recurring images of nature suggest a longing for stability that the speaker's urban life cannot provide.'" },
      { question: "Why might awareness of disciplinary conventions matter in a professional context, such as writing for both engineers and marketing staff?", answer: "Different professional groups value different evidence and styles; adapting tone, detail and structure to each audience makes communication more persuasive and avoids misunderstanding." },
    ],
    studyMinutes: 26,
  }),

  "Advanced paraphrase and citation discipline": writingPack({
    lectureTitle: "Advanced Paraphrase and Citation: Accuracy, Attribution and Voice",
    learningOutcomes: [
      "Paraphrase complex academic arguments while preserving stance, nuance and scope",
      "Manage attribution across extended passages so that source and writer voices remain distinct",
      "Handle secondary citation, multiple sources and evaluative reporting with precision",
    ],
    whyItMatters:
      "At C1 level, plagiarism risks are subtler: misattributing ideas across a paragraph, losing a source's nuance, or blurring where a source's argument ends and yours begins. Citation discipline is not only about avoiding misconduct but about representing scholarship accurately and making your own contribution visible.",
    preTask:
      "Read a paragraph that cites one source in its first sentence and then continues for four sentences without further citation. Which ideas belong to the source and which to the writer? Can you tell?",
    input: {
      kind: "model_analysis",
      title: "Whose Idea Is This? Attribution in Extended Academic Prose",
      text: `By advanced levels, most students know that paraphrased ideas must be cited and that quotations require quotation marks. Yet integrity problems persist in more sophisticated forms. This analysis examines three such problems, each drawn from patterns commonly seen in postgraduate writing, and suggests strategies for addressing them.

The first problem is attribution drift. Consider this passage: "Okafor (2019) argues that university writing centres often position international students as deficient. Writing centres tend to focus on grammar correction rather than argument development. This approach reinforces a remedial image of language support. A more effective model would integrate writing support into disciplinary teaching." The first sentence clearly attributes an idea to Okafor. But what about the next three? Are they Okafor's arguments, the writer's own interpretation, or a mixture? The reader cannot tell. If the second and third sentences summarise Okafor while the fourth is the writer's proposal, the passage misrepresents both. Strategies for preventing drift include repeating the author's name or using pronouns ("she further contends"), employing reporting verbs at intervals, and marking the shift to the writer's voice explicitly: "Building on this critique, I propose that..."

The second problem is the loss of nuance. A source might state: "Under certain conditions, peer review can produce feedback comparable in quality to that of tutors, although this effect has rarely been observed among first-year students." A writer paraphrases: "Research shows that peer feedback is as good as tutor feedback." The paraphrase uses new words, avoiding plagiarism in the narrow sense, but it removes the condition ("under certain conditions"), the hedge ("can"), and the limitation (first-year students). The writer has misrepresented the source. Accurate paraphrase at this level requires identifying not only the main claim but its qualifications, and preserving them.

The third problem involves secondary citation. A writer reads a 2022 article that summarises a 1998 study and cites the 1998 study directly as though they had read it. If the 2022 author misrepresented the earlier work, the error is now repeated. Accepted practice is either to locate and read the original or to signal secondary citation: "Lin (1998, as cited in Moreno, 2022)". Most style guides recommend using secondary citation sparingly and consulting original sources whenever possible.

Beyond avoiding these problems, citation discipline also involves strategic choices that make the writer's contribution visible. Reporting verbs signal the writer's stance: "Okafor demonstrates" implies acceptance; "Okafor contends" suggests the claim is arguable; "Okafor assumes" signals critique. Integrating multiple sources in a single citation can show consensus, while contrasting sources in adjacent sentences can reveal debates. Finally, clear demarcation of the writer's own voice, through phrases such as "I suggest," "this analysis indicates," or "a further implication, not addressed by Okafor, is...," ensures that original contributions are recognised.

The underlying principle is accountability. Readers should be able to identify, at every point in a text, whose idea they are reading and how the writer evaluates it. When this is achieved, citation becomes not a defensive obligation but a means of constructing a clear, credible scholarly voice.`,
    },
    genreMoves: [
      { move: "Attribute the idea", signal: "Okafor (2019) argues that...", purpose: "Credits the source clearly" },
      { move: "Maintain attribution", signal: "She further contends... / According to Okafor...", purpose: "Prevents attribution drift across sentences" },
      { move: "Preserve qualifications", signal: "under certain conditions / although... rarely", purpose: "Represents the source's nuance accurately" },
      { move: "Signal evaluation", signal: "demonstrates / contends / assumes", purpose: "Shows the writer's stance on the source" },
      { move: "Mark the writer's voice", signal: "Building on this, I propose... / A further implication, not addressed by X, is...", purpose: "Makes the writer's own contribution visible" },
    ],
    teach: [
      "Re-attribute every two or three sentences when summarising a source at length: name, pronoun, or reporting verb.",
      "Mark the transition to your own voice explicitly: 'Building on this critique, I suggest...'.",
      "Before paraphrasing, list the source's claim, conditions, hedges and limitations; check your version preserves all four.",
      "Read original sources where possible. If not, cite secondary sources accurately: 'Lin (1998, as cited in Moreno, 2022)'.",
      "Choose reporting verbs deliberately: accept (demonstrates, shows), neutral (states, reports), distance (claims, contends), critique (assumes, overlooks).",
      "Use grouped citations to show consensus and adjacent contrasting citations to show debate.",
      "Accountability test: at any sentence, could a reader say whose idea it is and how you evaluate it?",
    ],
    keyLanguage: [
      { phrase: "She further contends that...", meaning: "Maintains attribution", academicUse: "Continuing a source summary", weakAlternative: "(no attribution)" },
      { phrase: "Building on this critique, I propose...", meaning: "Marks writer's own contribution", academicUse: "Transition from source to writer's voice", weakAlternative: "Also, ..." },
      { phrase: "X (year, as cited in Y, year)", meaning: "Secondary citation", academicUse: "Citing an unread original accurately", weakAlternative: "X (year) [without having read it]" },
      { phrase: "X assumes that...", meaning: "Signals critique of an underlying premise", academicUse: "Evaluative reporting", weakAlternative: "X thinks wrongly that..." },
      { phrase: "under certain conditions / in some contexts", meaning: "Preserves conditions", academicUse: "Accurate paraphrase of qualified claims", weakAlternative: "(omitting conditions)" },
      { phrase: "A further implication, not addressed by X, is...", meaning: "Extends a source with original thought", academicUse: "Making contribution visible", weakAlternative: "X also says..." },
    ],
    seminarPrompts: [
      "Is attribution drift a form of plagiarism, or a stylistic weakness? Where would you draw the line?",
      "How should researchers deal with widely repeated claims whose original source is unclear?",
      "What role should reporting verbs play in signalling evaluation? Can they be manipulative?",
    ],
    productionBrief: {
      task: "You are given a 300-word extract from an academic article. Write a 200-250 word paragraph that (a) summarises its argument with sustained attribution, (b) paraphrases one qualified claim preserving all nuances, (c) uses at least three reporting verbs chosen for stance, and (d) adds one clearly marked contribution of your own.",
      timeMinutes: 35,
      wordOrSpeakTarget: "200-250 words",
      successCriteria: [
        "Attribution is clear throughout; no drift",
        "Paraphrased claim preserves conditions, hedges and limitations",
        "Reporting verbs reflect a deliberate stance",
        "Writer's own contribution is clearly marked",
        "Citations are accurate and consistently formatted",
      ],
    },
    annotatedModel: {
      label: "Paragraph with sustained attribution and marked contribution",
      text: `Okafor (2019) contends that university writing centres often position international students as linguistically deficient. In her analysis of service descriptions at twelve institutions, she found that support was framed predominantly in terms of grammar correction, with little reference to argument or disciplinary writing. She further argues that this framing reinforces a remedial image of language support, discouraging students from seeking help until problems become serious. Okafor's evidence is drawn from institutional documents rather than from student experience, however, and she acknowledges that practice may differ from published descriptions. Building on her critique, I suggest that the problem lies not only in how services are described but in where they are located: support delivered outside disciplinary teaching inevitably appears supplementary. A further implication, not addressed by Okafor, is that integrating writing specialists into subject modules could change both the perception and the substance of language support.`,
      annotations: [
        "'Contends' signals that Okafor's claim is arguable; the source is clearly introduced.",
        "'In her analysis' and 'She further argues' maintain attribution across three sentences, preventing drift.",
        "The writer evaluates the source's method and notes Okafor's own acknowledged limitation.",
        "'Building on her critique, I suggest...' explicitly marks the shift to the writer's voice.",
        "'A further implication, not addressed by Okafor...' makes the original contribution visible. (Source is fictional for practice.)",
      ],
    },
    pitfalls: [
      "Citing a source once and then summarising it for several sentences without attribution",
      "Paraphrasing accurately in words but losing conditions and hedges",
      "Citing original studies known only through secondary sources",
      "Using 'says' or 'states' for every source, hiding your evaluation",
    ],
    checks: [
      { question: "What is attribution drift?", answer: "When a source is cited at the start of a passage, but subsequent sentences continue without attribution, so the reader cannot tell whose ideas they are." },
      { question: "What three elements did the faulty paraphrase about peer review remove?", answer: "The condition ('under certain conditions'), the hedge ('can'), and the limitation (rarely observed among first-year students)." },
      { question: "Write a secondary citation for a 2005 study by Ito that you found summarised in Garcia (2023).", answer: "'Ito (2005, as cited in Garcia, 2023)' or '(Ito, 2005, as cited in Garcia, 2023)'." },
      { question: "Rewrite to mark your own contribution: 'Smith (2020) argues that online exams increase anxiety. Universities should offer practice tests.'", answer: "Example: 'Smith (2020) argues that online exams increase anxiety. Building on this finding, I suggest that universities offer low-stakes practice tests to familiarise students with the format.'" },
      { question: "Why does clear attribution matter in journalism or policy reports, not just academic writing?", answer: "Readers need to know who made each claim to judge its credibility; blurring sources and the writer's own views can mislead readers and damage trust." },
    ],
    studyMinutes: 27,
  }),

  "Writing surgery: sentence-level clarity": writingPack({
    lectureTitle: "Writing Surgery: Diagnosing and Repairing Unclear Sentences",
    learningOutcomes: [
      "Diagnose common sources of sentence-level unclarity in advanced academic prose",
      "Apply principles of character-action alignment, end focus and subject-verb proximity",
      "Revise dense sentences for clarity without losing precision or academic register",
    ],
    whyItMatters:
      "Advanced writers often produce grammatically correct sentences that are nonetheless hard to read: abstract subjects, long gaps between subject and verb, important information buried in the middle. Readers, including markers and reviewers, judge both clarity and intelligence from sentence-level prose. Clear sentences make complex ideas accessible without simplifying them.",
    preTask:
      "Read this sentence aloud: 'The consideration by the committee of the implications of the implementation of the new assessment policy for students with disabilities was delayed.' Where did you lose track? Rewrite it.",
    input: {
      kind: "reading",
      title: "The Anatomy of a Clear Sentence",
      text: `Much advice about academic style focuses on vocabulary. But many of the clarity problems in advanced academic writing are not caused by vocabulary at all. They arise from how sentences are constructed: who or what occupies the subject position, how far the verb is from its subject, and where important information appears. Writers who understand these structural principles can diagnose and repair unclear prose systematically.

The first principle concerns characters and actions. Readers tend to find sentences clearest when the grammatical subject names the main character, the person, group, or concept the sentence is about, and the verb names the main action. Consider: "There was a decision by the committee to undertake a review of assessment procedures." The real character is the committee, and the real action is deciding to review. Yet the subject is the empty "there," and the actions are buried in nouns ("decision," "review"). A clearer version aligns grammar with meaning: "The committee decided to review assessment procedures." Nominalisations are not inherently wrong; they are often essential for referring to concepts. But when a sentence contains several nominalisations and no clear character, it becomes abstract and difficult to process.

The second principle concerns the distance between subject and verb. English readers look for a verb soon after a subject, because the verb tells them what the subject is doing. When a long phrase or clause intervenes, readers must hold the subject in memory: "The proposal, which had been developed over several months by a working group that included representatives from five faculties and the student union, was rejected." By the time the verb arrives, the reader has almost forgotten what was rejected. Moving the interrupting material or splitting the sentence restores clarity: "A working group of representatives from five faculties and the student union spent several months developing the proposal. It was nevertheless rejected."

The third principle concerns information flow. English sentences tend to place familiar information at the beginning and new or important information at the end, a position known as end focus. Readers naturally give emphasis to the final words of a sentence. If the most important idea appears in the middle, its impact is lost. Compare "A significant decline in attendance, according to the survey, followed the policy change" with "According to the survey, the policy change was followed by a significant decline in attendance." The second version places the key finding where it receives emphasis.

A fourth consideration is sentence length and variety. Long sentences are not inherently unclear, and academic prose often requires them to express complex relationships. Problems arise when long sentences lack clear structure or when every sentence is long. Mixing longer analytical sentences with shorter ones that state key points creates rhythm and helps readers identify what matters most.

Applying these principles is not a matter of simplifying ideas. Clear sentences can express highly complex arguments. The goal is to ensure that sentence structure supports, rather than obscures, the meaning. A useful diagnostic is to identify the character and action in each difficult sentence, then check whether they appear as subject and verb.`,
    },
    genreMoves: [
      { move: "Identify character and action", signal: "Who is doing what?", purpose: "Diagnoses misaligned grammar" },
      { move: "Align grammar with meaning", signal: "Character → subject; action → verb", purpose: "Makes sentences concrete and direct" },
      { move: "Reduce subject-verb distance", signal: "Move or split interrupting clauses", purpose: "Lowers memory load for readers" },
      { move: "Apply end focus", signal: "Known information first; key point last", purpose: "Places emphasis where readers expect it" },
      { move: "Vary sentence length", signal: "Long analytical + short emphatic sentences", purpose: "Creates rhythm and highlights key points" },
    ],
    teach: [
      "Diagnose first: underline the character (who/what) and the action (what happens) in a difficult sentence. Are they the subject and verb?",
      "Unpack nominalisation chains: 'the implementation of the reduction of' → 'when X reduced...'.",
      "Avoid empty subjects ('There is/are', 'It is') when a real character is available.",
      "Keep subject and verb close. If more than about 10 words separate them, move the interrupting material or split the sentence.",
      "Put the most important information at the end of the sentence (end focus).",
      "Use short sentences strategically to state key claims after longer explanation.",
      "Clarity is not simplicity: preserve technical terms and nuance while improving structure.",
    ],
    keyLanguage: [
      { phrase: "The committee decided to review...", meaning: "Character as subject, action as verb", academicUse: "Clear agent-action sentence", weakAlternative: "There was a decision by the committee to undertake a review of..." },
      { phrase: "When the university reduced fees, ...", meaning: "Unpacked nominalisation", academicUse: "Clarifying causal sequences", weakAlternative: "The reduction of fees by the university..." },
      { phrase: "...was followed by a significant decline in X", meaning: "End-focused key finding", academicUse: "Emphasising results", weakAlternative: "A significant decline in X followed..." },
      { phrase: "This matters.", meaning: "Short emphatic sentence", academicUse: "Highlighting a key point after complex explanation", weakAlternative: "It is important to note that this is very important." },
      { phrase: "It was nevertheless rejected.", meaning: "Split sentence with clear subject-verb", academicUse: "Reducing subject-verb distance", weakAlternative: "The proposal, which..., was rejected." },
      { phrase: "Researchers have found that...", meaning: "Concrete subject", academicUse: "Replacing abstract or empty subjects", weakAlternative: "It has been found that..." },
    ],
    seminarPrompts: [
      "Is there a tension between 'sounding academic' and writing clearly? How do you resolve it?",
      "Why might the passive voice sometimes be the clearest choice, despite advice to use active verbs?",
      "Do clarity principles differ across languages? How might your first language influence your English sentence structure?",
    ],
    productionBrief: {
      task: "Perform 'writing surgery' on six dense sentences from a provided research paper extract. For each, diagnose the problem (misaligned character/action, subject-verb distance, end focus, or length), revise it, and explain your change in one line. Then revise a 150-word paragraph from your own writing using the same principles.",
      timeMinutes: 30,
      wordOrSpeakTarget: "6 diagnosed revisions + revised paragraph of approx. 150 words",
      successCriteria: [
        "Accurate diagnosis of each sentence's clarity problem",
        "Revisions improve clarity while preserving meaning and precision",
        "Academic register is maintained",
        "Own paragraph shows application of at least three principles",
        "Explanations are concise and use appropriate metalanguage",
      ],
    },
    annotatedModel: {
      label: "Before/after sentence surgery with diagnoses",
      text: `1. BEFORE: There was a decision by the committee to undertake a review of assessment procedures.
AFTER: The committee decided to review assessment procedures.
Diagnosis: empty subject + nominalised actions → character and action now subject and verb.

2. BEFORE: The proposal, which had been developed over several months by a working group that included representatives from five faculties and the student union, was rejected.
AFTER: A working group of representatives from five faculties and the student union spent several months developing the proposal. It was nevertheless rejected.
Diagnosis: 23 words between subject and verb → split; end focus now on 'rejected'.

3. BEFORE: A significant decline in attendance, according to the survey, followed the policy change.
AFTER: According to the survey, the policy change was followed by a significant decline in attendance.
Diagnosis: key finding buried mid-sentence → moved to end-focus position.`,
      annotations: [
        "Sentence 1 shows character-action alignment: 'the committee' becomes subject, 'decided' and 'review' become verbs.",
        "Sentence 2 reduces subject-verb distance by splitting; 'nevertheless' preserves the contrast.",
        "Sentence 3 uses end focus; here the passive is chosen deliberately to place new information last.",
        "Each diagnosis names the specific principle, modelling systematic rather than intuitive revision.",
        "Meaning, register and precision are preserved in every revision.",
      ],
    },
    pitfalls: [
      "Equating long, abstract sentences with academic sophistication",
      "Removing all nominalisations, including necessary technical concepts",
      "Placing key findings in the middle of sentences",
      "Revising by intuition without diagnosing the structural problem",
    ],
    checks: [
      { question: "What is the 'character and action' principle?", answer: "Sentences are clearest when the grammatical subject names the main character and the verb names the main action." },
      { question: "Why does a long gap between subject and verb reduce clarity?", answer: "Readers must hold the subject in memory until the verb arrives, increasing processing effort and causing them to lose track." },
      { question: "Revise: 'The implementation of the new policy by the university resulted in an improvement in the retention of students.'", answer: "'When the university implemented the new policy, student retention improved.'" },
      { question: "Revise for end focus: 'Higher anxiety, the interviews revealed, was experienced by students who studied alone.'", answer: "'The interviews revealed that students who studied alone experienced higher anxiety.'" },
      { question: "How could sentence-level clarity principles improve workplace emails or instructions?", answer: "Making the responsible person the subject and the required action the verb, keeping subjects and verbs close, and putting the key request at the end of the sentence makes emails and instructions easier to act on." },
    ],
    studyMinutes: 26,
  }),

  "Peer-style review: language/structure/content/conventions": writingPack({
    lectureTitle: "Reviewing Like a Referee: Four-Dimension Peer Review of Research Writing",
    learningOutcomes: [
      "Apply a four-dimension review framework (content, structure, language, conventions) to research writing",
      "Write review comments that are evidence-based, prioritised and constructive",
      "Distinguish major from minor issues and frame an overall recommendation",
    ],
    whyItMatters:
      "Peer review is central to academic publishing and increasingly to postgraduate study. Learning to review well develops your critical reading, improves your own writing, and prepares you to engage with feedback from journal referees and supervisors. A good review is specific, fair and genuinely useful to the author.",
    preTask:
      "Think about the most useful feedback you have ever received on a piece of writing. What made it useful? Was it about ideas, organisation, language, or format?",
    input: {
      kind: "reading",
      title: "The Craft of Constructive Review",
      text: `Academic peer review is often described as the cornerstone of scholarly quality. Before publication, most research articles are evaluated by experts who assess whether the work is sound, original, and clearly presented. Student peer review in advanced courses mirrors this process. Although the stakes differ, the skills are similar: reading critically, identifying strengths and weaknesses, and communicating judgements in a way that helps the author improve.

Effective reviewers work systematically across several dimensions. A useful framework distinguishes four: content, structure, language, and conventions. Content concerns the substance of the work. Is the research question clear and significant? Is the literature review adequate and critical? Are the methods appropriate for the question? Do the conclusions follow from the evidence? Content issues are usually the most important, because no amount of polishing can rescue a study with a flawed design or unsupported claims.

Structure concerns organisation. Does the paper follow the conventions of its genre, such as the IMRaD format for empirical research? Is information presented in a logical order? Are sections proportionate, or is one section overdeveloped while another is too brief? Do paragraphs have clear purposes and connect coherently? Structural issues can significantly affect readability even when content is sound.

Language concerns clarity, precision, and accuracy at the sentence level. Are claims appropriately hedged? Is terminology used consistently? Are there recurring grammatical errors that impede understanding? Reviewers should distinguish between errors that obscure meaning, which deserve comment, and minor stylistic preferences, which may not.

Conventions concern formatting, citation, and presentation. Are references complete and consistently formatted? Are tables and figures labelled and referred to in the text? Does the paper meet word limits and other submission requirements? Convention issues are usually minor individually but collectively affect the impression of professionalism.

Beyond covering these dimensions, good reviews share several qualities. They are specific: rather than writing "The methods are unclear," a reviewer notes "The methods section does not explain how participants were assigned to groups." They are evidence-based, pointing to particular passages. They are prioritised, distinguishing major issues that must be addressed from minor ones that would improve the paper. Many journal reviews follow this structure explicitly, with sections headed "Major comments" and "Minor comments."

Good reviews are also constructive. They acknowledge genuine strengths, both to encourage the author and to indicate what should be preserved during revision. Criticism is framed in terms of the text rather than the person ("The argument in section 3 would be strengthened by..." rather than "You failed to..."). Where possible, reviewers suggest how problems might be addressed, while recognising that the author makes final decisions.

Finally, reviewers typically conclude with an overall assessment. In journal contexts, this is a recommendation such as accept, minor revisions, major revisions, or reject. In student contexts, it might be a summary of the paper's main strength and the single most important revision. This synthesis helps the author see the review as a coherent judgement rather than a list of disconnected comments.`,
    },
    genreMoves: [
      { move: "Summarise the work", signal: "This paper examines... and argues that...", purpose: "Shows the reviewer has understood the paper" },
      { move: "Acknowledge strengths", signal: "A particular strength is...", purpose: "Encourages and indicates what to preserve" },
      { move: "Major comments", signal: "The most significant concern is... (content/structure)", purpose: "Identifies issues that must be addressed" },
      { move: "Minor comments", signal: "Minor points: p. 3, line 12...", purpose: "Lists smaller language and convention issues" },
      { move: "Overall assessment", signal: "Overall, the paper would benefit from... / Recommendation: major revisions", purpose: "Synthesises the review into a judgement" },
    ],
    teach: [
      "Begin with a two-sentence summary of the paper's aim and argument; if you cannot write it, that is itself feedback.",
      "Review in order of importance: content → structure → language → conventions.",
      "Separate major comments (affect validity or coherence) from minor comments (local language or formatting).",
      "Make every comment specific and located: section, paragraph or line, plus what the problem is.",
      "Frame criticism around the text, not the author: 'Section 3 would be strengthened by...' rather than 'You failed to...'.",
      "Suggest possible solutions but respect the author's ownership of decisions.",
      "End with an overall assessment: main strength, most important revision, and (if relevant) a recommendation.",
    ],
    keyLanguage: [
      { phrase: "This paper examines... and argues that...", meaning: "Summarises the work", academicUse: "Opening a review", weakAlternative: "I read your paper." },
      { phrase: "A particular strength of the paper is...", meaning: "Specific praise", academicUse: "Acknowledging strengths", weakAlternative: "Good work!" },
      { phrase: "The most significant concern relates to...", meaning: "Introduces a major issue", academicUse: "Major comments section", weakAlternative: "The big problem is..." },
      { phrase: "It is not clear from the methods section how...", meaning: "Specific, evidence-based critique", academicUse: "Identifying missing information", weakAlternative: "The methods are bad." },
      { phrase: "The argument would be strengthened by...", meaning: "Constructive suggestion", academicUse: "Proposing improvement", weakAlternative: "You should have..." },
      { phrase: "Minor points: ...", meaning: "Introduces lower-priority issues", academicUse: "Minor comments section", weakAlternative: "Also some small errors..." },
      { phrase: "Overall, I recommend...", meaning: "Final assessment", academicUse: "Concluding a review", weakAlternative: "So that's all." },
    ],
    seminarPrompts: [
      "Should peer reviewers' identities be anonymous, known, or published? What are the effects of each on review quality and fairness?",
      "How can reviewers avoid imposing their own preferences rather than evaluating the paper on its merits?",
      "What responsibilities do reviewers have towards authors who are early-career researchers or writing in an additional language?",
    ],
    productionBrief: {
      task: "Review a peer's short research paper draft (400-600 words) using the four-dimension framework. Produce a structured review with a summary, strengths, at least three major comments, at least four minor comments, and an overall assessment.",
      timeMinutes: 35,
      wordOrSpeakTarget: "300-400 word structured review",
      successCriteria: [
        "Accurate summary demonstrates understanding of the paper",
        "All four dimensions are addressed, with content prioritised",
        "Comments are specific, located and evidence-based",
        "Tone is constructive and text-focused",
        "Overall assessment synthesises the review clearly",
      ],
    },
    annotatedModel: {
      label: "Structured peer review extract",
      text: `SUMMARY: This paper examines how first-year international students use automated writing feedback and argues that the tool supports sentence-level editing but not structural revision.

STRENGTHS: A particular strength is the clear alignment between the research question and the mixed-methods design. The results section is admirably concise.

MAJOR COMMENTS
1. Content: It is not clear from the methods section how participants were assigned to groups. If assignment was not random, this should be discussed as a limitation.
2. Content: The discussion claims the tool 'cannot' support structural revision. Given the two-week timeframe, 'did not appear to' would better match the evidence.
3. Structure: The literature review describes studies individually; the argument would be strengthened by grouping them thematically to make the gap more visible.

MINOR COMMENTS
- p. 2: 'data was' → 'data were' (consistent with the rest of the paper).
- Table 1 is not referred to in the text.
- Two references lack page ranges.

OVERALL: A promising study. The most important revision is clarifying group assignment, which affects how the results can be interpreted.`,
      annotations: [
        "The summary demonstrates understanding and allows the author to check it was read accurately.",
        "Strengths are specific, telling the author what to preserve.",
        "Major comments address content and structure first, each located and with a suggestion.",
        "Comment 2 links language (overclaiming) to content validity, showing why it is major.",
        "Minor comments cover language and conventions briefly; the overall assessment prioritises one key revision.",
      ],
    },
    pitfalls: [
      "Focusing mainly on grammar while missing content problems",
      "Vague comments without location or explanation",
      "Personal or harsh framing ('You clearly didn't understand...')",
      "Listing issues without distinguishing major from minor",
    ],
    checks: [
      { question: "What are the four dimensions of the review framework?", answer: "Content, structure, language, and conventions." },
      { question: "Why are content issues usually the most important?", answer: "Because no amount of polishing can rescue a study with a flawed design or unsupported claims." },
      { question: "Rewrite constructively: 'Your literature review is terrible.'", answer: "Example: 'The literature review would be strengthened by grouping studies thematically and evaluating their limitations, which would make the research gap clearer.'" },
      { question: "Classify as major or minor: (a) inconsistent reference formatting; (b) conclusions not supported by the data.", answer: "(a) minor; (b) major." },
      { question: "How could the major/minor distinction help when giving feedback on a colleague's project plan at work?", answer: "It helps the colleague focus first on issues that threaten the project's success (e.g. unrealistic timelines, missing resources) before smaller fixes, making feedback more actionable and less overwhelming." },
    ],
    studyMinutes: 27,
  }),

  "Short research paper timed draft (400-600 words)": writingPack({
    lectureTitle: "Timed Research Writing: Drafting a 400-600 Word Paper Under Pressure",
    learningOutcomes: [
      "Plan and draft a short research paper from provided data or sources under time constraints",
      "Apply compressed IMRaD or argument structure appropriately to a short research text",
      "Manage time across planning, drafting and checking to produce a complete, coherent paper",
    ],
    whyItMatters:
      "Many advanced courses and assessments require students to produce short research texts under time pressure: integrated writing tasks, in-class research reports, or conference abstracts. The task tests whether you can apply research-writing conventions automatically, select key information quickly and maintain academic quality throughout.",
    preTask:
      "From memory, list the sections of a short empirical research paper and estimate how many words each should receive in a 500-word paper.",
    input: {
      kind: "lecture_transcript",
      title: "Lecture Extract: Strategy for the Timed Research Paper",
      text: `In today's session, we're preparing for the final timed task: a short research paper of four hundred to six hundred words, written in about sixty minutes. You'll receive a brief dataset or summary of findings, two or three short source extracts, and a task prompt. Your job is to produce a coherent paper that frames a research question, situates it briefly in the literature, reports and interprets the findings, and acknowledges limitations. I want to share a strategy and highlight what distinguishes strong scripts.

Let's start with time allocation. I recommend roughly ten to twelve minutes for reading and planning, about forty minutes for drafting, and eight to ten minutes for checking. The temptation is to start writing immediately, but planning is where you decide what the paper argues. Without a plan, students often describe the data and sources without connecting them.

During planning, do four things. First, read the prompt carefully and identify the research question you're answering. Sometimes it's given; sometimes you need to formulate it from the data. Second, study the data and identify the two or three most important findings. Don't try to report everything. Third, read the source extracts and decide how each relates to your findings: does it support, contrast with, or help explain them? Fourth, sketch a section plan with approximate word counts.

For a five-hundred-word paper, a reasonable allocation might be: introduction with research question and brief literature context, around one hundred words; method summary, fifty to seventy words; results, around one hundred and twenty words; discussion, including comparison with sources, implications, and limitations, around one hundred and fifty to one hundred and eighty words; and a brief conclusion of forty to fifty words. Use headings if the prompt allows; they help both you and the reader.

Now, drafting. In the introduction, move quickly from context to gap to research question. Don't spend a hundred words on general background. In the method section, summarise what was done based on the information provided; you don't need to invent detail. In results, report the key findings precisely, using appropriate trend and comparison language, and keep interpretation out. The discussion is where most marks are earned: interpret the findings, connect them explicitly to the sources, and state at least one specific limitation. A common weakness is a discussion that just repeats results. Ask yourself: what does each finding mean, and how does it relate to what the sources say?

During checking, focus on four things: that your research question, results, and conclusion are aligned; that claims are appropriately hedged given the limited data; that citations to the sources are accurate and consistent; and that your word count is within range.

Finally, let me mention what distinguishes the strongest scripts. They synthesise sources rather than summarising them separately. They calibrate certainty carefully, recognising that a small dataset supports only tentative conclusions. They include a specific limitation that shows real understanding of the data. And they maintain clear academic prose throughout, even in the final paragraphs when time pressure is highest.`,
    },
    genreMoves: [
      { move: "Introduction: context → gap → RQ", signal: "Recent research... However... This paper asks...", purpose: "Frames the inquiry efficiently" },
      { move: "Method summary", signal: "Data were drawn from... / The analysis compared...", purpose: "Establishes credibility briefly" },
      { move: "Results", signal: "As Table 1 shows... / X was higher than Y...", purpose: "Reports key findings without interpretation" },
      { move: "Discussion", signal: "This may reflect... consistent with (Source)... A limitation is...", purpose: "Interprets, synthesises sources, acknowledges limits" },
      { move: "Conclusion", signal: "These findings suggest... Further research...", purpose: "States contribution and direction concisely" },
    ],
    teach: [
      "Time plan for 60 minutes: 10-12 min reading/planning, ~40 min drafting, 8-10 min checking.",
      "Select two or three key findings; reporting everything leaves no room for discussion.",
      "Map each source to a finding before drafting: supports, contrasts, or explains?",
      "Word allocation for 500 words: intro ~100, method ~60, results ~120, discussion ~170, conclusion ~50.",
      "Use headings if permitted; they enforce structure under pressure.",
      "The discussion earns the most marks: interpret, synthesise sources, state a specific limitation.",
      "Final check: RQ-results-conclusion alignment, hedging proportional to data, accurate citations, word count.",
    ],
    keyLanguage: [
      { phrase: "This paper asks whether / to what extent...", meaning: "States the research question", academicUse: "End of introduction", weakAlternative: "I want to find out about..." },
      { phrase: "Data were drawn from...", meaning: "Compact method statement", academicUse: "Method summary", weakAlternative: "We got some data from somewhere." },
      { phrase: "The most notable finding was that...", meaning: "Highlights key result", academicUse: "Results section", weakAlternative: "There were many interesting results." },
      { phrase: "This pattern is consistent with X's (year) observation that...", meaning: "Synthesises source with finding", academicUse: "Discussion", weakAlternative: "X also said something similar." },
      { phrase: "Given the small sample, these findings should be interpreted cautiously.", meaning: "Specific limitation", academicUse: "Discussion: limitations", weakAlternative: "There are some limitations." },
      { phrase: "Taken together, the evidence suggests...", meaning: "Concluding synthesis", academicUse: "Conclusion", weakAlternative: "In conclusion, everything shows..." },
    ],
    seminarPrompts: [
      "What aspects of research writing are most difficult to maintain under time pressure? How can you practise them?",
      "Is it acceptable to formulate your own research question from provided data, or should you always use the prompt's wording?",
      "How do timed research tasks differ from real research writing? What do they measure well, and what do they miss?",
    ],
    productionBrief: {
      task: "Timed simulation. You receive a small dataset comparing the writing scores of students who used peer review vs tutor-only feedback over one semester, plus three short source extracts. Write a short research paper with headings (Introduction, Method, Results, Discussion, Conclusion).",
      timeMinutes: 60,
      wordOrSpeakTarget: "400-600 words",
      successCriteria: [
        "Clear research question aligned with results and conclusion",
        "Results reported precisely and selectively without interpretation",
        "Discussion interprets findings and synthesises all sources",
        "At least one specific, well-explained limitation",
        "Coherent academic prose, accurate citations and appropriate hedging throughout",
      ],
    },
    annotatedModel: {
      label: "Timed paper extract: Results and Discussion (approx. 175 words)",
      text: `RESULTS
Mean writing scores in the peer review group rose from 58 to 67 over the semester, compared with an increase from 59 to 63 in the tutor-only group. The largest gains in the peer review group occurred in the 'organisation' criterion, whereas gains in 'accuracy' were similar across groups.

DISCUSSION
The most notable finding is that peer review was associated with greater overall improvement, concentrated in organisation. This pattern is consistent with Diaz's (2021) observation that students learn most from evaluating others' structure, possibly because reviewing makes organisational choices visible. The similar accuracy gains, by contrast, align with Chen's (2020) finding that untrained peers rarely address grammar effectively. For instructors, these results suggest that peer review may be particularly valuable for developing higher-order writing skills. Given the small sample (n = 40) and the absence of random assignment, however, these findings should be interpreted cautiously; differences in group motivation cannot be ruled out.`,
      annotations: [
        "Results report key figures precisely and selectively, with no interpretation.",
        "The discussion opens by restating the key finding with hedged causal language ('was associated with').",
        "Two sources are synthesised with specific findings, each explaining a different aspect of the results.",
        "An implication is stated for a specific audience and appropriately hedged.",
        "A specific limitation (sample size, assignment) is linked to an alternative explanation. (Data and sources are fictional for practice.)",
      ],
    },
    pitfalls: [
      "Starting to write without identifying the research question and key findings",
      "Reporting every data point and leaving little time for discussion",
      "Summarising sources separately instead of linking them to findings",
      "Overclaiming from a small dataset or omitting limitations",
    ],
    checks: [
      { question: "How does the lecturer recommend allocating 60 minutes?", answer: "About 10-12 minutes for reading and planning, 40 minutes for drafting, and 8-10 minutes for checking." },
      { question: "According to the lecture, which section earns the most marks and why?", answer: "The discussion, because it requires interpretation, synthesis with sources, and recognition of limitations, demonstrating critical thinking." },
      { question: "Your data shows Group A improved by 12 points and Group B by 3. Write a results sentence and a separate discussion sentence.", answer: "Results: 'Group A's scores increased by 12 points, compared with 3 points for Group B.' Discussion: 'This difference may reflect the additional practice opportunities available to Group A.'" },
      { question: "Write a specific limitation for a study of 25 volunteers at one university over four weeks.", answer: "Example: 'The small, self-selected sample from a single institution and the four-week timeframe limit generalisability and leave long-term effects unexamined.'" },
      { question: "How could the timed research paper strategy help you write a rapid evidence briefing for a manager or committee?", answer: "Quickly identifying the key question, selecting the most important findings, linking them to relevant evidence, stating limitations and giving a clear conclusion produces a credible, decision-ready brief under time pressure." },
    ],
    studyMinutes: 28,
  }),
};
