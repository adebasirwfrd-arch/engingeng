import Link from "next/link";
import type { MissionTask } from "@/lib/mock-dashboard";
import { cn } from "@/lib/utils";

export function MissionList({ missions }: { missions: MissionTask[] }) {
  if (missions.length === 0) {
    return (
      <div className="gojek-card px-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">No missions yet.</p>
        <Link href="/syllabus" className="mt-2 inline-block text-sm font-semibold text-primary">
          Open syllabus
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {missions.map((task) => (
        <li key={task.id} data-reveal-item>
          <Link
            href={task.href}
            className={cn(
              "flex items-start justify-between gap-4 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md",
              task.done && "opacity-55"
            )}
          >
            <div className="min-w-0">
              <p
                className={cn(
                  "text-sm font-semibold text-foreground",
                  task.done && "line-through"
                )}
              >
                {task.label}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                ~{task.estimatedMinutes}m · {task.source}
              </p>
            </div>
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                task.done
                  ? "border-primary bg-primary text-[10px] text-primary-foreground"
                  : "border-muted-foreground/30"
              )}
              aria-hidden
            >
              {task.done ? "✓" : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
