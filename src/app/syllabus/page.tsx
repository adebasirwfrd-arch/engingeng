import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { PROGRAM } from "@/data/syllabus/catalog";
import { getSyllabusBoard } from "@/lib/syllabus/service";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function SyllabusPage() {
  const board = await getSyllabusBoard();

  return (
    <div className="space-y-9">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {PROGRAM.code}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Syllabus
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {PROGRAM.description} Finish a session to unlock the next. Next
            semester opens at GPA {board.unlockGpaRequired.toFixed(1)}+ after all
            sessions are done.
          </p>
        </header>
      </Reveal>

      <div className="space-y-12">
        {board.semesters.map((sem, idx) => (
          <Reveal key={sem.number} delay={idx * 0.04}>
            <section
              aria-labelledby={`sem-${sem.number}`}
              className={cn("space-y-4", !sem.unlocked && "opacity-55")}
            >
              <div className="gojek-card flex flex-wrap items-end justify-between gap-3 px-5 py-4 soft-green">
                <div className="space-y-1">
                  <h2
                    id={`sem-${sem.number}`}
                    className="text-xl font-bold tracking-tight"
                  >
                    Semester {sem.number}: {sem.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    CEFR {sem.cefr}. {sem.focus}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-3xl font-bold tabular-nums text-primary">
                    {sem.gpa.toFixed(2)}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    GPA · {sem.completedSessions}/{sem.totalSessions}
                    {!sem.unlocked ? " · locked" : ""}
                  </p>
                </div>
              </div>

              <ul className="grid gap-2 sm:grid-cols-2">
                {sem.courses.map((c) => (
                  <li key={c.code} className="gojek-card px-3.5 py-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold">
                        <span className="font-mono text-primary">{c.code}</span>{" "}
                        {c.name}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {c.gpa.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] capitalize text-muted-foreground">
                      {c.skillBias} · {c.percent}%
                    </p>
                  </li>
                ))}
              </ul>

              {!sem.unlocked ? (
                <p className="gojek-card px-4 py-3 text-sm text-muted-foreground">
                  Locked. Finish Semester {sem.number - 1} at GPA{" "}
                  {board.unlockGpaRequired.toFixed(1)}+ to open this block.
                </p>
              ) : (
                <div className="space-y-6">
                  {sem.weeks.map((w) => (
                    <div key={w.week} className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Week {String(w.week).padStart(2, "0")}
                      </h3>
                      <ul className="space-y-2">
                        {w.sessions.map((s) => {
                          const body = (
                            <>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold">
                                  <span className="font-mono text-muted-foreground">
                                    {s.day}
                                  </span>{" "}
                                  <span className="font-mono text-primary">
                                    {s.courseCode}
                                  </span>{" "}
                                  <span className="text-muted-foreground">
                                    · {s.sessionKind}
                                  </span>
                                  {s.isCurrent ? (
                                    <span className="ml-2 rounded-full soft-green px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                                      current
                                    </span>
                                  ) : null}
                                </p>
                                <p className="truncate text-xs text-muted-foreground">
                                  {s.topic}
                                </p>
                              </div>
                              <div className="shrink-0 text-right font-mono text-[11px] text-muted-foreground">
                                <p>{s.estimatedMinutes}m</p>
                                <p>
                                  {s.completed
                                    ? "done"
                                    : s.unlocked
                                      ? "open"
                                      : "locked"}
                                </p>
                              </div>
                            </>
                          );

                          return (
                            <li key={s.id}>
                              {s.unlocked ? (
                                <Link
                                  href={`/syllabus/${s.id}`}
                                  className={cn(
                                    "flex items-start justify-between gap-3 rounded-2xl border border-border bg-card px-3.5 py-3 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md",
                                    s.completed && "opacity-60",
                                    s.isCurrent && "border-primary/40 soft-green"
                                  )}
                                >
                                  {body}
                                </Link>
                              ) : (
                                <div className="flex items-start justify-between gap-3 rounded-2xl border border-border/70 bg-muted/40 px-3.5 py-3">
                                  {body}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
