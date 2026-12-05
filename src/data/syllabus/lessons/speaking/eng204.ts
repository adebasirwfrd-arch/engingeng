import type { SpeakingPackDraft } from "../speaking-packs";

export const ENG204_PACKS: Record<string, SpeakingPackDraft> = {
  "Word stress in academic vocabulary": {
    lectureTitle: "Word Stress in Academic Word Families",
    learningOutcomes: [
      "Identify the stressed syllable in common academic words.",
      "Predict stress shifts across word families (analyse, analysis, analytical).",
      "Reduce unstressed vowels to schwa.",
      "Check stress using a dictionary and record a corrected version.",
    ],
    whyItMatters:
      "Listeners recognise words largely by their stress pattern. If you stress the wrong syllable in 'economic' or 'analysis', a listener may not recognise a word you pronounce otherwise perfectly.",
    preTask:
      "Say these words aloud and tap the strong syllable: photograph, photography, economy, economic. Did the stress move?",
    input: {
      kind: "lecture_transcript",
      title: "Lab talk: stress patterns that move",
      text: `Lecturer: Let's begin with a small experiment. I'll say a word two ways, and you tell me which one you recognise faster. "ANalysis." "aNAlysis." Most of you went for the second, didn't you? That's because word stress is part of how English listeners store words. Get the stress wrong, and the listener has to search for the word, even if every sound is correct.

In English, one syllable in each word is stressed. It's louder, longer, and higher. The other syllables are weaker, and very often their vowels reduce to a sound we call schwa, the short, relaxed "uh" sound. Listen: "aNAlysis". The first "a" isn't a full vowel. It's "uh-NA-luh-sis".

Now here's what makes academic vocabulary tricky. The stress often moves inside a word family. Take "analyse", "analysis", and "analytical". In "ANalyse", the stress is on the first syllable. In "aNAlysis", it moves to the second. And in "anaLYtical", it moves to the third. Same root, three different patterns.

The same thing happens with "ECOnomy", "eCOnomist", and "ecoNOmic". Or "PHOtograph", "phoTOgraphy", "photoGRAPHic".

Are there any rules? There are some useful patterns. Words ending in "-ic", "-tion", and "-sion" usually stress the syllable just before the ending. So "ecoNOmic", "scienTIfic", "inforMAtion", "deciSION"... sorry, "deCIsion". You see, even I have to think. Words ending in "-ity" and "-ical" usually stress the syllable two before the ending: "uniVERsity", "aBIlity", "poLItical".

Another pattern concerns two-syllable words that can be nouns or verbs. Often, the noun stresses the first syllable and the verb stresses the second. "A REcord" but "to reCORD". "An INcrease" but "to inCREASE". "A PREsent" but "to preSENT". In academic talks, this matters a lot, because you'll say "the data show an INcrease" and "the figures inCREASE" in the same minute.

So, a practical routine. Choose ten words from your field that you use often. Look up each one in a dictionary that shows stress. Most use a small vertical mark before the stressed syllable. Then say each word three times, clapping on the stressed syllable. Finally, say it inside a sentence, because stress sometimes gets lost when words are surrounded by others.

Last thing: don't try to fix every word at once. Focus on words you say often in presentations. Fixing ten high-frequency words will make a bigger difference than fixing a hundred rare ones.`,
    },
    genreMoves: [
      { move: "Demonstration hook", signal: "I'll say a word two ways, and you tell me...", purpose: "Shows the problem through experience." },
      { move: "Define the concept", signal: "In English, one syllable in each word is stressed.", purpose: "Explains stress and schwa." },
      { move: "Introduce complexity", signal: "The stress often moves inside a word family.", purpose: "Identifies the academic challenge." },
      { move: "Give patterns", signal: "Words ending in -ic, -tion... usually stress...", purpose: "Provides predictive rules." },
      { move: "Practical routine", signal: "So, a practical routine.", purpose: "Turns knowledge into practice." },
    ],
    teach: [
      "Stressed syllables are louder, longer and higher; unstressed vowels often reduce to schwa /ə/.",
      "Stress shifts in word families: ANalyse, aNAlysis, anaLYtical; ECOnomy, eCOnomist, ecoNOmic.",
      "-ic, -tion, -sion: stress the syllable just before the suffix (scienTIfic, inforMAtion).",
      "-ity, -ical: stress two syllables before the suffix (uniVERsity, poLItical).",
      "Noun/verb pairs often shift: an INcrease / to inCREASE; a REcord / to reCORD.",
    ],
    keyLanguage: [
      { phrase: "aNAlysis / anaLYtical", meaning: "Stress moves to different syllables in the family.", academicUse: "Describing methods in research talks.", weakAlternative: "ANALysis (stress on first syllable)" },
      { phrase: "ecoNOmic", meaning: "-ic words stress the syllable before the ending.", academicUse: "Discussing economic factors.", weakAlternative: "ECOnomic" },
      { phrase: "an INcrease / to inCREASE", meaning: "Noun stresses first, verb stresses second.", academicUse: "Describing trends and data.", weakAlternative: "inCREASE for both noun and verb" },
      { phrase: "uniVERsity", meaning: "-ity words stress two syllables before the ending.", academicUse: "Very high-frequency campus word.", weakAlternative: "UNIversity / universiTY" },
      { phrase: "deVElopment", meaning: "Stress on the second syllable with reduced vowels around it.", academicUse: "Common in social science and policy talks.", weakAlternative: "DEvelopMENT (equal stress)" },
    ],
    seminarPrompts: [
      "Does your first language have fixed stress (e.g. always on the last syllable)? How does that affect your English?",
      "Which academic words in your field do you think you stress incorrectly?",
      "Why might stress errors cause more misunderstanding than vowel or consonant errors?",
    ],
    productionBrief: {
      task: "Choose ten academic words from your field. Check their stress in a dictionary. Record each word three times, then use five of them in a 45-second explanation of a concept from your subject.",
      timeMinutes: 3,
      wordOrSpeakTarget: "10 words x 3 + 45-second explanation",
      successCriteria: [
        "Correct primary stress on at least 9 of 10 words.",
        "Unstressed vowels reduced (no full vowel on every syllable).",
        "Stress remains correct when words are used in sentences.",
        "Includes at least one noun/verb or word-family stress shift.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second explanation (stressed syllables in capitals)",
      text: "In my reSEARCH, I ANalyse how ecoNOmic POlicy affects small BUSinesses. The aNAlysis shows an INcrease in sales after tax reductions, but the efFECT varies by REgion. If tax rates inCREASE again, I'd exPECT a small deCLINE, especially in rural AReas.",
      annotations: [
        "'ANalyse' then 'aNAlysis' shows the stress moving from the first to the second syllable inside one word family.",
        "'ecoNOmic POlicy' applies the -ic rule and stresses POlicy on the first syllable.",
        "'an INcrease' (noun) contrasts with 'inCREASE' (verb) in the same answer.",
        "'efFECT' places stress correctly on the second syllable of the noun.",
        "Unstressed syllables like the first 'a' in 'aNAlysis' reduce to schwa.",
      ],
    },
    pitfalls: [
      "Giving every syllable equal stress, which makes words hard to recognise.",
      "Assuming word-family members share the same stress.",
      "Using the verb stress for nouns in data descriptions (an inCREASE).",
      "Practising words only in isolation, then losing stress in sentences.",
    ],
    checks: [
      { question: "Mark the stress: analyse, analysis, analytical.", answer: "ANalyse, aNAlysis, anaLYtical." },
      { question: "What is the stress rule for words ending in -ic?", answer: "Stress the syllable immediately before -ic (e.g. ecoNOmic)." },
      { question: "How does stress differ in 'record' as a noun and a verb?", answer: "Noun: REcord; verb: reCORD." },
      { question: "What happens to most unstressed vowels?", answer: "They reduce to schwa /ə/." },
      { question: "Why focus on ten high-frequency words rather than many rare ones?", answer: "Fixing words you use often has the biggest impact on intelligibility." },
    ],
    studyMinutes: 22,
  },

  "Sentence stress on content words": {
    lectureTitle: "Rhythm in Academic Speech: Beats on Content Words",
    learningOutcomes: [
      "Distinguish content words from function words in academic sentences.",
      "Produce English rhythm with regular beats on stressed words.",
      "Compress function words between beats.",
      "Apply rhythm to longer academic sentences without losing clarity.",
    ],
    whyItMatters:
      "English rhythm is built around stressed content words, with weaker words squeezed in between. Speakers who give every word equal time sound slow and mechanical, and listeners find it harder to pick out key information.",
    preTask:
      "Tap a regular beat on the table. Say 'CATS EAT FISH' and then 'The CATS will have EATen the FISH'. Try to keep the same beat.",
    input: {
      kind: "dialogue",
      title: "Pronunciation lab: finding the beat",
      text: `Tutor: Chen, could you read this sentence from your presentation script? "The results of the survey suggest that students prefer shorter lectures."
Student A (Chen): The. Results. Of. The. Survey. Suggest. That. Students. Prefer. Shorter. Lectures.
Tutor: Thank you. Every word was clear, but it sounded like a list of separate words. In English, some words get a strong beat, and the rest are squeezed in between. Which words carry the message?
Student A (Chen): Results, survey, suggest, students, prefer, shorter, lectures?
Tutor: Good. Those are the content words: nouns, main verbs, adjectives. The function words, "the", "of", "that", are weak. Now, try tapping on each content word and squeezing the others in.
Student A (Chen): The REsults of the SURvey sugGEST that STUdents preFER SHORter LECtures.
Tutor: Better. Now let's go one step further. In real speech, not every content word gets equal stress. Usually, there's one main stress near the end of the thought group, where the new information is. So: "The RESULTS of the SURVEY / suggest that students prefer SHORTER LECtures." Can you hear that "shorter" is the strongest?
Student A (Chen): Yes. Because that's the actual finding.
Tutor: Exactly. Now let's work on squeezing. Say "of the". Fast.
Student A (Chen): "Of the." "Uv-thuh."
Tutor: Great, that's the weak form. Now in the phrase: "the RESULTS-uv-thuh SURVEY".
Student A (Chen): The RESULTS-uv-thuh SURVEY. Oh, that feels faster.
Tutor: It is faster, but it's not rushed. The content words are still clear. Here's an interesting exercise. Say "STUdents LEARN." Two beats.
Student A (Chen): STUdents LEARN.
Tutor: Now, "The STUdents will have LEARNT." Same two beats, same time.
Student A (Chen): The STUdents will have LEARNT. Wow, I had to say "will have" very quickly.
Tutor: That's English rhythm. The time between beats stays roughly similar, and the weak words fit in the gaps. It's not perfectly regular, but it's much more regular than syllable by syllable.
Student A (Chen): In Mandarin, every syllable has a similar length. So that's why it felt strange.
Tutor: Right. Many languages work that way, like Spanish, French, Indonesian. It's not wrong; it's just a different rhythm. In English, though, listeners use the beats to find key information. If everything is equal, they can't find it.
Student A (Chen): So I should mark the content words in my script before practising?
Tutor: Yes. Underline them, and circle the one with the main stress in each thought group. Then practise with a tap. After a few days, you won't need the tap.`,
    },
    genreMoves: [
      { move: "Diagnose with a sample", signal: "Could you read this sentence...?", purpose: "Shows the problem in the learner's own speech." },
      { move: "Identify content words", signal: "Which words carry the message?", purpose: "Builds awareness of stress targets." },
      { move: "Add nucleus stress", signal: "Usually, there's one main stress near the end...", purpose: "Highlights new information." },
      { move: "Practise compression", signal: "Say 'of the'. Fast.", purpose: "Trains weak forms between beats." },
      { move: "Explain cross-language difference", signal: "Many languages work that way...", purpose: "Normalises the challenge." },
    ],
    teach: [
      "Content words (nouns, main verbs, adjectives, adverbs, negatives) usually take a beat. Function words (articles, prepositions, auxiliaries, pronouns) are usually weak.",
      "English tends toward stress-timing: the time between beats stays roughly similar, so weak syllables are compressed.",
      "Within each thought group, one word carries the main stress (the nucleus), usually the last content word or the newest information.",
      "Weak forms make compression possible: of → /əv/, the → /ðə/, to → /tə/, and → /ən/, can → /kən/.",
      "Practise with a tap or clap on beats, then remove the tap once the rhythm feels natural.",
    ],
    keyLanguage: [
      { phrase: "The RESULTS-uv-thuh SURVEY", meaning: "Content words stressed, 'of the' compressed.", academicUse: "Reporting research findings.", weakAlternative: "The. Results. Of. The. Survey." },
      { phrase: "Students prefer SHORTER lectures", meaning: "Main stress on the key new information.", academicUse: "Highlighting the finding.", weakAlternative: "STUDENTS PREFER SHORTER LECTURES (all equal)" },
      { phrase: "It's MORE efFECtive than...", meaning: "Stress on comparison and adjective.", academicUse: "Evaluative comparisons.", weakAlternative: "IT'S more effective THAN..." },
      { phrase: "This doesn't MEAN that...", meaning: "Stress on the negative auxiliary and main verb.", academicUse: "Clarifying limitations.", weakAlternative: "This does not mean that (all equal, flat)" },
      { phrase: "We found a sigNIFicant DIFference", meaning: "Beats on content words in a finding.", academicUse: "Presenting results.", weakAlternative: "WE FOUND A significant DIFFERENCE (stress on function words)" },
    ],
    seminarPrompts: [
      "Is your first language closer to syllable-timed or stress-timed? How do you know?",
      "Why might listeners find equal-stress speech tiring, even if every word is clear?",
      "Which matters more for intelligibility: correct individual sounds or correct rhythm? Why?",
    ],
    productionBrief: {
      task: "Take three sentences from a talk or essay you have written. Underline content words and circle the main stress in each thought group. Record the sentences with a tap on each beat, then without the tap. Finally, speak for 45 seconds about your field with natural rhythm.",
      timeMinutes: 3,
      wordOrSpeakTarget: "3 marked sentences + 45-second free talk",
      successCriteria: [
        "Content words are audibly stronger than function words.",
        "At least three weak forms used (of, the, to, and, can).",
        "One clear main stress per thought group.",
        "Rhythm remains clear in the free 45-second talk.",
      ],
    },
    annotatedModel: {
      label: "Model sentence with beats and main stress (main stress in bold capitals)",
      text: "The STUdy LOOKED at SLEEP and MEMory / in uniVERsity STUdents. // It FOUND that STUdents who SLEPT for EIGHT HOURS / reMEMbered MORE voCABulary / than THOSE who SLEPT for FIVE.",
      annotations: [
        "Beats fall on content words: study, looked, sleep, memory, university, students.",
        "Function words 'the', 'at', 'and', 'in' are compressed between beats.",
        "In 'than THOSE who SLEPT for FIVE', main stress falls on 'FIVE', the contrastive new information.",
        "Slashes show thought-group boundaries where a short pause can occur.",
        "'reMEMbered MORE voCABulary' combines word stress inside words with sentence beats.",
      ],
    },
    pitfalls: [
      "Stressing every word equally, producing a 'list' rhythm.",
      "Stressing function words like 'the' and 'of' by habit.",
      "Rushing content words along with function words, so nothing stands out.",
      "Placing main stress on an old word rather than new information.",
    ],
    checks: [
      { question: "Name four types of content word.", answer: "Nouns, main verbs, adjectives, adverbs (also negatives)." },
      { question: "What is meant by stress-timing?", answer: "The time between stressed syllables stays roughly similar, so unstressed syllables are compressed." },
      { question: "Where does the main stress usually fall in a thought group?", answer: "On the last content word or on the newest, most important information." },
      { question: "What is the weak form of 'of'?", answer: "/əv/ (sounds like 'uv')." },
      { question: "Why did Chen find English rhythm strange at first?", answer: "Mandarin gives syllables similar length, while English compresses unstressed syllables." },
    ],
    studyMinutes: 23,
  },

  "Thought-group chunking": {
    lectureTitle: "Chunking Speech into Thought Groups",
    learningOutcomes: [
      "Divide sentences into meaningful thought groups.",
      "Pause at group boundaries, not inside phrases.",
      "Use chunking to clarify ambiguous sentences.",
      "Mark thought groups in notes for presentations.",
    ],
    whyItMatters:
      "Listeners process speech in chunks. When pauses fall at meaningful boundaries, they understand faster. When pauses fall inside phrases, even simple sentences become confusing.",
    preTask:
      "Read this sentence aloud two ways: 'The lecturer said the student was late.' Change where you pause. Does the meaning change?",
    input: {
      kind: "lecture_transcript",
      title: "Lab talk: how listeners hear in chunks",
      text: `Lecturer: Today's topic is thought groups. A thought group is a short chunk of speech, usually between two and seven words, that expresses one idea. Between thought groups, there's usually a small pause or a change in pitch. Inside a thought group, words flow together.

Why does this matter? Because listeners don't process speech word by word. They process it chunk by chunk. If you give them clear chunks, they can understand each idea before the next one arrives.

Let me show you with a sentence. Listen to this version: "The main / finding of this study / is that / students who / sleep more / remember / more." That's painful, isn't it? The pauses break up phrases that belong together, like "students who sleep more".

Now this version: "The main finding of this study / is that students who sleep more / remember more vocabulary." Three chunks, three ideas. Much easier.

So where do the boundaries go? Here are some useful guidelines. First, at punctuation: commas, full stops, colons. Second, before conjunctions and clause markers like "because", "which", "although", "but". Third, after a long subject, before the main verb. For example, "The students in the evening group / performed better." And fourth, around introductory phrases: "In this study, / we compared two groups."

Thought groups can also change meaning. Here's a classic example. "The lecturer said / the student was late." In this version, the lecturer is speaking about the student. Now: "The lecturer, / said the student, / was late." Now the student is speaking, and it's the lecturer who was late. Same words, different chunks, opposite meaning.

Here's another from academic speech. "We tested children / with learning difficulties." That means children who have learning difficulties. But "We tested children with / learning difficulties" sounds odd and unclear. Chunking tells the listener what goes with what.

How long should the pause be? Often, very short. Sometimes there's no real silence at all, just a slight fall in pitch or a slight lengthening of the last word. Longer pauses are for the ends of sentences or before important points.

In practice, mark your presentation notes with a slash at each boundary. Read the marked version aloud three times. Then try without the slashes. You'll find your speech becomes clearer, and also that you feel less rushed, because the pauses give you time to breathe and plan.

One last observation: many learners pause because they're searching for a word. Those pauses usually land inside phrases. Good chunking means planning the whole phrase before you start it.`,
    },
    genreMoves: [
      { move: "Define", signal: "A thought group is a short chunk of speech...", purpose: "Introduces the concept." },
      { move: "Contrast bad and good versions", signal: "Listen to this version... Now this version...", purpose: "Makes the difference audible." },
      { move: "Give guidelines", signal: "So where do the boundaries go? Here are some useful guidelines.", purpose: "Provides practical rules." },
      { move: "Show meaning change", signal: "Thought groups can also change meaning.", purpose: "Demonstrates why chunking matters." },
      { move: "Practical routine", signal: "In practice, mark your presentation notes with a slash...", purpose: "Applies the skill." },
    ],
    teach: [
      "A thought group is two to seven words expressing one idea, usually spoken without internal pauses.",
      "Typical boundaries: punctuation, before conjunctions (because, although, which), after long subjects, and after introductory phrases.",
      "Boundaries are signalled by a short pause, a pitch change, or lengthening of the final word.",
      "Chunking can change meaning: 'The lecturer said / the student was late' vs 'The lecturer, / said the student, / was late'.",
      "Plan the whole chunk before speaking it, so hesitation pauses happen at boundaries rather than inside phrases.",
    ],
    keyLanguage: [
      { phrase: "The main finding of this study / is that...", meaning: "Long subject as one chunk, then the main verb.", academicUse: "Introducing results.", weakAlternative: "The main / finding of / this study is / that..." },
      { phrase: "In this study, / we compared...", meaning: "Introductory phrase as its own chunk.", academicUse: "Opening a methods description.", weakAlternative: "In this / study we / compared..." },
      { phrase: "...students who sleep more / remember more.", meaning: "Relative clause kept with its noun.", academicUse: "Reporting who did what.", weakAlternative: "...students who / sleep more remember / more." },
      { phrase: "This is important / because...", meaning: "Boundary before the conjunction.", academicUse: "Giving reasons.", weakAlternative: "This is important because / ..." },
      { phrase: "However, / the effect was small.", meaning: "Linker as its own chunk.", academicUse: "Signalling contrast clearly.", weakAlternative: "However the / effect was small." },
    ],
    seminarPrompts: [
      "Find a sentence from your field where chunking could change the meaning.",
      "Why do pauses for word-searching often happen inside phrases?",
      "Is it possible to chunk too much? What would that sound like?",
    ],
    productionBrief: {
      task: "Take a 100-word paragraph from your notes or a textbook. Mark thought groups with slashes. Record it three times: once with exaggerated pauses, once naturally, and once without looking. Then explain the paragraph's idea in 45 seconds without the text.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3 readings + 45-second free explanation",
      successCriteria: [
        "Slashes placed at meaningful boundaries (no splitting of noun phrases).",
        "Natural reading shows short pauses or pitch changes at boundaries.",
        "Free explanation has pauses at boundaries, not inside phrases.",
        "At least one long subject is chunked before its main verb.",
      ],
    },
    annotatedModel: {
      label: "Model marked paragraph",
      text: "Online learning / has grown rapidly / since 2020. // In many universities, / more than half of all courses / now include / some online component. // However, / students who study entirely online / often report / feeling isolated. // This suggests / that blended courses, / which combine online and face-to-face teaching, / may offer / the best balance.",
      annotations: [
        "'Online learning / has grown rapidly' separates the subject from the verb phrase.",
        "'In many universities, /' treats the introductory phrase as one chunk.",
        "'However, /' isolates the linker so the contrast is clear.",
        "'students who study entirely online /' keeps the long subject with its relative clause.",
        "'which combine online and face-to-face teaching,' keeps a non-defining clause as one chunk.",
      ],
    },
    pitfalls: [
      "Pausing inside noun phrases ('the main / finding').",
      "Pausing after every few words regardless of meaning.",
      "Never pausing, so all ideas run together.",
      "Searching for a word mid-phrase and breaking the chunk.",
    ],
    checks: [
      { question: "How long is a typical thought group?", answer: "About two to seven words expressing one idea." },
      { question: "Name three typical places for thought-group boundaries.", answer: "At punctuation, before conjunctions, after long subjects, after introductory phrases." },
      { question: "How can chunking change meaning in 'The lecturer said the student was late'?", answer: "With commas around 'said the student', the student is speaking and the lecturer was late." },
      { question: "Besides silence, how can a boundary be signalled?", answer: "By a pitch change or lengthening the final word." },
      { question: "Chunk this: 'The participants in the second group performed significantly better.'", answer: "The participants in the second group / performed significantly better." },
    ],
    studyMinutes: 23,
  },

  "Linking and weak forms for natural flow": {
    lectureTitle: "Connected Speech: Linking Sounds and Weak Forms",
    learningOutcomes: [
      "Link final consonants to following vowels.",
      "Use weak forms of common function words.",
      "Recognise linking and weak forms in fast speech.",
      "Apply connected speech without losing clarity of key words.",
    ],
    whyItMatters:
      "Connected speech makes English sound smooth and helps you understand fast lectures. If you never link words, your speech sounds choppy; if you cannot hear weak forms, you will miss words when listening.",
    preTask:
      "Say 'an apple' and 'a lot of' slowly, then fast. Write down what you actually hear in the fast version.",
    input: {
      kind: "dialogue",
      title: "Lab session: making speech flow",
      text: `Tutor: Laura, let's listen to your recording. You said, "The results are interesting and important for all of us."
Student A (Laura): Did it sound bad?
Tutor: Not bad, but quite choppy. Each word was separate. Listen: "The. Results. Are. Interesting. And. Important." Native and expert speakers would link those words together. Let's start with consonant-to-vowel linking. When a word ends in a consonant, and the next word starts with a vowel, the consonant moves across. So "results are" becomes "result-sare".
Student A (Laura): "Result-sare." Oh, it's like one word.
Tutor: Exactly. Try "interesting and important".
Student A (Laura): "Interestin-gan-dimportant."
Tutor: Good. And "all of us"?
Student A (Laura): "A-lo-vus."
Tutor: Perfect. Now the second technique: weak forms. Many small function words have two pronunciations: a strong form and a weak form. In normal sentences, we use the weak form. For example, "and" in a sentence is usually "un" or even just "n". "For" is "fuh". "Are" is "uh". "Can" is "kun".
Student A (Laura): But isn't that lazy?
Tutor: Not at all. It's standard. If you use strong forms everywhere, it can actually sound strange or even change the meaning. If you say "I CAN go", with a strong "can", it can sound like you're emphasising ability, almost arguing.
Student A (Laura): Oh, I didn't know that.
Tutor: So let's put it together. "The results are interesting and important for all of us." With linking and weak forms.
Student A (Laura): "Thuh result-suh interestin-un important fuh a-lo-vus."
Tutor: Much more natural. Notice the content words are still clear: "results", "interesting", "important". We only reduce the small words.
Student A (Laura): This also explains why I can't understand my lecturer sometimes. She says "gonna" and "wanna", and things like "lotta".
Tutor: Right. Those are extreme forms of the same process. You don't need to use "gonna" in presentations, but you do need to recognise it. Understanding connected speech is half the benefit of practising it.
Student A (Laura): Are there other kinds of linking?
Tutor: A couple. When a word ends in a vowel and the next starts with a vowel, we often add a tiny "w" or "y" sound. "Go on" becomes "go-won". "The end" becomes "thee-yend". And when two identical consonants meet, we just say one, held slightly longer. "Big group" becomes "bi-group".
Student A (Laura): So "the next step" is "the nex-step"?
Tutor: Yes. The "t" in "next" often disappears before another consonant. That's called elision. Okay, record the sentence again, and then try two sentences of your own.`,
    },
    genreMoves: [
      { move: "Diagnose", signal: "Not bad, but quite choppy. Each word was separate.", purpose: "Identifies the issue." },
      { move: "Teach consonant-vowel linking", signal: "the consonant moves across", purpose: "Introduces the main linking type." },
      { move: "Teach weak forms", signal: "Many small function words have two pronunciations...", purpose: "Explains reduction." },
      { move: "Address misconception", signal: "But isn't that lazy? / Not at all. It's standard.", purpose: "Removes a barrier to practice." },
      { move: "Extend to other linking", signal: "When a word ends in a vowel and the next starts with a vowel...", purpose: "Adds intrusive sounds and elision." },
    ],
    teach: [
      "Consonant-to-vowel linking: the final consonant joins the next vowel ('results are' → 'result-sare').",
      "Vowel-to-vowel linking: insert a light /w/ or /j/ ('go on' → 'go-won'; 'the end' → 'thee-yend').",
      "Same-consonant linking: two identical consonants become one longer sound ('big group').",
      "Weak forms: and /ən/, for /fə/, are /ə/, can /kən/, to /tə/, of /əv/. Use them in unstressed positions.",
      "Elision: /t/ and /d/ often disappear between consonants ('next step' → 'nex step').",
    ],
    keyLanguage: [
      { phrase: "result-sare (results are)", meaning: "Consonant-vowel linking.", academicUse: "Presenting findings smoothly.", weakAlternative: "Results. Are." },
      { phrase: "a-lo-vus (all of us)", meaning: "Linking plus weak 'of'.", academicUse: "Addressing an audience.", weakAlternative: "All. Of. Us." },
      { phrase: "fuh (for)", meaning: "Weak form of 'for'.", academicUse: "'important for students', 'for example'.", weakAlternative: "FOR (strong, every time)" },
      { phrase: "kun (can)", meaning: "Weak form of 'can' in positive statements.", academicUse: "'We can see that...'", weakAlternative: "We CAN see (sounds argumentative)" },
      { phrase: "nex-step (next step)", meaning: "Elision of /t/ between consonants.", academicUse: "Signposting in presentations.", weakAlternative: "Nexxt. Step." },
    ],
    seminarPrompts: [
      "Does linking happen in your first language? Give an example.",
      "Why might strong forms of 'can' or 'and' change the message?",
      "Should international speakers aim to produce reduced forms like 'gonna', or only recognise them?",
    ],
    productionBrief: {
      task: "Write three sentences about your studies. Mark all linking points and weak forms. Record each sentence twice: first slowly with clear linking, then at natural speed. Finally, speak for 45 seconds about your week using natural linking.",
      timeMinutes: 3,
      wordOrSpeakTarget: "3 marked sentences x 2 + 45-second free talk",
      successCriteria: [
        "Consonant-vowel linking audible in at least four places.",
        "At least four function words in weak form.",
        "Content words remain clear and stressed.",
        "Free talk sounds connected rather than word-by-word.",
      ],
    },
    annotatedModel: {
      label: "Model marked sentence",
      text: "Most of us (mos-tuh-vus) / are aware of (uh-ruh-wair-uv) / the effects of stress, / but few of us (fyoo-wuh-vus) / can actually (kun-actually) / measure it (measu-rit).",
      annotations: [
        "'Most of us' links the final /t/ into weak 'of' and on into 'us'.",
        "'are aware of' links three words with weak forms of 'are' and 'of'.",
        "'few of us' uses /w/ linking between vowels.",
        "'can actually' uses weak 'can' in a positive statement.",
        "'measure it' links the final /r/ sound to the next vowel.",
      ],
    },
    pitfalls: [
      "Reducing content words along with function words, so the message is lost.",
      "Using strong forms for every function word, which sounds stiff.",
      "Treating weak forms as 'incorrect' or 'lazy' pronunciation.",
      "Using very informal forms (gonna, wanna) in formal presentations.",
    ],
    checks: [
      { question: "What happens in consonant-to-vowel linking?", answer: "The final consonant of one word joins the first vowel of the next word." },
      { question: "Give the weak forms of 'and', 'for', and 'of'.", answer: "/ən/, /fə/, /əv/." },
      { question: "Why might a strong 'CAN' sound odd in 'We can see that...'?", answer: "It adds emphasis and can sound argumentative, as if insisting on ability." },
      { question: "What linking sound is added in 'go on'?", answer: "A light /w/ sound: 'go-won'." },
      { question: "What is elision? Give an example.", answer: "The disappearance of a sound, often /t/ or /d/, between consonants, e.g. 'next step' → 'nex step'." },
    ],
    studyMinutes: 23,
  },

  "Intonation: statements, lists, questions": {
    lectureTitle: "Pitch Patterns: Telling Listeners What Kind of Sentence It Is",
    learningOutcomes: [
      "Use falling intonation for statements and wh-questions.",
      "Use rising intonation for yes/no questions and unfinished lists.",
      "Use rise-rise-fall patterns for complete lists.",
      "Distinguish checking tags (rise) from confirming tags (fall).",
    ],
    whyItMatters:
      "Intonation signals whether you are finished, unsure, asking, or listing. Flat intonation can make questions sound like statements, and statements sound uncertain. This affects how confident and clear you seem in seminars.",
    preTask:
      "Say 'You've finished the reading' as a statement, then as a surprised question. What changes?",
    input: {
      kind: "lecture_transcript",
      title: "Lab talk: the shapes of English sentences",
      text: `Lecturer: Today we're looking at intonation, the rise and fall of your voice. Intonation is like punctuation for the ear. It tells listeners whether you've finished, whether you're asking, and whether there's more to come.

Let's start with statements. In most statements, the voice falls at the end, on the main stressed word. "The study was published in twenty TWENty." Falling. The fall signals completeness and confidence. If you rise at the end of a statement, "The study was published in twenty twenTY?", it sounds like you're unsure, or asking for confirmation. In seminars, that can make you sound less convincing than you are.

Now questions. There are two main types. Wh-questions, with what, why, how, usually fall. "Why did they choose that METHod?" Falling. Yes/no questions usually rise. "Did they use a control GROUP?" Rising. Many learners get this reversed, or use flat intonation for both. A flat yes/no question can sound like a statement, so the listener doesn't realise you've asked something.

Next, lists. When you list items, each item rises, except the last, which falls. "We looked at age, gender, and inCOME." Rise, rise, fall. The fall on the last item tells the listener the list is complete. If you rise on every item, including the last one, it sounds like you haven't finished, and the listener waits for more.

There's a useful variation. If the list is open, meaning there are more items you're not mentioning, the last item can also rise: "We considered factors like age, gender, income..." That rise says "and so on".

Finally, question tags. These are short questions at the end of a statement, like "isn't it?" or "didn't they?" With a rising tag, you're genuinely asking. "The deadline's Friday, isn't it?" Rising: I'm not sure. With a falling tag, you're expecting agreement. "That was a difficult reading, wasn't it." Falling: I'm confident you'll agree. In seminars, falling tags are a nice way to build rapport.

So, to summarise: statements fall, wh-questions fall, yes/no questions rise, lists rise until the last item, which falls, and tags rise to ask or fall to confirm.

For practice, take five sentences from a recent seminar, one of each type. Draw an arrow above the main stressed word showing up or down. Record them, then listen and check whether the pitch actually moves. Many students think they're using intonation when they're actually quite flat, so the recording is important.`,
    },
    genreMoves: [
      { move: "Analogy", signal: "Intonation is like punctuation for the ear.", purpose: "Makes the concept memorable." },
      { move: "Pattern 1: statements", signal: "In most statements, the voice falls...", purpose: "Shows the default pattern and its effect." },
      { move: "Pattern 2: questions", signal: "Wh-questions... usually fall. Yes/no questions usually rise.", purpose: "Contrasts two question types." },
      { move: "Pattern 3: lists", signal: "Rise, rise, fall.", purpose: "Shows how pitch marks list completion." },
      { move: "Pattern 4: tags and summary", signal: "With a rising tag... With a falling tag... So, to summarise:", purpose: "Covers interpersonal meaning and recaps." },
    ],
    teach: [
      "Statements: fall on the main stressed word to sound complete and confident.",
      "Wh-questions (what, why, how): usually fall. Yes/no questions: usually rise.",
      "Closed lists: rise on each item, fall on the last. Open lists: rise on the last item too.",
      "Tags: rising = genuine question; falling = expecting agreement.",
      "Record and check. Learners often believe they vary pitch more than they actually do.",
    ],
    keyLanguage: [
      { phrase: "The results were sigNIFicant. (↘)", meaning: "Falling statement signals confidence.", academicUse: "Stating findings.", weakAlternative: "The results were significant? (↗, sounds unsure)" },
      { phrase: "Why did they choose that METHod? (↘)", meaning: "Falling wh-question.", academicUse: "Questioning methodology in seminars.", weakAlternative: "Why did they choose that method? (flat)" },
      { phrase: "Did they use a control GROUP? (↗)", meaning: "Rising yes/no question.", academicUse: "Checking facts.", weakAlternative: "Did they use a control group. (falling, sounds like a statement)" },
      { phrase: "age (↗), gender (↗), and inCOME (↘)", meaning: "Closed list pattern.", academicUse: "Listing variables or factors.", weakAlternative: "age (↗), gender (↗), income (↗) (sounds unfinished)" },
      { phrase: "That was a tough reading, WASn't it. (↘)", meaning: "Falling tag seeks agreement.", academicUse: "Building rapport in a seminar.", weakAlternative: "That was a tough reading? (unclear function)" },
    ],
    seminarPrompts: [
      "Can rising intonation on statements ever be useful? When?",
      "How does your first language mark questions: with intonation, particles, or word order?",
      "Why might flat intonation make a speaker seem less engaged or less confident?",
    ],
    productionBrief: {
      task: "Prepare five sentences about a reading you studied: one statement, one wh-question, one yes/no question, one closed list, and one sentence with a falling tag. Mark arrows on the main stressed word. Record them, then use all five types in a 60-second seminar-style contribution.",
      timeMinutes: 3,
      wordOrSpeakTarget: "5 marked sentences + 60-second contribution",
      successCriteria: [
        "Statement and wh-question fall clearly.",
        "Yes/no question rises clearly.",
        "List uses rise-rise-fall correctly.",
        "Tag intonation matches the intended function.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second contribution with intonation marked",
      text: "The article argues that remote work increases producTIVity (↘). It looked at three sectors (↘): finance (↗), education (↗), and TECHnology (↘). But why did the authors exclude manuFACturing (↘)? Did they have access to that DAta (↗)? It's a bit of a gap in the study, ISn't it (↘)?",
      annotations: [
        "'increases producTIVity (↘)' is a falling statement that sounds confident.",
        "'finance (↗), education (↗), and TECHnology (↘)' is a closed list, rise-rise-fall.",
        "'why did the authors exclude manuFACturing (↘)' is a falling wh-question.",
        "'Did they have access to that DAta (↗)' is a rising yes/no question.",
        "'ISn't it (↘)' is a falling tag seeking agreement and building rapport.",
      ],
    },
    pitfalls: [
      "Rising at the end of statements, which sounds uncertain.",
      "Using flat intonation for yes/no questions, so they sound like statements.",
      "Rising on the last list item when the list is complete.",
      "Using rising tags when you meant to seek agreement.",
    ],
    checks: [
      { question: "What intonation do wh-questions usually have?", answer: "Falling." },
      { question: "What is the intonation pattern for a closed list?", answer: "Rise on each item, fall on the last item." },
      { question: "What does a rising tag communicate?", answer: "A genuine question; the speaker is not sure." },
      { question: "Why can rising intonation on statements be a problem in seminars?", answer: "It makes the speaker sound unsure or less convincing." },
      { question: "Mark the intonation: 'Did they use interviews?'", answer: "Rising on 'INterviews' (↗), because it is a yes/no question." },
    ],
    studyMinutes: 23,
  },

  "Shadowing academic model sentences": {
    lectureTitle: "Shadowing: Copying Expert Rhythm in Real Time",
    learningOutcomes: [
      "Follow a structured shadowing routine with academic audio.",
      "Imitate stress, rhythm, linking, and intonation together.",
      "Progress from text-supported to text-free shadowing.",
      "Transfer shadowed chunks into your own speech.",
    ],
    whyItMatters:
      "Shadowing trains your mouth and ear at the same time. Instead of studying pronunciation features one by one, you copy whole patterns from expert speakers, which builds natural flow quickly.",
    preTask:
      "Find a two-minute clip of an academic speaker you find clear (a lecture, podcast, or talk). Make sure it has a transcript.",
    input: {
      kind: "dialogue",
      title: "Tutorial: setting up a shadowing routine",
      text: `Tutor: Tariq, you said you want to sound more natural. Have you tried shadowing?
Student A (Tariq): I've heard of it. Is it just repeating after the audio?
Tutor: Not quite. Repeating is when you listen, the audio stops, and you say it. Shadowing is when you speak at the same time as the audio, about half a second behind, like a shadow. It forces you to copy the rhythm and speed, not just the words.
Student A (Tariq): That sounds difficult.
Tutor: It is at first. That's why we use a step-by-step routine. Step one: choose a short clip, thirty to sixty seconds, from a clear academic speaker. Not too fast. A lecture or an academic podcast works well. You need the transcript.
Student A (Tariq): Okay. What then?
Tutor: Step two: listen two or three times without speaking. Just follow the transcript. Notice where the speaker pauses and which words are stressed. Some people mark the stressed words.
Student A (Tariq): Like we did in the sentence stress lesson.
Tutor: Exactly. Step three: shadow with the transcript. Speak along, half a second behind. Don't worry if you make mistakes. Just keep going. Step four: shadow without the transcript, only listening. This is where the real learning happens, because you have to rely on your ear.
Student A (Tariq): How many times should I do each step?
Tutor: Three to five times for each. The whole routine takes about ten to fifteen minutes. And step five: record yourself shadowing and compare it with the original. Listen for differences in rhythm, linking, and intonation.
Student A (Tariq): What should I focus on? Everything at once seems a lot.
Tutor: Good point. Choose one feature each session. One day, focus on stress. Another day, on pausing. Another day, on intonation. Over time it comes together.
Student A (Tariq): Is it better to shadow a native speaker?
Tutor: Not necessarily. Choose a speaker who is clear and whose style you'd like to have. Many excellent academic speakers aren't native speakers. What matters is clarity.
Student A (Tariq): Okay. And how does this help my own speaking? I'll be copying someone else's sentences.
Tutor: That's the final step. After shadowing, choose two or three useful chunks from the clip, like "What this suggests is that..." or "There's a growing body of evidence...". Then use them in your own sentences, with the same rhythm. That's how shadowed patterns transfer to your own speech.
Student A (Tariq): So it's like building a bank of chunks that already have the right rhythm.
Tutor: Exactly. Try it every day for two weeks, then record a free talk and compare it with one from before you started.`,
    },
    genreMoves: [
      { move: "Distinguish concepts", signal: "Repeating is when... Shadowing is when...", purpose: "Clarifies what shadowing is." },
      { move: "Give a staged routine", signal: "Step one... Step two... Step three...", purpose: "Makes a demanding task manageable." },
      { move: "Address overload", signal: "Choose one feature each session.", purpose: "Focuses attention." },
      { move: "Challenge an assumption", signal: "Is it better to shadow a native speaker? Not necessarily.", purpose: "Promotes clarity over nativeness." },
      { move: "Explain transfer", signal: "After shadowing, choose two or three useful chunks...", purpose: "Connects practice to real speaking." },
    ],
    teach: [
      "Shadowing means speaking simultaneously with the audio, slightly behind, not after it stops.",
      "Use short clips (30-60 seconds) of clear academic speech with a transcript.",
      "Follow five steps: listen, mark, shadow with text, shadow without text, record and compare.",
      "Focus on one feature per session (stress, pausing, linking, or intonation).",
      "Extract useful chunks and reuse them in your own sentences to transfer the rhythm.",
    ],
    keyLanguage: [
      { phrase: "What this suggests is that...", meaning: "Interpretation frame with natural rhythm.", academicUse: "Shadowable chunk for presenting findings.", weakAlternative: "This means, umm..." },
      { phrase: "There's a growing body of evidence that...", meaning: "Introduces research consensus.", academicUse: "Opening a point with support.", weakAlternative: "Many research say..." },
      { phrase: "It's worth noting that...", meaning: "Highlights an important detail.", academicUse: "Adding nuance in talks.", weakAlternative: "And also this one..." },
      { phrase: "To put it another way, ...", meaning: "Signals reformulation.", academicUse: "Clarifying complex points.", weakAlternative: "I mean, like..." },
      { phrase: "The key question, then, is...", meaning: "Frames a central question.", academicUse: "Moving a presentation forward.", weakAlternative: "So the question, umm, is..." },
    ],
    seminarPrompts: [
      "What makes a speaker a good model for shadowing?",
      "Is there a risk of copying a speaker's mistakes or habits? How could you avoid this?",
      "How is shadowing different from reading aloud?",
    ],
    productionBrief: {
      task: "Complete one full shadowing session with a 45-second academic clip, focusing on one feature. Record your final text-free shadow. Then pick two chunks from the clip and use them in a 45-second talk on your own topic.",
      timeMinutes: 15,
      wordOrSpeakTarget: "Shadowing session + 45-second transfer talk",
      successCriteria: [
        "Shadowing stays within about one second of the original audio.",
        "Chosen feature (stress, pausing, linking, or intonation) is audibly closer to the model.",
        "Two chunks are reused accurately in the transfer talk.",
        "Rhythm of the reused chunks matches the model.",
      ],
    },
    annotatedModel: {
      label: "Model transfer talk (chunks underlined in the original are in quotes)",
      text: "\"There's a growing body of evidence\" that peer tutoring helps both the tutor and the student. \"What this suggests is that\" teaching something is one of the best ways to learn it. \"It's worth noting that\" the benefits seem strongest when tutors receive some training first. \"The key question, then, is\" how universities can offer that training without high costs.",
      annotations: [
        "'There's a growing body of evidence' is reused with the same stress on GROWing and EVidence.",
        "'What this suggests is that' keeps the original speaker's falling pitch on SUGgests.",
        "'It's worth noting that' is linked smoothly ('it-sworth').",
        "'The key question, then, is' copies the pause after 'then'.",
        "The content is the student's own, but the rhythm comes from the shadowed model.",
      ],
    },
    pitfalls: [
      "Repeating after pauses instead of shadowing simultaneously.",
      "Choosing a clip that is too long or too fast.",
      "Trying to fix every feature in one session.",
      "Never transferring chunks into your own speech.",
    ],
    checks: [
      { question: "How is shadowing different from repeating?", answer: "In shadowing, you speak simultaneously, slightly behind the audio; in repeating, you wait until it stops." },
      { question: "What are the five steps of the routine?", answer: "Listen, mark, shadow with transcript, shadow without transcript, record and compare." },
      { question: "How long should a shadowing clip be?", answer: "About 30-60 seconds." },
      { question: "Does the model speaker need to be a native speaker?", answer: "No; the speaker should be clear and have a style you want to develop." },
      { question: "How do shadowed patterns transfer to your own speech?", answer: "By extracting useful chunks and reusing them with the same rhythm in your own sentences." },
    ],
    studyMinutes: 24,
  },

  "Consonant endings that carry grammar (-ed/-s)": {
    lectureTitle: "Small Sounds, Big Grammar: Pronouncing -ed and -s",
    learningOutcomes: [
      "Pronounce the three forms of -ed: /t/, /d/, /ɪd/.",
      "Pronounce the three forms of -s: /s/, /z/, /ɪz/.",
      "Keep final consonants audible in clusters (asked, results).",
      "Understand how dropped endings affect perceived grammar accuracy.",
    ],
    whyItMatters:
      "If listeners cannot hear '-ed' or '-s', they may think you have made a grammar mistake, even when your grammar is correct. In speaking tests, dropped endings can lower both pronunciation and grammar scores.",
    preTask:
      "Say these words and listen carefully: worked, played, needed; books, dogs, buses. Do the endings sound the same?",
    input: {
      kind: "lecture_transcript",
      title: "Lab talk: the endings that carry meaning",
      text: `Lecturer: Here's a situation I see in almost every speaking class. A student says, "Last year, the government introduce new policy, and the result show big change." When I check their writing, the grammar is perfect: "introduced", "policies", "results", "showed". The problem isn't grammar knowledge. It's pronunciation. The endings disappear when they speak.

This matters because listeners, and examiners, can't see your written knowledge. If they don't hear the "-ed", they hear present tense. If they don't hear the "-s", they hear singular. So pronunciation of endings directly affects how accurate your grammar sounds.

Let's look at "-ed" first. It has three pronunciations. After voiceless sounds, like /p/, /k/, /s/, /f/, and "sh" and "ch", it sounds like /t/. "Worked" is "workt". "Asked" is "askt". "Increased" is "increast". After voiced sounds, including all vowels, it sounds like /d/. "Played", "showed", "explained". And after /t/ or /d/, we add an extra syllable, /ɪd/. "Needed", "suggested", "concluded".

Common error: adding an extra syllable to every "-ed". "Work-ed", "ask-ed". That makes your speech sound old-fashioned or unclear. Only add the syllable after /t/ and /d/.

Now "-s". Again, three forms. After voiceless sounds, it's /s/: "results", "effects", "groups". After voiced sounds and vowels, it's /z/: "studies", "findings", "shows". After /s/, /z/, "sh", "ch", and "j" sounds, we add a syllable /ɪz/: "processes", "analyses", "changes", "approaches".

The hardest part for many learners is consonant clusters, where several consonants come together. "Asked" ends in /skt/. "Results" ends in /lts/. "Texts" ends in /ksts/. Many languages don't allow clusters like that, so speakers drop sounds or add vowels. For academic speech, you need to keep at least the final grammatical sound audible.

A practical tip: when an ending is followed by a vowel, link it. "Increased again" becomes "increas-tagain". The ending is much easier to hear that way. When it's followed by a consonant, slow down slightly and make sure the final sound is released.

Also, watch out for linking with the next word making things disappear. "Asked them" can sound like "ask them", which changes the tense. In those cases, give the /t/ a little extra weight.

Here's your practice set. Make a list of fifteen verbs and nouns you often use in presentations. Sort them into the three groups for "-ed" and the three for "-s". Then record sentences using them. Listen back. Can you hear every ending? If a friend listened without the script, would they know it's past tense or plural?`,
    },
    genreMoves: [
      { move: "Present a familiar problem", signal: "Here's a situation I see in almost every speaking class.", purpose: "Shows the gap between writing and speech." },
      { move: "Explain the consequence", signal: "If they don't hear the -ed, they hear present tense.", purpose: "Links pronunciation to grammar scores." },
      { move: "Teach -ed rules", signal: "It has three pronunciations...", purpose: "Gives systematic patterns." },
      { move: "Teach -s rules", signal: "Now -s. Again, three forms.", purpose: "Parallel system for plurals and third person." },
      { move: "Address clusters and practice", signal: "The hardest part... consonant clusters... Here's your practice set.", purpose: "Targets the main difficulty and gives a routine." },
    ],
    teach: [
      "-ed = /t/ after voiceless sounds (worked, asked); /d/ after voiced sounds and vowels (played, explained); /ɪd/ after /t/ and /d/ (needed, suggested).",
      "-s = /s/ after voiceless sounds (results, effects); /z/ after voiced sounds and vowels (studies, findings); /ɪz/ after sibilants (processes, changes).",
      "Only add an extra syllable to -ed after /t/ or /d/. 'Work-ed' is a common error.",
      "Consonant clusters (asked /skt/, results /lts/) must keep at least the final grammatical sound.",
      "Link endings to following vowels ('increased again') to make them more audible.",
    ],
    keyLanguage: [
      { phrase: "The results showed (/z/ ... /d/)", meaning: "Plural /s/ and past /d/ both audible.", academicUse: "Reporting findings.", weakAlternative: "The result show" },
      { phrase: "Researchers asked (/skt/) participants...", meaning: "Cluster with audible /t/.", academicUse: "Describing methods.", weakAlternative: "Researchers ask participants (sounds present)" },
      { phrase: "The study suggested (/ɪd/)...", meaning: "Extra syllable after /t/.", academicUse: "Reporting claims.", weakAlternative: "The study suggest" },
      { phrase: "Prices increased (/st/) again", meaning: "Linked /t/ into the next vowel.", academicUse: "Describing trends.", weakAlternative: "Price increase again" },
      { phrase: "These processes (/ɪz/)...", meaning: "Extra syllable after /s/.", academicUse: "Process descriptions.", weakAlternative: "These process" },
    ],
    seminarPrompts: [
      "Does your first language allow words to end in clusters like /lts/ or /skt/? How does this affect your English?",
      "Which is more noticeable to listeners: a missing -ed or a missing -s? Why?",
      "How might dropped endings affect an examiner's judgement of your grammar?",
    ],
    productionBrief: {
      task: "Describe a completed project or study (yours or one you read about) in 60 seconds, using at least five past-tense verbs and five plural nouns. Record it, transcribe it, and circle every ending you can hear. Re-record any sentence with missing endings.",
      timeMinutes: 4,
      wordOrSpeakTarget: "60-second description + targeted re-record",
      successCriteria: [
        "At least 90% of -ed and -s endings are audible.",
        "Correct choice of /t/, /d/, /ɪd/ for past-tense verbs.",
        "Correct choice of /s/, /z/, /ɪz/ for plurals.",
        "No extra syllable added to -ed after voiceless or voiced non-/t/ /d/ sounds.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second description (ending sounds marked)",
      text: "Last semester, our group designed /d/ a survey on study habits. We asked /t/ two hundred students /s/ about their routines /z/. We collected /ɪd/ the responses /ɪz/ online and analysed /d/ the results /s/. The findings /z/ showed /d/ that students /s/ who planned /d/ their weeks /s/ reported /ɪd/ lower stress levels /z/.",
      annotations: [
        "'designed /d/' follows a voiced /n/, so /d/ not /ɪd/.",
        "'asked /t/' keeps the cluster /skt/ audible before 'two'.",
        "'collected /ɪd/' and 'reported /ɪd/' add a syllable after /t/.",
        "'responses /ɪz/' adds a syllable after /s/.",
        "'results /s/' after voiceless /t/; 'findings /z/' after voiced /ŋ/.",
      ],
    },
    pitfalls: [
      "Dropping endings in fast speech while writing them correctly.",
      "Adding an extra syllable to every -ed ('work-ed', 'ask-ed').",
      "Simplifying clusters so that 'asked' sounds like 'ask'.",
      "Inserting a vowel to break clusters ('result-es').",
    ],
    checks: [
      { question: "How is -ed pronounced in 'worked', 'played', and 'needed'?", answer: "/t/, /d/, /ɪd/." },
      { question: "How is -s pronounced in 'results', 'studies', and 'changes'?", answer: "/s/, /z/, /ɪz/." },
      { question: "When do you add an extra syllable to -ed?", answer: "Only after /t/ or /d/ sounds." },
      { question: "Why do dropped endings affect grammar scores?", answer: "Listeners hear present tense or singular, so the speaker sounds grammatically inaccurate." },
      { question: "How can linking help endings be heard?", answer: "Linking the final consonant to a following vowel makes it more audible (e.g. 'increased again')." },
    ],
    studyMinutes: 23,
  },

  "Clarity over accent: listener-first goals": {
    lectureTitle: "Intelligibility First: Setting Realistic Pronunciation Goals",
    learningOutcomes: [
      "Distinguish intelligibility, comprehensibility, and accent.",
      "Identify pronunciation features that most affect international listeners.",
      "Set listener-first pronunciation goals.",
      "Discuss attitudes to accent in academic settings.",
    ],
    whyItMatters:
      "Many learners spend years trying to sound like a native speaker. For academic success, being easily understood matters far more. Focusing on high-impact features gives faster results and reduces anxiety about accent.",
    preTask:
      "Write down what 'good pronunciation' means to you. Is it 'sounding native', 'being understood', or something else?",
    input: {
      kind: "dialogue",
      title: "Seminar: does accent matter?",
      text: `Tutor: Today's discussion question: should international students try to lose their accent? Let's hear some views. Valentina?
Student A (Valentina): Honestly, I used to think yes. I spent a lot of time trying to sound American. But it was exhausting, and I still sounded Italian.
Tutor: Did people understand you?
Student A (Valentina): Most of the time, yes. The problems happened with specific words, not my accent in general.
Student B (Aditya): I think that's the key point. There's a difference between having an accent and being hard to understand. I have an Indian accent, and in my previous university, nobody had any trouble understanding me. But when I came here, some people found certain words difficult, especially when I spoke fast.
Tutor: Good distinction. Researchers often separate three ideas. Accent is how different your speech sounds from a particular variety. Intelligibility is whether the listener can actually understand the words. And comprehensibility is how much effort it takes them. Someone can have a strong accent and still be very intelligible.
Student C (Mi-rae): So which one should we focus on?
Tutor: For academic purposes, intelligibility and comprehensibility. Your listener is the priority. Think about who you'll be speaking to: probably other international students and staff from many countries.
Student B (Aditya): That makes sense. Most of my seminar group are non-native speakers.
Student C (Mi-rae): But what should we actually work on, then? Pronunciation has so many parts.
Tutor: Good question. Some features cause more problems than others for international listeners. Word stress is one; getting stress wrong can make a word unrecognisable. Clear consonants, especially at the end of words, is another. Thought groups and pausing help a lot, and speed matters too. On the other hand, features like the exact quality of "th" are usually less important. Many listeners understand "tink" for "think" without difficulty.
Student A (Valentina): That's a relief. I've spent hours on "th".
Tutor: It's not wasted, but it's probably not your highest priority.
Student D (Oscar): Isn't there a risk, though, that some people judge you for your accent, even if they understand you?
Tutor: Unfortunately, yes. That's a real issue, and it's about the listener's attitude, not your ability. Universities increasingly recognise this. But it's also why clarity is so useful. A clear, confident speaker with an accent is generally perceived better than someone who hesitates while trying to sound native.
Student C (Mi-rae): So a good goal would be: "I want people to understand me easily the first time."
Tutor: Exactly. That's a listener-first goal. Can anyone suggest a way to measure it?
Student B (Aditya): Ask a classmate from a different language background to listen and write down what they heard?
Tutor: Perfect. If they write it accurately, you're intelligible. If they struggled, ask them which words.`,
    },
    genreMoves: [
      { move: "Personal experience", signal: "Honestly, I used to think yes...", purpose: "Grounds the issue in real experience." },
      { move: "Key distinction", signal: "There's a difference between having an accent and being hard to understand.", purpose: "Reframes the debate." },
      { move: "Define terms", signal: "Accent is... Intelligibility is... Comprehensibility is...", purpose: "Provides precise vocabulary." },
      { move: "Prioritise features", signal: "Some features cause more problems than others...", purpose: "Guides practical focus." },
      { move: "Raise a concern and reframe", signal: "Isn't there a risk, though, that...", purpose: "Acknowledges bias while keeping a constructive goal." },
    ],
    teach: [
      "Accent = difference from a particular variety. Intelligibility = whether words are understood. Comprehensibility = how much effort listening takes.",
      "Academic English is used internationally, so the target listener is often another non-native speaker.",
      "High-impact features: word stress, final consonants, thought groups and pausing, speech rate, and key vowel contrasts.",
      "Lower-impact features (for many listeners): exact 'th' quality, some vowel details, the 'dark l'.",
      "Set measurable listener-first goals: e.g. a listener from another language background can transcribe your sentences accurately.",
    ],
    keyLanguage: [
      { phrase: "There's a difference between X and Y.", meaning: "Introduces a key distinction.", academicUse: "Reframing a seminar debate.", weakAlternative: "Accent and understanding are same-same." },
      { phrase: "The priority should be...", meaning: "States what matters most.", academicUse: "Setting goals or arguing a position.", weakAlternative: "Everything is important." },
      { phrase: "That's a relief.", meaning: "Shows relief at new information.", academicUse: "Natural seminar response.", weakAlternative: "Oh, good, okay." },
      { phrase: "Isn't there a risk, though, that...?", meaning: "Raises a concern politely.", academicUse: "Questioning an argument's limits.", weakAlternative: "But that's wrong." },
      { phrase: "A good way to measure that would be...", meaning: "Proposes a method.", academicUse: "Making goals concrete.", weakAlternative: "We can check, maybe." },
    ],
    seminarPrompts: [
      "Have you ever been judged for your accent? How did you respond?",
      "Should universities train native speakers to listen to different accents? Why or why not?",
      "Which pronunciation feature do you think most affects your intelligibility?",
    ],
    productionBrief: {
      task: "Give a 90-second seminar contribution on 'Should international students aim for a native-like accent?' Use the distinction between accent and intelligibility, give a personal or observed example, and propose one listener-first goal with a way to measure it.",
      timeMinutes: 3,
      wordOrSpeakTarget: "90 seconds (about 180-200 words)",
      successCriteria: [
        "Uses the terms accent and intelligibility accurately.",
        "Includes a concrete example.",
        "States a clear position.",
        "Proposes one measurable listener-first goal.",
      ],
    },
    annotatedModel: {
      label: "Model 90-second contribution",
      text: "In my view, there's a difference between sounding native and being intelligible, and the priority should be intelligibility. For example, my Brazilian classmate has a strong accent, but she's one of the clearest speakers in our seminar because she pauses well and stresses key words. Isn't there a risk, though, that some listeners are biased? Yes, but that's the listener's issue, not a reason to spend years on accent. So my goal is this: a classmate from another language background should be able to write down ninety percent of what I say the first time.",
      annotations: [
        "'there's a difference between sounding native and being intelligible' applies the key distinction.",
        "'my Brazilian classmate... pauses well and stresses key words' gives a specific example linked to high-impact features.",
        "'Isn't there a risk, though' anticipates the bias concern.",
        "'that's the listener's issue, not a reason to...' responds while staying constructive.",
        "'write down ninety percent of what I say the first time' is a measurable listener-first goal.",
      ],
    },
    pitfalls: [
      "Treating any accent as an error.",
      "Spending most practice time on low-impact sounds.",
      "Setting vague goals like 'sound better'.",
      "Ignoring speed and pausing, which strongly affect comprehensibility.",
    ],
    checks: [
      { question: "Define intelligibility and comprehensibility.", answer: "Intelligibility: whether words are understood. Comprehensibility: how much effort it takes the listener." },
      { question: "Can a speaker with a strong accent be highly intelligible?", answer: "Yes; accent and intelligibility are different." },
      { question: "Name three high-impact pronunciation features.", answer: "Word stress, final consonants, thought groups/pausing, speech rate." },
      { question: "What was Aditya's suggestion for measuring intelligibility?", answer: "Ask a classmate from a different language background to write down what they heard." },
      { question: "Why is the target listener often a non-native speaker in academic settings?", answer: "Academic communities are international, so many listeners use English as an additional language." },
    ],
    studyMinutes: 24,
  },

  "Repair phrases when you lose a word": {
    lectureTitle: "When the Word Won't Come: Circumlocution and Recovery",
    learningOutcomes: [
      "Use circumlocution to describe a word you cannot recall.",
      "Signal word-searching without long silence or fillers.",
      "Ask your listener for help naturally.",
      "Recover and continue fluently after the repair.",
    ],
    whyItMatters:
      "Everyone forgets words, even in their first language. In tests and seminars, the problem is not forgetting; it is stopping. Repair phrases keep you talking and show strategic competence, which examiners reward.",
    preTask:
      "Without saying the word, describe 'stapler' to a partner. How did you do it?",
    input: {
      kind: "dialogue",
      title: "Pair practice: losing and finding words",
      text: `Tutor: For this activity, each of you talks for a minute about a topic. But I've given you a list of words you're not allowed to use. You'll have to talk around them. Nour, your topic is research methods, and you can't say "questionnaire". Go ahead.
Student A (Nour): Okay. In my project, we wanted to find out students' opinions, so we used, umm, what's the word, a kind of... it's a list of questions that people answer on paper or online. You give it to a lot of people at once.
Student B (Felipe): A survey?
Student A (Nour): Yes, something like that, a survey. So we sent it to about a hundred students. And then, to analyse the results, we used a... I'm not sure of the exact term, but it's a type of chart where you can see the percentages as slices.
Student B (Felipe): A pie chart.
Student A (Nour): Exactly, a pie chart. Thanks. And then... sorry, the word's gone. It's when you do the same research again with different people to check you get the same results.
Tutor: Good, Nour. That last one is "replication". You did really well. Let's look at what you did. Felipe, what did you notice?
Student B (Felipe): She didn't stop. She used phrases like "what's the word", "a kind of", "it's a type of".
Tutor: Right. Those are the main circumlocution frames. "It's a kind of..." gives the category. "It's something you use to..." gives the function. "It's when you..." describes a process. And "It's a bit like... but..." compares it with something known.
Student A (Nour): I also said "I'm not sure of the exact term". Is that okay in an exam?
Tutor: It's very good in an exam. It shows the examiner you're managing the problem. What they don't want to see is a ten-second silence, or switching to your first language.
Student B (Felipe): What if the listener doesn't help, like in a recorded test?
Tutor: Then you describe and continue. You don't need the exact word. "We used a list of questions that people answered online" is perfectly clear. Then just carry on. Don't keep searching.
Student A (Nour): So, describe, and move on.
Tutor: Yes. And notice when Felipe offered "survey", you said "Yes, something like that". That's a nice way to accept a near-match without stopping. Okay, Felipe, your turn. Topic: university life. You can't say "accommodation" or "deadline".
Student B (Felipe): Okay. When I first arrived, the hardest thing was finding a place to live, I mean the, umm, university housing...
Tutor: Good, a synonym. Keep going.
Student B (Felipe): ...and the second problem was all the dates when you have to submit work. It's a bit like a finish line, but for assignments. I had four in the same week.
Tutor: Excellent. "A bit like a finish line, but for assignments". That's a creative comparison.`,
    },
    genreMoves: [
      { move: "Signal searching", signal: "what's the word / the word's gone", purpose: "Tells the listener you are searching, avoiding silence." },
      { move: "Category frame", signal: "it's a kind of... / it's a type of...", purpose: "Narrows the meaning." },
      { move: "Function or process frame", signal: "it's when you... / you give it to a lot of people", purpose: "Describes use or process." },
      { move: "Accept help", signal: "Yes, something like that. / Exactly, thanks.", purpose: "Accepts the offered word and continues." },
      { move: "Comparison frame", signal: "It's a bit like... but...", purpose: "Uses a known concept to explain." },
    ],
    teach: [
      "Signal word-searching with short phrases ('What's the word...', 'I'm not sure of the exact term') rather than long silences or first-language switches.",
      "Use four circumlocution frames: category (It's a kind of...), function (It's something you use to...), process (It's when you...), comparison (It's a bit like... but...).",
      "Use a near-synonym or general word when possible: 'housing' for 'accommodation'.",
      "Accept help with 'Yes, that's it' or 'Something like that' and continue immediately.",
      "In recorded tasks with no listener help, describe once and move on. Don't keep searching.",
    ],
    keyLanguage: [
      { phrase: "What's the word... it's a kind of...", meaning: "Signals search and gives a category.", academicUse: "Recovering lost vocabulary.", weakAlternative: "(10-second silence)" },
      { phrase: "It's something you use to...", meaning: "Describes function.", academicUse: "Explaining tools or methods.", weakAlternative: "The thing, the thing..." },
      { phrase: "It's when you...", meaning: "Describes a process or situation.", academicUse: "Explaining concepts.", weakAlternative: "Umm, how do you say in English..." },
      { phrase: "I'm not sure of the exact term, but...", meaning: "Acknowledges the gap and continues.", academicUse: "Exam and seminar recovery.", weakAlternative: "Sorry, sorry, I forget." },
      { phrase: "It's a bit like..., but...", meaning: "Compares with a familiar concept.", academicUse: "Creative explanation.", weakAlternative: "I don't know the word, skip." },
    ],
    seminarPrompts: [
      "What do you usually do when you forget a word in English? Is it effective?",
      "Is switching to your first language ever acceptable in an academic setting?",
      "How can a listener help without taking over the speaker's turn?",
    ],
    productionBrief: {
      task: "Speak for 60 seconds on a topic from your field. Before you start, a partner chooses three key words you cannot use. Use at least three different circumlocution frames and keep speaking without long pauses.",
      timeMinutes: 3,
      wordOrSpeakTarget: "60 seconds with 3 forbidden words",
      successCriteria: [
        "No silence longer than two seconds.",
        "Three different circumlocution frames used.",
        "No switching to the first language.",
        "Speaker continues the topic smoothly after each repair.",
      ],
    },
    annotatedModel: {
      label: "Model 60-second repair talk (forbidden: 'laboratory', 'microscope', 'hypothesis')",
      text: "In my biology project, I spent most of my time in the, what's the word, the special room where scientists do experiments. I used a kind of instrument that makes very small things look much bigger, so you can see cells. Before we started, we had to write our... I'm not sure of the exact term, but it's a bit like a prediction, except it's based on theory and you test it. In our case, we predicted that the cells would grow faster in warmer conditions, and they did.",
      annotations: [
        "'what's the word, the special room where scientists do experiments' signals the search, then uses a function/place description.",
        "'a kind of instrument that makes very small things look much bigger' gives category plus function.",
        "'I'm not sure of the exact term, but' manages the gap confidently.",
        "'it's a bit like a prediction, except it's based on theory' uses the comparison frame.",
        "'In our case, we predicted...' returns smoothly to the topic.",
      ],
    },
    pitfalls: [
      "Stopping completely while searching for a word.",
      "Switching to the first language or asking 'How do you say...?' in a test.",
      "Searching repeatedly instead of describing once and moving on.",
      "Apologising excessively ('Sorry, sorry, my English is bad').",
    ],
    checks: [
      { question: "Name the four circumlocution frames.", answer: "Category (a kind of), function (something you use to), process (it's when you), comparison (a bit like... but)." },
      { question: "What should you do in a recorded test when you forget a word?", answer: "Describe it once with a frame and continue; do not keep searching." },
      { question: "Why is 'I'm not sure of the exact term' acceptable in an exam?", answer: "It shows strategic competence in managing a gap while keeping the speech going." },
      { question: "How did Felipe avoid 'deadline'?", answer: "He described 'all the dates when you have to submit work' and compared it to 'a finish line, but for assignments'." },
      { question: "Describe 'dictionary' without using the word.", answer: "Example: It's a kind of book or app that you use to find the meaning of words." },
    ],
    studyMinutes: 23,
  },

  "Filler audit from your own transcripts": {
    lectureTitle: "Filler Audit: Diagnosing Hesitation from Your Own Transcripts",
    learningOutcomes: [
      "Transcribe a short recording accurately, including hesitations.",
      "Classify hesitation into fillers, repetitions, false starts, and long pauses.",
      "Identify where in your speech hesitation clusters.",
      "Design targeted fixes for your main hesitation type.",
    ],
    whyItMatters:
      "In the foundation course you reduced fillers. Now you go deeper: why and where you hesitate. A transcript shows patterns your ears miss, such as hesitating mostly before verbs or at the start of new points.",
    preTask:
      "Record a 60-second answer to 'What is one change you would make to your course?' Do not listen yet.",
    input: {
      kind: "dialogue",
      title: "Tutorial: auditing a transcript",
      text: `Tutor: Alina, you've transcribed your sixty-second recording, including every hesitation. Can you read the first few lines exactly as written?
Student A (Alina): "So, umm, one change I would make is, is the, the timetable. Because, umm, now we have, we have lectures at, uh, eight in the morning and, umm, also, like, there's no break between, the, the lectures, so, umm..."
Tutor: Thanks. Now let's categorise. We use four categories: filled pauses like "umm" and "uh"; repetitions like "is, is" or "the, the"; false starts, where you start a sentence and change direction; and silent pauses longer than about two seconds. What do you see?
Student A (Alina): Lots of "umm". Five in that bit. And repetitions, "is, is", "the, the", "we have, we have", "the, the" again. That's four.
Tutor: Any false starts?
Student A (Alina): Later on, yes. I said, "The best thing would be... actually, I think the main problem is..." That's one.
Tutor: Good. What's your total for the full minute?
Student A (Alina): Fourteen filled pauses, nine repetitions, two false starts, and one long silence.
Tutor: Now here's the important part. Where do they happen? Look at what comes after each "umm" and each repetition.
Student A (Alina): Hmm. After "umm"... "now we have", "eight in the morning", "also"... After the repetitions... "the timetable", "the lectures", "lectures at"...
Tutor: Do you notice a pattern?
Student A (Alina): A lot of the repetitions happen just before nouns. "The, the timetable", "the, the lectures".
Tutor: Exactly. You repeat the article while you search for the noun. That tells us your main issue isn't general nervousness. It's vocabulary retrieval for key nouns. And the "umm"s?
Student A (Alina): Most are at the start of a new clause. After "because", after "and".
Tutor: Right. So that's planning time between ideas. Now, two different problems need two different fixes. For the noun repetitions, what could help?
Student A (Alina): Maybe preparing key nouns before I speak? Like writing "timetable, schedule, break, lecture slot".
Tutor: Yes. Pre-loading vocabulary. And for the "umm"s at clause boundaries?
Student A (Alina): Replace them with a silent pause, like in the last course?
Tutor: Yes, or use a linking phrase that gives you time: "The reason for this is...", "What makes it worse is...". These buy thinking time and add meaning.
Student A (Alina): So the audit tells me not just how much I hesitate, but why.
Tutor: Exactly. Now re-record the same answer with both fixes and transcribe it again. Compare the categories.`,
    },
    genreMoves: [
      { move: "Present raw data", signal: "Can you read the first few lines exactly as written?", purpose: "Makes hesitation visible." },
      { move: "Categorise", signal: "We use four categories...", purpose: "Turns hesitation into analysable data." },
      { move: "Quantify", signal: "Fourteen filled pauses, nine repetitions...", purpose: "Gives a baseline." },
      { move: "Find the pattern", signal: "Where do they happen?", purpose: "Locates the cause." },
      { move: "Match fix to cause", signal: "Two different problems need two different fixes.", purpose: "Designs targeted practice." },
    ],
    teach: [
      "Transcribe exactly, including every 'umm', repetition, and false start. Cleaned-up transcripts hide the data.",
      "Use four categories: filled pauses (umm, uh), repetitions (the, the), false starts (abandoned sentences), long silent pauses (2+ seconds).",
      "Look at the position of hesitation: before nouns (vocabulary retrieval), at clause boundaries (planning), or at the start (anxiety).",
      "Match fixes to causes: pre-load nouns for retrieval problems; use pauses or meaningful linking phrases for planning problems.",
      "Re-record and re-audit to measure change in each category, not just the total.",
    ],
    keyLanguage: [
      { phrase: "The reason for this is...", meaning: "Linking phrase that buys planning time.", academicUse: "Replacing 'because, umm...'.", weakAlternative: "Because, umm, umm..." },
      { phrase: "What makes it worse is...", meaning: "Adds a point while planning.", academicUse: "Developing a problem description.", weakAlternative: "And also, like..." },
      { phrase: "The main issue is...", meaning: "Clear frame that avoids false starts.", academicUse: "Introducing a key point decisively.", weakAlternative: "The best thing... actually, no, the problem..." },
      { phrase: "Let me rephrase that.", meaning: "Clean recovery from a false start.", academicUse: "Making a false start sound deliberate.", weakAlternative: "No, no, I mean, the, the..." },
      { phrase: "[noun pre-loaded: timetable]", meaning: "Vocabulary prepared before speaking.", academicUse: "Reducing repetition before nouns.", weakAlternative: "the, the, the... timetable" },
    ],
    seminarPrompts: [
      "Why might a transcript reveal patterns that listening alone does not?",
      "Are all repetitions bad? When can repeating a word be effective?",
      "How might hesitation patterns differ between an exam and a casual conversation?",
    ],
    productionBrief: {
      task: "Record a 60-second answer, transcribe it exactly, and categorise all hesitations. Identify where they cluster. Choose one fix per main category, re-record the same answer, and compare the counts. Explain your findings aloud in 45 seconds.",
      timeMinutes: 10,
      wordOrSpeakTarget: "2 x 60-second recordings + 45-second spoken audit report",
      successCriteria: [
        "Transcript includes all hesitations without cleaning.",
        "All four categories counted for both recordings.",
        "A position pattern is identified (e.g. before nouns, at clause starts).",
        "Spoken report names the cause, the fix, and the change in numbers.",
      ],
    },
    annotatedModel: {
      label: "Model 45-second spoken audit report",
      text: "In my first recording, I had twelve filled pauses, seven repetitions, and three false starts. When I looked at the positions, most repetitions came just before technical nouns, like 'the, the methodology'. That suggests a vocabulary retrieval problem. So before my second recording, I wrote down six key nouns. The result was that repetitions dropped from seven to two. Filled pauses only dropped slightly, from twelve to nine, so next week I'll focus on replacing them with linking phrases at clause boundaries.",
      annotations: [
        "'twelve filled pauses, seven repetitions, and three false starts' reports all categories with numbers.",
        "'most repetitions came just before technical nouns' identifies the position pattern.",
        "'That suggests a vocabulary retrieval problem' interprets the cause with a hedge.",
        "'repetitions dropped from seven to two' measures the effect of a targeted fix.",
        "'next week I'll focus on...' sets a next step for the remaining problem.",
      ],
    },
    pitfalls: [
      "Cleaning up the transcript, which hides the real data.",
      "Counting only 'umm' and ignoring repetitions and false starts.",
      "Applying one general fix to every type of hesitation.",
      "Comparing totals only, rather than changes in each category.",
    ],
    checks: [
      { question: "Name the four hesitation categories.", answer: "Filled pauses, repetitions, false starts, long silent pauses." },
      { question: "What did Alina's repetitions before nouns suggest?", answer: "A vocabulary retrieval problem with key nouns." },
      { question: "What fix matches a vocabulary retrieval problem?", answer: "Pre-loading key nouns before speaking." },
      { question: "Why are linking phrases better than 'umm' at clause boundaries?", answer: "They buy thinking time and add meaning at the same time." },
      { question: "Why compare categories rather than totals?", answer: "Because different fixes target different categories; totals hide which fix worked." },
    ],
    studyMinutes: 25,
  },

  "Fluency sets: 4x45s with improvement note": {
    lectureTitle: "Fluency Sets: Repeating to Improve, Not Just to Practise",
    learningOutcomes: [
      "Complete a four-round fluency set on one prompt.",
      "Write a short improvement note between rounds.",
      "Target one feature per round while keeping content stable.",
      "Measure progress across rounds.",
    ],
    whyItMatters:
      "Speaking once on a topic shows your level; speaking four times with feedback in between improves it. Repetition frees attention from content, so you can focus on fluency, accuracy, and delivery.",
    preTask:
      "Choose a prompt you can talk about easily, such as 'Describe the best class you've taken.' You will speak about it four times.",
    input: {
      kind: "lecture_transcript",
      title: "Lab briefing: how fluency sets work",
      text: `Lecturer: Today we're doing fluency sets. The idea comes from a well-known teaching technique where learners give the same talk several times, usually with less time each round. We're using a version that's better for test preparation: four rounds of forty-five seconds each, on the same prompt, with a short improvement note between each round.

Why the same prompt? Because the first time you speak, most of your attention goes on content: what to say, which example to use. By the second time, you already know your content. So your brain is free to focus on how you say it. By the third and fourth times, speech becomes smoother, faster, and more accurate. Research on task repetition generally finds this pattern.

But repetition alone isn't enough. If you just say the same thing four times without thinking, you'll repeat your mistakes four times too. That's why we add the improvement note.

Here's the procedure. Round one: record forty-five seconds. Then listen back and write a note of one line. The note should name one specific thing to improve in the next round. Not "be better". Something like "replace 'umm' at the start with a pause", or "use 'the main reason is' instead of 'because'", or "stress the key number".

Round two: record again, with that one focus. Listen back. Did it work? Write a new note. It can be the same focus if it didn't work, or a new one if it did.

Rounds three and four: same process. By round four, you should have addressed three different features, or one feature very thoroughly.

At the end, compare round one and round four. Count fillers. Count words. Words per forty-five seconds is a simple fluency measure. Listen for whether your structure is clearer. Most students find their word count increases by fifteen to thirty percent and their fillers drop noticeably.

A few rules. Keep the same basic content. Don't invent a completely new answer each time; that defeats the purpose. But you can improve the content, such as adding a better example or a clearer close. Keep the improvement notes very short. One line, one target. And keep each note, because together they show your learning process. They're useful for your portfolio later.

What kind of notes work best? Notes about specific language work well: a phrase to add, a word to stress, a filler to remove. Notes about structure also work: "preview my two reasons" or "finish with a clear close". Notes about feelings, like "be more confident", don't work, because you can't act on them directly.

Okay, here's today's prompt: "Describe a skill you learned outside school and why it's useful." Round one starts in fifteen seconds.`,
    },
    genreMoves: [
      { move: "Introduce the activity", signal: "Today we're doing fluency sets.", purpose: "Names and contextualises the technique." },
      { move: "Explain the rationale", signal: "Why the same prompt? Because...", purpose: "Justifies repetition with how attention works." },
      { move: "Add the critical element", signal: "But repetition alone isn't enough.", purpose: "Introduces the improvement note." },
      { move: "Give the procedure", signal: "Here's the procedure. Round one...", purpose: "Step-by-step instructions." },
      { move: "Set rules and examples", signal: "A few rules... What kind of notes work best?", purpose: "Prevents common misuse." },
    ],
    teach: [
      "A fluency set is four 45-second rounds on the same prompt with a one-line improvement note after each round.",
      "Repetition frees attention from content, allowing focus on delivery and accuracy.",
      "Each note must name one specific, actionable target (a phrase, a pause, a stress, a structure move).",
      "Keep core content stable; you may refine examples or the close but should not invent a new answer.",
      "Measure round 1 vs round 4: word count, filler count, structure clarity.",
    ],
    keyLanguage: [
      { phrase: "Note: replace opening 'umm' with a pause.", meaning: "Specific, actionable improvement note.", academicUse: "Self-coaching between rounds.", weakAlternative: "Note: be better." },
      { phrase: "Note: preview two reasons in sentence one.", meaning: "Structure-focused note.", academicUse: "Improving organisation.", weakAlternative: "Note: more organised." },
      { phrase: "Note: stress 'three months' clearly.", meaning: "Delivery-focused note.", academicUse: "Highlighting key information.", weakAlternative: "Note: speak nicely." },
      { phrase: "The main reason it's useful is...", meaning: "Upgrade for 'because'.", academicUse: "Stronger reason frame across rounds.", weakAlternative: "Because it's useful." },
      { phrase: "Compared with round one, ...", meaning: "Reports change across rounds.", academicUse: "Reflective comparison.", weakAlternative: "It's more good now." },
    ],
    seminarPrompts: [
      "Why might a learner resist repeating the same talk four times?",
      "Is it better to focus on one feature for all four rounds or a different feature each round?",
      "How could fluency sets be adapted for a 2-minute presentation?",
    ],
    productionBrief: {
      task: "Complete a full fluency set on: 'Describe a skill you learned outside school and why it's useful.' Record four rounds of 45 seconds. After each round, write a one-line improvement note. Finally, give a 30-second spoken comparison of round one and round four.",
      timeMinutes: 8,
      wordOrSpeakTarget: "4 x 45 seconds + 30-second comparison",
      successCriteria: [
        "Three one-line notes, each specific and actionable.",
        "Each later round audibly addresses the previous note.",
        "Word count and filler count recorded for rounds one and four.",
        "Spoken comparison reports at least two measurable changes.",
      ],
    },
    annotatedModel: {
      label: "Model improvement notes and spoken comparison",
      text: "Note after round 1: 'Start with the skill name; no background first.' Note after round 2: 'Use “the main reason it's useful is” instead of “because”.' Note after round 3: 'Finish with a one-sentence close, not “that's all”.' Comparison: Compared with round one, my word count went up from 82 to 104, and my fillers went down from nine to three. I also started directly with the skill, cooking, instead of spending ten seconds on background, and my close was much clearer.",
      annotations: [
        "Note 1 targets structure: a direct opening.",
        "Note 2 targets a specific language upgrade.",
        "Note 3 targets the closing move.",
        "'from 82 to 104... from nine to three' gives two measurable changes.",
        "'started directly with the skill' confirms the note was applied.",
      ],
    },
    pitfalls: [
      "Changing the content completely each round.",
      "Writing vague notes ('be more fluent', 'be confident').",
      "Not listening back between rounds, so notes are guesses.",
      "Trying to fix several things at once in one round.",
    ],
    checks: [
      { question: "Why use the same prompt for all four rounds?", answer: "It frees attention from content so the speaker can focus on delivery and accuracy." },
      { question: "What makes a good improvement note?", answer: "One line, one specific and actionable target." },
      { question: "Why don't notes like 'be more confident' work?", answer: "They cannot be acted on directly." },
      { question: "What two measures does the lecturer suggest comparing?", answer: "Word count per 45 seconds and filler count." },
      { question: "What typical improvement does the lecturer mention?", answer: "Word counts increase by about 15-30% and fillers drop noticeably." },
    ],
    studyMinutes: 24,
  },

  "Pronunciation portfolio check": {
    lectureTitle: "Pronunciation Portfolio: Evidence of Progress and Next Targets",
    learningOutcomes: [
      "Select recordings that show progress on specific pronunciation features.",
      "Present before-and-after evidence for each feature.",
      "Use technical terms accurately (stress, thought groups, weak forms, intonation).",
      "Set a focused pronunciation plan for the next semester.",
    ],
    whyItMatters:
      "A pronunciation portfolio shows that you understand what to improve and how. Being able to describe your own speech with precise terms is part of becoming an independent learner.",
    preTask:
      "List the pronunciation features from this course. Rate yourself 1-5 on each, then find one recording that supports each rating.",
    input: {
      kind: "dialogue",
      title: "Portfolio tutorial: pronunciation evidence",
      text: `Tutor: Welcome, Bao. You've brought your pronunciation portfolio. How did you organise it?
Student A (Bao): I organised it by feature, not by week. I have four sections: word stress, thought groups, final consonants, and intonation. For each one, I have a "before" recording, an "after" recording, and a short written note.
Tutor: That's a smart structure. Let's start with word stress. What's the evidence?
Student A (Bao): In week one, I recorded ten words from my field, economics. I had the stress wrong on four of them. For example, I said "ECOnomic" instead of "ecoNOmic", and "DEvelopment" instead of "deVElopment". In week ten, I recorded the same list, and I got nine out of ten right.
Tutor: Which one is still wrong?
Student A (Bao): "Hypothesis". I keep saying "hypoTHEsis". It should be "hyPOthesis".
Tutor: Good honesty. Let's hear the before and after for thought groups.
Student A (Bao): Okay. In the before recording, I paused in strange places. Like "The main / reason for this / change is". In the after recording, I said "The main reason for this change / is that interest rates rose." My classmate said the second one was much easier to follow.
Tutor: That's a clear improvement. Final consonants?
Student A (Bao): This is still my weakest area. In Vietnamese, words don't end in consonant clusters, so I often drop endings. In my before recording, I said "the price increase" for "the prices increased". In my after recording, I got the endings right in most sentences, but in fast speech, I still drop some, especially "-ed" before a consonant.
Tutor: What percentage would you estimate?
Student A (Bao): I transcribed it. In the before recording, I produced about forty percent of endings clearly. In the after recording, about seventy-five percent.
Tutor: That's real progress, but you're right that it needs more work. And intonation?
Student A (Bao): My yes/no questions used to be flat. Now they rise. And I've started using a rise-rise-fall pattern for lists. That one I'm quite proud of.
Tutor: Excellent. So, overall, what's your plan for next semester?
Student A (Bao): My main priority is final consonants, because they affect how accurate my grammar sounds. I'll do five minutes of cluster practice every day, using sentences from my economics reading. And I'll do one shadowing session a week to keep improving rhythm.
Tutor: That's specific. One suggestion: also record one presentation per month, so you can check whether the endings stay accurate under pressure, not only in practice sentences.
Student A (Bao): That's a good idea. Practice sentences are easier.`,
    },
    genreMoves: [
      { move: "Explain organisation", signal: "I organised it by feature, not by week.", purpose: "Shows purposeful portfolio design." },
      { move: "Before-and-after evidence", signal: "In week one... In week ten...", purpose: "Demonstrates measurable change." },
      { move: "Use technical terms", signal: "ecoNOmic... thought groups... rise-rise-fall", purpose: "Shows precise understanding." },
      { move: "Explain a persistent weakness", signal: "In Vietnamese, words don't end in consonant clusters...", purpose: "Links difficulty to cause." },
      { move: "Set a plan", signal: "My main priority is... I'll do five minutes...", purpose: "Converts reflection into action." },
    ],
    teach: [
      "Organise a pronunciation portfolio by feature, not by date, so evidence for each skill is in one place.",
      "For each feature, include a before recording, an after recording, and a short note with measurable evidence.",
      "Use accurate terms: word stress, sentence stress, thought groups, weak forms, linking, intonation, final consonants.",
      "Explain persistent weaknesses with their likely cause (first-language patterns, speed, pressure).",
      "Plan practice that tests features under real conditions (presentations), not only in controlled sentences.",
    ],
    keyLanguage: [
      { phrase: "I've organised it by feature rather than by week.", meaning: "Explains portfolio structure.", academicUse: "Opening a portfolio review.", weakAlternative: "Here are my recordings." },
      { phrase: "In the before recording, ... whereas in the after recording, ...", meaning: "Before-and-after comparison.", academicUse: "Presenting evidence of change.", weakAlternative: "Before bad, now good." },
      { phrase: "This is still my weakest area, mainly because...", meaning: "Identifies a weakness with a cause.", academicUse: "Honest self-assessment.", weakAlternative: "I'm bad at this." },
      { phrase: "I'd estimate that about ...% of ... were clear.", meaning: "Quantifies progress.", academicUse: "Evidence-based reflection.", weakAlternative: "A lot better." },
      { phrase: "My main priority next semester is...", meaning: "States a forward plan.", academicUse: "Closing a portfolio review.", weakAlternative: "I'll keep practising." },
    ],
    seminarPrompts: [
      "Why might organising by feature be better than by week?",
      "Bao links his difficulty with final consonants to Vietnamese. How can understanding your first language help your English pronunciation?",
      "Why is it important to test pronunciation under pressure, not only in practice?",
    ],
    productionBrief: {
      task: "Present your pronunciation portfolio in a 3-minute tutorial. Cover at least three features with before-and-after evidence, use technical terms accurately, identify one persistent weakness with its likely cause, and give a specific plan.",
      timeMinutes: 4,
      wordOrSpeakTarget: "3-minute spoken portfolio presentation",
      successCriteria: [
        "At least three features covered with before-and-after evidence.",
        "Measurable evidence (counts or percentages) for at least two features.",
        "Technical pronunciation terms used accurately.",
        "Plan is specific, regular, and includes testing under pressure.",
      ],
    },
    annotatedModel: {
      label: "Model portfolio excerpt (one feature)",
      text: "For intonation, my before recording shows flat yes/no questions; for example, 'Did they use a control group' sounded like a statement. In my after recording, the same question rises clearly on 'GROUP'. I've also started using rise-rise-fall in lists, such as 'age, gender, and inCOME'. I'd estimate that about eight out of ten questions now have the correct pattern. This is no longer my weakest area, but I still sometimes rise at the end of statements when I'm unsure, so I'll watch for that in my next presentation.",
      annotations: [
        "'my before recording shows flat yes/no questions' states the baseline.",
        "'the same question rises clearly on GROUP' gives direct before-and-after comparison.",
        "'rise-rise-fall in lists' uses an accurate technical term with an example.",
        "'about eight out of ten questions' quantifies the improvement.",
        "'I still sometimes rise at the end of statements' notes a remaining issue and a next step.",
      ],
    },
    pitfalls: [
      "Presenting recordings without explaining what they show.",
      "Using vague terms like 'my pronunciation is better'.",
      "Hiding weaknesses instead of explaining and planning for them.",
      "Planning practice only in controlled sentences, never in real talks.",
    ],
    checks: [
      { question: "How did Bao organise his portfolio?", answer: "By feature (word stress, thought groups, final consonants, intonation), each with before and after recordings and a note." },
      { question: "What word-stress error did Bao still make?", answer: "He said 'hypoTHEsis' instead of 'hyPOthesis'." },
      { question: "Why does Bao find final consonants difficult?", answer: "Vietnamese words don't end in consonant clusters, so he tends to drop endings." },
      { question: "What percentage change did Bao report for final consonants?", answer: "From about 40% to about 75% of endings produced clearly." },
      { question: "What extra suggestion did the tutor give?", answer: "Record one presentation per month to check accuracy under pressure." },
    ],
    studyMinutes: 25,
  },
};
