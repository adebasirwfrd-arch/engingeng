import type { SpeakingPackDraft } from "../speaking-packs";

export const ENG202_PACKS: Record<string, SpeakingPackDraft> = {
  "Outlining an issue and stating your position": {
    lectureTitle: "Framing the Issue Before You Take a Side",
    learningOutcomes: [
      "Outline an issue neutrally in two or three sentences.",
      "Present the main competing views fairly.",
      "State your own position clearly and signal it as yours.",
      "Preview the reasons you will develop.",
    ],
    whyItMatters:
      "In seminars, the first speaker on a topic often shapes the whole discussion. If you outline the issue fairly before stating your view, others see you as balanced and your position becomes more credible.",
    preTask:
      "Choose a current campus issue. Write one sentence for each side of the debate without using the word 'I'.",
    input: {
      kind: "dialogue",
      title: "Seminar: AI writing tools in coursework",
      text: `Tutor: This week's issue is whether students should be allowed to use AI writing tools for coursework. Amara, could you open by outlining the issue for us?
Student A (Amara): Sure. So, the issue is essentially about where we draw the line between support and doing the work for someone. AI tools can now produce whole paragraphs in seconds, and universities are trying to decide how to respond. On one side, some people argue the tools should be banned in assessed work, because they make it hard to judge what a student actually knows. On the other side, there's a view that banning them is unrealistic, and that students should instead learn to use them responsibly, since they'll use them at work anyway.
Tutor: Good, that's a clear, neutral outline. And where do you stand?
Student A (Amara): My position is that they should be allowed, but only for certain stages of writing. I'd argue that using AI for brainstorming or checking grammar is acceptable, whereas using it to draft the argument isn't. I want to make two points. First, the brainstorming stage isn't usually what's assessed. And second, if the student writes the argument themselves, the tutor can still see their thinking.
Tutor: Thank you. Notice how Amara separated the outline from her view. Peter, you look like you see it differently.
Student B (Peter): I do. Just to build on Amara's outline first, I think there's a third position she didn't mention, which is allowing everything but requiring students to declare how they used the tool. Personally, I'd support that third option. The main reason is that it's very hard to police the line between brainstorming and drafting. A declaration puts the responsibility on the student.
Student A (Amara): That's a fair addition. Although I'd question whether students would be honest in their declarations.
Student B (Peter): That's a risk, yes. But students already sign plagiarism declarations, and most of them take that seriously.
Tutor: Let me pause here. Can anyone tell me what Amara did before she gave her opinion?
Student C (Liya): She explained the background, why it's an issue now, and then she gave both sides without saying which one was right.
Tutor: Exactly. And what signal did she use to switch to her own view?
Student C (Liya): "My position is that..."
Tutor: Right. And Peter added "Personally, I'd support...". Both are clear switches. The listener knows where the outline ends and the argument begins. One more thing: Amara previewed her reasons, "I want to make two points". That tells us how long her turn will be and what to listen for.
Student B (Peter): So, outline, position, preview.
Tutor: That's the shape. Let's keep going. Liya, what's your position?`,
    },
    genreMoves: [
      { move: "Define the issue", signal: "The issue is essentially about...", purpose: "Names what is at stake." },
      { move: "Give context", signal: "...and universities are trying to decide how to respond.", purpose: "Explains why the issue matters now." },
      { move: "Present competing views", signal: "On one side, some people argue... On the other side, there's a view that...", purpose: "Shows balance before arguing." },
      { move: "Signal own position", signal: "My position is that... / Personally, I'd support...", purpose: "Marks the switch from outline to argument." },
      { move: "Preview reasons", signal: "I want to make two points.", purpose: "Prepares the listener for the structure." },
    ],
    teach: [
      "Use the shape outline, position, preview. Outlining first shows you understand the debate; the position and preview show you have a view and a plan.",
      "Keep the outline neutral. Attribute views to others ('some people argue', 'there's a view that') and avoid evaluative words until you switch to your position.",
      "Mark the switch clearly with 'My position is that...', 'Personally, I'd argue...', or 'Where I stand is...'.",
      "Qualified positions are often stronger than absolute ones. Amara allows AI 'only for certain stages', which invites a richer discussion.",
      "Building on someone's outline ('there's a third position she didn't mention') is a high-value contribution that shows listening.",
    ],
    keyLanguage: [
      { phrase: "The issue is essentially about...", meaning: "Identifies the core question.", academicUse: "Opening a seminar topic.", weakAlternative: "So, AI. It's a big topic." },
      { phrase: "On one side, some people argue that...", meaning: "Introduces a view attributed to others.", academicUse: "Presenting a debate neutrally.", weakAlternative: "Some people think stupid things like..." },
      { phrase: "There's also a view that...", meaning: "Introduces an alternative position.", academicUse: "Showing the range of opinion.", weakAlternative: "But other people say no." },
      { phrase: "My position is that...", meaning: "Signals your own stance.", academicUse: "Moving from outline to argument.", weakAlternative: "I think AI is good." },
      { phrase: "I want to make two points.", meaning: "Previews the structure of your turn.", academicUse: "Organising a longer contribution.", weakAlternative: "And I have some reasons, umm..." },
    ],
    seminarPrompts: [
      "Was Amara's outline truly neutral? Find any word that shows her opinion early.",
      "Is it always necessary to outline both sides? When could you skip straight to your position?",
      "Peter introduced a third position. Why are many issues presented as only two-sided?",
    ],
    productionBrief: {
      task: "Choose an issue: 'Should universities require a foreign language for all graduates?' or 'Should lectures be recorded by default?' Open the seminar: outline the issue and two competing views neutrally, state your position, and preview two reasons.",
      timeMinutes: 2,
      wordOrSpeakTarget: "90 seconds (about 180-210 words)",
      successCriteria: [
        "Outline is neutral, with views attributed to others.",
        "Clear switch signal to your own position.",
        "Position is specific (qualified if appropriate).",
        "Preview of two reasons at the end of the turn.",
      ],
    },
    annotatedModel: {
      label: "Model 90-second opening turn",
      text: "The issue is essentially whether recording lectures by default helps or harms learning. Many universities now have the technology, so the question is less about cost and more about effect. On one side, some argue that recordings support students with jobs, disabilities, or language difficulties. On the other, there's a view that recordings reduce attendance and discussion. My position is that lectures should be recorded by default, but recordings should be released a few days later. I want to make two points: first, about access, and second, about protecting live attendance.",
      annotations: [
        "'The issue is essentially whether...' frames the question precisely.",
        "'the question is less about cost and more about effect' narrows the focus with context.",
        "'some argue... there's a view that' attributes both sides neutrally.",
        "'My position is that... but recordings should be released a few days later' gives a qualified stance.",
        "'I want to make two points: first... second...' previews the structure.",
      ],
    },
    pitfalls: [
      "Giving your opinion in the first sentence, then struggling to present the other side fairly.",
      "Using loaded words in the outline ('the ridiculous idea that...').",
      "Never marking the switch, so listeners cannot tell outline from opinion.",
      "Previewing three reasons and then only developing one.",
    ],
    checks: [
      { question: "What three-part shape does the tutor highlight?", answer: "Outline, position, preview." },
      { question: "How do you keep an outline neutral?", answer: "Attribute views to others ('some argue', 'there's a view') and avoid evaluative words." },
      { question: "Which phrases did Amara and Peter use to switch to their own view?", answer: "'My position is that...' and 'Personally, I'd support...'." },
      { question: "What does 'I want to make two points' do for the listener?", answer: "It previews the length and structure of the turn so they know what to listen for." },
      { question: "What was Peter's contribution to the outline?", answer: "He added a third position: allow everything but require a declaration of use." },
    ],
    studyMinutes: 24,
  },

  "Putting forward a point with a warrant": {
    lectureTitle: "Claim, Warrant, Support: Making Your Point Hold Up",
    learningOutcomes: [
      "Distinguish a claim from the reasoning (warrant) that connects it to evidence.",
      "Make the warrant explicit in speech.",
      "Support a point with an example, data, or a source.",
      "Anticipate the obvious challenge to your warrant.",
    ],
    whyItMatters:
      "In seminars, a point without a warrant sounds like an assertion. When you explain why your evidence supports your claim, listeners can engage with your reasoning instead of simply disagreeing.",
    preTask:
      "Complete this sentence in two ways: 'Four-day school weeks improve learning because...'. Which reason is stronger, and why?",
    input: {
      kind: "dialogue",
      title: "Seminar: remote work and productivity",
      text: `Tutor: The reading this week was about remote work. I'd like each of you to put forward one point about whether remote work makes employees more productive. And I want to hear your reasoning, not just your view. Carlos?
Student A (Carlos): Okay. My point is that remote work generally increases productivity. The article mentions a study where employees working from home completed around thirteen percent more calls than office staff.
Tutor: That's a claim and some evidence. But how does the evidence support the claim? What's the link?
Student A (Carlos): Well, more calls means more work done.
Tutor: Right, and can you make that explicit, and say why it happened?
Student A (Carlos): Let me rephrase. My point is that remote work can increase productivity, at least for routine tasks. The study found that home workers completed about thirteen percent more calls. The reason this matters is that the extra calls came mainly from fewer breaks and fewer interruptions. So the evidence suggests that removing office distractions allows people to work more continuously.
Tutor: Much better. The warrant is "fewer distractions means more continuous work". Now we can actually discuss it. Ines?
Student B (Ines): I'd like to challenge that warrant, actually. Carlos's evidence is about call centres, where productivity is easy to count. But in creative or team-based jobs, interruptions aren't always negative. Sometimes a quick conversation at someone's desk solves a problem in two minutes that would take an hour by email.
Student A (Carlos): That's true. I said "routine tasks" for that reason.
Student B (Ines): Yes, you did, and that's fair. So my point would be this: remote work may reduce collaborative productivity. The article mentions that new employees working remotely received less informal feedback. That matters because informal feedback is how people learn the unwritten rules of a job. If they don't get it, they'll take longer to become fully productive.
Tutor: Good. Claim, evidence, and warrant. Ines, why did you use "may" rather than "does"?
Student B (Ines): Because the article only had one survey on that, so I didn't want to overstate it.
Tutor: Exactly right. Olu, can you see a way to bring the two points together?
Student C (Olu): I think so. It seems both points can be true. Remote work might help individual routine tasks but harm collaboration and learning. So the real question might be which tasks should be remote, not whether remote work is good or bad.
Tutor: That's a sophisticated move. You've used their warrants to reframe the question. Okay, so what's the difference between Carlos's first and second attempt?
Student B (Ines): The second one explained why the evidence proves the point. And he narrowed the claim.
Tutor: Yes. A warrant answers the question "so what?" about your evidence.`,
    },
    genreMoves: [
      { move: "Claim", signal: "My point is that remote work can increase productivity...", purpose: "States what you want the group to accept." },
      { move: "Evidence", signal: "The study found that...", purpose: "Provides support from a source." },
      { move: "Warrant", signal: "The reason this matters is that...", purpose: "Explains why the evidence supports the claim." },
      { move: "Challenge the warrant", signal: "I'd like to challenge that warrant, actually.", purpose: "Tests the reasoning, not just the conclusion." },
      { move: "Synthesis", signal: "It seems both points can be true... So the real question might be...", purpose: "Combines warrants to reframe the issue." },
    ],
    teach: [
      "A claim is what you want accepted; evidence is what you point to; the warrant is the reasoning that links them. Many learners skip the warrant because it feels obvious, but listeners need it.",
      "Signal the warrant explicitly: 'The reason this matters is that...', 'This suggests that... because...', 'What this shows is...'.",
      "Narrow claims to match evidence. Carlos's call-centre data supports 'routine tasks', not 'all jobs'.",
      "Use hedges (may, can, tends to) when evidence is limited. Ines chose 'may' because she had only one survey.",
      "The strongest challenges target the warrant. Ines accepts the data but questions whether the reasoning applies to other jobs.",
    ],
    keyLanguage: [
      { phrase: "My point is that...", meaning: "States a claim clearly.", academicUse: "Introducing a seminar contribution.", weakAlternative: "Remote work is good." },
      { phrase: "The reason this matters is that...", meaning: "Introduces the warrant.", academicUse: "Linking evidence to claim.", weakAlternative: "So yeah, it proves it." },
      { phrase: "What this suggests is...", meaning: "Interprets evidence tentatively.", academicUse: "Drawing a reasoned conclusion.", weakAlternative: "This 100% shows..." },
      { phrase: "I'd like to challenge that reasoning.", meaning: "Questions the logic of a point.", academicUse: "Critical engagement in seminars.", weakAlternative: "That's not true." },
      { phrase: "That may be true for..., but not necessarily for...", meaning: "Limits the scope of a warrant.", academicUse: "Testing generalisations.", weakAlternative: "Not always." },
    ],
    seminarPrompts: [
      "Find the warrant in Ines's point. Is it convincing? What evidence would make it stronger?",
      "Why do speakers often leave out warrants in conversation but need them in seminars?",
      "Olu reframed the question. Is reframing always helpful, or can it avoid taking a position?",
    ],
    productionBrief: {
      task: "Put forward one point on 'Should universities replace some exams with projects?' Your turn must include a claim, one piece of evidence (from experience or a source), an explicit warrant, and a hedge. Then respond to a partner's challenge to your warrant.",
      timeMinutes: 3,
      wordOrSpeakTarget: "60-second point + 60-second response",
      successCriteria: [
        "Claim is specific and appropriately narrow.",
        "Evidence is concrete (number, study, or detailed example).",
        "Warrant is explicitly signalled.",
        "Response to the challenge accepts or limits the scope rather than repeating the claim.",
      ],
    },
    annotatedModel: {
      label: "Model point with explicit warrant",
      text: "My point is that projects can assess some skills better than exams. In my statistics module last year, we analysed real data over four weeks instead of sitting a final exam. The reason this matters is that analysis in real jobs happens over days, with access to software and notes, not in two hours from memory. So a project may measure the skill employers actually need. That said, it probably works best for applied subjects rather than ones that require rapid recall.",
      annotations: [
        "'projects can assess some skills better' is a narrowed claim with a hedge ('can', 'some').",
        "'In my statistics module... over four weeks' gives concrete evidence.",
        "'The reason this matters is that' marks the warrant explicitly.",
        "'So a project may measure the skill employers actually need' draws the conclusion with a hedge.",
        "'That said, it probably works best for applied subjects' anticipates a challenge by limiting scope.",
      ],
    },
    pitfalls: [
      "Giving evidence and assuming the link is obvious.",
      "Making a broad claim ('always', 'all jobs') supported by narrow evidence.",
      "Responding to a challenge by repeating the claim louder.",
      "Using 'proves' when the evidence only suggests.",
    ],
    checks: [
      { question: "What is a warrant?", answer: "The reasoning that explains why the evidence supports the claim." },
      { question: "What was missing from Carlos's first attempt?", answer: "An explicit warrant; he also needed to narrow his claim to routine tasks." },
      { question: "Which part of Carlos's point does Ines challenge?", answer: "The warrant: she argues interruptions are not always negative in creative or team-based work." },
      { question: "Why does Ines use 'may'?", answer: "The evidence comes from only one survey, so she avoids overstating the claim." },
      { question: "Add a warrant: 'Students should sleep eight hours. A study showed better test scores.'", answer: "Example: The reason this matters is that sleep helps consolidate memories, so well-rested students recall more in exams." },
    ],
    studyMinutes: 25,
  },

  "Agreeing, disagreeing, and partial agreement": {
    lectureTitle: "Shades of Agreement: Positioning Precisely in Discussion",
    learningOutcomes: [
      "Choose agreement language that matches your real strength of view.",
      "Disagree with a specific part of a claim rather than the whole.",
      "Use partial agreement to build a more nuanced position.",
      "Support agreement or disagreement with a reason.",
    ],
    whyItMatters:
      "At B2, the challenge is not just being polite but being precise. 'I agree' and 'I disagree' are blunt tools. Seminar speakers who can say exactly how far they agree move discussions forward.",
    preTask:
      "Rank these from strongest to weakest agreement: 'I couldn't agree more', 'I suppose so', 'That's partly true', 'Absolutely'.",
    input: {
      kind: "dialogue",
      title: "Seminar: a tax on single-use plastic packaging",
      text: `Tutor: The proposal is a national tax on single-use plastic packaging, paid by manufacturers. Ji-woo, you've read the policy summary. What's your view?
Student A (Ji-woo): I'm broadly in favour. Taxes like this have worked before. When some countries introduced a small charge on plastic bags, usage dropped dramatically, sometimes by over eighty percent. So I think a packaging tax would push companies to find alternatives.
Student B (Felix): I'd go along with that to some extent. The bag charge clearly changed behaviour. But I'm not convinced the same thing would happen with packaging. With bags, the shopper makes the choice. With packaging, the shopper often has no alternative. If every brand of pasta comes in plastic, the tax just raises the price.
Student A (Ji-woo): That's a fair distinction. But wouldn't manufacturers change the packaging to avoid the tax? That's the point of taxing them rather than the customer.
Student B (Felix): Possibly, yes. I'm just not sure it would happen quickly. In the meantime, low-income families pay more.
Student C (Ruth): I completely agree with Felix on that last point. Any tax on everyday goods tends to hit poorer households hardest, because food takes up a bigger share of their budget. Where I'd differ slightly is that the government could use the tax revenue to offset that, for example by funding recycling or reducing other costs.
Student B (Felix): That's true in theory. In practice, I'd question whether the money would actually go there.
Tutor: Interesting. So where are we? Ji-woo, has your position changed?
Student A (Ji-woo): Partly. I still think the tax is a good idea in principle, but I accept that it needs some kind of protection for low-income households. I hadn't thought enough about that.
Student D (Sam): Can I come in? I think I disagree with the starting assumption a bit. Everyone's talking about plastic as the problem. But some alternatives, like glass or aluminium, actually have a bigger carbon footprint because they're heavier to transport. So I'm not sure a tax only on plastic is the right target.
Student C (Ruth): That's a really good point, and it's not one I'd considered. So you'd prefer a tax based on overall environmental impact?
Student D (Sam): Ideally, yes, although that would be harder to measure.
Tutor: Let me highlight something. Nobody simply said "I agree" or "I disagree". Felix agreed about the bags but disagreed about packaging. Ruth agreed with Felix on cost but differed on the solution. Sam questioned the assumption behind the whole proposal. That's what precise positioning looks like.
Student A (Ji-woo): So it's about saying exactly which part you agree with.
Tutor: Exactly. Name the part, then give your reason.`,
    },
    genreMoves: [
      { move: "Broad agreement", signal: "I'm broadly in favour.", purpose: "States general support with room for nuance." },
      { move: "Limited agreement", signal: "I'd go along with that to some extent. But...", purpose: "Accepts part and challenges part." },
      { move: "Targeted agreement", signal: "I completely agree with Felix on that last point.", purpose: "Names exactly which point you support." },
      { move: "Differ on a detail", signal: "Where I'd differ slightly is that...", purpose: "Disagrees precisely and softly." },
      { move: "Question an assumption", signal: "I think I disagree with the starting assumption a bit.", purpose: "Challenges the frame of the debate." },
    ],
    teach: [
      "Match language to strength: strong (I completely agree / I couldn't agree more), moderate (I'm broadly in favour / I'd go along with that), partial (to some extent / up to a point), weak or reluctant (I suppose so).",
      "Name the part you agree or disagree with: 'on that last point', 'about the bags', 'with the starting assumption'. Precision avoids misunderstanding.",
      "'Where I'd differ slightly is...' is a powerful B2 phrase. It accepts the overall direction while moving the discussion.",
      "Disagreeing with an assumption is a higher-level move. It changes the question rather than answering it.",
      "Always attach a reason. Agreement without a reason adds nothing new to a seminar.",
    ],
    keyLanguage: [
      { phrase: "I'd go along with that to some extent.", meaning: "Moderate, partial agreement.", academicUse: "Accepting a claim with reservations.", weakAlternative: "Yes, maybe." },
      { phrase: "I'm not convinced that...", meaning: "Polite but clear disagreement.", academicUse: "Questioning a prediction or claim.", weakAlternative: "No, that won't happen." },
      { phrase: "I completely agree with X on that last point.", meaning: "Strong agreement on a specific point.", academicUse: "Building alliances in discussion.", weakAlternative: "Me too." },
      { phrase: "Where I'd differ slightly is that...", meaning: "Small, precise disagreement.", academicUse: "Refining a shared position.", weakAlternative: "But I think different." },
      { phrase: "I'd question the assumption that...", meaning: "Challenges the premise.", academicUse: "Reframing a debate.", weakAlternative: "This whole topic is wrong." },
    ],
    seminarPrompts: [
      "Which student changed their position most during the discussion? What persuaded them?",
      "Sam challenged the assumption that plastic is the main problem. How did this change the discussion?",
      "Can partial agreement become a way to avoid committing to any view? How can you avoid this?",
    ],
    productionBrief: {
      task: "Listen to (or read) a partner's 30-second opinion on 'Universities should ban fast food on campus.' Respond in 60 seconds using one targeted agreement, one precise difference, and a reason for each. Then swap.",
      timeMinutes: 3,
      wordOrSpeakTarget: "60-second response per person",
      successCriteria: [
        "Names the specific part of the partner's point being addressed.",
        "Uses at least two different strengths of agreement or disagreement.",
        "Every agreement or disagreement has a reason.",
        "Ends with a clear statement of your overall position.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second response",
      text: "I'd go along with you to some extent. You're right that cheap fast food is easy to choose when you're busy, and I completely agree that campus food should support health. Where I'd differ slightly is on the ban itself. I'm not convinced it would change habits, because students could simply walk five minutes to the shops outside. I'd question the assumption that removing options is the only way. Making healthy food cheaper might work better. So overall, I support the goal, but not the method.",
      annotations: [
        "'I'd go along with you to some extent' signals partial agreement up front.",
        "'I completely agree that campus food should support health' targets one specific point.",
        "'Where I'd differ slightly is on the ban itself' names exactly where disagreement lies.",
        "'because students could simply walk five minutes' supports the disagreement with a reason.",
        "'I support the goal, but not the method' summarises the precise position.",
      ],
    },
    pitfalls: [
      "Using 'I agree' when you only partly agree, then contradicting yourself later.",
      "Disagreeing with a whole argument when you only object to one detail.",
      "Stacking softeners so much that your actual view disappears.",
      "Agreeing without adding a reason or new information.",
    ],
    checks: [
      { question: "Order these by strength: 'up to a point', 'I couldn't agree more', 'I'm broadly in favour'.", answer: "I couldn't agree more > I'm broadly in favour > up to a point." },
      { question: "Which part of Ji-woo's argument did Felix agree with, and which did he challenge?", answer: "He agreed bag charges changed behaviour but doubted packaging taxes would work the same way." },
      { question: "What does 'Where I'd differ slightly is...' allow a speaker to do?", answer: "Accept the general direction of a point while disagreeing precisely on one aspect." },
      { question: "What kind of disagreement did Sam make?", answer: "He questioned the underlying assumption that plastic is the right target." },
      { question: "Rewrite 'I disagree' to show you object only to the cost argument.", answer: "Example: I'm not convinced by the cost argument, although I agree with the rest." },
    ],
    studyMinutes: 24,
  },

  "Describing a process in a mini-presentation": {
    lectureTitle: "Mini-Presentation: Explaining How Something Works",
    learningOutcomes: [
      "Introduce a process and preview its stages.",
      "Use the passive and sequencers to describe stages objectively.",
      "Explain the purpose of key stages, not just their order.",
      "Close with a summary and invite a question.",
    ],
    whyItMatters:
      "Process presentations appear across disciplines: lab methods, policy cycles, manufacturing. Listeners need both the sequence and the logic behind it. A clear structure lets your audience follow without slides.",
    preTask:
      "Think of a process in your field. Can you name its stages in under 20 words?",
    input: {
      kind: "lecture_transcript",
      title: "Student mini-presentation: how academic peer review works",
      text: `Student A (Hannah): Good morning, everyone. In the next three minutes, I'm going to explain how academic peer review works, which is the process journals use to decide whether to publish a research article. I'll divide it into four main stages: submission, editorial screening, review, and decision.

So, let's start with submission. The process begins when a researcher sends their article to a journal through an online system. At this point, the article is usually anonymised, which means the authors' names are removed. This is done so that reviewers can judge the work without being influenced by who wrote it.

Moving on to the second stage, editorial screening. Once the article has been received, it's checked by an editor. The editor decides whether the article fits the journal's topic and meets basic quality standards. A surprising number of articles are rejected at this point, sometimes more than half, without being sent for review. This is known as a "desk rejection".

The third stage, and probably the most important, is the review itself. If the article passes screening, it's sent to two or three experts in the field. These reviewers read it carefully and write reports. They comment on whether the methods are sound, whether the conclusions are supported by the data, and whether the article adds something new. This stage typically takes between one and three months.

Finally, the decision. Based on the reviewers' reports, the editor makes one of four decisions: accept, minor revisions, major revisions, or reject. In practice, articles are rarely accepted immediately. Most are returned to the authors with revisions requested. The authors then revise the article and resubmit it, and it may go through another round of review.

So, to sum up, peer review moves through four stages: submission, screening, review, and decision, often with a revision loop at the end. The purpose of the whole process is to make sure published research has been checked by independent experts. It isn't perfect, but it's the main quality control system in academic publishing.

Thank you. I'm happy to take a question.

Tutor: Thank you, Hannah. That was very clear. Before questions, what did everyone notice about the structure?

Student B (Kenji): She told us the four stages at the start, and then she used them as headings. Also, she explained why each stage happens, not just what happens.

Tutor: Yes. And notice the passive: "it's checked by an editor", "it's sent to experts". That's typical when the process matters more than the people.`,
    },
    genreMoves: [
      { move: "Introduce and define", signal: "I'm going to explain how... which is the process...", purpose: "Names and defines the process." },
      { move: "Preview stages", signal: "I'll divide it into four main stages: ...", purpose: "Gives the audience a map." },
      { move: "Describe each stage", signal: "So, let's start with... Moving on to the second stage...", purpose: "Moves through the sequence with clear transitions." },
      { move: "Explain purpose", signal: "This is done so that...", purpose: "Shows the logic behind a step." },
      { move: "Summarise and invite questions", signal: "So, to sum up... I'm happy to take a question.", purpose: "Recaps and opens interaction." },
    ],
    teach: [
      "Preview the stages and then reuse the same stage names as headings. Repetition is a feature in speech, not a weakness.",
      "Use the passive for objective process description: 'the article is checked', 'reports are written'. Use active voice when the agent matters ('the editor decides').",
      "Explain purpose as well as sequence: 'This is done so that...', 'The aim of this stage is to...'.",
      "Add one surprising or concrete detail per stage (desk rejection, one to three months). It keeps the audience engaged.",
      "Close with a summary that repeats the stage names and states the overall purpose of the process.",
    ],
    keyLanguage: [
      { phrase: "I'll divide it into four main stages: ...", meaning: "Previews the structure.", academicUse: "Opening a process presentation.", weakAlternative: "There are some steps, I will tell you." },
      { phrase: "Moving on to the second stage, ...", meaning: "Transitions between stages.", academicUse: "Signposting progress in a talk.", weakAlternative: "And next, and next..." },
      { phrase: "Once X has been received, it's checked by...", meaning: "Passive sequence with a time clause.", academicUse: "Objective description of procedures.", weakAlternative: "After they get it, somebody checks." },
      { phrase: "This is done so that...", meaning: "Explains the purpose of a stage.", academicUse: "Justifying a procedural step.", weakAlternative: "Because, you know, it's better." },
      { phrase: "So, to sum up, the process moves through...", meaning: "Recaps all stages.", academicUse: "Concluding a process talk.", weakAlternative: "That's all, finish." },
    ],
    seminarPrompts: [
      "Hannah gave a surprising statistic about desk rejections. Why do details like this help listeners?",
      "When should a process presenter use 'I' or 'we' instead of the passive?",
      "How would this presentation change for an audience of non-academics?",
    ],
    productionBrief: {
      task: "Give a 2-3 minute mini-presentation on a process from your field or daily academic life (e.g. how a vaccine is tested, how a bill becomes law, how a survey is designed). Preview the stages, use passive forms, explain the purpose of at least two stages, and close with a summary.",
      timeMinutes: 3,
      wordOrSpeakTarget: "2-3 minutes (about 280-400 words)",
      successCriteria: [
        "Stages are previewed and reused as headings.",
        "At least three accurate passive forms.",
        "Purpose is explained for at least two stages.",
        "Closing summary repeats stage names and states overall purpose.",
      ],
    },
    annotatedModel: {
      label: "Model opening and one stage",
      text: "Today I'm going to explain how a new medicine is tested before it reaches patients. I'll divide the process into three phases of clinical trials. Let's start with phase one. In this phase, the medicine is given to a small group of healthy volunteers, usually fewer than a hundred. This is done so that researchers can check whether it's safe and find the right dose. Only if it passes this phase is it moved on to phase two, where it's tested on patients with the condition.",
      annotations: [
        "'Today I'm going to explain how...' introduces the process clearly.",
        "'I'll divide the process into three phases' previews the structure.",
        "'the medicine is given to a small group' uses the passive for objectivity.",
        "'This is done so that researchers can check...' explains purpose.",
        "'Only if it passes this phase is it moved on' links stages logically and transitions.",
      ],
    },
    pitfalls: [
      "Describing stages without explaining why they happen.",
      "Forgetting the preview, so the audience cannot tell how far through you are.",
      "Overusing 'and then' instead of varied transitions.",
      "Forming passives incorrectly ('it is check', 'it was send').",
    ],
    checks: [
      { question: "What are the four stages Hannah describes?", answer: "Submission, editorial screening, review, and decision." },
      { question: "Why does Hannah use the passive so often?", answer: "Because the process matters more than the people doing it, so the passive keeps the focus objective." },
      { question: "What phrase does she use to explain the purpose of anonymisation?", answer: "'This is done so that reviewers can judge the work without being influenced...'." },
      { question: "Correct: 'After the article receive, it check by an editor.'", answer: "After the article is received, it is checked by an editor." },
      { question: "What two things should a process conclusion include?", answer: "A recap of the stage names and a statement of the overall purpose." },
    ],
    studyMinutes: 25,
  },

  "Signposting language for short talks": {
    lectureTitle: "Signposts: Guiding Listeners Through a Short Talk",
    learningOutcomes: [
      "Use opening, transition, and closing signposts accurately.",
      "Signal relationships such as contrast, example, and digression.",
      "Recognise when too many signposts become clutter.",
      "Adapt signposts to a 2-3 minute talk.",
    ],
    whyItMatters:
      "Readers can see paragraph breaks; listeners cannot. Signposts are the spoken equivalent of headings and paragraphs. Without them, even well-organised content sounds like a list.",
    preTask:
      "Listen to any short online talk. Write down every phrase the speaker uses to move from one part to the next.",
    input: {
      kind: "dialogue",
      title: "Presentation practice: two versions of the same talk",
      text: `Tutor: I've asked Diego to give the same short talk twice. The topic is why international students experience culture shock. Listen to both versions and tell me which is easier to follow. Diego, version one, please.
Student A (Diego): Culture shock is common for international students. There are different stages. At first everything is exciting. Then people feel frustrated. Food is different. Communication is difficult. Some students feel lonely. Universities can help. Some have buddy programmes. Eventually most students adapt. Culture shock is normal.
Tutor: Thank you. Now version two.
Student A (Diego): Today I'd like to talk about culture shock among international students. I'll cover three things: what culture shock is, why it happens, and what universities can do about it.
Let's begin with a definition. Culture shock is the confusion and stress people feel when they move to an unfamiliar culture.
Moving on to why it happens. There are two main reasons. The first is everyday difference: food, routines, even how people queue. The second, and probably more important, is communication. For example, a student might not understand indirect requests from a tutor, so they miss important information.
That brings me to my final point: what universities can do. One effective approach is a buddy programme, where a local student is paired with a new arrival. This works because it gives students someone to ask the small questions they feel embarrassed to ask staff.
As a quick aside, I was in a buddy programme myself, and my buddy explained what "office hours" were. I had no idea.
Anyway, to return to the main point, buddy programmes reduce isolation in the first few months.
So, to sum up, culture shock is a normal reaction, it's mainly caused by everyday and communication differences, and simple support like buddy programmes can make a real difference. Thank you.
Tutor: Same information, same speaker. Which was easier to follow?
Student B (Zara): Definitely the second. In the first one, I didn't know which sentences were main points and which were examples. It sounded like a list.
Student C (Ivan): In the second one, he told us there would be three parts, so I could count them as he went.
Tutor: Exactly. Can you identify the signposts he used?
Student B (Zara): "I'll cover three things", "Let's begin with", "Moving on to", "That brings me to my final point", "So, to sum up".
Student C (Ivan): Also "As a quick aside" and "to return to the main point". That was for his personal story.
Tutor: Good. Those are digression signposts. They tell the audience "this is extra" and "now I'm back". And "the second, and probably more important" tells us which reason matters most.
Student A (Diego): The second version did take longer, though.
Tutor: About twenty seconds longer. But the audience will remember far more. One warning: don't overdo it. If every sentence has a signpost, it starts to feel mechanical. Use them at the boundaries between sections.`,
    },
    genreMoves: [
      { move: "Opening preview", signal: "I'll cover three things: ...", purpose: "Shows the structure in advance." },
      { move: "Section transition", signal: "Moving on to... / That brings me to my final point...", purpose: "Marks the boundary between parts." },
      { move: "Ranking signpost", signal: "The second, and probably more important, is...", purpose: "Shows relative importance." },
      { move: "Digression and return", signal: "As a quick aside... Anyway, to return to the main point...", purpose: "Frames extra material." },
      { move: "Closing summary", signal: "So, to sum up, ...", purpose: "Recaps all main points." },
    ],
    teach: [
      "Signposts fall into families: opening (I'd like to talk about...), preview (I'll cover...), transition (Moving on to...), ranking (more importantly...), example (For example...), digression (As an aside...), return (To return to...), and closing (To sum up...).",
      "Put signposts at section boundaries, not in every sentence. In a 2-3 minute talk, five to eight signposts is usually enough.",
      "Previews should be countable: 'three things', 'two reasons'. Then the audience can track progress.",
      "Ranking signposts ('probably more important') add evaluation, not just sequence.",
      "Frame personal stories as digressions so the audience knows they are supporting material, then return explicitly.",
    ],
    keyLanguage: [
      { phrase: "I'll cover three things: ..., ..., and ...", meaning: "Countable preview of structure.", academicUse: "Opening a short talk.", weakAlternative: "I will talk about many things." },
      { phrase: "Moving on to...", meaning: "Marks a new section.", academicUse: "Transition between main points.", weakAlternative: "Next one." },
      { phrase: "That brings me to my final point.", meaning: "Signals the last section.", academicUse: "Helping listeners prepare for the end.", weakAlternative: "And the last, umm..." },
      { phrase: "As a quick aside, ...", meaning: "Introduces a brief digression.", academicUse: "Adding a personal example or side note.", weakAlternative: "Oh, also, one time..." },
      { phrase: "So, to sum up, ...", meaning: "Introduces a summary.", academicUse: "Concluding a talk.", weakAlternative: "Okay, that's it, thanks." },
    ],
    seminarPrompts: [
      "Version one had the same facts. Why did listeners find it harder to process?",
      "Can signposts make a talk sound robotic? How could you vary them?",
      "Which signposts would be most useful in your own field's presentations?",
    ],
    productionBrief: {
      task: "Give a 2-minute talk on 'One challenge for first-year students and how to address it.' Include a countable preview, at least two section transitions, one ranking signpost, one digression with a return, and a closing summary.",
      timeMinutes: 3,
      wordOrSpeakTarget: "2 minutes (about 250-280 words)",
      successCriteria: [
        "Countable preview in the first 20 seconds.",
        "Clear transition signposts at every section boundary.",
        "One digression framed and closed explicitly.",
        "Summary recaps all previewed points.",
      ],
    },
    annotatedModel: {
      label: "Model signposted talk skeleton",
      text: "Today I'd like to talk about time management in the first year. I'll cover two things: why it's difficult and one strategy that helps. Let's begin with why it's difficult. The main reason is that university timetables have far fewer fixed hours than school... That brings me to my second point, the strategy. The most effective approach, in my experience, is weekly planning on Sunday evenings... As a quick aside, I tried daily planning first and it didn't work for me. Anyway, to return to the main point, weekly planning gives you an overview. So, to sum up, time management is hard because of unstructured timetables, and weekly planning is a simple fix.",
      annotations: [
        "'I'll cover two things: why... and one strategy' is a countable preview.",
        "'Let's begin with why it's difficult' reuses the preview wording as a heading.",
        "'That brings me to my second point' marks the boundary clearly.",
        "'As a quick aside... Anyway, to return to the main point' frames a digression.",
        "'So, to sum up' recaps both previewed points.",
      ],
    },
    pitfalls: [
      "Previewing three points and delivering two, which confuses the audience.",
      "Using 'next' or 'and then' for every transition.",
      "Adding signposts to every sentence, so the talk sounds mechanical.",
      "Telling a personal story without framing it, so listeners think it is a main point.",
    ],
    checks: [
      { question: "Why is a countable preview useful?", answer: "Listeners can track how far through the talk the speaker is." },
      { question: "Name the two signposts Diego used for his digression.", answer: "'As a quick aside' and 'Anyway, to return to the main point'." },
      { question: "What does 'the second, and probably more important' add?", answer: "It ranks the reasons, showing which matters most." },
      { question: "Where should signposts mainly appear?", answer: "At the boundaries between sections." },
      { question: "Replace 'Next one' with a better transition.", answer: "Examples: Moving on to... / That brings me to my next point... / Turning now to..." },
    ],
    studyMinutes: 23,
  },

  "Referring to a simple visual (chart/table)": {
    lectureTitle: "Talking About a Chart: Orient, Highlight, Interpret",
    learningOutcomes: [
      "Orient the audience to what a visual shows.",
      "Highlight the most important pattern rather than every number.",
      "Use comparison and approximation language accurately.",
      "Interpret what the data means for your argument.",
    ],
    whyItMatters:
      "Audiences can read numbers themselves. What they need from a speaker is direction: where to look and why it matters. Strong speakers spend more time interpreting than describing.",
    preTask:
      "Find any bar chart. In one sentence, say what it shows. In a second sentence, say the single most important thing it tells you.",
    input: {
      kind: "dialogue",
      title: "Presentation feedback: describing a bar chart on study hours",
      text: `Tutor: Nisha, could you show us your chart and talk us through it?
Student A (Nisha): Sure. So, this chart shows... umm, there's twelve hours, eighteen hours, nine hours, fifteen hours, twenty-two hours. And this is first year, second year, third year, and these are science and humanities.
Tutor: Okay. Pause there. Everyone, could you follow that?
Student B (Marcus): Not really. I heard a lot of numbers, but I didn't know what to look at.
Tutor: Let's try a three-step approach. First, orient us: what does the chart show, and what do the axes or colours mean? Second, highlight the key pattern, the one thing you want us to notice. Third, interpret: what does it mean? Try again.
Student A (Nisha): Okay. This bar chart shows average weekly independent study hours for students in science and humanities, across three years of a degree. The vertical axis shows hours per week, and the blue bars are science, the orange are humanities.
Tutor: Good. Now we know how to read it.
Student A (Nisha): The key thing to notice is the gap in the first year. As you can see here, science students study around twelve hours a week independently, while humanities students study almost twice as much, about twenty-two hours.
Student B (Marcus): Sorry, why is it so different?
Student A (Nisha): I'll come to that in a second. But first, notice what happens by the third year. The gap almost disappears. Both groups are at roughly eighteen hours.
Tutor: Excellent. Now interpret it.
Student A (Nisha): What this suggests is that the difference in the first year may be about how the courses are structured, rather than how hard students work. Science students have more lab hours and contact time in the first year, so they have less time for independent study. By the third year, both groups are doing dissertations, so their patterns become similar.
Student C (Rosa): That makes sense. So the chart isn't saying humanities students work harder.
Student A (Nisha): Exactly. It's about how the time is divided.
Tutor: Much better. Notice three things Nisha did. She oriented us before giving any numbers. She used approximations, "around twelve", "almost twice as much", "roughly eighteen", instead of exact figures for everything. And she pointed to specific parts: "as you can see here". Then she told us what it means. Marcus, compare the two versions.
Student B (Marcus): The first was just data. The second was a story with a point.
Tutor: That's it. Your audience can see the bars. They need you to explain them.`,
    },
    genreMoves: [
      { move: "Orient", signal: "This bar chart shows... The vertical axis shows...", purpose: "Tells the audience how to read the visual." },
      { move: "Highlight key pattern", signal: "The key thing to notice is...", purpose: "Directs attention to one finding." },
      { move: "Point and compare", signal: "As you can see here... while... almost twice as much", purpose: "Links speech to the visual and compares." },
      { move: "Show change", signal: "But first, notice what happens by the third year.", purpose: "Adds a second pattern over time." },
      { move: "Interpret", signal: "What this suggests is that...", purpose: "Explains the meaning of the data." },
    ],
    teach: [
      "Use the OHI routine: Orient (what it shows, axes, colours), Highlight (one or two key patterns), Interpret (what it means).",
      "Never start with numbers. Listeners need to know what the numbers represent first.",
      "Use approximations: around, roughly, just under, almost twice as much, about a third. They are easier to process in speech than exact figures.",
      "Point verbally and physically: 'As you can see here', 'If you look at the blue bars', 'This column shows'.",
      "Interpretation is the main value you add. Use hedged language: 'What this suggests is...', 'This may be because...'.",
    ],
    keyLanguage: [
      { phrase: "This chart shows... The vertical axis represents...", meaning: "Orients the audience.", academicUse: "Introducing any visual.", weakAlternative: "So, here, numbers..." },
      { phrase: "The key thing to notice is...", meaning: "Highlights the main pattern.", academicUse: "Directing audience attention.", weakAlternative: "There are many numbers." },
      { phrase: "almost twice as much / roughly a third", meaning: "Approximate comparison.", academicUse: "Making data easy to process orally.", weakAlternative: "22.37 versus 11.84" },
      { phrase: "As you can see here, ...", meaning: "Links speech to a specific part of the visual.", academicUse: "Pointing during a presentation.", weakAlternative: "This, this one." },
      { phrase: "What this suggests is that...", meaning: "Introduces interpretation.", academicUse: "Moving from data to meaning.", weakAlternative: "So, yeah, that's the chart." },
    ],
    seminarPrompts: [
      "Nisha's interpretation challenged an obvious assumption. Why is this valuable in a presentation?",
      "When might exact numbers be better than approximations?",
      "How should you handle a chart that contains far more data than you can discuss?",
    ],
    productionBrief: {
      task: "Use a simple chart or table (from a textbook, news article, or your own data). Present it in 90 seconds using Orient, Highlight, Interpret. Mention no more than four numbers, and use at least two approximations.",
      timeMinutes: 2,
      wordOrSpeakTarget: "90 seconds (about 180-200 words)",
      successCriteria: [
        "Orients the audience before mentioning any number.",
        "Highlights one or two key patterns only.",
        "Uses at least two approximation or comparison phrases.",
        "Ends with a hedged interpretation.",
      ],
    },
    annotatedModel: {
      label: "Model 90-second chart description",
      text: "This table shows how students in our department travel to campus, comparing 2019 and 2024. The left column lists transport types, and the two right columns show percentages. The key thing to notice is the rise in cycling. As you can see here, it went from around eight percent to just over twenty, so it more than doubled. At the same time, car use fell by roughly a third. What this suggests is that the new bike lanes built in 2021 may have changed behaviour, although we'd need more data to be sure.",
      annotations: [
        "'This table shows... comparing 2019 and 2024' orients by topic and time.",
        "'The left column lists... the two right columns show' explains how to read it.",
        "'The key thing to notice is the rise in cycling' highlights one pattern.",
        "'around eight percent to just over twenty... more than doubled' uses approximations.",
        "'What this suggests is... although we'd need more data' gives a hedged interpretation.",
      ],
    },
    pitfalls: [
      "Reading out every number in the chart.",
      "Starting with data before explaining what the chart shows.",
      "Describing the visual but never saying what it means.",
      "Using 'increase' and 'decrease' incorrectly as verbs and nouns ('it was increase').",
    ],
    checks: [
      { question: "What do the letters OHI stand for?", answer: "Orient, Highlight, Interpret." },
      { question: "Why was Nisha's first attempt hard to follow?", answer: "She gave numbers without explaining what they represented or which pattern mattered." },
      { question: "Give two approximation phrases from the lesson.", answer: "Examples: around twelve, almost twice as much, roughly eighteen, just over twenty." },
      { question: "What interpretation did Nisha offer for the first-year gap?", answer: "It reflects course structure (more lab and contact hours in science) rather than effort." },
      { question: "Rewrite: 'It's 31.2 percent and 15.8 percent.'", answer: "Example: It's roughly twice as high, at about thirty percent compared with sixteen." },
    ],
    studyMinutes: 24,
  },

  "Handling one follow-up question": {
    lectureTitle: "After the Talk: Answering a Follow-Up Question Well",
    learningOutcomes: [
      "Acknowledge and, if needed, clarify the question.",
      "Give a direct answer before adding detail.",
      "Handle questions you cannot fully answer honestly.",
      "Check that the answer satisfied the questioner.",
    ],
    whyItMatters:
      "Many presenters prepare the talk but not the questions. A calm, structured answer to one follow-up question can raise your overall impression more than a perfect talk.",
    preTask:
      "Think of a short talk you have given. What question did you hope nobody would ask? Why?",
    input: {
      kind: "dialogue",
      title: "Q&A after a short talk on urban cycling",
      text: `Tutor: Thank you, Yusuf. That was a clear talk on why cities should invest in cycling infrastructure. We have time for one question. Anyone?
Student B (Elif): Thanks, Yusuf. You mentioned that cities with protected bike lanes have fewer accidents. But isn't that just because those cities are richer, so everything is safer?
Student A (Yusuf): Thanks, Elif. That's a really good question. So, if I understand you correctly, you're asking whether the safety improvement comes from the bike lanes themselves or from other factors, like wealth.
Student B (Elif): Yes, exactly.
Student A (Yusuf): Okay. The short answer is that wealth probably does play a part, but it doesn't explain everything. The study I mentioned compared different areas within the same city, before and after new lanes were built. So the wealth of the city stayed the same, but accidents still fell on the streets with protected lanes. That suggests the lanes themselves made a difference.
Student B (Elif): Okay, that's interesting.
Student A (Yusuf): Having said that, you're right that it's only one study, and I'm not sure whether it would be the same in a city with very different traffic, like a city with lots of motorbikes. That's something I'd need to look into further.
Student B (Elif): That's fair.
Student A (Yusuf): Does that answer your question?
Student B (Elif): Yes, thanks.
Tutor: Let's look at what Yusuf did there, because it's a useful model. What was the first thing he did?
Student C (Paolo): He thanked her and said it was a good question.
Tutor: Yes, and then?
Student C (Paolo): He repeated the question in his own words. "If I understand you correctly..."
Tutor: Why is that useful?
Student C (Paolo): It checks he understood, and it gives him a few seconds to think. Also, everyone in the room hears the question clearly.
Tutor: Exactly. Then what?
Student B (Elif): He gave a short answer first. "Wealth probably plays a part, but it doesn't explain everything." Then he explained with the details of the study.
Tutor: Right. Answer first, then support. And the last part?
Student C (Paolo): He admitted the limitation, the motorbike thing. I thought that was brave.
Tutor: It's not just brave, it's credible. Audiences trust speakers who know the limits of their evidence. If he had claimed the study proved everything, Elif would probably have asked another question. And finally?
Student B (Elif): "Does that answer your question?"
Tutor: Yes. That closes the exchange politely and gives the questioner a chance to follow up. So the shape is: acknowledge, rephrase, short answer, support, limitation if needed, and check.`,
    },
    genreMoves: [
      { move: "Acknowledge", signal: "Thanks, Elif. That's a really good question.", purpose: "Shows respect and buys a moment." },
      { move: "Rephrase", signal: "So, if I understand you correctly, you're asking whether...", purpose: "Confirms the question and helps the audience." },
      { move: "Short answer", signal: "The short answer is that...", purpose: "Responds directly before elaborating." },
      { move: "Support", signal: "The study I mentioned compared...", purpose: "Backs up the answer with evidence." },
      { move: "Limitation and check", signal: "Having said that... Does that answer your question?", purpose: "Shows honesty and closes the exchange." },
    ],
    teach: [
      "Use the six-step shape: acknowledge, rephrase, short answer, support, limitation (if relevant), check.",
      "Rephrasing is the most useful move. It confirms meaning, gives thinking time, and ensures the whole audience hears the question.",
      "Give the direct answer first ('The short answer is...'). Long build-ups make listeners wonder if you are avoiding the question.",
      "Admitting a limitation increases credibility. Use 'Having said that...', 'That's something I'd need to look into further'.",
      "If you genuinely do not know, say so and offer what you can: 'I don't have that figure, but what I can say is...'.",
    ],
    keyLanguage: [
      { phrase: "So, if I understand you correctly, you're asking whether...", meaning: "Rephrases the question.", academicUse: "Checking and buying time in Q&A.", weakAlternative: "Umm, what? Okay..." },
      { phrase: "The short answer is that...", meaning: "Signals a direct response.", academicUse: "Answering before elaborating.", weakAlternative: "Well, it's complicated, there are many things..." },
      { phrase: "Having said that, ...", meaning: "Introduces a limitation or concession.", academicUse: "Showing balance after an answer.", weakAlternative: "But maybe I'm wrong, I don't know." },
      { phrase: "That's something I'd need to look into further.", meaning: "Honestly admits a gap.", academicUse: "Handling questions beyond your evidence.", weakAlternative: "I don't know." },
      { phrase: "Does that answer your question?", meaning: "Checks satisfaction and closes.", academicUse: "Ending a Q&A exchange.", weakAlternative: "Okay, next." },
    ],
    seminarPrompts: [
      "Elif's question challenged Yusuf's evidence. How might a less prepared speaker have reacted?",
      "Is 'That's a good question' overused? What could you say instead?",
      "When is it acceptable to say you do not know the answer?",
    ],
    productionBrief: {
      task: "Give a 60-second mini-talk on any topic you know well. Your partner asks one challenging follow-up question. Answer it in 45-60 seconds using the six-step shape.",
      timeMinutes: 3,
      wordOrSpeakTarget: "60-second talk + 45-60 second answer",
      successCriteria: [
        "Rephrases the question before answering.",
        "Gives a short, direct answer within the first 10 seconds of the response.",
        "Supports the answer with a reason or evidence.",
        "Ends with a check question; mentions a limitation if appropriate.",
      ],
    },
    annotatedModel: {
      label: "Model answer to a follow-up question",
      text: "Thanks, that's an important point. So you're asking whether students would actually use a quiet study room if it had no computers. The short answer is yes, I think most would. In our survey, about seventy percent of students said they mainly use their own laptops anyway. Having said that, the survey only included second-year students, so first-years might feel differently. That's something I'd like to check. Does that answer your question?",
      annotations: [
        "'Thanks, that's an important point' acknowledges the question with a fresh phrase.",
        "'So you're asking whether...' rephrases precisely.",
        "'The short answer is yes, I think most would' answers directly with a light hedge.",
        "'In our survey, about seventy percent...' gives support.",
        "'Having said that... Does that answer your question?' adds a limitation and closes.",
      ],
    },
    pitfalls: [
      "Starting a long explanation before giving any direct answer.",
      "Treating a challenging question as a personal attack.",
      "Bluffing an answer rather than admitting a limit.",
      "Forgetting to check whether the questioner is satisfied.",
    ],
    checks: [
      { question: "List the six steps for answering a follow-up question.", answer: "Acknowledge, rephrase, short answer, support, limitation (if needed), check." },
      { question: "Give three benefits of rephrasing the question.", answer: "It checks understanding, gives thinking time, and lets the whole audience hear the question." },
      { question: "How did Yusuf respond to the wealth argument?", answer: "He said wealth plays a part but the study compared areas within one city before and after lanes were built." },
      { question: "Why does admitting a limitation increase credibility?", answer: "It shows you understand your evidence and prevents further challenge on overclaiming." },
      { question: "What could you say if you don't know the answer at all?", answer: "Example: I don't have that information, but what I can say is... / That's something I'd need to look into further." },
    ],
    studyMinutes: 24,
  },

  "Seminar turn-taking and polite interruption": {
    lectureTitle: "Getting In, Holding On, Handing Over: Turn-Taking in Seminars",
    learningOutcomes: [
      "Enter a fast discussion using appropriate signals.",
      "Interrupt politely when necessary and briefly.",
      "Hold your turn when someone interrupts you.",
      "Bring quieter participants into the discussion.",
    ],
    whyItMatters:
      "Many international students have good ideas but struggle to find a gap in fast seminars. Turn-taking language gives you a way in, and inviting others shows leadership that tutors notice.",
    preTask:
      "In your last group discussion, how many times did you speak? What stopped you from speaking more?",
    input: {
      kind: "dialogue",
      title: "Seminar: should universities divest from fossil fuels?",
      text: `Tutor: The question today is whether universities should sell their investments in fossil fuel companies. Let's start. Who'd like to begin?
Student A (Oliver): I'll start. I think it's mostly symbolic. If a university sells its shares, someone else just buys them. The company doesn't lose anything. And universities need good returns to fund scholarships, and energy companies often pay high dividends, so selling could actually hurt students, and also there's the question of research funding, because a lot of engineering research is funded by those companies, and—
Student B (Mariam): Sorry to interrupt, Oliver, but can I just pick up on the symbolic point before we move on?
Student A (Oliver): Sure, go ahead.
Student B (Mariam): Thanks. I'd argue symbolic actions can matter. When many large institutions divest together, it sends a signal to governments and makes fossil fuel companies less socially acceptable. That can affect policy over time.
Student A (Oliver): Yes, but—
Student B (Mariam): If I could just finish this point. There's also evidence that some divested funds haven't lost money, because renewable energy has performed well recently.
Student A (Oliver): Okay, that's fair. But I still think the research funding point is important.
Tutor: Let's come back to that in a moment. Sunil, you've been quiet. What do you think?
Student C (Sunil): Umm, I had a thought about Oliver's research point, actually.
Tutor: Go ahead.
Student C (Sunil): Well, if fossil fuel companies fund research, there might be a conflict of interest. For example, would they fund research that shows their products are harmful? So maybe divestment is also about protecting research independence.
Student B (Mariam): That's a really interesting angle. I hadn't connected those two things.
Student D (Chloe): Could I come in here? Building on what Sunil said, some universities have rules that separate investment decisions from research funding. So they might keep the research partnerships but still divest.
Student A (Oliver): That's a good compromise, actually. Sunil, do you think that would solve the independence problem?
Student C (Sunil): Partly. It's still hard to criticise a company that funds your lab.
Tutor: Let's pause. What turn-taking moves did you notice?
Student D (Chloe): Mariam interrupted, but she apologised, used his name, and explained why: "pick up on the symbolic point".
Student C (Sunil): And when Oliver tried to interrupt her, she said "If I could just finish this point". She was polite but firm.
Tutor: Good. And Oliver?
Student B (Mariam): At the end he asked Sunil a direct question. He brought him in.
Tutor: Exactly. Getting in, holding on, and handing over. Oliver, what could you improve?
Student A (Oliver): My first turn was too long. I listed four points without pausing.
Tutor: Yes. Long turns make interruption necessary. Make one point, then pause.`,
    },
    genreMoves: [
      { move: "Polite interruption", signal: "Sorry to interrupt, Oliver, but can I just pick up on...", purpose: "Enters a turn with apology, name, and reason." },
      { move: "Holding the floor", signal: "If I could just finish this point.", purpose: "Keeps your turn when someone cuts in." },
      { move: "Inviting a quiet participant", signal: "Sunil, you've been quiet. What do you think?", purpose: "Distributes turns fairly." },
      { move: "Entering by building", signal: "Could I come in here? Building on what Sunil said...", purpose: "Joins by linking to the last speaker." },
      { move: "Handing over with a question", signal: "Sunil, do you think that would solve...?", purpose: "Passes the turn and deepens discussion." },
    ],
    teach: [
      "Polite interruption has three parts: a softener (Sorry to interrupt), the speaker's name, and a reason linked to their point (can I just pick up on...). Keep the interruption short.",
      "Holding the floor is legitimate. 'If I could just finish...' or 'Just one more thing...' keeps your turn without sounding aggressive.",
      "Entry is easier if you link to the previous speaker: 'Building on what X said...', 'Going back to X's point...'. Linked entries feel natural, not abrupt.",
      "Hand over by asking a specific person a specific question. This brings in quieter voices and shows collaboration.",
      "Keep turns short. One point per turn, then pause. Long turns force others to interrupt.",
    ],
    keyLanguage: [
      { phrase: "Sorry to interrupt, but can I just pick up on...?", meaning: "Polite interruption with a reason.", academicUse: "Responding to a point before the topic moves on.", weakAlternative: "Wait, wait, no." },
      { phrase: "If I could just finish this point...", meaning: "Holds the floor politely.", academicUse: "Completing your argument when interrupted.", weakAlternative: "Stop, I'm talking." },
      { phrase: "Could I come in here?", meaning: "Requests a turn.", academicUse: "Entering a fast discussion.", weakAlternative: "(waiting silently for a gap that never comes)" },
      { phrase: "Building on what X said, ...", meaning: "Links your turn to the previous one.", academicUse: "Natural entry and showing listening.", weakAlternative: "I want to say a different thing." },
      { phrase: "X, what's your take on this?", meaning: "Invites a specific person to speak.", academicUse: "Bringing in quiet participants.", weakAlternative: "Anyone? Anyone else?" },
    ],
    seminarPrompts: [
      "Was Mariam's interruption justified? When is it better to wait?",
      "Sunil only spoke when invited. How could he enter without being invited next time?",
      "How do turn-taking norms differ between cultures? How should international seminars handle this?",
    ],
    productionBrief: {
      task: "In groups of four, discuss 'Should universities charge higher fees for popular courses?' for 3 minutes. Each person must interrupt politely once, hold the floor once, enter by building on someone else's point, and invite a quieter person in.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3-minute discussion; each speaker 3+ turns",
      successCriteria: [
        "Interruption includes a softener, name, and reason.",
        "Holding-the-floor phrase used without raising voice.",
        "At least one entry links explicitly to a previous speaker.",
        "Every group member is invited in at least once.",
      ],
    },
    annotatedModel: {
      label: "Model turn sequence",
      text: "A: ...so higher fees for medicine would make sense because— B: Sorry to jump in, Lee, but could I just pick up on 'make sense'? Do you mean economically or fairly? A: Economically, mainly. If I could just finish: the demand is high, so— B: Of course, go on. A: —so prices could fund more places. C: Could I come in here? Building on Lee's point, more places might help, but only if the money is ring-fenced. Mina, what's your take?",
      annotations: [
        "'Sorry to jump in, Lee, but could I just pick up on' interrupts with softener, name, and specific focus.",
        "'If I could just finish' holds the floor calmly.",
        "'Of course, go on' shows graceful yielding.",
        "'Could I come in here? Building on Lee's point' is a linked entry.",
        "'Mina, what's your take?' hands over to a quieter participant.",
      ],
    },
    pitfalls: [
      "Waiting for a completely silent gap that never comes in a fast seminar.",
      "Interrupting without a reason, which sounds like simply wanting to talk.",
      "Holding the floor for a very long turn after saying 'If I could just finish'.",
      "Asking 'Anyone else?' instead of inviting a specific person.",
    ],
    checks: [
      { question: "What three parts make an interruption polite?", answer: "A softener (Sorry to interrupt), the speaker's name, and a reason linked to their point." },
      { question: "What phrase did Mariam use to hold the floor?", answer: "'If I could just finish this point.'" },
      { question: "How did Chloe enter the discussion?", answer: "'Could I come in here? Building on what Sunil said...'." },
      { question: "Why did the tutor say Oliver's first turn caused problems?", answer: "It was too long, with several points and no pause, so others had to interrupt." },
      { question: "Rewrite 'Anyone else?' to bring in a quiet classmate.", answer: "Example: Ana, what's your take on this?" },
    ],
    studyMinutes: 24,
  },

  "DET/TOEFL-style independent speaking templates": {
    lectureTitle: "Independent Speaking Frames: Structure You Can Trust Under Time",
    learningOutcomes: [
      "Use a flexible four-part frame for opinion and preference prompts.",
      "Fill the frame with specific, personal detail.",
      "Manage short preparation time effectively.",
      "Avoid sounding memorised or generic.",
    ],
    whyItMatters:
      "Computer-based tests give you short preparation and fixed timers. A frame removes the panic of 'how do I start?', so your attention goes to ideas and language. The risk is sounding robotic, so the frame must stay flexible.",
    preTask:
      "Answer in one sentence: 'Do you prefer studying alone or with others?' Then add one reason. Time yourself.",
    input: {
      kind: "lecture_transcript",
      title: "Mini-lecture: building flexible speaking frames",
      text: `Lecturer: Today we're working on independent speaking tasks. These are the prompts that ask for your opinion or preference, with no reading or listening first. For example: "Some people prefer to study in the morning, others at night. Which do you prefer and why?" You usually get around fifteen to twenty seconds to prepare and forty-five to sixty seconds to speak.

A lot of students download memorised templates from the internet. Raters hear these constantly, and they're trained to notice them. A sentence like "This is a very interesting and controversial question that many people have different views on" uses ten seconds and says nothing. So instead of a memorised template, I want you to use a frame: a structure with empty slots that you fill with your own content each time.

Here's the frame. Four slots. Slot one: your answer, in one sentence, with a short preview. "I prefer studying in the morning, mainly because of energy and fewer distractions." Slot two: reason one, plus a specific example. Slot three: reason two, shorter, or a contrast with the other option. Slot four: a one-sentence close that links back.

Let me model it. "I prefer studying in the morning, mainly because of my energy levels and fewer distractions. First, I'm much more focused before lunch. For example, last semester I wrote most of my essays between seven and ten a.m., and I usually finished a draft in half the time it took me in the evening. Second, the morning is quieter. My flatmates are asleep, and I don't get messages from friends. Studying at night, by contrast, I'm constantly checking my phone. So for me, mornings are simply more productive."

That's about forty-five seconds. Notice that the opening is short. No "this is an interesting question". Just the answer.

Now, preparation time. In fifteen seconds, you can't write sentences. Write the answer, two keywords for reasons, and one keyword for the example. For my model: "morning, energy, quiet, essays seven to ten".

The most important slot is the example. It's what makes your answer sound personal rather than memorised. Use numbers, times, places, names of courses. "Last semester, between seven and ten" is much more convincing than "for example, in the morning I can study well".

Finally, timing. If you finish slot three and have ten seconds left, use slot four. If you're running out of time after slot two, skip slot three and go straight to the close. A complete short answer always beats an unfinished long one.

One last point. Practise the frame with many different prompts, so it becomes automatic, but change the wording each time. The frame should be invisible to the listener.`,
    },
    genreMoves: [
      { move: "Direct answer + preview", signal: "I prefer..., mainly because of X and Y.", purpose: "Answers immediately and maps the response." },
      { move: "Reason 1 + specific example", signal: "First, ... For example, last semester...", purpose: "Delivers the strongest, most personal support." },
      { move: "Reason 2 or contrast", signal: "Second, ... by contrast, ...", purpose: "Adds breadth or compares the other option." },
      { move: "Linking close", signal: "So for me, ...", purpose: "Finishes cleanly within time." },
    ],
    teach: [
      "A frame has slots; a template has fixed sentences. Frames adapt to any prompt; templates sound memorised and waste time.",
      "Open with the answer in under five seconds. Skip generic openers like 'This is an interesting question'.",
      "The example slot carries the most weight. Use concrete details: times, places, numbers, course names.",
      "In 15 seconds of preparation, write four keywords: answer, reason 1, reason 2, example detail.",
      "Have a timing plan: if time is short, skip reason 2 and close. A complete answer scores better than an unfinished one.",
    ],
    keyLanguage: [
      { phrase: "I prefer..., mainly because of X and Y.", meaning: "Direct answer with a preview.", academicUse: "Opening a preference response.", weakAlternative: "This is a very interesting and controversial question." },
      { phrase: "For example, last semester I...", meaning: "Introduces a specific personal example.", academicUse: "Making support concrete and credible.", weakAlternative: "For example, it is good for many people." },
      { phrase: "By contrast, when I..., I...", meaning: "Contrasts with the other option.", academicUse: "Strengthening a preference by comparison.", weakAlternative: "The other one is bad." },
      { phrase: "That's why I find... more effective.", meaning: "Links reason to conclusion.", academicUse: "Closing a reason.", weakAlternative: "So, yes, good." },
      { phrase: "So for me, ...", meaning: "Short, personal close.", academicUse: "Ending the response within time.", weakAlternative: "In conclusion, as I said before, in my opinion..." },
    ],
    seminarPrompts: [
      "Why might raters penalise memorised openers even when the grammar is perfect?",
      "Is it acceptable to invent an example in a speaking test? What are the risks?",
      "How could you vary the wording of the frame so it does not sound repetitive across several tasks?",
    ],
    productionBrief: {
      task: "Answer three prompts using the frame, with 15 seconds' preparation and 45 seconds' speaking each: (1) 'Is it better to take notes by hand or on a laptop?' (2) 'Should students have part-time jobs?' (3) 'Do you prefer online or in-person classes?' Vary your wording each time.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 x (15s prep + 45s speak)",
      successCriteria: [
        "Answer stated within the first five seconds.",
        "Each response includes at least one specific, concrete example.",
        "Wording of opening and closing differs across the three responses.",
        "All three responses finish with a complete close before the timer.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second response (prompt: handwriting vs laptop)",
      text: "I'd say handwriting is better for most lectures, mainly because it helps me remember and keeps me off the internet. When I write by hand, I can't copy every word, so I have to summarise. For instance, in my economics class this term, I handwrote my notes and remembered the key models much better in the quiz. Also, with a laptop, I'm tempted to check email. Typing does have one advantage, speed, but for understanding, I'd choose paper. So for me, handwriting wins.",
      annotations: [
        "'I'd say handwriting is better..., mainly because...' answers and previews in one sentence.",
        "'I have to summarise' explains the reason with a mechanism.",
        "'in my economics class this term... in the quiz' is a specific, credible example.",
        "'Typing does have one advantage, speed' acknowledges the other side briefly.",
        "'So for me, handwriting wins' closes in under three seconds with varied wording.",
      ],
    },
    pitfalls: [
      "Using a memorised opener that wastes 10 seconds and signals a template.",
      "Giving examples that are general statements ('it is good for students').",
      "Writing full sentences during preparation and reading them.",
      "Running out of time mid-reason instead of skipping to the close.",
    ],
    checks: [
      { question: "What is the difference between a frame and a template?", answer: "A frame is a structure with slots for your own content; a template is fixed wording that sounds memorised." },
      { question: "Name the four slots of the frame.", answer: "Answer + preview, reason 1 + example, reason 2 or contrast, linking close." },
      { question: "Why is the example slot the most important?", answer: "Concrete details make the answer sound personal and credible rather than memorised." },
      { question: "What should you do if time is short after reason 1?", answer: "Skip reason 2 and go straight to a one-sentence close." },
      { question: "Rewrite this opener: 'This is a very interesting question that many people discuss.'", answer: "Example: I prefer in-person classes, mainly because of discussion and focus." },
    ],
    studyMinutes: 24,
  },

  "Listen-then-speak: note capture to oral summary": {
    lectureTitle: "From Notes to Talk: Turning a Lecture Extract into an Oral Summary",
    learningOutcomes: [
      "Capture key ideas from a short lecture with abbreviated notes.",
      "Identify the main point and supporting points while listening.",
      "Convert notes into a fluent oral summary.",
      "Report the lecturer's ideas accurately with reporting verbs.",
    ],
    whyItMatters:
      "Integrated tasks and seminars often require you to speak about something you have just heard. Good notes are the bridge. If your notes capture structure as well as content, your summary almost organises itself.",
    preTask:
      "Write the abbreviations you already use for 'because', 'increase', 'for example', and 'therefore'.",
    input: {
      kind: "dialogue",
      title: "Tutorial: from a lecture extract on the 'spacing effect' to a summary",
      text: `Tutor: I'm going to read a short lecture extract. Take notes, then Leila will summarise it aloud. Ready?

"Today I want to introduce the spacing effect. The spacing effect is the finding that we remember information better when study sessions are spread out over time, rather than crammed into one session. It was first described over a century ago, and it's one of the most reliable findings in memory research.

Why does it work? One explanation is that when we return to material after a gap, we have partly forgotten it. Having to retrieve it again strengthens the memory. So, ironically, a little forgetting helps learning.

For example, in one study, students who studied vocabulary in three short sessions over a week remembered significantly more a month later than students who studied for the same total time in one session.

However, students rarely use spacing. Cramming feels more effective, because information seems familiar immediately afterwards. But that familiarity fades quickly. So the practical message is: plan short reviews over days or weeks, not one long session before the exam."

Tutor: Okay. Leila, can you show us your notes first?
Student A (Leila): Sure. I wrote: "Spacing effect = remember better if study spread out, not cram. Old + reliable. Why? gap → partly forget → retrieve → stronger. 'little forgetting helps'. Ex: vocab, 3 short sessions/1 wk > 1 session, test 1 month later. BUT students cram, feels good, familiarity fades. Message: short reviews over days/wks."
Tutor: Excellent notes. What did you do well?
Student B (Tomás): She used arrows for the cause chain and "greater than" for the comparison. And she wrote "BUT" in capitals for the contrast.
Tutor: Right. She captured the structure, not just words. Leila, now summarise it in about a minute. Don't read the notes word for word.
Student A (Leila): Okay. The lecturer introduced the spacing effect, which is the finding that people remember information better when they spread their study over time instead of cramming. She explained that this works because after a gap, we partly forget the material, and having to retrieve it again makes the memory stronger. She described this as a little forgetting actually helping learning. To illustrate this, she mentioned a study where students who studied vocabulary in three short sessions over a week remembered much more a month later than students who studied in one session. However, she pointed out that most students still cram, because it feels effective in the short term, even though that feeling fades. Her main recommendation was to plan short review sessions over days or weeks.
Tutor: Very good. What helped?
Student C (Hye-jin): She followed the lecture's order: definition, explanation, example, problem, recommendation. And she used reporting verbs: introduced, explained, described, mentioned, pointed out.
Tutor: Exactly. And she turned the abbreviations back into full, natural sentences. That's the skill.`,
    },
    genreMoves: [
      { move: "Report the main concept", signal: "The lecturer introduced X, which is...", purpose: "Opens with the central idea and definition." },
      { move: "Report the explanation", signal: "She explained that this works because...", purpose: "Conveys the mechanism." },
      { move: "Report the example", signal: "To illustrate this, she mentioned a study where...", purpose: "Includes the key evidence." },
      { move: "Report the contrast", signal: "However, she pointed out that...", purpose: "Captures the problem or counterpoint." },
      { move: "Report the conclusion", signal: "Her main recommendation was...", purpose: "Closes with the lecturer's take-home message." },
    ],
    teach: [
      "Lectures often follow a pattern: concept, explanation, example, complication, conclusion. Listen for signals of each (Why does it work? For example... However... So the practical message is...).",
      "Use symbols to capture structure: arrows for cause, > for comparison, = for definition, capitals for contrast (BUT).",
      "Write keywords, not sentences. Leave space between sections so you can see the structure at a glance.",
      "When speaking, convert symbols back into full sentences. '→' becomes 'this leads to' or 'because of this'.",
      "Report in past tense with reporting verbs: introduced, explained, described, mentioned, pointed out, recommended.",
    ],
    keyLanguage: [
      { phrase: "The lecturer introduced the idea of...", meaning: "Opens a lecture summary.", academicUse: "Reporting the main concept.", weakAlternative: "It's about spacing." },
      { phrase: "She explained that this happens because...", meaning: "Reports a cause or mechanism.", academicUse: "Conveying the reasoning in a lecture.", weakAlternative: "Because forgetting." },
      { phrase: "To illustrate this, she mentioned...", meaning: "Introduces the lecturer's example.", academicUse: "Including evidence in a summary.", weakAlternative: "There was example vocab." },
      { phrase: "However, she pointed out that...", meaning: "Reports a contrast or problem.", academicUse: "Showing the complication.", weakAlternative: "But students cram, bad." },
      { phrase: "Her main recommendation was to...", meaning: "Reports the practical conclusion.", academicUse: "Closing a lecture summary.", weakAlternative: "So do it." },
    ],
    seminarPrompts: [
      "Which symbols or abbreviations work best for you? Do you mix languages in your notes?",
      "Why did the tutor ask Leila not to read her notes word for word?",
      "How could you tell the difference between the main point and a minor detail while listening?",
    ],
    productionBrief: {
      task: "Listen to a 2-minute lecture extract (from a podcast, recorded lecture, or a partner reading a short text). Take notes using symbols and keywords. Then give a 60-90 second oral summary following the lecture's structure.",
      timeMinutes: 5,
      wordOrSpeakTarget: "60-90 second oral summary",
      successCriteria: [
        "Notes use at least three symbols to show structure.",
        "Summary follows the lecture's logical order.",
        "At least four different reporting verbs in past tense.",
        "No sentences read directly from notes; symbols converted to full language.",
      ],
    },
    annotatedModel: {
      label: "Notes and oral summary pair",
      text: "Notes: 'Urban heat island = cities hotter than countryside. Why? concrete absorbs heat + less trees → less shade. Ex: city X centre 4°C > suburbs. BUT trees/green roofs ↓ temp.' Summary: The lecturer described the urban heat island effect, which means cities are often hotter than surrounding rural areas. She explained that this happens because concrete absorbs heat, and there are fewer trees to provide shade. To illustrate this, she mentioned a city where the centre was about four degrees warmer than the suburbs. However, she pointed out that planting trees and building green roofs can reduce temperatures.",
      annotations: [
        "'=' in the notes becomes 'which means' in speech.",
        "'→' becomes 'She explained that this happens because...'.",
        "'Ex:' becomes 'To illustrate this, she mentioned...'.",
        "'BUT' becomes 'However, she pointed out that...'.",
        "The summary follows the note order exactly: definition, cause, example, solution.",
      ],
    },
    pitfalls: [
      "Trying to write every word and missing the next point.",
      "Notes with no structure, so the summary becomes a random list.",
      "Reading abbreviations aloud ('arrow, partly forget, arrow').",
      "Switching between present and past tense when reporting the lecturer.",
    ],
    checks: [
      { question: "What five-part structure did the lecture follow?", answer: "Concept/definition, explanation, example, problem/contrast, recommendation." },
      { question: "What did Leila's arrows represent?", answer: "A cause-and-effect chain (gap → forget → retrieve → stronger memory)." },
      { question: "How should '>' be expressed in the oral summary?", answer: "As a comparison: 'remembered more than', 'performed better than'." },
      { question: "Name four reporting verbs Leila used.", answer: "Introduced, explained, described, mentioned, pointed out." },
      { question: "Why do lecture summaries usually use past tense?", answer: "Because you are reporting what the lecturer said at a specific earlier time." },
    ],
    studyMinutes: 25,
  },

  "Self-critique with fluency rubric": {
    lectureTitle: "Rating Yourself: Using a Fluency Rubric Honestly",
    learningOutcomes: [
      "Understand four common rubric criteria for spoken production.",
      "Apply the rubric to your own recording with evidence.",
      "Distinguish fluency problems from accuracy problems.",
      "Choose one priority for improvement based on the rubric.",
    ],
    whyItMatters:
      "Most learners judge their speaking by feeling ('it was bad'). A rubric turns feelings into specific, fixable problems. Learning to self-assess also helps you understand what examiners actually reward.",
    preTask:
      "Without listening again, give your last recording a score from 1 to 5. Write down why. Compare it with your rubric score after the lesson.",
    input: {
      kind: "dialogue",
      title: "Tutorial: applying a four-band rubric to a recording",
      text: `Tutor: Kai, you recorded a ninety-second talk last week. Today we're going to score it together with the course rubric. Remind me of the four criteria.
Student A (Kai): Fluency and coherence, vocabulary range, grammatical accuracy, and pronunciation.
Tutor: Good. Each one is scored from one to five. Before we listen, what score would you give yourself overall?
Student A (Kai): Honestly, maybe two. It felt terrible.
Tutor: Let's see if the evidence agrees. Let's start with fluency and coherence. The band four description says: "speaks at length with occasional hesitation; uses a range of linking devices; ideas are logically organised". Let's listen to the first thirty seconds.
Student A (Kai): Okay... I hesitated twice, both when I was looking for a word. But I didn't stop for long.
Tutor: And the organisation?
Student A (Kai): I had an introduction, two points, and a conclusion. I used "first", "another reason", and "overall".
Tutor: So which band fits best?
Student A (Kai): Maybe a three or a four. I think three, because I only used basic linkers.
Tutor: I'd agree with three-plus. You're close to four. What would push you up?
Student A (Kai): More varied linking, like "that's partly because" or "as a result".
Tutor: Exactly. Now vocabulary range. Band four is "uses some less common vocabulary with flexibility; paraphrases effectively".
Student A (Kai): I used "significant" and "affordable". But I repeated "good" four times.
Tutor: Yes. So?
Student A (Kai): Three.
Tutor: Agreed. Grammar?
Student A (Kai): I noticed I said "students is" once, and I missed some past tense endings. But I did use a conditional correctly.
Tutor: A mix of simple and complex structures with some errors. That's typically a three. Pronunciation?
Student A (Kai): I think that's actually my strongest. People usually understand me, and my stress was okay.
Tutor: I'd give you a four for pronunciation. Your word stress on "economy" and "economic" was accurate, and your pace was comfortable.
Student A (Kai): So overall, around three to three and a half. Not a two.
Tutor: Exactly. Your feeling was much harsher than the evidence. That's very common. Now, which criterion should you work on first?
Student A (Kai): Vocabulary, I think. Replacing "good" is an easy fix.
Tutor: It is. But think about which one gives the biggest gain. Your fluency is close to four. What's stopping it?
Student A (Kai): The linkers. And that's also quite easy.
Tutor: Right. So you have two quick wins: varied linkers for fluency, and synonyms for "good" for vocabulary. Grammar takes longer to fix. Pick one quick win for this week.
Student A (Kai): Linkers. I'll prepare five new ones and use at least three in my next recording.`,
    },
    genreMoves: [
      { move: "Predict a score", signal: "Before we listen, what score would you give yourself?", purpose: "Exposes the gap between feeling and evidence." },
      { move: "Read the band descriptor", signal: "The band four description says...", purpose: "Grounds judgement in criteria." },
      { move: "Gather evidence", signal: "I hesitated twice... I repeated 'good' four times.", purpose: "Uses specific observations." },
      { move: "Assign a band with justification", signal: "I think three, because...", purpose: "Links score to evidence." },
      { move: "Choose a priority", signal: "Which one gives the biggest gain?", purpose: "Turns assessment into a plan." },
    ],
    teach: [
      "Most speaking rubrics share four criteria: fluency and coherence, vocabulary (lexical) range, grammatical range and accuracy, and pronunciation.",
      "Read the band descriptors before listening. Then listen for evidence that matches or contradicts each descriptor.",
      "Count things: hesitations, repeated words, errors, linkers. Numbers make self-assessment objective.",
      "Fluency is about flow and organisation; accuracy is about correct forms. A speaker can be fluent but inaccurate, or accurate but hesitant.",
      "Prioritise quick wins near a band boundary. Moving from 3+ to 4 in one criterion is often easier than fixing a long-term grammar issue.",
    ],
    keyLanguage: [
      { phrase: "The band descriptor says...", meaning: "Refers to the official criteria.", academicUse: "Grounding a self-assessment.", weakAlternative: "I think it's bad." },
      { phrase: "The evidence for that is...", meaning: "Supports a judgement with specifics.", academicUse: "Justifying a score.", weakAlternative: "I just feel it." },
      { phrase: "I'd place this at a three, because...", meaning: "Assigns a score with a reason.", academicUse: "Self- or peer-rating.", weakAlternative: "Maybe two? I don't know." },
      { phrase: "What's holding me back from a four is...", meaning: "Identifies the gap to the next band.", academicUse: "Setting improvement targets.", weakAlternative: "I need to be better." },
      { phrase: "My quick win for this week is...", meaning: "States a focused, short-term goal.", academicUse: "Planning practice.", weakAlternative: "I will practise everything." },
    ],
    seminarPrompts: [
      "Why do learners often rate themselves lower than the evidence suggests?",
      "Is it possible to score high on fluency and low on accuracy? Give an example.",
      "How could you make peer assessment as objective as self-assessment with a rubric?",
    ],
    productionBrief: {
      task: "Record a 90-second talk on 'A skill I want to develop this year.' Then give a 2-minute spoken self-assessment: for each of the four criteria, read the descriptor, give evidence from your recording, and assign a band. Finish by naming one quick win.",
      timeMinutes: 5,
      wordOrSpeakTarget: "90-second talk + 2-minute spoken self-assessment",
      successCriteria: [
        "All four criteria addressed with at least one specific piece of evidence each.",
        "Each band score is justified with 'because'.",
        "At least one count is used (hesitations, repeated words, errors).",
        "Ends with one specific, measurable quick win.",
      ],
    },
    annotatedModel: {
      label: "Model spoken self-assessment (excerpt)",
      text: "For fluency and coherence, I'd place this at a three. The evidence is that I hesitated five times, mostly before technical words, though my structure was clear with an introduction and two points. For vocabulary, I'd say three as well; I used 'beneficial' and 'acquire', but I repeated 'important' four times. What's holding me back from a four in fluency is the hesitation before technical words. So my quick win this week is to list and rehearse ten key terms before each recording.",
      annotations: [
        "'I'd place this at a three' assigns a band clearly.",
        "'I hesitated five times, mostly before technical words' gives counted, specific evidence.",
        "'I used beneficial and acquire, but I repeated important four times' balances strengths and weaknesses.",
        "'What's holding me back from a four' identifies the precise gap.",
        "'list and rehearse ten key terms before each recording' is a measurable quick win.",
      ],
    },
    pitfalls: [
      "Scoring by feeling instead of evidence.",
      "Confusing fluency with accuracy (penalising hesitation as a grammar error).",
      "Choosing a long-term weakness as this week's only target.",
      "Listening only once; multiple focused listens give better evidence.",
    ],
    checks: [
      { question: "Name the four rubric criteria in this lesson.", answer: "Fluency and coherence, vocabulary range, grammatical accuracy, pronunciation." },
      { question: "What overall score did Kai first predict, and what did the evidence show?", answer: "He predicted two; the evidence suggested about three to three and a half." },
      { question: "What is the difference between fluency and accuracy?", answer: "Fluency is flow and organisation; accuracy is correct grammar and word forms." },
      { question: "Why does the tutor recommend a 'quick win'?", answer: "Small, achievable changes near a band boundary give the fastest improvement." },
      { question: "What quick win did Kai choose?", answer: "Prepare five new linkers and use at least three in his next recording." },
    ],
    studyMinutes: 25,
  },

  "Speaking midterm: 3-minute recorded talk": {
    lectureTitle: "Midterm Briefing: Planning and Delivering a 3-Minute Talk",
    learningOutcomes: [
      "Understand the midterm task, timing, and assessment criteria.",
      "Plan a 3-minute talk using a timed structure.",
      "Integrate skills from the course: position, warrant, signposting, visuals.",
      "Rehearse with a timing check and a self-rubric.",
    ],
    whyItMatters:
      "The midterm brings together everything from this course. Students who plan time per section and rehearse with a timer usually score a full band higher than those who rely on improvisation.",
    preTask:
      "Choose two possible topics for your midterm. For each, write your position in one sentence.",
    input: {
      kind: "lecture_transcript",
      title: "Midterm briefing: the 3-minute recorded talk",
      text: `Lecturer: Right, let's talk about the midterm. You'll record a three-minute talk on a topic from the list I've posted. You'll have twenty minutes to prepare in the room, with paper notes but no phone, and then you'll record in one take. You can't stop and restart, so planning matters.

The assessment uses the same four criteria we've practised: fluency and coherence, vocabulary range, grammatical accuracy, and pronunciation. But I'll also check three course-specific things: whether you state a clear position, whether your points have warrants, and whether you use signposting.

So how should you structure three minutes? Here's a timing plan I'd recommend. Introduction, about twenty to thirty seconds. Outline the issue briefly, state your position, and preview two points. Then point one, about fifty to sixty seconds: your claim, evidence, and warrant. Point two, about fifty to sixty seconds, same structure. Then a brief counterargument and response, about twenty to thirty seconds. And finally a conclusion, fifteen to twenty seconds. That adds up to roughly three minutes.

Let me give you an example of an introduction. Imagine the topic is "Should universities require students to take a course outside their major?" A strong opening might be: "Many universities are debating whether to make students study outside their main subject. Supporters say it builds broader thinking, while critics argue it wastes time and money. My position is that one required course is valuable, for two reasons: it improves problem-solving, and it helps students discover new interests." That's about twenty-five seconds, and the listener knows exactly where you're going.

Now, the counterargument section. Many students skip this, but it's worth including because it shows critical thinking. Use phrases like "Some might argue that..." and then respond with "However, ..." or "While that's true, ...". Keep it brief. You're acknowledging the other side, not switching sides.

About your notes. In twenty minutes, plan on one page. Write your position, then your two points as keywords, with one example each. Write your signposts in the margin: "first", "moving on", "some might argue", "to sum up". Don't write a script. If you read, your fluency and pronunciation scores will drop, because reading sounds very different from speaking.

Rehearse at least once in your head during the prep time, and check the clock. If your rehearsal is way under three minutes, add detail to your examples. If it's over, cut the counterargument shorter.

A final tip: finish on time and finish on purpose. End with your position restated and a final thought, then say "Thank you". Don't stop mid-sentence, and don't add "Umm, that's all".

Any questions? Yes, at the back?

Student A (Ivy): What happens if we finish early, say at two and a half minutes?

Lecturer: You'll lose a little on fluency, because the task expects sustained speech. Aim for between two minutes forty-five and three minutes fifteen.`,
    },
    genreMoves: [
      { move: "Introduction (20-30s)", signal: "Many universities are debating... My position is that... for two reasons", purpose: "Frames the issue, states position, previews." },
      { move: "Point 1 (50-60s)", signal: "First, ... The reason this matters is...", purpose: "Claim, evidence, warrant." },
      { move: "Point 2 (50-60s)", signal: "Moving on to my second point, ...", purpose: "Second developed argument." },
      { move: "Counterargument + response (20-30s)", signal: "Some might argue that... However, ...", purpose: "Shows critical thinking." },
      { move: "Conclusion (15-20s)", signal: "So, to sum up, ... Thank you.", purpose: "Restates position and closes on time." },
    ],
    teach: [
      "Plan by time, not just content: intro 20-30s, two points at 50-60s each, counterargument 20-30s, conclusion 15-20s.",
      "Each main point should follow claim, evidence, warrant. Evidence can be a statistic, a study, or a detailed personal example.",
      "Include a brief counterargument and response. It demonstrates critical thinking and is often what separates band 3 from band 4.",
      "Use one page of keyword notes with signposts in the margin. Scripts damage fluency and pronunciation scores.",
      "Rehearse once against the clock during preparation. Adjust by expanding examples or trimming the counterargument.",
    ],
    keyLanguage: [
      { phrase: "My position is that..., for two reasons: ...", meaning: "States stance and previews.", academicUse: "Opening a 3-minute talk.", weakAlternative: "Today I will talk about my topic." },
      { phrase: "The reason this matters is that...", meaning: "Introduces the warrant.", academicUse: "Developing each main point.", weakAlternative: "So it's important." },
      { phrase: "Some might argue that...", meaning: "Introduces a counterargument.", academicUse: "Showing awareness of opposing views.", weakAlternative: "Other people are wrong because..." },
      { phrase: "While that's true to some extent, ...", meaning: "Concedes then responds.", academicUse: "Rebutting a counterargument briefly.", weakAlternative: "But no." },
      { phrase: "So, to sum up, I believe... Thank you.", meaning: "Restates position and closes.", academicUse: "Finishing on time with purpose.", weakAlternative: "Umm, that's all, I think." },
    ],
    seminarPrompts: [
      "Which section of the timing plan do you think will be hardest for you to control? Why?",
      "Why does reading from a script lower pronunciation as well as fluency scores?",
      "Is including a counterargument risky in a short talk? How can you make sure it strengthens your position?",
    ],
    productionBrief: {
      task: "Full midterm rehearsal: choose a topic, prepare for 20 minutes with one page of keyword notes, then record a 3-minute talk in one take. Use the five-part timing plan and include position, two warranted points, a counterargument, and a conclusion.",
      timeMinutes: 23,
      wordOrSpeakTarget: "3 minutes (2:45-3:15), about 360-420 words",
      successCriteria: [
        "Clear position and preview within the first 30 seconds.",
        "Both main points include claim, evidence, and an explicit warrant.",
        "Counterargument acknowledged and answered briefly.",
        "Finishes between 2:45 and 3:15 with a purposeful close.",
      ],
    },
    annotatedModel: {
      label: "Model counterargument and conclusion (final 45 seconds)",
      text: "Some might argue that a required course outside your major takes time away from essential subject knowledge. While that's true to some extent, one course is only a small part of a degree, and the skills it develops, like approaching problems from a different angle, often improve performance in the main subject too. So, to sum up, I believe one required course outside the major is a worthwhile investment, because it strengthens problem-solving and helps students find new interests. Thank you.",
      annotations: [
        "'Some might argue that' introduces the opposing view fairly.",
        "'While that's true to some extent' concedes without abandoning the position.",
        "'one course is only a small part of a degree' gives a proportional response.",
        "'So, to sum up, I believe' restates the position clearly.",
        "'because it strengthens... and helps...' recaps both previewed points before 'Thank you'.",
      ],
    },
    pitfalls: [
      "Spending 60+ seconds on the introduction and rushing the main points.",
      "Writing a full script and reading it during the recording.",
      "Skipping the counterargument, which lowers the critical thinking impression.",
      "Finishing at 2:20 or running past 3:30 because there was no timed rehearsal.",
    ],
    checks: [
      { question: "What is the recommended time for each main point?", answer: "About 50-60 seconds each." },
      { question: "What three course-specific features will the lecturer check?", answer: "A clear position, warrants for points, and signposting." },
      { question: "Why should you avoid writing a script?", answer: "Reading sounds unnatural and lowers fluency and pronunciation scores." },
      { question: "What should you do if your rehearsal runs over time?", answer: "Shorten the counterargument section." },
      { question: "What is the target finishing window?", answer: "Between 2 minutes 45 seconds and 3 minutes 15 seconds." },
    ],
    studyMinutes: 26,
  },
};
