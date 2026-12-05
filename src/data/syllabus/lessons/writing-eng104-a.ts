import type { DeepWritingPack } from "./types";
import { writingPack } from "./writing-pack-builder";

export const ENG104_PACKS_A: Record<string, DeepWritingPack> = {
  "Organising ideas before writing (Cambridge-style planning)": writingPack({
    lectureTitle: "Plan First, Write Once: Organising Ideas Before You Draft",
    learningOutcomes: [
      "Analyse a writing prompt into topic, task verb and limits before writing",
      "Generate ideas and sort them into a controlling idea plus two or three support points",
      "Produce a one-line plan that a reader could follow without seeing the paragraph",
    ],
    whyItMatters:
      "Most weak student paragraphs are not weak because of grammar. They are weak because the writer started typing before deciding what the paragraph should prove. Five minutes of planning saves fifteen minutes of rewriting, and in timed exams it is the difference between a focused answer and a list of unconnected thoughts.",
    preTask:
      "Look at this prompt: 'Explain one advantage of studying in a group.' In two minutes, write every idea that comes to mind. Then circle the one idea you could explain best with an example.",
    input: {
      kind: "reading",
      title: "Why Good Writers Spend Time Not Writing",
      text: `When teachers watch students write in examinations, they often notice the same pattern. The moment the question appears, many students begin their first sentence. They feel that time is short, so every minute should produce words on the page. Yet when these paragraphs are marked, they frequently drift away from the question, repeat the same point, or end without a clear message. The problem began before the first sentence was written.

Experienced academic writers behave differently. Studies of writing processes have shown that skilled writers spend a noticeable part of their time planning, especially at the start of a task. They read the question slowly and identify three things: the topic, the task, and the limits. In the prompt "Explain one advantage of studying in a group," the topic is group study, the task is to explain, and the limit is one advantage. A writer who notices the word "one" will not waste time listing five advantages superficially.

The second stage is generating ideas. At this point, quantity matters more than quality. Writers might make a quick list, draw a simple mind map, or ask themselves questions such as why, how, and for whom. A student writing about group study might note: sharing notes, explaining ideas aloud, motivation, different strengths, less loneliness. None of these is yet a paragraph; they are raw material.

The third stage is selecting and ordering. Here the writer chooses a controlling idea, the single point the paragraph will prove, and decides which notes support it. If the controlling idea is that explaining ideas aloud improves understanding, then "less loneliness" probably does not belong, even if it is true. Good planning is as much about leaving ideas out as putting them in. The writer then puts the support in a logical order: perhaps a reason first, then an example, then a result.

Finally, many writers produce a short plan of one or two lines. For example: "Group study helps because explaining aloud reveals gaps; example of explaining a formula to a classmate; result: better exam recall." This plan acts like a map. If the writer becomes lost while drafting, they can return to it and check whether each sentence still fits.

Some students worry that planning wastes time in a timed exam. In practice, the opposite is usually true. A writer with a clear plan writes faster because they are not deciding what to say and how to say it at the same moment. Separating thinking from writing reduces mental load. For a twenty-minute paragraph task, three or four minutes of planning is a reasonable investment. It turns writing from a search for ideas into the simpler job of expressing ideas you have already chosen.`,
    },
    genreMoves: [
      { move: "Decode the prompt", signal: "Underline the task verb (explain, compare, describe) and any number limit", purpose: "Prevents answering a different question from the one set" },
      { move: "Generate raw ideas", signal: "Quick list, mind map, or why/how/who questions", purpose: "Collects more material than you need so you can choose the best" },
      { move: "Select a controlling idea", signal: "One sentence: 'This paragraph will show that...'", purpose: "Gives the paragraph a single job" },
      { move: "Order the support", signal: "Reason → example → result, or most to least important", purpose: "Creates a logical path for the reader" },
      { move: "Write a one-line map", signal: "Short note with arrows or semicolons", purpose: "Lets you check every sentence against the plan while drafting" },
    ],
    teach: [
      "Task verbs set the paragraph type: 'explain' wants reasons, 'describe' wants features, 'compare' wants similarities and differences. Circle the verb before anything else.",
      "Number words in a prompt (one, two, main) are limits, not suggestions. Writing about three advantages when the question asks for one usually lowers the task-achievement score.",
      "Brainstorming should be fast and uncritical. Judge ideas only after you have at least five; early judging stops useful ideas from appearing.",
      "Choose the idea you can support best, not the idea that sounds most impressive. A simple point with a clear example beats an ambitious point with no evidence.",
      "Cutting is part of planning. If a note is true but does not support the controlling idea, move it to a different paragraph or leave it out.",
      "A plan uses notes, not sentences. Keywords and arrows are faster to write and easier to scan while drafting.",
      "In a 20-minute task, spend about 3-4 minutes on planning, 13-14 on drafting, and 2-3 on checking. Write these times on your paper at the start.",
    ],
    keyLanguage: [
      { phrase: "This paragraph will show that...", meaning: "A planning sentence stating the single point", academicUse: "Used privately in planning to fix the controlling idea before drafting", weakAlternative: "I will write about many things related to..." },
      { phrase: "The main reason is that...", meaning: "Introduces the strongest supporting reason", academicUse: "Turns a planning note into the first support sentence", weakAlternative: "There are a lot of reasons, like..." },
      { phrase: "For instance, ...", meaning: "Introduces a specific example", academicUse: "Signals that a general claim is now being illustrated", weakAlternative: "Like when..." },
      { phrase: "As a result, ...", meaning: "Shows the outcome of the reason or example", academicUse: "Connects support back to the controlling idea", weakAlternative: "So then..." },
      { phrase: "One clear advantage of X is...", meaning: "Names a single benefit precisely", academicUse: "Answers 'explain one advantage' prompts directly", weakAlternative: "X is good because it has many good points." },
      { phrase: "In particular, ...", meaning: "Narrows a broad idea to a specific part", academicUse: "Moves from a general reason to the detail you will explain", weakAlternative: "Especially, ..." },
    ],
    seminarPrompts: [
      "Some writers say they 'discover what they think' only by drafting. Is planning first always the best approach, or does it depend on the task and the writer?",
      "Why might students under exam pressure skip planning even when they know it helps? What could a teacher or test designer do about this?",
      "Compare a plan for a paragraph with a plan for a spoken answer in a seminar. What is similar, and what must be different?",
    ],
    productionBrief: {
      task: "Respond to the prompt: 'Explain one way that technology has changed how students study.' First submit your planning notes (task verb, brainstorm list, controlling idea, one-line map). Then write the paragraph from your plan.",
      timeMinutes: 20,
      wordOrSpeakTarget: "Plan of 20-40 words in notes + paragraph of 100-120 words",
      successCriteria: [
        "Task achievement: the paragraph answers the exact question, including the limit of one way",
        "Organisation: the paragraph follows the order shown in the one-line map",
        "Selection: every support sentence connects to the controlling idea; unrelated brainstorm notes are left out",
        "Language: uses at least two signals such as 'For instance' and 'As a result' accurately",
        "Planning evidence: notes show a brainstorm wider than the final paragraph, proving choices were made",
      ],
    },
    annotatedModel: {
      label: "Plan and paragraph: one advantage of group study",
      text: `PLAN: explain / ONE advantage → explaining aloud reveals gaps → e.g. teaching a formula to a classmate → result: stronger recall.

One clear advantage of studying in a group is that explaining ideas aloud shows students what they do not yet understand. When learners read notes silently, they often feel confident because the material looks familiar. However, familiarity is not the same as understanding. For instance, a student who tries to explain a statistics formula to a classmate may realise halfway through that she cannot say why the formula works. This moment is uncomfortable, but it is useful, because it shows her exactly what to review. In particular, the questions other group members ask force the speaker to give reasons rather than repeat definitions. As a result, students who regularly explain material to peers tend to remember it more accurately in examinations. Group study, therefore, is valuable not only for sharing notes but for testing understanding.`,
      annotations: [
        "The plan line decodes the prompt (explain, one advantage) and fixes the order: reason, example, result.",
        "Sentence 1 states the controlling idea taken directly from the plan; the reader knows the paragraph's single job.",
        "Sentences 2-3 give the reason: silent reading creates false confidence. 'However' introduces the key distinction.",
        "The 'For instance' sentence turns the abstract reason into a concrete, believable scene.",
        "'As a result' links the support back to the controlling idea; the final sentence closes the loop without adding a new point.",
      ],
    },
    pitfalls: [
      "Starting the paragraph before identifying the task verb, then describing when the question asked you to explain",
      "Including every brainstorm idea because it feels wasteful to leave anything out",
      "Writing the plan in full sentences, which takes as long as writing the paragraph",
      "Abandoning the plan halfway through drafting instead of checking sentences against it",
    ],
    checks: [
      { question: "Name the three things the reading says a writer should identify in a prompt.", answer: "The topic, the task (shown by the task verb), and the limits (such as 'one advantage')." },
      { question: "According to the reading, why does planning often make writers faster in timed exams?", answer: "Because it separates deciding what to say from deciding how to say it, which reduces mental load during drafting." },
      { question: "Your brainstorm for 'Explain one benefit of part-time work for students' includes: money, time management, CV experience, tiredness, meeting people. Choose a controlling idea and say which note you would cut and why.", answer: "Example: controlling idea = part-time work develops time management. Cut 'tiredness' because it is a disadvantage and does not support the benefit; 'money' could also be cut as it is a different benefit." },
      { question: "Rewrite this weak plan as a one-line map: 'I will talk about online learning and how it is good and bad and some examples.'", answer: "Example: explain / one benefit → flexible timing → e.g. working student watches recorded lectures at night → result: fewer missed classes." },
      { question: "How could the same planning steps help you prepare a two-minute spoken answer in a seminar?", answer: "You decode the question, brainstorm quickly, select one main point, order reason-example-result, and keep a short note to glance at, so your talk stays focused instead of wandering." },
    ],
    studyMinutes: 25,
  }),

  "Linking words for addition, contrast, result": writingPack({
    lectureTitle: "Signposts for the Reader: Addition, Contrast and Result",
    learningOutcomes: [
      "Distinguish linking words for addition, contrast and result by meaning and grammar",
      "Punctuate sentence connectors (However,) and conjunctions (but, so) correctly",
      "Revise a paragraph to remove overused or illogical linkers",
    ],
    whyItMatters:
      "Linking words tell a reader how two ideas are related before they finish reading the sentence. A wrong linker does more damage than a missing one: if you write 'however' where you mean 'in addition', the reader expects a contrast and becomes confused. Markers in academic courses notice both accuracy and range.",
    preTask:
      "Read these pairs and decide the relationship (adding, contrasting, or showing a result): (1) Online classes are flexible. Some students feel isolated. (2) The library extended its hours. More students used it in the evening.",
    input: {
      kind: "reading",
      title: "Small Words, Big Signals: How Linkers Guide Readers",
      text: `Readers of academic texts are constantly predicting. As they move from one sentence to the next, they ask a silent question: how is this new idea connected to the last one? Linking words answer that question in advance. When a reader sees "however," they prepare for a contrast. When they see "as a result," they expect a consequence. In this way, linkers act like road signs that reduce the effort of reading.

Three relationships appear in almost every academic paragraph. The first is addition, where the writer adds a further point of the same kind. Common signals include "in addition," "furthermore," "moreover," and the simpler "also." For example: "Peer feedback helps students notice errors. In addition, it encourages them to read their own work more critically." Both sentences describe benefits, so the relationship is addition.

The second relationship is contrast, where the new idea differs from or limits the previous one. Typical signals are "however," "in contrast," "on the other hand," "although," and "whereas." Consider: "Many students prefer printed textbooks. However, digital versions are cheaper and easier to search." The second sentence introduces a different perspective, and "however" warns the reader of that change in direction.

The third relationship is result, where the second idea happens because of the first. Signals include "therefore," "as a result," "consequently," and "so." For example: "The university introduced free bus passes for students. As a result, attendance at early morning classes increased." The linker makes the causal connection explicit, so the reader does not have to guess.

Grammar matters as much as meaning. Some linkers are sentence connectors, such as "however" and "therefore." They usually begin a new sentence and are followed by a comma. Others are conjunctions, such as "but" and "so," which join two clauses inside one sentence: "The course was difficult, but most students passed." A third group, including "although" and "whereas," introduces a dependent clause: "Although the course was difficult, most students passed." Mixing these groups produces common errors, such as "However the course was difficult, most students passed."

Finally, more linkers do not mean better writing. A paragraph in which every sentence begins with "Moreover" or "Furthermore" sounds mechanical, and readers start to ignore the signals. Some relationships are already clear from the content, especially when sentences follow a natural sequence. Skilled writers use linkers where the connection might otherwise be unclear, and they vary their position, sometimes placing "however" in the middle of a sentence: "Digital textbooks, however, can be tiring to read on screen." The goal is not decoration but clarity. Each linker should make a promise about the relationship between ideas, and the next sentence should keep that promise.`,
    },
    genreMoves: [
      { move: "State a point", signal: "Plain claim sentence", purpose: "Gives the reader an idea to connect to" },
      { move: "Add a parallel point", signal: "In addition, / Furthermore, / also", purpose: "Builds the case with a second idea of the same type" },
      { move: "Introduce a contrast or limit", signal: "However, / In contrast, / Although...", purpose: "Shows balance and prevents one-sided claims" },
      { move: "Draw a result", signal: "As a result, / Therefore, / Consequently,", purpose: "Shows what follows logically from the previous ideas" },
    ],
    teach: [
      "Choose the linker by relationship first, then by formality. 'Also' and 'in addition' both add, but 'in addition' sounds more academic at the start of a sentence.",
      "Sentence connectors (However, Therefore, In addition) start a new sentence and take a comma. They cannot join two clauses with only a comma: 'It was cheap, however it broke' is a comma splice.",
      "'But' and 'so' are conjunctions that join clauses in one sentence. In formal writing, avoid starting sentences with them; use 'However' or 'Therefore' instead.",
      "'Although' and 'whereas' create a dependent clause that needs a main clause: 'Although it was cheap, it broke quickly.' Never write 'Although... but...'.",
      "'On the other hand' should introduce the second side of a comparison. Do not use it simply to add another point.",
      "Aim for one linker every two or three sentences in a short paragraph. If every sentence starts with a linker, delete the ones where the relationship is already obvious.",
      "Move connectors inside the sentence for variety: 'The results, however, were mixed.' This also sounds more natural to expert readers.",
    ],
    keyLanguage: [
      { phrase: "In addition, ...", meaning: "Adds a further point of the same kind", academicUse: "Introduces a second supporting reason in a paragraph", weakAlternative: "And also..." },
      { phrase: "Furthermore, ...", meaning: "Adds a stronger or more important point", academicUse: "Builds an argument towards its strongest support", weakAlternative: "Plus..." },
      { phrase: "However, ...", meaning: "Introduces a contrasting idea", academicUse: "Signals a limitation or opposite view after a claim", weakAlternative: "But, ... (at sentence start)" },
      { phrase: "Whereas X..., Y...", meaning: "Contrasts two things within one sentence", academicUse: "Compares two groups or options concisely", weakAlternative: "X is like this but Y is not like this." },
      { phrase: "As a result, ...", meaning: "Introduces a consequence", academicUse: "Connects a cause to its effect in a cause-effect chain", weakAlternative: "So because of that..." },
      { phrase: "Therefore, ...", meaning: "Introduces a logical conclusion", academicUse: "Draws a conclusion from evidence just presented", weakAlternative: "That's why..." },
      { phrase: "Although..., ...", meaning: "Concedes a point while making another", academicUse: "Shows balanced thinking in one complex sentence", weakAlternative: "Although..., but..." },
    ],
    seminarPrompts: [
      "Can a paragraph be clear with almost no linking words? What else creates connection between sentences?",
      "Why do you think lists of linkers in textbooks sometimes lead to worse writing rather than better writing?",
      "Compare how linkers work in your first language and in English. Are there any that do not translate directly, and how could that cause errors?",
    ],
    productionBrief: {
      task: "Write a paragraph on 'Should universities record all lectures?' Include at least one addition, one contrast, and one result relationship. Then underline each linker and label its function in the margin.",
      timeMinutes: 20,
      wordOrSpeakTarget: "100-130 words",
      successCriteria: [
        "Accuracy: each linker matches the real relationship between the ideas",
        "Grammar: connectors are punctuated correctly; no comma splices or 'although...but' errors",
        "Range: uses at least four different linkers without repeating any",
        "Natural density: linkers appear where needed, not at the start of every sentence",
        "Content: the paragraph has a clear position on the question",
      ],
    },
    annotatedModel: {
      label: "Paragraph: recorded lectures",
      text: `Recording lectures can make university teaching more accessible to a wider range of students. Students who work part-time or care for family members often miss live classes, and recordings allow them to catch up at a suitable time. In addition, learners who are still developing their English can pause and replay difficult sections, which helps them take more complete notes. However, recordings may also reduce attendance, since some students assume they can always watch later and then fall behind. Although this risk is real, it can be managed by linking recordings to short weekly quizzes. As a result, students are encouraged to engage regularly rather than leaving everything until the exam period. Therefore, universities should record lectures, but they should combine recordings with structures that keep students actively involved.`,
      annotations: [
        "The opening sentence makes a claim; no linker is needed because it starts the paragraph.",
        "'In addition' adds a second benefit of the same type (accessibility for language learners).",
        "'However' signals a turn to a disadvantage, giving balance.",
        "'Although' concedes the risk inside one sentence while proposing a solution; note there is no 'but'.",
        "'As a result' shows the effect of the quiz solution; 'Therefore' draws the overall conclusion from the whole paragraph.",
      ],
    },
    pitfalls: [
      "Using 'on the other hand' to add a point that does not contrast",
      "Joining two sentences with 'however' and a comma (comma splice)",
      "Writing 'Although... but...' in the same sentence",
      "Starting every sentence with a linker so the signals lose their meaning",
    ],
    checks: [
      { question: "What are the three relationships described in the reading?", answer: "Addition, contrast, and result." },
      { question: "What is the grammatical difference between 'however' and 'but'?", answer: "'However' is a sentence connector that usually starts a new sentence followed by a comma; 'but' is a conjunction that joins two clauses within one sentence." },
      { question: "Correct this sentence: 'Although online exams are convenient, but they are difficult to supervise.'", answer: "'Although online exams are convenient, they are difficult to supervise.' (or: 'Online exams are convenient, but they are difficult to supervise.')" },
      { question: "Choose the correct linker: 'The bus fare was reduced. ___, more students travelled to campus.' (In contrast / As a result / Furthermore)", answer: "As a result, because the increase in travel is a consequence of the reduced fare." },
      { question: "When you give a spoken presentation, which linkers would you keep and which would you change to sound natural?", answer: "Keep clear signals like 'however' and 'as a result' because listeners cannot re-read; replace very formal ones like 'moreover' or 'consequently' with 'also' or 'so' where appropriate, and stress the linker so listeners hear the turn." },
    ],
    studyMinutes: 24,
  }),

  "Topic sentence precision": writingPack({
    lectureTitle: "Topic Sentences That Promise Exactly What the Paragraph Delivers",
    learningOutcomes: [
      "Identify the topic and controlling idea in a topic sentence",
      "Revise topic sentences that are too broad, too narrow, or purely factual",
      "Write topic sentences that predict the content and direction of a paragraph",
    ],
    whyItMatters:
      "Academic readers often skim the first sentence of each paragraph to decide what to read closely. If your topic sentence is vague, the reader cannot predict your argument, and markers may decide your paragraph lacks focus even if the support is good.",
    preTask:
      "Which of these could start a paragraph, and why? (a) 'Many people use smartphones.' (b) 'Smartphones can reduce students' concentration during lectures.' (c) 'In 2023, a survey asked 200 students about phones.'",
    input: {
      kind: "model_analysis",
      title: "Anatomy of a Topic Sentence: Three Drafts Compared",
      text: `A topic sentence has two parts. The topic is what the paragraph is about. The controlling idea is what the writer will say about that topic. In the sentence "Part-time work can help students develop time-management skills," the topic is part-time work and the controlling idea is that it develops time-management skills. Every other sentence in the paragraph should support that controlling idea. To see why precision matters, consider three drafts written for the same paragraph.

Draft one reads: "Part-time work is a very important issue for students today." This sentence has a topic but no real controlling idea. "Important issue" could lead anywhere: to money, to stress, to careers, or to grades. A reader cannot predict what follows, and the writer is likely to wander. Words such as "important," "interesting," and "many aspects" often signal a topic sentence that has not yet made a decision.

Draft two reads: "Maria works twelve hours a week in a café near her university." This sentence is specific, but it is a fact, not an idea. It could be useful later as an example, yet it cannot control a paragraph because there is nothing to explain or support. A topic sentence needs to say something that a reader could question or ask "why?" about. A fact on its own leaves nothing to develop.

Draft three reads: "Part-time work can help students develop time-management skills that support their academic study." Now the reader knows the topic, the specific benefit, and even the direction of the argument: the paragraph will connect work skills to academic success. The writer has also included "can," which avoids claiming that this happens to every student. This draft is precise enough to guide the paragraph and modest enough to be defended.

Precision also involves scope. A topic sentence that is too broad, such as "Work affects every part of a student's life," promises more than one paragraph can deliver. A topic sentence that is too narrow, such as "Working on Tuesday evenings helps students plan Wednesday homework," leaves almost nothing to discuss. The right scope is one claim that can be supported with two or three reasons or examples in roughly one hundred to one hundred and fifty words.

A useful test is to ask a classmate to read only your topic sentence and predict what the paragraph will contain. If their prediction matches your plan, the sentence is precise. If they guess something different, revise the controlling idea. Another test is to read your final sentence: if the conclusion of the paragraph makes a different point from the topic sentence, either the paragraph drifted or the topic sentence was not the real point. Topic sentences are promises, and good paragraphs keep them.`,
    },
    genreMoves: [
      { move: "Name the topic", signal: "Noun phrase subject: 'Part-time work', 'Peer review'", purpose: "Tells the reader what the paragraph is about" },
      { move: "State the controlling idea", signal: "Verb + specific claim: 'can help students develop...'", purpose: "Tells the reader what the paragraph will prove" },
      { move: "Signal direction or scope", signal: "Limiting phrases: 'that support academic study', 'in the first year'", purpose: "Narrows the claim to what one paragraph can cover" },
      { move: "Calibrate certainty", signal: "can, may, often, tends to", purpose: "Makes the claim defensible rather than absolute" },
    ],
    teach: [
      "Test for a controlling idea by asking 'So what about it?' If the sentence only names a topic ('Social media is a big topic'), it has no controlling idea yet.",
      "Replace vague evaluation words (important, interesting, good, bad) with the specific effect you mean (improves recall, increases costs, reduces attendance).",
      "Facts and statistics belong in support, not in the topic sentence. Ask 'Could someone disagree or ask why?' A good topic sentence invites that question.",
      "Check scope: if you need five reasons to prove it, it is too broad for a paragraph; if you cannot find two, it is too narrow.",
      "Add one modal or frequency word (can, often, tends to) to avoid overclaiming. 'Always' and 'everyone' are usually impossible to prove.",
      "Put the topic sentence first in academic paragraphs. Delayed topic sentences are common in narrative writing but make academic paragraphs harder to skim.",
      "Avoid announcing ('In this paragraph I will talk about...'). State the idea directly.",
    ],
    keyLanguage: [
      { phrase: "X can help Y to...", meaning: "States a possible benefit", academicUse: "Topic sentence for a benefit paragraph with appropriate caution", weakAlternative: "X is very good for Y." },
      { phrase: "One significant effect of X is...", meaning: "Introduces a single effect clearly", academicUse: "Topic sentence that limits the paragraph to one effect", weakAlternative: "X has many effects." },
      { phrase: "X often leads to...", meaning: "Claims a frequent consequence", academicUse: "Topic sentence for a cause-effect paragraph", weakAlternative: "X always causes..." },
      { phrase: "A major drawback of X is that...", meaning: "Introduces one disadvantage", academicUse: "Topic sentence for a critical paragraph", weakAlternative: "X is bad in some ways." },
      { phrase: "X differs from Y mainly in...", meaning: "Introduces the key point of difference", academicUse: "Topic sentence for a contrast paragraph", weakAlternative: "X and Y are different." },
      { phrase: "particularly for / especially among...", meaning: "Narrows the group or context", academicUse: "Limits scope to make the claim provable", weakAlternative: "for everyone" },
    ],
    seminarPrompts: [
      "Is it ever better to place the topic sentence at the end of a paragraph? Think about persuasive writing or journalism.",
      "Why might a writer deliberately choose a broad, vague topic sentence? Is that a language problem or a thinking problem?",
      "How is a topic sentence similar to the first sentence you say when you answer a question in a seminar or interview?",
    ],
    productionBrief: {
      task: "You will receive three weak topic sentences (one vague, one factual, one too broad) on the theme of student wellbeing. Rewrite each to be precise. Then choose one and write the full paragraph it promises.",
      timeMinutes: 20,
      wordOrSpeakTarget: "3 revised topic sentences + one paragraph of 100-120 words",
      successCriteria: [
        "Each revised topic sentence has a clear topic and a specific controlling idea",
        "Scope is appropriate: the claim can be supported in one paragraph",
        "Certainty is calibrated with at least one modal or frequency word",
        "The paragraph keeps the promise: every support sentence develops the controlling idea",
        "No announcing phrases ('In this paragraph...')",
      ],
    },
    annotatedModel: {
      label: "Paragraph built on a precise topic sentence",
      text: `Regular sleep schedules can improve first-year students' ability to concentrate in morning classes. During the first semester, many students stay up late socialising or studying, then try to recover by sleeping in at weekends. This irregular pattern disrupts the body's internal clock, so students often feel tired at nine in the morning even after a long weekend. Research on young adults suggests that going to bed and waking at similar times each day is more important for alertness than total hours of sleep alone. For example, a student who sleeps seven hours every night is likely to concentrate better than one who alternates between five and ten hours. Universities could support this habit by avoiding very early compulsory classes in the first weeks. Consistent sleep, therefore, is a simple but powerful tool for academic focus.`,
      annotations: [
        "Topic = regular sleep schedules; controlling idea = improve concentration in morning classes; scope = first-year students. 'Can' calibrates certainty.",
        "Sentences 2-3 explain the problem that the controlling idea solves (irregular sleep).",
        "Sentence 4 offers general research support without inventing exact figures.",
        "'For example' gives a concrete comparison that a reader can picture.",
        "The final sentence restates the controlling idea in new words, proving the paragraph kept its promise.",
      ],
    },
    pitfalls: [
      "Writing a topic sentence that only names the topic ('This paragraph is about sleep')",
      "Starting with a statistic or personal fact that cannot be developed",
      "Promising two ideas in one topic sentence and then developing only one",
      "Using absolute words like 'always' or 'all students' that cannot be supported",
    ],
    checks: [
      { question: "What are the two parts of a topic sentence according to the reading?", answer: "The topic (what the paragraph is about) and the controlling idea (what the writer says about it)." },
      { question: "Why is 'Maria works twelve hours a week in a café' not a good topic sentence?", answer: "It is a fact, not an idea; there is nothing to explain or support, so it cannot control a paragraph. It is better used as an example." },
      { question: "Revise: 'Online learning is an interesting topic with many aspects.'", answer: "Example: 'Online learning can give working adults access to degrees they could not otherwise attend.' (specific controlling idea, appropriate scope, hedged with 'can')." },
      { question: "Is this too broad, too narrow, or appropriate: 'Technology has changed everything about education'? Explain and fix it.", answer: "Too broad; it cannot be supported in one paragraph. Fix: 'Online quizzes can give students faster feedback than traditional homework.'" },
      { question: "How could you use the topic-sentence test when reading a long article for an assignment?", answer: "Read only the first sentence of each paragraph to build a quick outline of the argument, then decide which paragraphs to read in detail; this is skimming using topic sentences." },
    ],
    studyMinutes: 25,
  }),

  "Paragraph unity: one controlling idea": writingPack({
    lectureTitle: "Paragraph Unity: Keeping Every Sentence on One Job",
    learningOutcomes: [
      "Recognise sentences that break unity in an academic paragraph",
      "Decide whether an off-topic sentence should be cut, moved, or reframed",
      "Revise a paragraph so that every sentence supports one controlling idea",
    ],
    whyItMatters:
      "A unified paragraph is easier to follow and more convincing. When unrelated sentences creep in, readers lose the thread and markers record a lack of organisation. Unity is also a thinking skill: it forces you to decide what you are actually arguing.",
    preTask:
      "A paragraph begins 'Learning a second language can improve memory.' Which of these sentences would you remove? (a) Bilingual adults often perform better on memory tasks. (b) Spanish is spoken in over twenty countries. (c) Remembering new vocabulary exercises recall.",
    input: {
      kind: "model_analysis",
      title: "When Paragraphs Wander: A Unity Case Study",
      text: `Paragraph unity means that every sentence in a paragraph supports the same controlling idea. It sounds simple, yet unity is one of the most common problems in student writing. The reason is that related ideas feel connected in the writer's mind, even when they do not support the same point. The following case study shows how a paragraph can lose unity and how it can be repaired.

A student wrote this paragraph in answer to the question "Explain one benefit of university libraries for students." The first sentence was: "University libraries provide quiet study spaces that help students concentrate." This is a clear topic sentence with one controlling idea: quiet spaces support concentration. The second sentence explained that homes and student residences are often noisy, with roommates, televisions, and street traffic. This sentence supports the idea well because it shows why quiet spaces are needed.

The third sentence, however, said: "Libraries also have thousands of books and online databases." This is true and positive, but it introduces a different benefit, access to resources. The reader, who expected more about concentration, now has to change direction. The fourth sentence returned to the original idea, describing silent study floors. The fifth sentence then said: "Some libraries are open twenty-four hours during exams, but staff costs are very high for universities." Here the paragraph moved not only to a new benefit, opening hours, but also to a problem for the university, which is not what the question asked.

The result was a paragraph of five sentences that made four different points. Each sentence was grammatically correct and reasonably interesting. Yet a reader finishing the paragraph would struggle to say what its main message was.

To repair the paragraph, the student used a simple test. She read the topic sentence, then read each other sentence and asked, "Does this help prove that quiet spaces help students concentrate?" The noisy-residence sentence passed. The silent-floor sentence passed. The resources sentence failed, so she moved it to a separate paragraph about access to information. The opening-hours sentence partly failed. Instead of deleting it, she reframed it to fit the controlling idea: "During exam periods, when residences become especially noisy, extended opening hours give students a quiet place to work late into the evening." The staff-cost clause was removed completely because it did not answer the question.

Finally, she added a sentence of explanation, describing how fewer interruptions allow longer periods of focused reading. The revised paragraph was slightly shorter than the original but much stronger. This illustrates an important point: unity is not about writing less. It is about making sure that every sentence earns its place by supporting the paragraph's single purpose. When a sentence does not, writers have three choices: cut it, move it, or reframe it.`,
    },
    genreMoves: [
      { move: "Fix the controlling idea", signal: "Topic sentence with one claim", purpose: "Creates the standard every later sentence is tested against" },
      { move: "Develop with relevant support", signal: "Reasons and examples that answer 'why?' or 'how?'", purpose: "Builds evidence for the single claim" },
      { move: "Reframe borderline content", signal: "Rewrite a sentence to link explicitly to the controlling idea", purpose: "Keeps useful detail without breaking unity" },
      { move: "Close on the same idea", signal: "Concluding sentence echoing the controlling idea", purpose: "Confirms the paragraph's single message" },
    ],
    teach: [
      "Unity test: underline the controlling idea, then ask of each sentence 'Does this help prove the underlined words?' Mark each sentence with a tick or a cross.",
      "Related is not the same as relevant. Library books and library silence are related to libraries, but only one supports a paragraph about concentration.",
      "Three repair options: cut sentences that do not answer the question, move sentences that belong to another paragraph, reframe sentences that are almost relevant.",
      "Watch for 'also' at the start of a sentence; it often signals that a new, separate point is being added and unity may be breaking.",
      "Disadvantages inside a benefit paragraph break unity unless the task asks for balance. If balance is needed, give it its own paragraph.",
      "A unified paragraph's final sentence should be predictable from the first. If the last sentence surprises you, the paragraph has drifted.",
    ],
    keyLanguage: [
      { phrase: "This is particularly important because...", meaning: "Explains why a detail supports the main idea", academicUse: "Links a support sentence back to the controlling idea", weakAlternative: "Also, another thing is..." },
      { phrase: "In this way, ...", meaning: "Shows how a detail achieves the main point", academicUse: "Connects an example to the controlling idea explicitly", weakAlternative: "So that's good." },
      { phrase: "This means that...", meaning: "Draws out the significance of a detail", academicUse: "Turns a fact into support for the claim", weakAlternative: "And..." },
      { phrase: "Precisely because..., ...", meaning: "Emphasises the exact reason", academicUse: "Reframes a borderline detail as direct support", weakAlternative: "Because of many reasons..." },
      { phrase: "For this reason, ...", meaning: "Points back to the reason just given", academicUse: "Keeps the chain of logic inside the same idea", weakAlternative: "Anyway, ..." },
      { phrase: "Without X, students would...", meaning: "Shows importance by imagining absence", academicUse: "Strengthens support for one controlling idea", weakAlternative: "X is really important, I think." },
    ],
    seminarPrompts: [
      "Why do writers find it hard to delete sentences that are true and interesting? What does this suggest about the writing process?",
      "Some genres, such as blog posts, often mix several ideas in one paragraph. Why might academic writing be stricter?",
      "If a teacher marks a sentence as 'off topic', how can you tell whether to cut, move, or reframe it?",
    ],
    productionBrief: {
      task: "You are given a 140-word paragraph on 'one advantage of learning online' that contains three unity breaks. Identify each break, label your decision (cut / move / reframe), and produce a revised unified paragraph.",
      timeMinutes: 20,
      wordOrSpeakTarget: "Labels for three sentences + revised paragraph of 100-120 words",
      successCriteria: [
        "Correctly identifies all three unity breaks",
        "Chooses a justified repair (cut, move, or reframe) for each break",
        "Revised paragraph supports one controlling idea throughout",
        "At least one sentence is successfully reframed rather than deleted",
        "Concluding sentence echoes the controlling idea without introducing a new point",
      ],
    },
    annotatedModel: {
      label: "Revised unified paragraph: library study spaces",
      text: `University libraries provide quiet study spaces that help students concentrate. Many student residences are noisy, with shared kitchens, roommates on video calls, and constant traffic outside. In such environments, even short interruptions break a reader's focus, and it can take several minutes to return to a difficult text. Libraries reduce these interruptions by offering silent floors where phones and conversation are not allowed. This means that students can read for longer periods without losing their train of thought. During exam periods, when residences become especially noisy, extended opening hours give students a quiet place to work late into the evening. In this way, the library functions less as a store of books and more as a protected environment for concentration, which is precisely what many students lack at home.`,
      annotations: [
        "The topic sentence fixes one controlling idea: quiet spaces support concentration.",
        "Sentences 2-3 show the problem (noise, interruptions) that makes the controlling idea matter.",
        "Sentences 4-5 explain how libraries solve it; 'This means that' links detail to the main idea.",
        "The opening-hours sentence has been reframed: it now supports concentration rather than introducing a new benefit.",
        "The final sentence acknowledges the library's other role (books) only to return firmly to the controlling idea.",
      ],
    },
    pitfalls: [
      "Adding a second benefit with 'Also...' in a paragraph that should explain one benefit",
      "Including a disadvantage when the task only asks for an advantage",
      "Deleting useful detail that could have been reframed to fit",
      "Ending with a new point that the reader did not expect from the topic sentence",
    ],
    checks: [
      { question: "What is the definition of paragraph unity given in the reading?", answer: "Every sentence in the paragraph supports the same controlling idea." },
      { question: "What three repair options did the student use?", answer: "Cut the sentence, move it to another paragraph, or reframe it to fit the controlling idea." },
      { question: "Topic sentence: 'Group projects can teach students to manage conflict.' Is this sentence unified with it? 'Group projects are also common in engineering courses.' Explain.", answer: "No. It introduces a new fact about which courses use group projects; it does not support the idea about managing conflict. Cut it or move it." },
      { question: "Reframe this off-topic sentence to fit 'Cycling to campus can improve students' physical health': 'Cycling is also cheaper than taking the bus.'", answer: "Example: 'Because cycling is cheaper than the bus, students are more likely to cycle every day, which builds regular exercise into their routine.'" },
      { question: "How does the idea of unity apply to an answer in an oral exam or job interview?", answer: "A focused spoken answer should keep to one main point; drifting into related but different topics makes the speaker seem unprepared, so speakers should check that each example supports the point they opened with." },
    ],
    studyMinutes: 24,
  }),

  "Support: example, reason, mini-evidence": writingPack({
    lectureTitle: "Building Support: Reasons, Examples and Mini-Evidence",
    learningOutcomes: [
      "Distinguish three types of support: reasons, examples and mini-evidence",
      "Combine support types to develop a claim beyond simple assertion",
      "Introduce mini-evidence with cautious, accurate reporting language",
    ],
    whyItMatters:
      "A claim without support is just an opinion. University markers look for paragraphs that explain why something is true, show what it looks like in practice, and indicate that the claim rests on more than personal belief. Developing support is the main difference between a B1 paragraph and a B2 paragraph.",
    preTask:
      "Read this claim: 'Learning to cook saves students money.' Write one reason, one example, and one piece of information you might find in a survey or article that would support it.",
    input: {
      kind: "reading",
      title: "Three Ways to Make a Claim Believable",
      text: `In academic writing, a claim is a statement that a reasonable reader might question. "Reading for pleasure improves vocabulary" is a claim. On its own, it may sound true, but a critical reader will ask: why, how do you know, and what does it look like? The sentences that answer those questions are called support. Most strong paragraphs use a combination of three types: reasons, examples, and mini-evidence.

A reason explains why the claim is true. It shows the mechanism or logic behind it. For the claim about reading, a reason might be: "When people read for pleasure, they meet words in meaningful contexts, which helps them guess and remember meanings." Reasons are powerful because they make the reader understand, not just accept. However, reasons alone can feel abstract. A paragraph that contains only reasons may sound like theory without connection to real life.

An example shows what the claim looks like in a specific situation. It can be a typical case, a short scenario, or a personal observation that represents a wider pattern. For instance: "A learner who reads a detective novel may meet the word 'suspect' many times in different sentences and gradually understand both its noun and verb uses." Examples make ideas concrete and memorable. The risk is that a single personal example can seem like an exception. One friend who improved by reading does not prove the general claim.

Mini-evidence is brief information from a source beyond the writer's own experience: a survey result, a research finding, a statistic, or an expert view. At this level, mini-evidence does not need to be a long quotation; one sentence is enough. For example: "Studies of extensive reading programmes have generally found that students who read widely show greater vocabulary growth than those who rely only on textbooks." Notice the careful language: "generally found" rather than "proved." Mini-evidence adds authority because it shows the claim is not just the writer's opinion.

The three types work best together. A reason explains, an example illustrates, and mini-evidence confirms. A common and effective pattern is to state the claim, give a reason, illustrate it with an example, and then add mini-evidence to show the pattern is wider than one case. Some paragraphs reverse the order, starting with evidence and then explaining it.

Two cautions are important. First, support must be connected to the claim with explanation. Writers sometimes place a statistic in a paragraph and move on, leaving the reader to work out its meaning. A follow-up sentence such as "This suggests that..." makes the connection clear. Second, mini-evidence should be honest. In class tasks, if you do not have a real source, describe the type of evidence generally ("surveys of university students suggest...") rather than inventing precise numbers. Inventing data is a serious academic integrity issue, even in practice writing.`,
    },
    genreMoves: [
      { move: "State the claim", signal: "Topic sentence with a debatable controlling idea", purpose: "Sets up what must be supported" },
      { move: "Give a reason", signal: "because, since, This is because...", purpose: "Explains the mechanism behind the claim" },
      { move: "Illustrate with an example", signal: "For example, For instance, Consider a student who...", purpose: "Makes the reason concrete and believable" },
      { move: "Add mini-evidence", signal: "Research suggests..., A survey of... found...", purpose: "Shows the claim extends beyond one case" },
      { move: "Interpret the support", signal: "This suggests that..., This shows...", purpose: "Connects evidence back to the claim explicitly" },
    ],
    teach: [
      "Ask the three reader questions for every claim: Why? (reason) What does it look like? (example) How do you know? (mini-evidence).",
      "A reason describes a mechanism: 'because X leads to Y'. Avoid circular reasons such as 'Reading improves vocabulary because it helps you learn words'.",
      "Typical examples beat unusual ones. Choose a scenario most readers will recognise rather than a dramatic personal story.",
      "Introduce mini-evidence with a reporting verb and a hedge: 'studies suggest', 'surveys indicate', 'research has generally found'. Avoid 'proves'.",
      "Never invent statistics in class writing. If you lack a real source, describe the kind of evidence in general terms.",
      "After each piece of evidence, add one interpreting sentence ('This suggests that...'). Unexplained evidence is a common B1 weakness.",
      "Two well-developed supports are better than four listed supports. Development means explaining, not adding more items.",
    ],
    keyLanguage: [
      { phrase: "This is because...", meaning: "Introduces the reason for a claim", academicUse: "Starts the explanation sentence after a topic sentence", weakAlternative: "Because, ... (as a fragment)" },
      { phrase: "Consider, for example, a student who...", meaning: "Introduces a typical scenario", academicUse: "Creates a concrete illustration in formal style", weakAlternative: "Like my friend, he..." },
      { phrase: "Research suggests that...", meaning: "Reports evidence cautiously", academicUse: "Introduces mini-evidence without overclaiming", weakAlternative: "Science proves that..." },
      { phrase: "A survey of X found that...", meaning: "Reports a survey result", academicUse: "Introduces a specific piece of evidence", weakAlternative: "Everybody knows that..." },
      { phrase: "This suggests that...", meaning: "Interprets evidence", academicUse: "Connects evidence back to the claim", weakAlternative: "So you can see." },
      { phrase: "In practice, ...", meaning: "Moves from theory to real situations", academicUse: "Bridges a reason and an example", weakAlternative: "In real life, ..." },
    ],
    seminarPrompts: [
      "Is personal experience ever acceptable as support in academic writing? When does it help, and when does it weaken an argument?",
      "Why do you think inventing statistics is treated so seriously even in practice tasks?",
      "Which type of support do you find most convincing as a reader: reasons, examples, or evidence? Does your answer change by subject?",
    ],
    productionBrief: {
      task: "Write a paragraph supporting the claim 'Short breaks during study sessions can improve concentration.' Use at least one reason, one example, and one piece of honestly described mini-evidence, each followed by interpretation.",
      timeMinutes: 20,
      wordOrSpeakTarget: "110-130 words",
      successCriteria: [
        "Contains all three support types, each clearly identifiable",
        "Reasons explain a mechanism and are not circular",
        "Mini-evidence uses cautious reporting language and is not invented as precise data",
        "Each support is linked back to the claim with an interpreting phrase",
        "The paragraph remains unified around one controlling idea",
      ],
    },
    annotatedModel: {
      label: "Paragraph: cooking and student budgets",
      text: `Learning to cook basic meals can significantly reduce students' living costs. This is because ingredients bought in bulk are much cheaper per portion than ready-made food or takeaways, especially when meals are planned for several days. Consider, for example, a student who spends a small amount on rice, vegetables and eggs at the weekend. These ingredients can produce five or six lunches, whereas buying lunch on campus each day may cost several times more over the same week. Surveys of university students in several countries suggest that food is one of their largest expenses after rent. This suggests that even modest savings on meals can make a noticeable difference to a student's monthly budget. For this reason, short cooking workshops during orientation week could be a practical way for universities to support students financially.`,
      annotations: [
        "Topic sentence states the claim with a hedge ('can') and a specific effect (living costs).",
        "'This is because' gives a reason explaining the mechanism (bulk ingredients are cheaper per portion).",
        "'Consider, for example' introduces a typical scenario that makes the reason concrete.",
        "'Surveys... suggest' adds mini-evidence described generally rather than inventing a percentage.",
        "'This suggests that' interprets the evidence; the final sentence draws a practical implication.",
      ],
    },
    pitfalls: [
      "Using only personal examples so the claim seems to rest on one case",
      "Dropping a statistic into the paragraph without explaining what it shows",
      "Writing circular reasons that repeat the claim in different words",
      "Inventing precise percentages or study names to sound authoritative",
    ],
    checks: [
      { question: "What are the three types of support described in the reading?", answer: "Reasons, examples, and mini-evidence." },
      { question: "According to the reading, what is the risk of relying on a single personal example?", answer: "It may seem like an exception and does not prove a general claim." },
      { question: "Identify the support type: 'Many language teachers report that students who keep vocabulary notebooks remember more words.'", answer: "Mini-evidence (a report from experts beyond the writer's own experience)." },
      { question: "Fix this circular reason: 'Exercise reduces stress because it makes people less stressed.'", answer: "Example: 'Exercise reduces stress because physical activity releases chemicals that improve mood and helps people stop focusing on their worries.'" },
      { question: "How could the reason-example-evidence pattern help you answer a question in a job interview, such as 'Are you a good team member?'", answer: "Give a reason (I listen and share tasks fairly), a specific example (a project where you resolved a disagreement), and evidence (feedback from a supervisor), so your claim is credible rather than just an assertion." },
    ],
    studyMinutes: 26,
  }),

  "Concluding sentences that close the loop": writingPack({
    lectureTitle: "Closing the Loop: Concluding Sentences in Academic Paragraphs",
    learningOutcomes: [
      "Identify the functions of a concluding sentence: restate, summarise, or draw an implication",
      "Write concluding sentences that echo the topic sentence without copying it",
      "Avoid common errors such as adding new points or ending with an unrelated opinion",
    ],
    whyItMatters:
      "The last sentence of a paragraph is where the reader decides what they have learned. A good concluding sentence confirms the paragraph's message and prepares the reader for the next idea. A weak one leaves the paragraph feeling unfinished or confused.",
    preTask:
      "Read a paragraph that starts 'Online quizzes give students faster feedback than paper homework.' Which ending is best? (a) 'Also, some teachers prefer paper.' (b) 'In short, the speed of online feedback helps students correct mistakes before they become habits.' (c) 'Online quizzes give students faster feedback than paper homework.'",
    input: {
      kind: "reading",
      title: "Endings That Do Work: The Concluding Sentence",
      text: `Readers remember beginnings and endings more easily than middles. In a paragraph, the topic sentence opens a promise, and the concluding sentence confirms that the promise has been kept. When the two sentences connect clearly, the paragraph feels complete, almost like a circle. Writing teachers often call this "closing the loop."

A concluding sentence can perform three main functions. The first is to restate the controlling idea in different words. If the topic sentence says, "Group study can improve students' understanding of difficult material," the concluding sentence might say, "Studying with peers, then, is an effective way to turn confusion into clear understanding." The idea is the same, but the wording is fresh, and the reader feels the argument has arrived where it set out to go.

The second function is to summarise the main support. In a longer paragraph with two or three supporting points, the final sentence can gather them together: "By sharing explanations, asking questions, and testing each other, students in groups build deeper understanding than they might alone." This reminds the reader of the path the paragraph has taken.

The third function is to draw an implication, recommendation, or consequence. Instead of looking back, the sentence looks forward: "For this reason, instructors might consider building short group discussions into large lectures." This type of ending is useful when the paragraph is part of a longer essay, because it can prepare a link to the next paragraph. However, the implication must follow logically from the paragraph. It should feel like the natural next step, not a surprise.

There are also three frequent errors. The first is adding a new point. A sentence such as "Group study is also good for making friends" introduces a different idea at the moment the reader expects closure. The second error is copying the topic sentence word for word. This suggests the writer has run out of ideas and gives the reader nothing new. The third error is ending with an unrelated personal opinion or an emotional statement, such as "I think everyone should love studying." Such sentences sound less academic and move away from the evidence.

Signals can help the reader recognise a concluding sentence. Phrases such as "In short," "Overall," "For these reasons," and "Therefore" are common. Some writers place "then" or "therefore" inside the sentence for a smoother effect: "Group study, therefore, offers more than social support." It is important not to overuse "In conclusion" at the end of every paragraph, as this phrase usually signals the end of a whole essay rather than a single paragraph.

Finally, not every paragraph in a long essay needs a separate concluding sentence. Sometimes the last support sentence already closes the idea well. In short paragraph tasks and exams, however, a clear concluding sentence is expected and is one of the simplest ways to show control of paragraph structure.`,
    },
    genreMoves: [
      { move: "Signal closure", signal: "In short, / Overall, / For these reasons, / therefore", purpose: "Tells the reader the paragraph is finishing" },
      { move: "Restate the controlling idea", signal: "Synonyms and paraphrase of the topic sentence", purpose: "Confirms the promise has been kept" },
      { move: "Summarise support", signal: "List of the key supports in one sentence", purpose: "Reminds the reader of the argument's path" },
      { move: "Draw an implication", signal: "For this reason, X should/might...", purpose: "Shows why the point matters and links forward" },
    ],
    teach: [
      "Paraphrase the topic sentence by changing word forms and structure: 'improve understanding' becomes 'an effective way to build understanding'.",
      "Use a summarising ending when the paragraph has two or three distinct supports; use an implication ending when the paragraph leads into another.",
      "The concluding sentence must not contain any idea that has not already been developed. If you notice a new idea, it belongs in the next paragraph.",
      "Avoid 'In conclusion' for individual paragraphs; save it for the final paragraph of an essay. Prefer 'In short', 'Overall', or 'therefore' placed mid-sentence.",
      "Keep the conclusion at the same level of certainty as the paragraph. If your evidence was cautious ('may', 'can'), do not end with 'definitely'.",
      "Read the topic sentence and concluding sentence together without the middle. If they make sense as a pair, the loop is closed.",
    ],
    keyLanguage: [
      { phrase: "In short, ...", meaning: "Signals a brief summary", academicUse: "Opens a concluding sentence after detailed support", weakAlternative: "In conclusion, (for a single paragraph)" },
      { phrase: "Overall, ...", meaning: "Gives the general picture", academicUse: "Restates the main idea after mixed or detailed support", weakAlternative: "So basically, ..." },
      { phrase: "X, therefore, ...", meaning: "Marks a logical conclusion mid-sentence", academicUse: "Smoothly closes the paragraph with formal style", weakAlternative: "So X is..." },
      { phrase: "For these reasons, ...", meaning: "Points back to all the support given", academicUse: "Introduces a summary or recommendation", weakAlternative: "Because of all that, ..." },
      { phrase: "This suggests that... should/might...", meaning: "Draws an implication or recommendation", academicUse: "Ends with a forward-looking consequence", weakAlternative: "Everyone must..." },
      { phrase: "It is clear, then, that...", meaning: "Restates the claim with confidence", academicUse: "Closes a paragraph where support is strong", weakAlternative: "Obviously, ..." },
    ],
    seminarPrompts: [
      "Some writing guides say concluding sentences are unnecessary in professional writing. Why might that be, and why are they still expected in exams?",
      "Is an implication ending more persuasive than a restating ending? When might each be the better choice?",
      "How do speakers 'close the loop' at the end of a short talk, and what does that teach us about written conclusions?",
    ],
    productionBrief: {
      task: "You will receive three paragraphs on campus life with their concluding sentences removed. Write two alternative endings for each: one that restates or summarises, and one that draws an implication. Then explain which you prefer for one paragraph and why.",
      timeMinutes: 20,
      wordOrSpeakTarget: "6 concluding sentences + 40-60 word justification",
      successCriteria: [
        "Each concluding sentence clearly echoes the controlling idea without copying it",
        "No concluding sentence introduces a new point",
        "Implication endings follow logically from the paragraph's support",
        "Uses a range of closure signals appropriately (not 'In conclusion')",
        "Justification refers to the paragraph's purpose and context",
      ],
    },
    annotatedModel: {
      label: "Paragraph with implication ending: campus food",
      text: `Affordable healthy food on campus can help students maintain energy throughout long study days. Many students skip breakfast or rely on sugary snacks because these are the cheapest and quickest options near lecture halls. Such foods give a short burst of energy followed by tiredness, which makes it harder to concentrate in afternoon classes. When universities offer reasonably priced meals with vegetables, protein and whole grains, students are more likely to choose them, particularly if they are available between classes. For instance, some campuses provide low-cost breakfast bowls before nine o'clock, giving students a simple alternative to biscuits and energy drinks. Overall, the evidence that diet affects concentration suggests that campus food policy is not a minor service issue, and universities should treat it as part of supporting academic performance.`,
      annotations: [
        "Topic sentence: affordable healthy food → sustained energy.",
        "Middle sentences explain the problem (cheap sugary food, energy crash) and the solution (priced healthy options).",
        "The example makes the solution concrete without inventing data.",
        "'Overall' signals closure; the sentence restates the link between diet and concentration.",
        "The ending adds an implication (treat food policy as academic support) that follows directly from the paragraph, rather than a new topic.",
      ],
    },
    pitfalls: [
      "Ending with 'Also...' and introducing a new benefit",
      "Copying the topic sentence word for word",
      "Using 'In conclusion' at the end of every paragraph",
      "Making the conclusion much more certain than the evidence allowed",
    ],
    checks: [
      { question: "What are the three functions of a concluding sentence described in the reading?", answer: "Restating the controlling idea, summarising the main support, and drawing an implication or consequence." },
      { question: "Why does the reading advise against 'In conclusion' for individual paragraphs?", answer: "Because it usually signals the end of a whole essay, not a single paragraph." },
      { question: "Topic sentence: 'Peer feedback can help students notice errors in their writing.' Write a restating concluding sentence.", answer: "Example: 'In short, reading a classmate's comments allows writers to see mistakes they would otherwise miss.'" },
      { question: "What is wrong with this ending for a paragraph about the benefits of bike lanes for safety? 'Bike lanes also make cities look more modern.'", answer: "It introduces a new point (appearance) instead of closing the loop on safety." },
      { question: "How could the idea of 'closing the loop' improve the last slide of a presentation?", answer: "The final slide should restate the main message from the opening, perhaps summarise key points or give an implication, rather than adding new data or ending abruptly with 'That's all'." },
    ],
    studyMinutes: 24,
  }),
};
