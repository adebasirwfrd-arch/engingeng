import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PracticePage() {
  const [due, speakingCount, writingCount] = await Promise.all([
    prisma.card.count({ where: { nextReview: { lte: new Date() } } }),
    prisma.speakingSession.count(),
    prisma.writingSession.count(),
  ]);

  const MODULES = [
    {
      href: "/srs",
      code: "SRS",
      title: "Spaced repetition",
      blurb:
        "TOEFL/business + HSE oil & gas vocab (PTW, ALARP, SIMOPS, SWA) and grammar.",
      meta: `${due} cards due now`,
    },
    {
      href: "/speaking",
      code: "SPK",
      title: "Forced speaking",
      blurb:
        "Timed HSE briefs: toolbox opening, Stop Work, client flash update.",
      meta: `${speakingCount} sessions saved`,
    },
    {
      href: "/conversation",
      code: "HSE",
      title: "HSE / meeting conversation",
      blurb:
        "Toolbox, Stop Work, HiPo review, client audit close-out, SIMOPS — then general MNC.",
      meta: "HSE Advisor · drilling services",
    },
    {
      href: "/writing",
      code: "WRT",
      title: "Forced writing",
      blurb:
        "Incident flash reports, CAP, toolbox scripts, daily HSE notes + academic EAP.",
      meta: `${writingCount} drafts saved`,
    },
    {
      href: "/test-sim",
      code: "SIM",
      title: "Test simulator",
      blurb: "Mini TOEFL/DET run scored across speaking, writing, and SRS pressure.",
      meta: "Production scoring live",
    },
  ] as const;

  return (
    <div className="space-y-7">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Practice
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Production floor
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            All modules below are live. No demo placeholders.
          </p>
        </header>
      </Reveal>

      <Reveal stagger>
        <ul className="grid gap-3 sm:grid-cols-2">
          {MODULES.map((m) => (
            <li key={m.href} data-reveal-item>
              <Link
                href={m.href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full soft-green px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
                    {m.code}
                  </span>
                  <span className="text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Open
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold tracking-tight">
                  {m.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {m.blurb}
                </p>
                <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                  {m.meta}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
