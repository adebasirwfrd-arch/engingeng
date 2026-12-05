import type { SpeakingPackDraft } from "../speaking-packs";

export const ENG303_PACKS: Record<string, SpeakingPackDraft> = {
  "What makes a good academic presentation": {
    lectureTitle: "Audience First: What Good Academic Presentations Have in Common",
    learningOutcomes: [
      "Identify the features that distinguish strong academic presentations.",
      "Explain why presentations need a single core message.",
      "Distinguish written-style from spoken-style content.",
      "Evaluate a presentation against audience-centred criteria.",
    ],
    whyItMatters:
      "Presentations are judged by what the audience remembers and understands, not by how much the speaker knows. Knowing the criteria before you build your first talk saves you from the most common mistake: turning an essay into a speech.",
    preTask:
      "Think of the best and worst presentations you have watched. Write two features of each.",
    input: {
      kind: "lecture_transcript",
      title: "Opening lecture: four features of a strong academic talk",
      text: `Lecturer: Welcome to the presentation skills course. Let me start with a question. Think of a presentation you attended a week ago. What do you remember from it?

For most people, the honest answer is: one idea, maybe two, and perhaps a striking image or story. That's not a failure of memory. It's how listening works. Audiences can't reread, so they keep only what is clear and repeated. So the first feature of a good academic presentation is a single core message. Before you design any slides, you should be able to complete this sentence: "If my audience remembers only one thing, it should be..."

The second feature is audience-centred structure. An essay is organised for a reader who can move back and forth. A presentation is organised for a listener who moves in one direction only, forward. That means you need more previewing, more signposting, and more summarising than you would in writing. What feels repetitive to you as the speaker usually feels helpful to the audience.

Third, spoken-style language. A common mistake is to write the presentation as an essay and then read it aloud. Written sentences tend to be long and dense, with lots of embedded clauses. Spoken sentences are shorter, use more personal pronouns, "we", "you", and include more direct questions. Compare: "The implementation of the policy resulted in a significant reduction in emissions" with "When the city introduced the policy, emissions fell sharply. By how much? Almost a third." Same content. The second is built for the ear.

The fourth feature is evidence that's selected, not dumped. In an essay, you might cite eight studies. In a ten-minute talk, two well-explained examples are more persuasive than eight names on a slide. Choose the evidence that best supports your core message, and explain why it matters.

And underneath all four is delivery. Eye contact, pace, pausing, and voice. We'll spend several weeks on these. But delivery can't rescue a talk with no clear message, while a clear message can survive average delivery.

So here's a simple test you can apply to any presentation, including your own. One: can you state the core message in one sentence? Two: could a listener sketch the structure afterwards? Three: does it sound like speech, not like reading? Four: is every piece of evidence clearly linked to the message?

For next week, I'd like you to watch one academic talk online, ten minutes or less, and apply this test. Bring your notes, and be ready to say which feature was strongest and which was weakest.

Student A (Moana): Can I ask, is it ever okay to read from a script? For example, if you're very nervous?

Lecturer: Good question. It's better to use brief notes than a full script. If you need a script at first, write it in spoken style, then reduce it to keywords before the final talk.`,
    },
    genreMoves: [
      { move: "Engage through reflection", signal: "What do you remember from it?", purpose: "Shows the audience's limits through experience." },
      { move: "Feature 1: core message", signal: "If my audience remembers only one thing...", purpose: "Establishes focus as the first criterion." },
      { move: "Feature 2-3: structure and style", signal: "An essay is organised for a reader... Compare: ...", purpose: "Contrasts writing and speaking." },
      { move: "Feature 4: selected evidence", signal: "two well-explained examples are more persuasive than eight names", purpose: "Promotes quality over quantity." },
      { move: "Applicable test", signal: "So here's a simple test you can apply...", purpose: "Turns criteria into an evaluation tool." },
    ],
    teach: [
      "Every academic presentation needs one core message you can state in one sentence.",
      "Listeners move forward only, so presentations need more previews, signposts, and summaries than essays.",
      "Spoken style uses shorter sentences, personal pronouns, and rhetorical questions; written style is denser.",
      "Select a small amount of evidence and explain it fully; do not list many sources.",
      "Use the four-question test: core message, sketchable structure, spoken style, linked evidence.",
    ],
    keyLanguage: [
      { phrase: "If you remember one thing from this talk, ...", meaning: "Highlights the core message.", academicUse: "Opening or closing a presentation.", weakAlternative: "There are many important things in my topic." },
      { phrase: "So what does this mean for us?", meaning: "Rhetorical question in spoken style.", academicUse: "Moving from data to implications.", weakAlternative: "The implications of the aforementioned findings are..." },
      { phrase: "Let me give you one example.", meaning: "Introduces selected evidence.", academicUse: "Supporting a point in speech.", weakAlternative: "Smith (2019), Lee (2020), Park (2021), Wu (2022) all say..." },
      { phrase: "By how much? Almost a third.", meaning: "Question-answer pattern for impact.", academicUse: "Presenting data memorably.", weakAlternative: "There was a reduction of 32.4%." },
      { phrase: "As we've seen, ...", meaning: "Recaps for listeners.", academicUse: "Linking back during a talk.", weakAlternative: "(No recap; moving straight on)" },
    ],
    seminarPrompts: [
      "Why might a speaker who knows a lot about a topic give a worse presentation than a speaker who knows less?",
      "Is a single core message possible for a complex research topic? How would you choose it?",
      "Which of the four features do you think is most often missing in student presentations?",
    ],
    productionBrief: {
      task: "Watch (or recall) a short academic talk. Give a 2-minute spoken evaluation using the four-question test. State its core message, describe its structure, comment on its spoken style, and assess its evidence. End with one recommendation.",
      timeMinutes: 3,
      wordOrSpeakTarget: "2 minutes (about 260-300 words)",
      successCriteria: [
        "States the talk's core message in one sentence.",
        "Addresses all four test questions with examples.",
        "Uses evaluative language with reasons.",
        "Ends with one specific, actionable recommendation.",
      ],
    },
    annotatedModel: {
      label: "Model spoken evaluation (excerpt)",
      text: "The talk I watched was about microplastics in drinking water. Its core message was clear: we already consume microplastics daily, but the health effects are still uncertain. The structure was easy to sketch: what microplastics are, where they come from, and what we don't know yet. The style was strongly spoken; she asked questions like 'So how much are we drinking?' However, the evidence section was weaker. She showed six studies on one slide without explaining any of them. My recommendation would be to choose two studies and explain each one properly.",
      annotations: [
        "'Its core message was clear:...' applies test question one in a single sentence.",
        "'The structure was easy to sketch:...' gives the structure as a three-part list.",
        "'She asked questions like...' supports the spoken-style judgement with an example.",
        "'However, the evidence section was weaker' gives a balanced evaluation.",
        "'My recommendation would be to choose two studies' is specific and actionable.",
      ],
    },
    pitfalls: [
      "Trying to include everything you know about the topic.",
      "Reading an essay-style script aloud.",
      "Listing many sources on a slide without explaining any.",
      "Focusing on delivery tricks before the message is clear.",
    ],
    checks: [
      { question: "What sentence should you be able to complete before designing slides?", answer: "'If my audience remembers only one thing, it should be...'" },
      { question: "Why do presentations need more signposting than essays?", answer: "Listeners can only move forward; they cannot reread." },
      { question: "Give two features of spoken-style language.", answer: "Shorter sentences, personal pronouns (we, you), rhetorical questions." },
      { question: "Why are two explained examples better than eight cited studies?", answer: "Listeners can process and remember a few explained examples, while a long list is lost." },
      { question: "What are the four questions in the presentation test?", answer: "Core message in one sentence? Sketchable structure? Sounds like speech? Evidence linked to the message?" },
    ],
    studyMinutes: 24,
  },

  "Opening hooks that earn attention": {
    lectureTitle: "The First 30 Seconds: Openings That Earn Attention",
    learningOutcomes: [
      "Use four types of hook: question, surprising fact, scenario, and problem.",
      "Connect the hook to the core message quickly.",
      "Avoid weak openings that waste the first 30 seconds.",
      "Deliver a hook with appropriate pausing and eye contact.",
    ],
    whyItMatters:
      "Audiences decide quickly whether to pay attention. An opening that creates curiosity or relevance buys you their focus for the next few minutes. A weak opening forces you to win attention back later, which is much harder.",
    preTask:
      "Write down how you started your last presentation. Did it make the audience curious?",
    input: {
      kind: "dialogue",
      title: "Workshop: rewriting presentation openings",
      text: `Tutor: Let's look at openings. Gabriel, can you read the first lines of your presentation on food waste?
Student A (Gabriel): "Good morning. My name is Gabriel, and today I'm going to talk about food waste. Food waste is a big problem in the world. In my presentation, I will talk about the causes, the effects, and some solutions."
Tutor: Thank you. What do people think?
Student B (Selin): It's clear. But it's a bit... expected. I wasn't excited to hear more.
Tutor: Right. The structure is fine; we'll keep the preview. But the first ten seconds don't give the audience a reason to care. Let's try four types of hook. First, a question. Gabriel, can you think of one?
Student A (Gabriel): Umm... "How much food did you throw away this week?"
Tutor: Good. A personal question makes people think about themselves. What about a surprising fact?
Student A (Gabriel): "Roughly a third of all food produced in the world is never eaten."
Student B (Selin): That's much stronger. It made me stop.
Tutor: Third type: a scenario. Describe a situation the audience can picture.
Student A (Gabriel): "Imagine walking into a supermarket, filling three bags with food, and then leaving one bag in the car park on the way home."
Student C (Henrik): Oh, I like that. It makes the statistic visual.
Tutor: Exactly. And the fourth type: a problem or tension. Something that doesn't make sense.
Student A (Gabriel): Maybe: "We produce enough food to feed everyone on the planet. So why do hundreds of millions of people still go hungry?"
Tutor: Excellent. That creates a puzzle. Now, which one fits your core message best?
Student A (Gabriel): My message is about household waste, so maybe the scenario. It's about ordinary people.
Tutor: Good reasoning. The hook should lead straight into your message. Now, how do you move from the hook to the rest of the opening?
Student B (Selin): Maybe after the scenario, say why it matters?
Tutor: Yes. Hook, then relevance, then preview. Try the whole opening.
Student A (Gabriel): "Imagine walking into a supermarket, filling three bags with food, and then leaving one bag in the car park on the way home. [pause] That's roughly what happens to food globally. And a large part of that waste happens not in farms or factories, but in our own kitchens. In the next ten minutes, I'll look at why households waste food, what it costs, and three simple changes that make a real difference."
Tutor: How long was that?
Student C (Henrik): About twenty-five seconds.
Tutor: And did he introduce himself?
Student B (Selin): No. But it didn't feel strange.
Tutor: In many contexts, the chair introduces you, or your name is on the first slide. You can add it after the hook if needed. A short pause after the hook is important, too. Gabriel paused. That gives the image time to land.`,
    },
    genreMoves: [
      { move: "Diagnose a weak opening", signal: "The structure is fine... But the first ten seconds don't give the audience a reason to care.", purpose: "Separates structure from engagement." },
      { move: "Hook types", signal: "First, a question... surprising fact... scenario... problem or tension", purpose: "Offers a range of options." },
      { move: "Select by message", signal: "Which one fits your core message best?", purpose: "Ensures the hook serves the talk." },
      { move: "Hook → relevance → preview", signal: "That's roughly what happens... In the next ten minutes, I'll look at...", purpose: "Builds a complete opening." },
      { move: "Delivery detail", signal: "A short pause after the hook is important.", purpose: "Links content to delivery." },
    ],
    teach: [
      "Four reliable hook types: a direct question, a surprising fact, a vivid scenario, and a problem or puzzle.",
      "Choose the hook that leads most directly to your core message, not just the most dramatic one.",
      "Build the opening as hook → relevance (why this matters to the audience) → preview.",
      "Pause for one or two seconds after the hook to let it register.",
      "Self-introduction can follow the hook or be handled by a chair or slide; avoid starting with a generic 'Today I'm going to talk about'.",
    ],
    keyLanguage: [
      { phrase: "How many of you have ever...?", meaning: "Audience question hook.", academicUse: "Creating personal involvement.", weakAlternative: "Today I will talk about..." },
      { phrase: "Roughly a third of... is never...", meaning: "Surprising-fact hook.", academicUse: "Opening with data.", weakAlternative: "X is a big problem in the world." },
      { phrase: "Imagine...", meaning: "Scenario hook.", academicUse: "Making abstract issues concrete.", weakAlternative: "There are many situations where..." },
      { phrase: "So why is it that...?", meaning: "Problem or puzzle hook.", academicUse: "Creating intellectual curiosity.", weakAlternative: "This topic is very interesting." },
      { phrase: "In the next ten minutes, I'll look at...", meaning: "Preview after the hook.", academicUse: "Transitioning to structure.", weakAlternative: "My presentation has three parts, part one is..." },
    ],
    seminarPrompts: [
      "Can a hook be too dramatic for an academic audience? Give an example.",
      "Gabriel didn't introduce himself first. Is that acceptable in your academic culture?",
      "Which hook type would suit a highly technical topic in your field?",
    ],
    productionBrief: {
      task: "Write and deliver three different openings for the same presentation topic, each using a different hook type. Each opening must include hook, relevance, and preview, and last 20-30 seconds. Ask a partner which one made them most curious and why.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 x 20-30 second openings",
      successCriteria: [
        "Three different hook types used.",
        "Each hook connects clearly to the core message.",
        "Each opening includes relevance and a preview.",
        "A pause of at least one second follows the hook.",
      ],
    },
    annotatedModel: {
      label: "Model opening (problem hook)",
      text: "Students today have more access to information than any generation in history. So why do so many of us struggle to concentrate for more than ten minutes? [pause] That question matters, because concentration is the foundation of every exam, essay, and lecture we face. In the next eight minutes, I'll look at what research says about attention, how our phones affect it, and two strategies that have helped students in my own study group.",
      annotations: [
        "'more access to information than any generation' sets up an expectation.",
        "'So why do so many of us struggle...?' creates a puzzle (problem hook).",
        "'[pause]' gives the question time to land.",
        "'That question matters, because...' states relevance to this audience.",
        "'In the next eight minutes, I'll look at...' previews three parts.",
      ],
    },
    pitfalls: [
      "Starting with 'Today I'm going to talk about...' and nothing more.",
      "Using a dramatic hook that doesn't connect to the message.",
      "Rushing past the hook without a pause.",
      "Making the hook so long that the preview comes after a minute.",
    ],
    checks: [
      { question: "Name the four hook types.", answer: "Question, surprising fact, scenario, problem or puzzle." },
      { question: "What three parts make a complete opening?", answer: "Hook, relevance, preview." },
      { question: "Why did Gabriel choose the scenario hook?", answer: "His core message was about household waste, and the scenario focused on ordinary people." },
      { question: "Why is a pause after the hook important?", answer: "It gives the audience time to absorb the image or question." },
      { question: "Rewrite: 'Today I will talk about sleep.'", answer: "Example: How many hours did you sleep last night? For most students, it's less than seven, and that matters more than we think." },
    ],
    studyMinutes: 24,
  },

  "Structure: preview, body, takeaway": {
    lectureTitle: "Preview, Body, Takeaway: The Spoken Architecture of a Talk",
    learningOutcomes: [
      "Build a presentation with a clear preview, organised body, and memorable takeaway.",
      "Choose an organising pattern for the body (problem-solution, chronological, comparison).",
      "Limit main points to what the audience can hold (usually three).",
      "Write a takeaway that is more than a summary.",
    ],
    whyItMatters:
      "Structure is what lets listeners follow without effort. A predictable architecture frees their attention for your content, and a strong takeaway decides what they remember after you finish.",
    preTask:
      "Choose a topic you know. Write three main points for a talk about it. Can you name the pattern that connects them?",
    input: {
      kind: "lecture_transcript",
      title: "Lecture: the three-part architecture",
      text: `Lecturer: There's an old piece of advice about presentations: "Tell them what you're going to tell them, tell them, then tell them what you told them." It's often mocked as too simple. But it survives because it reflects something true about listening. Today I want to refine it into three parts: preview, body, and takeaway.

Let's start with the preview. A preview does two jobs. It tells the audience the destination, your core message, and it shows the route, your main points. "I'll argue that cities should prioritise cycling. I'll look at three things: safety, health, and cost." Now the listener has a map. Every time you move to a new point, they can place it on that map.

Next, the body. The body is where most of your time goes, usually around seventy to eighty percent. The key decision here is the organising pattern. There are a few common ones. Problem-solution: what's wrong, and how to fix it. Chronological: how something developed over time. Comparison: two or more options side by side. And thematic: separate aspects of one topic, like safety, health, and cost.

The pattern matters because it creates expectation. If you say "first, the problem", the audience expects a solution later. If you say "in the 1990s", they expect you to move forward in time. Choose the pattern that best fits your message.

How many main points? Usually three. Two can work for short talks. More than four, and audiences start to lose track. If you have six points, look for a way to group them under three headings.

Inside each main point, use a mini-structure: state the point, support it with evidence or an example, and then link it back to the core message. That last step, linking back, is what many speakers forget. "So, on safety alone, cycling infrastructure pays for itself."

Finally, the takeaway. This is not just "In conclusion, I talked about safety, health, and cost." That's a summary, and it's useful, but it's not enough. A takeaway answers the question: so what? What should the audience think, do, or remember? "If you remember one thing, let it be this: every kilometre of protected bike lane is also a public health investment." Or it can be a call to action: "Next time your city consults on transport, ask about cycling."

A good structure for the ending is: signal the end, summarise briefly, deliver the takeaway, and thank the audience. And here's a tip: write your takeaway sentence first, before anything else. Then build the rest of the talk to lead there.

Let's look at an example. I'll give you a two-minute talk with this structure, and you'll map it.`,
    },
    genreMoves: [
      { move: "Refine common advice", signal: "Today I want to refine it into three parts...", purpose: "Updates a familiar idea." },
      { move: "Explain the preview", signal: "A preview does two jobs.", purpose: "Shows destination and route." },
      { move: "Explain body patterns", signal: "Problem-solution... Chronological... Comparison... thematic.", purpose: "Offers organising options." },
      { move: "Point mini-structure", signal: "state the point, support it..., link it back", purpose: "Structures each main point." },
      { move: "Takeaway vs summary", signal: "A takeaway answers the question: so what?", purpose: "Distinguishes a memorable ending." },
    ],
    teach: [
      "The preview gives the destination (core message) and the route (main points).",
      "Choose a body pattern: problem-solution, chronological, comparison, or thematic. The pattern creates expectations.",
      "Use two to four main points, ideally three. Group extra points under broader headings.",
      "Each main point: state, support, link back to the core message.",
      "The ending: signal, brief summary, takeaway (so what?), thanks. Write the takeaway sentence first.",
    ],
    keyLanguage: [
      { phrase: "I'll argue that... I'll look at three things: ...", meaning: "Preview with destination and route.", academicUse: "Opening structure.", weakAlternative: "I will say some things about cycling." },
      { phrase: "Let's start with the problem.", meaning: "Signals a problem-solution pattern.", academicUse: "Beginning the body.", weakAlternative: "First thing." },
      { phrase: "So, on safety alone, ...", meaning: "Links a point back to the core message.", academicUse: "Closing each main point.", weakAlternative: "(moving straight to the next point)" },
      { phrase: "If you remember one thing, let it be this: ...", meaning: "Delivers the takeaway.", academicUse: "Memorable closing.", weakAlternative: "In conclusion, I talked about three things." },
      { phrase: "Next time you..., ask yourself...", meaning: "Call to action.", academicUse: "Persuasive or practical takeaways.", weakAlternative: "So, yeah, think about it." },
    ],
    seminarPrompts: [
      "Is 'tell them what you're going to tell them' too repetitive for advanced audiences?",
      "Which body pattern is most common in your field? Why?",
      "Can a takeaway be a question instead of a statement? When would that work?",
    ],
    productionBrief: {
      task: "Plan and deliver a 3-minute talk using preview, body, and takeaway. Name your body pattern before you start. Each main point must link back to the core message. Write your takeaway sentence first, and end with it.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 minutes (about 380-420 words)",
      successCriteria: [
        "Preview states both the core message and the main points.",
        "Body follows one named pattern consistently.",
        "Each main point ends with an explicit link back.",
        "Ending includes a takeaway that answers 'so what?', not only a summary.",
      ],
    },
    annotatedModel: {
      label: "Model ending (summary + takeaway)",
      text: "So, to bring this together. We've seen that remote exams reduce travel costs, that they can be made secure with the right software, and that most students in our survey preferred them for low-stakes tests. If you remember one thing, let it be this: the question isn't whether remote exams are good or bad, but which exams they're right for. Thank you.",
      annotations: [
        "'So, to bring this together' signals the end.",
        "'We've seen that... that... and that...' gives a brief summary of three points.",
        "'If you remember one thing, let it be this' introduces the takeaway.",
        "'the question isn't whether... but which...' reframes the issue memorably.",
        "'Thank you' closes cleanly without filler.",
      ],
    },
    pitfalls: [
      "Previewing points but not stating the core message.",
      "Mixing organising patterns so the audience loses expectations.",
      "Presenting six or more main points without grouping.",
      "Ending with 'That's all' or a summary with no takeaway.",
    ],
    checks: [
      { question: "What two jobs does a preview do?", answer: "It states the destination (core message) and the route (main points)." },
      { question: "Name three organising patterns for the body.", answer: "Problem-solution, chronological, comparison, thematic." },
      { question: "What is the mini-structure inside each main point?", answer: "State the point, support it, link it back to the core message." },
      { question: "What is the difference between a summary and a takeaway?", answer: "A summary restates points; a takeaway answers 'so what?' and tells the audience what to think, do, or remember." },
      { question: "What should you write first when planning a talk?", answer: "The takeaway sentence." },
    ],
    studyMinutes: 24,
  },

  "Signposting and slide talk-track": {
    lectureTitle: "Talking With Slides: Signposts, Transitions, and the Talk-Track",
    learningOutcomes: [
      "Introduce each slide with a purpose statement before explaining it.",
      "Use transitions that link the previous slide to the next.",
      "Avoid reading slide text aloud.",
      "Design minimal slides that support, not replace, speech.",
    ],
    whyItMatters:
      "When slides contain all the content, the audience reads instead of listening, and the speaker becomes unnecessary. A talk-track (what you say for each slide) makes you the main source of meaning and keeps attention on your message.",
    preTask:
      "Open any slide deck you have made. Count the words on your busiest slide. Would anyone need you to explain it?",
    input: {
      kind: "dialogue",
      title: "Rehearsal: from reading slides to talking with them",
      text: `Tutor: Okay, Freya, show us slides three and four, and talk us through them as you would in the presentation.
Student A (Freya): Slide three. "Causes of student stress. One: academic workload. Two: financial pressure. Three: social isolation. Four: uncertainty about the future." So, there are four causes of student stress: academic workload, financial pressure, social isolation, and uncertainty about the future. Slide four.
Tutor: Let me stop you there. What did the audience gain by listening to you, rather than just reading the slide?
Student A (Freya): Nothing, I suppose. I said exactly what was written.
Tutor: That's the most common problem with slides. Let's fix it in three ways. First, reduce the slide. What's the one thing you want them to see?
Student A (Freya): That financial pressure is the biggest cause. My survey showed that.
Tutor: Then perhaps the slide should just show that. A title like "Money worries come first", and maybe a simple bar chart with four bars, with financial pressure highlighted.
Student A (Freya): And the details go in what I say?
Tutor: Exactly. That's the talk-track. Second, introduce the slide's purpose before you explain it. Don't start with "Slide three". Start with why it's there.
Student A (Freya): Like, "So what's actually causing this stress? This next slide shows what our survey found."
Tutor: Good. That's a purpose statement. And third, transitions. How does slide three connect to slide four?
Student A (Freya): Slide four is about solutions for financial pressure.
Tutor: So your transition could link them. Try it.
Student A (Freya): "So if money is the biggest cause, the obvious question is what universities can do about it. That's what I'll look at next."
Tutor: Perfect. That sentence closes one slide and opens the next. Now let's hear slides three and four again with all three changes.
Student A (Freya): "So what's actually causing this stress? This next slide shows what our survey of a hundred and twenty students found. [click] As you can see, four causes came up, but one stands out clearly. Financial pressure was mentioned by almost seventy percent of students, nearly double the next cause, workload. Social isolation and uncertainty were lower, though still significant. So if money is the biggest cause, the obvious question is what universities can do about it. [click] And that brings me to solutions."
Student B (Jonah): That was so much better. I actually looked at you instead of the slide.
Tutor: And notice the timing. She introduced the purpose before clicking. So the audience knew what to look for when the slide appeared.
Student A (Freya): I didn't think about the timing of the click.
Tutor: It makes a big difference. Purpose, click, explain, transition.`,
    },
    genreMoves: [
      { move: "Diagnose slide-reading", signal: "What did the audience gain by listening to you?", purpose: "Shows that reading makes the speaker redundant." },
      { move: "Reduce the slide", signal: "What's the one thing you want them to see?", purpose: "Moves detail from slide to speech." },
      { move: "Purpose statement", signal: "This next slide shows what our survey found.", purpose: "Tells the audience what to look for." },
      { move: "Linking transition", signal: "So if money is the biggest cause, the obvious question is...", purpose: "Connects one slide to the next." },
      { move: "Timing routine", signal: "Purpose, click, explain, transition.", purpose: "Coordinates speech and visuals." },
    ],
    teach: [
      "Slides should show the key idea or evidence; the talk-track carries the explanation.",
      "Use assertion titles ('Money worries come first') instead of topic titles ('Causes of stress').",
      "Introduce the purpose of a slide before clicking: 'This next slide shows...'.",
      "Transitions should link content, not just announce the next slide: 'So if X, the next question is Y'.",
      "Follow the routine: purpose, click, explain, transition.",
    ],
    keyLanguage: [
      { phrase: "This next slide shows...", meaning: "Purpose statement before clicking.", academicUse: "Introducing a visual.", weakAlternative: "Slide four." },
      { phrase: "As you can see, one stands out clearly.", meaning: "Directs attention to the key feature.", academicUse: "Guiding interpretation of a slide.", weakAlternative: "(reading all bullet points aloud)" },
      { phrase: "So if X, the obvious question is...", meaning: "Logical transition between slides.", academicUse: "Connecting sections.", weakAlternative: "Okay, next slide." },
      { phrase: "That brings me to...", meaning: "Announces the next section.", academicUse: "Moving between main points.", weakAlternative: "Now another thing." },
      { phrase: "I won't go through every detail here, but the key point is...", meaning: "Manages dense slides.", academicUse: "Handling complex visuals.", weakAlternative: "Sorry, this slide has a lot of text..." },
    ],
    seminarPrompts: [
      "Are there situations where reading slide text aloud is helpful (e.g. accessibility)?",
      "What is an assertion title? Rewrite one of your own slide titles as an assertion.",
      "How many words should a slide have? Is there a useful rule?",
    ],
    productionBrief: {
      task: "Take three consecutive slides from a presentation you have made (or design three minimal ones). Write a talk-track for each with a purpose statement, explanation, and transition. Deliver the 2-minute sequence without reading any slide text aloud.",
      timeMinutes: 3,
      wordOrSpeakTarget: "2 minutes across 3 slides",
      successCriteria: [
        "Each slide is introduced with a purpose statement before it appears.",
        "No slide text is read aloud word-for-word.",
        "Each transition links content logically to the next slide.",
        "Slides use assertion titles and minimal text.",
      ],
    },
    annotatedModel: {
      label: "Model talk-track for two slides",
      text: "So how quickly is this changing? This next slide shows enrolment in online courses over the past decade. [click] What I'd like you to notice is the jump in 2020, when numbers almost tripled in a single year. Since then, they've fallen slightly but stayed well above the old level. So online learning hasn't gone away. Which raises an important question: are students learning as well online? [click] That's exactly what the next study tried to measure.",
      annotations: [
        "'So how quickly is this changing?' creates curiosity before the slide appears.",
        "'This next slide shows enrolment...' is the purpose statement before the click.",
        "'What I'd like you to notice is' directs attention to one feature.",
        "'So online learning hasn't gone away' interprets rather than reads.",
        "'Which raises an important question:...' is a content-based transition to the next slide.",
      ],
    },
    pitfalls: [
      "Reading bullet points aloud word for word.",
      "Clicking first and explaining afterwards, so the audience reads ahead.",
      "Saying 'Next slide' as the only transition.",
      "Filling slides with full sentences, which compete with your voice.",
    ],
    checks: [
      { question: "What is a talk-track?", answer: "What the speaker says for each slide, carrying the explanation that the slide does not show." },
      { question: "What is an assertion title?", answer: "A slide title that states the key message (e.g. 'Money worries come first') rather than just the topic." },
      { question: "What is the four-step routine for each slide?", answer: "Purpose, click, explain, transition." },
      { question: "Why introduce the slide's purpose before clicking?", answer: "So the audience knows what to look for when the slide appears." },
      { question: "Improve this transition: 'Okay, next slide.'", answer: "Example: So if cost is the main barrier, the next question is how universities can reduce it." },
    ],
    studyMinutes: 24,
  },

  "Describing visuals without reading them": {
    lectureTitle: "Interpreting Visuals Aloud: Guide the Eye, Explain the Meaning",
    learningOutcomes: [
      "Orient an audience to complex visuals quickly.",
      "Guide attention with directional language.",
      "Describe trends, comparisons, and anomalies using precise language.",
      "Move from description to interpretation and implication.",
    ],
    whyItMatters:
      "At C1 level, describing what a chart shows is not enough. Audiences expect you to select what matters, explain why, and connect it to your argument, so the visual supports your claim rather than becoming the presentation itself.",
    preTask:
      "Find a line graph with at least two lines. Write one sentence on what it shows, one on the most striking feature, and one on why that feature matters.",
    input: {
      kind: "dialogue",
      title: "Presentation coaching: a line graph on renewable energy",
      text: `Tutor: Ahmad, this is your key visual. Talk us through it.
Student A (Ahmad): Okay. This line graph shows energy sources in one country from 2000 to 2023. The blue line is coal, which was at about fifty percent in 2000, then forty-eight in 2002, forty-five in 2005, forty in 2008, then thirty-two in 2012...
Tutor: Let me stop you there. You're reading the line point by point. If we wanted that, we could just look. What's the story?
Student A (Ahmad): The story is that renewables overtook coal.
Tutor: Then lead with that. Try this sequence: orient us quickly, tell us where to look, describe the key feature, and then interpret.
Student A (Ahmad): Okay. "What you're looking at here is how one country's electricity has been generated over the last two decades. The blue line is coal, and the green is renewables. I'd like you to focus on where the two lines cross."
Tutor: Good. Use your hand or the pointer at that moment.
Student A (Ahmad): "Coal fell steadily from around half of all electricity in 2000 to under fifteen percent by 2023. Meanwhile, renewables rose slowly at first, then much more sharply after about 2012. And in 2019, for the first time, renewables generated more electricity than coal."
Tutor: Much clearer. Notice the language: "fell steadily", "rose slowly at first, then much more sharply". That describes the shape, not just numbers. Now, is there anything unusual in the graph?
Student A (Ahmad): Yes, there's a small rise in coal in 2021.
Tutor: That's an anomaly. Audiences notice those, so it's worth addressing.
Student A (Ahmad): "You might notice a small rise in coal in 2021. That was a temporary increase when gas prices spiked, and it reversed the following year."
Student B (Ella): That's helpful. I was going to ask about that.
Tutor: Exactly. Address it before someone asks. Now the most important part: what does it mean?
Student A (Ahmad): "What this suggests is that the shift to renewables isn't just a policy goal. It's already happened in this country, and faster than many predicted. The key question now is whether other countries with similar conditions can follow the same path."
Tutor: Excellent. That's interpretation and implication. How long did the whole thing take?
Student B (Ella): About fifty seconds. The first version would have taken two minutes and told us less.
Tutor: And at no point did Ahmad read the axis labels in full or list every data point. He selected. That's the C1 skill: deciding what matters and explaining it.`,
    },
    genreMoves: [
      { move: "Orient quickly", signal: "What you're looking at here is...", purpose: "Gives the topic, axes, and colours in one or two sentences." },
      { move: "Direct the eye", signal: "I'd like you to focus on where the two lines cross.", purpose: "Tells the audience exactly where to look." },
      { move: "Describe the shape", signal: "fell steadily... rose slowly at first, then much more sharply", purpose: "Captures trends rather than data points." },
      { move: "Address the anomaly", signal: "You might notice a small rise in 2021.", purpose: "Pre-empts questions about unusual data." },
      { move: "Interpret and imply", signal: "What this suggests is... The key question now is...", purpose: "Connects the visual to the argument." },
    ],
    teach: [
      "Orient in one or two sentences: topic, time frame, what the lines or bars represent.",
      "Direct attention explicitly: 'I'd like you to focus on...', 'Notice how...', 'If you look at the top right...'.",
      "Describe shape and direction with precise verbs and adverbs: rose sharply, fell steadily, levelled off, fluctuated, peaked at.",
      "Address anomalies before they become questions.",
      "End with interpretation (what it suggests) and implication (what follows for the argument).",
    ],
    keyLanguage: [
      { phrase: "What you're looking at here is...", meaning: "Quick orientation.", academicUse: "Introducing a complex visual.", weakAlternative: "This graph has x-axis years and y-axis percent..." },
      { phrase: "I'd like you to focus on...", meaning: "Directs attention.", academicUse: "Highlighting the key feature.", weakAlternative: "There are many lines here." },
      { phrase: "fell steadily / rose sharply / levelled off", meaning: "Describes trend shape.", academicUse: "Describing change over time.", weakAlternative: "It was 50, then 48, then 45..." },
      { phrase: "You might notice...", meaning: "Introduces an anomaly.", academicUse: "Pre-empting questions.", weakAlternative: "(ignoring the unusual point)" },
      { phrase: "The key question now is whether...", meaning: "States the implication.", academicUse: "Linking data to the wider argument.", weakAlternative: "So that's the graph." },
    ],
    seminarPrompts: [
      "Why might a speaker read data point by point? What does it suggest about their preparation?",
      "Is it always necessary to address anomalies? What if they are irrelevant to your point?",
      "How would you adapt this approach for a table with many rows?",
    ],
    productionBrief: {
      task: "Choose a line graph or complex bar chart related to your field. Present it in 60-75 seconds using orient, direct, describe shape, address anomaly, interpret. Use no more than three specific numbers.",
      timeMinutes: 2,
      wordOrSpeakTarget: "60-75 seconds (about 140-170 words)",
      successCriteria: [
        "Orientation completed in under 15 seconds.",
        "At least two precise trend verbs with adverbs.",
        "One anomaly or exception addressed.",
        "Ends with interpretation and an implication for the argument.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second visual commentary",
      text: "What you're looking at here is average rent and average student income in our city since 2015. The orange line is rent; the grey is income. I'd like you to focus on the gap between them. Income has risen only slightly, while rent has climbed sharply, especially since 2020. You might notice a brief dip in rent in 2021. That reflects the pandemic, when fewer students were in the city. What this suggests is that housing costs, not tuition, may now be the main financial pressure on students. The key question is whether universities should respond with more affordable housing.",
      annotations: [
        "'What you're looking at here is...' orients in one sentence with time frame.",
        "'I'd like you to focus on the gap' directs attention.",
        "'risen only slightly, while rent has climbed sharply' describes shape with contrast.",
        "'You might notice a brief dip in 2021' addresses the anomaly with a reason.",
        "'What this suggests is... The key question is whether...' moves to interpretation and implication.",
      ],
    },
    pitfalls: [
      "Reading every data point or axis label.",
      "Describing without interpreting.",
      "Ignoring an obvious anomaly that the audience will ask about.",
      "Using vague trend language ('it changed a lot').",
    ],
    checks: [
      { question: "What five steps does the lesson recommend for describing a visual?", answer: "Orient, direct attention, describe shape, address anomalies, interpret and imply." },
      { question: "Why was Ahmad's first attempt ineffective?", answer: "He read the data point by point instead of identifying the story." },
      { question: "Give three trend-shape expressions.", answer: "Examples: fell steadily, rose sharply, levelled off, fluctuated, peaked at." },
      { question: "Why address an anomaly before someone asks?", answer: "It shows control of the data and prevents distracting questions." },
      { question: "What is the difference between interpretation and implication?", answer: "Interpretation explains what the data suggests; implication explains what follows for the wider argument or question." },
    ],
    studyMinutes: 24,
  },

  "Voice: pace, pause, projection": {
    lectureTitle: "Using Your Voice: Pace, Pause, and Projection in the Room",
    learningOutcomes: [
      "Project your voice from breath support rather than throat strain.",
      "Use three types of pause: boundary, emphasis, and transition.",
      "Vary pace deliberately for different content.",
      "Avoid monotone delivery through pitch and volume variation.",
    ],
    whyItMatters:
      "In a real room, the back row needs to hear you, and everyone needs signals about what matters. Your voice provides emphasis, structure, and energy that slides cannot.",
    preTask:
      "Record yourself saying one sentence at normal volume, then as if speaking to someone ten metres away. Compare the recordings.",
    input: {
      kind: "lecture_transcript",
      title: "Workshop talk: three tools of the voice",
      text: `Lecturer: Let's talk about your voice, the most powerful presentation tool you have, and the one people practise least. I'll focus on three things: projection, pausing, and pace.

Projection first. Projection is not shouting. Shouting comes from the throat, and it sounds strained. Projection comes from breath. Put your hand on your stomach, just below your ribs. Breathe in so that your hand moves out, not your shoulders up. That's the breath you speak on. When you project, imagine you're speaking to the person in the back row, not the person in front of you. Your voice will naturally get fuller without getting harsher.

A quick check: at the start of a presentation in a new room, it's perfectly acceptable to ask, "Can everyone at the back hear me?" It shows awareness, and it's better than discovering ten minutes later that half the room has given up.

Second, pausing. I want to distinguish three types. The boundary pause is the short one between thought groups. We've practised that. The emphasis pause comes just before or just after something important. "The number of students affected was... [pause] ...over two thousand." That pause creates anticipation. And the transition pause is longer, perhaps two or three seconds, between major sections. It signals "one part is over; a new one is beginning". Many presenters are afraid of transition pauses, but audiences use them to process what they've just heard.

Third, pace. You've already worked on words per minute. In a presentation, the goal is not one constant pace, but variation. Slow down for things that matter: your core message, key numbers, definitions, and your final takeaway. You can speed up a little for background, familiar examples, or a quick list. That contrast is what makes the important parts stand out.

Underneath all three is variation. Monotone speech, where pitch and volume stay the same, is one of the biggest reasons audiences lose attention. You don't need to be theatrical. Small changes help: a slightly higher pitch for a question, a lower, slower voice for a serious point, a little more volume for your main message.

Let me demonstrate with one sentence, first in monotone: "Most students sleep less than they need, and it affects their grades." Now with variation: "Most students... [pause] ...sleep LESS than they need. And it AFFECTS their GRADES." Same words. Different impact.

Practice routine: take your presentation opening. Mark it with three symbols: a single slash for boundary pauses, a double slash for transition pauses, and an arrow for places to slow down. Rehearse it standing up, projecting to the far wall. Then record it from the back of an empty room, if you can, and listen.`,
    },
    genreMoves: [
      { move: "Frame the topic", signal: "the most powerful presentation tool... and the one people practise least", purpose: "Creates motivation." },
      { move: "Correct a misconception", signal: "Projection is not shouting.", purpose: "Clarifies technique." },
      { move: "Classify pauses", signal: "I want to distinguish three types.", purpose: "Gives precise tools." },
      { move: "Reframe pace", signal: "the goal is not one constant pace, but variation", purpose: "Shifts from speed to contrast." },
      { move: "Demonstrate and give routine", signal: "Let me demonstrate... Practice routine:", purpose: "Shows impact and gives practice steps." },
    ],
    teach: [
      "Project from breath support (abdomen expanding), aiming the voice at the back row; avoid throat strain.",
      "Boundary pauses (short) separate thought groups; emphasis pauses build anticipation; transition pauses (2-3 seconds) mark new sections.",
      "Vary pace: slow for core message, numbers, definitions, takeaway; slightly faster for background.",
      "Avoid monotone with small pitch and volume changes, not theatrical ones.",
      "Mark scripts or notes with symbols for pauses and slow sections, then rehearse standing and projecting.",
    ],
    keyLanguage: [
      { phrase: "Can everyone at the back hear me?", meaning: "Volume check.", academicUse: "Starting in a new room.", weakAlternative: "(continuing without checking)" },
      { phrase: "The number affected was... [pause] ...over two thousand.", meaning: "Emphasis pause before key data.", academicUse: "Highlighting statistics.", weakAlternative: "The number affected was over two thousand (rushed)." },
      { phrase: "[transition pause] So, let's turn to solutions.", meaning: "Longer pause marking a new section.", academicUse: "Moving between major parts.", weakAlternative: "Okay-so-solutions-now." },
      { phrase: "Let me say that again: ...", meaning: "Repeats and slows for key messages.", academicUse: "Reinforcing the core message.", weakAlternative: "(saying it once, quickly)" },
      { phrase: "And this is the crucial point.", meaning: "Verbal signal paired with slower pace.", academicUse: "Preparing the audience for emphasis.", weakAlternative: "And also..." },
    ],
    seminarPrompts: [
      "Which is harder for you: projecting, pausing, or varying pace? Why?",
      "Can pauses be too long? How would you know?",
      "How might vocal norms differ between cultures (e.g. volume, pitch range)?",
    ],
    productionBrief: {
      task: "Mark the first 60 seconds of a presentation with pause symbols (/ and //) and slow-down arrows. Deliver it standing, projecting to the far wall. Record it from a distance. Then deliver a second version with improvements based on the recording.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2 x 60 seconds",
      successCriteria: [
        "Voice is clearly audible from at least five metres.",
        "At least one emphasis pause and one transition pause used.",
        "Core message and one number delivered noticeably more slowly.",
        "Audible pitch variation (no extended monotone).",
      ],
    },
    annotatedModel: {
      label: "Marked opening (/ = boundary, // = transition, → = slow down)",
      text: "Every year, / students in this university / throw away / → more than forty tonnes of food. // That's roughly / the weight / of six elephants. / And the cause / isn't laziness. / → It's planning. // In the next eight minutes, / I'll show you / why students over-buy, / and three changes / that cut waste / → by almost half.",
      annotations: [
        "'→ more than forty tonnes of food' slows for the key number.",
        "'//' after the opening fact creates a transition pause to let it register.",
        "'the weight / of six elephants' uses boundary pauses for a vivid comparison.",
        "'→ It's planning' slows down for the core message.",
        "'→ by almost half' ends the preview on a slowed, emphasised result.",
      ],
    },
    pitfalls: [
      "Shouting from the throat, which strains the voice and sounds aggressive.",
      "Avoiding transition pauses, so sections blur together.",
      "Speaking at one constant speed, even if it's a good speed.",
      "Dropping volume at the ends of sentences.",
    ],
    checks: [
      { question: "Where should projection come from?", answer: "Breath support from the abdomen, not the throat." },
      { question: "Name the three types of pause.", answer: "Boundary, emphasis, and transition pauses." },
      { question: "What is the purpose of a transition pause?", answer: "To signal the end of one section and give the audience time to process before the next." },
      { question: "What content should be delivered more slowly?", answer: "The core message, key numbers, definitions, and the takeaway." },
      { question: "Why is monotone a problem?", answer: "Unvarying pitch and volume reduce attention and hide which points matter." },
    ],
    studyMinutes: 23,
  },

  "Persuasive mini-presentation (2-3 min)": {
    lectureTitle: "Persuading in Three Minutes: Problem, Solution, Benefit, Action",
    learningOutcomes: [
      "Structure a persuasive talk using a problem-solution-benefit-action sequence.",
      "Combine evidence with audience-focused appeals.",
      "Address one objection briefly.",
      "End with a specific call to action.",
    ],
    whyItMatters:
      "Persuasive presentations appear in project pitches, policy proposals, and funding requests. A tight sequence helps you move an audience from awareness to action in a short time without sounding like an advertisement.",
    preTask:
      "Think of one small change your university should make. Who would need to agree to it?",
    input: {
      kind: "lecture_transcript",
      title: "Student mini-presentation: free period products on campus",
      text: `Student A (Lucía): Here's a question. If you ran out of toilet paper in a university bathroom, would you expect to pay for more? [pause] Of course not. So why do we treat period products differently?

My proposal is simple: our university should provide free period products in all campus bathrooms. I'll explain the problem, the solution, what it would cost, and what I'm asking you to do.

Let's start with the problem. In a survey our student union ran last term, around one in five respondents said they had missed a class or left early because they didn't have period products with them. That's not a small inconvenience. It's lost learning time. And for students on tight budgets, buying these products every month is a real cost.

So what's the solution? Several universities in other countries already provide free products in bathrooms, usually through simple dispensers. Students take what they need, when they need it. No forms, no questions.

What would this mean for us? The benefit is straightforward: fewer missed classes, less stress, and a clear signal that the university takes student wellbeing seriously. And the cost is lower than you might think. Based on figures from a similar-sized university, the annual cost would be roughly the same as the budget for printing in the library.

Now, some of you might be thinking: won't people just take large amounts? It's a reasonable concern. But universities that have tried this report that after the first few weeks, usage settles at a stable level. People take what they need.

So here's what I'm asking. The student council votes on next year's welfare budget in three weeks. If you agree with this proposal, please sign the petition at the link on the screen, and tell your council representative. Two hundred signatures will put this on the agenda.

Thank you.

Tutor: Thank you, Lucía. Let's map that. What was the sequence?

Student B (Andrei): Attention with the toilet paper question, then the problem with the survey, then the solution, then benefits and cost, then an objection, then the action.

Tutor: Exactly. And the action was very specific: sign the petition, tell your representative, two hundred signatures, three weeks. Vague actions like "think about it" rarely persuade anyone to do anything.

Student C (Ngozi): I liked that she dealt with the "people will take too much" worry. I was thinking it.

Tutor: That's why it was there. One objection, handled briefly, makes the whole talk more credible.`,
    },
    genreMoves: [
      { move: "Attention", signal: "Here's a question... So why do we treat period products differently?", purpose: "Creates curiosity through comparison." },
      { move: "Problem with evidence", signal: "In a survey... around one in five respondents...", purpose: "Shows the need is real." },
      { move: "Solution", signal: "So what's the solution?", purpose: "Presents a concrete proposal." },
      { move: "Benefit and cost", signal: "The benefit is straightforward... And the cost is lower than you might think.", purpose: "Shows value and feasibility." },
      { move: "Objection and action", signal: "Some of you might be thinking... So here's what I'm asking.", purpose: "Removes doubt and asks for a specific step." },
    ],
    teach: [
      "Use a five-part persuasive sequence: attention, problem, solution, benefit (and cost), action.",
      "Support the problem with concrete evidence; persuasion without evidence sounds like opinion.",
      "Make cost or feasibility relatable through comparison ('roughly the same as the library printing budget').",
      "Handle one likely objection briefly. It increases credibility more than ignoring doubts.",
      "End with a specific, achievable call to action: who, what, when, how many.",
    ],
    keyLanguage: [
      { phrase: "My proposal is simple: ...", meaning: "States the proposal directly.", academicUse: "Persuasive openings.", weakAlternative: "Maybe the university could think about..." },
      { phrase: "That's not a small inconvenience. It's...", meaning: "Reframes the problem's importance.", academicUse: "Raising stakes with evidence.", weakAlternative: "This is a very very big problem." },
      { phrase: "The cost is lower than you might think.", meaning: "Pre-empts concern about feasibility.", academicUse: "Budget arguments.", weakAlternative: "It's not expensive, I think." },
      { phrase: "Some of you might be thinking: ...", meaning: "Introduces an objection.", academicUse: "Addressing doubts.", weakAlternative: "(ignoring objections)" },
      { phrase: "So here's what I'm asking: ...", meaning: "Introduces a specific call to action.", academicUse: "Closing a persuasive talk.", weakAlternative: "So, please think about it." },
    ],
    seminarPrompts: [
      "Lucía compared period products to toilet paper. Is this comparison fair? Why is it effective?",
      "Where is the line between persuasion and manipulation in a short talk?",
      "How would this talk change if the audience were university managers rather than students?",
    ],
    productionBrief: {
      task: "Deliver a 2-3 minute persuasive presentation proposing one change at your university or in your community. Follow the attention-problem-solution-benefit-action sequence, include one piece of evidence, handle one objection, and end with a specific call to action.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2-3 minutes (about 280-400 words)",
      successCriteria: [
        "Opening creates attention and leads directly to the proposal.",
        "Problem supported by at least one concrete piece of evidence.",
        "One objection acknowledged and answered briefly.",
        "Call to action is specific (who, what, when).",
      ],
    },
    annotatedModel: {
      label: "Model objection and call to action",
      text: "Now, some of you might be thinking: won't longer library hours cost too much in staff? It's a fair question. But the proposal only covers the four weeks before exams, and the university already pays for security staff overnight. So here's what I'm asking. Fill in the two-minute library survey that closes on Friday, and choose 'extended exam hours' as your top priority. If three hundred of us do that, the library committee has agreed to review it.",
      annotations: [
        "'some of you might be thinking:' introduces the objection in the audience's voice.",
        "'It's a fair question' acknowledges before answering.",
        "'only covers the four weeks... already pays for security' answers with specific limits.",
        "'So here's what I'm asking' signals the call to action.",
        "'Fill in the survey... closes on Friday... three hundred of us' specifies action, deadline, and target.",
      ],
    },
    pitfalls: [
      "Spending most of the time on the problem and rushing the solution and action.",
      "Using emotional appeal without evidence.",
      "Ignoring obvious objections.",
      "Ending with a vague request ('please consider this').",
    ],
    checks: [
      { question: "What is the five-part persuasive sequence?", answer: "Attention, problem, solution, benefit (and cost), action." },
      { question: "What evidence did Lucía use for the problem?", answer: "A student union survey showing about one in five had missed or left a class for lack of period products." },
      { question: "How did Lucía make the cost relatable?", answer: "She compared it to the library printing budget." },
      { question: "Why include one objection?", answer: "It anticipates doubts and makes the talk more credible." },
      { question: "What made Lucía's call to action effective?", answer: "It was specific: sign the petition, tell your representative, 200 signatures, within three weeks." },
    ],
    studyMinutes: 25,
  },

  "Teaching a concept to a peer": {
    lectureTitle: "Explaining to Teach: Making a Concept Stick for a Peer",
    learningOutcomes: [
      "Explain an academic concept using definition, example, and analogy.",
      "Check the listener's understanding during the explanation.",
      "Adjust explanation level based on the listener's response.",
      "Confirm learning with an application question.",
    ],
    whyItMatters:
      "Explaining a concept is one of the best tests of your own understanding. It is also a common academic task: tutoring, group work, and viva-style questions all require it.",
    preTask:
      "Choose one concept from your field that classmates often find confusing. Write a one-sentence definition without technical words.",
    input: {
      kind: "dialogue",
      title: "Peer tutoring: explaining 'opportunity cost'",
      text: `Student A (Riya): Okay, Sam, you said you're confused about opportunity cost. Before I start, what do you already know about it?
Student B (Sam): Only that it's in every economics exam, and the textbook definition doesn't make sense to me.
Riya: Fair enough. Let's start simply. Opportunity cost is what you give up when you choose one option over another. Specifically, it's the value of the best alternative you didn't choose.
Sam: Okay, but what does "value of the best alternative" actually mean?
Riya: Let me give you an example. Imagine you have a free Saturday afternoon. You could work a shift at the café and earn sixty pounds, or you could go to a friend's party. If you go to the party, the opportunity cost is the sixty pounds you could have earned.
Sam: So it's not the cost of the party, like the bus ticket?
Riya: Good question. The bus ticket is a direct cost. The opportunity cost is the next-best thing you sacrificed. In this case, the sixty pounds. Does that make sense so far?
Sam: Yes, I think so.
Riya: Can you put it in your own words?
Sam: It's... what you lose by not doing the other thing?
Riya: Nearly. The other best thing. That matters, because if you had five options, the opportunity cost is only the best one you gave up, not all of them added together.
Sam: Oh, that's what confused me. I thought you added them all up.
Riya: That's a really common mistake. Here's an analogy that might help. It's a bit like choosing one door out of several. Behind each door is something different. Once you go through one door, the opportunity cost is whatever was behind the best door you didn't open. Not all the doors.
Sam: Okay, that helps.
Riya: Now, why do economists care about this? Because it reminds us that every choice has a hidden cost, even if no money changes hands. A government that spends money on a new stadium can't spend that same money on hospitals. The opportunity cost of the stadium is the hospital.
Sam: So, opportunity cost is about trade-offs.
Riya: Exactly. That's a great way to summarise it. Let me check with a quick question. You decide to study for an exam instead of watching a film or going to the gym. You'd have preferred the gym over the film. What's the opportunity cost of studying?
Sam: The gym. Because it's the best alternative, not the film.
Riya: Perfect. You've got it.
Sam: That's so much clearer than the textbook.
Riya: The textbook definition is accurate, but it's written for reading. When you explain it, you need an example and a check.`,
    },
    genreMoves: [
      { move: "Activate prior knowledge", signal: "Before I start, what do you already know?", purpose: "Calibrates the explanation." },
      { move: "Plain definition", signal: "Opportunity cost is what you give up when...", purpose: "Starts simply before precision." },
      { move: "Concrete example", signal: "Imagine you have a free Saturday afternoon...", purpose: "Makes the concept usable." },
      { move: "Check and correct", signal: "Can you put it in your own words? ... Nearly.", purpose: "Finds and fixes misunderstanding." },
      { move: "Analogy, relevance, application check", signal: "It's a bit like... Why do economists care... What's the opportunity cost of studying?", purpose: "Deepens understanding and confirms learning." },
    ],
    teach: [
      "Start by asking what the listener already knows, then pitch the explanation at that level.",
      "Give a plain-language definition first, then a more precise one.",
      "Use a concrete, familiar example and, if needed, an analogy.",
      "Check understanding by asking the listener to rephrase, not by asking 'Do you understand?'.",
      "Finish with an application question that requires using the concept, not repeating it.",
    ],
    keyLanguage: [
      { phrase: "Before I start, what do you already know about...?", meaning: "Activates prior knowledge.", academicUse: "Beginning peer tutoring.", weakAlternative: "Okay, listen, I explain." },
      { phrase: "Let me give you an example.", meaning: "Moves from abstract to concrete.", academicUse: "Clarifying definitions.", weakAlternative: "It's like, you know, the thing..." },
      { phrase: "Can you put it in your own words?", meaning: "Checks understanding actively.", academicUse: "Testing comprehension.", weakAlternative: "Do you understand? Yes?" },
      { phrase: "That's a really common mistake.", meaning: "Normalises an error.", academicUse: "Correcting without embarrassing.", weakAlternative: "No, that's wrong." },
      { phrase: "Let me check with a quick question.", meaning: "Introduces an application check.", academicUse: "Confirming learning.", weakAlternative: "Okay, finished, you know it now." },
    ],
    seminarPrompts: [
      "Why is 'Do you understand?' a weak check question?",
      "When might an analogy confuse rather than help?",
      "Riya said the textbook is 'written for reading'. How does explaining in speech differ?",
    ],
    productionBrief: {
      task: "Teach a concept from your field to a partner from a different field in 2-3 minutes. Activate prior knowledge, define plainly, give an example, check with a rephrase request, correct if needed, and end with an application question.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2-3 minute interactive explanation",
      successCriteria: [
        "Begins by asking about prior knowledge.",
        "Uses a plain definition and a concrete example.",
        "Asks the partner to rephrase at least once.",
        "Ends with an application question the partner answers correctly.",
      ],
    },
    annotatedModel: {
      label: "Model explanation sequence (concept: confirmation bias)",
      text: "Have you heard the term confirmation bias? ... Okay, a little. Basically, it's our tendency to notice information that supports what we already believe and ignore information that doesn't. Let me give you an example. If you think a teacher dislikes you, you'll remember every time they didn't smile at you, and forget the times they praised you. Can you put that in your own words? ... Exactly, we look for proof of what we already think. Quick check: someone believes a diet works and only reads success stories online. Is that confirmation bias?",
      annotations: [
        "'Have you heard the term...?' activates prior knowledge.",
        "'Basically, it's our tendency to...' gives a plain definition.",
        "'If you think a teacher dislikes you...' uses a relatable example.",
        "'Can you put that in your own words?' checks actively.",
        "'Quick check: ... Is that confirmation bias?' requires application.",
      ],
    },
    pitfalls: [
      "Starting with the textbook definition and technical vocabulary.",
      "Asking 'Do you understand?' and accepting 'yes'.",
      "Giving several examples at once without checking.",
      "Finishing without an application question.",
    ],
    checks: [
      { question: "What did Riya do before explaining?", answer: "She asked what Sam already knew about the concept." },
      { question: "What was Sam's misunderstanding?", answer: "He thought opportunity cost was the sum of all alternatives, rather than only the best one given up." },
      { question: "Why is asking the listener to rephrase better than 'Do you understand?'", answer: "It reveals real understanding or misunderstanding instead of a polite 'yes'." },
      { question: "What analogy did Riya use?", answer: "Choosing one door out of several; the cost is what was behind the best door not opened." },
      { question: "What makes a good final check question?", answer: "It requires the listener to apply the concept to a new situation." },
    ],
    studyMinutes: 24,
  },

  "Q&A: answering clearly under pressure": {
    lectureTitle: "Handling Difficult Questions: Multi-Part, Hostile, and Off-Topic",
    learningOutcomes: [
      "Break down multi-part questions and answer each part.",
      "Respond calmly to challenging or hostile questions.",
      "Redirect off-topic questions politely.",
      "Use bridging to return to your core message.",
    ],
    whyItMatters:
      "Q&A sessions reveal how well you understand your topic. Difficult questions are where examiners and audiences form their strongest impressions. Calm, structured answers show expertise even when you cannot give a complete answer.",
    preTask:
      "Write the three hardest questions someone could ask about your next presentation.",
    input: {
      kind: "dialogue",
      title: "Q&A after a presentation on a four-day working week",
      text: `Tutor: Thank you, Daniela. Let's open the floor for questions.
Student B (Marek): Thanks. I have two questions. First, how did the companies in the trial measure productivity? And second, wouldn't this only work for office jobs?
Student A (Daniela): Thanks, Marek. Two good questions. Let me take them one at a time. On the first, how productivity was measured: each company chose its own measures, so it varied. Some used revenue, others used output, like the number of projects completed. That's actually one limitation of the trial, because it makes direct comparison harder.
On your second question, whether it only works for office jobs: the trial did include some non-office sectors, like healthcare and manufacturing, but they were a small minority. So you're right that the evidence is strongest for office work.
Student B (Marek): Okay, thanks.
Student C (Tess): I'm not convinced by any of this, honestly. Isn't this just a way for lazy people to work less?
Student A (Daniela): I can see why it might look that way. The key point, though, is that in the trial, employees weren't working less in terms of output. They were expected to deliver the same results in four days. So the question is really about efficiency rather than effort. Many of the companies reported that meetings became shorter and more focused.
Student C (Tess): But surely some people just took advantage.
Student A (Daniela): That's possible, and the trial wouldn't capture every individual case. What I can say is that, overall, most companies chose to continue after the trial ended, which suggests the results were acceptable to them.
Student D (Wei): This is slightly off-topic, but what do you think about universal basic income?
Student A (Daniela): That's an interesting topic, and it's related in some ways, because both are about how we organise work. But it's beyond what I've researched for this talk, so I don't want to give you a half-answer. I'd be happy to talk about it afterwards, though. What I can say is that both ideas raise the same underlying question: what do we expect from work in the future?
Tutor: Let's stop there. Let's look at what Daniela did. With Marek's two-part question?
Student B (Marek): She said "let me take them one at a time" and repeated each part before answering.
Tutor: And with Tess's challenge?
Student C (Tess): She didn't get defensive. She said "I can see why it might look that way" and then corrected the misunderstanding with evidence.
Tutor: Yes. And Wei's off-topic question?
Student D (Wei): She was honest that it was outside her research, but she still connected it back to her topic.
Tutor: That's called bridging. You acknowledge the question, then build a bridge back to your core message.`,
    },
    genreMoves: [
      { move: "Split a multi-part question", signal: "Let me take them one at a time. On the first, ...", purpose: "Organises the answer and ensures both parts are covered." },
      { move: "Acknowledge a limitation", signal: "That's actually one limitation of the trial...", purpose: "Shows honesty and builds credibility." },
      { move: "Defuse a hostile question", signal: "I can see why it might look that way. The key point, though, is...", purpose: "Stays calm and corrects with evidence." },
      { move: "Redirect off-topic", signal: "But it's beyond what I've researched for this talk...", purpose: "Declines politely without dismissing." },
      { move: "Bridge back", signal: "What I can say is that both ideas raise the same underlying question...", purpose: "Returns to the core message." },
    ],
    teach: [
      "For multi-part questions, signal the structure ('Let me take them one at a time'), then restate each part before answering it.",
      "For hostile questions, acknowledge the perception ('I can see why it might look that way'), then correct with evidence. Never mirror the hostility.",
      "For off-topic questions, acknowledge, explain the limit honestly, offer to discuss later, and bridge back to your topic.",
      "Use 'What I can say is...' to move from what you can't answer to what you can.",
      "Keep answers shorter than the presentation's main points. Q&A answers of 30-60 seconds are usually ideal.",
    ],
    keyLanguage: [
      { phrase: "Let me take them one at a time.", meaning: "Structures a multi-part answer.", academicUse: "Handling complex questions.", weakAlternative: "(answering only the second part)" },
      { phrase: "I can see why it might look that way.", meaning: "Acknowledges a hostile view calmly.", academicUse: "Defusing challenges.", weakAlternative: "No, you're wrong." },
      { phrase: "That's beyond what I've researched for this talk.", meaning: "Honestly sets a limit.", academicUse: "Handling off-topic questions.", weakAlternative: "I don't know. Next question." },
      { phrase: "What I can say is...", meaning: "Bridges from a gap to what you know.", academicUse: "Partial answers.", weakAlternative: "Umm, maybe, I'm not sure..." },
      { phrase: "I'd be happy to discuss that afterwards.", meaning: "Defers a question politely.", academicUse: "Managing time in Q&A.", weakAlternative: "We don't have time for that." },
    ],
    seminarPrompts: [
      "Was Tess's question legitimate even though it was phrased aggressively? How should presenters view hostile questions?",
      "When is it acceptable to refuse to answer a question?",
      "How can you prepare for difficult questions before a presentation?",
    ],
    productionBrief: {
      task: "Give a 90-second summary of a topic you know well. Then answer three questions from partners: one multi-part, one challenging or sceptical, and one off-topic. Use the appropriate strategy for each.",
      timeMinutes: 5,
      wordOrSpeakTarget: "90-second summary + 3 answers of 30-60 seconds",
      successCriteria: [
        "Multi-part question split explicitly and both parts answered.",
        "Sceptical question acknowledged calmly and answered with evidence.",
        "Off-topic question redirected with a bridge back to the topic.",
        "No answer longer than about 60 seconds.",
      ],
    },
    annotatedModel: {
      label: "Model answer to a sceptical question",
      text: "I can see why that might seem like a fair assumption. If online exams were easy to cheat in, the results wouldn't mean much. The key point, though, is that the universities in the study used question banks, so every student got a different version, and time limits were tight. What I can say is that the pass rates didn't rise compared with paper exams, which suggests cheating wasn't widespread. That said, I'd agree that it's an area that needs more research.",
      annotations: [
        "'I can see why that might seem like a fair assumption' acknowledges without agreeing.",
        "'If online exams were easy to cheat in...' restates the concern fairly.",
        "'The key point, though, is that...' pivots to evidence.",
        "'What I can say is that the pass rates didn't rise' gives a measurable indicator.",
        "'That said, I'd agree that... needs more research' ends with a concession that builds credibility.",
      ],
    },
    pitfalls: [
      "Answering only the part of a multi-part question you remember.",
      "Becoming defensive or sarcastic with a hostile questioner.",
      "Trying to answer off-topic questions with weak knowledge.",
      "Giving very long answers that take time from other questions.",
    ],
    checks: [
      { question: "How should you handle a two-part question?", answer: "Signal you'll take them one at a time, restate each part, and answer each in turn." },
      { question: "What phrase did Daniela use to defuse Tess's challenge?", answer: "'I can see why it might look that way.'" },
      { question: "What is bridging?", answer: "Acknowledging a question, then linking it back to your core message or topic." },
      { question: "How did Daniela handle the question about universal basic income?", answer: "She said it was beyond her research, offered to discuss it later, and connected it to her topic's underlying question." },
      { question: "What is a good length for a Q&A answer?", answer: "Usually about 30-60 seconds." },
    ],
    studyMinutes: 25,
  },

  "Polishing a presentation (content + delivery)": {
    lectureTitle: "From Draft to Polished: Cutting, Tightening, and Rehearsing",
    learningOutcomes: [
      "Identify content to cut without weakening the core message.",
      "Tighten language for spoken delivery.",
      "Use targeted rehearsal to fix delivery issues.",
      "Plan a final rehearsal schedule before a presentation.",
    ],
    whyItMatters:
      "Most first-draft presentations are too long, too dense, and under-rehearsed. Polishing turns a good talk into a confident one. The biggest gains usually come from cutting, not adding.",
    preTask:
      "Time your current presentation draft. How far over or under the time limit are you?",
    input: {
      kind: "dialogue",
      title: "Rehearsal feedback: polishing a five-minute talk",
      text: `Tutor: Okay, Kofi, that was your full rehearsal. How long was it?
Student A (Kofi): Seven minutes twenty. The limit is five.
Tutor: Right. So we need to cut about a third. That sounds painful, but it usually makes the talk better. Let's start with content. What's your core message?
Student A (Kofi): That bilingual education improves cognitive flexibility in children.
Tutor: Good. Now go through your sections. Which ones directly support that message?
Student A (Kofi): The introduction, the two studies, and the conclusion. But I also have a section on the history of bilingual education, and one on different types of bilingual programmes.
Tutor: How long is the history section?
Student A (Kofi): About a minute and a half.
Tutor: Does the audience need it to understand your message?
Student A (Kofi): Not really. I included it because I found it interesting.
Tutor: That's very common. Researchers love context. But if it doesn't serve the message, it's a candidate for cutting. Could you reduce it to one sentence?
Student A (Kofi): Maybe: "Bilingual schooling has existed for centuries, but research on its cognitive effects is more recent."
Tutor: Perfect. That saves over a minute. What about the programme types?
Student A (Kofi): I could keep one slide but only mention the type used in the studies.
Tutor: Good. Now language. You have some very long sentences. For example: "The results of the study, which was conducted with three hundred children aged between six and ten in four different schools, indicated a statistically significant improvement in task-switching ability." Try splitting it.
Student A (Kofi): "The study involved three hundred children, aged six to ten. And the results were clear. Bilingual children were significantly better at switching between tasks."
Student B (Ana): That's much easier to follow.
Tutor: Yes. Short sentences, with the key finding at the end. Now delivery. Ana, what did you notice?
Student B (Ana): He looked at his notes a lot during the second study. And he rushed the conclusion, probably because he knew he was over time.
Tutor: Good observations. Kofi, the notes issue usually means that section isn't rehearsed enough. Practise that section alone, three times, until you can do it with just keywords. And for the conclusion, once you've cut the content, you'll have time to slow down.
Student A (Kofi): How many full rehearsals should I do before the real thing?
Tutor: At least three full ones, timed. One standing up, in a room if possible. And one in front of someone. Then, the day before, just practise the opening and closing. Those are the parts people remember most, and the parts where nerves are strongest.
Student A (Kofi): Okay. Cut history, simplify programmes, shorten sentences, rehearse the second study, then three full run-throughs.
Tutor: Exactly. Send me the new version on Thursday.`,
    },
    genreMoves: [
      { move: "Measure the gap", signal: "How long was it? ... The limit is five.", purpose: "Quantifies the problem." },
      { move: "Test content against message", signal: "Which ones directly support that message?", purpose: "Identifies what to cut." },
      { move: "Compress, don't just delete", signal: "Could you reduce it to one sentence?", purpose: "Keeps context efficiently." },
      { move: "Tighten language", signal: "Try splitting it.", purpose: "Adapts written sentences for speech." },
      { move: "Targeted rehearsal plan", signal: "Practise that section alone, three times...", purpose: "Fixes delivery issues where they occur." },
    ],
    teach: [
      "Test every section with one question: does the audience need this to understand the core message?",
      "Compress interesting but non-essential content into one sentence instead of deleting it entirely.",
      "Split long written-style sentences into short spoken ones, with the key finding at the end.",
      "Where you look at notes most, you have rehearsed least. Practise weak sections separately.",
      "Rehearse at least three times fully and timed, including once standing and once with an audience. Practise the opening and closing again the day before.",
    ],
    keyLanguage: [
      { phrase: "Does the audience need this to understand...?", meaning: "Content-cutting test question.", academicUse: "Editing a presentation.", weakAlternative: "Everything is important, I'll keep it." },
      { phrase: "Could you reduce it to one sentence?", meaning: "Compression strategy.", academicUse: "Shortening context sections.", weakAlternative: "Delete everything." },
      { phrase: "And the results were clear.", meaning: "Short spoken sentence for emphasis.", academicUse: "Introducing findings.", weakAlternative: "The results of the study, which was conducted with..., indicated..." },
      { phrase: "What I noticed was...", meaning: "Introduces peer feedback.", academicUse: "Giving rehearsal feedback.", weakAlternative: "It was okay." },
      { phrase: "So my action points are: ...", meaning: "Summarises revision plan.", academicUse: "Ending a feedback session.", weakAlternative: "Okay, I'll try to fix it." },
    ],
    seminarPrompts: [
      "Why do researchers often include too much background in presentations?",
      "Is it ever better to speak faster rather than cut content? Why or why not?",
      "What kind of feedback is most useful in a rehearsal: content, language, or delivery?",
    ],
    productionBrief: {
      task: "Take a presentation draft (or an earlier talk) that runs over time. Cut it to the time limit using the 'audience needs this?' test, compress one section into a single sentence, split two long sentences, and deliver the polished version. Explain your three biggest changes in 45 seconds.",
      timeMinutes: 8,
      wordOrSpeakTarget: "Polished talk within time limit + 45-second revision summary",
      successCriteria: [
        "Final version finishes within the time limit without rushing.",
        "At least one section compressed into one sentence.",
        "At least two long sentences split for spoken delivery.",
        "Revision summary names three specific changes and their reasons.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second revision summary",
      text: "My first draft ran to six minutes forty, and the limit was four. I made three main changes. First, I cut my background section on the history of social media from one minute to one sentence, because the audience didn't need it to follow my argument. Second, I split my longest sentences. For example, my results sentence went from forty words to three short sentences. And third, I rehearsed my data section four times on its own, because that's where I'd been reading my notes. The final version was three minutes fifty.",
      annotations: [
        "'six minutes forty, and the limit was four' quantifies the problem.",
        "'from one minute to one sentence, because...' gives a change with a reason linked to the message.",
        "'from forty words to three short sentences' shows a measurable language change.",
        "'because that's where I'd been reading my notes' targets rehearsal at a diagnosed weakness.",
        "'The final version was three minutes fifty' confirms the result.",
      ],
    },
    pitfalls: [
      "Speaking faster instead of cutting content.",
      "Keeping sections because they were interesting to research.",
      "Rehearsing only the parts you already know well.",
      "Doing all rehearsals silently in your head.",
    ],
    checks: [
      { question: "What question should you ask about every section?", answer: "Does the audience need this to understand the core message?" },
      { question: "How did Kofi handle the history section?", answer: "He compressed it to one sentence instead of 90 seconds." },
      { question: "How should long written sentences be adapted?", answer: "Split them into short spoken sentences with the key finding at the end." },
      { question: "What does frequent note-checking in one section indicate?", answer: "That section has not been rehearsed enough." },
      { question: "What should you practise the day before?", answer: "The opening and closing." },
    ],
    studyMinutes: 25,
  },

  "Record, transcript, rubric self-score": {
    lectureTitle: "Presentation Self-Assessment: From Recording to Rubric Score",
    learningOutcomes: [
      "Record and transcribe a presentation for analysis.",
      "Apply a five-criterion presentation rubric with evidence.",
      "Identify the gap between intended and actual delivery.",
      "Prioritise revisions based on rubric weighting.",
    ],
    whyItMatters:
      "Presenters rarely see themselves as the audience does. A recording, a transcript, and a rubric together reveal what actually happened, so you can improve the features that carry the most marks.",
    preTask:
      "Predict your score (1-5) on content, structure, delivery, visuals, and language before watching your last presentation recording.",
    input: {
      kind: "dialogue",
      title: "Self-assessment tutorial: scoring a recorded presentation",
      text: `Tutor: Hiroshi, you recorded your four-minute presentation and made a transcript. Let's apply the course rubric. It has five criteria: content, structure, delivery, visuals, and language. Each is scored from one to five, and content and structure are weighted double. Before we start, what were your predictions?
Student A (Hiroshi): I predicted four for content, three for structure, two for delivery, four for visuals, and three for language.
Tutor: Interesting that you predicted delivery lowest. Let's check. Content first. The band five descriptor says: "clear core message, well-selected evidence, insightful interpretation." What does your transcript show?
Student A (Hiroshi): My core message is in the first thirty seconds: "Urban gardens improve community wellbeing." I used two studies, and I explained both. But my interpretation was quite short. I just said, "So gardens are good for communities."
Tutor: So?
Student A (Hiroshi): Probably a four, not a five. The interpretation needed more depth.
Tutor: Agreed. Structure?
Student A (Hiroshi): Looking at the transcript, I had a preview, three main points, and a summary. But I noticed something. I never linked my second point back to the core message. I just moved on.
Tutor: Good catch. What would that score?
Student A (Hiroshi): Maybe still a four, because the overall structure is clear. But it could be a five with clearer links.
Tutor: Fair. Now delivery. You predicted two. Watch this clip from minute two.
Student A (Hiroshi): Oh. Actually, I make eye contact more than I thought. And my pace is okay. The problem is that I say "and, umm" between every point. I counted eleven times in four minutes.
Tutor: So is it a two?
Student A (Hiroshi): No, more like a three. The eye contact and pace are fine, but the fillers between points pull it down.
Tutor: That's a much more accurate judgement. Visuals?
Student A (Hiroshi): Four. They were clear and simple, but I clicked before introducing each slide, so people read ahead.
Tutor: And language?
Student A (Hiroshi): The transcript shows good signposting, but I used "very" fifteen times. "Very important", "very good", "very interesting". So, three.
Tutor: Now let's calculate. Content and structure are double. So four plus four, doubled, is sixteen. Plus three, four, and three. That's twenty-six out of thirty-five.
Student A (Hiroshi): That's better than I expected.
Tutor: Now, what's the most valuable thing to fix?
Student A (Hiroshi): Since content is weighted double, improving interpretation would add two points. And replacing "and, umm" with transition pauses would help delivery.
Tutor: Exactly. Weighted criteria change your priorities. Fix what counts most first.`,
    },
    genreMoves: [
      { move: "Predict before evidence", signal: "Before we start, what were your predictions?", purpose: "Exposes bias in self-perception." },
      { move: "Read the descriptor", signal: "The band five descriptor says...", purpose: "Anchors judgement in criteria." },
      { move: "Cite transcript evidence", signal: "Looking at the transcript, I... never linked my second point back.", purpose: "Finds issues not noticed while speaking." },
      { move: "Revise the prediction", signal: "No, more like a three.", purpose: "Shows evidence-based adjustment." },
      { move: "Weight and prioritise", signal: "Content and structure are double... Fix what counts most first.", purpose: "Turns scores into strategic revision." },
    ],
    teach: [
      "Use three sources together: video (delivery, visuals), transcript (structure, language), and rubric (criteria).",
      "Predict scores first; comparing predictions with evidence reveals your self-assessment bias.",
      "Search transcripts for structural links, repeated words, and fillers between sections.",
      "Watch for patterns in delivery: eye contact, pace, and filler clusters at transitions.",
      "Use rubric weighting to prioritise: one band higher on a double-weighted criterion equals two bands elsewhere.",
    ],
    keyLanguage: [
      { phrase: "Looking at the transcript, I noticed...", meaning: "Introduces text-based evidence.", academicUse: "Self-assessment.", weakAlternative: "I think it was okay." },
      { phrase: "The descriptor for band X says...", meaning: "Refers to criteria.", academicUse: "Justifying a score.", weakAlternative: "Maybe four, I don't know." },
      { phrase: "That's pulled down by...", meaning: "Identifies what lowers a score.", academicUse: "Explaining a band decision.", weakAlternative: "It's not perfect." },
      { phrase: "It could be a five with...", meaning: "States what would raise the score.", academicUse: "Setting targets.", weakAlternative: "I need to be better." },
      { phrase: "Since X is weighted double, ...", meaning: "Uses weighting to prioritise.", academicUse: "Strategic revision planning.", weakAlternative: "I'll fix everything." },
    ],
    seminarPrompts: [
      "Why did Hiroshi underestimate his delivery score? What might cause that?",
      "What can a transcript show that a video cannot, and vice versa?",
      "How should rubric weighting affect the way you prepare a presentation from the start?",
    ],
    productionBrief: {
      task: "Record a 3-4 minute presentation. Transcribe it. Predict your rubric scores, then score each of the five criteria with evidence from the video or transcript. Calculate a weighted total and give a 90-second spoken report explaining your scores and your top two priorities.",
      timeMinutes: 20,
      wordOrSpeakTarget: "Recording + 90-second spoken self-score report",
      successCriteria: [
        "Predictions recorded before reviewing evidence.",
        "Each criterion scored with at least one specific piece of evidence.",
        "Weighted total calculated correctly.",
        "Top two priorities chosen with reference to weighting.",
      ],
    },
    annotatedModel: {
      label: "Model 90-second self-score report (excerpt)",
      text: "I predicted a total of about twenty, but the evidence put me at twenty-five out of thirty-five. My biggest surprise was structure. Looking at the transcript, I previewed three points but only delivered two clearly; the third merged into my conclusion. That's pulled my structure score down to a three. Since structure is weighted double, fixing it is my first priority: I'll add a clear transition, 'My third point is...', and a link back. My second priority is language, because I used 'basically' nine times.",
      annotations: [
        "'I predicted about twenty, but the evidence put me at twenty-five' compares prediction and evidence.",
        "'Looking at the transcript, I previewed three points but only delivered two' cites specific evidence.",
        "'That's pulled my structure score down to a three' explains the band decision.",
        "'Since structure is weighted double, fixing it is my first priority' uses weighting to prioritise.",
        "'I used basically nine times' gives a counted language issue for the second priority.",
      ],
    },
    pitfalls: [
      "Scoring from memory without reviewing the recording.",
      "Ignoring the transcript and missing structural gaps.",
      "Treating all criteria as equally important when they are weighted.",
      "Focusing only on weaknesses and not confirming strengths.",
    ],
    checks: [
      { question: "Name the five criteria in the course rubric.", answer: "Content, structure, delivery, visuals, language." },
      { question: "Which criteria were weighted double?", answer: "Content and structure." },
      { question: "What structural problem did the transcript reveal for Hiroshi?", answer: "He never linked his second point back to the core message." },
      { question: "Why did Hiroshi raise his delivery score from two to three?", answer: "The video showed good eye contact and pace; only fillers between points lowered it." },
      { question: "Calculate: content 3, structure 4 (both double), delivery 4, visuals 3, language 4.", answer: "(3+4)×2 = 14, + 4 + 3 + 4 = 25 out of 35." },
    ],
    studyMinutes: 26,
  },

  "Presentation exam: 3-4 minutes + one question": {
    lectureTitle: "Exam Briefing: A 3-4 Minute Presentation and One Question",
    learningOutcomes: [
      "Understand the format, timing, and criteria of the presentation exam.",
      "Plan a talk that fits 3-4 minutes with all core elements.",
      "Prepare for the follow-up question strategically.",
      "Manage nerves and timing on exam day.",
    ],
    whyItMatters:
      "The final exam combines everything from this course in a short window. Students who know the format and rehearse against it perform far more consistently than those who prepare content only.",
    preTask:
      "List the course skills you feel most and least confident about: openings, structure, signposting, visuals, voice, Q&A.",
    input: {
      kind: "lecture_transcript",
      title: "Final exam briefing",
      text: `Lecturer: Let's go through the presentation exam so there are no surprises.

You'll give a three-to-four-minute presentation on a topic you've chosen and had approved. You may use up to three slides and one small card with keywords. After your talk, the examiner will ask you one follow-up question, and you'll have up to one minute to answer it. The whole exam takes about six minutes per student.

The rubric is the one we've been using: content and structure, weighted double, then delivery, visuals, and language. There's also a separate mark for the follow-up answer, out of five.

Timing is strict. If you go under three minutes, you'll lose marks on content, because you won't have developed your points. If you go over four minutes, the examiner will stop you, and you'll lose your conclusion, which usually contains your takeaway. So rehearse until you finish between three minutes thirty and three minutes fifty. That gives you a safety margin.

Here's a structure that fits the time. Opening with hook, relevance, and preview: thirty seconds. Two main points, about seventy to eighty seconds each, including evidence and a link back. A brief acknowledgement of a limitation or counterpoint: twenty seconds. And a closing with summary and takeaway: twenty to thirty seconds. That's around three minutes forty.

With only three slides, plan carefully. One common approach is a title slide with your hook image or question, one evidence slide with a simple visual, and one takeaway slide. Remember: purpose statement before each click, and don't read the slides.

Now, the follow-up question. You won't know it in advance, but you can predict it. Examiners usually ask about one of three things: your evidence, "How reliable is that study?"; an implication, "What would this mean for...?"; or a limitation, "Does this apply in other contexts?". So prepare a short answer to one question of each type. Use the structure we practised: rephrase, short answer, support, limitation if needed, and check.

On the day itself, a few tips. Arrive early and check the room, the projector, and where you'll stand. Before you start, take one slow breath. Make eye contact with the examiner before your first word. And if you lose your place, glance at your card, pause, and continue. A two-second pause looks controlled. Apologising and restarting looks panicked.

Finally, remember that the examiner wants you to do well. They're looking for evidence of the skills we've practised. Show them a clear message, a clear structure, and a calm answer to their question.

Any questions? Yes?

Student A (Sana): Can we have a timer visible during the talk?

Lecturer: Yes, you can place your phone face up on the desk with a timer running, as long as it's on silent.`,
    },
    genreMoves: [
      { move: "Format overview", signal: "You'll give a three-to-four-minute presentation...", purpose: "Removes uncertainty about the task." },
      { move: "Criteria and timing rules", signal: "Timing is strict. If you go under... If you go over...", purpose: "Explains consequences clearly." },
      { move: "Recommended structure", signal: "Here's a structure that fits the time.", purpose: "Gives a time-budgeted plan." },
      { move: "Question prediction", signal: "Examiners usually ask about one of three things...", purpose: "Enables strategic preparation." },
      { move: "Exam-day tips and reassurance", signal: "On the day itself... the examiner wants you to do well.", purpose: "Reduces anxiety and gives practical steps." },
    ],
    teach: [
      "Target 3:30-3:50 to stay safely within the 3-4 minute window.",
      "Use a time budget: opening 30s, two points 70-80s each, limitation 20s, close 20-30s.",
      "With three slides: hook/title, evidence visual, takeaway. Introduce each with a purpose statement.",
      "Predict the follow-up question in three categories (evidence, implication, limitation) and prepare one answer for each.",
      "If you lose your place: glance, pause, continue. Avoid apologising and restarting.",
    ],
    keyLanguage: [
      { phrase: "This next slide shows the key evidence.", meaning: "Purpose statement for a limited slide set.", academicUse: "Introducing the central visual.", weakAlternative: "Next slide, there's a lot here." },
      { phrase: "Of course, this has limitations.", meaning: "Introduces a brief counterpoint.", academicUse: "Showing critical awareness.", weakAlternative: "(no limitation mentioned)" },
      { phrase: "So, if you remember one thing, ...", meaning: "Introduces the takeaway.", academicUse: "Closing the exam talk.", weakAlternative: "That's all, thank you." },
      { phrase: "So you're asking whether...", meaning: "Rephrases the examiner's question.", academicUse: "Starting the follow-up answer.", weakAlternative: "Umm... yes." },
      { phrase: "[pause] To continue, ...", meaning: "Recovery after losing your place.", academicUse: "Staying controlled under pressure.", weakAlternative: "Sorry, sorry, can I start again?" },
    ],
    seminarPrompts: [
      "Which follow-up question type (evidence, implication, limitation) worries you most? Why?",
      "Why might finishing early be penalised as much as running over?",
      "How can you make three slides do the work of ten?",
    ],
    productionBrief: {
      task: "Full exam simulation: deliver your 3-4 minute presentation with up to three slides and one keyword card, then answer one unseen follow-up question from a partner acting as examiner in under one minute. Record the whole simulation.",
      timeMinutes: 6,
      wordOrSpeakTarget: "3:30-3:50 talk + up to 60-second answer",
      successCriteria: [
        "Talk finishes between 3:30 and 3:50.",
        "Opening includes hook, relevance, and preview; close includes a takeaway.",
        "Each slide introduced with a purpose statement and not read aloud.",
        "Follow-up answer uses rephrase, short answer, support, and check.",
      ],
    },
    annotatedModel: {
      label: "Model follow-up answer (implication question)",
      text: "So you're asking what this would mean for universities in countries with less funding. The short answer is that the approach could still work, because the peer mentoring scheme I described is cheap: it mainly needs trained student volunteers, not new staff. In the study, the training took just six hours per mentor. Having said that, it does rely on having enough senior students with time to volunteer, which might be harder in some contexts. Does that answer your question?",
      annotations: [
        "'So you're asking what this would mean for...' rephrases an implication question.",
        "'The short answer is that the approach could still work' answers directly with a hedge.",
        "'it mainly needs trained student volunteers... six hours per mentor' supports with specific detail.",
        "'Having said that, it does rely on...' adds a limitation.",
        "'Does that answer your question?' closes the exchange within one minute.",
      ],
    },
    pitfalls: [
      "Preparing content without ever rehearsing against a timer.",
      "Putting too much on each of the three slides.",
      "Not preparing for the follow-up question at all.",
      "Apologising and restarting after losing your place.",
    ],
    checks: [
      { question: "What is the recommended finishing window?", answer: "Between 3 minutes 30 and 3 minutes 50 seconds." },
      { question: "What happens if you go over four minutes?", answer: "The examiner stops you, and you lose your conclusion and takeaway." },
      { question: "What are the three types of follow-up question examiners usually ask?", answer: "About evidence, implications, or limitations." },
      { question: "Suggest a three-slide plan.", answer: "Title/hook slide, one evidence visual, one takeaway slide." },
      { question: "What should you do if you lose your place?", answer: "Glance at your card, pause briefly, and continue without apologising." },
    ],
    studyMinutes: 26,
  },
};
