export type MeetingTurn = {
  id: string;
  speaker: "Boss" | "Colleague" | "Client" | "You-cue";
  line: string;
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
