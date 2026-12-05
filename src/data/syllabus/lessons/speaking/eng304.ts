import type { SpeakingPackDraft } from "../speaking-packs";

export const ENG304_PACKS: Record<string, SpeakingPackDraft> = {
  "Seminar strategies: from notes to contribution": {
    lectureTitle: "From Reading Notes to Seminar Contributions",
    learningOutcomes: [
      "Prepare reading notes designed for speaking, not just for revision.",
      "Use four contribution types: summarise, question, connect, evaluate.",
      "Convert a note into a fluent seminar turn.",
      "Contribute early to reduce anxiety and shape the discussion.",
    ],
    whyItMatters:
      "Many students read carefully but stay silent in seminars because their notes do not translate into speech. Preparing contribution-ready notes means you arrive with things to say, not just things you know.",
    preTask:
      "Look at your notes from a recent reading. Could you speak for 30 seconds from them without reading? If not, why?",
    input: {
      kind: "dialogue",
      title: "Pre-seminar workshop: notes that lead to talk",
      text: `Tutor: Before tomorrow's seminar on the reading about gig work, I want to look at how you're preparing. Zainab, can you show us your notes?
Student A (Zainab): Sure. I've basically summarised each section. "Section one: gig work definition. Platforms like delivery apps. Section two: flexibility benefits. Section three: lack of protections, no sick pay." And so on.
Tutor: These are accurate notes. But imagine you're in the seminar, and someone says, "I think gig work is mostly positive." What would you say from these notes?
Student A (Zainab): Hmm. I'd have to search for something. Maybe I'd just stay quiet.
Tutor: That's the problem. Summary notes are good for revision, but seminars need contribution notes. I suggest you prepare four types. First, a one-sentence summary of the main argument, in your own words. Second, a question you genuinely want to discuss. Third, a connection, to another reading, a lecture, or your own experience. And fourth, an evaluation: one thing you found convincing or unconvincing, with a reason.
Student B (Matteo): So, like four short prompts for things to say?
Tutor: Exactly. Let's try. Zainab, what's your summary sentence?
Student A (Zainab): "The author argues that gig work offers flexibility but shifts risk from companies onto workers."
Tutor: Excellent. That's a contribution in itself. Question?
Student A (Zainab): Maybe: "If workers choose gig work for flexibility, should they also accept the risk?"
Tutor: That's a great discussion question. Connection?
Student B (Matteo): Can I try? I'd connect it to last week's reading on the four-day week. Both are about who controls working time.
Tutor: Good. And evaluation?
Student A (Zainab): "I found the data on income volatility convincing, because it covered three years. But the section on worker satisfaction only used one survey, so I'm less sure about that."
Tutor: Perfect. Now, here's a strategy point. Try to contribute within the first ten minutes. The longer you wait, the harder it gets, and the discussion moves in directions you haven't prepared for. Your summary or your question are the easiest early contributions.
Student C (Ji-ho): What if someone says my point before me?
Tutor: Then you build on it. "I'd agree with Matteo, and I'd add that..." You don't need to be original every time. Linking to someone else's point is valuable too.
Student C (Ji-ho): And how do I say it naturally, not like reading?
Tutor: Write keywords, not full sentences. Zainab's evaluation note could just be "income data: 3 yrs → convincing; satisfaction: 1 survey → less sure". Then you build the sentence when you speak, using frames like "What I found convincing was..." or "I'm less sure about...".
Student A (Zainab): So, four types, keywords only, and speak early.
Tutor: That's the strategy.`,
    },
    genreMoves: [
      { move: "Diagnose note type", signal: "Summary notes are good for revision, but seminars need contribution notes.", purpose: "Distinguishes purpose of notes." },
      { move: "Contribution type 1-2", signal: "a one-sentence summary... a question you genuinely want to discuss", purpose: "Prepares easy early contributions." },
      { move: "Contribution type 3-4", signal: "a connection... an evaluation", purpose: "Prepares deeper contributions." },
      { move: "Timing strategy", signal: "Try to contribute within the first ten minutes.", purpose: "Reduces anxiety and builds presence." },
      { move: "Delivery from keywords", signal: "Write keywords, not full sentences.", purpose: "Keeps speech natural." },
    ],
    teach: [
      "Summary notes record content; contribution notes prepare speech. Seminars need both.",
      "Prepare four contribution types: summary (own words), genuine question, connection (to readings, lectures, experience), evaluation (convincing or not, with a reason).",
      "Write contribution notes as keywords with symbols, then build sentences with spoken frames.",
      "Speak within the first ten minutes; summary or question turns are the easiest early entries.",
      "If your point is taken, build on it: 'I'd agree with X, and I'd add that...'.",
    ],
    keyLanguage: [
      { phrase: "As I read it, the author's main argument is that...", meaning: "Summary contribution.", academicUse: "Opening contribution in a seminar.", weakAlternative: "The text is about gig work." },
      { phrase: "Something I'd like to discuss is whether...", meaning: "Introduces a genuine question.", academicUse: "Steering discussion.", weakAlternative: "I have a question, umm, what do you think?" },
      { phrase: "This connects to last week's reading on...", meaning: "Makes a connection.", academicUse: "Showing breadth of understanding.", weakAlternative: "This is same as before." },
      { phrase: "What I found convincing was..., because...", meaning: "Positive evaluation with reason.", academicUse: "Critical engagement.", weakAlternative: "It was a good article." },
      { phrase: "I'm less sure about..., since...", meaning: "Negative evaluation, hedged.", academicUse: "Questioning evidence.", weakAlternative: "This part is wrong." },
    ],
    seminarPrompts: [
      "Which contribution type do you find easiest? Which do you avoid?",
      "Why does waiting longer make it harder to contribute?",
      "Is it acceptable to prepare a question you already know the answer to?",
    ],
    productionBrief: {
      task: "Prepare contribution notes (summary, question, connection, evaluation) for a short reading. In a 4-minute group seminar, make at least three contributions of different types, one within the first minute, and build on someone else's point at least once.",
      timeMinutes: 5,
      wordOrSpeakTarget: "3+ contributions of 20-40 seconds each in a 4-minute seminar",
      successCriteria: [
        "Contribution notes in keyword form for all four types.",
        "First contribution made within the first minute.",
        "Three different contribution types used.",
        "At least one turn builds explicitly on another speaker.",
      ],
    },
    annotatedModel: {
      label: "Model evaluation contribution from keyword notes",
      text: "Notes: 'income data: 3 yrs → convincing; satisfaction: 1 survey → less sure.' Spoken: What I found convincing was the data on income volatility, because it tracked workers over three years rather than one point in time. I'm less sure about the claim that most gig workers are satisfied, since that came from a single survey run by one of the platforms. So I'd want to see independent data before accepting that part of the argument.",
      annotations: [
        "Short keyword notes become two full spoken sentences.",
        "'What I found convincing was..., because...' gives a positive evaluation with a reason.",
        "'tracked workers over three years rather than one point in time' explains why the evidence is strong.",
        "'I'm less sure about..., since...' gives a hedged criticism with a reason.",
        "'run by one of the platforms' identifies a possible conflict of interest.",
      ],
    },
    pitfalls: [
      "Bringing only summary notes and having nothing to contribute.",
      "Writing full sentences and reading them aloud.",
      "Waiting until the end of the seminar to speak.",
      "Staying silent because someone else made your point first.",
    ],
    checks: [
      { question: "What are the four types of contribution note?", answer: "Summary, question, connection, evaluation." },
      { question: "Why weren't Zainab's original notes useful in a seminar?", answer: "They summarised content but did not prepare anything to say in response to discussion." },
      { question: "When should you try to make your first contribution?", answer: "Within the first ten minutes." },
      { question: "What should you do if someone makes your point before you?", answer: "Build on it: 'I'd agree with X, and I'd add that...'." },
      { question: "Turn this note into a spoken evaluation: 'sample: 40 ppl, 1 city → limited'.", answer: "Example: I'm less sure about the conclusions, since the sample was only forty people from one city." },
    ],
    studyMinutes: 24,
  },

  "Verbal dexterity: short debate rounds": {
    lectureTitle: "Quick-Fire Debate: Thinking and Speaking on Your Feet",
    learningOutcomes: [
      "Produce a clear 30-second argument with minimal preparation.",
      "Respond directly to an opponent's last point.",
      "Switch sides on demand to build flexibility.",
      "Keep language controlled under time pressure.",
    ],
    whyItMatters:
      "Seminars and speaking tests reward speakers who can respond quickly without losing clarity. Short debate rounds train the speed of thinking and the speed of structuring together.",
    preTask:
      "In 15 seconds, think of one argument for and one against: 'Universities should abolish exams.'",
    input: {
      kind: "dialogue",
      title: "Debate drill: rapid rounds on homework",
      text: `Tutor: Okay, quick-fire rounds. The motion is: "Schools should abolish homework." Each speaker gets thirty seconds. You must respond to the previous speaker's point before adding your own. Malik, you're proposing. Go.
Student A (Malik): Thank you. Schools should abolish homework because it widens inequality. Students from wealthier families often have quiet rooms, internet, and parents who can help. Students without those advantages fall further behind. So homework doesn't just test learning; it tests home circumstances.
Tutor: Time. Sophie, opposing. Respond first.
Student B (Sophie): Malik says homework widens inequality. But the solution to unequal resources isn't to remove practice; it's to provide support, like homework clubs in school. And without homework, students only practise during lessons, which isn't enough for skills like maths or languages. So abolishing it would harm the very students he wants to help.
Tutor: Time. Good, you named his point and turned it around. Malik, back to you.
Student A (Malik): Sophie mentions homework clubs. But if homework needs to be done in school to be fair, then it's no longer homework. It's just extra school time. And that's my point: practice should happen in school, where conditions are equal.
Tutor: Nice. That's a clever move, using her solution to support your side. Now, switch sides. Malik, you're now opposing. Sophie, proposing. Sophie, go.
Student B (Sophie): Okay, this is strange. Homework should be abolished because it causes stress without clear benefits for younger children. Research on primary school children generally shows little link between homework and achievement. So for young learners, we're adding pressure for almost no gain.
Tutor: Time. Malik, opposing.
Student A (Malik): Sophie says there's little benefit for younger children. That may be true, but the motion says abolish homework, not just for young children. For older students, especially before exams, independent study is essential. So the motion goes too far. Reform it for younger students, yes; abolish it entirely, no.
Tutor: Excellent. You found a weakness in the scope of the motion. Let's pause. What made these rounds work?
Student C (Eva): They always started by repeating the other person's point. "Malik says..." "Sophie mentions..." Then they answered it.
Student D (Ravi): And they finished with a clear conclusion, like "So the motion goes too far."
Tutor: Yes. The pattern is: name their point, respond, add your point, conclude. Thirty seconds is enough for that if you don't waste words. And the side-switching? Why do we do that?
Student B (Sophie): It forces you to understand both sides. And it's actually easier to argue against something when you've just argued for it.
Tutor: Exactly. Verbal dexterity isn't about speaking fast. It's about organising fast.`,
    },
    genreMoves: [
      { move: "Name the opponent's point", signal: "Malik says homework widens inequality.", purpose: "Shows direct engagement." },
      { move: "Turn the point", signal: "But the solution to unequal resources isn't to remove practice...", purpose: "Answers rather than ignores." },
      { move: "Use the opponent's solution", signal: "If homework needs to be done in school to be fair, then it's no longer homework.", purpose: "Converts their point into support." },
      { move: "Attack the scope", signal: "the motion says abolish homework, not just for young children", purpose: "Finds a weakness in how the motion is framed." },
      { move: "Conclude decisively", signal: "So the motion goes too far.", purpose: "Ends with a clear position." },
    ],
    teach: [
      "Use the four-step quick response: name their point, respond to it, add your own point, conclude.",
      "Paraphrase the opponent's point in under five seconds: 'X says...', 'X's argument is that...'.",
      "Look for three counter-angles: a better solution, a flaw in the evidence, or a problem with the scope of the motion.",
      "Switch sides regularly in practice; it builds understanding of both positions and flexibility of thought.",
      "Speed comes from structure, not from speaking faster. Cut fillers and long introductions.",
    ],
    keyLanguage: [
      { phrase: "X says that... But...", meaning: "Names then answers the opponent.", academicUse: "Opening a rebuttal turn.", weakAlternative: "I don't agree with him." },
      { phrase: "The solution to that isn't..., it's...", meaning: "Proposes a better alternative.", academicUse: "Turning a problem into support for your side.", weakAlternative: "That's not a real problem." },
      { phrase: "That may be true, but the motion says...", meaning: "Attacks scope.", academicUse: "Debating framed motions.", weakAlternative: "Yes, but no." },
      { phrase: "Which actually supports my side, because...", meaning: "Turns their point around.", academicUse: "Advanced rebuttal.", weakAlternative: "Okay, but still I'm right." },
      { phrase: "So the motion goes too far.", meaning: "Decisive conclusion.", academicUse: "Closing a debate turn.", weakAlternative: "So, yeah, that's it." },
    ],
    seminarPrompts: [
      "Was it harder to argue for or against the motion after switching sides? Why?",
      "How is quick-fire debate different from a real seminar discussion?",
      "Malik used Sophie's homework clubs to support his position. Is that a fair debating move?",
    ],
    productionBrief: {
      task: "In pairs, run four 30-second rounds on 'Social media does more harm than good to students.' Each turn must name the previous point, respond, add a point, and conclude. Switch sides after two rounds.",
      timeMinutes: 4,
      wordOrSpeakTarget: "4 rounds x 30 seconds per speaker",
      successCriteria: [
        "Every response turn names the opponent's point within five seconds.",
        "Each turn includes a direct response before a new point.",
        "At least one turn uses a scope or 'better solution' counter.",
        "Each turn ends with a one-sentence conclusion.",
      ],
    },
    annotatedModel: {
      label: "Model 30-second response turn",
      text: "Lena says social media helps students find study groups. That may be true, but the motion is about overall harm. Even if a few students use it for study, research on attention suggests most use is passive scrolling, which reduces focus. And the study groups she mentions could exist on university platforms without the distraction. So the benefits don't require social media itself.",
      annotations: [
        "'Lena says...' names the opponent's point immediately.",
        "'That may be true, but the motion is about overall harm' reframes the scope.",
        "'research on attention suggests most use is passive scrolling' adds a new hedged point.",
        "'could exist on university platforms' offers a better alternative.",
        "'So the benefits don't require social media itself' concludes decisively.",
      ],
    },
    pitfalls: [
      "Ignoring the opponent's point and giving a prepared speech.",
      "Spending 15 seconds on 'I disagree with my opponent because...'.",
      "Running out of time before the conclusion.",
      "Refusing to argue the side you personally disagree with.",
    ],
    checks: [
      { question: "What are the four steps of a quick response turn?", answer: "Name their point, respond, add your point, conclude." },
      { question: "How did Malik use Sophie's suggestion of homework clubs?", answer: "He argued that if homework must be done in school to be fair, it is no longer homework, supporting his side." },
      { question: "What weakness did Malik find in Sophie's second argument?", answer: "Its scope: the motion was to abolish all homework, not just for young children." },
      { question: "Why does switching sides help?", answer: "It forces understanding of both positions and builds flexibility." },
      { question: "According to the tutor, what is verbal dexterity?", answer: "Organising thoughts fast, not just speaking fast." },
    ],
    studyMinutes: 24,
  },

  "Steel-manning the other side": {
    lectureTitle: "Steel-Manning: Stating the Opposing View at Its Strongest",
    learningOutcomes: [
      "Distinguish straw-manning from steel-manning.",
      "Restate an opposing argument in its strongest form.",
      "Respond to the strongest version rather than the weakest.",
      "Use steel-manning to build credibility in seminars.",
    ],
    whyItMatters:
      "Attacking a weak version of an opposing view is easy but unconvincing. When you state the other side fairly, even better than they did, and then respond, listeners trust your judgement and your argument becomes harder to dismiss.",
    preTask:
      "Choose an opinion you strongly disagree with. Write the best reason someone could have for holding it.",
    input: {
      kind: "dialogue",
      title: "Seminar: should universities use AI proctoring for online exams?",
      text: `Tutor: Our question today is whether universities should use AI proctoring software for online exams, the kind that watches students through webcams. Let's start with someone who's against it. Imani?
Student A (Imani): I'm against it. People who support it just don't trust students. They assume everyone is a cheater.
Tutor: Let me stop you there. Is that really the strongest reason someone would support proctoring?
Student A (Imani): Well, probably not. I was being a bit unfair.
Tutor: What you just did is sometimes called "straw-manning", presenting the weakest version of the other side so it's easy to knock down. Today I want to practise the opposite: steel-manning. You state the other side in its strongest form, before you respond. Try again.
Student A (Imani): Okay. The strongest case for proctoring is probably this: if a qualification is going to mean something, employers and other universities need to trust that the student actually did the work. Without some kind of supervision, online exams lose credibility, and that hurts honest students most, because their grades are worth less.
Tutor: That's a much stronger version. Do you think a supporter would accept that as their view?
Student B (Lucas): I would. I'm actually in favour, and that's better than how I would have put it.
Tutor: That's the test. If the other side says "yes, that's my argument", you've steel-manned successfully. Now, Imani, respond to that version.
Student A (Imani): Right. I accept that the credibility of qualifications matters. But I'd argue that AI proctoring doesn't actually protect it very well. Students who want to cheat can often find ways around it, and meanwhile, honest students get flagged for looking away or having a noisy home. So we're adding stress and privacy concerns without really solving the credibility problem. A better approach might be to design exams that are harder to cheat in, like open-book questions that test application.
Tutor: Excellent. Notice how much stronger that is. Lucas, how does it feel to hear your position stated fairly and then challenged?
Student B (Lucas): Honestly, I'm more willing to listen. Before, I would have just defended myself.
Tutor: That's the effect. Now, Lucas, steel-man Imani's position before responding.
Student B (Lucas): Okay. The strongest case against proctoring is that it shifts the burden of proof onto students, invades their privacy at home, and may unfairly flag students with disabilities or poor internet, while not reliably catching determined cheaters. Is that fair?
Student A (Imani): Yes, that's exactly it.
Student B (Lucas): Then my response is that those problems are about bad implementation, not the idea itself. If flags were always reviewed by a human, and students could take exams on campus if they preferred, most of the concerns would be addressed.
Tutor: Now you're having a real debate. Both sides understand each other.`,
    },
    genreMoves: [
      { move: "Straw man (to avoid)", signal: "People who support it just don't trust students.", purpose: "Shows the weak version." },
      { move: "Steel-man frame", signal: "The strongest case for proctoring is probably this: ...", purpose: "States the opposing view at its best." },
      { move: "Fairness check", signal: "Is that fair? / Do you think a supporter would accept that?", purpose: "Confirms accuracy with the other side." },
      { move: "Concede, then respond", signal: "I accept that... But I'd argue that...", purpose: "Engages the strong version directly." },
      { move: "Offer an alternative", signal: "A better approach might be to...", purpose: "Moves the debate forward." },
    ],
    teach: [
      "A straw man is a weakened version of the other side; a steel man is the strongest version.",
      "Steel-man frame: 'The strongest case for X is...', 'The best argument on the other side is...'.",
      "Test: would someone on the other side say 'Yes, that's my argument'? Ask them if possible.",
      "After steel-manning, concede the valid part ('I accept that...') and then respond to it.",
      "Steel-manning increases your credibility and makes the other side more willing to listen.",
    ],
    keyLanguage: [
      { phrase: "The strongest case for... is probably this: ...", meaning: "Introduces a steel man.", academicUse: "Presenting opposition fairly.", weakAlternative: "People who think that are just..." },
      { phrase: "Is that a fair summary of your view?", meaning: "Checks accuracy with the opponent.", academicUse: "Building trust in debate.", weakAlternative: "(assuming you understood)" },
      { phrase: "I accept that... matters.", meaning: "Concedes the valid core.", academicUse: "Bridging to your response.", weakAlternative: "Yes, okay, whatever." },
      { phrase: "But I'd argue that... doesn't actually...", meaning: "Responds to the strong version.", academicUse: "Critical engagement.", weakAlternative: "That's wrong." },
      { phrase: "Those problems are about implementation, not the idea itself.", meaning: "Separates principle from practice.", academicUse: "Defending a position against criticism.", weakAlternative: "No, it's fine." },
    ],
    seminarPrompts: [
      "Why is straw-manning so common in public debate?",
      "Can steel-manning weaken your own position? When might it be risky?",
      "How did Lucas's attitude change after hearing his view stated fairly?",
    ],
    productionBrief: {
      task: "Choose a contested topic ('Should universities ban AI tools in assessments?' or another). In 90 seconds: steel-man the side you disagree with, check fairness with your partner, concede the valid core, then respond with your position and an alternative.",
      timeMinutes: 3,
      wordOrSpeakTarget: "90 seconds (about 180-210 words)",
      successCriteria: [
        "Opposing view stated in a form the partner accepts as fair.",
        "Uses an explicit steel-man frame.",
        "Concedes before responding.",
        "Response addresses the strong version, not a weaker one.",
      ],
    },
    annotatedModel: {
      label: "Model steel-man and response",
      text: "The strongest case for banning phones in secondary schools is probably this: phones are designed to capture attention, and teenagers are especially vulnerable to that design. Even when they're not being used, their presence can reduce concentration. Is that fair? ... Okay. I accept that distraction is a real problem. But I'd argue that a total ban teaches students nothing about managing technology, which they'll need at university and work. A better approach might be phone-free lessons with clear rules, combined with teaching self-regulation.",
      annotations: [
        "'The strongest case for... is probably this' signals a steel man.",
        "'phones are designed to capture attention... teenagers are especially vulnerable' gives the best reasoning, not a caricature.",
        "'Is that fair?' checks with the other side.",
        "'I accept that distraction is a real problem' concedes the valid core.",
        "'But I'd argue that a total ban teaches students nothing... A better approach' responds and offers an alternative.",
      ],
    },
    pitfalls: [
      "Pretending to steel-man while actually describing a weak version.",
      "Steel-manning so long that your own response is rushed.",
      "Conceding the point completely and abandoning your position.",
      "Skipping the fairness check.",
    ],
    checks: [
      { question: "What is the difference between a straw man and a steel man?", answer: "A straw man is a weak version of the opposing view; a steel man is its strongest version." },
      { question: "What was Imani's first, straw-man statement?", answer: "'People who support it just don't trust students. They assume everyone is a cheater.'" },
      { question: "What test shows a steel man is successful?", answer: "Someone on the other side agrees it represents their argument." },
      { question: "How did Lucas respond to the steel-manned case against proctoring?", answer: "He argued the problems were about implementation, solvable with human review and on-campus options." },
      { question: "Why does steel-manning increase credibility?", answer: "It shows fairness and understanding, so listeners trust your judgement and are more open to your response." },
    ],
    studyMinutes: 25,
  },

  "Timed rebuttal (45 seconds)": {
    lectureTitle: "The 45-Second Rebuttal: Signpost, Counter, Evidence, Impact",
    learningOutcomes: [
      "Structure a rebuttal in four moves within 45 seconds.",
      "Choose the most damaging point to rebut.",
      "Use evidence or reasoning to counter, not just contradiction.",
      "Explain the impact of the rebuttal on the overall debate.",
    ],
    whyItMatters:
      "In debates and some speaking tests, you must answer an argument immediately. A fixed four-move structure stops you from rambling and makes your counterargument clear and memorable.",
    preTask:
      "Write down an argument you hear often that you think is weak. In one sentence, say why it's weak.",
    input: {
      kind: "lecture_transcript",
      title: "Debate workshop: anatomy of a 45-second rebuttal",
      text: `Lecturer: Today, rebuttals. A rebuttal is your direct answer to the other side's argument. In a timed debate, you'll often have forty-five seconds or so. That's not much, so you need a structure. I teach four moves: signpost, counter, evidence, impact.

Move one: signpost. Tell the audience which argument you're answering. "My opponent argued that online degrees are cheaper." Don't skip this. If you don't signpost, the audience has to work out what you're responding to, and they may not.

Move two: counter. State, in one sentence, why that argument is wrong, incomplete, or less important than it seems. "But cheaper to deliver doesn't mean cheaper for students." Notice that this is a claim, not just "I disagree".

Move three: evidence or reasoning. Support your counter. This could be a fact, an example, or a logical explanation. "Many online programmes charge the same fees as campus degrees, and students still need laptops, internet, and quiet space at home, which are real costs."

Move four: impact. This is the move people forget. Explain why your rebuttal matters for the whole debate. "So if the cost advantage disappears, the main argument for replacing campus degrees falls apart." Impact tells the judge or audience what to do with your point.

Let's time it. Signpost, about five seconds. Counter, about five. Evidence, twenty to twenty-five. Impact, ten. That's forty-five.

Now, a strategic question: which argument should you rebut? If your opponent made three points, you usually can't answer all three in forty-five seconds. Choose the one that is most central to their case, the point that, if it falls, takes the others with it. Ask yourself, "What's holding their argument up?"

There are also different types of counter. You can deny the claim: "That's not true, because..." You can minimise it: "That's true, but the effect is small." You can outweigh it: "Even if that's true, this other factor matters more." Or you can turn it: "That actually supports our side, because..." Turning is the most powerful when you can do it, but minimising and outweighing are often more realistic.

Let me model a full rebuttal using outweighing. The motion is about banning cars from city centres, and my opponent said it would hurt local shops.

"My opponent argued that banning cars would hurt city-centre shops. Even if there's some short-term loss, the long-term benefits outweigh it. When several European cities pedestrianised their centres, footfall increased over time, because people enjoyed spending longer in a quieter space. So the economic argument is weaker than it looks, and it shouldn't outweigh the health and safety benefits we've described."

That's about forty seconds. Now you'll try.`,
    },
    genreMoves: [
      { move: "Signpost", signal: "My opponent argued that...", purpose: "Identifies which argument is being answered." },
      { move: "Counter", signal: "But cheaper to deliver doesn't mean cheaper for students.", purpose: "States the core objection as a claim." },
      { move: "Evidence or reasoning", signal: "Many online programmes charge the same fees...", purpose: "Supports the counter." },
      { move: "Impact", signal: "So if the cost advantage disappears, the main argument... falls apart.", purpose: "Shows why the rebuttal matters." },
      { move: "Counter types", signal: "deny... minimise... outweigh... turn", purpose: "Offers strategic options." },
    ],
    teach: [
      "Four moves: signpost (5s), counter (5s), evidence or reasoning (20-25s), impact (10s).",
      "Rebut the argument that holds up the opponent's case, not the easiest one.",
      "Choose a counter type: deny, minimise, outweigh, or turn.",
      "The counter must be a claim with a reason, not just 'I disagree'.",
      "Impact is often forgotten but decides how the audience weighs your point.",
    ],
    keyLanguage: [
      { phrase: "My opponent argued that...", meaning: "Signposts the target argument.", academicUse: "Opening a rebuttal.", weakAlternative: "I disagree with everything they said." },
      { phrase: "But X doesn't necessarily mean Y.", meaning: "Counters a faulty link.", academicUse: "Exposing a logical gap.", weakAlternative: "That's not true." },
      { phrase: "Even if that's true, ... matters more.", meaning: "Outweighs the point.", academicUse: "Comparative rebuttal.", weakAlternative: "Okay, but my point is better." },
      { phrase: "That actually supports our side, because...", meaning: "Turns the argument.", academicUse: "Advanced rebuttal.", weakAlternative: "That's also good for us, maybe." },
      { phrase: "So the... argument falls apart.", meaning: "States impact on the debate.", academicUse: "Closing a rebuttal.", weakAlternative: "So they're wrong." },
    ],
    seminarPrompts: [
      "Which counter type (deny, minimise, outweigh, turn) do you find most natural? Why?",
      "Why is the impact move so often forgotten?",
      "Is it ever better to rebut two points briefly rather than one in depth?",
    ],
    productionBrief: {
      task: "Your partner gives a 30-second argument on 'Universities should make all lectures online.' Prepare for 15 seconds, then deliver a 45-second rebuttal using signpost, counter, evidence, impact. Name your counter type afterwards. Repeat with a different counter type.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2 x 45-second rebuttals",
      successCriteria: [
        "Signpost names the specific argument within five seconds.",
        "Counter is a claim, not just disagreement.",
        "Evidence or reasoning supports the counter.",
        "Impact explicitly links the rebuttal to the overall debate.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second rebuttal (counter type: minimise)",
      text: "My opponent argued that online lectures let students learn at their own pace. That's true, but the benefit is smaller than it sounds. Studies of recorded lectures generally show that many students delay watching them, then binge-watch before exams, which is one of the least effective ways to learn. And the pace benefit only applies to lectures, not to seminars or labs, which can't easily move online. So flexibility alone isn't a strong enough reason to remove all in-person teaching.",
      annotations: [
        "'My opponent argued that...' signposts the target argument.",
        "'That's true, but the benefit is smaller than it sounds' minimises rather than denies.",
        "'many students delay watching... binge-watch before exams' gives hedged evidence.",
        "'only applies to lectures, not to seminars or labs' adds scope-based reasoning.",
        "'So flexibility alone isn't a strong enough reason...' states the impact.",
      ],
    },
    pitfalls: [
      "Starting without a signpost, so the audience doesn't know what you're answering.",
      "Replacing the counter with 'I disagree'.",
      "Spending all 45 seconds on evidence and missing the impact.",
      "Rebutting a minor point while ignoring the main one.",
    ],
    checks: [
      { question: "Name the four rebuttal moves.", answer: "Signpost, counter, evidence (or reasoning), impact." },
      { question: "How should 45 seconds be divided?", answer: "About 5s signpost, 5s counter, 20-25s evidence, 10s impact." },
      { question: "Name the four counter types.", answer: "Deny, minimise, outweigh, turn." },
      { question: "Which argument should you choose to rebut?", answer: "The one most central to the opponent's case." },
      { question: "What counter type did the lecturer model in the car-ban example?", answer: "Outweighing." },
    ],
    studyMinutes: 24,
  },

  "TOEFL independent speaking templates": {
    lectureTitle: "Beyond the Template: C1 Responses to Opinion and Preference Prompts",
    learningOutcomes: [
      "Upgrade a basic frame with a nuanced position.",
      "Handle 'it depends' positions without sounding indecisive.",
      "Develop one reason deeply with a mechanism and an example.",
      "Use precise, varied language under strict timing.",
    ],
    whyItMatters:
      "At B2, a simple frame earns solid scores. At C1, raters look for more: clear but nuanced positions, well-developed reasoning, and precise vocabulary. This lesson upgrades the frame so it sounds like independent thinking, not a template.",
    preTask:
      "Answer in 45 seconds: 'Is it better to have one close friend or many friends?' Record it. You will compare it with your final version.",
    input: {
      kind: "lecture_transcript",
      title: "Lecture: from B2 frame to C1 response",
      text: `Lecturer: In the earlier course, you learned a four-slot frame for independent prompts: answer with preview, reason one with example, reason two or contrast, and close. That frame is reliable. But when we look at responses that score at the top of the range, three things are different. Let's go through them.

First, a more precise position. B2 responses usually choose a side: "I prefer studying alone." Stronger responses often qualify the position: "For most of my studying, I prefer working alone, although group sessions are useful right before exams." That's not indecision. It's precision. The key is to state the qualification in your first sentence, so the rater knows it's deliberate.

A warning, though. Saying "it depends" without explaining what it depends on is weak. If you take a conditional position, name the condition immediately. "It depends on the subject. For subjects that need memorisation, alone; for problem-solving subjects, in groups." Then develop one side more than the other.

Second, depth over breadth. B2 responses give two reasons with short examples. Stronger responses often give one main reason, developed in depth, and a shorter second point. Development means explaining the mechanism, why something happens, and then giving a specific example. Let me show you.

Basic: "I prefer studying alone because it's quieter. For example, I can focus better."

Developed: "The main reason is that I learn by explaining ideas to myself out loud, which I'd feel self-conscious doing in a group. Last semester, before my statistics exam, I talked through every formula alone in my room, and it was the first time I really understood regression rather than just memorising it."

The developed version explains how studying alone helps, the mechanism of explaining out loud, and gives a specific, believable example.

Third, precise vocabulary. Not rare words for their own sake, but words that say exactly what you mean. Instead of "good", say "effective", "productive", "worthwhile". Instead of "bad", say "distracting", "counterproductive", "draining". Instead of "a lot", say "considerably", "substantially". One or two precise collocations per response is enough to signal range.

Timing doesn't change. Forty-five seconds is still forty-five seconds. So the upgraded response looks like this: a qualified position in one sentence, about five seconds. One main reason with mechanism and example, about twenty-five seconds. A brief second point or contrast, about ten. And a crisp close, about five.

One more thing. Raters can usually tell when a response has been memorised. The more specific your example is, the more natural you'll sound. Names of courses, actual times, real situations. Specificity is your best defence against sounding templated.`,
    },
    genreMoves: [
      { move: "Recall the base frame", signal: "In the earlier course, you learned a four-slot frame...", purpose: "Connects to prior learning." },
      { move: "Upgrade 1: qualified position", signal: "Stronger responses often qualify the position...", purpose: "Shows nuance as precision." },
      { move: "Warning about 'it depends'", signal: "Saying 'it depends' without explaining... is weak.", purpose: "Prevents vague answers." },
      { move: "Upgrade 2: depth via mechanism", signal: "Development means explaining the mechanism...", purpose: "Shows how to develop one reason." },
      { move: "Upgrade 3: precise vocabulary + timing", signal: "Instead of 'good', say 'effective'...", purpose: "Shows range within strict time." },
    ],
    teach: [
      "A qualified position ('mostly X, although Y in specific cases') signals precision when stated in the first sentence.",
      "If you say 'it depends', name the condition immediately and develop one side more fully.",
      "Develop the main reason with a mechanism (how or why it works) plus a specific example.",
      "Replace general words with precise ones: effective, counterproductive, considerably, worthwhile.",
      "Time plan: position 5s, main reason 25s, second point 10s, close 5s.",
    ],
    keyLanguage: [
      { phrase: "For most..., I prefer..., although... is useful when...", meaning: "Qualified position.", academicUse: "Opening a C1 preference response.", weakAlternative: "I prefer studying alone." },
      { phrase: "It depends on X: for..., ...; for..., ...", meaning: "Conditional position with named condition.", academicUse: "Handling genuinely two-sided prompts.", weakAlternative: "It depends. Both are good." },
      { phrase: "The main reason is that..., which...", meaning: "Introduces a reason with mechanism.", academicUse: "Developing reasoning.", weakAlternative: "Because it's better." },
      { phrase: "counterproductive / considerably more effective", meaning: "Precise evaluative collocations.", academicUse: "Showing lexical range.", weakAlternative: "very bad / much better" },
      { phrase: "That's why, on balance, I'd choose...", meaning: "Nuanced close.", academicUse: "Ending a qualified response.", weakAlternative: "So that's why I like it." },
    ],
    seminarPrompts: [
      "When does a qualified position sound precise, and when does it sound indecisive?",
      "Is it risky to develop only one reason in depth? What if the rater wants two?",
      "How can you build a stock of specific personal examples before a test?",
    ],
    productionBrief: {
      task: "Re-answer your pre-task prompt ('One close friend or many friends?') with the C1 upgrade: qualified position, one deeply developed reason with mechanism and example, a brief second point, and a close. Use at least two precise collocations. Compare with your first recording.",
      timeMinutes: 3,
      wordOrSpeakTarget: "15s prep + 45s speak, then comparison",
      successCriteria: [
        "Qualified or conditional position stated in the first sentence.",
        "Main reason includes a mechanism and a specific example.",
        "At least two precise evaluative collocations.",
        "Finishes within 45 seconds with a clear close.",
      ],
    },
    annotatedModel: {
      label: "Model C1 response (prompt: one close friend or many friends?)",
      text: "For emotional support, I'd choose one close friend, although a wider circle is valuable for opportunities. The main reason is that real support depends on someone knowing your history, which takes years to build. When my father was ill in my first year, my closest friend knew exactly when to call and when to give me space, because she'd known my family since school. A larger group is considerably more useful for practical things, like finding internships. But on balance, depth matters more than numbers.",
      annotations: [
        "'For emotional support, I'd choose one close friend, although...' gives a qualified position in sentence one.",
        "'real support depends on someone knowing your history, which takes years to build' explains the mechanism.",
        "'When my father was ill in my first year...' is a specific, credible example.",
        "'considerably more useful for practical things' is a brief second point with a precise collocation.",
        "'on balance, depth matters more than numbers' is a nuanced, crisp close.",
      ],
    },
    pitfalls: [
      "Saying 'it depends' without naming the condition.",
      "Qualifying so much that no position is clear.",
      "Listing three short reasons instead of developing one.",
      "Inserting rare vocabulary that doesn't fit the meaning.",
    ],
    checks: [
      { question: "What are the three upgrades from B2 to C1 responses?", answer: "A more precise (qualified) position, depth over breadth with mechanism, and precise vocabulary." },
      { question: "How should you handle an 'it depends' position?", answer: "Name the condition immediately and develop one side more fully." },
      { question: "What does 'mechanism' mean in developing a reason?", answer: "Explaining how or why the reason works, not just stating it." },
      { question: "Give two precise alternatives to 'good'.", answer: "Examples: effective, productive, worthwhile, beneficial." },
      { question: "Why is specificity the best defence against sounding templated?", answer: "Specific details are clearly personal and cannot be memorised in advance, so they sound natural." },
    ],
    studyMinutes: 24,
  },

  "DET speak-about-image tactics": {
    lectureTitle: "Speaking About an Image: Overview, Detail, Inference",
    learningOutcomes: [
      "Give a one-sentence overview of an image before details.",
      "Describe details using spatial language systematically.",
      "Make inferences and speculations with appropriate hedging.",
      "Fill the speaking time without repetition.",
    ],
    whyItMatters:
      "Some computer-based tests ask you to speak about a photo with very short preparation. Without a method, speakers list objects and run out of things to say. A three-layer approach (overview, detail, inference) gives you more than enough content.",
    preTask:
      "Find any photo of people in a public place. In 20 seconds, write three things you see and two things you can guess.",
    input: {
      kind: "lecture_transcript",
      title: "Test-skills lecture: a three-layer method for images",
      text: `Lecturer: Today we're looking at image description tasks. You see a photo, you have a few seconds to prepare, and then you speak for up to about a minute or more. The most common problem I hear is a list: "There is a man. There is a table. There is a window. There are some books." That's grammatically fine, but it's flat, and it usually runs out after twenty seconds.

So I want to give you a three-layer method: overview, detail, inference.

Layer one: overview. Start with one sentence that tells the listener what the whole image is about. Imagine they can't see it. "This photo shows a group of students working together in what looks like a university library." Now the listener has a context for every detail that follows.

Layer two: detail. Move through the image systematically, so you don't jump around. You can go from foreground to background, from left to right, or from the main subject outwards. Use spatial language: "in the foreground", "in the background", "on the left", "towards the right", "in the centre", "behind them". Describe people's actions, not just their presence. "On the left, a young woman is pointing at a laptop screen, and the student next to her seems to be taking notes."

Layer three: inference. This is where you show higher-level language. What can you guess about the situation, the people's feelings, the time, or what happened before or after? Use hedging, because you're speculating. "They might be preparing for a group presentation, since there's a printed outline on the table." "Judging by the empty coffee cups, they've probably been there for a while." "It looks as though the man in the centre is explaining something, because the others are all looking at him."

The phrase "judging by" is especially useful, because it links your inference to evidence in the image. That shows reasoning.

How should you divide the time? If you have about a minute, spend around ten seconds on the overview, about twenty-five on details, and about twenty-five on inference. Many students do the opposite: fifty seconds of details and no inference. But inference is where you can show modal verbs, hedging, and more complex sentences.

In your preparation time, don't try to plan sentences. Just decide two things: your overview sentence, and the direction you'll move through the image.

What if you finish early? Go to a further layer: connect the image to a wider idea. "This kind of scene is common in universities now, as more courses use group projects." That adds a final sentence of general reflection.

Last point: tense. Use present continuous for actions in the image: "is pointing", "are sitting". Use modals for speculation: "might be", "must have been". Avoid switching to the past for no reason.`,
    },
    genreMoves: [
      { move: "Overview", signal: "This photo shows... in what looks like...", purpose: "Gives context for all details." },
      { move: "Systematic detail", signal: "In the foreground... On the left... In the background...", purpose: "Moves through the image in order." },
      { move: "Inference with evidence", signal: "Judging by..., they've probably...", purpose: "Shows reasoning and hedged speculation." },
      { move: "Wider connection", signal: "This kind of scene is common...", purpose: "Fills extra time with reflection." },
    ],
    teach: [
      "Start with a one-sentence overview that sets the scene for a listener who can't see the image.",
      "Move through details systematically: foreground to background, left to right, or centre outwards.",
      "Describe actions with present continuous ('is pointing', 'are reading'), not just objects.",
      "Spend roughly equal time on detail and inference. Use modals and 'judging by' to link guesses to evidence.",
      "If time remains, add a wider connection to a general trend or idea.",
    ],
    keyLanguage: [
      { phrase: "This photo shows... in what looks like...", meaning: "Overview with hedged setting.", academicUse: "Opening an image description.", weakAlternative: "There is a man." },
      { phrase: "In the foreground / In the background / Towards the right", meaning: "Spatial organisation.", academicUse: "Systematic detail.", weakAlternative: "Here... and here... and also here." },
      { phrase: "Judging by the..., they've probably...", meaning: "Inference linked to evidence.", academicUse: "Showing reasoning.", weakAlternative: "Maybe they are tired. I don't know." },
      { phrase: "It looks as though..., because...", meaning: "Speculation with a reason.", academicUse: "Interpreting people's actions.", weakAlternative: "He is explaining (stated as fact)." },
      { phrase: "This kind of scene is increasingly common...", meaning: "Wider connection.", academicUse: "Filling remaining time.", weakAlternative: "That's all I can see." },
    ],
    seminarPrompts: [
      "Why does starting with an overview make details easier to follow?",
      "How much speculation is too much? When does inference become invention?",
      "Which spatial route through an image do you find easiest?",
    ],
    productionBrief: {
      task: "Use three different photos (a workplace, a street scene, a family or social event). For each, prepare for 20 seconds, then speak for 60 seconds using overview, systematic detail, and inference with 'judging by'. Add a wider connection if time remains.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 x (20s prep + 60s speak)",
      successCriteria: [
        "Overview sentence within the first 10 seconds.",
        "At least three spatial expressions used in a consistent order.",
        "At least two hedged inferences linked to visual evidence.",
        "Consistent tense: present continuous for actions, modals for speculation.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second image description",
      text: "This photo shows a busy outdoor market, probably early in the morning. In the foreground, an older man is arranging tomatoes on a wooden stall, and a woman is holding out a bag as if she's about to buy some. Behind them, there are rows of other stalls with colourful awnings. Judging by the long shadows and the fact that some stalls are still being set up, it's probably just after opening time. The man seems relaxed and friendly, so he might know this customer well. Markets like this are often the centre of community life in smaller towns.",
      annotations: [
        "'This photo shows a busy outdoor market, probably early in the morning' is the overview with a hedged inference.",
        "'In the foreground... Behind them' moves systematically from front to back.",
        "'is arranging... is holding out' uses present continuous for actions.",
        "'Judging by the long shadows... it's probably just after opening time' links inference to evidence.",
        "'Markets like this are often the centre of community life' adds a wider connection.",
      ],
    },
    pitfalls: [
      "Listing objects with 'There is...' for the whole response.",
      "Jumping randomly around the image.",
      "Stating guesses as facts ('He is the owner').",
      "Running out of content after 20 seconds because there's no inference layer.",
    ],
    checks: [
      { question: "What are the three layers of the method?", answer: "Overview, detail, inference." },
      { question: "Why is 'judging by' a useful phrase?", answer: "It links an inference to visible evidence, showing reasoning." },
      { question: "How should you divide about 60 seconds?", answer: "About 10s overview, 25s detail, 25s inference." },
      { question: "Which tense should describe actions in the image?", answer: "Present continuous (e.g. 'is pointing', 'are sitting')." },
      { question: "What should you plan in the preparation time?", answer: "Your overview sentence and the direction you will move through the image." },
    ],
    studyMinutes: 23,
  },

  "Read-then-speak paraphrase control": {
    lectureTitle: "Read, Then Speak: Paraphrasing Without Copying",
    learningOutcomes: [
      "Extract the key ideas from a short text quickly.",
      "Paraphrase using changes in structure, word form, and synonyms.",
      "Avoid 'patchwriting' (copying phrases with small changes).",
      "Report the text and add a response when the task requires it.",
    ],
    whyItMatters:
      "Integrated speaking tasks often show you a short text and then ask you to speak about it. Raters notice when speakers recycle the text's exact phrases. Controlled paraphrase shows real understanding and lexical range.",
    preTask:
      "Paraphrase this sentence aloud without looking at it again: 'Regular exercise has been shown to improve concentration in students.'",
    input: {
      kind: "dialogue",
      title: "Test-skills tutorial: copying vs paraphrasing",
      text: `Tutor: Let's look at a read-then-speak task. Here's the text: "Many cities are introducing low-emission zones, where older, more polluting vehicles must pay a daily charge. Supporters say the zones improve air quality quickly, while critics argue that they unfairly affect low-income drivers who cannot afford newer cars." The task is: "Summarise the issue and give your opinion." Akosua, you had thirty seconds to read. Go ahead.
Student A (Akosua): Many cities are introducing low-emission zones, where older, more polluting vehicles must pay a daily charge. Supporters say the zones improve air quality quickly, and critics argue that they unfairly affect low-income drivers. I think they are a good idea.
Tutor: Thank you. How much of that was your own language?
Student A (Akosua): Not much. I mostly repeated the text.
Tutor: Right. Raters will see that as limited language control, even though it's accurate. Let's work on three paraphrase tools. First, change the structure. For example, instead of "older vehicles must pay a daily charge", you could say "drivers of older cars are charged every day they enter."
Student B (Yuto): So, active to passive, or changing the subject?
Tutor: Exactly. Second tool: change the word form. "Pollution" instead of "polluting". "Unfair" instead of "unfairly". Third: synonyms, but carefully. "Introduce" could become "bring in" or "set up". "Critics" could become "opponents". But don't replace technical terms. "Low-emission zone" is the name of the policy, so keep it.
Student B (Yuto): Can you use all three at once?
Tutor: Usually, yes. Let's try. Yuto, the supporters' view.
Student B (Yuto): "People in favour believe that air becomes cleaner very fast once the zones are in place."
Tutor: Good. Structure change, "people in favour", "cleaner", "once in place". What about the critics?
Student A (Akosua): "On the other hand, opponents point out that the charge is a burden on poorer drivers, who often can't replace their cars."
Tutor: Excellent. Now there's one more problem with the first version. Akosua, your opinion was very short. "I think they are a good idea." What's missing?
Student A (Akosua): A reason.
Tutor: Yes. The task asks for your opinion, and that needs support. Try the whole thing again, with paraphrase and a developed opinion.
Student A (Akosua): "The text describes low-emission zones, which a number of cities are setting up. Drivers of older, more polluting cars are charged a fee each day they enter. People in favour believe the air becomes cleaner very quickly, while opponents point out that the charge is a burden on poorer drivers, who often can't afford to replace their vehicles. In my view, the zones are worth introducing, but only with support for low-income drivers, such as grants for cleaner cars. Otherwise, the policy solves one problem by creating another."
Tutor: Much better. You kept the technical term, changed the structure and vocabulary, and your opinion has a condition and a reason.`,
    },
    genreMoves: [
      { move: "Report the source", signal: "The text describes...", purpose: "Frames the summary as reporting." },
      { move: "Paraphrase view 1", signal: "People in favour believe...", purpose: "Restates one side in new language." },
      { move: "Paraphrase view 2", signal: "while opponents point out that...", purpose: "Restates the other side, contrasted." },
      { move: "Qualified opinion", signal: "In my view, ... worth introducing, but only with...", purpose: "Gives a nuanced response." },
      { move: "Reason/impact", signal: "Otherwise, the policy solves one problem by creating another.", purpose: "Supports the opinion memorably." },
    ],
    teach: [
      "Use three paraphrase tools together: change structure (active/passive, subject), change word form (pollute → pollution), use careful synonyms.",
      "Keep technical terms and names (e.g. 'low-emission zone'); paraphrase everything around them.",
      "Avoid patchwriting: copying the original sentence and replacing one or two words.",
      "Read for ideas, not wording. Look away from the text before speaking to force your own language.",
      "When asked for an opinion, give a position with a reason, and ideally a condition.",
    ],
    keyLanguage: [
      { phrase: "The text describes...", meaning: "Introduces the source neutrally.", academicUse: "Opening a read-then-speak summary.", weakAlternative: "(reading the first sentence aloud)" },
      { phrase: "People in favour believe that...", meaning: "Paraphrases 'supporters say'.", academicUse: "Reporting one side.", weakAlternative: "Supporters say the zones improve air quality quickly." },
      { phrase: "Opponents point out that...", meaning: "Paraphrases 'critics argue'.", academicUse: "Reporting the other side.", weakAlternative: "Critics argue that they unfairly affect..." },
      { phrase: "...is a burden on...", meaning: "Paraphrases 'unfairly affects'.", academicUse: "Expressing negative impact.", weakAlternative: "unfairly affect low-income drivers" },
      { phrase: "worth introducing, but only with...", meaning: "Conditional opinion.", academicUse: "Giving a nuanced response.", weakAlternative: "I think they are a good idea." },
    ],
    seminarPrompts: [
      "Is it ever acceptable to repeat a phrase from the text? Which kinds of phrase?",
      "Why is patchwriting a problem in both speaking tests and academic writing?",
      "How can looking away from the text help you paraphrase?",
    ],
    productionBrief: {
      task: "Read a short (60-80 word) text on a debated issue for 30 seconds. Look away. Speak for 60 seconds: report the issue and both sides using the three paraphrase tools, then give a qualified opinion with a reason. Afterwards, underline any phrases you copied.",
      timeMinutes: 3,
      wordOrSpeakTarget: "30s reading + 60s speaking",
      successCriteria: [
        "No more than one non-technical phrase of 3+ words copied from the text.",
        "At least one structure change, one word-form change, and two synonyms.",
        "Technical terms kept accurately.",
        "Opinion includes a position, a reason, and ideally a condition.",
      ],
    },
    annotatedModel: {
      label: "Original text and paraphrased spoken response",
      text: "Original: 'Some universities now require students to complete an internship before graduating. Advocates claim this improves employability, while others worry it disadvantages students who cannot afford unpaid work.' Spoken: The text explains that a number of universities have made internships compulsory for graduation. People who support this say it makes graduates more attractive to employers. However, there are concerns that students with less money may struggle, since many internships are unpaid. In my view, the requirement makes sense, but only if universities guarantee paid placements; otherwise, it rewards students who are already advantaged.",
      annotations: [
        "'have made internships compulsory for graduation' changes the structure of 'require students to complete an internship before graduating'.",
        "'more attractive to employers' paraphrases 'improves employability'.",
        "'students with less money may struggle' changes 'cannot afford' through a new subject and verb.",
        "'internship' is kept as a key term, not replaced.",
        "'makes sense, but only if... otherwise...' gives a conditional opinion with a reason.",
      ],
    },
    pitfalls: [
      "Reading the text aloud and calling it a summary.",
      "Replacing technical terms with inaccurate synonyms.",
      "Patchwriting: keeping the sentence and swapping one word.",
      "Giving a one-sentence opinion with no reason.",
    ],
    checks: [
      { question: "Name the three paraphrase tools.", answer: "Change structure, change word form, use careful synonyms." },
      { question: "Why should 'low-emission zone' not be paraphrased?", answer: "It is the technical name of the policy." },
      { question: "What is patchwriting?", answer: "Copying a source sentence and changing only a few words." },
      { question: "What was missing from Akosua's first opinion?", answer: "A reason (and a condition) to support it." },
      { question: "Paraphrase: 'Critics argue that the policy is too expensive.'", answer: "Example: Opponents point out that the policy would cost too much." },
    ],
    studyMinutes: 24,
  },

  "Common topic banks: education & technology": {
    lectureTitle: "Topic Bank: Education and Technology",
    learningOutcomes: [
      "Build a reusable bank of arguments, examples, and vocabulary for education and technology prompts.",
      "Adapt one prepared idea to several different prompts.",
      "Use topic-specific collocations accurately.",
      "Avoid memorised answers while still benefiting from preparation.",
    ],
    whyItMatters:
      "Education and technology appear constantly in speaking tests and seminars. A prepared bank of flexible ideas means you never start from zero, while adapting them to each prompt keeps responses natural.",
    preTask:
      "List five education or technology prompts you have seen in tests or seminars. Which ideas would work for more than one?",
    input: {
      kind: "dialogue",
      title: "Study group: building an education and technology idea bank",
      text: `Student A (Parisa): Okay, let's build our topic bank for education and technology. The idea is to have arguments and examples we can adapt, not memorised answers. Shall we start with categories?
Student B (Noah): Yes. I'd suggest four: access, quality of learning, skills for the future, and wellbeing. Most prompts fit one of those.
Student C (Divya): Good. Let's take access first. What arguments do we have?
Student A (Parisa): Online learning widens access for people in remote areas or with jobs. Example: my cousin did a full business degree online while working in a bank.
Student B (Noah): And the counter: the digital divide. Not everyone has reliable internet or a laptop. During school closures, some students couldn't attend online lessons at all.
Student C (Divya): Let's note vocabulary: "widen access", "the digital divide", "reliable connection", "remote learners".
Student A (Parisa): Next, quality of learning. Argument for technology: adaptive software can personalise practice, so students work at their own level.
Student C (Divya): Example: language apps that repeat words you get wrong more often.
Student B (Noah): Argument against: screens can reduce deep reading and concentration. Some studies suggest people remember less when they read long texts on screens.
Student C (Divya): Vocabulary: "personalised learning", "adaptive", "deep reading", "attention span", "retention".
Student A (Parisa): Third category, skills for the future. Here, the argument is that schools need to teach digital literacy, like evaluating sources online and basic coding.
Student B (Noah): And the counterpoint: technology changes so fast that specific tools become outdated. So maybe the priority should be general skills like critical thinking.
Student C (Divya): Vocabulary: "digital literacy", "transferable skills", "become obsolete", "critical thinking".
Student A (Parisa): Last one, wellbeing. Argument: technology enables support, like online counselling.
Student B (Noah): Against: constant notifications, comparison on social media, and less sleep.
Student C (Divya): Vocabulary: "screen time", "mental wellbeing", "constant connectivity".
Student A (Parisa): Now let's test the bank. Here's a prompt: "Should primary schools give every child a tablet?" Which categories can we use?
Student B (Noah): Access, definitely, because of the digital divide. And quality of learning, with the deep reading point.
Student C (Divya): And wellbeing, screen time for young children.
Student A (Parisa): Another prompt: "Is it better to learn a language with an app or a teacher?"
Student B (Noah): Quality of learning again. Adaptive apps for vocabulary, but a teacher for speaking and feedback.
Student C (Divya): So one bank, many prompts. The key is choosing the right category and then making the example specific to the question.
Student A (Parisa): And we should each add personal examples, because those make it sound natural, not memorised.`,
    },
    genreMoves: [
      { move: "Set the purpose", signal: "arguments and examples we can adapt, not memorised answers", purpose: "Distinguishes a bank from a script." },
      { move: "Categorise", signal: "access, quality of learning, skills for the future, and wellbeing", purpose: "Organises ideas for retrieval." },
      { move: "Argument + counter + example", signal: "Online learning widens access... And the counter: the digital divide.", purpose: "Prepares both sides with support." },
      { move: "Collect collocations", signal: "Let's note vocabulary: ...", purpose: "Builds topic-specific language." },
      { move: "Test with new prompts", signal: "Here's a prompt... Which categories can we use?", purpose: "Practises adaptation." },
    ],
    teach: [
      "Organise the topic bank into four or five categories: e.g. access, quality of learning, future skills, wellbeing.",
      "For each category, store an argument, a counterargument, a specific example, and 4-5 collocations.",
      "Test the bank against new prompts: identify which categories fit, then adapt the example to the question.",
      "Add personal examples to each category; they make responses sound natural.",
      "Never memorise full answers. Store ideas and language, not sentences.",
    ],
    keyLanguage: [
      { phrase: "widen access to education", meaning: "Make education available to more people.", academicUse: "Arguing for online or flexible learning.", weakAlternative: "more people can study" },
      { phrase: "the digital divide", meaning: "Unequal access to technology.", academicUse: "Counterargument about equity.", weakAlternative: "some people don't have internet" },
      { phrase: "personalised / adaptive learning", meaning: "Learning that adjusts to the individual.", academicUse: "Discussing educational technology.", weakAlternative: "the app is good for each person" },
      { phrase: "digital literacy", meaning: "Skills to use and evaluate digital information.", academicUse: "Future-skills arguments.", weakAlternative: "knowing computers" },
      { phrase: "become obsolete", meaning: "Become outdated and no longer useful.", academicUse: "Arguing for transferable skills.", weakAlternative: "become old" },
    ],
    seminarPrompts: [
      "Which category in the bank do you find hardest to argue about? Why?",
      "How can you stop a topic bank from making your answers sound memorised?",
      "Add a fifth category to the bank. What would it be and why?",
    ],
    productionBrief: {
      task: "Build your own education and technology topic bank with four categories (argument, counter, example, five collocations each). Then answer two unseen prompts in 45 seconds each, using at least two categories and three collocations per response.",
      timeMinutes: 8,
      wordOrSpeakTarget: "Written bank + 2 x 45-second responses",
      successCriteria: [
        "Bank has four categories, each with argument, counter, example, and collocations.",
        "Each response draws on at least two categories.",
        "At least three topic collocations used accurately per response.",
        "Examples adapted specifically to each prompt.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second response (prompt: 'Should primary schools give every child a tablet?')",
      text: "I'd support it, but only with strict limits on screen time. On the positive side, giving every child a device would help close the digital divide, because children from poorer families would have the same tools as their classmates. Adaptive maths apps, for instance, let each child practise at their own level. However, young children need to develop deep reading and handwriting skills, which screens can undermine. So tablets should complement books and teachers, not replace them.",
      annotations: [
        "'I'd support it, but only with strict limits' gives a qualified position.",
        "'help close the digital divide' uses the access category and a key collocation.",
        "'Adaptive maths apps... at their own level' uses the quality-of-learning category with a specific example.",
        "'deep reading... which screens can undermine' gives the counterargument from the same category.",
        "'complement books and teachers, not replace them' is a balanced close with a precise verb.",
      ],
    },
    pitfalls: [
      "Memorising full answers that don't fit the specific prompt.",
      "Using only general vocabulary ('technology is good').",
      "Storing arguments without counterarguments or examples.",
      "Forcing every category into every response.",
    ],
    checks: [
      { question: "What four categories did the study group use?", answer: "Access, quality of learning, skills for the future, wellbeing." },
      { question: "What should each category in a topic bank contain?", answer: "An argument, a counterargument, a specific example, and topic collocations." },
      { question: "What does 'the digital divide' mean?", answer: "Unequal access to technology and the internet." },
      { question: "Which categories fit 'Is it better to learn a language with an app or a teacher?'", answer: "Mainly quality of learning (adaptive apps vs teacher feedback for speaking)." },
      { question: "Why add personal examples to the bank?", answer: "They make responses specific and natural rather than memorised." },
    ],
    studyMinutes: 25,
  },

  "Common topic banks: environment & society": {
    lectureTitle: "Topic Bank: Environment and Society",
    learningOutcomes: [
      "Build a reusable idea bank for environment and society prompts.",
      "Frame issues at individual, community, and government levels.",
      "Use precise environmental and social collocations.",
      "Combine levels to produce balanced, well-developed responses.",
    ],
    whyItMatters:
      "Environment and society prompts are common because they invite opinion and responsibility. A bank organised by level of responsibility (individual, community, government) helps you build balanced answers to almost any prompt.",
    preTask:
      "Who is most responsible for reducing pollution: individuals, companies, or governments? Give a 15-second answer.",
    input: {
      kind: "dialogue",
      title: "Study group: building an environment and society bank",
      text: `Student A (Omar): Last week we organised education and technology by category. For environment and society, I think a different structure works better.
Student B (Clara): What do you suggest?
Student A (Omar): Levels of responsibility. A lot of prompts ask "who should do something?" So: individuals, communities and businesses, and governments. For each, we note what they can do, a limitation, and an example.
Student C (Thabo): That makes sense. Let's start with individuals.
Student B (Clara): What individuals can do: reduce consumption, recycle, choose public transport, eat less meat. Example: in my family, we stopped buying bottled water and saved quite a lot of plastic.
Student C (Thabo): Limitation: individual actions are small compared with industry. And not everyone can afford greener choices; electric cars are expensive.
Student A (Omar): Vocabulary: "reduce our carbon footprint", "make sustainable choices", "consumer behaviour", "lifestyle changes".
Student B (Clara): Next, communities and businesses. What can they do?
Student C (Thabo): Businesses can redesign packaging, cut emissions in production, and offer repair services. Communities can run local projects like shared gardens or repair cafés.
Student A (Omar): Example: a supermarket chain in my city removed plastic bags and offered paper ones, and people adjusted within weeks.
Student B (Clara): Limitation: businesses may only act when it's profitable, or they might "greenwash", which means claiming to be environmentally friendly without real changes.
Student C (Thabo): Good word. Vocabulary: "corporate responsibility", "greenwashing", "supply chain", "community initiatives".
Student A (Omar): Finally, governments.
Student B (Clara): They can regulate, tax pollution, invest in public transport and renewable energy. Example: congestion charges in city centres, which reduce traffic.
Student C (Thabo): Limitation: policies can be unpopular, and governments often think short-term because of elections. Also, environmental problems cross borders, so one country alone can't solve them.
Student A (Omar): Vocabulary: "regulation", "incentives", "carbon tax", "international cooperation", "long-term planning".
Student B (Clara): Let's test it. Prompt: "Individuals can do little to protect the environment. Do you agree?"
Student C (Thabo): I'd partly agree. Use the individual limitation, actions are small compared with industry, but then argue that individual choices create consumer pressure on businesses, which links the levels.
Student A (Omar): That's a good move: showing how the levels connect. Another prompt: "Should governments ban cars from city centres?"
Student B (Clara): Government level, obviously. Regulation and the congestion charge example. Then the individual level: people who need cars for work or disability.
Student C (Thabo): So the bank helps us build balance by switching levels.
Student A (Omar): Exactly. Let's each add one more personal example to every level tonight.`,
    },
    genreMoves: [
      { move: "Choose a structure", signal: "Levels of responsibility... individuals, communities and businesses, and governments", purpose: "Organises the bank around 'who should act?'" },
      { move: "Action + example", signal: "What individuals can do... Example: in my family...", purpose: "Stores concrete support." },
      { move: "Limitation", signal: "Limitation: individual actions are small...", purpose: "Prepares balance and counterarguments." },
      { move: "Collocations", signal: "Vocabulary: 'reduce our carbon footprint'...", purpose: "Builds precise language." },
      { move: "Link levels", signal: "individual choices create consumer pressure on businesses", purpose: "Produces nuanced, connected arguments." },
    ],
    teach: [
      "Organise environment and society banks by level of responsibility: individuals, communities/businesses, governments.",
      "For each level, store: actions, a limitation, an example, and collocations.",
      "Build balance by switching levels: 'Individuals can..., but governments must...'.",
      "Link levels for nuance: individual choices create market pressure; regulation shapes business behaviour.",
      "Use precise collocations (carbon footprint, greenwashing, carbon tax) rather than general phrases ('help the earth').",
    ],
    keyLanguage: [
      { phrase: "reduce our carbon footprint", meaning: "Lower the greenhouse gases we produce.", academicUse: "Individual-level arguments.", weakAlternative: "make less pollution" },
      { phrase: "greenwashing", meaning: "Misleading claims of environmental responsibility.", academicUse: "Criticising business actions.", weakAlternative: "companies lie about green" },
      { phrase: "a carbon tax / financial incentives", meaning: "Government tools to change behaviour.", academicUse: "Policy arguments.", weakAlternative: "the government gives money or takes money" },
      { phrase: "international cooperation", meaning: "Countries working together.", academicUse: "Arguing about global problems.", weakAlternative: "all countries together" },
      { phrase: "This creates pressure on... to...", meaning: "Links levels of responsibility.", academicUse: "Showing systemic connections.", weakAlternative: "And also this helps." },
    ],
    seminarPrompts: [
      "Is the 'levels of responsibility' structure useful for social topics like housing or health?",
      "Why might governments think short-term? How could that be changed?",
      "Is greenwashing always intentional? How could consumers detect it?",
    ],
    productionBrief: {
      task: "Build your environment and society bank across three levels (actions, limitation, example, collocations). Then answer: 'Who should be mainly responsible for reducing plastic waste?' in 60 seconds, using at least two levels and showing how they connect.",
      timeMinutes: 8,
      wordOrSpeakTarget: "Written bank + 60-second response",
      successCriteria: [
        "Bank covers three levels with all four elements.",
        "Response uses at least two levels.",
        "One explicit link between levels.",
        "At least three precise collocations used accurately.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second response (prompt: plastic waste responsibility)",
      text: "In my view, governments should take the main responsibility, although individuals have a role too. Individuals can make sustainable choices, like carrying reusable bottles, but these actions are small compared with the plastic used in packaging and industry. Governments, on the other hand, can introduce regulation, such as banning single-use plastics, which changes behaviour on a large scale. And importantly, regulation also creates pressure on businesses to redesign packaging, which they're unlikely to do voluntarily, especially if it raises costs. So individuals matter, but without government action, their efforts can only go so far.",
      annotations: [
        "'governments should take the main responsibility, although individuals have a role' gives a qualified position across levels.",
        "'make sustainable choices... but these actions are small' gives the individual level with its limitation.",
        "'introduce regulation, such as banning single-use plastics' gives the government level with an example.",
        "'regulation also creates pressure on businesses' explicitly links levels.",
        "'without government action, their efforts can only go so far' closes with a balanced conclusion.",
      ],
    },
    pitfalls: [
      "Using vague environmental language ('save the planet', 'help nature').",
      "Discussing only one level, which makes responses one-sided.",
      "Listing actions without examples or limitations.",
      "Forgetting to link levels, missing the most nuanced argument.",
    ],
    checks: [
      { question: "What structure did the group use for this bank?", answer: "Levels of responsibility: individuals, communities/businesses, governments." },
      { question: "What is greenwashing?", answer: "Claiming to be environmentally friendly without making real changes." },
      { question: "Give one limitation of government action from the dialogue.", answer: "Policies can be unpopular; governments think short-term; problems cross borders." },
      { question: "How did Thabo link the individual and business levels?", answer: "He argued individual choices create consumer pressure on businesses." },
      { question: "Upgrade: 'People should make less pollution.'", answer: "Example: Individuals should reduce their carbon footprint by making more sustainable choices." },
    ],
    studyMinutes: 25,
  },

  "Scoring rubrics: what raters punish": {
    lectureTitle: "Inside the Rubric: What Lowers Speaking Scores",
    learningOutcomes: [
      "Identify the most common features that lower speaking scores.",
      "Understand how raters judge delivery, language use, and topic development.",
      "Diagnose which penalties apply to your own responses.",
      "Prioritise fixes that remove the biggest penalties.",
    ],
    whyItMatters:
      "Students often focus on adding impressive features, but scores are frequently limited by a few avoidable problems. Knowing what raters penalise helps you remove the ceiling on your score.",
    preTask:
      "Think about your last timed speaking response. What do you think a rater would criticise first?",
    input: {
      kind: "lecture_transcript",
      title: "Lecture: common penalties in speaking assessment",
      text: `Lecturer: Most speaking tests, whatever their format, assess three broad areas. Delivery: how clear and fluent your speech is. Language use: the range and accuracy of your grammar and vocabulary. And topic development: how well you answer the question with relevant, organised ideas. Today I want to talk about what pulls scores down in each area, because these penalties often matter more than the features you add.

Let's start with topic development, because it's the one students underestimate. The biggest penalty here is not answering the question. If the prompt asks "Which do you prefer and why?" and you describe both options without choosing, that's a problem. Another serious penalty is a response that's too short. If you stop after twenty seconds of a forty-five-second task, raters can't give high scores, because there isn't enough evidence of your ability. And then there's what we call "memorised" or "off-topic" content: long, generic openings, or prepared passages that don't quite fit the prompt. Raters are trained to recognise these, and they often score them low.

Second, delivery. The main penalty is effort for the listener. Long pauses, especially in the middle of sentences, frequent restarts, and very fast or very slow speech all make the listener work harder. Mispronounced key words can also cause problems, particularly if they prevent understanding. Notice that having an accent is not itself a penalty. The question is whether the listener has to work to understand you.

Third, language use. Here, the penalties are about range and control. Using only very simple structures, like repeated "I think... because..." sentences, limits your score even if they're accurate. But so do frequent errors that obscure meaning. The key word is "obscure". An error in an article might not affect understanding; an error in tense or word order might. Raters care most about errors that make meaning unclear.

Let me give you a ranking, from what I've seen in practice. The most damaging problems tend to be: not answering the question, responses that are much too short, and speech that is very hard to understand. Then come limited range, frequent meaning-affecting errors, and long hesitations. Lower down are occasional grammar slips, a few fillers, and small pronunciation issues. Those matter, but they rarely cap your score on their own.

So what does this mean for your practice? First, always answer the question directly in your first sentence. Second, always fill most of the time. Third, make sure listeners can follow you easily. Fix those three before you worry about advanced vocabulary.

Here's an exercise. Take three of your old responses. For each one, go through this ranking, from most damaging to least, and tick any that apply. The first ticked item is your top priority.`,
    },
    genreMoves: [
      { move: "Frame the criteria", signal: "Delivery... Language use... And topic development...", purpose: "Introduces the three assessment areas." },
      { move: "Penalties: topic development", signal: "The biggest penalty here is not answering the question.", purpose: "Highlights the most underestimated area." },
      { move: "Penalties: delivery", signal: "The main penalty is effort for the listener.", purpose: "Clarifies accent vs intelligibility." },
      { move: "Penalties: language use", signal: "The key word is 'obscure'.", purpose: "Distinguishes serious from minor errors." },
      { move: "Ranking and action", signal: "Let me give you a ranking... So what does this mean for your practice?", purpose: "Prioritises fixes." },
    ],
    teach: [
      "Three assessment areas: delivery, language use, topic development.",
      "The most damaging penalties: not answering the question, very short responses, speech that is hard to understand.",
      "Accent is not penalised in itself; listener effort is.",
      "Errors that obscure meaning (tense, word order) matter more than minor slips (articles).",
      "Fix in order: answer directly, fill the time, ensure intelligibility; then improve range.",
    ],
    keyLanguage: [
      { phrase: "I'd choose X, mainly because...", meaning: "Direct answer to a preference prompt.", academicUse: "Avoiding the 'didn't answer' penalty.", weakAlternative: "Both have advantages and disadvantages..." },
      { phrase: "To give a specific example, ...", meaning: "Extends development with detail.", academicUse: "Avoiding short responses.", weakAlternative: "(stopping after the first reason)" },
      { phrase: "What this means in practice is...", meaning: "Develops an idea further.", academicUse: "Adding depth to fill time well.", weakAlternative: "Yes. That's it." },
      { phrase: "Not only..., but it also...", meaning: "Shows grammatical range.", academicUse: "Moving beyond 'I think... because'.", weakAlternative: "I think it's good because it's good and also..." },
      { phrase: "So overall, ...", meaning: "Signals a planned conclusion.", academicUse: "Showing organisation.", weakAlternative: "Umm... yeah... that's all." },
    ],
    seminarPrompts: [
      "Why might raters treat memorised content harshly even when it is accurate?",
      "Do you agree that accent should not be penalised? Are there any exceptions?",
      "Which penalty from the ranking is most relevant to your speaking?",
    ],
    productionBrief: {
      task: "Take three of your old speaking responses (or record three new 45-second responses). Audit each against the penalty ranking and identify the top penalty. Re-record one response, fixing that penalty, and explain the change in 30 seconds.",
      timeMinutes: 6,
      wordOrSpeakTarget: "3 audits + 45-second re-record + 30-second explanation",
      successCriteria: [
        "Each audit follows the ranking from most to least damaging.",
        "Top penalty correctly identified for each response.",
        "Re-recorded response removes the identified penalty.",
        "Explanation states the penalty, the fix, and why it matters.",
      ],
    },
    annotatedModel: {
      label: "Model 30-second penalty explanation",
      text: "In my original response, the biggest problem was that I didn't answer the question directly. The prompt asked which I preferred, but I spent twenty seconds describing both options. According to the ranking, that's one of the most damaging penalties. In my new version, I start with 'I'd choose living on campus, mainly because of the community,' so the rater knows my answer immediately. I also used the extra time to develop a specific example.",
      annotations: [
        "'the biggest problem was that I didn't answer the question directly' identifies the top penalty.",
        "'I spent twenty seconds describing both options' gives specific evidence.",
        "'According to the ranking, that's one of the most damaging' links to the lesson's priorities.",
        "'I start with I'd choose... mainly because' shows the concrete fix.",
        "'used the extra time to develop a specific example' explains a secondary benefit.",
      ],
    },
    pitfalls: [
      "Adding advanced vocabulary while still not answering the question.",
      "Stopping early because you think a short, accurate answer is safe.",
      "Worrying about accent instead of listener effort.",
      "Treating all grammar errors as equally serious.",
    ],
    checks: [
      { question: "What are the three broad areas most speaking rubrics assess?", answer: "Delivery, language use, topic development." },
      { question: "Name the three most damaging problems in the lecturer's ranking.", answer: "Not answering the question, much-too-short responses, speech that is very hard to understand." },
      { question: "Is having an accent penalised?", answer: "Not in itself; what matters is how much effort the listener needs to understand." },
      { question: "Which errors matter most in language use?", answer: "Errors that obscure meaning, such as tense or word order problems." },
      { question: "What three things should you fix before working on advanced vocabulary?", answer: "Answer directly, fill most of the time, and ensure intelligibility." },
    ],
    studyMinutes: 24,
  },

  "Weak-to-strong sample upgrades": {
    lectureTitle: "Upgrading a Response: From Weak to Strong in Four Passes",
    learningOutcomes: [
      "Diagnose a weak response against rubric criteria.",
      "Upgrade a response in four passes: answer, development, language, delivery.",
      "Compare versions to see the effect of each change.",
      "Apply the upgrade process to your own recordings.",
    ],
    whyItMatters:
      "Seeing a response improve step by step makes abstract rubric descriptors concrete. Once you know the passes, you can upgrade your own answers systematically rather than guessing what to change.",
    preTask:
      "Record a 45-second answer to: 'Should university students be required to do volunteer work?' Keep it for comparison.",
    input: {
      kind: "dialogue",
      title: "Workshop: upgrading a sample response",
      text: `Tutor: Here's a weak sample response to the prompt: "Should university students be required to do volunteer work?" I'll read it: "Umm, volunteer work, it's good and bad. Some people like it, some people don't like it. Volunteer is helping people. I think, umm, maybe yes. Because it's good for society. And students learn things. Yeah."
Student A (Rashid): That's... very short.
Tutor: About twenty seconds. Let's upgrade it in four passes. Pass one: answer the question. What's the problem?
Student B (Mia): It never really answers. "Maybe yes" comes in the middle.
Tutor: Right. Let's fix that first. Rashid, give a clear opening.
Student A (Rashid): "I believe universities should require a small amount of volunteer work, around twenty hours a year."
Tutor: Excellent. Clear and specific. Pass two: development. The reasons are "good for society" and "students learn things". Both are vague. Choose one and develop it.
Student B (Mia): "Students learn things." What things?
Student A (Rashid): Maybe: "The main reason is that volunteering builds skills that degrees often don't, like communicating with people from very different backgrounds."
Tutor: Good. Now add a specific example.
Student A (Rashid): "For instance, a friend of mine volunteered at a refugee centre, and she said it taught her more about patience and clear explanation than any presentation course."
Tutor: Very good. Pass three: language. Mia, what language upgrades could we make?
Student B (Mia): "It's good and bad" could be "it has clear benefits, but also some drawbacks". And instead of "good for society", maybe "it strengthens local communities".
Tutor: Exactly. And we could add a complex structure, like a concession. Rashid?
Student A (Rashid): "Although some students already have busy schedules, twenty hours a year is a manageable commitment."
Tutor: Perfect. Pass four: delivery. Read the full new version aloud, with no "umm", pausing at boundaries.
Student A (Rashid): "I believe universities should require a small amount of volunteer work, around twenty hours a year. The main reason is that volunteering builds skills that degrees often don't, like communicating with people from very different backgrounds. For instance, a friend of mine volunteered at a refugee centre, and she said it taught her more about patience and clear explanation than any presentation course. It also strengthens local communities, which benefit from the extra support. Although some students already have busy schedules, twenty hours a year is a manageable commitment. So, on balance, a small requirement would be worthwhile."
Tutor: How long was that?
Student B (Mia): About forty-two seconds.
Tutor: So it went from twenty seconds with no clear answer to forty-two seconds with a position, a developed reason, an example, a second point, a concession, and a close. Which pass made the biggest difference?
Student B (Mia): Pass one and two. The answer and the development.
Tutor: Usually, yes. Language and delivery polish it, but answer and development build it.`,
    },
    genreMoves: [
      { move: "Present weak sample", signal: "Here's a weak sample response...", purpose: "Provides material for diagnosis." },
      { move: "Pass 1: answer", signal: "Pass one: answer the question.", purpose: "Fixes the most damaging problem first." },
      { move: "Pass 2: development", signal: "Choose one and develop it. Now add a specific example.", purpose: "Builds depth." },
      { move: "Pass 3: language", signal: "What language upgrades could we make?", purpose: "Adds range and precision." },
      { move: "Pass 4: delivery and comparison", signal: "Read the full new version aloud... Which pass made the biggest difference?", purpose: "Polishes and reflects." },
    ],
    teach: [
      "Pass 1, answer: state a clear, specific position in the first sentence.",
      "Pass 2, development: choose the strongest reason, explain it, and add a specific example.",
      "Pass 3, language: replace vague words, add one concession or complex structure.",
      "Pass 4, delivery: remove fillers, pause at boundaries, finish with a clear close.",
      "Passes 1 and 2 usually produce the largest score gains; passes 3 and 4 polish.",
    ],
    keyLanguage: [
      { phrase: "I believe universities should require..., around...", meaning: "Specific position.", academicUse: "Pass 1 upgrade.", weakAlternative: "Maybe yes." },
      { phrase: "The main reason is that... builds skills that... often don't", meaning: "Developed reason.", academicUse: "Pass 2 upgrade.", weakAlternative: "Students learn things." },
      { phrase: "It has clear benefits, but also some drawbacks.", meaning: "Precise balanced evaluation.", academicUse: "Pass 3 upgrade.", weakAlternative: "It's good and bad." },
      { phrase: "Although some..., ... is a manageable commitment.", meaning: "Concession structure.", academicUse: "Showing grammatical range.", weakAlternative: "Some people are busy but okay." },
      { phrase: "So, on balance, ... would be worthwhile.", meaning: "Nuanced close.", academicUse: "Pass 4 ending.", weakAlternative: "Yeah." },
    ],
    seminarPrompts: [
      "Why fix the answer and development before language?",
      "Can a response be over-upgraded, sounding unnatural? How would you know?",
      "Which pass do you most need for your own speaking?",
    ],
    productionBrief: {
      task: "Take your pre-task recording. Upgrade it in four passes, writing brief notes after each. Record the final version and compare: length, clarity of position, development, and language. Explain the biggest change in 30 seconds.",
      timeMinutes: 8,
      wordOrSpeakTarget: "Original 45s + upgraded 45s + 30-second reflection",
      successCriteria: [
        "Upgraded version states a clear, specific position in sentence one.",
        "One reason fully developed with a specific example.",
        "At least two language upgrades including a concession.",
        "Final version 40-45 seconds with no filler-heavy sections.",
      ],
    },
    annotatedModel: {
      label: "Before-and-after comparison note",
      text: "Before: 'Umm, homework is important, maybe. Some students like it. Because practice.' (14 seconds) After: 'I'd argue that homework is valuable for older students, but should be limited for young children. The main reason is that independent practice consolidates what's taught in class; for example, I only mastered algebra by doing exercises at home. Although too much homework can cause stress, around an hour a night is reasonable for teenagers. So, on balance, the amount should depend on age.' (41 seconds)",
      annotations: [
        "Pass 1: 'I'd argue that homework is valuable for older students, but...' replaces 'maybe'.",
        "Pass 2: 'independent practice consolidates what's taught' develops the vague 'because practice'.",
        "Pass 2: 'I only mastered algebra by doing exercises at home' adds a specific example.",
        "Pass 3: 'Although too much homework can cause stress' adds a concession.",
        "Pass 4: 'So, on balance, the amount should depend on age' gives a clear close; length rises from 14 to 41 seconds.",
      ],
    },
    pitfalls: [
      "Starting with vocabulary upgrades while the answer is still unclear.",
      "Adding several undeveloped reasons instead of developing one.",
      "Making the response longer with repetition rather than development.",
      "Skipping the comparison, so you don't learn which pass helped most.",
    ],
    checks: [
      { question: "What are the four upgrade passes?", answer: "Answer, development, language, delivery." },
      { question: "What was wrong with the weak sample's position?", answer: "It never clearly answered; 'maybe yes' appeared in the middle." },
      { question: "How did Rashid develop 'students learn things'?", answer: "He specified communication skills with people from different backgrounds and gave a refugee centre example." },
      { question: "What concession did Rashid add?", answer: "'Although some students already have busy schedules, twenty hours a year is a manageable commitment.'" },
      { question: "Which passes usually make the biggest difference?", answer: "Passes 1 and 2: answer and development." },
    ],
    studyMinutes: 25,
  },

  "Full speaking mini-mock (multi-task)": {
    lectureTitle: "Mini-Mock Briefing: Four Speaking Tasks Back to Back",
    learningOutcomes: [
      "Complete four different speaking task types under timed conditions.",
      "Switch strategies quickly between task types.",
      "Manage energy and focus across a multi-task sequence.",
      "Self-assess performance across tasks using the course rubric.",
    ],
    whyItMatters:
      "Real tests combine different tasks with little time between them. Practising the whole sequence shows you where your performance drops and which strategies hold up under pressure.",
    preTask:
      "Write the key strategy for each task type from this course: opinion, image, read-then-speak, rebuttal.",
    input: {
      kind: "lecture_transcript",
      title: "Mock briefing: the four-task sequence",
      text: `Lecturer: Today is your mini-mock. You'll complete four speaking tasks in a row, with timing similar to a real test. Let me walk you through the sequence, and remind you of the strategy for each.

Task one: an independent opinion task. Fifteen seconds to prepare, forty-five seconds to speak. Remember the upgraded frame: a precise or qualified position in your first sentence, one main reason with a mechanism and a specific example, a brief second point or contrast, and a crisp close. Specific personal details are your best defence against sounding memorised.

Task two: speak about an image. You'll have twenty seconds to prepare and sixty seconds to speak. Use the three layers: overview, systematic detail with spatial language, and inference with hedging, especially "judging by". If you have time left, connect to a wider idea.

Task three: read, then speak. You'll read a short text for thirty seconds. Then the text disappears, and you'll have sixty seconds to summarise it and give your opinion. Paraphrase with the three tools: structure, word form, synonyms. Keep technical terms. And give a qualified opinion with a reason.

Task four: a timed rebuttal. You'll hear a thirty-second argument, recorded by me. You'll have fifteen seconds to prepare and forty-five seconds to respond. Use signpost, counter, evidence, impact, and choose your counter type deliberately: deny, minimise, outweigh, or turn.

Between tasks, you'll have about ten seconds. That's the hardest part for many people: switching modes. A useful technique is a mental reset. Take one breath, and say the name of the next strategy to yourself: "Three layers," "Paraphrase," "Signpost-counter." It sounds simple, but it helps.

Energy also matters. Many students do well on task one and then fade. If you notice your voice getting quieter or your pace slowing in task three or four, that's a stamina issue, and it's useful information. We'll build stamina later in the course.

After the mock, you'll listen to all four recordings and score each one using the rubric: delivery, language use, and topic development, each out of five. Then you'll look for patterns. Is one task type consistently weaker? Is one criterion consistently lower? That's where your revision should focus.

A few practical things. Use headphones. Have paper and a pen for notes. Don't pause the recording between tasks, because in a real test you can't. And if something goes wrong in one task, forget it and move on. Each task is scored separately, so a weak task one doesn't ruin task two unless you let it.

Questions? Yes?

Student A (Fatima): If we finish a task early, should we just wait in silence?

Lecturer: If you've finished your close, yes. A few seconds of silence is fine. Don't add filler just to reach the time. But aim to use at least eighty percent of the time, because short responses are one of the most damaging penalties.

Okay. Headphones on. Task one begins in thirty seconds.`,
    },
    genreMoves: [
      { move: "Overview of sequence", signal: "You'll complete four speaking tasks in a row...", purpose: "Sets expectations." },
      { move: "Strategy recall per task", signal: "Task one... Task two... Task three... Task four...", purpose: "Reactivates each strategy." },
      { move: "Switching technique", signal: "A useful technique is a mental reset.", purpose: "Manages transitions between tasks." },
      { move: "Self-assessment plan", signal: "After the mock, you'll listen to all four recordings...", purpose: "Turns the mock into diagnostic data." },
      { move: "Practical rules and Q&A", signal: "A few practical things... Questions?", purpose: "Prevents avoidable problems." },
    ],
    teach: [
      "Task 1 (opinion, 15s/45s): qualified position, one developed reason with mechanism and example, brief second point, close.",
      "Task 2 (image, 20s/60s): overview, systematic detail, inference with 'judging by', wider connection.",
      "Task 3 (read-then-speak, 30s/60s): paraphrase with three tools, keep technical terms, qualified opinion.",
      "Task 4 (rebuttal, 15s/45s): signpost, counter, evidence, impact; choose a counter type.",
      "Between tasks: one breath and a strategy cue word. Aim to use at least 80% of each speaking time.",
    ],
    keyLanguage: [
      { phrase: "For most..., I'd choose..., although...", meaning: "Task 1 opening.", academicUse: "Qualified opinion.", weakAlternative: "This is an interesting question." },
      { phrase: "Judging by..., it's probably...", meaning: "Task 2 inference.", academicUse: "Hedged speculation from evidence.", weakAlternative: "Maybe, I don't know." },
      { phrase: "The text explains that... Opponents point out that...", meaning: "Task 3 paraphrased reporting.", academicUse: "Summarising without copying.", weakAlternative: "(reading phrases from memory)" },
      { phrase: "The speaker argued that... Even if that's true, ...", meaning: "Task 4 signpost and outweigh.", academicUse: "Timed rebuttal.", weakAlternative: "I disagree with the speaker." },
      { phrase: "So, on balance, ...", meaning: "Universal close.", academicUse: "Ending any task cleanly.", weakAlternative: "That's all." },
    ],
    seminarPrompts: [
      "Which task type do you expect to be weakest? Why?",
      "How does switching between tasks affect performance? Have you noticed this before?",
      "What patterns would tell you that stamina, not skill, is the problem?",
    ],
    productionBrief: {
      task: "Complete the four-task mini-mock without pausing: (1) opinion 15s/45s, (2) image 20s/60s, (3) read-then-speak 30s/60s, (4) rebuttal 15s/45s. Then score each recording for delivery, language use, and topic development (1-5) and give a 60-second spoken pattern analysis.",
      timeMinutes: 15,
      wordOrSpeakTarget: "4 timed tasks (3.5 minutes of speaking) + 60-second analysis",
      successCriteria: [
        "Each task uses its named strategy.",
        "At least 80% of speaking time used in every task.",
        "All 12 scores (4 tasks x 3 criteria) recorded with evidence.",
        "Pattern analysis identifies the weakest task and weakest criterion.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second pattern analysis",
      text: "Looking across the four tasks, my topic development was consistent, around four in every task. My weakest task was clearly the read-then-speak: I scored two for language use, because I copied three phrases from the text. My delivery also dropped in task four; my pace slowed, and I had three long pauses, which suggests a stamina issue rather than a rebuttal problem, since my rebuttal structure was complete. So my priorities are paraphrase practice with looking away from the text, and building stamina by doing two mocks a week.",
      annotations: [
        "'my topic development was consistent, around four' identifies a strength across tasks.",
        "'My weakest task was clearly the read-then-speak... copied three phrases' names the weakest task with evidence.",
        "'My delivery also dropped in task four' notes a criterion pattern over time.",
        "'which suggests a stamina issue rather than a rebuttal problem' distinguishes cause carefully.",
        "'paraphrase practice... two mocks a week' sets two specific priorities.",
      ],
    },
    pitfalls: [
      "Using the same strategy for every task type.",
      "Letting a weak first task affect the rest.",
      "Pausing the recording between tasks, which removes the switching challenge.",
      "Scoring without evidence or skipping the pattern analysis.",
    ],
    checks: [
      { question: "What are the preparation and speaking times for task two?", answer: "20 seconds preparation, 60 seconds speaking." },
      { question: "What is the 'mental reset' technique?", answer: "One breath and saying the next strategy's cue word to yourself." },
      { question: "What are the four rebuttal moves for task four?", answer: "Signpost, counter, evidence, impact." },
      { question: "What should you do if you finish early?", answer: "Wait briefly in silence after a complete close, but aim to use at least 80% of the time." },
      { question: "What sign suggests a stamina problem?", answer: "Delivery (volume, pace, pauses) getting worse in later tasks even when structure stays complete." },
    ],
    studyMinutes: 26,
  },
};
