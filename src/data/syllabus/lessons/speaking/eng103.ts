import type { SpeakingPackDraft } from "../speaking-packs";

export const ENG103_PACKS: Record<string, SpeakingPackDraft> = {
  "Asking for study help clearly and politely": {
    lectureTitle: "Office Hours: Making a Clear, Polite Request for Help",
    learningOutcomes: [
      "Open a help request with context before the question.",
      "Make one specific request instead of a general complaint.",
      "Use softened request forms (Would it be possible..., I was wondering if...).",
      "Close the conversation by confirming the next step.",
    ],
    whyItMatters:
      "Tutors help students who make their problem easy to understand. A request with context, one clear question, and a closing check saves time and shows academic maturity.",
    preTask:
      "Think of one real study problem you have now. Write it as one sentence that starts with 'I'm having trouble with...'.",
    input: {
      kind: "dialogue",
      title: "Office hours: feedback on a first essay",
      text: `Student A (Rina): Hi, Dr Clarke. Is now a good time, or should I come back later?
Tutor: Now is fine. Come in. What can I do for you?
Rina: Thank you. I'm in your Tuesday seminar, and I got my first essay back last week. I've read the comments, but I'm having trouble with one of them.
Tutor: Okay. Which comment?
Rina: On page two you wrote "underdeveloped paragraph". I think I understand the general idea, but I'm not sure what I should add. Would it be possible to go through that paragraph together for a few minutes?
Tutor: Of course. Let me see. Right, this paragraph about online lectures. What's your main point here?
Rina: That recorded lectures help students who work part-time.
Tutor: Good, and that point is clear in your first sentence. But after that you move straight to a new idea about cost. So the reader never sees why recordings help working students.
Rina: So I need an explanation after the topic sentence?
Tutor: Exactly. A reason, and ideally an example. For instance, a student who works evenings can watch the lecture the next morning.
Rina: That makes sense. Could I ask one more thing? You also wrote "source?" next to a statistic. I found that number on a website, but I didn't write the name. Should I just add the website name in brackets?
Tutor: For this course, yes, author or organisation and year in brackets. The library guide shows the format. Have you seen it?
Rina: No, I haven't. Where can I find it?
Tutor: It's on the course page under "Resources". Look for "Referencing basics".
Rina: Great, thanks. I was wondering if I could also send you the revised paragraph before the next deadline, just to check I'm on the right track.
Tutor: You can send one paragraph, yes. Not the full essay, though. I don't have time to read full drafts for everyone.
Rina: I understand. Just one paragraph. So, to check: I'll add a reason and an example after the topic sentence, add the source in brackets using the library guide, and email you that paragraph by Friday. Is that right?
Tutor: That's right. Friday is fine.
Rina: Thank you very much for your time, Dr Clarke. That was really helpful.
Tutor: You're welcome. Good luck with it.`,
    },
    genreMoves: [
      { move: "Check availability", signal: "Is now a good time, or should I come back later?", purpose: "Respects the tutor's time before starting." },
      { move: "Give context", signal: "I'm in your Tuesday seminar, and I got my first essay back...", purpose: "Lets the tutor locate the problem quickly." },
      { move: "Make one specific request", signal: "Would it be possible to go through that paragraph together?", purpose: "Turns a vague worry into an answerable question." },
      { move: "Add a follow-up request", signal: "Could I ask one more thing?", purpose: "Signals a new question politely." },
      { move: "Confirm next steps and close", signal: "So, to check: I'll... Is that right?", purpose: "Prevents misunderstanding and ends warmly." },
    ],
    teach: [
      "A strong help request has four parts: context (who you are, which task), the problem (one sentence), the request (what you want the tutor to do), and a closing check.",
      "Soften requests with past or conditional forms: 'I was wondering if...', 'Would it be possible to...', 'Could I...'. These sound polite without sounding weak.",
      "Bring evidence of effort. Rina says she has read the comments. Tutors respond better when they see you have tried first.",
      "Accept limits gracefully. When the tutor says 'one paragraph, not the full essay', Rina repeats the limit back. This shows respect and avoids conflict later.",
      "End with a summary of actions and a thank-you. A short recap ('So, to check...') is the most useful closing move in any academic meeting.",
    ],
    keyLanguage: [
      { phrase: "Is now a good time, or should I come back later?", meaning: "A polite opener that checks availability.", academicUse: "Office hours, approaching a lecturer after class.", weakAlternative: "I need help." },
      { phrase: "I'm having trouble with...", meaning: "Names the problem without blaming anyone.", academicUse: "Introducing a specific difficulty with feedback or a task.", weakAlternative: "I don't understand anything." },
      { phrase: "Would it be possible to...?", meaning: "A softened formal request.", academicUse: "Asking a tutor to review, explain or extend something.", weakAlternative: "Can you check it?" },
      { phrase: "I was wondering if I could...", meaning: "A very polite, indirect request.", academicUse: "Asking for extra help or permission.", weakAlternative: "I want you to read my essay." },
      { phrase: "So, to check: I'll... Is that right?", meaning: "Summarises agreed actions to confirm them.", academicUse: "Closing any tutorial or supervision meeting.", weakAlternative: "Okay, bye." },
    ],
    seminarPrompts: [
      "Why does Rina mention which seminar she attends before asking her question?",
      "Is 'I was wondering if...' ever too polite? When might a more direct request be better?",
      "How would this conversation change if it happened by email instead of face to face?",
    ],
    productionBrief: {
      task: "Role-play office hours. You want help understanding one piece of feedback on your work. Open politely, give context, make one specific request, ask one follow-up question, and close with a summary of next steps.",
      timeMinutes: 3,
      wordOrSpeakTarget: "90 seconds of your speaking within a 2-3 minute role-play",
      successCriteria: [
        "Checks availability and gives context in the first 15 seconds.",
        "States one specific problem in a single clear sentence.",
        "Uses at least two softened request forms.",
        "Closes with a 'So, to check...' summary and a thank-you.",
      ],
    },
    annotatedModel: {
      label: "Strong opening and closing turns",
      text: "Excuse me, Ms Tan, do you have five minutes, or is there a better time? [Tutor: Now is fine.] Thanks. I'm in your Thursday writing class, and I'm working on the summary task. I'm having trouble with the word limit. My draft is 190 words and the limit is 150. Would it be possible to show me which part you would cut first? ... That's very helpful. So, to check: I'll remove the second example and combine the last two sentences, then I'll bring the new version on Thursday. Is that right? Thank you for your time.",
      annotations: [
        "'do you have five minutes, or is there a better time?' checks availability and offers an alternative.",
        "'I'm in your Thursday writing class' gives context so the tutor knows which task is meant.",
        "'190 words and the limit is 150' makes the problem concrete and measurable.",
        "'Would it be possible to...' softens a request that asks the tutor to do work.",
        "'So, to check... Is that right?' recaps actions and invites confirmation before leaving.",
      ],
    },
    pitfalls: [
      "Starting with the question and no context, so the tutor has to guess which task you mean.",
      "Asking 'Can you check my essay?' when you actually need help with one specific paragraph.",
      "Using direct imperatives like 'Explain this to me', which sound rude in English even if they are normal in your first language.",
      "Leaving without confirming the next step, then misremembering the deadline.",
    ],
    checks: [
      { question: "What are the four parts of a strong help request?", answer: "Context, the problem, the specific request, and a closing check of next steps." },
      { question: "Rewrite 'Check my paragraph' as a polite request.", answer: "Example: Would it be possible for you to look at this paragraph? / I was wondering if you could look at this paragraph." },
      { question: "Why does Rina say she has already read the comments?", answer: "It shows effort and makes her request more specific, so the tutor is more willing to help." },
      { question: "How does Rina respond when the tutor limits the help to one paragraph?", answer: "She accepts the limit and repeats it back ('I understand. Just one paragraph.')." },
      { question: "Write a closing line that confirms two actions.", answer: "Example: So, to check: I'll add an example to paragraph two and fix the reference format, then email it by Friday. Is that right?" },
    ],
    studyMinutes: 22,
  },

  "Checking understanding and repairing breakdowns": {
    lectureTitle: "Repair Moves: Fixing Misunderstandings Before They Grow",
    learningOutcomes: [
      "Recognise the moment a conversation is breaking down.",
      "Check understanding by paraphrasing what you heard.",
      "Repair your own unclear turn by rephrasing or giving an example.",
      "Ask for repetition or explanation without sounding lost.",
    ],
    whyItMatters:
      "Misunderstandings happen in every seminar, even between native speakers. Strong speakers do not avoid breakdowns. They notice them quickly and repair them with short, confident phrases.",
    preTask:
      "Remember a time when you misunderstood a teacher or classmate. What word or idea caused the problem?",
    input: {
      kind: "dialogue",
      title: "Seminar group: planning a case study",
      text: `Tutor: For next week, each group needs to choose a case study. Something local, ideally, so you can collect some primary data.
Student A (Daniel): Sorry, when you say "case study", do you mean one company, or a general topic?
Tutor: Good question. One specific example. It could be one company, one school, one neighbourhood project. Not a broad topic like "pollution".
Student A: Okay, so if I understand correctly, we look at one real organisation in detail, not a whole industry.
Tutor: Exactly.
Student B (Mei): I think our group could do the campus food bank. They started last year and they keep records.
Student A: Sorry, I didn't quite catch that. The campus what?
Student B: The food bank. It's a place where students can get free food if they're struggling with money. It's run by volunteers in the student union building.
Student A: Ah, right. Thanks. I didn't know that word.
Tutor: That would work well. What kind of primary data could you collect?
Student B: We could interview the coordinator and maybe do a survey.
Student C (Ahmed): A survey of who? The volunteers or the people who use it?
Student B: Hmm, good point. I meant the users. Actually, let me put that another way. We would ask students who use the food bank how often they go and why.
Tutor: That's possible, but you'll need to think about ethics. Some people may feel embarrassed.
Student C: Sorry, could you say a bit more about what you mean by ethics here?
Tutor: Sure. Ethics means making sure your research doesn't harm anyone. So, the survey must be anonymous, people must agree to take part, and they can stop at any time.
Student C: So basically we can't ask for names, and we need consent first. Have I got that right?
Tutor: Yes, that's it. And you'll need to fill in the short ethics form before you start.
Student A: Just to check, is the ethics form due before next week's seminar, or before we collect any data?
Tutor: Before you collect data. You can bring a draft to the seminar.
Student B: Okay. Let me summarise so we're all clear. Our case study is the campus food bank. We'll interview the coordinator and design an anonymous survey for users, and we'll draft the ethics form for next week.
Tutor: Perfect. That's a clear plan.`,
    },
    genreMoves: [
      { move: "Clarify a key term", signal: "Sorry, when you say X, do you mean... or...?", purpose: "Fixes vocabulary confusion by offering two options." },
      { move: "Paraphrase to confirm", signal: "So, if I understand correctly, ...", purpose: "Shows what you understood so the speaker can correct it." },
      { move: "Ask for repetition", signal: "Sorry, I didn't quite catch that.", purpose: "Recovers a word lost to speed or accent." },
      { move: "Self-repair", signal: "Actually, let me put that another way.", purpose: "Rescues your own unclear turn." },
      { move: "Group summary", signal: "Let me summarise so we're all clear.", purpose: "Locks in shared understanding at the end." },
    ],
    teach: [
      "There are two kinds of repair: other-repair (you ask someone to clarify) and self-repair (you fix your own message). Good seminar speakers use both.",
      "The fastest clarification question offers two options: 'do you mean one company, or a general topic?' The speaker only has to choose, so the repair takes seconds.",
      "Paraphrasing is stronger than saying 'I understand'. When Daniel says 'so we look at one real organisation', the tutor can confirm or correct him immediately.",
      "Self-repair is a sign of control, not weakness. Mei notices her survey idea was unclear and says 'let me put that another way', then gives a specific version.",
      "Use 'Sorry' as a soft entry, not an apology. In English seminars 'Sorry, could you...' simply means 'I need to interrupt briefly'.",
    ],
    keyLanguage: [
      { phrase: "Sorry, when you say..., do you mean... or...?", meaning: "Asks for clarification by offering choices.", academicUse: "Clarifying task instructions or technical terms.", weakAlternative: "What?" },
      { phrase: "So, if I understand correctly, ...", meaning: "Paraphrases to check understanding.", academicUse: "Confirming instructions, a classmate's point, or a reading.", weakAlternative: "Yes, I understand." },
      { phrase: "Sorry, I didn't quite catch that.", meaning: "Polite request for repetition.", academicUse: "When speed, noise, or a new word blocks understanding.", weakAlternative: "Again." },
      { phrase: "Let me put that another way.", meaning: "Signals you will rephrase your own point.", academicUse: "Self-repair when listeners look confused.", weakAlternative: "No, no, I mean... umm..." },
      { phrase: "Have I got that right?", meaning: "Invites confirmation after a paraphrase.", academicUse: "Ending a clarification check.", weakAlternative: "Right?" },
    ],
    seminarPrompts: [
      "Which repair in the dialogue saved the group the most time later? Why?",
      "Is it better to ask for clarification immediately or wait until the speaker finishes? Give an example.",
      "How can you check understanding without making the speaker feel they explained badly?",
    ],
    productionBrief: {
      task: "Work in pairs. Partner A explains a short task instruction (for example, how to submit an assignment online) using one technical word. Partner B must use at least three repair moves: clarify a term, paraphrase to confirm, and ask for repetition. Then swap roles.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2 minutes per role (about 8-10 turns)",
      successCriteria: [
        "Uses at least three different repair phrases naturally.",
        "Paraphrases with 'So, if I understand correctly...' at least once.",
        "Self-repairs at least once when the partner looks confused.",
        "Ends with a one-sentence shared summary.",
      ],
    },
    annotatedModel: {
      label: "Repair sequence in a pair task",
      text: "A: You need to upload the file as a PDF to the portal before midnight. B: Sorry, when you say 'portal', do you mean the course website or the email system? A: The course website. Actually, let me put that another way: it's the page where you see your grades. B: Okay. So, if I understand correctly, I convert my essay to PDF and upload it on the grades page before twelve tonight. Have I got that right? A: Yes, exactly.",
      annotations: [
        "'when you say portal, do you mean... or...?' targets the one unclear word and offers two options.",
        "'let me put that another way' is self-repair; A gives a familiar reference point.",
        "'So, if I understand correctly' turns the whole instruction into B's own words.",
        "'before twelve tonight' shows B has processed the deadline, not just repeated it.",
        "'Have I got that right?' hands the turn back for confirmation.",
      ],
    },
    pitfalls: [
      "Nodding and saying 'yes' when you did not understand, then doing the task wrongly.",
      "Asking 'What?' or 'Huh?', which sounds abrupt in academic settings.",
      "Repeating your unclear sentence louder instead of rephrasing it.",
      "Waiting until the end of the seminar to ask, when the context is lost.",
    ],
    checks: [
      { question: "What is the difference between self-repair and other-repair?", answer: "Self-repair is fixing your own unclear message; other-repair is asking someone else to clarify theirs." },
      { question: "Why is 'do you mean X or Y?' an efficient clarification question?", answer: "The speaker only needs to choose an option, so the misunderstanding is fixed quickly." },
      { question: "What does Mei do when her survey idea is unclear?", answer: "She says 'let me put that another way' and specifies that they would survey food bank users about how often and why they go." },
      { question: "Rewrite 'Again, please' as a polite repetition request.", answer: "Sorry, I didn't quite catch that. Could you say it again?" },
      { question: "Why does Mei summarise at the end?", answer: "To make sure everyone in the group shares the same understanding of the plan and deadlines." },
    ],
    studyMinutes: 23,
  },

  "15s prep / 45s speak: personal academic narrative": {
    lectureTitle: "The 45-Second Academic Story: Plan Fast, Speak in Shape",
    learningOutcomes: [
      "Use 15 seconds of preparation to choose one story and one point.",
      "Structure a 45-second narrative: situation, action, result, reflection.",
      "Use past tenses and time markers accurately under pressure.",
      "Finish with a reflection that links the story to learning.",
    ],
    whyItMatters:
      "Many speaking tests and interviews ask you to describe a personal experience with very little preparation. A fixed four-part shape stops you from rambling and makes your story easy to follow.",
    preTask:
      "Note three short study experiences you could talk about: a difficult assignment, a helpful teacher, a time you changed how you study.",
    input: {
      kind: "lecture_transcript",
      title: "Mini-lecture: a four-part shape for short personal narratives",
      text: `Lecturer: Today we're looking at a very common speaking task. You get a prompt, fifteen seconds to prepare, and forty-five seconds to speak. For example: "Describe a time when you learned something important outside the classroom."

Now, the biggest problem I hear is not grammar. It's shape. Students start well, then they add detail after detail, and when the time runs out, they haven't made a point. So I want to give you a simple four-part shape: situation, action, result, reflection.

First, situation. One or two sentences. Where were you, when, and what was the problem? "In my first year at university, I had to give a presentation in English, and I was very nervous."

Second, action. What did you do? This is the centre of the story, so use clear past simple verbs. "I decided to practise with a timer every evening for a week, and I recorded myself on my phone."

Third, result. What happened? "When I listened to the recordings, I noticed I said 'umm' about twenty times a minute. By the end of the week, it was much lower, and the real presentation went quite well."

Fourth, and this is the part most people forget, reflection. What did you learn, and why does it matter now? "That experience taught me that confidence comes from preparation, and I still record myself before important talks."

Notice the time markers: "in my first year", "every evening", "by the end of the week", "still". These help the listener follow the story without effort.

So what do you do with fifteen seconds of preparation? Don't write sentences. You don't have time. Write four words, one for each part. For my example: "presentation, timer, umm, preparation". That's it. Those four words are your map.

And during the forty-five seconds, watch your pacing. Spend about ten seconds on situation, fifteen on action, ten on result, and ten on reflection. If you're still describing the situation after twenty seconds, you need to move on. A useful phrase is "So what I did was..." It pushes you straight into the action.

Finally, finish on purpose. Don't stop in the middle of a sentence because time is up. Your last sentence should be the reflection. If you finish five seconds early, that's absolutely fine. A complete short story is better than a long story with no ending.

Right, let's try one together.`,
    },
    genreMoves: [
      { move: "Situation", signal: "In my first year at university, I had to...", purpose: "Sets time, place and problem in one or two sentences." },
      { move: "Action", signal: "So what I did was... / I decided to...", purpose: "The centre of the story; shows agency." },
      { move: "Result", signal: "As a result... / By the end of the week...", purpose: "Shows what changed." },
      { move: "Reflection", signal: "That experience taught me that...", purpose: "Links the story to learning and closes it." },
    ],
    teach: [
      "Use the four-part shape every time: situation, action, result, reflection. Fixed shapes free your attention for language.",
      "In 15 seconds, write four keywords only. Writing full sentences wastes preparation time and makes you read rather than speak.",
      "Keep the story in past simple, but switch to present for the reflection ('I still record myself', 'confidence comes from preparation').",
      "Use time markers (first, then, by the end of, since then) as signposts. They replace fillers and help listeners track events.",
      "Plan to finish at 40 seconds. Stopping mid-sentence at the buzzer is worse than finishing slightly early.",
    ],
    keyLanguage: [
      { phrase: "In my first year at university, I had to...", meaning: "Sets a clear time and problem.", academicUse: "Opening a personal narrative.", weakAlternative: "So, umm, one time, there was this thing..." },
      { phrase: "So what I did was...", meaning: "Moves the story into the action.", academicUse: "Transitioning from background to the main event.", weakAlternative: "And then, and then..." },
      { phrase: "As a result, ...", meaning: "Introduces the outcome.", academicUse: "Showing the consequence of your action.", weakAlternative: "So it was good." },
      { phrase: "That experience taught me that...", meaning: "Introduces reflection and learning.", academicUse: "Closing a narrative with a clear point.", weakAlternative: "Yeah, that's my story." },
      { phrase: "Since then, I've...", meaning: "Links past experience to present habit.", academicUse: "Showing lasting impact.", weakAlternative: "Now also I do it." },
    ],
    seminarPrompts: [
      "Why do you think students forget the reflection step under time pressure?",
      "Is a dramatic story better than a simple one for a 45-second task? Why or why not?",
      "Which of the four parts is hardest for you, and what phrase could help?",
    ],
    productionBrief: {
      task: "Prompt: 'Describe a time when you changed the way you study.' Prepare for 15 seconds (four keywords only), then speak for 45 seconds using situation, action, result, reflection. Record yourself.",
      timeMinutes: 2,
      wordOrSpeakTarget: "15s prep + 45s speaking (about 90-110 words)",
      successCriteria: [
        "All four parts are present and in order.",
        "Uses past simple accurately for events and present for reflection.",
        "Includes at least two time markers.",
        "Finishes with a complete reflection sentence before 45 seconds.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second narrative (about 100 words)",
      text: "In my second semester, I was failing my vocabulary quizzes because I only studied the night before. So what I decided to do was use flashcards for ten minutes every morning on the bus. At first it felt slow, but after three weeks my quiz scores went from around fifty percent to over eighty. As a result, I stopped feeling stressed before tests. That experience taught me that short, regular practice works better than one long session, and since then I've used the same method for grammar too.",
      annotations: [
        "'In my second semester... failing my vocabulary quizzes' gives time and problem in one sentence.",
        "'So what I decided to do was' pushes into the action quickly.",
        "'from around fifty percent to over eighty' is a concrete result, not just 'it was better'.",
        "'That experience taught me that' marks the reflection clearly.",
        "'since then I've used' links to the present and closes the story.",
      ],
    },
    pitfalls: [
      "Spending 30 seconds on background and never reaching the action.",
      "Writing full sentences during the 15 seconds and then reading them aloud.",
      "Mixing present and past randomly ('Then I go to the library and I studied').",
      "Ending with 'that's all' instead of a reflection.",
    ],
    checks: [
      { question: "Name the four parts of the narrative shape.", answer: "Situation, action, result, reflection." },
      { question: "What should you write during 15 seconds of preparation?", answer: "Four keywords, one for each part of the story." },
      { question: "Which tense suits the reflection, and why?", answer: "Present (simple or perfect), because the lesson is still true or still affects you now." },
      { question: "Roughly how should you divide 45 seconds?", answer: "About 10s situation, 15s action, 10s result, 10s reflection." },
      { question: "What should you do if you are still on the situation after 20 seconds?", answer: "Move on using a phrase like 'So what I did was...' to jump into the action." },
    ],
    studyMinutes: 22,
  },

  "Describing a simple process step by step": {
    lectureTitle: "Talking Through a Process: Sequence, Detail, Check",
    learningOutcomes: [
      "Preview the number of steps before describing them.",
      "Use sequence markers and imperatives or passives accurately.",
      "Add one useful detail or warning to key steps.",
      "Check the listener can follow and invite questions.",
    ],
    whyItMatters:
      "Explaining procedures is a core academic speaking skill: lab methods, survey design, library systems. Listeners cannot reread speech, so you need a preview and clear markers.",
    preTask:
      "Choose a process you know well (registering for a course, cooking rice, backing up files). How many steps does it have?",
    input: {
      kind: "dialogue",
      title: "Peer explanation: requesting a book through interlibrary loan",
      text: `Student A (Leo): Priya, you said you got that journal article through the library even though they didn't have it. How did you do that?
Student B (Priya): Oh, through interlibrary loan. It's easy once you know the steps. There are basically four. Do you want me to talk you through it?
Leo: Yes, please. I need two articles for my report.
Priya: Okay. First, you search for the article in the library catalogue, just to make sure we really don't have it. Sometimes it's available online and you don't need to order anything.
Leo: Right. And if it's not there?
Priya: Then, step two, you log in to the interlibrary loan page. It's under "Services" on the library website. You'll need your student number and your library PIN.
Leo: Is the PIN the same as my email password?
Priya: No, that's a common mistake. It's a separate four-digit number. You set it when you got your card. If you've forgotten it, the help desk can reset it.
Leo: Okay, good to know.
Priya: Step three is the form. You fill in the details of the article: author, title, journal name, year, and page numbers. The most important thing here is to be accurate. If the details are wrong, the request gets delayed.
Leo: So it's a good idea to copy the reference from the database rather than typing it?
Priya: Exactly. Copy and paste it. Then you click "submit", and you get a confirmation email.
Leo: And then I just wait?
Priya: Yes, that's the final step. Usually, articles arrive as a PDF within three to five working days. Books take longer, maybe two weeks, and you collect them from the front desk.
Leo: Is there a cost?
Priya: For students, the first ten requests each year are free. After that, I think it's two pounds each, but check the website.
Leo: Okay, let me see if I've got the sequence. Search the catalogue first, log in with my student number and PIN, fill in the form carefully, then wait a few days for the PDF.
Priya: That's it. Oh, one more tip. Do it early. If your deadline is next week, order today.
Leo: That's useful. Thanks, Priya. I'll do it this afternoon.`,
    },
    genreMoves: [
      { move: "Preview", signal: "There are basically four steps.", purpose: "Gives the listener a mental map." },
      { move: "Sequence", signal: "First... Then, step two... Step three is... The final step...", purpose: "Marks movement between stages." },
      { move: "Add detail or warning", signal: "That's a common mistake... The most important thing here is...", purpose: "Highlights where people go wrong." },
      { move: "Listener check", signal: "Let me see if I've got the sequence.", purpose: "Confirms the process was received." },
      { move: "Final tip", signal: "Oh, one more tip...", purpose: "Adds practical advice at the close." },
    ],
    teach: [
      "Always preview the number of steps. 'There are four steps' tells the listener how much to hold in memory.",
      "Use a consistent marker system: first, then/next, after that, finally. Numbered steps ('step three is...') work well for longer processes.",
      "For instructions to a person, use imperatives or 'you + verb'. For describing a general or scientific process, use the passive ('the form is submitted').",
      "Mark the critical step with 'The most important thing here is...' so the listener knows where to focus.",
      "Pause and invite questions after difficult steps. Process explanations become dialogues when the listener can check as you go.",
    ],
    keyLanguage: [
      { phrase: "There are basically four steps.", meaning: "Previews the length of the process.", academicUse: "Opening any procedural explanation.", weakAlternative: "Okay, so you do many things..." },
      { phrase: "Step two is... / The next stage is...", meaning: "Marks a new step clearly.", academicUse: "Methods explanations, lab procedures.", weakAlternative: "And then... and then..." },
      { phrase: "The most important thing here is...", meaning: "Highlights the critical step.", academicUse: "Drawing attention to accuracy or safety points.", weakAlternative: "This one, yeah, important." },
      { phrase: "That's a common mistake.", meaning: "Warns about a typical error.", academicUse: "Anticipating problems for the listener.", weakAlternative: "Don't do wrong." },
      { phrase: "Once that's done, ...", meaning: "Links one step to the next.", academicUse: "Showing that a step depends on the previous one.", weakAlternative: "After, ..." },
    ],
    seminarPrompts: [
      "Which detail in Priya's explanation would you have forgotten to mention? Why is it useful?",
      "When should you use the passive voice to describe a process instead of 'you'?",
      "How can a speaker tell if a listener has lost the sequence?",
    ],
    productionBrief: {
      task: "Explain a simple academic or campus process (submitting an assignment, booking a study room, citing a website) to a partner. Preview the number of steps, mark each step, include one warning, and end by inviting a check.",
      timeMinutes: 2,
      wordOrSpeakTarget: "90 seconds",
      successCriteria: [
        "Previews the number of steps in the first sentence.",
        "Uses at least four different sequence markers.",
        "Includes one warning or 'most important' point.",
        "Ends with a check question or final tip.",
      ],
    },
    annotatedModel: {
      label: "Model 90-second process explanation (opening and close)",
      text: "Booking a group study room takes three steps. First, you log in to the room booking page with your student account. Next, you choose the date and the number of people, because small rooms only take four. The most important thing here is to book at least a day ahead; rooms near exam time go in minutes. Once that's done, you'll get a code by email, and you type it into the keypad on the door. So, that's log in, choose, and use the code. Does that make sense, or shall I go over any step again?",
      annotations: [
        "'takes three steps' is the preview.",
        "'First... Next... Once that's done' gives a clear marker for each step.",
        "'because small rooms only take four' adds a useful reason to a step.",
        "'The most important thing here is' highlights the critical point.",
        "'So, that's log in, choose, and use the code' recaps; the final question invites repair.",
      ],
    },
    pitfalls: [
      "Starting without a preview, so the listener cannot predict the length.",
      "Using 'and then' for every step, which makes all steps sound equal.",
      "Skipping a step you think is obvious (logging in, saving the file).",
      "Mixing 'you' instructions with passive description in the same sentence.",
    ],
    checks: [
      { question: "What is the purpose of saying 'There are four steps' at the start?", answer: "It previews the process so the listener knows how much information to expect." },
      { question: "Give four sequence markers you could use.", answer: "Examples: first, then/next, after that/once that's done, finally." },
      { question: "What warning does Priya give about the PIN?", answer: "It is not the same as the email password; it is a separate four-digit number." },
      { question: "When is the passive more suitable than 'you + verb'?", answer: "When describing a general or scientific process where the person doing it is not important." },
      { question: "How does Leo check he has understood?", answer: "He says 'let me see if I've got the sequence' and restates the steps in order." },
    ],
    studyMinutes: 23,
  },

  "Giving a short opinion with one reason": {
    lectureTitle: "Opinion + Reason + Example: The Minimum Complete Turn",
    learningOutcomes: [
      "State a clear position in the first sentence.",
      "Support it with one developed reason, not a list.",
      "Add a brief example or consequence.",
      "Finish by restating or linking back to the question.",
    ],
    whyItMatters:
      "In seminars and speaking tests, a bare opinion ('I think yes') earns little credit. One well-developed reason shows reasoning and is more persuasive than three undeveloped ones.",
    preTask:
      "Decide quickly: should university attendance be compulsory? Write 'yes' or 'no' and one reason in five words.",
    input: {
      kind: "dialogue",
      title: "First-year seminar: should attendance be compulsory?",
      text: `Tutor: Let's go round the group quickly. The question is: should attendance at first-year lectures be compulsory? I'd like a clear position and a reason from each of you. Sofia, would you start?
Student A (Sofia): Sure. In my view, attendance should be compulsory in the first year. The main reason is that new students often don't know how to manage their time yet. If attendance is optional, it's very easy to miss one lecture, then two, and then fall behind without noticing. For example, my cousin skipped lectures in his first term and failed two modules. So I think a rule helps students build good habits early.
Tutor: Thank you. Clear position, one reason, and an example. Kwame?
Student B (Kwame): I see it differently. I don't think it should be compulsory, mainly because many students have jobs or family responsibilities. If they have to attend every lecture, some of them might have to choose between university and paying their rent. Recorded lectures solve this problem. A student who works in the evening can still watch the lecture the next morning. So I'd say flexibility is more important than a strict rule.
Tutor: Good. Notice that Kwame used "mainly because". Lin, what do you think?
Student C (Lin): Umm, I think, yes, compulsory. Because it's good. And also teachers can see students, and it's more serious, and the students learn more, and also it's important for friends.
Tutor: Okay, thank you, Lin. You have some good ideas there, but I'd like you to try again. This time, choose just one of those reasons and develop it. Take a few seconds.
Student C (Lin): Okay. I think attendance should be compulsory, because being in the room helps students ask questions immediately. When I watch a recording, I can't ask the lecturer anything, so I often stay confused. In a live lecture, I can put my hand up or ask at the end. So for me, being there makes learning faster.
Tutor: That's much stronger. Can anyone say why?
Student A (Sofia): She picked one reason and explained it, and the example was from her own experience.
Tutor: Exactly. One reason, developed, is better than five reasons, listed. In a short turn, you don't have time to support five ideas, so the listener remembers none of them.
Student B (Kwame): So it's like quality over quantity.
Tutor: Precisely. Position, reason, example, and a short link back to the question.`,
    },
    genreMoves: [
      { move: "Position", signal: "In my view, attendance should be compulsory...", purpose: "Answers the question directly." },
      { move: "Reason", signal: "The main reason is that... / mainly because...", purpose: "Gives the logic behind the opinion." },
      { move: "Example or consequence", signal: "For example... / If..., then...", purpose: "Makes the reason concrete." },
      { move: "Link back", signal: "So I think... / So for me...", purpose: "Closes the turn and restates the stance." },
    ],
    teach: [
      "A complete short opinion turn has four moves: position, reason, example, link back. You can do all four in 30-40 seconds.",
      "Lead with the position. Listeners in English academic settings expect the answer first, then the support.",
      "Choose your strongest reason, not your first one. Lin's first attempt listed five ideas and developed none.",
      "Develop the reason with 'If... then...' or a concrete example. Development is what turns an opinion into an argument.",
      "Signal the reason with 'The main reason is that...' rather than starting with 'Because...', which is grammatically incomplete as a standalone sentence.",
    ],
    keyLanguage: [
      { phrase: "In my view, ...", meaning: "Introduces a personal position formally.", academicUse: "Seminar contributions and test answers.", weakAlternative: "I think yes." },
      { phrase: "The main reason is that...", meaning: "Introduces one key reason.", academicUse: "Focusing a short argument.", weakAlternative: "Because it's good." },
      { phrase: "For example, ...", meaning: "Introduces concrete support.", academicUse: "Illustrating a general reason.", weakAlternative: "Like, umm, you know..." },
      { phrase: "I see it differently.", meaning: "Signals a contrasting position politely.", academicUse: "Taking an opposite view in a seminar round.", weakAlternative: "No, that's wrong." },
      { phrase: "So for me, ...", meaning: "Links back to the stance at the end.", academicUse: "Closing a short opinion turn.", weakAlternative: "That's it." },
    ],
    seminarPrompts: [
      "Which turn did you find most persuasive: Sofia's, Kwame's, or Lin's second attempt? Why?",
      "Is a personal example strong enough evidence in an academic seminar?",
      "Why might listing many reasons feel safer to a speaker even though it is weaker?",
    ],
    productionBrief: {
      task: "Answer one prompt with a 45-second opinion turn: 'Should universities ban phones in lectures?' or 'Is group work better than individual work?' Use position, one reason, an example, and a link back.",
      timeMinutes: 2,
      wordOrSpeakTarget: "45 seconds (about 90-100 words)",
      successCriteria: [
        "States a clear position in the first sentence.",
        "Develops exactly one main reason.",
        "Includes a specific example or 'if... then' consequence.",
        "Closes with a link back to the question.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second opinion turn",
      text: "In my view, universities should not ban phones in lectures. The main reason is that many students use their phones as learning tools, not just for social media. For example, I often check the meaning of a new term during a lecture, or I take a photo of a complex diagram so I can study it later. If phones were banned, students like me would actually understand less. So for me, the solution is clear rules about how phones are used, not a complete ban.",
      annotations: [
        "'In my view... should not ban' gives the position immediately.",
        "'The main reason is that' signals one focused reason.",
        "'For example, I often check...' makes the reason concrete.",
        "'If phones were banned, students like me would...' adds a consequence.",
        "'So for me, the solution is...' links back and adds a nuance.",
      ],
    },
    pitfalls: [
      "Listing four or five reasons with no development.",
      "Starting with background and giving the opinion only at the end.",
      "Using 'Because...' as a full sentence on its own.",
      "Ending abruptly with 'That's all' instead of a link back.",
    ],
    checks: [
      { question: "What are the four moves of a short opinion turn?", answer: "Position, reason, example (or consequence), link back." },
      { question: "What was wrong with Lin's first answer?", answer: "She listed many reasons but developed none, so the turn was unfocused." },
      { question: "How did Lin improve her second answer?", answer: "She chose one reason (asking questions immediately) and explained it with her own experience." },
      { question: "Rewrite 'Because it's cheaper.' as a stronger reason sentence.", answer: "Example: The main reason is that it's cheaper, so students on low incomes can access it." },
      { question: "Why is one developed reason better than several listed ones in a short turn?", answer: "There is not enough time to support several reasons, so the listener remembers none; one developed reason is clearer and more persuasive." },
    ],
    studyMinutes: 22,
  },

  "Agreeing and disagreeing with soft language": {
    lectureTitle: "Disagreeing Without Damage: Soft Language in Seminars",
    learningOutcomes: [
      "Acknowledge another speaker's point before responding.",
      "Disagree using softeners and hedges.",
      "Express partial agreement with 'up to a point'.",
      "Keep the focus on ideas, not on the person.",
    ],
    whyItMatters:
      "Seminars reward students who can disagree and still keep the discussion friendly. Direct contradiction ('You're wrong') can close a conversation; soft disagreement keeps it open and makes your point more likely to be heard.",
    preTask:
      "Write down how you would disagree with a friend in your first language. Is it direct or indirect?",
    input: {
      kind: "dialogue",
      title: "Seminar: should group projects receive one shared mark?",
      text: `Tutor: Today's question: should everyone in a group project get the same mark? Hana, you said you had strong feelings about this.
Student A (Hana): Yes. I think everyone should get the same mark. The whole point of group work is learning to collaborate. If we get individual marks, people stop helping each other and just protect their own section.
Student B (Tom): I see what you mean, Hana, and collaboration is definitely important. But I'm not sure that one mark is fair. In my last project, one person did almost nothing, and he got the same grade as the rest of us.
Student A (Hana): That's true, that does happen. But wouldn't individual marks make the group less of a team?
Student C (Aisha): I agree with Tom up to a point. Free riders are a real problem. However, I don't think fully individual marks are the answer either. Maybe a mix would work better. For example, seventy percent for the group product and thirty percent for individual contribution.
Student B (Tom): That's an interesting idea. How would the tutor measure the individual part, though?
Student C (Aisha): Perhaps through peer assessment. Each member rates the others anonymously.
Student A (Hana): Hmm. I can see the logic, but I'm a bit worried that peer assessment could become personal. If two students don't like each other, they might give unfair scores.
Student D (Marco): That's a fair point, Hana. Although, if the scores are averaged across all members, one unfair rating wouldn't change much.
Student A (Hana): Okay, I hadn't thought of that. That might reduce the problem.
Tutor: Good. Notice what's happening. Nobody has said "you're wrong", but you've disagreed several times. Tom, what phrase did you use when you disagreed with Hana?
Student B (Tom): I said, "I see what you mean, but I'm not sure..."
Tutor: Exactly. You recognised her point before giving yours. And Aisha said "I agree up to a point". What does that do?
Student C (Aisha): It shows I partly agree, so it's not a complete rejection.
Tutor: Right. And Hana, you changed your mind slightly at the end. That's also a skill. In a good seminar, people move their positions when they hear a better argument.
Student A (Hana): I still think the group mark should be the biggest part, though.
Tutor: Which is a perfectly reasonable position. So where has the group landed?
Student D (Marco): Mostly a shared mark, with a smaller individual part based on averaged peer ratings.`,
    },
    genreMoves: [
      { move: "Acknowledge", signal: "I see what you mean, and... is definitely important.", purpose: "Shows you listened before responding." },
      { move: "Soft disagreement", signal: "But I'm not sure that...", purpose: "Disagrees without attacking." },
      { move: "Partial agreement", signal: "I agree with Tom up to a point. However...", purpose: "Accepts part of a view and qualifies it." },
      { move: "Concern framed as worry", signal: "I'm a bit worried that...", purpose: "Raises an objection as a personal concern." },
      { move: "Concede and adjust", signal: "Okay, I hadn't thought of that.", purpose: "Shows openness to a better argument." },
    ],
    teach: [
      "Use the pattern acknowledge + but + softened point. 'I see what you mean, but I'm not sure that...' is the most useful disagreement frame at this level.",
      "Softeners include 'I'm not sure', 'a bit', 'perhaps', 'might', and negative questions ('wouldn't that...?'). They lower the force of disagreement without hiding your view.",
      "'I agree up to a point' and 'That's true, but...' let you partially agree. Most real seminar positions are partial, not total.",
      "Disagree with the idea, not the person. Say 'that approach might...', not 'you are...'.",
      "Changing your mind ('I hadn't thought of that') is a sign of good academic thinking, not a loss.",
    ],
    keyLanguage: [
      { phrase: "I see what you mean, but I'm not sure that...", meaning: "Acknowledges then disagrees softly.", academicUse: "Responding to a classmate's argument.", weakAlternative: "No, I disagree." },
      { phrase: "I agree up to a point. However, ...", meaning: "Partial agreement with a limit.", academicUse: "Qualifying someone else's claim.", weakAlternative: "Yes but no." },
      { phrase: "That's a fair point, although...", meaning: "Accepts validity and adds a counterpoint.", academicUse: "Building on an objection.", weakAlternative: "Okay but you're wrong." },
      { phrase: "Wouldn't that mean...?", meaning: "Disagrees through a question.", academicUse: "Testing the consequence of an idea politely.", weakAlternative: "That's stupid because..." },
      { phrase: "I hadn't thought of that.", meaning: "Concedes a new point.", academicUse: "Showing openness to persuasion.", weakAlternative: "Whatever." },
    ],
    seminarPrompts: [
      "Find three different ways people disagree in the dialogue. Which is the softest?",
      "Can disagreement be too soft? What happens if nobody can tell you disagree?",
      "How does culture affect how direct disagreement should be in a seminar?",
    ],
    productionBrief: {
      task: "In groups of three, discuss: 'Should homework be graded?' Each person must agree with someone, disagree softly with someone, and use partial agreement once. One person closes by summarising where the group landed.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 minutes of group discussion; each speaker at least 3 turns",
      successCriteria: [
        "Acknowledges before disagreeing every time.",
        "Uses at least two different softeners (not sure, perhaps, a bit, might).",
        "Uses 'up to a point' or 'That's true, but' at least once.",
        "Discussion ends with a clear group summary.",
      ],
    },
    annotatedModel: {
      label: "Model disagreement turn",
      text: "I see what you mean about grades making students take homework seriously, and that's definitely true for some people. But I'm not sure that grading every task is the best way. If every exercise counts, students might be afraid to make mistakes, and mistakes are how we learn. Perhaps a better option would be to grade only two or three major tasks and give feedback on the rest. Wouldn't that keep the motivation without the stress?",
      annotations: [
        "'I see what you mean about grades...' paraphrases the other view before responding.",
        "'and that's definitely true for some people' is partial agreement.",
        "'But I'm not sure that...' is a softened disagreement.",
        "'Perhaps a better option would be' offers an alternative rather than only criticising.",
        "'Wouldn't that...?' ends with a negative question that invites response.",
      ],
    },
    pitfalls: [
      "Starting with 'No' or 'You're wrong', which sounds aggressive in English academic settings.",
      "Softening so much that nobody realises you disagree.",
      "Disagreeing with the person ('You always say...') rather than the idea.",
      "Never changing your position, even when someone gives a better argument.",
    ],
    checks: [
      { question: "What is the three-part pattern for soft disagreement?", answer: "Acknowledge the point, then 'but', then a softened counterpoint." },
      { question: "List three softeners from the lesson.", answer: "Examples: I'm not sure, a bit, perhaps, might, wouldn't that...?" },
      { question: "What does 'I agree up to a point' communicate?", answer: "Partial agreement: you accept some of the idea but not all of it." },
      { question: "How does Hana show openness near the end?", answer: "She says 'I hadn't thought of that' and accepts the averaging idea might reduce the problem." },
      { question: "Rewrite 'That's wrong' as a soft disagreement.", answer: "Example: I see your point, but I'm not sure that's always the case." },
    ],
    studyMinutes: 23,
  },

  "Asking clarifying questions in a seminar": {
    lectureTitle: "Clarifying Questions: Getting Precision in Discussion",
    learningOutcomes: [
      "Ask questions that clarify meaning, evidence, or examples.",
      "Use indirect question forms for politeness.",
      "Frame questions by referring to what the speaker said.",
      "Follow up when the first answer is still unclear.",
    ],
    whyItMatters:
      "A good clarifying question improves the whole seminar. It helps the speaker sharpen their point and helps quieter classmates who were confused but did not ask.",
    preTask:
      "Write down one question you could ask about any reading: about a word, about the evidence, or about an example.",
    input: {
      kind: "dialogue",
      title: "Reading seminar: sleep and memory",
      text: `Tutor: So, the article argues that sleep plays a key role in consolidating memory. Who'd like to start?
Student A (Jun): I can. The author says that students who sleep after studying remember more than students who stay awake. So the main idea is that sleep is not just rest; it's part of learning.
Student B (Elena): Could I ask a question about that? When you say "remember more", do you know how much more? Was it a big difference?
Student A (Jun): Hmm, I think the article mentioned about twenty percent better recall in one study.
Student B (Elena): And was that tested the next day, or a week later?
Student A (Jun): Good question. I think it was the next morning. I'm not completely sure.
Tutor: It was the next morning. That's an important detail. Why does it matter, Elena?
Student B (Elena): Because if it's only the next morning, we don't know if the effect lasts.
Tutor: Exactly.
Student C (Farid): Sorry, I'd like to go back to a word. The article uses "consolidating" a lot. I looked it up, but I'm still not clear what it means in this context. Could someone explain?
Student A (Jun): I understood it as making a memory stronger and more permanent, like moving it from short-term to long-term memory.
Tutor: That's a good definition.
Student C (Farid): Thanks. So, could you give an example of consolidation in everyday study?
Student A (Jun): Maybe like this: you learn new vocabulary in the evening, and after you sleep, you can remember it more easily than before you slept.
Student D (Grace): I have a different kind of question. The article says naps also help. Does it say how long a nap needs to be?
Tutor: Does anyone know?
Student A (Jun): I don't think it gave a specific number.
Student D (Grace): I wonder whether that means we should be careful about the nap claim, then. If there's no detail, it might be based on weaker evidence.
Tutor: That's a really sharp point, Grace. You're asking about the quality of the evidence, not just the meaning.
Student B (Elena): Can I ask one more thing? Do you know if the participants were students like us, or a different group?
Tutor: They were university students, mostly aged eighteen to twenty-two.
Student B (Elena): Okay, so the findings are probably relevant to us, at least for next-day recall.
Tutor: Good. So we've had questions about numbers, timing, vocabulary, examples, and evidence quality. That's exactly what clarifying questions should do.`,
    },
    genreMoves: [
      { move: "Ask to enter", signal: "Could I ask a question about that?", purpose: "Takes the floor politely." },
      { move: "Refer back to the speaker", signal: "When you say 'remember more', ...", purpose: "Anchors the question to exact words." },
      { move: "Clarify a term", signal: "I'm still not clear what it means in this context.", purpose: "Targets vocabulary in context." },
      { move: "Ask for an example", signal: "Could you give an example of...?", purpose: "Makes an abstract idea concrete." },
      { move: "Question the evidence", signal: "I wonder whether that means we should be careful about...", purpose: "Moves from meaning to evaluation." },
    ],
    teach: [
      "Clarifying questions fall into four types: meaning (what does X mean?), detail (how much? when?), example (could you give an example?), and evidence (how do we know?).",
      "Anchor questions to the speaker's words: 'When you say X...'. This shows you listened and makes the question precise.",
      "Use indirect forms to soften: 'Do you know if...?', 'I wonder whether...', 'Could you explain...?'. Note the word order: 'Do you know how long it needs to be?' not 'how long does it need to be?'",
      "Follow up when needed. Elena asks a second question about timing after the first answer, which reveals an important limitation.",
      "Evidence questions are the most advanced. Grace's question about nap length shows critical reading, not just comprehension.",
    ],
    keyLanguage: [
      { phrase: "When you say..., do you mean...?", meaning: "Clarifies by quoting the speaker.", academicUse: "Checking the meaning of a classmate's claim.", weakAlternative: "What do you mean?" },
      { phrase: "Could you give an example of...?", meaning: "Requests concrete illustration.", academicUse: "Making abstract ideas usable.", weakAlternative: "Example?" },
      { phrase: "Do you know if...?", meaning: "Indirect question for information.", academicUse: "Asking about study details or participants.", weakAlternative: "Is it students or not?" },
      { phrase: "I'm still not clear what... means in this context.", meaning: "Signals continued confusion about a term.", academicUse: "Asking about discipline-specific vocabulary.", weakAlternative: "I don't know this word." },
      { phrase: "I wonder whether that means...", meaning: "Raises an evaluative question tentatively.", academicUse: "Questioning evidence strength.", weakAlternative: "That's not true." },
    ],
    seminarPrompts: [
      "Which question in the dialogue was most useful for understanding the article's limits?",
      "Why might students avoid asking clarifying questions? How could a tutor encourage them?",
      "What is the difference between a clarifying question and a challenging question?",
    ],
    productionBrief: {
      task: "Your partner summarises a short article (any topic) in 60 seconds. You must ask four clarifying questions, one of each type: meaning, detail, example, evidence. Use at least two indirect forms.",
      timeMinutes: 4,
      wordOrSpeakTarget: "60s summary + about 2 minutes of questions and answers",
      successCriteria: [
        "Asks one question of each type (meaning, detail, example, evidence).",
        "Anchors at least one question with 'When you say...'.",
        "Uses correct word order in indirect questions.",
        "Asks one follow-up when an answer is incomplete.",
      ],
    },
    annotatedModel: {
      label: "Model question sequence",
      text: "Could I ask a question about that? When you say the app 'improved' writing, do you mean grammar accuracy or overall marks? ... Okay, grammar. And do you know how long the students used it for? ... Six weeks, right. Could you give an example of the kind of feedback it gave? ... That's helpful. I wonder whether six weeks is long enough to know if the improvement lasts.",
      annotations: [
        "'Could I ask a question about that?' enters politely and links to the previous turn.",
        "'When you say improved, do you mean... or...?' anchors to the speaker's word and offers choices.",
        "'do you know how long...' is an indirect detail question with correct statement word order.",
        "'Could you give an example' requests concreteness.",
        "'I wonder whether six weeks is long enough' is a tentative evidence question.",
      ],
    },
    pitfalls: [
      "Asking 'What do you mean?' with no reference, so the speaker does not know which part to explain.",
      "Using question word order inside indirect questions ('Do you know how long does it take?').",
      "Asking several questions in one turn so the speaker can only answer one.",
      "Staying silent when confused and hoping someone else will ask.",
    ],
    checks: [
      { question: "Name the four types of clarifying question.", answer: "Meaning, detail, example, evidence." },
      { question: "Correct this: 'Do you know when was the study done?'", answer: "Do you know when the study was done?" },
      { question: "Why was Elena's follow-up about timing important?", answer: "It revealed that the effect was only tested the next morning, so we do not know if it lasts." },
      { question: "What kind of question did Grace ask about naps?", answer: "An evidence question: she noted the lack of detail and suggested the claim might be weaker." },
      { question: "Write a clarifying question about the word 'sustainable' using a speaker's words.", answer: "Example: When you say 'sustainable', do you mean environmentally or financially?" },
    ],
    studyMinutes: 23,
  },

  "Summarizing a short text in 60 seconds": {
    lectureTitle: "The 60-Second Oral Summary: Main Idea, Key Support, No Opinions",
    learningOutcomes: [
      "Identify the main idea and two key supporting points of a short text.",
      "Report the source using reporting verbs.",
      "Paraphrase instead of reading sentences aloud.",
      "Keep personal opinion out of a summary.",
    ],
    whyItMatters:
      "Oral summaries are used in seminars, integrated speaking tests, and group projects. A good summary is short, neutral, and organised, so others can build on it.",
    preTask:
      "Think of an article or video you saw recently. Can you say its main idea in one sentence of fifteen words or fewer?",
    input: {
      kind: "dialogue",
      title: "Tutorial: summarising a text on urban green spaces",
      text: `Tutor: Okay, you've all read the short article about urban green spaces. I'd like one of you to summarise it in about sixty seconds. Ben, would you try?
Student A (Ben): Okay. So, the article is about parks. It says parks are good. In the city there are many problems, like pollution and stress, and parks help. Also, the writer thinks we need more parks, and I agree, because in my city there are no parks, and it's really bad. Also there is a study about trees. And money is a problem for parks.
Tutor: Thanks, Ben. You've picked up several ideas from the text. Can anyone suggest how this could be improved?
Student B (Nadia): Maybe start with the main idea more clearly. "Parks are good" is a bit general.
Student A (Ben): True. What would you say?
Student B (Nadia): Something like, "The article argues that green spaces improve both physical and mental health in cities."
Tutor: Good. Notice the reporting verb, "argues". What else?
Student C (Owen): Ben gave his own opinion. He said "I agree" and talked about his city. I thought a summary shouldn't include that.
Tutor: That's right. In a summary, you report the writer's ideas. Your opinion comes later, if someone asks. Anything else?
Student B (Nadia): The ideas weren't in order. The study about trees came near the end, but it's actually the main evidence.
Tutor: Excellent point. Let me give you a simple shape. One: name the source and the main idea. Two: give the first key point with its support. Three: give the second key point. Four: a closing sentence that says what the writer concludes. That's enough for sixty seconds.
Student A (Ben): Can I try again?
Tutor: Please.
Student A (Ben): Okay. The article, from a city planning magazine, argues that green spaces improve both physical and mental health in urban areas. First, it reports a study showing that people living within five hundred metres of a park had lower stress levels than people living further away. Second, the writer explains that trees reduce air pollution and lower street temperatures in summer. However, the article also points out that many cities find parks expensive to maintain. The writer concludes that city governments should treat parks as health infrastructure, not as a luxury.
Tutor: That's a big improvement. How long was it?
Student C (Owen): About fifty seconds.
Tutor: And what did Ben do differently with language?
Student B (Nadia): He used reporting verbs: "argues", "reports", "explains", "points out", "concludes".
Tutor: Exactly. And he didn't read from the text. He paraphrased. That's the summary skill.`,
    },
    genreMoves: [
      { move: "Source + main idea", signal: "The article, from..., argues that...", purpose: "Identifies the text and its central claim." },
      { move: "Key point 1 with support", signal: "First, it reports a study showing...", purpose: "Gives the strongest evidence." },
      { move: "Key point 2", signal: "Second, the writer explains...", purpose: "Adds a second main idea." },
      { move: "Counterpoint (optional)", signal: "However, the article also points out...", purpose: "Shows the text's balance." },
      { move: "Writer's conclusion", signal: "The writer concludes that...", purpose: "Closes with the text's final message." },
    ],
    teach: [
      "A 60-second summary has four parts: source and main idea, key point one, key point two, the writer's conclusion. Anything else is optional.",
      "Use a range of reporting verbs: argues, reports, explains, points out, suggests, concludes. They keep the focus on the writer and add variety.",
      "Leave out your opinion. Phrases like 'I agree' or 'in my city' turn a summary into a discussion.",
      "Order ideas by importance, not by the order you remember them. The main evidence should come early.",
      "Paraphrase from notes, not from the text. Write five or six keywords, then speak. Reading sentences aloud is not summarising.",
    ],
    keyLanguage: [
      { phrase: "The article argues that...", meaning: "Introduces the main claim of a source.", academicUse: "Opening an oral or written summary.", weakAlternative: "The article is about parks." },
      { phrase: "It reports a study showing that...", meaning: "Introduces evidence from the text.", academicUse: "Summarising research findings.", weakAlternative: "There is a study." },
      { phrase: "The writer also points out that...", meaning: "Adds a point, often a limitation.", academicUse: "Reporting balance or counterpoints.", weakAlternative: "Also money is a problem." },
      { phrase: "The writer concludes that...", meaning: "Reports the final message.", academicUse: "Closing a summary.", weakAlternative: "And that's the end." },
      { phrase: "In short, the main message is...", meaning: "Gives a compressed restatement.", academicUse: "Ending a very short summary.", weakAlternative: "So yeah, parks good." },
    ],
    seminarPrompts: [
      "Why is it tempting to add your own opinion when summarising? When is it appropriate?",
      "How do reporting verbs show the writer's attitude? Compare 'claims' and 'shows'.",
      "What should you cut first if your summary is running over 60 seconds?",
    ],
    productionBrief: {
      task: "Read a short article (200-300 words) for three minutes. Write a maximum of six keywords. Then summarise it aloud in 60 seconds using the four-part shape and at least three reporting verbs. Record and time yourself.",
      timeMinutes: 5,
      wordOrSpeakTarget: "60 seconds (about 120-140 words)",
      successCriteria: [
        "Names the source and main idea in the first sentence.",
        "Includes two key points with support, in order of importance.",
        "Uses at least three different reporting verbs.",
        "Contains no personal opinion and no sentences read from the text.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second summary",
      text: "The article, published in a university newsletter, argues that short daily writing sessions are more effective than long weekly ones. First, it reports a survey of two hundred students, which found that those who wrote for twenty minutes a day finished their dissertations earlier. Second, the writer explains that daily writing reduces anxiety, because each session feels manageable. However, the article also points out that the survey relied on self-reported data. The writer concludes that supervisors should encourage daily writing habits from the first term.",
      annotations: [
        "'The article, published in... argues that' gives source and main claim together.",
        "'First, it reports a survey of two hundred students' leads with the strongest evidence.",
        "'Second, the writer explains... because' gives a second point with its reason.",
        "'However, the article also points out' includes the text's own limitation, staying neutral.",
        "'The writer concludes that' closes with the writer's message, not the speaker's opinion.",
      ],
    },
    pitfalls: [
      "Starting with 'The article is about...' and never stating the actual argument.",
      "Adding 'I agree' or personal examples.",
      "Reading sentences from the text instead of paraphrasing.",
      "Including small details and missing the main evidence.",
    ],
    checks: [
      { question: "What are the four parts of a 60-second summary?", answer: "Source and main idea, key point one, key point two, the writer's conclusion." },
      { question: "Name four reporting verbs from the lesson.", answer: "Examples: argues, reports, explains, points out, concludes, suggests." },
      { question: "What were the three problems with Ben's first summary?", answer: "A vague main idea, personal opinion, and ideas in the wrong order (main evidence came late)." },
      { question: "Why should you write keywords rather than full sentences before summarising?", answer: "Keywords force you to paraphrase; full sentences lead to reading the text aloud." },
      { question: "Improve this opening: 'The text is about sleep.'", answer: "Example: The article argues that regular sleep improves students' memory and exam performance." },
    ],
    studyMinutes: 24,
  },

  "Emphasizing key words for intelligibility": {
    lectureTitle: "Stress the Message: Making Key Words Stand Out",
    learningOutcomes: [
      "Identify content words that carry the message in a sentence.",
      "Use stress (louder, longer, higher) to highlight key information.",
      "Shift stress to show contrast or correction.",
      "Reduce stress on function words so key words stand out.",
    ],
    whyItMatters:
      "Listeners in English rely on stressed words to follow meaning. If every word has equal weight, listeners struggle even when grammar and vocabulary are correct. Emphasis is a fast way to sound clearer.",
    preTask:
      "Say this sentence three times, each time stressing a different word: 'I didn't say she failed the exam.' How does the meaning change?",
    input: {
      kind: "lecture_transcript",
      title: "Mini-lecture: using stress to guide your listener",
      text: `Lecturer: Let's start with a question. When people say a speaker is "hard to follow", what do they usually mean? Often, it isn't about accent or grammar. It's about emphasis. The listener can't tell which words matter.

English is what we call a stress-timed language. In a typical sentence, some words are strong and some are weak. The strong ones are usually content words: nouns, main verbs, adjectives, and adverbs. The weak ones are function words: articles, prepositions, auxiliaries, and pronouns.

Listen to this sentence: "The RESULTS show a CLEAR INCREASE in STUDENT SATISFACTION." I've stressed "results", "clear", "increase", "student", and "satisfaction". If you only heard those five words, you'd still understand the message. That's the point. Stressed words carry the meaning.

Now, how do we stress a word? Three things happen together. The stressed syllable is a little louder, a little longer, and usually a little higher in pitch. You don't need to shout. Just lengthen the vowel and lift your voice slightly.

The second idea is contrastive stress. Sometimes we move the stress to show a difference or a correction. Imagine a student says, "The survey had two hundred participants." And you reply, "Actually, it had two THOUSAND participants." The stress on "thousand" tells the listener exactly what you're correcting. You don't need to repeat the whole sentence with equal stress.

Here's another example from a seminar. "I'm not saying the method is WRONG. I'm saying it's INCOMPLETE." The two stressed words create the contrast. Without that stress, listeners might miss your point completely.

Third, and this is where many learners struggle: if you want key words to stand out, the other words must be weaker. Many speakers give every word the same strength, so nothing stands out. Practise reducing words like "to", "of", "and", "the". For example, "a lot of" often sounds more like "a LOT-uv".

So, a practical routine. Before you give a short talk, take one key sentence and underline the words that carry your message. Usually that's three to five words. Then say the sentence, making those words longer and slightly higher. Record it. When you play it back, ask yourself: if I only heard the stressed words, would I get the message?

Finally, a warning. Don't stress too many words. If everything is emphasised, nothing is. Choose carefully, and your listeners will thank you.`,
    },
    genreMoves: [
      { move: "Problem framing", signal: "When people say a speaker is 'hard to follow'...", purpose: "Connects the skill to a real listener problem." },
      { move: "Concept explanation", signal: "Some words are strong and some are weak.", purpose: "Introduces content versus function words." },
      { move: "Demonstration", signal: "Listen to this sentence...", purpose: "Shows the concept in action." },
      { move: "Extension", signal: "The second idea is contrastive stress.", purpose: "Adds a more advanced use." },
      { move: "Practical routine and warning", signal: "So, a practical routine... Finally, a warning.", purpose: "Turns theory into practice." },
    ],
    teach: [
      "Content words (nouns, main verbs, adjectives, adverbs) usually carry stress; function words (the, of, to, is) are usually weak.",
      "Stress combines three features: louder, longer, higher. Lengthening the vowel is often the easiest one to control.",
      "Contrastive stress moves emphasis to the word you are correcting or comparing: 'It's not the METHOD, it's the SAMPLE.'",
      "Weakening function words is as important as stressing content words. Contrast creates clarity.",
      "Choose three to five key words per sentence. Stressing everything removes the signal.",
    ],
    keyLanguage: [
      { phrase: "The KEY point here is...", meaning: "Stressing 'key' signals importance.", academicUse: "Highlighting the main message in a talk.", weakAlternative: "the key point here is (flat, equal stress)" },
      { phrase: "I'm not saying it's WRONG; I'm saying it's INCOMPLETE.", meaning: "Contrastive stress clarifies a nuance.", academicUse: "Refining your position in debate.", weakAlternative: "It is not wrong but incomplete (no contrast)." },
      { phrase: "Actually, it was two THOUSAND.", meaning: "Corrects one detail with stress.", academicUse: "Polite factual correction.", weakAlternative: "No, no, you are wrong, it is two thousand." },
      { phrase: "What MATTERS most is...", meaning: "Cleft structure with stress for focus.", academicUse: "Foregrounding a priority.", weakAlternative: "And also one thing is important..." },
      { phrase: "The results show a CLEAR INCREASE.", meaning: "Stress on the finding itself.", academicUse: "Reporting data in speech.", weakAlternative: "THE results SHOW A clear INCREASE (random stress)." },
    ],
    seminarPrompts: [
      "Does your first language use stress to show contrast, or other methods such as word order or particles?",
      "Why might stressing every word sound aggressive or tiring to a listener?",
      "How could you mark stress in your notes before giving a presentation?",
    ],
    productionBrief: {
      task: "Choose three sentences from a recent summary or opinion turn. Underline three to five key words in each. Record all three sentences, then record a 45-second turn using one contrastive stress ('not X, but Y'). Listen back and check whether the key words stand out.",
      timeMinutes: 3,
      wordOrSpeakTarget: "3 marked sentences + 45-second turn",
      successCriteria: [
        "Key words are audibly longer and higher than function words.",
        "Function words (the, of, to, and) are reduced.",
        "One clear contrastive stress is used correctly.",
        "No more than five stressed words per sentence.",
      ],
    },
    annotatedModel: {
      label: "Model turn with stress marked in capitals",
      text: "The study found that ONLINE students performed just as WELL as students in the CLASSROOM. But I'm not saying online learning is BETTER. I'm saying it can be EQUAL, if the course is well DESIGNED. The KEY factor seems to be regular FEEDBACK, not the LOCATION.",
      annotations: [
        "'ONLINE... CLASSROOM' stresses the two things being compared.",
        "'not saying... BETTER... saying... EQUAL' uses contrastive stress to refine the claim.",
        "'well DESIGNED' places stress on the condition that matters.",
        "'KEY factor... FEEDBACK, not the LOCATION' highlights the main point and its contrast.",
        "Function words like 'the', 'that', 'as', 'if' stay weak so the key words stand out.",
      ],
    },
    pitfalls: [
      "Giving every word equal weight, so listeners cannot find the message.",
      "Shouting instead of lengthening and lifting stressed syllables.",
      "Stressing function words ('I am going TO the library') by habit.",
      "Over-stressing, so the speech sounds dramatic or angry.",
    ],
    checks: [
      { question: "Which types of word are usually stressed in English?", answer: "Content words: nouns, main verbs, adjectives, adverbs." },
      { question: "What three changes make a syllable stressed?", answer: "It is louder, longer, and usually higher in pitch." },
      { question: "What is contrastive stress?", answer: "Moving stress to a word to show correction or contrast, e.g. 'two THOUSAND, not two hundred'." },
      { question: "Why must function words be weaker?", answer: "Key words only stand out if the surrounding words are reduced." },
      { question: "Mark the stress: 'The main problem is the cost, not the time.'", answer: "The MAIN PROBLEM is the COST, not the TIME." },
    ],
    studyMinutes: 22,
  },

  "Reducing fillers with silent pauses": {
    lectureTitle: "From 'Umm' to Silence: Replacing Fillers with Planned Pauses",
    learningOutcomes: [
      "Measure your own filler rate from a recording.",
      "Replace fillers with short silent pauses at thought boundaries.",
      "Use 'buying time' phrases that sound purposeful.",
      "Pause before key information to add emphasis.",
    ],
    whyItMatters:
      "Fillers like 'umm', 'like', and 'you know' make speakers sound less prepared, even when their ideas are good. A silent pause of half a second sounds confident and gives you the same thinking time.",
    preTask:
      "Record yourself answering 'What did you study this week?' for 30 seconds. Count your fillers before the lesson.",
    input: {
      kind: "dialogue",
      title: "Speaking clinic: reviewing a recording",
      text: `Tutor: Okay, Ravi, let's listen to your recording from last week. You were explaining why you chose your course. Here's the transcript I typed up.
Student A (Ravi): Oh no. I'm worried.
Tutor: Don't be. It's useful. Read the first part aloud for me.
Student A (Ravi): "So, umm, I chose, like, engineering because, umm, you know, my father is, umm, an engineer, and, like, I always liked, umm, maths and, you know, building things."
Tutor: How many fillers can you count?
Student A (Ravi): Umm... sorry. Let me see. Four "umm", three "like", two "you know". Nine in one sentence.
Tutor: Right. Now, the ideas are good. Your father's job, your interest in maths, building things. Those are clear reasons. The fillers are just hiding them. Why do you think you use them?
Student A (Ravi): I suppose I'm thinking about the next word, and I don't want silence.
Tutor: Exactly. Most people use fillers because silence feels uncomfortable. But here's the thing: listeners hardly notice a short pause. What they notice is "umm". So we're going to replace fillers with silence.
Student A (Ravi): Just stop talking?
Tutor: For about half a second, yes. And the best place to pause is at the end of a thought group, before a new idea. Try it. Say the same sentence, but pause instead of using a filler.
Student A (Ravi): "I chose engineering... because my father is an engineer... and I've always liked maths... and building things."
Tutor: How did that feel?
Student A (Ravi): Strange. The pauses felt very long.
Tutor: They felt long to you. Let me play it back. Listen.
Student A (Ravi): Oh. Actually, they sound quite natural. It sounds like I'm thinking carefully.
Tutor: That's the effect. Now, sometimes you need longer than half a second. In that case, use a purposeful phrase instead of a filler. For example, "That's a good question", or "Let me think about how to put this". These buy time but sound deliberate.
Student A (Ravi): So "umm" sounds lost, but "let me think" sounds planned?
Tutor: Exactly. And one more technique. Pause just before an important word. "The main reason was... my father." The pause makes the listener pay attention.
Student A (Ravi): That's like a drum roll.
Tutor: A small one. So, for this week, record three answers of forty-five seconds each. Count fillers in each one. Your goal is to reduce them by half, not to zero. Zero isn't realistic, even for native speakers.
Student A (Ravi): Okay. Half by next week.`,
    },
    genreMoves: [
      { move: "Diagnose", signal: "How many fillers can you count?", purpose: "Makes the habit visible and measurable." },
      { move: "Explain the cause", signal: "Most people use fillers because silence feels uncomfortable.", purpose: "Reduces anxiety about the habit." },
      { move: "Model the replacement", signal: "Say the same sentence, but pause instead.", purpose: "Shows the alternative in practice." },
      { move: "Offer a backup strategy", signal: "Use a purposeful phrase instead of a filler.", purpose: "Covers longer thinking gaps." },
      { move: "Set a measurable goal", signal: "Reduce them by half, not to zero.", purpose: "Gives realistic practice targets." },
    ],
    teach: [
      "Measure first. Count fillers per 30 or 45 seconds from a recording. Most learners underestimate their rate by half.",
      "Silent pauses of 0.5-1 second sound thoughtful to listeners, even though they feel long to the speaker.",
      "Pause at thought-group boundaries (before 'because', 'and', 'but', a new clause), not in the middle of a phrase.",
      "For longer gaps, use purposeful time-buying phrases: 'That's a good question', 'Let me think about how to put this', 'What I mean is...'.",
      "A pause before a key word adds emphasis. Used sparingly, it is a presentation technique, not a hesitation.",
    ],
    keyLanguage: [
      { phrase: "[silent pause]", meaning: "Half-second silence at a boundary.", academicUse: "Replacing 'umm' between ideas.", weakAlternative: "umm / err / uh" },
      { phrase: "That's a good question.", meaning: "Buys time while acknowledging the asker.", academicUse: "Starting an answer to a difficult question.", weakAlternative: "Umm, umm, so..." },
      { phrase: "Let me think about how to put this.", meaning: "Signals deliberate thinking.", academicUse: "When reformulating a complex idea.", weakAlternative: "Like, you know, it's like..." },
      { phrase: "What I mean is...", meaning: "Introduces a clearer version of your point.", academicUse: "Self-repair without fillers.", weakAlternative: "You know what I mean?" },
      { phrase: "The main reason was... [pause] ...", meaning: "Pause before key information.", academicUse: "Adding emphasis in a short talk.", weakAlternative: "The main reason was, like, umm..." },
    ],
    seminarPrompts: [
      "Which filler do you use most, and in which language? Do you use the same filler in your first language?",
      "Is 'like' always a filler? Find one sentence where it has real meaning.",
      "Why might a speaker feel that a half-second pause is much longer than it is?",
    ],
    productionBrief: {
      task: "Record three 45-second answers to: 'Why did you choose your field of study?', 'What is one challenge of studying in English?', 'Describe a useful study habit.' Count fillers in each. In the second and third recordings, replace fillers with silent pauses and one time-buying phrase.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 x 45 seconds with filler count after each",
      successCriteria: [
        "Filler count is recorded for each attempt.",
        "Filler rate falls by at least 40% from attempt 1 to attempt 3.",
        "Pauses occur at thought-group boundaries, not mid-phrase.",
        "At least one purposeful time-buying phrase is used.",
      ],
    },
    annotatedModel: {
      label: "Before and after (pauses marked //)",
      text: "Before: 'Umm, one challenge is, like, the lectures are, you know, really fast, and, umm, I can't, like, take notes.' After: 'One challenge is the speed of lectures. // They're often very fast, // so it's difficult to take notes. // What I've started doing is // recording the lecture // and filling in my notes afterwards.'",
      annotations: [
        "Removed six fillers without removing any ideas.",
        "'One challenge is the speed of lectures. //' states the point, then pauses at a sentence boundary.",
        "'so it's difficult to take notes. //' pauses before introducing the solution.",
        "'What I've started doing is //' uses a frame phrase and a pause to build attention.",
        "The 'after' version is the same length in time but carries more content.",
      ],
    },
    pitfalls: [
      "Trying to reach zero fillers and freezing because of over-monitoring.",
      "Pausing in the middle of a phrase ('the // results of the // study').",
      "Replacing 'umm' with another filler like 'so' or 'basically' at every boundary.",
      "Never recording yourself, so you never know your real filler rate.",
    ],
    checks: [
      { question: "Why do most speakers use fillers?", answer: "Because silence feels uncomfortable while they plan the next words." },
      { question: "Where is the best place to put a silent pause?", answer: "At a thought-group boundary, before a new idea or clause." },
      { question: "Give two purposeful time-buying phrases.", answer: "Examples: That's a good question. / Let me think about how to put this. / What I mean is..." },
      { question: "What realistic goal does the tutor set Ravi?", answer: "To reduce fillers by half in a week, not to eliminate them completely." },
      { question: "How can a pause add emphasis?", answer: "Pausing just before a key word makes the listener focus on it." },
    ],
    studyMinutes: 23,
  },

  "Pace control: target 120-150 WPM": {
    lectureTitle: "Speaking Pace: Measuring and Controlling Words per Minute",
    learningOutcomes: [
      "Calculate your speaking rate from a timed recording.",
      "Recognise the effects of speaking too fast or too slow.",
      "Use pausing and chunking to control pace.",
      "Adjust pace for important information.",
    ],
    whyItMatters:
      "A pace of roughly 120-150 words per minute is comfortable for most academic listeners. Nervous speakers often rush; careful speakers can be too slow. Controlling pace improves intelligibility more quickly than changing your accent.",
    preTask:
      "Read any paragraph aloud for exactly 60 seconds. Count the words you read. That is your reading rate; speaking is usually slower.",
    input: {
      kind: "lecture_transcript",
      title: "Mini-lecture: finding your academic speaking pace",
      text: `Lecturer: Today we're going to talk about speed. Many of you have told me you speak too fast when you're nervous, and some of you worry that you speak too slowly. So let's get some numbers.

Research on listening comprehension suggests that most listeners are comfortable with speech between about one hundred and twenty and one hundred and fifty words per minute. Radio presenters and audiobook narrators often work in this range. Casual conversation between friends can be faster, maybe one hundred and eighty or more, but in academic speaking we're trying to inform an audience, often an international one.

So how do you measure your pace? It's simple. Record yourself speaking for sixty seconds on a familiar topic. Then use a transcription tool, or type it out yourself, and count the words. If you speak for forty-five seconds, divide the number of words by forty-five and multiply by sixty.

What happens if you go too fast? Above about one hundred and seventy, listeners start to miss words, especially if your pronunciation or accent is unfamiliar to them. You also tend to drop word endings, like the "s" on plurals and the "ed" on past verbs, which can change your grammar. And fast speakers often skip pauses, so listeners don't have time to process each idea.

What about too slow? Below about one hundred, listeners can lose concentration. Very slow speech can also sound unsure. Often, slow speakers aren't actually speaking slowly; they're pausing too often in the middle of phrases, while searching for words.

The key point is this: pace is mostly controlled by pauses, not by how fast you move your mouth. If you're too fast, add more pauses at the ends of thought groups. If you're too slow, reduce pauses inside phrases and practise your key chunks until they come out smoothly.

You can also vary your pace on purpose. Slow down slightly for important information, like a number, a definition, or your main claim. Speed up a little for background or examples the audience already knows. This variation keeps listeners engaged.

Here's a practical exercise. Take a two-hundred-word paragraph. Mark a slash after every thought group. Now read it aloud with a timer. Your target is between eighty and one hundred seconds. That puts you inside the range. Then try speaking about the same topic without the text, and measure again.

Next week, I'd like each of you to bring one measured recording and your number.`,
    },
    genreMoves: [
      { move: "Engage with a common problem", signal: "Many of you have told me you speak too fast...", purpose: "Links the topic to students' experience." },
      { move: "Give a benchmark", signal: "between about 120 and 150 words per minute", purpose: "Provides a measurable target." },
      { move: "Explain a method", signal: "So how do you measure your pace? It's simple.", purpose: "Shows how to self-assess." },
      { move: "Contrast problems", signal: "What happens if you go too fast? ... What about too slow?", purpose: "Covers both extremes." },
      { move: "State the key principle", signal: "The key point is this: pace is mostly controlled by pauses.", purpose: "Gives the main takeaway." },
    ],
    teach: [
      "Words per minute = words spoken ÷ seconds × 60. Measure from a real recording, not from a script.",
      "Too fast (above about 170 WPM) causes dropped endings, missing pauses, and listener overload.",
      "Too slow (below about 100 WPM) is often caused by mid-phrase hesitation, not slow articulation.",
      "Control pace mainly through pausing: add boundary pauses if you are too fast; rehearse chunks if you are too slow.",
      "Vary pace deliberately. Slow down for numbers, definitions and claims; move faster through familiar background.",
    ],
    keyLanguage: [
      { phrase: "Let me just repeat that number: ...", meaning: "Slows down and highlights key data.", academicUse: "Reporting statistics in talks.", weakAlternative: "(saying the number once, quickly)" },
      { phrase: "In other words, ...", meaning: "Reformulates and naturally slows pace.", academicUse: "Clarifying a dense idea.", weakAlternative: "So, so, so basically..." },
      { phrase: "To put it simply, ...", meaning: "Signals a simpler restatement.", academicUse: "Making technical content accessible.", weakAlternative: "It's like, you know, easy." },
      { phrase: "The key point is this: ...", meaning: "Frames a claim and prompts a pause.", academicUse: "Marking the main message.", weakAlternative: "And also one thing..." },
      { phrase: "Briefly, ...", meaning: "Signals faster coverage of background.", academicUse: "Moving quickly through known information.", weakAlternative: "Umm, I don't know, some background..." },
    ],
    seminarPrompts: [
      "Do you think you speak faster in English or in your first language? Why?",
      "Why might nervous speakers speed up? What could they do before speaking to prevent it?",
      "Is one fixed pace ideal for all audiences? How would you adjust for a mixed international audience?",
    ],
    productionBrief: {
      task: "Speak for 90 seconds on 'A topic in my field that interests me.' Record it, transcribe it, and calculate your WPM. Then repeat the talk, adjusting pauses to move your rate into the 120-150 range, and slow down for one key number or definition.",
      timeMinutes: 5,
      wordOrSpeakTarget: "2 x 90 seconds (target 180-225 words each)",
      successCriteria: [
        "WPM is calculated correctly for both attempts.",
        "Second attempt falls within 120-150 WPM.",
        "Pauses fall at thought-group boundaries.",
        "One key piece of information is delivered noticeably more slowly.",
      ],
    },
    annotatedModel: {
      label: "Model self-report after two attempts",
      text: "In my first recording, I said 246 words in 90 seconds, which is 164 words per minute. Listening back, I noticed I didn't pause at all between my three main points, and I dropped the 's' on 'results' twice. In my second attempt, I added a clear pause after each main point and slowed down for the key statistic. This time I said 201 words, which is 134 words per minute. It sounded calmer, and my endings were clearer.",
      annotations: [
        "'246 words in 90 seconds, which is 164 words per minute' shows accurate calculation.",
        "'I didn't pause at all between my three main points' identifies the cause, not just the symptom.",
        "'dropped the s on results' connects pace to grammar accuracy.",
        "'added a clear pause after each main point' names a specific strategy.",
        "'134 words per minute' reports a measurable result inside the target range.",
      ],
    },
    pitfalls: [
      "Guessing your pace instead of measuring it.",
      "Trying to slow down by stretching every word, which sounds unnatural.",
      "Rushing through numbers and definitions, the parts listeners most need to hear.",
      "Measuring only scripted reading, which is not your real speaking pace.",
    ],
    checks: [
      { question: "What is the comfortable pace range for most academic listeners?", answer: "About 120-150 words per minute." },
      { question: "You said 110 words in 45 seconds. What is your WPM?", answer: "110 ÷ 45 × 60 ≈ 147 WPM." },
      { question: "Name two problems caused by speaking too fast.", answer: "Dropped word endings, missing pauses, and listeners missing words." },
      { question: "According to the lecture, what mainly controls pace?", answer: "Pauses, especially at the end of thought groups." },
      { question: "When should you deliberately slow down?", answer: "For important information: numbers, definitions, and the main claim." },
    ],
    studyMinutes: 23,
  },

  "Spoken portfolio: three best recordings review": {
    lectureTitle: "Portfolio Review: Choosing and Analysing Your Best Recordings",
    learningOutcomes: [
      "Select three recordings that show progress across the course.",
      "Describe improvements using specific evidence (filler counts, WPM, structure).",
      "Identify one remaining priority for the next course.",
      "Present a short reflective commentary in a tutorial.",
    ],
    whyItMatters:
      "Reflection turns practice into learning. When you can explain what improved and why, you can repeat the improvement in new tasks and set useful goals for the next stage.",
    preTask:
      "Listen to your earliest recording and your most recent one. Write one sentence about the biggest difference.",
    input: {
      kind: "dialogue",
      title: "End-of-course tutorial: portfolio review",
      text: `Tutor: Thanks for coming, Yuki. You've chosen three recordings for your portfolio. Can you tell me why you chose these three?
Student A (Yuki): Sure. I chose them because they show three different skills from the course. The first one is from week three, the personal narrative. The second is the process description from week four. And the third is the summary from week eight.
Tutor: Good. Why not your very latest recording?
Student A (Yuki): I thought about that. But the summary shows more improvement, I think. My latest one is good, but it's similar to the summary.
Tutor: That's a reasonable choice. Let's start with the narrative. What do you notice now when you listen to it?
Student A (Yuki): Honestly, the structure is quite good. I had situation, action, result, and reflection. But my filler count was high. I counted fourteen fillers in forty-five seconds. Mostly "umm" and "so".
Tutor: And in the summary from week eight?
Student A (Yuki): Five fillers in sixty seconds. So that's about a seventy percent reduction if you compare per minute.
Tutor: That's a measurable improvement. What changed?
Student A (Yuki): I started pausing at the end of thought groups, like we practised in week ten. And I write four or five keywords before I speak, so I'm not searching for ideas.
Tutor: Excellent. What about your pace?
Student A (Yuki): In the narrative, I was at about a hundred and seventy words per minute. Too fast, because I was nervous. In the summary, I was around a hundred and forty.
Tutor: Right in the target range. And the process description? Why is that one in the portfolio?
Student A (Yuki): Because I think it's my clearest recording. I used "first", "next", "once that's done", and I previewed the number of steps. My classmate said it was the easiest one to follow.
Tutor: That's useful peer evidence. Now, what's still difficult?
Student A (Yuki): Disagreeing. In the group discussions, I usually agree, even when I don't. I'm not confident with soft disagreement yet.
Tutor: That's an honest reflection. Do you have a plan?
Student A (Yuki): Yes. Next semester, in the seminar course, I want to use "I see your point, but" at least once in every discussion. And I'll record one discussion a month to check.
Tutor: That's a specific, measurable goal. Let me summarise. Your evidence shows clear progress in fluency and pace, your process talk is a model of clarity, and your next priority is disagreement in discussion. Is that fair?
Student A (Yuki): Yes, that's fair. Thank you.`,
    },
    genreMoves: [
      { move: "Justify selection", signal: "I chose them because they show three different skills...", purpose: "Shows the portfolio is purposeful." },
      { move: "Report evidence", signal: "fourteen fillers in forty-five seconds... five in sixty", purpose: "Uses numbers rather than feelings." },
      { move: "Explain the cause of change", signal: "I started pausing at the end of thought groups...", purpose: "Links improvement to strategy." },
      { move: "Identify a weakness honestly", signal: "Disagreeing... I'm not confident with soft disagreement yet.", purpose: "Shows self-awareness." },
      { move: "Set a measurable goal", signal: "at least once in every discussion... record one a month", purpose: "Turns reflection into a plan." },
    ],
    teach: [
      "Choose recordings to show range and progress, not just your favourite. Each recording should prove something different.",
      "Use measurable evidence: filler rate, WPM, number of moves present, peer comments. 'It feels better' is weak evidence.",
      "Explain why things improved. Naming the strategy ('pausing at thought groups') means you can use it again.",
      "Be honest about one remaining weakness. Tutors value accurate self-assessment more than claims of perfection.",
      "End with a SMART-style goal: specific, measurable, and time-bound.",
    ],
    keyLanguage: [
      { phrase: "I chose this recording because it shows...", meaning: "Justifies a portfolio choice.", academicUse: "Opening a reflective commentary.", weakAlternative: "I like this one." },
      { phrase: "Compared with week three, ...", meaning: "Introduces a before-and-after comparison.", academicUse: "Showing progress over time.", weakAlternative: "Now is better than before." },
      { phrase: "That's roughly a ...% reduction.", meaning: "Quantifies change.", academicUse: "Reporting measurable progress.", weakAlternative: "Less umm now." },
      { phrase: "What made the difference was...", meaning: "Identifies the cause of improvement.", academicUse: "Linking strategy to result.", weakAlternative: "I don't know, I just practised." },
      { phrase: "My next priority is...", meaning: "States a forward-looking goal.", academicUse: "Closing a reflection with a plan.", weakAlternative: "Maybe I try more." },
    ],
    seminarPrompts: [
      "Why does the tutor ask Yuki why she did not choose her latest recording?",
      "Which is more convincing evidence of progress: numbers or a classmate's comment? Can you use both?",
      "How can admitting a weakness make a reflection stronger?",
    ],
    productionBrief: {
      task: "Present your spoken portfolio to a tutor or partner. Introduce three recordings, justify each choice, give at least two pieces of measurable evidence of progress, name one remaining weakness, and finish with a specific goal.",
      timeMinutes: 4,
      wordOrSpeakTarget: "2-3 minute reflective commentary",
      successCriteria: [
        "Each recording is introduced with a clear reason for selection.",
        "At least two measurable comparisons are given (fillers, WPM, structure).",
        "Improvements are linked to named strategies.",
        "Closes with one honest weakness and a specific, time-bound goal.",
      ],
    },
    annotatedModel: {
      label: "Model reflective commentary (closing section)",
      text: "Compared with my first recording, my pace has dropped from about 165 to 138 words per minute, and my fillers have gone from twelve to four per minute. What made the difference was planning keywords and pausing between ideas. However, my intonation is still quite flat, so my questions sometimes sound like statements. My next priority is intonation. I'll shadow two short model recordings every week next semester and record myself asking seminar questions once a fortnight.",
      annotations: [
        "'Compared with my first recording' frames a clear before-and-after.",
        "'165 to 138 words per minute... twelve to four' gives two measurable comparisons.",
        "'What made the difference was' links results to strategies.",
        "'However, my intonation is still quite flat' admits a specific weakness.",
        "'shadow two short model recordings every week' is a specific, time-bound plan.",
      ],
    },
    pitfalls: [
      "Choosing three similar recordings that all show the same skill.",
      "Describing progress with feelings only ('I feel more confident').",
      "Listing weaknesses without a plan to address any of them.",
      "Setting vague goals like 'practise more'.",
    ],
    checks: [
      { question: "Why did Yuki choose the summary instead of her latest recording?", answer: "It showed more improvement, while the latest one was similar to it." },
      { question: "What two measurable comparisons does Yuki give?", answer: "Filler count (14 in 45s down to 5 in 60s) and pace (about 170 down to about 140 WPM)." },
      { question: "Why is it important to explain what caused an improvement?", answer: "So you can repeat the strategy in future tasks." },
      { question: "What weakness does Yuki identify?", answer: "Disagreeing in group discussions; she tends to agree even when she does not." },
      { question: "Turn 'I will practise more' into a specific goal.", answer: "Example: I'll record one 45-second answer three times a week and count my fillers each time." },
    ],
    studyMinutes: 24,
  },
};
