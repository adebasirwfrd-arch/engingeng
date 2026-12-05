export type MissionTask = {
  id: string;
  label: string;
  href: string;
  estimatedMinutes: number;
  done: boolean;
  source: "path" | "srs" | "speaking" | "writing";
};

export type DashboardMock = {
  dateLabel: string;
  streakDay: number;
  tasksCompleted: number;
  tasksTotal: number;
  cardsDue: number;
  speakingMinutes: number;
  writingWords: number;
  activeDay: number;
  phase: string;
  missions: MissionTask[];
};

/** Phase 1 dashboard uses this mock until modules are wired to Prisma. */
export function getMockDashboard(): DashboardMock {
  const missions: MissionTask[] = [
    {
      id: "grammar",
      label: "Grammar focus: articles & present tenses",
      href: "/path",
      estimatedMinutes: 8,
      done: false,
      source: "path",
    },
    {
      id: "srs",
      label: "Review 12 SRS cards due today",
      href: "/srs",
      estimatedMinutes: 10,
      done: false,
      source: "srs",
    },
    {
      id: "speak",
      label: "Speak: Describe a time you solved a difficult problem",
      href: "/speaking",
      estimatedMinutes: 8,
      done: false,
      source: "speaking",
    },
    {
      id: "write",
      label: "Write: Email requesting a deadline extension (100-150 words)",
      href: "/writing",
      estimatedMinutes: 12,
      done: false,
      source: "writing",
    },
  ];

  return {
    dateLabel: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    }),
    streakDay: 0,
    tasksCompleted: 0,
    tasksTotal: missions.length,
    cardsDue: 12,
    speakingMinutes: 0,
    writingWords: 0,
    activeDay: 1,
    phase: "Foundation & Grammar Basics",
    missions,
  };
}
