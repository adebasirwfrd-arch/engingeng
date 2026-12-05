"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CompleteSessionButton } from "@/components/syllabus/complete-button";
import { Button } from "@/components/ui/button";
import { Pressable } from "@/components/motion/pressable";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import type { LessonContent } from "@/data/syllabus/lessons/types";

type Task = { type: string; title: string; href: string };

type Props = {
  sessionId: string;
  courseCode: string;
  courseName: string;
  topic: string;
  meta: string;
  objectives: string[];
  lesson: LessonContent | null;
  requiredTasks: Task[];
  completed: boolean;
  prevId: string | null;
  nextId: string | null;
};

const STEPS = ["Learn", "Check", "Practice", "Finish"] as const;

export function SessionClassroom({
  sessionId,
  courseCode,
  courseName,
  topic,
  meta,
  objectives,
  lesson,
  requiredTasks,
  completed,
  prevId,
  nextId,
}: Props) {
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [checksDone, setChecksDone] = useState(false);

  const canPractice = useMemo(() => {
    if (!lesson) return true;
    return checksDone || Object.keys(revealed).length >= lesson.checks.length;
  }, [lesson, checksDone, revealed]);

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-10">
      <Reveal>
        <header className="gojek-card space-y-2 px-5 py-5 soft-green">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            {meta}
          </p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="font-mono text-primary">{courseCode}</span>{" "}
            {courseName}
          </h1>
          <p className="text-sm text-muted-foreground">{topic}</p>
          <p className="text-xs font-semibold text-primary">
            Seminar flow: Input → Comprehension → Production → Complete
          </p>
        </header>
      </Reveal>

      <div className="grid grid-cols-4 gap-2">
        {STEPS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              if (i === 2 && !canPractice) return;
              setStep(i);
            }}
            className={cn(
              "rounded-2xl px-2 py-2 text-center text-[11px] font-bold transition-colors",
              step === i
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground shadow-sm hover:text-foreground"
            )}
          >
            {i + 1}. {label}
          </button>
        ))}
      </div>

      {step === 0 ? (
        <Reveal className="space-y-4">
          <section className="gojek-card space-y-3 px-5 py-5">
            <h2 className="text-lg font-bold">
              {lesson?.lectureTitle ?? "Seminar input"}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {lesson?.whyItMatters ??
                "Study the academic input before any timed production."}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              Guided study ~{lesson?.studyMinutes ?? 22} minutes
            </p>
          </section>

          {lesson?.learningOutcomes?.length ? (
            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Learning outcomes
              </h3>
              <ul className="space-y-2">
                {lesson.learningOutcomes.map((o) => (
                  <li
                    key={o}
                    className="gojek-card px-4 py-3 text-sm leading-relaxed"
                  >
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {lesson?.preTask ? (
            <section className="gojek-card space-y-2 px-5 py-4">
              <h3 className="text-sm font-bold">Pre-task</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {lesson.preTask}
              </p>
            </section>
          ) : null}

          {lesson?.input ? (
            <section className="gojek-card space-y-3 px-5 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold">{lesson.input.title}</h3>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {lesson.input.kind.replace("_", " ")} ·{" "}
                  {lesson.input.wordCount} words
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
                {lesson.input.text}
              </pre>
              <p className="text-[11px] text-muted-foreground">
                {lesson.input.attribution}
              </p>
            </section>
          ) : null}

          {lesson?.genreMoves?.length ? (
            <section className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Rhetorical moves
              </h3>
              <ul className="space-y-2">
                {lesson.genreMoves.map((m) => (
                  <li key={m.move} className="gojek-card space-y-1 px-4 py-3">
                    <p className="text-sm font-semibold text-primary">
                      {m.move}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Signal: {m.signal}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Purpose: {m.purpose}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Seminar teaching points
            </h3>
            <ul className="space-y-2">
              {(lesson?.teach ?? objectives).map((t) => (
                <li
                  key={t}
                  className="gojek-card px-4 py-3 text-sm leading-relaxed"
                >
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {lesson ? (
            <>
              <section className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Key academic language
                </h3>
                <ul className="space-y-2">
                  {lesson.keyLanguage.map((k) => (
                    <li key={k.phrase} className="gojek-card space-y-1.5 px-4 py-3">
                      <p className="text-sm font-semibold text-primary">
                        {k.phrase}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {k.meaning}
                      </p>
                      <p className="text-xs">
                        Use: {k.academicUse}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Weak alternative: {k.weakAlternative}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              {lesson.seminarPrompts?.length ? (
                <section className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Seminar discussion
                  </h3>
                  <ul className="space-y-2">
                    {lesson.seminarPrompts.map((p, i) => (
                      <li
                        key={p}
                        className="gojek-card px-4 py-3 text-sm leading-relaxed"
                      >
                        <span className="font-mono text-[11px] text-primary">
                          Q{i + 1}.
                        </span>{" "}
                        {p}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {lesson.productionBrief ? (
                <section className="gojek-card space-y-3 px-5 py-5 soft-green">
                  <h3 className="text-sm font-bold">Production brief</h3>
                  <p className="text-sm leading-relaxed">
                    {lesson.productionBrief.task}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {lesson.productionBrief.timeMinutes} min ·{" "}
                    {lesson.productionBrief.wordOrSpeakTarget}
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-sm">
                    {lesson.productionBrief.successCriteria.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <section className="gojek-card space-y-3 px-5 py-5">
                <h3 className="text-sm font-bold">
                  {lesson.annotatedModel.label}
                </h3>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
                  {lesson.annotatedModel.text}
                </pre>
                {lesson.annotatedModel.annotations?.length ? (
                  <ul className="space-y-1 border-t border-border pt-3">
                    {lesson.annotatedModel.annotations.map((a) => (
                      <li
                        key={a}
                        className="text-xs leading-relaxed text-muted-foreground"
                      >
                        → {a}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>

              <section className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Common pitfalls
                </h3>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {lesson.pitfalls.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>
            </>
          ) : null}

          <Pressable>
            <Button type="button" size="lg" onClick={() => setStep(1)}>
              Continue to comprehension check
            </Button>
          </Pressable>
        </Reveal>
      ) : null}

      {step === 1 ? (
        <Reveal className="space-y-4">
          <h2 className="text-lg font-bold">Comprehension check</h2>
          <p className="text-sm text-muted-foreground">
            Answer mentally first, then reveal. This mirrors the end-of-seminar
            check before the production task.
          </p>
          <ul className="space-y-3">
            {(lesson?.checks ?? []).map((c, i) => (
              <li key={c.question} className="gojek-card space-y-2 px-4 py-4">
                <p className="text-sm font-semibold">
                  Q{i + 1}. {c.question}
                </p>
                {revealed[i] ? (
                  <p className="rounded-xl soft-green px-3 py-2 text-sm text-primary">
                    {c.answer}
                  </p>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      setRevealed((r) => ({ ...r, [i]: true }))
                    }
                  >
                    Reveal answer
                  </Button>
                )}
              </li>
            ))}
          </ul>
          <Button
            type="button"
            size="lg"
            onClick={() => {
              setChecksDone(true);
              setStep(2);
            }}
          >
            I studied the input. Start practice
          </Button>
        </Reveal>
      ) : null}

      {step === 2 ? (
        <Reveal className="space-y-4">
          <h2 className="text-lg font-bold">Practice (after input)</h2>
          <p className="text-sm text-muted-foreground">
            Production only after the seminar input. Writing and conversation
            tasks are the core outputs.
          </p>
          {lesson?.productionBrief ? (
            <div className="gojek-card space-y-2 px-4 py-4 text-sm">
              <p className="font-semibold">Today&apos;s brief</p>
              <p className="text-muted-foreground">
                {lesson.productionBrief.task}
              </p>
            </div>
          ) : null}
          <ul className="space-y-2">
            {requiredTasks.map((t) => (
              <li key={`${t.type}-${t.title}`}>
                <Link
                  href={t.href}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md"
                >
                  <span>
                    <span className="block text-sm font-semibold">
                      {t.title}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
                      {t.href} · {t.type}
                    </span>
                  </span>
                  <span className="rounded-full soft-green px-3 py-1 text-xs font-bold text-primary">
                    Open
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Button type="button" size="lg" onClick={() => setStep(3)}>
            I finished practice. Go to finish
          </Button>
        </Reveal>
      ) : null}

      {step === 3 ? (
        <Reveal className="space-y-4">
          <h2 className="text-lg font-bold">Finish session</h2>
          {completed ? (
            <p className="text-sm text-muted-foreground">
              Session already marked complete. Continue to the next seminar.
            </p>
          ) : (
            <CompleteSessionButton sessionId={sessionId} />
          )}
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary">
              <Link href="/syllabus">Syllabus</Link>
            </Button>
            {prevId ? (
              <Button asChild variant="ghost">
                <Link href={`/syllabus/${prevId}`}>Previous</Link>
              </Button>
            ) : null}
            {nextId && completed ? (
              <Button asChild>
                <Link href={`/syllabus/${nextId}`}>Next seminar</Link>
              </Button>
            ) : null}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
