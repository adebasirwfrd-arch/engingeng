import Link from "next/link";
import { CompletionRing } from "@/components/dashboard/completion-ring";
import { MissionList } from "@/components/dashboard/mission-list";
import { StatChip } from "@/components/dashboard/stat-chip";
import { Pressable } from "@/components/motion/pressable";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getMockDashboard } from "@/lib/mock-dashboard";
import { prisma } from "@/lib/prisma";
import { getSyllabusBoard } from "@/lib/syllabus/service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const data = getMockDashboard();
  const board = await getSyllabusBoard();
  const activeSem =
    board.semesters.find(
      (s) => s.unlocked && s.completedSessions < s.totalSessions
    ) ??
    board.semesters.find((s) => s.unlocked) ??
    board.semesters[0];

  const current = activeSem?.weeks
    .flatMap((w) => w.sessions)
    .find((s) => s.id === board.currentSessionId);

  const cardsDue = await prisma.card.count({
    where: { nextReview: { lte: new Date() } },
  });

  const missions = [
    ...(current
      ? [
          {
            id: "session",
            label: `${current.courseCode}: ${current.topic}`,
            href: `/syllabus/${current.id}`,
            estimatedMinutes: current.estimatedMinutes,
            done: current.completed,
            source: "path" as const,
          },
        ]
      : []),
    {
      id: "srs",
      label: `Review ${cardsDue} SRS cards due`,
      href: "/srs",
      estimatedMinutes: 10,
      done: false,
      source: "srs" as const,
    },
    {
      id: "speak",
      label: "Forced speaking: one timed recording",
      href: "/speaking",
      estimatedMinutes: 8,
      done: false,
      source: "speaking" as const,
    },
    {
      id: "meeting",
      label: "HSE meeting conversation (toolbox / Stop Work / audit)",
      href: "/conversation",
      estimatedMinutes: 16,
      done: false,
      source: "speaking" as const,
    },
    {
      id: "write",
      label: "HSE writing: incident, CAP, daily report, or academic",
      href: "/writing",
      estimatedMinutes: 15,
      done: false,
      source: "writing" as const,
    },
  ];

  const primaryHref = current ? `/syllabus/${current.id}` : "/syllabus";

  return (
    <div className="space-y-7">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {data.dateLabel}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready for HSE English?
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            HSE Advisor track · oil &amp; gas drilling services. Semester{" "}
            {activeSem?.number}: {activeSem?.title} · CEFR {activeSem?.cefr}.
            Today: SRS + speak/write for the wellsite.
          </p>
        </header>
      </Reveal>

      <Reveal stagger className="grid gap-3 sm:grid-cols-3">
        <StatChip
          label="Semester GPA"
          value={(activeSem?.gpa ?? 0).toFixed(2)}
          hint={`${activeSem?.completedSessions ?? 0}/${activeSem?.totalSessions ?? 0} sessions`}
        />
        <StatChip label="Cards due" value={String(cardsDue)} hint="SRS queue" />
        <StatChip
          label="Next unlock GPA"
          value={board.unlockGpaRequired.toFixed(1)}
          hint="after full semester"
        />
      </Reveal>

      <section
        aria-labelledby="mission-heading"
        className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]"
      >
        <Reveal stagger className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="mission-heading"
              className="text-lg font-bold tracking-tight"
            >
              Misi hari ini
            </h2>
            <p className="font-mono text-sm font-semibold tabular-nums text-muted-foreground">
              0/{missions.length}
            </p>
          </div>
          <MissionList missions={missions} />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="gojek-card flex flex-col items-center justify-center gap-4 px-4 py-6 soft-green">
            <CompletionRing completed={0} total={missions.length} />
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Streak
              </p>
              <p className="font-mono text-3xl font-bold tabular-nums text-primary">
                {data.streakDay}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {current ? (
        <Reveal delay={0.12}>
          <section className="gojek-card space-y-1 border-primary/20 px-5 py-4 soft-green">
            <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
              Current · {current.day}
            </p>
            <p className="text-sm font-semibold">
              {current.courseCode} · {current.topic}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {current.estimatedMinutes} min · {current.sessionKind}
            </p>
          </section>
        </Reveal>
      ) : null}

      <Reveal delay={0.16}>
        <Pressable className="sm:max-w-sm">
          <Button asChild size="lg" className="h-12 w-full text-base">
            <Link href={primaryHref}>
              {current ? "Mulai sesi sekarang" : "Buka syllabus"}
            </Link>
          </Button>
        </Pressable>
      </Reveal>
    </div>
  );
}
