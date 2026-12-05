import type { SpeakingPackDraft } from "../speaking-packs";

export const ENG403_PACKS: Record<string, SpeakingPackDraft> = {
  "Claim, warrant, evidence in speech": {
    lectureTitle: "Building Arguments Aloud: Claim, Evidence, Warrant, Qualifier",
    learningOutcomes: [
      "Deliver arguments with explicit claim, evidence, warrant, and qualifier.",
      "Choose evidence types suited to spoken debate.",
      "Anticipate the strongest objection within your own argument.",
      "Signal argument structure clearly for listeners and judges.",
    ],
    whyItMatters:
      "At C1, debate judges and seminar tutors expect arguments that can survive scrutiny. Making the warrant and qualifier explicit in speech shows you know exactly how strong your claim is and why.",
    preTask:
      "Write one claim you believe about education policy. Next to it, write the evidence you would use and the reason the evidence proves the claim.",
    input: {
      kind: "lecture_transcript",
      title: "Debate workshop: an argument with all its parts",
      text: `Lecturer: In the earlier course, you learned claim, evidence, and warrant. At this level, I want to add two more parts that make arguments much harder to knock down: the qualifier and the anticipated rebuttal. Let me model a full argument on the motion "Schools should provide free lunches to all students", and then we'll break it down.

Here's the argument as I'd deliver it in a debate:

"Our first argument is that universal free school meals improve learning. Let me explain how.

When meals are free for everyone, not just for low-income families, more children eat a proper lunch. That's because the stigma disappears: no one knows who is paying and who isn't. Evaluations of universal meal programmes in several countries have generally found higher take-up and, in some cases, small improvements in attainment, particularly for disadvantaged students.

Why does this matter? Because children can't concentrate when they're hungry. Attention and memory are directly affected by nutrition, so a policy that gets more children fed during the school day is, in effect, a policy that improves learning conditions.

Now, we're not claiming that free meals alone will transform results. The effects in the research are modest. But modest gains across an entire school population add up, and they're concentrated among the students who need them most.

Our opponents may say that universal meals waste money on families who can afford lunch. But targeted programmes have a known problem: many eligible families don't apply, often because of stigma or paperwork. So universality isn't waste; it's the most reliable way to reach the children who most need the help."

Let's map that. The claim: universal free meals improve learning. The evidence: evaluations showing higher take-up and some attainment gains. The warrant: hungry children can't concentrate, so feeding them improves learning conditions. The qualifier: "we're not claiming free meals alone will transform results; the effects are modest." And the anticipated rebuttal: "Our opponents may say it wastes money", followed by a response.

Notice the qualifier. Some students worry it makes them sound weak. It does the opposite. When you state the limits of your claim yourself, your opponent can't attack you for overclaiming. You've taken that ground first.

Also notice the signposting: "Our first argument is", "Let me explain how", "Why does this matter?", "Now, we're not claiming", "Our opponents may say". In writing, paragraphs do that work. In speech, these phrases are the paragraphs.

And look at the evidence language: "have generally found", "in some cases", "small improvements". That's honest hedging. In a debate, overstating evidence is risky, because a well-prepared opponent will challenge it.

Your task now: build one argument with all five parts, and deliver it in under ninety seconds.`,
    },
    genreMoves: [
      { move: "Claim", signal: "Our first argument is that...", purpose: "States the point to be proved." },
      { move: "Evidence", signal: "Evaluations... have generally found...", purpose: "Supports the claim with hedged data." },
      { move: "Warrant", signal: "Why does this matter? Because...", purpose: "Explains why the evidence supports the claim." },
      { move: "Qualifier", signal: "Now, we're not claiming that...", purpose: "Sets honest limits on the claim." },
      { move: "Anticipated rebuttal", signal: "Our opponents may say... But...", purpose: "Pre-empts the strongest objection." },
    ],
    teach: [
      "A complete spoken argument has five parts: claim, evidence, warrant, qualifier, anticipated rebuttal.",
      "The warrant answers 'Why does this matter?' and links evidence to claim through a mechanism.",
      "Qualifiers ('we're not claiming that...') protect you from overclaiming attacks and build credibility.",
      "Pre-empt the strongest objection yourself, then answer it within the same argument.",
      "Signposting phrases act as spoken paragraphs; use one for each part.",
    ],
    keyLanguage: [
      { phrase: "Our first argument is that...", meaning: "Introduces a claim in debate.", academicUse: "Opening a structured argument.", weakAlternative: "I think free meals are good." },
      { phrase: "Let me explain how.", meaning: "Transitions to mechanism and evidence.", academicUse: "Signalling development.", weakAlternative: "Because, umm..." },
      { phrase: "Why does this matter? Because...", meaning: "Introduces the warrant.", academicUse: "Connecting evidence to claim.", weakAlternative: "So it proves it." },
      { phrase: "Now, we're not claiming that...", meaning: "Qualifier.", academicUse: "Setting the limits of a claim.", weakAlternative: "(no limits stated)" },
      { phrase: "Our opponents may say... But...", meaning: "Anticipated rebuttal.", academicUse: "Pre-empting objections.", weakAlternative: "Some people disagree, but they're wrong." },
    ],
    seminarPrompts: [
      "Does a qualifier weaken or strengthen an argument in a debate? When could it backfire?",
      "Which part of the free-meals argument would you attack if you were the opposition?",
      "How is a spoken argument different in structure from a written paragraph?",
    ],
    productionBrief: {
      task: "Build one argument on 'Universities should not charge tuition fees' (either side). Deliver it in 75-90 seconds with all five parts: claim, evidence, warrant, qualifier, anticipated rebuttal. Use a signpost for each part.",
      timeMinutes: 3,
      wordOrSpeakTarget: "75-90 seconds (about 170-210 words)",
      successCriteria: [
        "All five parts present and signposted.",
        "Evidence is hedged appropriately.",
        "Warrant explains a mechanism, not just repetition of the claim.",
        "Anticipated rebuttal is the strongest likely objection and is answered.",
      ],
    },
    annotatedModel: {
      label: "Model 75-second argument (opposition to free tuition)",
      text: "Our first argument is that free tuition mainly benefits students who would have gone to university anyway. Let me explain how. In several countries with free tuition, the gap in participation between richer and poorer students has remained wide. Why does this matter? Because the main barriers for poorer students are often living costs and school attainment, not fees. So money spent on free tuition is money not spent on those barriers. Now, we're not claiming that fees have no effect. But our opponents may say free tuition sends a powerful signal. We'd answer that targeted grants send a stronger one to the students who need it.",
      annotations: [
        "'Our first argument is that...' states the claim.",
        "'the gap in participation... has remained wide' gives evidence without overstatement.",
        "'Why does this matter? Because the main barriers... are often living costs' is the warrant with a mechanism.",
        "'we're not claiming that fees have no effect' qualifies the claim.",
        "'our opponents may say... We'd answer that...' anticipates and answers the strongest objection.",
      ],
    },
    pitfalls: [
      "Stating evidence and assuming the warrant is obvious.",
      "Overclaiming ('this will completely solve...').",
      "Anticipating a weak objection instead of the strongest one.",
      "Running parts together without signposts, so the structure is lost.",
    ],
    checks: [
      { question: "What are the five parts of a complete spoken argument?", answer: "Claim, evidence, warrant, qualifier, anticipated rebuttal." },
      { question: "What is the warrant in the free-meals argument?", answer: "Hungry children can't concentrate, so feeding them improves learning conditions." },
      { question: "Why does the qualifier strengthen the argument?", answer: "It prevents the opponent from attacking the speaker for overclaiming." },
      { question: "What objection did the lecturer anticipate?", answer: "That universal meals waste money on families who can afford lunch." },
      { question: "How did the lecturer answer that objection?", answer: "Targeted programmes miss many eligible families because of stigma and paperwork, so universality is the most reliable way to reach those in need." },
    ],
    studyMinutes: 25,
  },

  "Spotting weak arguments live": {
    lectureTitle: "Live Critique: Spotting and Naming Weak Reasoning",
    learningOutcomes: [
      "Recognise five common reasoning flaws in spoken arguments.",
      "Name a flaw politely and precisely in discussion.",
      "Distinguish a flawed argument from a false conclusion.",
      "Respond to flawed reasoning without personal attack.",
    ],
    whyItMatters:
      "Weak arguments often sound convincing when spoken quickly. Being able to identify the flaw in real time, and explain it clearly, is one of the most valued critical speaking skills in seminars and debates.",
    preTask:
      "Think of an argument you've heard that 'sounded right' but felt wrong. What was the problem?",
    input: {
      kind: "dialogue",
      title: "Seminar: evaluating arguments about remote learning",
      text: `Tutor: I'm going to read out some arguments people have made about remote learning. Your job is to spot what's weak about the reasoning, not whether you agree with the conclusion. First one: "My brother studied online and failed two modules, so online learning doesn't work."
Student A (Elina): That's one example. You can't conclude something about everyone from one person.
Tutor: Exactly. That's a hasty generalisation: a big conclusion from very limited evidence. How would you say that in a seminar without sounding rude?
Student A (Elina): Maybe: "That's a really difficult experience, but I'm not sure one case tells us much about online learning in general. Is there wider data?"
Tutor: Excellent. You acknowledged the person and named the problem. Next: "Either we go fully online, or we keep everything exactly as it is."
Student B (Kareem): That ignores options in between, like blended learning.
Tutor: Right. A false dilemma, presenting only two options when there are more. Your phrasing?
Student B (Kareem): "I think there might be more than two options here. What about a blended model?"
Tutor: Good. Third: "If we allow one online module, soon every module will be online, and then universities will close their campuses."
Student C (Tae-yang): That's a big jump. One module doesn't necessarily lead to closing campuses.
Tutor: That's a slippery slope: claiming one step will inevitably lead to an extreme outcome without showing why each step follows. How would you challenge it?
Student C (Tae-yang): "What's the evidence that one step would lead to the next? Each of those decisions would be made separately."
Tutor: Perfect. Fourth: "Most students in our survey said they preferred in-person lectures, so in-person lectures must be more effective."
Student D (Rosa): Preferring something isn't the same as it being more effective. People might prefer what's familiar.
Tutor: Yes. That's confusing popularity with effectiveness. And the last one: "Since universities introduced online learning, student mental health has got worse. So online learning is damaging mental health."
Student A (Elina): That's correlation and causation. Lots of things changed at the same time, like the pandemic itself.
Tutor: Exactly. Now, here's an important point. A flawed argument doesn't mean the conclusion is false. Online learning might affect mental health. We just can't conclude that from this reasoning. So when you challenge a flaw, focus on the reasoning: "That might be true, but this evidence doesn't show it."
Student B (Kareem): So we're attacking the logic, not the idea.
Tutor: Exactly. And never the person. Notice none of you said "That's a stupid argument". You said "I'm not sure that follows" or "What's the evidence?". That keeps the seminar productive.
Student D (Rosa): Should we use the technical names, like "false dilemma", in a seminar?
Tutor: You can, but explain them. "That sounds like a false dilemma, because there are other options." The name alone can sound like you're scoring points.`,
    },
    genreMoves: [
      { move: "Identify hasty generalisation", signal: "You can't conclude something about everyone from one person.", purpose: "Challenges limited evidence." },
      { move: "Identify false dilemma", signal: "That ignores options in between...", purpose: "Opens up alternatives." },
      { move: "Identify slippery slope", signal: "What's the evidence that one step would lead to the next?", purpose: "Questions inevitable chains." },
      { move: "Distinguish flaw from conclusion", signal: "A flawed argument doesn't mean the conclusion is false.", purpose: "Keeps critique precise." },
      { move: "Name flaws diplomatically", signal: "That sounds like a false dilemma, because...", purpose: "Critiques without point-scoring." },
    ],
    teach: [
      "Hasty generalisation: a broad conclusion from very limited cases.",
      "False dilemma: presenting only two options when more exist.",
      "Slippery slope: claiming one step will inevitably lead to an extreme outcome.",
      "Popularity ≠ effectiveness: confusing what people prefer with what works.",
      "Correlation ≠ causation: assuming that because two things happen together, one caused the other. Challenge the reasoning, not the conclusion or the person.",
    ],
    keyLanguage: [
      { phrase: "I'm not sure one case tells us much about...", meaning: "Challenges hasty generalisation.", academicUse: "Questioning anecdotal evidence.", weakAlternative: "That's just one person, it's nothing." },
      { phrase: "There might be more than two options here.", meaning: "Challenges a false dilemma.", academicUse: "Opening alternatives.", weakAlternative: "That's wrong, there are more." },
      { phrase: "What's the evidence that one step would lead to the next?", meaning: "Challenges a slippery slope.", academicUse: "Testing causal chains.", weakAlternative: "That's crazy." },
      { phrase: "That might be true, but this evidence doesn't show it.", meaning: "Separates conclusion from reasoning.", academicUse: "Precise critique.", weakAlternative: "You're wrong." },
      { phrase: "Could something else explain that?", meaning: "Challenges correlation-causation.", academicUse: "Suggesting confounding factors.", weakAlternative: "No, it's not because of that." },
    ],
    seminarPrompts: [
      "Which reasoning flaw do you hear most often in public debate?",
      "Can an anecdote ever be good evidence? When?",
      "Why might naming a fallacy without explanation sound like point-scoring?",
    ],
    productionBrief: {
      task: "Your partner reads five short arguments (one of each flaw type, in random order). For each, respond in 20-30 seconds: acknowledge, name or describe the flaw, explain why it's weak, and suggest what evidence would be needed.",
      timeMinutes: 4,
      wordOrSpeakTarget: "5 x 20-30 second responses",
      successCriteria: [
        "Flaw correctly identified in at least four of five arguments.",
        "Each response focuses on reasoning, not the person.",
        "At least two responses separate the conclusion from the flawed reasoning.",
        "Each response suggests what better evidence would look like.",
      ],
    },
    annotatedModel: {
      label: "Model response to a correlation-causation argument",
      text: "That's an interesting pattern, and it might point to something real. But I'm not sure it shows that phone use causes lower grades. Could something else explain it? For example, students who are struggling or stressed might use their phones more to escape, so the low grades could be causing the phone use, not the other way round. To show causation, we'd need something like a study where one group reduced phone use and the other didn't.",
      annotations: [
        "'That's an interesting pattern, and it might point to something real' acknowledges without accepting.",
        "'But I'm not sure it shows that... causes' targets the reasoning.",
        "'Could something else explain it?' introduces an alternative explanation.",
        "'the low grades could be causing the phone use' suggests reverse causation.",
        "'we'd need something like a study where...' describes better evidence.",
      ],
    },
    pitfalls: [
      "Attacking the speaker instead of the reasoning.",
      "Assuming a flawed argument means the conclusion is false.",
      "Using fallacy names without explanation.",
      "Spotting flaws in opponents' arguments but not your own.",
    ],
    checks: [
      { question: "What is a hasty generalisation?", answer: "Drawing a broad conclusion from very limited evidence, such as one case." },
      { question: "Which flaw is 'Either we go fully online or keep everything the same'?", answer: "False dilemma." },
      { question: "Why doesn't a survey of preferences prove effectiveness?", answer: "Preferring something is not the same as it working better; people may prefer what's familiar." },
      { question: "What is the problem with linking online learning to worse mental health in the example?", answer: "It confuses correlation with causation; other factors, like the pandemic, changed at the same time." },
      { question: "Does a flawed argument mean its conclusion is false?", answer: "No; it means the reasoning doesn't support the conclusion." },
    ],
    studyMinutes: 25,
  },

  "Concession without collapse": {
    lectureTitle: "Conceding Strategically: Giving Ground Without Losing the Argument",
    learningOutcomes: [
      "Concede a valid point while maintaining your overall position.",
      "Use concession frames that limit the scope of what you concede.",
      "Recover from a strong opponent point under pressure.",
      "Distinguish strategic concession from genuine change of position.",
    ],
    whyItMatters:
      "Refusing to concede anything makes you sound unreasonable; conceding too much makes your position collapse. Skilled speakers concede precisely, then explain why their overall argument still stands.",
    preTask:
      "Think of a time someone made a good point against your view. Did you defend, concede, or change your mind?",
    input: {
      kind: "dialogue",
      title: "Debate practice: banning private cars from city centres",
      text: `Tutor: Let's practise concession. The motion is "City centres should ban private cars." Amir is proposing. Sienna, you're opposing. Sienna, make your strongest point.
Student B (Sienna): The strongest problem with a ban is that it hurts people who genuinely depend on cars: disabled people, carers, and shift workers who finish when public transport isn't running. For them, a ban isn't an inconvenience. It's exclusion.
Tutor: That's a strong point. Amir, respond. First, I want you to try it badly. Don't concede anything.
Student A (Amir): That's not a real problem. People can just use buses.
Tutor: How did that sound?
Student B (Sienna): Dismissive. And wrong, actually, for people with mobility issues.
Tutor: Right. Now try conceding everything.
Student A (Amir): Yes, you're right. That's true. A ban would exclude people. I suppose it's not a good idea.
Tutor: And now your position has collapsed. Okay, now do it properly. Concede what's true, limit it, and explain why your argument still stands.
Student A (Amir): Sienna's right that some people genuinely depend on cars, and any policy that ignores them would be unfair. I accept that completely. But that's an argument for exemptions, not against the ban itself. Most successful car-free zones include permits for disabled drivers, carers, and essential workers. So the concern is real, but it's a design issue we can solve, and it doesn't outweigh the health and safety benefits for everyone else.
Tutor: Excellent. Let's break it down. What did Amir concede?
Student C (Jonas): That some people depend on cars, and that ignoring them would be unfair.
Tutor: And what didn't he concede?
Student C (Jonas): That the ban itself is wrong. He said it's an argument for exemptions.
Tutor: Exactly. He limited the scope. Sienna, how do you respond?
Student B (Sienna): Okay, I accept that exemptions could help. But exemptions can be complicated to apply for, and people fall through the gaps. So even with exemptions, some vulnerable people would lose out.
Student A (Amir): That's a fair concern, and it's true that no permit system is perfect. Even so, the current situation also excludes people: children who can't walk safely to school, people with asthma breathing polluted air. So the question isn't whether anyone is affected, but whether the ban, with well-designed exemptions, leaves more people better off. And the evidence from existing car-free zones suggests it does.
Tutor: Notice the frames Amir used: "I accept that... But that's an argument for... not...", "That's a fair concern... Even so...", "The question isn't whether... but whether...". Each one concedes something specific, then reframes.
Student B (Sienna): It's harder to attack because he already agreed with part of what I said.
Tutor: Exactly. Strategic concession takes away your opponent's easiest ground.`,
    },
    genreMoves: [
      { move: "Non-concession (to avoid)", signal: "That's not a real problem.", purpose: "Shows how refusal sounds dismissive." },
      { move: "Total concession (to avoid)", signal: "Yes, you're right... I suppose it's not a good idea.", purpose: "Shows position collapse." },
      { move: "Concede precisely", signal: "I accept that completely. But that's an argument for exemptions, not against the ban itself.", purpose: "Accepts a specific point while limiting its scope." },
      { move: "Concede and outweigh", signal: "That's a fair concern... Even so, the current situation also excludes people.", purpose: "Accepts the cost and compares it." },
      { move: "Reframe the question", signal: "The question isn't whether..., but whether...", purpose: "Shifts the debate to favourable ground." },
    ],
    teach: [
      "Avoid both extremes: refusing all concessions sounds unreasonable; conceding everything collapses your position.",
      "Concede precisely: name exactly what is true ('some people genuinely depend on cars').",
      "Limit the scope: 'That's an argument for X, not against Y.'",
      "Outweigh after conceding: 'Even so, ... matters more because...'.",
      "Reframe: 'The question isn't whether..., but whether...' moves the debate to a comparative test.",
    ],
    keyLanguage: [
      { phrase: "I accept that... But that's an argument for..., not against...", meaning: "Concedes and redirects scope.", academicUse: "Defending a policy against valid concerns.", weakAlternative: "Yes, you're right, my idea is bad." },
      { phrase: "That's a fair concern. Even so, ...", meaning: "Concedes then outweighs.", academicUse: "Comparative rebuttal.", weakAlternative: "That doesn't matter." },
      { phrase: "Granted, ... However, this doesn't change the fact that...", meaning: "Formal concession with holding.", academicUse: "Maintaining a position.", weakAlternative: "Okay but no." },
      { phrase: "The question isn't whether..., but whether...", meaning: "Reframes the debate.", academicUse: "Shifting to comparative ground.", weakAlternative: "You're asking the wrong thing." },
      { phrase: "It's true that no... is perfect.", meaning: "Concedes imperfection.", academicUse: "Handling 'it won't work perfectly' objections.", weakAlternative: "It will work perfectly." },
    ],
    seminarPrompts: [
      "When should strategic concession become a genuine change of mind?",
      "Can concession be used manipulatively? How?",
      "Which concession frame would be most useful in your own seminars?",
    ],
    productionBrief: {
      task: "Your partner raises the strongest objection to your position on 'Universities should replace exams with coursework.' Respond in 45-60 seconds: concede precisely, limit the scope, outweigh or reframe, and restate your position. Then your partner responds, and you concede and hold a second time.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2 x 45-60 second responses",
      successCriteria: [
        "Each response explicitly concedes something specific.",
        "Scope is limited using 'argument for X, not against Y' or similar.",
        "At least one reframe ('The question isn't whether...').",
        "Overall position is clearly maintained at the end of each turn.",
      ],
    },
    annotatedModel: {
      label: "Model concession-and-hold turn",
      text: "Granted, coursework is easier to plagiarise than a supervised exam, and with AI tools, that risk has grown. I accept that completely. But that's an argument for better-designed coursework, not for keeping exams. Tasks that include personal reflection, local data, or a short oral defence are much harder to outsource. So the question isn't whether coursework can be abused, but whether it can be designed to measure real understanding better than a two-hour exam. And I believe it can.",
      annotations: [
        "'Granted, coursework is easier to plagiarise' concedes a specific, valid point.",
        "'I accept that completely' signals genuine acknowledgement.",
        "'that's an argument for better-designed coursework, not for keeping exams' limits the scope.",
        "'personal reflection, local data, or a short oral defence' offers concrete solutions.",
        "'the question isn't whether..., but whether...' reframes; 'And I believe it can' restates the position.",
      ],
    },
    pitfalls: [
      "Conceding vaguely ('you have a point') without specifying what.",
      "Conceding so much that your position no longer follows.",
      "Saying 'I accept that' and then contradicting it.",
      "Never conceding, even obviously valid points.",
    ],
    checks: [
      { question: "What are the two extremes to avoid?", answer: "Refusing to concede anything, and conceding everything so the position collapses." },
      { question: "What did Amir concede in his strong response?", answer: "That some people genuinely depend on cars and ignoring them would be unfair." },
      { question: "How did Amir limit the scope of his concession?", answer: "He said it was an argument for exemptions, not against the ban itself." },
      { question: "What reframe did Amir use?", answer: "'The question isn't whether anyone is affected, but whether the ban... leaves more people better off.'" },
      { question: "Why is strategic concession effective?", answer: "It removes the opponent's easiest ground and makes your position harder to attack." },
    ],
    studyMinutes: 25,
  },

  "Structured disagreement phrases": {
    lectureTitle: "Disagreeing Precisely: Facts, Interpretation, Values, Priorities",
    learningOutcomes: [
      "Identify the level at which you disagree: fact, interpretation, value, or priority.",
      "Use phrases matched to each level of disagreement.",
      "Move disagreements to more productive levels.",
      "Maintain a constructive tone in sustained disagreement.",
    ],
    whyItMatters:
      "Many arguments go in circles because people disagree at different levels without realising it. One person argues about facts while the other argues about values. Naming the level makes disagreement faster, clearer, and more respectful.",
    preTask:
      "Think of a recent disagreement. Was it about what is true, what it means, what matters, or what matters most?",
    input: {
      kind: "lecture_transcript",
      title: "Lecture: four levels of disagreement",
      text: `Lecturer: Have you ever been in an argument where both people seemed to be talking past each other? Often, that's because they're disagreeing at different levels. Today I want to give you a four-level map, and phrases for each level.

Level one: facts. You disagree about what is true. "Unemployment rose last year." "No, it fell." Factual disagreements can, in principle, be settled with evidence. The best phrases here are about checking: "I'm not sure that's accurate. My understanding is that..." or "Do we have a source for that?" Keep it calm. Often, one side has simply seen different data.

Level two: interpretation. You agree on the facts, but disagree about what they mean. "Unemployment fell, so the policy worked." "Unemployment fell, but that's because more people left the workforce, not because they found jobs." Here, the phrases are about alternative explanations: "I'd read that differently..." or "Another way to interpret that is...". Interpretation disagreements are where most academic debate happens.

Level three: values. You agree on the facts and maybe even the interpretation, but you disagree about what's right or important. "Higher taxes on wealth would reduce inequality." "Yes, but I think people have a right to keep what they earn." That's a values disagreement: equality versus individual freedom. Evidence won't settle it. The phrases here are about acknowledging different principles: "I think we're starting from different values here. For me, the priority is..." Naming the values openly is far more productive than pretending it's a factual dispute.

Level four: priorities. You share the same values, but rank them differently, or you disagree about trade-offs. "Both safety and freedom matter, but in this case I'd put safety first." Phrases: "We both care about X and Y. Where we differ is how much weight to give each." This level is often where compromise is possible, because both sides share the underlying concerns.

Why does this map help? Because once you identify the level, you can choose the right response. If it's a factual disagreement, find evidence. If it's interpretation, compare explanations. If it's values, acknowledge the difference and argue for your principle. If it's priorities, look for a balance.

It also helps you move disagreements forward. A useful move is to name the level explicitly: "I think we actually agree on the facts. Our disagreement is about interpretation." That instantly reduces tension, because it shows you understand the other person.

A practical tip: when a discussion gets heated, it's often because a values disagreement is being argued as if it were a factual one. Each side throws more statistics, but nothing changes. Naming the values level can break that loop.

Let's practise. I'll read some disagreements, and you'll identify the level and respond with a matching phrase.`,
    },
    genreMoves: [
      { move: "Hook through experience", signal: "Have you ever been in an argument where both people seemed to be talking past each other?", purpose: "Connects to a common frustration." },
      { move: "Level 1-2: facts and interpretation", signal: "You disagree about what is true... what they mean.", purpose: "Distinguishes evidence from explanation." },
      { move: "Level 3-4: values and priorities", signal: "disagree about what's right... rank them differently", purpose: "Distinguishes principle from trade-off." },
      { move: "Explain the benefit", signal: "Why does this map help?", purpose: "Shows how to choose a response." },
      { move: "Name the level", signal: "I think we actually agree on the facts. Our disagreement is about interpretation.", purpose: "Reduces tension and moves forward." },
    ],
    teach: [
      "Level 1, facts: what is true. Respond by checking sources and evidence.",
      "Level 2, interpretation: what the facts mean. Respond with alternative explanations.",
      "Level 3, values: what is right or important. Respond by naming the different principles.",
      "Level 4, priorities: how to weigh shared values. Respond by discussing trade-offs and balance.",
      "Naming the level ('Our disagreement is really about...') reduces tension and focuses the discussion.",
    ],
    keyLanguage: [
      { phrase: "I'm not sure that's accurate. My understanding is that...", meaning: "Level 1: factual disagreement.", academicUse: "Checking claims.", weakAlternative: "That's a lie." },
      { phrase: "I'd read that differently. Another explanation is...", meaning: "Level 2: interpretive disagreement.", academicUse: "Offering alternative explanations.", weakAlternative: "No, it means something else." },
      { phrase: "I think we're starting from different values here.", meaning: "Level 3: values disagreement.", academicUse: "Naming principles openly.", weakAlternative: "You just don't care about people." },
      { phrase: "We both care about X and Y. Where we differ is how much weight to give each.", meaning: "Level 4: priorities disagreement.", academicUse: "Finding common ground.", weakAlternative: "My thing is more important." },
      { phrase: "I think we actually agree on the facts. Our disagreement is about...", meaning: "Names the level.", academicUse: "De-escalating and focusing debate.", weakAlternative: "We're going in circles." },
    ],
    seminarPrompts: [
      "Can you think of a public debate where a values disagreement is argued as a factual one?",
      "Which level of disagreement is most common in academic seminars?",
      "Is it always possible to compromise at the priorities level?",
    ],
    productionBrief: {
      task: "With a partner, discuss 'Should governments tax sugary drinks?' for 3 minutes. Deliberately move through all four levels of disagreement, and use at least one phrase from each level. Then explicitly name the level of your final disagreement.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3-minute discussion; at least 4 turns each",
      successCriteria: [
        "At least one disagreement at each of the four levels.",
        "Phrases matched correctly to each level.",
        "The level of disagreement is named explicitly at least once.",
        "Tone remains constructive throughout.",
      ],
    },
    annotatedModel: {
      label: "Model sequence through levels",
      text: "Fact: 'I'm not sure that's accurate. My understanding is that sugar taxes have reduced purchases in several places.' Interpretation: 'I'd read that differently. People might just switch to other unhealthy products.' Values: 'I think we're starting from different values here. For me, the priority is public health, even if it limits choice.' Priorities: 'We both care about health and freedom. Where we differ is how much weight to give each.' Naming: 'So I think we actually agree on the evidence. Our real disagreement is about values.'",
      annotations: [
        "'My understanding is that...' challenges a fact calmly with an alternative claim.",
        "'I'd read that differently' accepts the data but offers another interpretation.",
        "'starting from different values... For me, the priority is' names the principle.",
        "'We both care about health and freedom' finds common ground before stating the difference.",
        "'Our real disagreement is about values' names the level to focus the discussion.",
      ],
    },
    pitfalls: [
      "Throwing more statistics at a values disagreement.",
      "Treating interpretation disagreements as factual errors ('You're wrong').",
      "Assuming the other person has no values instead of different priorities.",
      "Never naming the level, so arguments go in circles.",
    ],
    checks: [
      { question: "Name the four levels of disagreement.", answer: "Facts, interpretation, values, priorities." },
      { question: "Which level can usually be settled with evidence?", answer: "Facts." },
      { question: "What level is 'Unemployment fell, but because people left the workforce'?", answer: "Interpretation." },
      { question: "Why does naming the level reduce tension?", answer: "It shows you understand the other person's position and focuses the discussion on the real difference." },
      { question: "What often causes heated, circular arguments?", answer: "Arguing a values disagreement as if it were factual." },
    ],
    studyMinutes: 24,
  },

  "Policy debate: education access": {
    lectureTitle: "Policy Debate: Free University Tuition",
    learningOutcomes: [
      "Structure a policy debate speech: problem, mechanism, outcome.",
      "Present and respond to policy arguments using evidence and principle.",
      "Engage with the opposing side's mechanism, not just its goals.",
      "Use comparative language to weigh outcomes.",
    ],
    whyItMatters:
      "Policy debates test whether you can argue about how a change would actually work, not just whether its goal is good. This mirrors real academic and public discussion of education policy.",
    preTask:
      "Write down who you think benefits most and who pays most if university tuition becomes free.",
    input: {
      kind: "dialogue",
      title: "Debate round: 'This house would make university tuition free'",
      text: `Chair (Tutor): The motion is "This house would make university tuition free." Proposition, three minutes. Opposition will follow. Priya, please begin.
Student A (Priya, Proposition): Thank you, Chair. Education is the most reliable route to social mobility, but tuition fees create a barrier, especially for students from low-income families who are more debt-averse. Our case has three parts: the problem, our mechanism, and the outcome.
The problem: when students see a price of tens of thousands, many from poorer backgrounds never apply. Research on debt aversion suggests that the sticker price can deter students even when loans are available.
Our mechanism: tuition would be funded through general taxation, with places allocated on academic potential, not ability to pay. Universities would receive a fixed amount per student from the state.
The outcome: more qualified students from disadvantaged backgrounds apply and enrol. Society gains from a more educated workforce, and graduates, who tend to earn more, repay through the tax system over their lifetimes.
Chair: Thank you. Opposition, Marcus.
Student B (Marcus, Opposition): Thank you, Chair. We share the proposition's goal: we want more disadvantaged students at university. But we believe their mechanism wouldn't achieve it, and might make things worse.
First, on funding. If tuition is paid from taxation, governments must cap student numbers to control costs. In some systems with free tuition, places are limited, and competition for them favours students from wealthier families who had better schooling. So free tuition can mean fewer places, allocated to the already advantaged.
Second, the real barrier isn't tuition. It's living costs and school attainment. A free degree doesn't help a student who can't afford rent or who never got the grades. Our alternative is to keep a fee-and-loan system, but use the money to fund generous maintenance grants and outreach in schools.
So the comparison is this: their policy spends billions on students who would have gone anyway; ours targets the actual barriers.
Chair: Proposition, one-minute rebuttal.
Student A (Priya): Marcus says governments would cap places. That's a risk, but it's a design choice, not an inevitable result. Many countries fund expansion alongside free tuition. And on living costs, we agree they matter. But debt aversion is real: telling a seventeen-year-old from a low-income family that they'll owe a large sum deters them before they even look at grants. Removing that price signal changes who applies.
Chair: Opposition, one-minute rebuttal.
Student B (Marcus): Priya says capping is a design choice. But she hasn't explained how her mechanism funds both free tuition and expansion without huge tax rises. Without that, the risk of caps remains. And if debt aversion is the issue, we can address it with clearer messaging and income-contingent repayment, at a fraction of the cost.
Chair: Thank you both. Let's discuss what made each side effective.`,
    },
    genreMoves: [
      { move: "Frame the case", signal: "Our case has three parts: the problem, our mechanism, and the outcome.", purpose: "Structures a policy argument." },
      { move: "Explain the mechanism", signal: "tuition would be funded through general taxation...", purpose: "Shows how the policy would work." },
      { move: "Share the goal, attack the mechanism", signal: "We share the proposition's goal... But we believe their mechanism wouldn't achieve it.", purpose: "Engages at the level of means, not ends." },
      { move: "Offer an alternative and compare", signal: "Our alternative is... So the comparison is this:", purpose: "Weighs two policies directly." },
      { move: "Rebut the rebuttal", signal: "Priya says capping is a design choice. But she hasn't explained how...", purpose: "Exposes a gap in the response." },
    ],
    teach: [
      "Structure policy cases as problem, mechanism, outcome. The mechanism is where most debate happens.",
      "Opposition can share the goal and still win by showing the mechanism fails or has costs.",
      "Propose a counter-mechanism and compare directly: 'Their policy does X; ours does Y.'",
      "In rebuttal, identify what the other side has not explained: 'She hasn't explained how...'.",
      "Use comparative weighing: costs, reach, speed, risk.",
    ],
    keyLanguage: [
      { phrase: "Our case has three parts: the problem, our mechanism, and the outcome.", meaning: "Policy case structure.", academicUse: "Opening a policy speech.", weakAlternative: "Free tuition is good for everyone." },
      { phrase: "We share the proposition's goal, but...", meaning: "Accepts the aim, attacks the means.", academicUse: "Mechanism-focused opposition.", weakAlternative: "They are totally wrong." },
      { phrase: "That's a design choice, not an inevitable result.", meaning: "Rebuts a predicted negative outcome.", academicUse: "Defending a policy mechanism.", weakAlternative: "That won't happen." },
      { phrase: "She hasn't explained how...", meaning: "Identifies an unanswered gap.", academicUse: "Rebuttal against missing detail.", weakAlternative: "Her argument is bad." },
      { phrase: "So the comparison is this: ...", meaning: "Introduces explicit weighing.", academicUse: "Summarising a clash.", weakAlternative: "So we win." },
    ],
    seminarPrompts: [
      "Which side engaged more effectively with the other's mechanism?",
      "Is debt aversion a strong enough argument for free tuition? What evidence would you want?",
      "How could the proposition have answered the funding question more convincingly?",
    ],
    productionBrief: {
      task: "Prepare and deliver a 2-minute policy speech on 'This house would make public transport free for students.' Use problem-mechanism-outcome (proposition) or shared goal-mechanism critique-alternative (opposition). Then give a 1-minute rebuttal to a partner's speech.",
      timeMinutes: 5,
      wordOrSpeakTarget: "2-minute speech + 1-minute rebuttal",
      successCriteria: [
        "Speech follows the appropriate structure explicitly.",
        "Mechanism is concrete (who pays, how it works).",
        "Rebuttal identifies at least one gap in the opponent's mechanism.",
        "Uses explicit comparative weighing at least once.",
      ],
    },
    annotatedModel: {
      label: "Model 1-minute opposition rebuttal",
      text: "The proposition says free transport will get students out of cars. That's a goal we share. But they haven't explained who pays. Free fares for students means either higher fares for everyone else, including low-income workers, or cuts to services. And research on free transport schemes suggests that many new passengers switch from walking and cycling, not from cars. So the comparison is this: their policy is expensive and may not reduce car use; ours, discounted passes plus better night services, targets the students who actually lack options.",
      annotations: [
        "'That's a goal we share' accepts the aim to focus on mechanism.",
        "'they haven't explained who pays' identifies a gap.",
        "'higher fares for everyone else... or cuts' spells out the hidden costs.",
        "'many new passengers switch from walking and cycling' challenges the expected outcome with hedged evidence.",
        "'So the comparison is this:' frames an explicit weighing of two policies.",
      ],
    },
    pitfalls: [
      "Arguing only about whether the goal is good.",
      "Leaving the mechanism vague ('the government will pay').",
      "Rebutting with assertion rather than identifying gaps.",
      "Forgetting to compare policies directly at the end.",
    ],
    checks: [
      { question: "What three parts structured Priya's case?", answer: "Problem, mechanism, outcome." },
      { question: "What was Marcus's main strategy?", answer: "Sharing the goal but arguing the mechanism wouldn't achieve it, and offering an alternative." },
      { question: "What risk did Marcus identify with tax-funded tuition?", answer: "Governments would cap student numbers, and places would favour wealthier students." },
      { question: "How did Priya respond to the capping argument?", answer: "She called it a design choice, not inevitable, and argued debt aversion deters poorer students." },
      { question: "What gap did Marcus identify in Priya's rebuttal?", answer: "She hadn't explained how to fund both free tuition and expansion without large tax rises." },
    ],
    studyMinutes: 26,
  },

  "Policy debate: technology and society": {
    lectureTitle: "Policy Debate: Facial Recognition in Public Spaces",
    learningOutcomes: [
      "Argue a technology policy using rights, risks, and benefits.",
      "Weigh competing principles such as privacy and security.",
      "Respond to empirical and principled arguments differently.",
      "Propose middle-ground policies with clear safeguards.",
    ],
    whyItMatters:
      "Technology policy debates combine evidence, ethics, and uncertainty. Speakers must handle both 'Does it work?' and 'Is it right?' questions, often in the same exchange.",
    preTask:
      "List one benefit and one risk of cameras that can identify faces in public places.",
    input: {
      kind: "dialogue",
      title: "Debate round: 'This house would ban facial recognition in public spaces'",
      text: `Chair (Tutor): The motion: "This house would ban police use of live facial recognition in public spaces." Proposition first. Leo.
Student A (Leo, Proposition): Thank you. We have two arguments: one principled, one practical.
Our principled argument is about privacy and freedom. In a democracy, people should be able to walk down a street, attend a protest, or visit a clinic without being identified and logged by the state. Live facial recognition changes that. Even if you've done nothing wrong, you're being scanned. And when people know they're being watched, they behave differently. They may avoid protests or certain places. That's a chilling effect on basic freedoms.
Our practical argument is about errors. Independent tests of facial recognition systems have found that accuracy can vary across demographic groups, with higher error rates for some groups in some systems. A false match in a police context can mean being stopped, searched, or worse. So the burden of errors may fall unequally.
For both reasons, the risks outweigh the benefits.
Chair: Opposition. Hana.
Student B (Hana, Opposition): Thank you. We take privacy seriously. But we believe a total ban is the wrong response.
First, the benefits are real. Facial recognition can help find missing persons and identify people wanted for serious crimes in crowded places, where traditional methods are slow.
Second, on accuracy, Leo is right that some systems have shown bias. But the technology has improved, and the answer to a flawed tool is regulation, not prohibition. We'd propose strict safeguards: independent accuracy testing, use only for serious crimes, human review before any action, and deletion of non-matches immediately.
And on the principle: we already accept that police can use CCTV in public spaces. The question is whether facial recognition, with proper controls, is so different that it must be banned outright. We don't think it is.
Chair: Proposition rebuttal.
Student A (Leo): Hana says it's like CCTV. But it isn't. CCTV records; a human must review it later. Live facial recognition identifies everyone in real time, automatically. That's a difference in kind, not just degree. And on safeguards: who enforces them? Once the infrastructure exists, expanding its use is easy, and rules can change with a new government.
Chair: Opposition rebuttal.
Student B (Hana): Leo's concern about future governments is fair. But that's true of any police power. We don't ban police from carrying radios because a future government might misuse them. We build legal limits and oversight. A ban means we lose the benefits entirely, including finding missing children, because of a risk we can manage.
Chair: Good. Notice the clash: is this a difference in kind or in degree?`,
    },
    genreMoves: [
      { move: "Separate principled and practical arguments", signal: "We have two arguments: one principled, one practical.", purpose: "Covers ethics and evidence." },
      { move: "Principled argument", signal: "people should be able to walk down a street... without being identified", purpose: "Grounds the case in rights." },
      { move: "Regulate, don't ban", signal: "the answer to a flawed tool is regulation, not prohibition", purpose: "Offers a middle ground with safeguards." },
      { move: "Kind vs degree", signal: "That's a difference in kind, not just degree.", purpose: "Rejects a comparison by showing a qualitative difference." },
      { move: "Analogy rebuttal", signal: "We don't ban police from carrying radios because...", purpose: "Uses analogy to challenge a slippery-slope worry." },
    ],
    teach: [
      "Separate principled arguments (rights, freedom, fairness) from practical arguments (accuracy, effectiveness, cost).",
      "Respond to practical arguments with evidence or safeguards; respond to principled arguments with competing principles or analogies.",
      "Middle-ground cases (regulate, not ban) need concrete safeguards to be credible.",
      "'Difference in kind vs degree' is a key clash in technology debates; argue which applies.",
      "Analogies (CCTV, police radios) are powerful but can be challenged; be ready to defend or reject them.",
    ],
    keyLanguage: [
      { phrase: "We have two arguments: one principled, one practical.", meaning: "Structures a two-type case.", academicUse: "Technology and ethics debates.", weakAlternative: "Facial recognition is bad for many reasons." },
      { phrase: "That has a chilling effect on...", meaning: "Discourages legitimate behaviour.", academicUse: "Rights-based arguments.", weakAlternative: "People will be scared." },
      { phrase: "The answer to a flawed tool is regulation, not prohibition.", meaning: "Middle-ground position.", academicUse: "Opposing bans.", weakAlternative: "It's fine, just use it." },
      { phrase: "That's a difference in kind, not just degree.", meaning: "Rejects an analogy as qualitatively different.", academicUse: "Challenging comparisons.", weakAlternative: "No, it's different." },
      { phrase: "But that's true of any...", meaning: "Generalises the opponent's worry to weaken it.", academicUse: "Countering slippery-slope concerns.", weakAlternative: "That won't happen." },
    ],
    seminarPrompts: [
      "Is live facial recognition different in kind or degree from CCTV? Why?",
      "Are safeguards a sufficient answer to concerns about future misuse?",
      "Which argument was harder to answer: the principled or the practical one?",
    ],
    productionBrief: {
      task: "Debate 'This house would ban social media for under-16s.' Deliver a 2-minute speech with one principled and one practical argument (proposition) or a regulate-not-ban case with three safeguards (opposition). Then give a 1-minute rebuttal addressing the opponent's strongest argument.",
      timeMinutes: 5,
      wordOrSpeakTarget: "2-minute speech + 1-minute rebuttal",
      successCriteria: [
        "Principled and practical arguments clearly distinguished.",
        "Middle-ground proposals include at least three concrete safeguards.",
        "Rebuttal addresses the strongest opposing argument, not a weaker one.",
        "At least one analogy used or challenged explicitly.",
      ],
    },
    annotatedModel: {
      label: "Model 1-minute rebuttal (kind vs degree)",
      text: "The opposition compares a social media ban to age limits on films. But that's a difference in kind. A film is watched once; a social media platform is designed to be used for hours every day, with algorithms that learn what keeps each child scrolling. And on their safeguards, parental controls already exist, and most surveys suggest they're rarely used effectively. So the comparison is not with film ratings. It's with products that are deliberately built to be habit-forming, which is why a clear age limit is justified.",
      annotations: [
        "'The opposition compares... to age limits on films' signposts the target analogy.",
        "'But that's a difference in kind' rejects the analogy.",
        "'designed to be used for hours every day, with algorithms...' explains the qualitative difference.",
        "'parental controls already exist... rarely used effectively' challenges the safeguards with hedged evidence.",
        "'It's with products that are deliberately built to be habit-forming' offers a better comparison and links back to the motion.",
      ],
    },
    pitfalls: [
      "Mixing principled and practical arguments so neither is fully developed.",
      "Proposing 'regulation' without specifying any safeguards.",
      "Accepting an opponent's analogy without testing it.",
      "Treating 'it could be misused' as automatically decisive.",
    ],
    checks: [
      { question: "What were Leo's two types of argument?", answer: "A principled argument (privacy and freedom) and a practical argument (errors and unequal accuracy)." },
      { question: "What is a 'chilling effect'?", answer: "When people avoid legitimate activities, such as protests, because they know they are being watched." },
      { question: "Name two safeguards Hana proposed.", answer: "Independent accuracy testing, use only for serious crimes, human review, immediate deletion of non-matches." },
      { question: "How did Leo reject the CCTV comparison?", answer: "He argued live facial recognition identifies everyone automatically in real time, a difference in kind, not degree." },
      { question: "How did Hana respond to the future-governments concern?", answer: "She argued it applies to any police power and is managed with legal limits and oversight, not bans." },
    ],
    studyMinutes: 26,
  },

  "Ethical dilemma short response": {
    lectureTitle: "Responding to Ethical Dilemmas: Values, Position, Cost",
    learningOutcomes: [
      "Identify the competing values in an ethical dilemma.",
      "Take a clear position while acknowledging its cost.",
      "Use a short four-part structure for timed dilemma responses.",
      "Avoid both moral certainty and evasive neutrality.",
    ],
    whyItMatters:
      "Ethical dilemmas appear in interviews, seminars, and some speaking tests. The best responses show that you understand why the situation is hard, make a reasoned choice, and accept what that choice costs.",
    preTask:
      "A friend asks you to proofread an essay, and you notice paragraphs copied from a website. What would you do? Answer in one sentence.",
    input: {
      kind: "lecture_transcript",
      title: "Lecture: a four-part structure for dilemma responses",
      text: `Lecturer: Today we're working on short responses to ethical dilemmas, about sixty to ninety seconds each. A dilemma is a situation where every option has a real cost. If one option is clearly right, it's not a dilemma. It's just a decision.

Let me start with an example. "You discover that a close friend has plagiarised part of their final project. If it's discovered, they could fail the course. Do you report it?"

The two weakest responses I hear are opposites. The first is moral certainty: "Plagiarism is wrong, so of course I'd report it." That ignores why it's hard. The second is evasion: "It depends. There are many factors. I can't really say." That avoids the question entirely.

So here's a four-part structure. One: name the dilemma, the competing values. Two: state your position. Three: give your main reason. Four: acknowledge the cost of your choice, and, if possible, how you'd reduce it.

Let me model it. "This is difficult because it sets loyalty to a friend against fairness to other students and honesty. My position is that I wouldn't report it immediately, but I would talk to my friend first and urge them to fix it before submission, or to tell the tutor themselves. The main reason is that this gives my friend a chance to take responsibility, which is better for them and still protects fairness. But I have to accept the cost: if they refuse, I'd face an even harder choice, and I think, in that case, I would report it, because staying silent would make me part of the dishonesty."

Notice what that does. Part one names the values: loyalty, fairness, honesty. Part two takes a position, and it's specific: talk first, then report if needed. Part three gives a reason. And part four admits a cost and even says what happens next. That's a mature, reasoned response.

Here are some useful phrases. For naming the dilemma: "This is difficult because it sets X against Y." For the position: "On balance, I would..." For the cost: "The cost of this choice is..." or "I have to accept that...".

A note on values. It helps to have vocabulary for common values: fairness, honesty, loyalty, autonomy, wellbeing, responsibility, privacy, safety. Most dilemmas involve two or three of these in tension.

And a note on tone. You're not trying to sound morally superior. You're showing that you can think clearly under uncertainty. Phrases like "I think", "on balance", and "I'd like to believe I would" are appropriate. They show humility, not weakness.

Timing for a sixty-second response: about ten seconds naming the dilemma, ten for your position, twenty to twenty-five for the reason, and fifteen for the cost.

Let's try a few. First dilemma coming up.`,
    },
    genreMoves: [
      { move: "Define dilemma", signal: "A dilemma is a situation where every option has a real cost.", purpose: "Clarifies the task." },
      { move: "Show weak extremes", signal: "moral certainty... evasion", purpose: "Identifies what to avoid." },
      { move: "Four-part structure", signal: "Name the dilemma... state your position... main reason... acknowledge the cost", purpose: "Gives a repeatable shape." },
      { move: "Model and analyse", signal: "Let me model it... Notice what that does.", purpose: "Shows the structure in action." },
      { move: "Tone and timing", signal: "You're not trying to sound morally superior...", purpose: "Guides register and pacing." },
    ],
    teach: [
      "A dilemma has costs on every side. Responses must show you see them.",
      "Avoid moral certainty (ignoring the difficulty) and evasion ('it depends' with no answer).",
      "Four parts: name competing values, state a position, give a main reason, acknowledge the cost.",
      "Use value vocabulary: fairness, honesty, loyalty, autonomy, wellbeing, responsibility, privacy, safety.",
      "Use humble but clear language: 'on balance', 'I think', 'I'd like to believe I would'.",
    ],
    keyLanguage: [
      { phrase: "This is difficult because it sets X against Y.", meaning: "Names competing values.", academicUse: "Opening a dilemma response.", weakAlternative: "This is a hard question." },
      { phrase: "On balance, I would...", meaning: "States a weighed position.", academicUse: "Committing under uncertainty.", weakAlternative: "Maybe I would, maybe not." },
      { phrase: "The main reason is that...", meaning: "Gives the core justification.", academicUse: "Supporting an ethical choice.", weakAlternative: "Because it's right." },
      { phrase: "I have to accept that...", meaning: "Acknowledges the cost.", academicUse: "Showing moral maturity.", weakAlternative: "There's no problem with my choice." },
      { phrase: "If that failed, I would...", meaning: "Contingency plan.", academicUse: "Showing layered reasoning.", weakAlternative: "(no consideration of what happens next)" },
    ],
    seminarPrompts: [
      "Is it ever acceptable to refuse to choose in a dilemma? When?",
      "Do cultural values affect how people resolve loyalty vs fairness dilemmas?",
      "Why might admitting the cost of your choice make it more persuasive?",
    ],
    productionBrief: {
      task: "Respond to two dilemmas in 60-75 seconds each using the four-part structure. (1) 'You find a wallet with cash and an ID. Returning it means missing an important exam.' (2) 'Your research supervisor asks you to leave out data that weakens the results.' Name the values in each.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2 x 60-75 seconds",
      successCriteria: [
        "Competing values named explicitly in the first sentence.",
        "Clear position stated, not evasion.",
        "Main reason is developed, not just asserted.",
        "Cost acknowledged, ideally with a contingency or mitigation.",
      ],
    },
    annotatedModel: {
      label: "Model 70-second dilemma response (supervisor data)",
      text: "This is difficult because it sets my loyalty to my supervisor, and my own career, against honesty and research integrity. On balance, I wouldn't leave the data out. The main reason is that removing inconvenient data makes the findings misleading, and other researchers might build on them, or decisions might be made based on them. I'd first ask my supervisor to explain why, in case there's a legitimate methodological reason. I have to accept that this could damage our relationship, and possibly my future references. But I'd rather face that than publish something I know is misleading.",
      annotations: [
        "'sets my loyalty... against honesty and research integrity' names competing values.",
        "'On balance, I wouldn't leave the data out' gives a clear position.",
        "'other researchers might build on them' develops the reason through consequences.",
        "'I'd first ask my supervisor to explain why' adds a fair, layered step.",
        "'I have to accept that this could damage our relationship' acknowledges the personal cost.",
      ],
    },
    pitfalls: [
      "Answering with moral certainty and ignoring the difficulty.",
      "Saying 'it depends' without committing.",
      "Naming no values, so the response sounds like personal preference.",
      "Ignoring the cost of your chosen action.",
    ],
    checks: [
      { question: "What makes a situation a dilemma rather than a decision?", answer: "Every option has a real cost; no option is clearly right." },
      { question: "What are the two weakest response types?", answer: "Moral certainty and evasion." },
      { question: "Name the four parts of the response structure.", answer: "Name the competing values, state a position, give a main reason, acknowledge the cost." },
      { question: "What values were in tension in the plagiarism example?", answer: "Loyalty to a friend against fairness to other students and honesty." },
      { question: "Why are phrases like 'on balance' appropriate?", answer: "They show humility and careful reasoning while still committing to a position." },
    ],
    studyMinutes: 24,
  },

  "Chairing a short seminar segment": {
    lectureTitle: "Chairing: Opening, Steering, Balancing, Closing",
    learningOutcomes: [
      "Open a seminar segment with purpose, question, and process.",
      "Manage time and keep discussion on topic.",
      "Balance participation by inviting quieter voices and managing dominant ones.",
      "Summarise and close a segment with clear outcomes.",
    ],
    whyItMatters:
      "Chairing shows leadership and listening at the same time. In seminars, group projects, and professional meetings, the person who chairs well shapes the quality of the whole discussion.",
    preTask:
      "Recall a group discussion that went badly. What could a chair have done differently?",
    input: {
      kind: "dialogue",
      title: "Student-chaired segment: should universities require a sustainability module?",
      text: `Student A (Chair, Nadia): Okay, everyone, let's begin. We have ten minutes for this segment. Our question is: should all undergraduates be required to take a sustainability module? I'd like us to reach at least a provisional view by the end. To keep it fair, let's try to keep each contribution under a minute, and I'll make sure everyone gets a chance. Who'd like to start?
Student B (Ben): I will. I think it should be required. Climate change will affect every profession, so every graduate needs a basic understanding of it.
Chair: Thanks, Ben. That's an argument about relevance across professions. Does anyone see it differently?
Student C (Grace): I do, partly. I agree it's important, but compulsory modules can feel like a box-ticking exercise. Students might resent it and learn very little.
Student B (Ben): But that's true of any compulsory module, and we still require some, like—
Chair: Sorry, Ben, can I hold you there for a moment? I'd like to come back to that, but first I want to hear from a couple of people who haven't spoken yet. Lucia, you were nodding earlier. What's your view?
Student D (Lucia): I think the problem is the content. A general module might be boring. But if it's linked to each subject, like sustainability in engineering or in business, it would be more useful.
Chair: That's an interesting middle option: required, but discipline-specific. Kenji, what do you think of that idea?
Student E (Kenji): I like it, but it would be expensive. Every department would need to design its own module.
Chair: Good point about cost. Ben, you wanted to come back on the box-ticking point. Go ahead.
Student B (Ben): Yes, just briefly: other compulsory modules, like academic writing, are useful even if students don't love them at first. So "students might resent it" isn't a strong enough reason not to require it.
Chair: Thanks. We've got about three minutes left, so let's focus. It sounds like we have three positions: Ben's general requirement, Grace's concern that compulsion reduces engagement, and Lucia's discipline-specific option, with Kenji's point about cost. Grace, would the discipline-specific version address your concern?
Student C (Grace): Partly, yes. If it's relevant to my subject, I'd take it more seriously.
Chair: Okay. Let me try to summarise. Most of us agree that sustainability knowledge is important for all graduates. There's general support for some kind of requirement, but a preference for discipline-specific content to improve engagement. The main unresolved issue is cost. Is that a fair summary?
Student B (Ben): Yes.
Student E (Kenji): I'd add that we could start with a shared core and a short discipline-specific unit, to reduce cost.
Chair: Good addition. I'll include that. So our provisional view is: require it, with a shared core plus a discipline-specific unit, and cost needs further thought. Thanks, everyone. That's our time.`,
    },
    genreMoves: [
      { move: "Open with purpose and process", signal: "We have ten minutes... I'd like us to reach at least a provisional view... keep each contribution under a minute", purpose: "Sets goal, time, and ground rules." },
      { move: "Label contributions", signal: "That's an argument about relevance across professions.", purpose: "Clarifies and organises points." },
      { move: "Manage a dominant speaker", signal: "Sorry, Ben, can I hold you there for a moment? I'd like to come back to that...", purpose: "Pauses without dismissing." },
      { move: "Invite quieter voices", signal: "Lucia, you were nodding earlier. What's your view?", purpose: "Balances participation." },
      { move: "Time check, summary, close", signal: "We've got about three minutes left... Let me try to summarise... Is that a fair summary?", purpose: "Focuses, synthesises, and confirms." },
    ],
    teach: [
      "Open with four things: the time available, the question, the goal (e.g. a provisional view), and ground rules.",
      "Label contributions briefly ('That's an argument about...') to help the group track positions.",
      "Pause dominant speakers politely with a promise to return, and keep the promise.",
      "Invite quieter participants by name, ideally linking to something they did ('you were nodding').",
      "Give time checks, summarise positions, check the summary with the group, and state the outcome clearly.",
    ],
    keyLanguage: [
      { phrase: "We have ten minutes, and I'd like us to reach...", meaning: "Sets time and goal.", academicUse: "Opening a chaired segment.", weakAlternative: "Okay, let's talk." },
      { phrase: "Can I hold you there for a moment? I'd like to come back to that.", meaning: "Pauses a speaker politely.", academicUse: "Managing dominant voices.", weakAlternative: "Stop talking, please." },
      { phrase: "X, what's your view on this?", meaning: "Invites a specific person.", academicUse: "Balancing participation.", weakAlternative: "Anyone else?" },
      { phrase: "We've got about three minutes left, so let's focus on...", meaning: "Time check and focus.", academicUse: "Steering towards an outcome.", weakAlternative: "We're running out of time, hurry." },
      { phrase: "Let me try to summarise... Is that a fair summary?", meaning: "Synthesises and checks.", academicUse: "Closing a discussion.", weakAlternative: "Okay, that's it, thanks." },
    ],
    seminarPrompts: [
      "How did Nadia keep Ben involved while pausing him?",
      "Should a chair share their own opinion? When might that be appropriate?",
      "What is the difference between summarising and deciding for the group?",
    ],
    productionBrief: {
      task: "Chair a 6-minute discussion with three or four classmates on 'Should universities ban single-use plastics on campus?' Open with time, question, goal, and rules; label at least two contributions; pause one speaker and invite one quieter speaker; give a time check; and close with a checked summary.",
      timeMinutes: 7,
      wordOrSpeakTarget: "6-minute chaired discussion",
      successCriteria: [
        "Opening covers time, question, goal, and ground rules.",
        "At least one polite pause of a dominant speaker, with a later return.",
        "Every participant speaks at least twice.",
        "Closing summary covers agreements, disagreements, and the outcome, and is checked with the group.",
      ],
    },
    annotatedModel: {
      label: "Model chair's closing summary",
      text: "We've got about a minute left, so let me try to summarise. Most of us agree that single-use plastics should be reduced on campus. There's support for banning plastic bottles, since water fountains already exist. However, we disagree about food packaging: Omar and Lisa think alternatives are too expensive for the cafés, while Dev thinks a gradual phase-in would work. So our provisional view is to ban bottles now and phase out packaging over two years, with a cost review. Is that a fair summary? ... Great. Thanks, everyone.",
      annotations: [
        "'We've got about a minute left' gives a time check before closing.",
        "'Most of us agree that...' states the area of agreement.",
        "'However, we disagree about food packaging: Omar and Lisa think... while Dev thinks' records disagreement fairly, with names.",
        "'So our provisional view is...' states a clear outcome.",
        "'Is that a fair summary?' checks with the group before closing.",
      ],
    },
    pitfalls: [
      "Starting without stating the time or goal.",
      "Letting one person dominate the discussion.",
      "Asking 'Anyone else?' instead of inviting specific people.",
      "Closing without a summary or with a summary that ignores disagreement.",
    ],
    checks: [
      { question: "What four things did Nadia include in her opening?", answer: "Time available, the question, the goal (a provisional view), and ground rules." },
      { question: "How did Nadia pause Ben?", answer: "'Sorry, Ben, can I hold you there for a moment? I'd like to come back to that...'" },
      { question: "How did Nadia invite Lucia?", answer: "By name, linking to her nodding: 'Lucia, you were nodding earlier. What's your view?'" },
      { question: "What did Nadia do after summarising?", answer: "She asked 'Is that a fair summary?' and included Kenji's addition." },
      { question: "What was the group's provisional view?", answer: "Require the module, with a shared core plus a discipline-specific unit; cost needs further thought." },
    ],
    studyMinutes: 25,
  },

  "Critical questions to ask a text aloud": {
    lectureTitle: "Interrogating a Text in Discussion: Five Critical Questions",
    learningOutcomes: [
      "Ask critical questions about source, evidence, assumptions, alternatives, and implications.",
      "Phrase critical questions constructively in a seminar.",
      "Follow up when an answer is incomplete.",
      "Use critical questions to deepen rather than derail discussion.",
    ],
    whyItMatters:
      "Critical reading becomes visible in seminars through the questions you ask. Good critical questions move a group from 'what does the text say?' to 'how far should we believe it, and what follows?'",
    preTask:
      "Read any short opinion article. Write one question about who wrote it and one about what evidence it uses.",
    input: {
      kind: "dialogue",
      title: "Seminar: critiquing an article on gamified learning apps",
      text: `Tutor: We've all read the article claiming that gamified learning apps "dramatically improve" student motivation. Let's interrogate it. I'd like each question to target something specific. Who's first?
Student A (Matías): I'll start with the source. Who wrote this? I noticed the author works for a company that makes educational apps. Does that affect how much we should trust it?
Tutor: Good. That's a source question. What do others think?
Student B (Aiko): It doesn't automatically make it wrong, but it does mean we should check the evidence more carefully. There's a possible conflict of interest.
Tutor: Exactly. Next question?
Student C (Daniel): Evidence. The article says motivation improved "dramatically". But what was actually measured? Was it test scores, or time spent on the app, or students' own ratings?
Student A (Matías): I think it was mainly time spent in the app and a satisfaction survey.
Student C (Daniel): Then I'd want to ask: is time spent the same as motivation? Students could spend more time because the app is designed to be addictive, not because they're more motivated to learn.
Tutor: Excellent follow-up. You've questioned the measure itself. Anyone else?
Student D (Fatou): I want to ask about an assumption. The article assumes that motivation leads to learning. But is that necessarily true? Could students be motivated by points and badges but not actually learn more?
Tutor: That's an assumption question: what is the text taking for granted? Good. What would we need to know?
Student D (Fatou): Whether test results or long-term retention improved, not just engagement.
Student B (Aiko): Can I ask about alternatives? The article compares gamified apps to traditional homework. But what about comparing them to other kinds of active learning, like peer quizzes in class? Maybe any interactive method would show the same effect.
Tutor: Good. That's asking whether the comparison is the right one. And our last type?
Student A (Matías): Implications. If we accept the article's argument, what follows? Should schools replace homework with apps? That would have big costs and maybe equity issues, since not everyone has a device.
Tutor: Excellent. So we've asked about source, evidence, assumptions, alternatives, and implications. Notice that none of these questions says "the article is wrong". They're asking how far we should believe it and what it would mean.
Student C (Daniel): It feels more constructive than just criticising.
Tutor: It is. And notice the phrasing. Matías said "Does that affect how much we should trust it?", not "This is biased." Fatou said "Is that necessarily true?", not "That's wrong." Questions invite the group to think, while statements can shut discussion down.
Student D (Fatou): Should we always ask all five?
Tutor: Not always. Choose the one or two that matter most for the text. For this article, I'd say evidence and assumptions are the most important, because the headline claim depends on them.`,
    },
    genreMoves: [
      { move: "Source question", signal: "Who wrote this?... Does that affect how much we should trust it?", purpose: "Examines credibility and interest." },
      { move: "Evidence question + follow-up", signal: "What was actually measured?... is time spent the same as motivation?", purpose: "Tests the quality of support." },
      { move: "Assumption question", signal: "The article assumes that... But is that necessarily true?", purpose: "Exposes what the text takes for granted." },
      { move: "Alternatives question", signal: "But what about comparing them to...?", purpose: "Questions the comparison or explanation." },
      { move: "Implications question", signal: "If we accept the article's argument, what follows?", purpose: "Explores consequences." },
    ],
    teach: [
      "Five critical question types: source (who and why), evidence (what supports it), assumptions (what is taken for granted), alternatives (other explanations or comparisons), implications (what follows).",
      "Phrase critiques as questions to invite thinking: 'Is that necessarily true?' rather than 'That's wrong.'",
      "Follow up when the first answer reveals a further weakness (e.g. time spent ≠ motivation).",
      "A conflict of interest does not make a claim false, but it raises the bar for evidence.",
      "Choose the one or two question types most relevant to the text's central claim.",
    ],
    keyLanguage: [
      { phrase: "Does that affect how much we should trust it?", meaning: "Source question about credibility.", academicUse: "Raising conflict of interest constructively.", weakAlternative: "This author is biased." },
      { phrase: "What was actually measured?", meaning: "Evidence question.", academicUse: "Checking what supports a claim.", weakAlternative: "The evidence is bad." },
      { phrase: "The article assumes that... Is that necessarily true?", meaning: "Assumption question.", academicUse: "Exposing hidden premises.", weakAlternative: "That's obviously wrong." },
      { phrase: "What about comparing it to...?", meaning: "Alternatives question.", academicUse: "Testing whether the comparison is fair.", weakAlternative: "They compared the wrong thing." },
      { phrase: "If we accept this, what follows?", meaning: "Implications question.", academicUse: "Exploring consequences.", weakAlternative: "So what?" },
    ],
    seminarPrompts: [
      "Which of the five question types do you use least? Why?",
      "When might a critical question derail rather than deepen a discussion?",
      "Is a conflict of interest a reason to dismiss a source? Why or why not?",
    ],
    productionBrief: {
      task: "Read a short article or abstract on an educational or technology claim. In a 4-minute group discussion, ask at least three different types of critical question, each phrased constructively, and follow up at least once when an answer is incomplete.",
      timeMinutes: 5,
      wordOrSpeakTarget: "4-minute discussion; 3+ critical questions per person",
      successCriteria: [
        "Three different question types used (from source, evidence, assumptions, alternatives, implications).",
        "All critiques phrased as questions rather than accusations.",
        "At least one follow-up question that probes deeper.",
        "Questions focus on the text's central claim.",
      ],
    },
    annotatedModel: {
      label: "Model critical question sequence",
      text: "Can I ask about the evidence first? The abstract says the intervention 'significantly reduced' anxiety. What was actually measured? ... A self-report questionnaire, okay. Then I'd want to ask: did students know which group they were in? Because if they did, they might report feeling better just because they expected to. And there's an assumption, I think, that reduced anxiety leads to better exam performance. Is that necessarily true? It would help to know whether grades changed too.",
      annotations: [
        "'Can I ask about the evidence first?' signals the question type.",
        "'What was actually measured?' targets the measure behind the headline claim.",
        "'did students know which group they were in?' is a follow-up probing a design weakness.",
        "'they might report feeling better just because they expected to' explains why it matters.",
        "'there's an assumption... Is that necessarily true?' raises an assumption question constructively.",
      ],
    },
    pitfalls: [
      "Making accusations ('This is biased') instead of asking questions.",
      "Asking only about the source and ignoring the evidence.",
      "Accepting the first answer without following up.",
      "Asking many minor questions while missing the central claim.",
    ],
    checks: [
      { question: "Name the five critical question types.", answer: "Source, evidence, assumptions, alternatives, implications." },
      { question: "What follow-up did Daniel ask about the evidence?", answer: "Whether time spent in the app is the same as motivation." },
      { question: "What assumption did Fatou identify?", answer: "That motivation necessarily leads to learning." },
      { question: "Does a conflict of interest make a claim false?", answer: "No, but it means the evidence should be checked more carefully." },
      { question: "Why phrase critiques as questions?", answer: "Questions invite the group to think, while accusations can shut discussion down." },
    ],
    studyMinutes: 25,
  },

  "Persuasion vs manipulation cues": {
    lectureTitle: "Persuasion or Manipulation? Recognising the Cues in Speech",
    learningOutcomes: [
      "Distinguish legitimate persuasion from manipulation.",
      "Identify five common manipulation cues in spoken arguments.",
      "Respond to manipulative techniques calmly in discussion.",
      "Audit your own persuasive speech for manipulative habits.",
    ],
    whyItMatters:
      "Persuasion is central to academic and professional speaking. But some techniques persuade by bypassing reasoning rather than engaging it. Recognising the difference protects you as a listener and keeps your own arguments honest.",
    preTask:
      "Think of an advertisement or political speech that made you feel pressured. What exactly created the pressure?",
    input: {
      kind: "lecture_transcript",
      title: "Lecture: the line between persuasion and manipulation",
      text: `Lecturer: All of you have learned to persuade in this programme: to make claims, give evidence, appeal to your audience. So today's question is uncomfortable: when does persuasion become manipulation?

Here's a working definition. Persuasion tries to change someone's mind by giving them good reasons they can evaluate. Manipulation tries to change someone's mind by getting around their reasoning, using pressure, distortion, or emotional tricks that don't stand up to scrutiny. The key test is this: would the technique still work if the listener fully understood what you were doing? If yes, it's probably persuasion. If it only works when they don't notice, it's probably manipulation.

Let me go through five common manipulation cues in speech.

First, false urgency. "We must act now, or it will be too late." Sometimes urgency is real. But when a speaker creates urgency without evidence, it's often to stop the audience from thinking carefully. A good response: "What's the evidence that we need to decide today?"

Second, loaded language. Words chosen to trigger emotion rather than describe. Calling a policy "a disaster" or "a scam" without explanation. Calling opponents "extremists". Loaded language replaces argument with labels. Response: "Can you explain what specifically makes it a disaster?"

Third, cherry-picking. Selecting only the evidence that supports your case and hiding the rest. One success story, ten failures ignored. This one is hard to spot live. Response: "Is that typical? What did other studies find?"

Fourth, the bandwagon. "Everyone agrees", "No serious person believes otherwise". It pressures people to conform rather than evaluate. Response: "Even if many people agree, what's the reasoning?"

Fifth, emotional overload. Emotion itself isn't manipulative; a moving story can illustrate a real problem. It becomes manipulation when the emotion is disproportionate to the evidence, or when it's used to stop people from asking questions. "How can you even ask that when children are suffering?" Response: "I take the suffering seriously, which is exactly why I want to be sure this solution works."

Now, the uncomfortable part. Most of us use some of these without meaning to. In debates, it's tempting to say "everyone knows" or to describe the other side's policy as "a complete disaster". So I want you to audit your own speeches. Look for absolute words like "everyone", "never", "obviously". Look for emotional claims without evidence. Look for urgency you can't justify.

Legitimate persuasion can still be passionate. You can use stories, strong language, and emotion. The difference is that you also give the audience the reasons and the evidence, so they can check whether you're right.

For practice, I'll play short clips of persuasive speeches. For each one, identify any manipulation cues and suggest how the speaker could make the same point honestly.`,
    },
    genreMoves: [
      { move: "Pose an uncomfortable question", signal: "when does persuasion become manipulation?", purpose: "Engages critical reflection." },
      { move: "Define and give a test", signal: "would the technique still work if the listener fully understood what you were doing?", purpose: "Provides a usable criterion." },
      { move: "Catalogue cues with responses", signal: "First, false urgency... A good response: ...", purpose: "Pairs each cue with a counter." },
      { move: "Turn the lens inward", signal: "Most of us use some of these without meaning to.", purpose: "Encourages self-audit." },
      { move: "Reaffirm legitimate persuasion", signal: "Legitimate persuasion can still be passionate.", purpose: "Avoids over-correction." },
    ],
    teach: [
      "Persuasion engages reasoning; manipulation bypasses it. Test: would it still work if the listener understood the technique?",
      "Five manipulation cues: false urgency, loaded language, cherry-picking, bandwagon, emotional overload.",
      "Respond with calm, specific questions that bring the discussion back to evidence.",
      "Audit your own speech for absolutes (everyone, never, obviously), unsupported emotional claims, and unjustified urgency.",
      "Passion and emotion are legitimate when accompanied by reasons and evidence the audience can check.",
    ],
    keyLanguage: [
      { phrase: "What's the evidence that we need to decide now?", meaning: "Responds to false urgency.", academicUse: "Slowing down pressured decisions.", weakAlternative: "Stop rushing us." },
      { phrase: "Can you explain what specifically makes it...?", meaning: "Responds to loaded language.", academicUse: "Requesting substance behind labels.", weakAlternative: "That's just your opinion." },
      { phrase: "Is that typical? What did other studies find?", meaning: "Responds to cherry-picking.", academicUse: "Checking representativeness.", weakAlternative: "You're hiding things." },
      { phrase: "Even if many people agree, what's the reasoning?", meaning: "Responds to bandwagon pressure.", academicUse: "Refocusing on argument.", weakAlternative: "I don't care what everyone thinks." },
      { phrase: "I take that seriously, which is exactly why I want to be sure...", meaning: "Responds to emotional overload.", academicUse: "Respecting emotion while asking for evidence.", weakAlternative: "You're being too emotional." },
    ],
    seminarPrompts: [
      "Is the 'would it still work if they understood?' test always reliable? Find a counterexample.",
      "Which manipulation cue do you think you are most likely to use without noticing?",
      "Can a good cause justify mildly manipulative techniques? Why or why not?",
    ],
    productionBrief: {
      task: "Give a 90-second persuasive talk on any cause you care about. Then audit your own recording for the five manipulation cues. Re-deliver it, replacing any manipulative elements with honest equivalents, and explain one change in 30 seconds.",
      timeMinutes: 5,
      wordOrSpeakTarget: "90-second talk + 90-second revision + 30-second explanation",
      successCriteria: [
        "Self-audit checks all five cues explicitly.",
        "At least one manipulative element identified and replaced.",
        "Revised talk remains persuasive and passionate.",
        "Explanation names the cue, the original wording, and the honest replacement.",
      ],
    },
    annotatedModel: {
      label: "Model 30-second revision explanation",
      text: "In my first version, I said 'Everyone agrees that fast fashion is destroying the planet.' That's a bandwagon claim, and it's also loaded. In my revision, I said 'The fashion industry is responsible for a significant share of global emissions, according to several environmental reports, and textile waste is growing fast.' It's still strong, but now the audience has something they can check. I kept the personal story about my sister's clothing swap, because it illustrates the point without exaggerating it.",
      annotations: [
        "'Everyone agrees... destroying the planet' identifies the original manipulative wording.",
        "'That's a bandwagon claim, and it's also loaded' names two cues precisely.",
        "'according to several environmental reports' replaces pressure with checkable support.",
        "'It's still strong, but now the audience has something they can check' applies the lecture's test.",
        "'I kept the personal story... because it illustrates the point without exaggerating' shows emotion used legitimately.",
      ],
    },
    pitfalls: [
      "Treating all emotional appeal as manipulation.",
      "Accusing opponents of manipulation instead of asking clarifying questions.",
      "Auditing others' speech but never your own.",
      "Replacing manipulation with dull, overly hedged language that persuades no one.",
    ],
    checks: [
      { question: "What is the key test for manipulation?", answer: "Whether the technique would still work if the listener fully understood what the speaker was doing." },
      { question: "Name the five manipulation cues.", answer: "False urgency, loaded language, cherry-picking, bandwagon, emotional overload." },
      { question: "How should you respond to loaded language?", answer: "Ask the speaker to explain specifically what makes it so (e.g. 'what specifically makes it a disaster?')." },
      { question: "When is emotional appeal legitimate?", answer: "When it is proportionate and accompanied by reasons and evidence the audience can check." },
      { question: "What words should you look for when auditing your own speech?", answer: "Absolutes like 'everyone', 'never', 'obviously', and emotional claims without evidence." },
    ],
    studyMinutes: 25,
  },

  "Recorded debate round + transcript audit": {
    lectureTitle: "Debate Audit: Learning From Your Own Recorded Round",
    learningOutcomes: [
      "Record and transcribe a full debate round.",
      "Audit structure, responsiveness, evidence, and language using a checklist.",
      "Identify missed opportunities for rebuttal or concession.",
      "Set targeted goals for the final debate.",
    ],
    whyItMatters:
      "In the moment, debaters cannot see their own patterns. A transcript shows exactly where you responded well, where you ignored the opponent, and where your language weakened your argument.",
    preTask:
      "Before watching your recorded round, write down the moment you think you performed best and the moment you think you struggled.",
    input: {
      kind: "dialogue",
      title: "Audit tutorial: reviewing a recorded round",
      text: `Tutor: Jamal, you've transcribed your debate round on banning homework for under-twelves. You were opposition. Let's audit it using the four-part checklist: structure, responsiveness, evidence, and language. Start with structure.
Student A (Jamal): My opening speech had a clear structure. I said, "We have two arguments: first, practice; second, parental involvement." And I signposted both. But looking at the transcript, my second argument was only three sentences long. I spent most of the time on the first one.
Tutor: How long was each part?
Student A (Jamal): About ninety seconds on practice, and thirty on parental involvement.
Tutor: So it was unbalanced. What would you change?
Student A (Jamal): Either develop the second argument properly, or drop it and spend the time on a rebuttal.
Tutor: Good. Responsiveness. Did you engage with the proposition's arguments?
Student A (Jamal): This is where I was surprised. The proposition made three points: stress, inequality, and lack of evidence for young children. In my rebuttal, I only responded to stress. I completely ignored the evidence point.
Tutor: Why do you think that happened?
Student A (Jamal): Honestly, because I didn't have a good answer. I avoided it.
Tutor: That's very common. But in debate, an unanswered argument is usually treated as conceded. The judge assumes you accept it. What could you have said?
Student A (Jamal): Maybe concede and limit it: "The evidence for young children is weaker, we accept that. But the motion would also stop light homework like reading at home, which does have benefits."
Tutor: Exactly. A strategic concession would have been much better than silence. Now, evidence.
Student A (Jamal): I said "studies show" three times, but I never said which studies or what they found. In the transcript it looks really vague.
Tutor: How could you improve that, even without exact citations?
Student A (Jamal): Be more specific about what they found. Like: "research on reading at home suggests children who read with parents regularly develop stronger vocabulary."
Tutor: Better. And language?
Student A (Jamal): I counted "basically" eleven times. And when I got challenged, I said "No, that's wrong" twice, which sounds aggressive. I should have used "I'm not sure that follows" or something like that.
Tutor: Good self-awareness. Now, overall, what are your top three targets for the final debate?
Student A (Jamal): One: respond to every main opposing argument, even if it's with a concession. Two: replace "studies show" with specific findings. Three: cut "basically" and use softer disagreement phrases.
Tutor: Those are specific. One more: what did you do well? Don't skip that.
Student A (Jamal): My closing was strong. I summarised the clash and said why our side won. The transcript shows it was clear.
Tutor: Keep that. Strengths are worth repeating deliberately.`,
    },
    genreMoves: [
      { move: "Audit structure", signal: "About ninety seconds on practice, and thirty on parental involvement.", purpose: "Measures balance and development." },
      { move: "Audit responsiveness", signal: "I only responded to stress. I completely ignored the evidence point.", purpose: "Finds unanswered arguments." },
      { move: "Explain the consequence", signal: "an unanswered argument is usually treated as conceded", purpose: "Shows why responsiveness matters." },
      { move: "Audit evidence and language", signal: "I said 'studies show' three times... I counted 'basically' eleven times.", purpose: "Finds vagueness and habits." },
      { move: "Set targets and confirm strengths", signal: "top three targets... what did you do well?", purpose: "Turns audit into a plan." },
    ],
    teach: [
      "Audit four areas: structure (balance, signposting), responsiveness (every main argument answered), evidence (specific vs vague), language (fillers, tone).",
      "Time each part of your speech; unbalanced arguments look underdeveloped.",
      "In debate, unanswered arguments are often treated as conceded. A strategic concession is better than silence.",
      "Replace vague evidence ('studies show') with specific findings, even without full citations.",
      "Always record strengths too, so you repeat them deliberately.",
    ],
    keyLanguage: [
      { phrase: "Looking at the transcript, I noticed...", meaning: "Introduces evidence from the audit.", academicUse: "Self-assessment.", weakAlternative: "I think it went okay." },
      { phrase: "I didn't respond to their point about...", meaning: "Identifies a missed rebuttal.", academicUse: "Responsiveness audit.", weakAlternative: "I forgot some things." },
      { phrase: "We accept that... But the motion would also...", meaning: "Strategic concession plus scope limit.", academicUse: "Answering difficult arguments.", weakAlternative: "(silence on the point)" },
      { phrase: "Research on... suggests that...", meaning: "Specific evidence framing.", academicUse: "Replacing vague 'studies show'.", weakAlternative: "Studies show it's good." },
      { phrase: "My top three targets are...", meaning: "States improvement goals.", academicUse: "Closing an audit.", weakAlternative: "I'll do better next time." },
    ],
    seminarPrompts: [
      "Why might debaters avoid arguments they cannot answer? What does it cost them?",
      "Is 'studies show' ever acceptable in a spoken debate?",
      "Why does the tutor insist on recording strengths?",
    ],
    productionBrief: {
      task: "Record a full debate round (opening, rebuttal, close). Transcribe your speeches. Audit them against structure, responsiveness, evidence, and language. Give a 2-minute spoken audit report including timings, one missed rebuttal and how you'd answer it, one strength, and three targets.",
      timeMinutes: 20,
      wordOrSpeakTarget: "Recorded round + 2-minute spoken audit report",
      successCriteria: [
        "Timings given for each argument or speech part.",
        "Every main opposing argument checked for a response.",
        "One missed rebuttal re-answered aloud during the report.",
        "Three specific targets and one strength stated.",
      ],
    },
    annotatedModel: {
      label: "Model audit report (excerpt)",
      text: "Looking at the transcript, my structure was clear, but unbalanced: seventy seconds on my first argument and only twenty on my second. On responsiveness, I didn't respond to their point about cost at all. If I could answer it now, I'd say: 'We accept the scheme has upfront costs. But the savings in reduced absenteeism would cover much of that within a few years.' On evidence, I said 'research proves' twice, which overclaims. My strength was my close; I clearly compared both sides. My top three targets are balance, answering every argument, and hedging evidence properly.",
      annotations: [
        "'seventy seconds... only twenty' gives measured structural evidence.",
        "'I didn't respond to their point about cost at all' identifies the missed rebuttal.",
        "'We accept... But the savings...' re-answers it with concession and outweighing.",
        "'research proves... which overclaims' identifies an evidence-language problem.",
        "'My strength was my close... My top three targets are...' balances strengths and goals.",
      ],
    },
    pitfalls: [
      "Auditing only language and ignoring responsiveness.",
      "Avoiding difficult arguments instead of conceding strategically.",
      "Using vague evidence phrases without noticing.",
      "Listing weaknesses only, without recording strengths.",
    ],
    checks: [
      { question: "What four areas does the audit checklist cover?", answer: "Structure, responsiveness, evidence, language." },
      { question: "What structural problem did Jamal find?", answer: "His arguments were unbalanced: 90 seconds on one, 30 on the other." },
      { question: "What happens to an unanswered argument in debate?", answer: "It is usually treated as conceded." },
      { question: "How could Jamal have answered the evidence point?", answer: "By conceding the evidence for young children is weaker but arguing the motion would also stop beneficial light homework like reading." },
      { question: "What were Jamal's three targets?", answer: "Respond to every main argument, replace 'studies show' with specific findings, cut 'basically' and use softer disagreement phrases." },
    ],
    studyMinutes: 26,
  },

  "Debate final: opening + rebuttal + close": {
    lectureTitle: "Debate Final Briefing: Opening, Rebuttal, and Closing Speeches",
    learningOutcomes: [
      "Understand the format, timing, and assessment of the final debate.",
      "Prepare distinct opening, rebuttal, and closing speeches.",
      "Weigh the clash between sides in a closing speech.",
      "Integrate skills from the whole course under performance conditions.",
    ],
    whyItMatters:
      "The final debate brings together argument structure, rebuttal, concession, disagreement language, and delivery. Knowing what each speech must do lets you prepare strategically rather than trying to say everything everywhere.",
    preTask:
      "List the three skills from this course you are most confident in and the one you most want to show in the final.",
    input: {
      kind: "lecture_transcript",
      title: "Final debate briefing",
      text: `Lecturer: Let's go through the final debate. You'll debate in pairs, proposition against opposition. Each person gives one or two speeches, and together each side delivers three: an opening of three minutes, a rebuttal of two minutes, and a closing of ninety seconds. Motions will be released forty-eight hours before the debate, and sides will be assigned randomly on the day. So you need to prepare both sides.

Each speech has a different job. Let me be clear about what each one should and shouldn't do.

The opening speech builds your case. Define any key terms in the motion, briefly. State your position. Present two arguments, each with claim, evidence, warrant, and a qualifier. If you're opposition, you should also respond briefly to the proposition's opening. Don't try to fit in four arguments. Two well-built arguments will score higher than four thin ones.

The rebuttal speech responds. Its job is to take apart the other side's case and defend your own against their attacks. Use signpost, counter, evidence, impact for each rebuttal. Choose the other side's most important argument first. And use strategic concession where needed: an unanswered argument is treated as conceded. Don't introduce major new arguments here. A small new example to support a rebuttal is fine.

The closing speech weighs. This is the speech most students find hardest. It is not a summary of everything that was said. Instead, identify the two or three main clashes, the points where the sides really disagreed, and explain why your side wins each one. Use comparative language: "Even if you accept their point on cost, our point on access matters more, because..." No new arguments at all in the closing.

Assessment uses four criteria. Argument quality: are claims supported with evidence and warrants? Responsiveness: did you engage with the other side? Language: range, precision, and appropriate disagreement phrases. And delivery: clarity, pace, eye contact, and control under pressure.

Some practical advice. In your forty-eight hours, prepare two arguments for each side, and predict the other side's two strongest arguments, with a rebuttal for each. Write keyword cards, not scripts. And rehearse your closing structure: "There were two main clashes in this debate. The first was... The second was... On both, our side wins because..."

During the debate, take notes while the other side speaks. Use a simple two-column layout: their point on the left, your response on the right. That becomes your rebuttal plan.

Finally, tone. Be firm on ideas and respectful to people. Use the disagreement phrases we've practised. Judges notice when speakers sound dismissive, and it costs marks under language and delivery.

Any questions?

Student A (Chiara): What happens if we run out of time in the middle of a point?

Lecturer: The chair will give a fifteen-second warning. When you hear it, move straight to your final sentence. A finished speech with one less point is always better than an unfinished one.`,
    },
    genreMoves: [
      { move: "Format and rules", signal: "an opening of three minutes, a rebuttal of two minutes, and a closing of ninety seconds", purpose: "Sets the structure and constraints." },
      { move: "Opening speech job", signal: "The opening speech builds your case.", purpose: "Clarifies the opening's function." },
      { move: "Rebuttal speech job", signal: "The rebuttal speech responds.", purpose: "Clarifies the rebuttal's function." },
      { move: "Closing speech job", signal: "The closing speech weighs... It is not a summary.", purpose: "Distinguishes weighing from summarising." },
      { move: "Preparation and tone advice", signal: "In your forty-eight hours... Be firm on ideas and respectful to people.", purpose: "Gives strategy and standards." },
    ],
    teach: [
      "Opening (3 min) builds: define, position, two complete arguments (claim, evidence, warrant, qualifier).",
      "Rebuttal (2 min) responds: signpost, counter, evidence, impact; concede strategically; no major new arguments.",
      "Closing (90 s) weighs: identify two or three clashes and explain why your side wins each, using comparative language; no new arguments.",
      "Prepare both sides: two arguments each, plus predicted opposing arguments with rebuttals.",
      "Use a two-column note layout during the debate (their point / your response) to plan rebuttals.",
    ],
    keyLanguage: [
      { phrase: "We define the motion as...", meaning: "Clarifies terms in the opening.", academicUse: "Setting debate boundaries.", weakAlternative: "(no definition, causing confusion)" },
      { phrase: "Their central argument was... But...", meaning: "Signposts a rebuttal.", academicUse: "Rebuttal speech.", weakAlternative: "They said a lot of wrong things." },
      { phrase: "There were two main clashes in this debate.", meaning: "Frames a closing speech.", academicUse: "Weighing.", weakAlternative: "To summarise everything we said..." },
      { phrase: "Even if you accept their point on X, our point on Y matters more, because...", meaning: "Comparative weighing.", academicUse: "Winning a clash.", weakAlternative: "We are right and they are wrong." },
      { phrase: "On both clashes, our side wins because...", meaning: "Concludes the weighing.", academicUse: "Final sentence of a closing.", weakAlternative: "So please vote for us." },
    ],
    seminarPrompts: [
      "Why is the closing speech often the hardest? What makes weighing different from summarising?",
      "How should you prepare when you don't know which side you'll argue?",
      "What does 'firm on ideas, respectful to people' look like in practice?",
    ],
    productionBrief: {
      task: "Full debate simulation on 'This house would require all university courses to include work placements.' Deliver an opening (3 min), a rebuttal (2 min), and a closing (90 s) for your assigned side, using two-column notes during the opponent's speeches.",
      timeMinutes: 15,
      wordOrSpeakTarget: "3-minute opening + 2-minute rebuttal + 90-second closing",
      successCriteria: [
        "Opening presents two complete arguments with qualifiers.",
        "Rebuttal addresses the opponent's most important argument first, using all four moves.",
        "Closing identifies two clashes and weighs them comparatively, with no new arguments.",
        "Respectful disagreement language throughout; each speech finishes within time.",
      ],
    },
    annotatedModel: {
      label: "Model 90-second closing speech",
      text: "There were two main clashes in this debate. The first was about employability. The proposition argued that placements make graduates more employable. We accepted that for vocational subjects. But even if you accept their point, we showed that a compulsory placement for every course would overwhelm employers and lead to low-quality positions, which help no one. The second clash was about fairness. They said placements give everyone experience. But we showed that unpaid placements exclude students who need to work for money. On both clashes, our side wins, because our alternative, optional, paid placements with university support, achieves the benefits without the costs. Thank you.",
      annotations: [
        "'There were two main clashes in this debate' frames the closing around weighing.",
        "'We accepted that for vocational subjects' recalls a strategic concession.",
        "'even if you accept their point, we showed that...' uses comparative weighing.",
        "'They said... But we showed that...' resolves the second clash.",
        "'On both clashes, our side wins, because our alternative...' concludes without introducing new arguments.",
      ],
    },
    pitfalls: [
      "Using the closing to summarise everything instead of weighing clashes.",
      "Introducing new arguments in the rebuttal or closing.",
      "Preparing only one side before sides are assigned.",
      "Running out of time and leaving a speech unfinished.",
    ],
    checks: [
      { question: "What are the time limits for each speech?", answer: "Opening 3 minutes, rebuttal 2 minutes, closing 90 seconds." },
      { question: "What is the main job of the closing speech?", answer: "To weigh the main clashes and explain why your side wins, not to summarise." },
      { question: "Why should you prepare both sides?", answer: "Sides are assigned randomly on the day." },
      { question: "What note layout does the lecturer recommend?", answer: "Two columns: their point on the left, your response on the right." },
      { question: "What should you do at the 15-second warning?", answer: "Move straight to your final sentence so the speech is complete." },
    ],
    studyMinutes: 26,
  },
};
