import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG401_PACKS_A: Record<string, DeepWritingPack> = {
  "Research question clarity": writingPack({
    lectureTitle: "Formulating Research Questions: Focus, Feasibility and Significance",
    learningOutcomes: [
      "Evaluate research questions for focus, researchability, feasibility and significance",
      "Refine broad topics into precise, answerable research questions",
      "Align research questions with appropriate methods and scope",
    ],
    whyItMatters:
      "The research question determines every subsequent decision: which literature to review, what data to collect, how to analyse it and what can be concluded. Vague or unanswerable questions are the most common reason student research projects struggle. A well-formulated question makes a project manageable and its contribution clear.",
    preTask:
      "Consider the topic 'social media and language learning'. Write three possible research questions. Then decide which one could realistically be answered in a 3,000-word project with one semester of data collection.",
    input: {
      kind: "reading",
      title: "From Topic to Question: The Architecture of a Researchable Inquiry",
      text: `Most research projects begin not with a question but with a topic: an area of interest, or a puzzle noticed in practice. The transition from topic to research question is one of the most consequential and most underestimated steps in the research process. A topic such as "technology in language education" can generate thousands of possible studies. A research question narrows this space to a single, answerable inquiry.

Effective research questions share four characteristics. The first is focus. A focused question addresses a specific phenomenon, population, and context. "How does technology affect language learning?" lacks focus on every dimension: it does not specify which technology, which aspect of learning, which learners, or which setting. A more focused version might ask: "How do first-year international students at an English-medium university use automated writing feedback tools when revising academic essays?" Each added element narrows the scope and clarifies what data would be relevant.

The second characteristic is researchability. A researchable question can be answered through systematic inquiry, whether empirical, textual, or theoretical. Questions that are primarily evaluative or normative, such as "Should universities ban AI writing tools?", are difficult to answer through research alone, because they depend on values as well as evidence. Such questions can be reformulated to address researchable components: "What are students' and lecturers' perceptions of the effects of AI writing tools on learning?" The normative question may still inform the discussion, but the research question itself must be answerable with data.

The third characteristic is feasibility. A question may be focused and researchable yet impossible to answer within the constraints of a particular project. Feasibility depends on time, access to participants or sources, ethical approval, the researcher's skills, and available resources. A student with one semester cannot conduct a longitudinal study of language development over five years. Recognising these constraints early prevents projects from collapsing midway.

The fourth characteristic is significance. A good research question matters to someone: to researchers working in the field, to practitioners, or to policymakers. Significance is often established through the literature review, which shows what is already known and where gaps remain. A question that has been answered conclusively many times offers little contribution, while one that addresses a genuine gap, a new context, or a contested finding has clear value.

Research questions also imply methods. "To what extent" and "what is the relationship between" questions often suggest quantitative approaches, such as surveys or experiments. "How" and "why" questions frequently point to qualitative approaches, such as interviews or case studies, that explore processes and meanings. Writers should check that the wording of the question aligns with the method they intend to use; a mismatch suggests that either the question or the method needs revision.

Finally, research questions often evolve. Early reading may reveal that a question has already been answered, or pilot data may show that participants interpret a concept differently from the researcher. Refining the question in response is not a failure but a normal part of rigorous research. What matters is that the final question is clearly stated and accurately reflects what the study actually investigates.`,
    },
    genreMoves: [
      { move: "Identify the territory", signal: "Broad topic area and its importance", purpose: "Situates the question in a field" },
      { move: "Narrow focus", signal: "Specify phenomenon, population, context", purpose: "Makes the question precise" },
      { move: "Establish the gap", signal: "Few studies have examined... / It remains unclear...", purpose: "Demonstrates significance" },
      { move: "State the research question(s)", signal: "This study asks: ... / RQ1: ...", purpose: "Defines the inquiry explicitly" },
      { move: "Align with method", signal: "To address this question, ... was employed", purpose: "Shows the question is answerable with the chosen design" },
    ],
    teach: [
      "Apply the four tests: focus (what, who, where), researchability (answerable with evidence), feasibility (time, access, ethics, skills), significance (fills a gap).",
      "Convert normative questions ('Should X...?') into researchable components ('What are the effects/perceptions of X?').",
      "Question word signals method: 'to what extent / relationship between' → often quantitative; 'how / why / in what ways' → often qualitative.",
      "Avoid yes/no research questions; they limit analysis. 'Does X affect Y?' becomes 'How, and to what extent, does X affect Y?'",
      "Define key terms in the question operationally: what counts as 'engagement' or 'success' in your study?",
      "Use sub-questions to break complex inquiries into manageable parts, each answerable with specific data.",
      "Revise the question as the project develops; the final version must match what the study actually did.",
    ],
    keyLanguage: [
      { phrase: "This study investigates the extent to which...", meaning: "States a quantitative-leaning aim", academicUse: "Research aim statement", weakAlternative: "This study looks at whether..." },
      { phrase: "In what ways do X perceive/use Y?", meaning: "Qualitative-leaning question", academicUse: "Exploring processes and meanings", weakAlternative: "What do X think about Y?" },
      { phrase: "Few studies have examined... in the context of...", meaning: "Identifies a gap", academicUse: "Establishing significance", weakAlternative: "Nobody has studied this." },
      { phrase: "operationalised as...", meaning: "Defines how a concept is measured", academicUse: "Clarifying key terms in a research question", weakAlternative: "meaning more or less..." },
      { phrase: "The following sub-questions guide the study: ...", meaning: "Introduces subsidiary questions", academicUse: "Breaking down complex inquiries", weakAlternative: "Also I want to know..." },
      { phrase: "Within the constraints of..., ...", meaning: "Acknowledges feasibility limits", academicUse: "Justifying scope", weakAlternative: "Because I didn't have time..." },
    ],
    seminarPrompts: [
      "Can a research question be too narrow? At what point does focus become triviality?",
      "Who decides what is 'significant' in research? How might funding, disciplines or institutions shape significance?",
      "Should students be encouraged to revise their research questions after data collection? What are the ethical considerations?",
    ],
    productionBrief: {
      task: "Starting from a broad topic of your choice in education, language or society, develop a research question through three drafts. For each draft, evaluate it against the four criteria. Finish with a 120-150 word justification of your final question, including its significance and the method it implies.",
      timeMinutes: 30,
      wordOrSpeakTarget: "3 question drafts with evaluations + 120-150 word justification",
      successCriteria: [
        "Final question is focused on a specific phenomenon, population and context",
        "Question is researchable and not purely normative",
        "Feasibility is explicitly considered",
        "Significance is justified with reference to a gap",
        "Implied method aligns with the question's wording",
      ],
    },
    annotatedModel: {
      label: "Research question justification paragraph",
      text: `Automated writing feedback tools are now widely available to university students, yet research on their use has focused largely on accuracy gains in short, controlled writing tasks. Few studies have examined how students integrate such feedback into the revision of extended academic assignments, particularly in English-medium universities where many students write in an additional language. This study therefore asks: How do first-year international students at one English-medium university use automated feedback when revising academic essays, and what factors influence whether they accept or reject its suggestions? The question is deliberately exploratory, reflecting the limited existing evidence, and its focus on processes and decisions suggests a qualitative design combining screen recordings with follow-up interviews. Restricting the study to one cohort of approximately fifteen participants makes it feasible within a single semester, while still generating detailed insight relevant to writing instructors and academic support services.`,
      annotations: [
        "The opening sentence establishes the territory and characterises the existing research focus.",
        "'Few studies have examined...' identifies the gap, establishing significance.",
        "The research question specifies phenomenon (use of feedback), population (first-year international students) and context (one English-medium university), with a sub-question.",
        "The writer aligns the 'how' question with a qualitative method and justifies the exploratory approach.",
        "Feasibility (one cohort, one semester) and audience relevance are stated explicitly.",
      ],
    },
    pitfalls: [
      "Questions so broad that no single study could answer them",
      "Normative 'should' questions presented as research questions",
      "Mismatch between question wording and planned method",
      "Ignoring feasibility constraints until data collection begins",
    ],
    checks: [
      { question: "What are the four characteristics of effective research questions according to the reading?", answer: "Focus, researchability, feasibility, and significance." },
      { question: "Why is 'Should universities ban AI writing tools?' difficult to answer through research alone?", answer: "Because it is normative, depending on values as well as evidence; it needs reformulating into researchable components such as perceptions or effects." },
      { question: "Refine: 'How does social media affect students?'", answer: "Example: 'To what extent is daily time spent on short-video platforms associated with self-reported concentration difficulties among second-year undergraduates at one university?'" },
      { question: "A student plans interviews with ten teachers but their question is 'What is the relationship between class size and test scores across the country?' What is the problem?", answer: "The question implies a large-scale quantitative design, but interviews with ten teachers cannot answer it; either the question or the method must be revised." },
      { question: "How does the logic of refining research questions apply to defining a problem in a workplace project?", answer: "Clarifying exactly what problem, for whom, in what context, and whether it can be addressed with available time and resources prevents wasted effort and ensures the project produces useful, actionable results." },
    ],
    studyMinutes: 27,
  }),

  "Source evaluation and credibility": writingPack({
    lectureTitle: "Evaluating Sources: Authority, Method, Currency and Purpose",
    learningOutcomes: [
      "Apply systematic criteria to evaluate the credibility of academic and non-academic sources",
      "Distinguish between source types (peer-reviewed research, grey literature, media, opinion)",
      "Represent source limitations accurately when integrating evidence into writing",
    ],
    whyItMatters:
      "At C1 level, using sources is not enough; markers expect you to judge their quality and signal that judgement in your writing. With vast amounts of information available, including AI-generated content, the ability to evaluate credibility is a core research and civic skill.",
    preTask:
      "You find three sources on the effect of bilingualism on cognitive ability: a peer-reviewed meta-analysis, a popular science magazine article, and a blog by a parent. Rank them for use in an essay and justify your ranking.",
    input: {
      kind: "reading",
      title: "Beyond 'Is It Peer-Reviewed?': A Framework for Judging Sources",
      text: `Students are often advised to use "reliable sources," and many interpret this as a simple rule: peer-reviewed journal articles are acceptable, everything else is not. While peer review is an important quality signal, this binary approach is inadequate for serious research. Peer-reviewed studies vary considerably in quality, and some non-peer-reviewed sources, such as government statistics or reports from respected research institutes, are highly valuable. Evaluating sources requires a more nuanced framework, considering at least four dimensions: authority, method, currency, and purpose.

Authority concerns who produced the source and on what basis they speak. Relevant questions include: What are the author's qualifications and institutional affiliations? Has the author published widely in this field? Is the publisher reputable, and does the journal have rigorous editorial processes? Authority is not the same as fame. A well-known commentator writing outside their field may carry less authority on a specific question than a lesser-known specialist.

Method is perhaps the most important criterion for empirical research, and the one students most often neglect. How was the evidence produced? For a quantitative study, writers should consider sample size, sampling method, and whether the design supports causal claims. A survey of two hundred volunteers from one university cannot establish patterns for all students nationally. An observational study showing correlation cannot, on its own, demonstrate causation. For qualitative research, writers should consider the depth of data, the transparency of analysis, and whether the researcher acknowledges their own position. Meta-analyses and systematic reviews, which combine results from many studies, generally provide stronger evidence than individual studies, though their quality depends on the studies included.

Currency refers to how recent a source is and whether its information remains valid. In rapidly changing fields such as educational technology, a study from fifteen years ago may describe tools and behaviours that no longer exist. In other fields, older foundational works remain essential. The question is not simply "Is it recent?" but "Is it still relevant to my question, and has it been superseded or challenged?"

Purpose concerns why the source was produced. Academic research aims, at least in principle, to advance knowledge. Other sources may aim to persuade, sell, entertain, or advocate. A report on online learning commissioned by a technology company is not necessarily unreliable, but its purpose should prompt careful scrutiny of its methods and conclusions. Similarly, advocacy organisations may produce useful data while framing it to support particular positions.

Evaluation should not remain invisible. Strong academic writing signals source quality to the reader. Phrases such as "a large-scale longitudinal study," "a small exploratory survey," or "an industry-funded report" help readers weigh evidence appropriately. Writers can also acknowledge limitations directly: "Although this study's sample was limited to one institution, its findings are consistent with larger national surveys." Such evaluative framing demonstrates critical engagement and allows the writer to use imperfect sources responsibly rather than avoiding them entirely or citing them uncritically.

Finally, the emergence of AI-generated text adds new challenges. Writers should verify that cited sources exist, check claims against original publications, and be cautious of content without clear authorship or provenance.`,
    },
    genreMoves: [
      { move: "Identify source type", signal: "a peer-reviewed study / a government report / an industry white paper", purpose: "Signals the nature of the evidence" },
      { move: "Characterise method or scope", signal: "a large-scale longitudinal study of... / a small survey of...", purpose: "Helps readers weigh the evidence" },
      { move: "Report the finding", signal: "found that / reported that / claimed that", purpose: "Presents the evidence itself" },
      { move: "Evaluate", signal: "Although limited by..., / However, the study's design does not allow...", purpose: "Shows critical judgement of quality" },
      { move: "Position relative to other evidence", signal: "consistent with / contrasts with", purpose: "Situates the source in the wider literature" },
    ],
    teach: [
      "Use four criteria: authority (who and on what basis), method (how evidence was produced), currency (still valid?), purpose (why produced).",
      "Peer review is a signal, not a guarantee. A peer-reviewed study with 30 self-selected participants is weaker evidence than a large government dataset.",
      "Correlation ≠ causation: check whether the design (experiment, longitudinal, cross-sectional) supports the claims the source makes.",
      "Prefer systematic reviews and meta-analyses for 'what does the evidence say?' claims, but check what studies they include.",
      "Signal quality in your prose: describe the source's design or scope when you introduce it.",
      "Funding and purpose are not automatic disqualifiers, but they require closer scrutiny of method and framing.",
      "Verify that every cited source exists and says what you claim, especially when material originated from AI tools or secondary citations.",
    ],
    keyLanguage: [
      { phrase: "a large-scale longitudinal study", meaning: "Signals strong design", academicUse: "Introducing robust evidence", weakAlternative: "a good study" },
      { phrase: "a small-scale exploratory study", meaning: "Signals limited scope", academicUse: "Introducing tentative evidence", weakAlternative: "a study" },
      { phrase: "The study's design does not permit causal inference.", meaning: "Identifies methodological limitation", academicUse: "Critical evaluation", weakAlternative: "This study is bad." },
      { phrase: "commissioned by / funded by...", meaning: "Notes source purpose or interest", academicUse: "Flagging potential bias", weakAlternative: "This is just advertising." },
      { phrase: "consistent with / at odds with earlier findings", meaning: "Positions a source", academicUse: "Situating evidence in the literature", weakAlternative: "same as / different from others" },
      { phrase: "Although limited to..., the findings...", meaning: "Concedes limitation while using evidence", academicUse: "Responsible use of imperfect sources", weakAlternative: "(ignoring limitations)" },
    ],
    seminarPrompts: [
      "Is it ever appropriate to cite non-academic sources such as news articles, blogs or social media in academic work? Under what conditions?",
      "How should researchers respond to sources that are methodologically strong but funded by organisations with clear interests?",
      "What new responsibilities do AI-generated texts create for researchers and students?",
    ],
    productionBrief: {
      task: "Evaluate three provided source abstracts on screen time and adolescent wellbeing (a meta-analysis, an industry-funded survey, a qualitative interview study) using the four criteria. Then write a paragraph that integrates all three with appropriate evaluative framing.",
      timeMinutes: 30,
      wordOrSpeakTarget: "Evaluation grid + integrated paragraph of 180-220 words",
      successCriteria: [
        "Each source is evaluated on authority, method, currency and purpose",
        "Evaluative framing in the paragraph signals each source's strength and limitations",
        "Claims are calibrated to the strength of each source",
        "Sources are positioned relative to one another",
        "Precise, formal academic language",
      ],
    },
    annotatedModel: {
      label: "Paragraph with evaluative framing",
      text: `Evidence on the relationship between screen time and adolescent wellbeing is mixed, and its interpretation depends heavily on study design. A recent meta-analysis of over eighty studies found only a small negative association between total screen time and wellbeing, suggesting that public concern may be disproportionate to the measured effect. However, most included studies were cross-sectional, which does not permit causal inference. An industry-funded survey of 2,000 parents reported that educational apps improved children's concentration, but because the findings rely on parental perception and the sponsor produces such apps, they should be treated with caution. In contrast, a small-scale qualitative study of twenty adolescents offers a more nuanced picture: participants distinguished between passive scrolling, which they associated with low mood, and active communication with friends, which they experienced as supportive. Although limited in scope, this study suggests that the type of screen activity may matter more than its duration, a possibility that larger studies have only begun to examine.`,
      annotations: [
        "The opening frames the issue and signals that design affects interpretation.",
        "The meta-analysis is characterised by scope, and its limitation (cross-sectional studies) is noted.",
        "The industry survey is introduced with method (parental perception) and purpose (sponsor), justifying caution.",
        "The qualitative study is framed as small-scale but nuanced; its contribution is distinguished from the others.",
        "The final sentence evaluates and positions the qualitative finding relative to larger studies.",
      ],
    },
    pitfalls: [
      "Treating all peer-reviewed sources as equally strong",
      "Ignoring methodology when reporting findings",
      "Dismissing sources solely because of funding without examining method",
      "Citing sources found via AI or secondary citations without verifying them",
    ],
    checks: [
      { question: "What four dimensions of source evaluation does the reading propose?", answer: "Authority, method, currency, and purpose." },
      { question: "Why is 'Is it peer-reviewed?' an inadequate test on its own?", answer: "Peer-reviewed studies vary in quality, and some non-peer-reviewed sources (e.g. government statistics, research institute reports) are highly valuable." },
      { question: "Add evaluative framing: 'Smith (2022) found that remote workers are more productive.'", answer: "Example: 'A cross-sectional survey of 150 self-selected remote workers (Smith, 2022) reported higher self-rated productivity, although self-report and sampling limit the generalisability of this finding.'" },
      { question: "A source is a 2009 study on students' use of mobile phones in class. Is it suitable for a 2026 essay?", answer: "Probably not for current behaviour, since technology and usage have changed greatly; it might be cited for historical comparison or if its findings have been replicated recently." },
      { question: "How can source evaluation skills help you as a citizen reading news about health or politics?", answer: "Checking who produced information, how evidence was gathered, how recent it is and why it was published helps you distinguish reliable reports from misleading or biased claims." },
    ],
    studyMinutes: 27,
  }),

  "Synthesizing across sources": writingPack({
    lectureTitle: "Synthesis: Building Arguments Across Multiple Sources",
    learningOutcomes: [
      "Distinguish synthesis from serial summary of sources",
      "Organise source material by themes, agreements and tensions rather than by author",
      "Use synthesis language to show convergence, divergence and complementarity",
    ],
    whyItMatters:
      "At advanced levels, markers expect writing that brings sources into conversation with each other. Serial summary ('Smith says... Jones says...') shows reading but not thinking. Synthesis shows that you have understood the field well enough to identify patterns, conflicts and gaps, and to position your own argument within it.",
    preTask:
      "Read three short abstracts on peer feedback. Instead of summarising each, write one sentence that identifies what they agree on and one that identifies where they differ.",
    input: {
      kind: "model_analysis",
      title: "From Source-by-Source to Theme-by-Theme: Analysing Synthesis",
      text: `Synthesis is the process of combining information and ideas from multiple sources to create a new understanding that goes beyond any single source. It is central to literature reviews, research introductions, and evidence-based essays. Yet many writers default to a different pattern: serial summary, in which each source is described in turn, often in a separate paragraph. This analysis contrasts the two approaches using a set of four fictional studies on peer feedback in university writing courses.

In the serial summary version, the paragraph read: "Ahmed (2018) studied peer feedback in a first-year writing course and found that students' revisions improved after receiving peer comments. Brooks (2019) surveyed 300 students and reported that many distrusted peer feedback. Chen (2020) found that training improved the quality of peer comments. Diaz (2021) interviewed students who said that giving feedback helped them more than receiving it." Each sentence is accurate, but the paragraph is organised by author rather than by idea. The reader must work out how the studies relate to one another. The writer's own analytical contribution is absent.

In the synthesised version, the same material was reorganised: "Research on peer feedback suggests a tension between its measurable benefits and students' perceptions of it. Revisions have been shown to improve following peer comments (Ahmed, 2018), yet many students report distrusting the feedback they receive (Brooks, 2019). This apparent contradiction may be partly explained by variations in feedback quality: Chen (2020) found that training substantially improved the usefulness of peer comments, implying that distrust may reflect untrained rather than inherently unreliable peers. Moreover, the benefits of peer review may lie less in receiving feedback than in providing it, as students in Diaz's (2021) interviews reported. Taken together, these findings suggest that peer feedback is most valuable when students are trained and when the act of reviewing is recognised as a learning activity in itself."

Several features characterise the synthesised version. First, it opens with a claim generated by the writer from reading across sources: the tension between benefits and perceptions. Second, sources are grouped by their relationship to this claim. Third, the writer uses explicit synthesis language to show how the studies relate: "yet" marks contrast, "may be partly explained by" proposes a connection, "implying" draws an inference, and "Moreover" adds a complementary point. Fourth, the writer offers an interpretation that no single study states: that distrust may result from lack of training. Finally, the paragraph closes with an integrated conclusion that combines all four studies.

A useful preparatory tool for synthesis is a synthesis matrix, a table in which sources form the rows and key themes or questions form the columns. Filling the matrix reveals patterns: which sources address the same theme, where they agree, where they conflict, and where gaps remain. Writing from the matrix, theme by theme, naturally produces synthesised paragraphs rather than serial summaries.

Synthesis also requires caution. Writers must not overstate agreement between sources or attribute to a study a conclusion it does not reach. Interpretive connections, such as the suggestion about training and distrust, should be hedged and clearly marked as the writer's inference.`,
    },
    genreMoves: [
      { move: "State a synthesising claim", signal: "Research on X suggests a tension/consensus...", purpose: "Frames the paragraph with the writer's insight" },
      { move: "Group convergent sources", signal: "Several studies report... (A; B; C)", purpose: "Shows agreement across the literature" },
      { move: "Highlight divergence", signal: "yet / in contrast / however, X found...", purpose: "Identifies conflicting evidence" },
      { move: "Explain or connect", signal: "This may be explained by... / implying that...", purpose: "Offers the writer's interpretation of relationships" },
      { move: "Integrate", signal: "Taken together, these findings suggest...", purpose: "Draws a conclusion beyond any single source" },
    ],
    teach: [
      "Organise by theme, not by author. Each paragraph should be about an idea; sources serve the idea.",
      "Build a synthesis matrix (sources × themes) before drafting; write from the columns, not the rows.",
      "Open with a claim you generated from reading across sources, such as a tension, consensus, or gap.",
      "Use relationship language: convergence ('consistent with', 'similarly'), divergence ('in contrast', 'yet'), explanation ('may be explained by'), complement ('moreover', 'extends').",
      "Group citations for shared findings: '(Ahmed, 2018; Chen, 2020)'.",
      "Hedge and mark your own inferences clearly: 'implying that', 'this may suggest'.",
      "Never overstate agreement or attribute conclusions a source does not make.",
    ],
    keyLanguage: [
      { phrase: "Research on X suggests a tension between...", meaning: "Synthesising claim identifying conflict", academicUse: "Opening a synthesis paragraph", weakAlternative: "Many people have studied X." },
      { phrase: "This finding is consistent with...", meaning: "Shows convergence", academicUse: "Linking agreeing sources", weakAlternative: "Also another study says the same." },
      { phrase: "In contrast, ...", meaning: "Shows divergence", academicUse: "Introducing conflicting evidence", weakAlternative: "But another writer thinks differently." },
      { phrase: "This apparent contradiction may be explained by...", meaning: "Reconciles conflicting findings", academicUse: "Writer's interpretive contribution", weakAlternative: "Maybe both are right." },
      { phrase: "X extends this work by...", meaning: "Shows complementarity", academicUse: "Linking sources that build on each other", weakAlternative: "X also did research." },
      { phrase: "Taken together, these findings suggest...", meaning: "Integrates multiple sources", academicUse: "Concluding a synthesis paragraph", weakAlternative: "So all the studies are about X." },
    ],
    seminarPrompts: [
      "Is synthesis an act of interpretation or summary? Where is the boundary between legitimate synthesis and imposing your own view on sources?",
      "How should a writer handle a single study that contradicts a strong consensus?",
      "Why might serial summary persist even in advanced academic writing?",
    ],
    productionBrief: {
      task: "Using four provided abstracts on bilingual education outcomes, build a synthesis matrix with at least three themes. Then write a synthesised paragraph that opens with your own claim and uses at least four types of relationship language.",
      timeMinutes: 30,
      wordOrSpeakTarget: "Synthesis matrix + paragraph of 200-240 words",
      successCriteria: [
        "Matrix identifies meaningful themes across sources",
        "Paragraph is organised by idea, not by author",
        "Opens with a synthesising claim generated by the writer",
        "Uses relationship language to show convergence, divergence and explanation",
        "Interpretive inferences are hedged and attributable to the writer",
      ],
    },
    annotatedModel: {
      label: "Synthesised paragraph: peer feedback research",
      text: `Research on peer feedback suggests a tension between its measurable benefits and students' perceptions of it. Revisions have been shown to improve following peer comments (Ahmed, 2018), yet many students report distrusting the feedback they receive (Brooks, 2019). This apparent contradiction may be partly explained by variations in feedback quality: Chen (2020) found that training substantially improved the usefulness of peer comments, implying that distrust may reflect untrained rather than inherently unreliable peers. Moreover, the benefits of peer review may lie less in receiving feedback than in providing it, as students in Diaz's (2021) interviews reported. Taken together, these findings suggest that peer feedback is most valuable when students are trained and when the act of reviewing is recognised as a learning activity in itself.`,
      annotations: [
        "The opening claim (a tension) is generated by the writer from reading across sources.",
        "'yet' juxtaposes two divergent findings in one sentence.",
        "'This apparent contradiction may be partly explained by...' introduces the writer's hedged interpretation, supported by Chen.",
        "'Moreover' adds a complementary perspective (giving vs receiving feedback).",
        "'Taken together' integrates all four sources into a conclusion no single study states. (Studies are fictional for practice.)",
      ],
    },
    pitfalls: [
      "Writing one paragraph per source",
      "Listing sources chronologically without showing relationships",
      "Overstating agreement or inventing connections not supported by sources",
      "Failing to mark which interpretations are the writer's own",
    ],
    checks: [
      { question: "What is the main difference between serial summary and synthesis?", answer: "Serial summary describes sources one by one, organised by author; synthesis organises by idea and shows how sources relate to create new understanding." },
      { question: "What is a synthesis matrix?", answer: "A table with sources as rows and themes or questions as columns, used to identify patterns, agreements, conflicts and gaps before writing." },
      { question: "Synthesise: 'Lee (2019) found online tutoring improved grades. Kim (2020) found no effect. Park (2021) found effects only for students with stable internet.'", answer: "Example: 'Evidence on online tutoring is mixed: Lee (2019) reported improved grades, whereas Kim (2020) found no effect. Park's (2021) finding that benefits appeared only for students with stable internet may help explain this discrepancy.'" },
      { question: "Identify the problem: 'Taken together, all studies prove that peer feedback is always effective.'", answer: "It overstates agreement and certainty ('all', 'prove', 'always'); synthesis should reflect nuance and hedge interpretations." },
      { question: "How is synthesis useful when briefing a manager on customer feedback from multiple channels?", answer: "Rather than reporting each channel separately, you identify common themes, conflicting signals and possible explanations, giving the manager an integrated picture that supports decisions." },
    ],
    studyMinutes: 28,
  }),

  "Literature-review paragraph moves": writingPack({
    lectureTitle: "Literature Review Paragraphs: Mapping, Evaluating and Positioning",
    learningOutcomes: [
      "Identify the rhetorical moves typical of literature review paragraphs",
      "Write review paragraphs that map research, evaluate it and identify gaps",
      "Use tense and reporting verbs strategically in literature reviews",
    ],
    whyItMatters:
      "A literature review is not a list of what you have read. It is an argument about the state of knowledge that justifies your research. Markers and journal reviewers look for reviews that evaluate, connect and lead logically to a gap your work addresses.",
    preTask:
      "Read a literature review paragraph and underline every reporting verb (e.g. found, argued, suggested). What does the choice of each verb tell you about the writer's attitude to the source?",
    input: {
      kind: "reading",
      title: "The Literature Review as Argument",
      text: `Novice researchers often think of the literature review as a necessary but descriptive section: a demonstration that they have read widely before beginning their own work. Experienced researchers view it differently. A literature review constructs an argument about what is known, how well it is known, and what remains unknown. It positions the researcher's own study as a logical and necessary response to the state of the field. Each paragraph within a review contributes to this argument through a series of identifiable rhetorical moves.

The first move is establishing a theme or line of research. Rather than opening with a single study, effective review paragraphs begin with a statement that characterises a body of work: "A substantial body of research has examined the effects of extensive reading on vocabulary development." This sentence orients the reader and signals that the paragraph will synthesise multiple studies around a theme.

The second move is reporting and synthesising key findings. Here the writer presents what research has shown, typically grouping studies that reach similar conclusions and highlighting important contrasts. Citation practices vary within this move. Information-prominent citations, in which the author's name appears in parentheses, emphasise findings: "Extensive reading has been associated with gains in vocabulary breadth (Nakamura, 2017; Ortiz, 2019)." Author-prominent citations, in which the author is the grammatical subject, emphasise the researcher's contribution or position: "Nakamura (2017) argued that these gains depend on the volume of reading." Writers choose between these forms depending on whether the finding or the researcher is more important to the argument.

The third move is evaluating the research. This involves commenting on the strengths and limitations of studies, either individually or collectively. Evaluation might address methods ("most studies have relied on short-term post-tests"), samples ("participants have been predominantly school-age learners"), or theoretical frameworks. Evaluation is what distinguishes a review from an annotated bibliography.

The fourth move is identifying a gap. Based on the evaluation, the writer shows what has not been adequately addressed: a population not studied, a method not used, a question unanswered, or a contradiction unresolved. "However, relatively little is known about the long-term effects of extensive reading on academic vocabulary among university students." Gap statements often use contrastive signals and expressions of limited knowledge.

The fifth move, often appearing at the end of the review section rather than every paragraph, is positioning the present study: explaining how it responds to the identified gap.

Tense choices in literature reviews carry meaning. The present perfect ("Research has shown") is common when describing an area of research that continues to be relevant. The past simple ("Nakamura found") reports specific studies as completed events. The present simple ("Ortiz argues") presents ideas as current and still under discussion. Reporting verbs similarly convey stance: "demonstrates" suggests the writer accepts the finding, "claims" suggests some distance, and "suggests" signals tentativeness. Skilled writers use these choices deliberately to guide the reader's evaluation of the literature.`,
    },
    genreMoves: [
      { move: "Establish a research theme", signal: "A substantial body of research has examined...", purpose: "Orients the reader to a line of inquiry" },
      { move: "Report and synthesise findings", signal: "(Author, year; Author, year) / Author (year) found...", purpose: "Presents what is known" },
      { move: "Evaluate the research", signal: "Most studies have relied on... / However, these findings are limited by...", purpose: "Assesses the quality and scope of evidence" },
      { move: "Identify a gap", signal: "Relatively little is known about... / remains unclear", purpose: "Shows what needs further investigation" },
      { move: "Position the present study", signal: "The present study addresses this gap by...", purpose: "Justifies the research being reported" },
    ],
    teach: [
      "Open review paragraphs with a theme, not a single study: 'A growing body of research...' rather than 'Smith (2018) studied...'.",
      "Choose citation type purposefully: information-prominent for findings; author-prominent when the researcher's position or contribution matters.",
      "Evaluate collectively where possible: 'Most of these studies...' shows command of the field.",
      "Gap statements need justification from the evaluation, not just assertion: show why the gap matters.",
      "Present perfect for ongoing research areas ('has examined'); past simple for specific studies ('found'); present for current ideas ('argues').",
      "Reporting verbs carry stance: demonstrate/show (accept), suggest/indicate (tentative), claim/assert (distance).",
      "Each paragraph should advance the review's overall argument towards your research gap.",
    ],
    keyLanguage: [
      { phrase: "A substantial body of research has examined...", meaning: "Establishes a research theme", academicUse: "Opening a review paragraph", weakAlternative: "Many people did research on..." },
      { phrase: "has been associated with... (A, year; B, year)", meaning: "Information-prominent synthesis", academicUse: "Reporting convergent findings", weakAlternative: "A said this and B said this." },
      { phrase: "Author (year) argued that...", meaning: "Author-prominent citation", academicUse: "Emphasising a researcher's position", weakAlternative: "In Author's book he says..." },
      { phrase: "Most studies to date have relied on...", meaning: "Collective evaluation", academicUse: "Evaluating methodological patterns", weakAlternative: "The studies are not good." },
      { phrase: "Relatively little is known about...", meaning: "Identifies a gap", academicUse: "Gap statement", weakAlternative: "Nobody studied..." },
      { phrase: "The present study addresses this gap by...", meaning: "Positions own research", academicUse: "End of literature review", weakAlternative: "So I did my research." },
    ],
    seminarPrompts: [
      "Is it possible to write a literature review that is purely objective? Where does the writer's argument enter?",
      "How do you decide which studies to include and exclude? What are the risks of selective reviewing?",
      "Do literature reviews in your field follow these moves? What differences have you noticed?",
    ],
    productionBrief: {
      task: "Write a literature review paragraph on a topic of your choice using at least four sources (real or provided). Include all four core moves (theme, synthesis, evaluation, gap) and use at least two citation types and three different reporting verbs chosen for stance.",
      timeMinutes: 30,
      wordOrSpeakTarget: "200-250 words",
      successCriteria: [
        "Opens with a research theme rather than a single study",
        "Synthesises findings with appropriate citation types",
        "Evaluates research collectively and/or individually",
        "Identifies a justified gap",
        "Tense and reporting verbs are used purposefully",
      ],
    },
    annotatedModel: {
      label: "Literature review paragraph: extensive reading",
      text: `A substantial body of research has examined the effects of extensive reading on second language vocabulary development. Gains in vocabulary breadth have been consistently reported across a range of contexts (Nakamura, 2017; Ortiz, 2019; Sato, 2020), and Nakamura (2017) argued that these gains depend primarily on the volume of reading rather than on specific text types. However, the evidence base has notable limitations. Most studies to date have relied on short-term post-tests administered within weeks of the reading programme, which leaves open the question of retention. Moreover, participants have been predominantly secondary school learners, and the few studies involving university students have focused on general rather than academic vocabulary (Ortiz, 2019). Relatively little is therefore known about whether extensive reading supports the long-term acquisition of academic vocabulary among university-level learners, a population for whom such vocabulary is essential.`,
      annotations: [
        "Theme: the paragraph opens by characterising a body of research (present perfect).",
        "Synthesis: information-prominent citations group convergent findings; author-prominent 'Nakamura argued' highlights a position.",
        "Evaluation: 'However, the evidence base has notable limitations' introduces collective evaluation of methods and samples.",
        "'Moreover' adds a second limitation, building the case for a gap.",
        "Gap: 'Relatively little is therefore known...' follows logically from the evaluation, and significance is stated. (Sources are fictional for practice.)",
      ],
    },
    pitfalls: [
      "Writing an annotated list with one study per paragraph",
      "Reporting without evaluating",
      "Asserting a gap that is not supported by the review",
      "Using 'says' for every source regardless of stance",
    ],
    checks: [
      { question: "What five rhetorical moves does the reading describe for literature reviews?", answer: "Establishing a theme, reporting and synthesising findings, evaluating research, identifying a gap, and positioning the present study." },
      { question: "When would you use an author-prominent citation rather than an information-prominent one?", answer: "When the researcher's contribution or position is important to the argument, rather than just the finding." },
      { question: "Rewrite as a theme-opening sentence: 'Brown (2016) studied motivation in online courses.'", answer: "Example: 'A growing body of research has investigated learner motivation in online courses (Brown, 2016; ...).'" },
      { question: "Write a gap statement following this evaluation: 'Most studies of mobile learning have focused on vocabulary.'", answer: "Example: 'Relatively little is known, however, about how mobile learning applications support the development of extended writing skills.'" },
      { question: "How do literature review moves resemble the 'background and rationale' section of a business proposal?", answer: "Both summarise what is already known or done, evaluate its limitations, identify an unmet need or gap, and position the proposal as a response to that gap." },
    ],
    studyMinutes: 28,
  }),

  "Methods/results language patterns": writingPack({
    lectureTitle: "Writing Methods and Results: Precision, Replicability and Objectivity",
    learningOutcomes: [
      "Describe research procedures with sufficient detail for replication",
      "Report results objectively, separating findings from interpretation",
      "Use tense, voice and reporting language conventional in methods and results sections",
    ],
    whyItMatters:
      "Methods and results sections are where research credibility is established. Vague methods prevent readers from evaluating or replicating a study; results mixed with interpretation make it hard to separate evidence from opinion. These sections follow distinctive conventions that readers in many disciplines expect.",
    preTask:
      "Read this sentence: 'We asked some students questions and they mostly liked the app.' List everything a reader would need to know to understand or replicate this procedure.",
    input: {
      kind: "reading",
      title: "Saying What You Did and What You Found",
      text: `In empirical research, the methods and results sections serve complementary but distinct purposes. The methods section describes how the study was conducted, with enough detail for a competent researcher to replicate it or, at minimum, to evaluate whether the procedures were appropriate. The results section reports what the study found, presenting data clearly and objectively, usually without extended interpretation. Each section has characteristic language patterns that reflect these purposes.

A methods section typically addresses several elements: the research design, participants or materials, instruments, procedures, and analysis. Participants are described in terms relevant to the research question: number, recruitment method, and key characteristics such as age range, proficiency level, or discipline. "Thirty-two first-year undergraduates (aged 18-21) enrolled in an academic writing course were recruited through course announcements" is far more informative than "some students participated." Instruments, such as questionnaires, tests, or interview protocols, are described with information about their development or source and, where relevant, their reliability. Procedures are reported in chronological order, often with time frames: "Participants completed a pre-test in week one, used the feedback tool for six weeks, and completed a post-test in week eight."

Tense and voice in methods sections follow recognisable conventions. Because the study has been completed, the past simple predominates. The passive voice is common, particularly in the sciences, because it foregrounds procedures rather than researchers: "Data were collected through semi-structured interviews." However, many journals in the social sciences and humanities now accept or encourage the active voice with "we" or "I," especially when the researcher's decisions are significant: "We selected participants who had no prior experience with the tool."

The results section reports findings in a logical order, often following the sequence of research questions. Quantitative results are presented with appropriate statistics and frequently with tables or figures. The text should guide the reader to the most important findings rather than repeating every number shown in a table: "As Table 2 shows, post-test scores were significantly higher than pre-test scores." Qualitative results are often organised by themes, illustrated with representative quotations from participants.

A crucial principle is the separation of reporting and interpretation. In the results section, writers state what was found; in the discussion section, they explain what it means. A results sentence might read: "Participants in the feedback group revised an average of 4.2 sentences per essay, compared with 1.8 in the control group." Interpretation such as "This suggests that automated feedback encourages more extensive revision" belongs in the discussion. Some disciplines combine results and discussion in one section, but even then, writers typically present a finding before interpreting it.

Language in results sections is precise and measured. Writers avoid evaluative adjectives like "impressive" or "disappointing" and use neutral reporting verbs such as "showed," "indicated," and "revealed." Where statistical tests are used, terms such as "significant" should be reserved for statistical significance, not used loosely to mean "important." Precise, neutral reporting allows readers to form their own judgement of the evidence before encountering the writer's interpretation.`,
    },
    genreMoves: [
      { move: "Describe design and participants", signal: "A mixed-methods design was adopted... / Thirty-two participants...", purpose: "Establishes who and what was studied" },
      { move: "Describe instruments and procedures", signal: "Data were collected through... over six weeks", purpose: "Enables evaluation and replication" },
      { move: "Describe analysis", signal: "Responses were coded thematically... / A paired t-test was used...", purpose: "Shows how data were processed" },
      { move: "Report results by research question", signal: "In relation to RQ1, ... / As Table 2 shows, ...", purpose: "Presents findings in logical order" },
      { move: "Highlight key findings without interpretation", signal: "showed / revealed / was significantly higher", purpose: "Separates evidence from interpretation" },
    ],
    teach: [
      "Replicability test: could another researcher repeat your study from your methods section? Include who, how many, how recruited, what instruments, what sequence, what analysis.",
      "Past simple dominates methods and results because the study is complete.",
      "Passive voice foregrounds procedures ('Data were collected'); active 'we' foregrounds researcher decisions. Check journal or course conventions.",
      "Results should follow research-question order and point readers to key findings in tables, not repeat every figure.",
      "Keep interpretation out of results: report what, not why. Save 'This suggests...' for the discussion.",
      "Reserve 'significant' for statistical significance in quantitative work.",
      "In qualitative results, organise by theme and illustrate each theme with a brief representative quotation.",
    ],
    keyLanguage: [
      { phrase: "Participants were recruited through...", meaning: "Describes sampling", academicUse: "Methods: participants subsection", weakAlternative: "We found some people." },
      { phrase: "Data were collected by means of...", meaning: "Describes instruments", academicUse: "Methods: data collection", weakAlternative: "We used some questions." },
      { phrase: "Responses were coded thematically using...", meaning: "Describes qualitative analysis", academicUse: "Methods: analysis", weakAlternative: "We read the answers." },
      { phrase: "As Table X shows, ...", meaning: "Directs reader to data", academicUse: "Results: highlighting key figures", weakAlternative: "Look at the table." },
      { phrase: "X was significantly higher than Y (p < .05)", meaning: "Reports statistical significance", academicUse: "Results: quantitative findings", weakAlternative: "X was very much higher." },
      { phrase: "Three main themes emerged: ...", meaning: "Introduces qualitative findings", academicUse: "Results: thematic reporting", weakAlternative: "People said many things." },
      { phrase: "compared with...", meaning: "Neutral comparison", academicUse: "Reporting differences between groups", weakAlternative: "which was much better than..." },
    ],
    seminarPrompts: [
      "Why might researchers be tempted to interpret results in the results section? What are the consequences for readers?",
      "Is the passive voice in methods sections a convention worth keeping, or does it hide the researcher's role?",
      "How detailed should a methods section be in a short student project compared with a journal article?",
    ],
    productionBrief: {
      task: "You are given notes on a small study (participants, procedure, instruments, raw findings). Write a methods paragraph and a results paragraph following the conventions discussed. Do not include interpretation in the results.",
      timeMinutes: 30,
      wordOrSpeakTarget: "Methods 120-150 words + results 100-130 words",
      successCriteria: [
        "Methods include design, participants, instruments, procedure and analysis with replicable detail",
        "Tense and voice are conventional and consistent",
        "Results are organised logically and highlight key findings",
        "No interpretation or evaluative language in results",
        "Precise, neutral reporting language",
      ],
    },
    annotatedModel: {
      label: "Methods and results extract",
      text: `METHODS: Thirty-two first-year undergraduates (aged 18-21) enrolled in an academic writing course at one English-medium university were recruited through course announcements. Participants were randomly assigned to a feedback group (n = 16), which used an automated writing feedback tool, or a control group (n = 16), which received no automated feedback. Both groups wrote a 400-word argumentative essay in week one and revised it in week two. All revisions were tracked electronically, and the number of sentences altered was counted by two independent raters (inter-rater agreement: 92%).

RESULTS: Participants in the feedback group revised an average of 4.2 sentences per essay, compared with 1.8 in the control group. This difference was statistically significant (p < .01). As Table 1 shows, the largest difference occurred in sentence-level grammatical changes, whereas changes to paragraph organisation were similar across groups.`,
      annotations: [
        "Participants are described by number, age, context and recruitment method.",
        "Design (random assignment, two groups) and procedure (week-by-week sequence) are stated precisely, mainly in the passive.",
        "Analysis and reliability (two raters, agreement figure) support credibility.",
        "Results report figures neutrally ('compared with') and use 'significant' only in its statistical sense.",
        "The final sentence directs readers to the table and reports a pattern without explaining it. (Data are illustrative.)",
      ],
    },
    pitfalls: [
      "Vague participant descriptions ('some students')",
      "Omitting procedural details needed for replication",
      "Interpreting or evaluating findings in the results section",
      "Using 'significant' to mean 'important'",
    ],
    checks: [
      { question: "What is the main purpose of a methods section?", answer: "To describe how the study was conducted in enough detail for another researcher to replicate or evaluate it." },
      { question: "Why should interpretation be kept out of the results section?", answer: "So readers can evaluate the evidence before encountering the writer's interpretation; interpretation belongs in the discussion." },
      { question: "Improve: 'We gave some students a test before and after.'", answer: "Example: 'Twenty-four second-year students completed a 40-item vocabulary test in week one (pre-test) and an equivalent version in week ten (post-test).'" },
      { question: "Identify the problem: 'The impressive results clearly show that the app is excellent.'", answer: "It uses evaluative language ('impressive', 'excellent') and interpretation in what should be neutral reporting; results should state findings objectively." },
      { question: "How are methods-and-results conventions useful in writing a workplace incident or audit report?", answer: "Clearly describing what was checked, how and when (methods) and what was found (results), separately from recommendations, makes the report credible, verifiable and easier to act on." },
    ],
    studyMinutes: 27,
  }),

  "Discussion and limitation moves": writingPack({
    lectureTitle: "Writing the Discussion: Interpretation, Comparison, Implication and Limitation",
    learningOutcomes: [
      "Identify and sequence the typical moves of a discussion section",
      "Interpret findings in relation to research questions and previous literature",
      "Write limitations that are honest, specific and constructive",
    ],
    whyItMatters:
      "The discussion is where research becomes meaningful. It is often the section that markers and reviewers read most closely to judge the writer's critical thinking. A strong discussion explains what findings mean, how they relate to existing knowledge, and what their limitations are, without overclaiming or simply repeating results.",
    preTask:
      "A study finds that students who used flashcard apps learned more vocabulary than those who did not. List three possible explanations and two possible limitations of this finding.",
    input: {
      kind: "reading",
      title: "Making Meaning from Findings: The Rhetoric of Discussion",
      text: `If the results section answers the question "What did the study find?", the discussion answers "What does it mean?" This shift from reporting to interpretation requires a different rhetorical stance. Writers move from neutral description to argument, explaining their findings, relating them to existing research, and considering their significance and limitations. Studies of research articles across disciplines have identified a set of moves that commonly structure this section.

Discussions frequently begin by restating the main findings in relation to the research questions. This is not a repetition of the results section but a concise reminder that reorients the reader: "This study set out to examine whether automated feedback influences the extent of student revision. The findings indicate that it does, particularly at the sentence level." Beginning in this way connects the discussion explicitly to the study's purpose.

The second move is interpreting the findings. Writers offer explanations for what they found, drawing on theory and on features of the study context. Interpretation is necessarily tentative, and hedging is essential: "One possible explanation is that the tool's immediate, specific suggestions lowered the effort required to identify errors." Where findings are unexpected, writers should acknowledge this and consider alternative explanations rather than ignoring the anomaly.

The third move is comparing findings with previous research. Writers indicate whether their results confirm, extend, or contradict earlier studies, and why. "This finding is consistent with Chen (2020), who reported similar sentence-level gains, but contrasts with Ahmed (2018), who found broader structural revisions. The difference may reflect Ahmed's use of human rather than automated feedback." Such comparisons situate the study within the scholarly conversation and demonstrate its contribution.

The fourth move is discussing implications. Writers consider what their findings mean for theory, practice, or policy. In applied fields such as education, practical implications are particularly valued: "For writing instructors, these results suggest that automated tools may be most useful as a support for sentence-level editing, while structural revision may require human guidance." Implications should follow logically from the findings and be appropriately hedged.

The fifth move is acknowledging limitations. Every study has limitations, and acknowledging them is a mark of scholarly integrity rather than weakness. Effective limitation statements are specific, explain the potential effect on findings, and, where possible, indicate how future research could address them. "The sample was drawn from a single institution, which may limit generalisability to other contexts; future studies could compare students across universities with different writing curricula." Vague statements such as "This study has some limitations" add little. Equally, writers should avoid undermining their study with an excessive list of minor limitations.

The final move often involves suggesting directions for future research, which may grow naturally from the limitations. Discussions may then lead into a brief conclusion that summarises the study's contribution.

The order of these moves can vary, and moves can be repeated: a discussion might interpret, compare, and draw implications for one finding before turning to the next. What matters is that each finding is not merely restated but explained, connected, and evaluated.`,
    },
    genreMoves: [
      { move: "Restate key findings", signal: "This study set out to... The findings indicate...", purpose: "Reorients the reader to the research purpose" },
      { move: "Interpret", signal: "One possible explanation is that...", purpose: "Explains what the findings mean" },
      { move: "Compare with literature", signal: "consistent with / contrasts with... This may reflect...", purpose: "Situates findings in existing research" },
      { move: "State implications", signal: "These results suggest that practitioners...", purpose: "Shows significance for theory or practice" },
      { move: "Acknowledge limitations and future research", signal: "may limit generalisability; future studies could...", purpose: "Demonstrates integrity and points forward" },
    ],
    teach: [
      "Open with a concise restatement linked to the research question, not a repetition of all results.",
      "Interpretations must be hedged: 'One possible explanation...', 'This may reflect...'.",
      "Address unexpected findings directly and offer alternative explanations.",
      "Compare explicitly with named prior studies and explain differences (sample, method, context).",
      "Implications should be specific to an audience (instructors, policymakers, researchers) and proportionate to the evidence.",
      "Limitation formula: specific limitation + potential effect on findings + how future research could address it.",
      "Select the two or three most important limitations; a long list of trivial ones undermines confidence.",
    ],
    keyLanguage: [
      { phrase: "This study set out to examine...", meaning: "Restates the purpose", academicUse: "Opening the discussion", weakAlternative: "As I said before..." },
      { phrase: "One possible explanation for this is that...", meaning: "Hedged interpretation", academicUse: "Interpreting findings", weakAlternative: "The reason is definitely..." },
      { phrase: "This finding is consistent with / contrasts with...", meaning: "Comparison with literature", academicUse: "Situating results", weakAlternative: "Other people found the same." },
      { phrase: "The difference may reflect...", meaning: "Explains discrepancy", academicUse: "Reconciling contrasting findings", weakAlternative: "Maybe they did it wrong." },
      { phrase: "These results have implications for...", meaning: "Introduces significance", academicUse: "Implications move", weakAlternative: "This is useful for everyone." },
      { phrase: "which may limit the generalisability of...", meaning: "Specifies limitation effect", academicUse: "Limitation statement", weakAlternative: "There are some problems." },
      { phrase: "Future research could usefully explore...", meaning: "Suggests further work", academicUse: "Future research move", weakAlternative: "More research is needed." },
    ],
    seminarPrompts: [
      "Is acknowledging limitations a genuine scholarly virtue or a ritual? How can limitation statements be made meaningful?",
      "How far should researchers go in drawing practical implications from small studies?",
      "What should a researcher do when findings contradict their hypothesis or prior research?",
    ],
    productionBrief: {
      task: "Using the results of the automated feedback study (or results provided by your tutor), write a discussion section of three paragraphs including restatement, interpretation, comparison with at least two prior studies, implications, and two specific limitations with future research directions.",
      timeMinutes: 35,
      wordOrSpeakTarget: "300-350 words",
      successCriteria: [
        "All five discussion moves are present and logically sequenced",
        "Interpretations are hedged and plausible",
        "Comparisons with prior research explain similarities and differences",
        "Implications are specific and proportionate",
        "Limitations are specific, explain effects, and suggest future research",
      ],
    },
    annotatedModel: {
      label: "Discussion extract: automated feedback study",
      text: `This study set out to examine whether automated feedback influences the extent of student revision. The findings indicate that it does, particularly at the sentence level. One possible explanation is that the tool's immediate, specific suggestions reduced the effort required to locate errors, making revision more manageable. This finding is consistent with Chen (2020), who reported similar sentence-level gains, but contrasts with Ahmed (2018), who observed broader structural revisions. The difference may reflect Ahmed's use of human tutors, whose comments addressed argument and organisation. For writing instructors, these results suggest that automated tools may be most useful for supporting sentence-level editing, while structural revision may still require human guidance. Two limitations should be noted. The sample was drawn from a single institution, which may limit generalisability; and the two-week timeframe did not allow examination of whether revision habits persisted. Future research could usefully compare cohorts across institutions over a full semester.`,
      annotations: [
        "Restatement links findings directly to the research purpose.",
        "Interpretation is hedged ('One possible explanation...') and grounded in the tool's features.",
        "Comparison confirms one study and contrasts another, with a plausible reason for the difference.",
        "Implications target a specific audience and are proportionate to the evidence.",
        "Two specific limitations are explained and lead to a concrete future research direction. (Studies are fictional for practice.)",
      ],
    },
    pitfalls: [
      "Repeating results without interpreting them",
      "Overclaiming causal explanations or broad implications",
      "Ignoring findings that contradict expectations or prior studies",
      "Vague limitations ('This study has some limitations')",
    ],
    checks: [
      { question: "What is the main difference in purpose between results and discussion sections?", answer: "Results report what was found; the discussion explains what it means, relates it to other research, and considers implications and limitations." },
      { question: "What three elements make a limitation statement effective?", answer: "It is specific, explains the potential effect on findings, and indicates how future research could address it." },
      { question: "Improve: 'This study has limitations because the sample was small.'", answer: "Example: 'The sample of 24 participants limits statistical power and generalisability; future studies with larger, multi-site samples could test whether the effect holds more widely.'" },
      { question: "Your study found no effect, but a prior study found a strong effect. Write a comparison sentence.", answer: "Example: 'This finding contrasts with Lee (2019), who reported substantial gains; the difference may reflect Lee's longer intervention period or the higher proficiency of her participants.'" },
      { question: "How could the discussion moves help structure a post-project review in a workplace?", answer: "Restate outcomes, interpret why they happened, compare with previous projects, draw implications for future practice, and acknowledge limitations, giving a balanced, useful evaluation rather than just a list of results." },
    ],
    studyMinutes: 28,
  }),
};
