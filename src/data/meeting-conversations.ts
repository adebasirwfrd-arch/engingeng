export type MeetingTurn = {
  id: string;
  speaker: "Boss" | "Colleague" | "Client" | "You-cue";
  line: string;
  /** What you should accomplish in your spoken response */
  yourGoal: string;
  prepSec: number;
  speakSec: number;
  targetChunks: string[];
};

export type MeetingConversation = {
  id: string;
  title: string;
  level: "B2" | "C1";
  setting: string;
  yourRole: string;
  objective: string;
  successCriteria: string[];
  estimatedMinutes: number;
  sourceNote: string;
  turns: MeetingTurn[];
};

/**
 * Long multi-turn corporate conversations for multinational meeting fluency.
 * Original ExamCoach scenarios (not copied from commercial courses).
 */
export const MEETING_CONVERSATIONS: MeetingConversation[] = [
  {
    id: "mtg-weekly-status",
    title: "Weekly status with your manager",
    level: "C1",
    setting: "Video call with your direct manager at a multinational product company",
    yourRole: "Engineering / operations lead reporting progress",
    objective:
      "Give a clear status, surface one risk with mitigation, take ownership of next steps, and close cleanly.",
    successCriteria: [
      "Open with outcome, not activity laundry lists",
      "Name one risk + mitigation without panic language",
      "Confirm owners and dates before closing",
      "Use hedging and precise verbs (slip, mitigate, unblock)",
    ],
    estimatedMinutes: 18,
    sourceNote: "Corporate meeting English · ExamCoach C1 track",
    turns: [
      {
        id: "t1",
        speaker: "Boss",
        line: "Thanks for joining. Give me a tight status: what moved this week, and what actually matters for the launch?",
        yourGoal: "Open with one outcome sentence, then two supporting moves. Avoid listing every task.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "The main outcome this week is...",
          "In practical terms,...",
          "What matters for launch is...",
        ],
      },
      {
        id: "t2",
        speaker: "Boss",
        line: "Okay. Where are we blocked, and is anything going to slip?",
        yourGoal: "Name the blocker, impact on date, and what you already tried.",
        prepSec: 15,
        speakSec: 45,
        targetChunks: [
          "The current blocker is...",
          "If it continues, we may slip by...",
          "So far I have...",
        ],
      },
      {
        id: "t3",
        speaker: "Boss",
        line: "What's your mitigation plan if the vendor stays slow?",
        yourGoal: "Offer a contingency with trade-offs, not a vague 'we'll see'.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "If the vendor remains slow, we can...",
          "The trade-off is...",
          "I recommend we decide by...",
        ],
      },
      {
        id: "t4",
        speaker: "Boss",
        line: "Leadership will ask why we didn't catch this earlier. How do you answer that?",
        yourGoal: "Own the gap without excuses; show what changes in process.",
        prepSec: 20,
        speakSec: 45,
        targetChunks: [
          "That's a fair question.",
          "The gap was...",
          "Going forward, we will...",
        ],
      },
      {
        id: "t5",
        speaker: "Boss",
        line: "Who owns the next three actions, and by when?",
        yourGoal: "Assign clear owners and deadlines; confirm you will follow up in writing.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "I own...",
          "Alex owns...",
          "I will send a written follow-up within...",
        ],
      },
      {
        id: "t6",
        speaker: "Boss",
        line: "Anything else I should escalate for you?",
        yourGoal: "Ask for one specific escalation or say you are covered — then close politely.",
        prepSec: 12,
        speakSec: 35,
        targetChunks: [
          "Yes — could you help unblock...",
          "No escalation needed right now.",
          "Thanks. I'll update you on...",
        ],
      },
      {
        id: "t7",
        speaker: "You-cue",
        line: "Close the meeting in 30–40 seconds: restate decision, owners, and next check-in.",
        yourGoal: "Deliver a clean meeting close leaders trust.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "To summarize,...",
          "Owners and dates are...",
          "Next check-in is...",
        ],
      },
      {
        id: "t8",
        speaker: "Boss",
        line: "Good. One last thing — how confident are you, 1 to 10, that we still hit the original date?",
        yourGoal: "Give a calibrated confidence number with one condition.",
        prepSec: 12,
        speakSec: 35,
        targetChunks: [
          "I'd put it at a...",
          "That assumes...",
          "If that assumption breaks, I'll flag it immediately.",
        ],
      },
    ],
  },
  {
    id: "mtg-pushback-scope",
    title: "Push back on unrealistic scope",
    level: "C1",
    setting: "Cross-functional planning call with a senior stakeholder who wants more features",
    yourRole: "Delivery lead protecting quality and timeline",
    objective:
      "Disagree politely, propose a sequenced alternative, and leave with a decision.",
    successCriteria: [
      "Concede something real before disagreeing",
      "Offer options A/B with trade-offs",
      "Keep tone firm but civil",
      "End with an explicit ask for a decision",
    ],
    estimatedMinutes: 16,
    sourceNote: "Corporate pushback · ExamCoach C1 track",
    turns: [
      {
        id: "t1",
        speaker: "Colleague",
        line: "I need all three features in the same release. Sales already promised two of them.",
        yourGoal: "Acknowledge pressure; restate capacity constraint without sounding defensive.",
        prepSec: 15,
        speakSec: 45,
        targetChunks: [
          "I understand the sales pressure.",
          "With current capacity, shipping all three means...",
          "I want to protect...",
        ],
      },
      {
        id: "t2",
        speaker: "Colleague",
        line: "Can't the team just work longer this sprint?",
        yourGoal: "Reject heroics as a plan; explain quality/risk impact.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "Extra hours aren't a reliable plan because...",
          "The risk is...",
          "A safer approach is...",
        ],
      },
      {
        id: "t3",
        speaker: "Colleague",
        line: "Then what do you propose?",
        yourGoal: "Present two options with clear recommendation.",
        prepSec: 20,
        speakSec: 55,
        targetChunks: [
          "Option A is...",
          "Option B is...",
          "My recommendation is Option... because...",
        ],
      },
      {
        id: "t4",
        speaker: "Colleague",
        line: "If we cut feature three, what do I tell the customer?",
        yourGoal: "Offer a customer-facing message that is honest and non-blaming.",
        prepSec: 20,
        speakSec: 45,
        targetChunks: [
          "You can say we are sequencing for quality...",
          "Feature three remains on the roadmap for...",
          "What we can commit to now is...",
        ],
      },
      {
        id: "t5",
        speaker: "Colleague",
        line: "I'm still uncomfortable. Convince me this won't damage the account.",
        yourGoal: "Steel-man their concern, then give evidence-based reassurance + monitoring plan.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "Your concern is valid because...",
          "What reduces the risk is...",
          "We will monitor... and escalate if...",
        ],
      },
      {
        id: "t6",
        speaker: "You-cue",
        line: "Ask for an explicit decision and confirm what will be written in the follow-up.",
        yourGoal: "Close with decision language, not soft maybe.",
        prepSec: 12,
        speakSec: 35,
        targetChunks: [
          "Can we decide now between A and B?",
          "If we agree, I will document...",
          "Please confirm so we can brief the team today.",
        ],
      },
      {
        id: "t7",
        speaker: "Colleague",
        line: "Fine — go with your recommendation, but I want a weekly risk note.",
        yourGoal: "Confirm acceptance, commit to the risk note format/timing, thank them.",
        prepSec: 10,
        speakSec: 30,
        targetChunks: [
          "Understood — we'll proceed with...",
          "You'll get a weekly risk note every...",
          "Thanks for the decision.",
        ],
      },
      {
        id: "t8",
        speaker: "You-cue",
        line: "Summarize the agreement in under 40 seconds for the meeting notes.",
        yourGoal: "Produce a speakable decision log entry.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "Decision:",
          "Out of scope for this release:",
          "Follow-up cadence:",
        ],
      },
    ],
  },
  {
    id: "mtg-client-incident",
    title: "Client call after an incident",
    level: "C1",
    setting: "Call with an enterprise client after a service interruption",
    yourRole: "Account-facing technical lead",
    objective:
      "Apologize without over-promising, explain impact in plain English, and commit to a credible next update.",
    successCriteria: [
      "Lead with customer impact, not internal jargon",
      "Separate known facts from hypotheses",
      "Give a concrete update time",
      "Avoid absolute promises you cannot control",
    ],
    estimatedMinutes: 15,
    sourceNote: "Client communication · ExamCoach C1 track",
    turns: [
      {
        id: "t1",
        speaker: "Client",
        line: "We lost service for almost forty minutes. What happened?",
        yourGoal: "Acknowledge impact first, then give the current known cause at high level.",
        prepSec: 15,
        speakSec: 45,
        targetChunks: [
          "I'm sorry for the disruption to your operations.",
          "What we know so far is...",
          "We are still confirming...",
        ],
      },
      {
        id: "t2",
        speaker: "Client",
        line: "Was customer data affected?",
        yourGoal: "Answer directly; if unknown, say what checks are running.",
        prepSec: 12,
        speakSec: 35,
        targetChunks: [
          "At this time, we have no evidence of data loss.",
          "We are validating...",
          "I will confirm in writing by...",
        ],
      },
      {
        id: "t3",
        speaker: "Client",
        line: "Why didn't we get an update during the outage?",
        yourGoal: "Own the communication gap and state the process fix.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "You're right — the update cadence was too slow.",
          "The gap was...",
          "From now on during incidents we will...",
        ],
      },
      {
        id: "t4",
        speaker: "Client",
        line: "What are you doing to prevent a repeat?",
        yourGoal: "Give 2 concrete preventive actions with timing.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "First, we are...",
          "Second, we are...",
          "You should see the first control in place by...",
        ],
      },
      {
        id: "t5",
        speaker: "Client",
        line: "I need something I can send to my leadership today.",
        yourGoal: "Offer a short written summary structure you will send.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "I will send a one-page note covering...",
          "It will include impact, cause status, and next update time.",
          "You will receive it by...",
        ],
      },
      {
        id: "t6",
        speaker: "You-cue",
        line: "Close the call: empathy, next update time, named owner, invitation to escalate.",
        yourGoal: "End like a trusted enterprise partner.",
        prepSec: 12,
        speakSec: 35,
        targetChunks: [
          "Again, I apologize for the impact.",
          "Next update at...",
          "I remain your point of contact...",
        ],
      },
      {
        id: "t7",
        speaker: "Client",
        line: "One more question: should we pause the expansion deal until this is stable?",
        yourGoal: "Respond honestly with conditions; do not hard-sell.",
        prepSec: 20,
        speakSec: 45,
        targetChunks: [
          "That is a reasonable question.",
          "I would not ask you to expand until...",
          "What I can commit to transparently is...",
        ],
      },
      {
        id: "t8",
        speaker: "You-cue",
        line: "After the call, speak your internal handoff to the incident commander (40s).",
        yourGoal: "Relay client commitments so engineering does not miss them.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "Client commitments:",
          "Hard deadline for written update:",
          "Open question still pending:",
        ],
      },
    ],
  },
  {
    id: "mtg-negotiation-vendor",
    title: "Vendor negotiation on deadline",
    level: "C1",
    setting: "Call with an external vendor missing milestones",
    yourRole: "Procurement-aware project owner",
    objective:
      "Reset expectations, keep the relationship workable, and lock a recovery plan with consequences.",
    successCriteria: [
      "State facts before emotion",
      "Propose a recovery plan with checkpoints",
      "Name consequences calmly",
      "Confirm written agreement",
    ],
    estimatedMinutes: 16,
    sourceNote: "Vendor negotiation · ExamCoach C1 track",
    turns: [
      {
        id: "t1",
        speaker: "Colleague",
        line: "We are two weeks behind the agreed milestone. What's your recovery plan?",
        yourGoal: "Wait — YOU are the customer. Respond as the customer: demand a plan with dates.",
        prepSec: 15,
        speakSec: 45,
        targetChunks: [
          "I need a recovery plan with dated checkpoints.",
          "Please explain root cause in one minute.",
          "Then tell me what changes this week.",
        ],
      },
      {
        id: "t2",
        speaker: "Colleague",
        line: "We had staffing issues. We should be back on track soon.",
        yourGoal: "Reject vagueness; request specifics.",
        prepSec: 12,
        speakSec: 40,
        targetChunks: [
          "'Soon' is not a plan.",
          "I need owners, dates, and a weekly demo.",
          "Without that, we cannot keep the original go-live.",
        ],
      },
      {
        id: "t3",
        speaker: "Colleague",
        line: "If we add night shifts, we can recover in ten days. That costs more.",
        yourGoal: "Negotiate: what cost, who pays, what guarantee, what if it fails again.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "What is the incremental cost?",
          "What guarantee comes with that?",
          "If the ten-day plan slips, what happens commercially?",
        ],
      },
      {
        id: "t4",
        speaker: "Colleague",
        line: "We can't accept penalties. We are already stretched.",
        yourGoal: "Hold a firm but civil line; propose a middle path.",
        prepSec: 20,
        speakSec: 45,
        targetChunks: [
          "I hear the constraint.",
          "From our side, missed milestones have real cost.",
          "A workable middle path is...",
        ],
      },
      {
        id: "t5",
        speaker: "You-cue",
        line: "Propose the written agreement terms you want in the email after this call.",
        yourGoal: "Speak the contract of the recovery plan clearly.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "Checkpoint every...",
          "Deliverable at each checkpoint:",
          "If missed twice, we will...",
        ],
      },
      {
        id: "t6",
        speaker: "Colleague",
        line: "Alright. Send the summary and we'll review internally.",
        yourGoal: "Confirm timing of the written summary and the decision deadline.",
        prepSec: 10,
        speakSec: 30,
        targetChunks: [
          "I'll send the summary within...",
          "Please confirm by...",
          "Until then, please start...",
        ],
      },
      {
        id: "t7",
        speaker: "You-cue",
        line: "Internal update to your boss: 35 seconds on status, risk, ask.",
        yourGoal: "Upward communication: crisp and decision-oriented.",
        prepSec: 15,
        speakSec: 35,
        targetChunks: [
          "Vendor is...",
          "Risk to our date:",
          "My ask from you:",
        ],
      },
      {
        id: "t8",
        speaker: "Boss",
        line: "Do we still trust them enough to continue?",
        yourGoal: "Give a calibrated trust judgment with conditions.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "Conditional trust only.",
          "We continue if...",
          "We should prepare a backup vendor if...",
        ],
      },
    ],
  },
  {
    id: "mtg-seminar-to-meeting",
    title: "From seminar English to meeting English",
    level: "B2",
    setting: "Practice converting academic seminar moves into workplace meeting moves",
    yourRole: "Professional who already has academic English and needs corporate transfer",
    objective:
      "Reuse agree/disagree/clarify/summarize moves in a business context with longer turns.",
    successCriteria: [
      "Map academic chunks to meeting chunks",
      "Speak longer turns (40–55s) without fillers dominating",
      "End each turn with a clear ask or next step",
    ],
    estimatedMinutes: 14,
    sourceNote: "Transfer track · Cambridge seminar → MNC meeting",
    turns: [
      {
        id: "t1",
        speaker: "Colleague",
        line: "I think we should prioritize polish over shipping this week.",
        yourGoal: "Partially agree like a seminar, then add a business constraint.",
        prepSec: 15,
        speakSec: 45,
        targetChunks: [
          "I partly agree that quality matters.",
          "However, commercially...",
          "So I would prioritize...",
        ],
      },
      {
        id: "t2",
        speaker: "Colleague",
        line: "Can you clarify what you mean by 'good enough to ship'?",
        yourGoal: "Define the criterion precisely with one example.",
        prepSec: 15,
        speakSec: 40,
        targetChunks: [
          "By 'good enough' I mean...",
          "A concrete example is...",
          "Anything below that is a blocker.",
        ],
      },
      {
        id: "t3",
        speaker: "Colleague",
        line: "I'm not convinced. Walk me through your reasoning.",
        yourGoal: "Give claim → warrant → evidence in spoken form.",
        prepSec: 20,
        speakSec: 50,
        targetChunks: [
          "My claim is...",
          "The reason is...",
          "The evidence we have is...",
        ],
      },
      {
        id: "t4",
        speaker: "Colleague",
        line: "What would change your mind?",
        yourGoal: "State a falsifiable condition — high-trust behavior.",
        prepSec: 15,
        speakSec: 35,
        targetChunks: [
          "I would change my mind if...",
          "Specifically, if the data showed...",
          "Until then, I recommend...",
        ],
      },
      {
        id: "t5",
        speaker: "You-cue",
        line: "Summarize both positions and propose a decision rule for the team.",
        yourGoal: "Chair-style summary.",
        prepSec: 20,
        speakSec: 45,
        targetChunks: [
          "On one side...",
          "On the other...",
          "Decision rule:",
        ],
      },
      {
        id: "t6",
        speaker: "Colleague",
        line: "Alright. Capture actions.",
        yourGoal: "List 3 actions with owners aloud.",
        prepSec: 12,
        speakSec: 35,
        targetChunks: [
          "Action one:",
          "Action two:",
          "Action three:",
        ],
      },
      {
        id: "t7",
        speaker: "You-cue",
        line: "Reflect for 40 seconds: which academic phrase did you successfully transfer today?",
        yourGoal: "Metacognitive close — transfer learning into habit.",
        prepSec: 10,
        speakSec: 40,
        targetChunks: [
          "The academic move I transferred was...",
          "In meetings I will reuse...",
          "Next time I will reduce...",
        ],
      },
    ],
  },
];

export function getMeetingConversation(id?: string | null) {
  if (id) {
    const found = MEETING_CONVERSATIONS.find((c) => c.id === id);
    if (found) return found;
  }
  const day =
    Math.floor(Date.now() / 86_400_000) % MEETING_CONVERSATIONS.length;
  return MEETING_CONVERSATIONS[day];
}
