"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { diffWords, type SrsRating } from "@/lib/srs/schedule";

type Card = {
  id: string;
  type: string;
  front: string;
  back: string;
  rule: string | null;
  example: string | null;
  translation: string | null;
};

type CheckResult = {
  correct: boolean;
  expected: string;
  given: string;
};

export function SrsLab() {
  const [queue, setQueue] = useState<Card[]>([]);
  const [remaining, setRemaining] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState<CheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [doneCount, setDoneCount] = useState(0);

  const load = useCallback(async () => {
    const res = await fetch("/api/srs/due");
    const data = await res.json();
    setQueue(data.due ?? []);
    setRemaining(data.remaining ?? 0);
    setAnswer("");
    setChecked(null);
  }, []);

  useEffect(() => {
    load().catch(() => setError("Could not load due cards."));
  }, [load]);

  const current = queue[0];

  function checkAnswer() {
    if (!current) return;
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/srs/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId: current.id, answer }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Check failed");
        return;
      }
      setChecked({
        correct: data.correct,
        expected: data.expected,
        given: data.given,
      });
    });
  }

  function rate(rating: SrsRating) {
    if (!current) return;
    startTransition(async () => {
      const res = await fetch("/api/srs/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId: current.id, answer, rating }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Rate failed");
        return;
      }
      setDoneCount((n) => n + 1);
      setQueue((q) => q.slice(1));
      setRemaining((n) => Math.max(0, n - 1));
      setAnswer("");
      setChecked(null);
    });
  }

  if (!current && remaining === 0 && doneCount === 0 && !error) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">SRS</h1>
        <p className="text-sm text-muted-foreground">Loading due cards...</p>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="space-y-6">
        <Reveal>
          <header className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              SRS · Complete
            </p>
            <h1 className="text-3xl font-bold">Queue clear</h1>
            <p className="text-sm text-muted-foreground">
              You reviewed {doneCount} card{doneCount === 1 ? "" : "s"} this
              session. Come back when more cards are due.
            </p>
          </header>
        </Reveal>
        <div className="flex gap-2">
          <Button type="button" onClick={() => load()}>
            Refresh due cards
          </Button>
          <Button asChild variant="secondary">
            <Link href="/practice">Practice hub</Link>
          </Button>
        </div>
      </div>
    );
  }

  const promptLabel =
    current.type === "vocab"
      ? "Type the English word"
      : "Type the full corrected sentence";

  const showBack =
    current.type === "vocab"
      ? `${current.back}${current.example ? ` · ${current.example}` : ""}${
          current.translation ? ` · ${current.translation}` : ""
        }`
      : `${current.front}${current.rule ? ` · Rule: ${current.rule}` : ""}`;

  const diffs = checked
    ? diffWords(checked.expected, checked.given || "")
    : [];

  return (
    <div className="space-y-6">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            SRS · Active recall
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Spaced repetition</h1>
          <p className="font-mono text-sm text-muted-foreground">
            {remaining} due · reviewed {doneCount} · {current.type}
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="gojek-card space-y-3 px-5 py-5">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {promptLabel}
          </p>
          <p className="text-lg font-semibold leading-relaxed">{showBack}</p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="space-y-3">
        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !checked) checkAnswer();
          }}
          disabled={Boolean(checked) || pending}
          placeholder="Type your answer..."
          className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          autoFocus
        />
        {!checked ? (
          <Button
            type="button"
            disabled={!answer.trim() || pending}
            onClick={checkAnswer}
          >
            Check answer
          </Button>
        ) : null}
      </Reveal>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {checked ? (
        <Reveal className="space-y-4">
          <div
            className={`gojek-card px-4 py-3 text-sm font-semibold ${
              checked.correct ? "soft-green text-primary" : "bg-red-50 text-destructive"
            }`}
          >
            {checked.correct ? "Correct" : "Not quite"}
          </div>
          <div className="gojek-card space-y-2 px-4 py-4">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Diff
            </p>
            <p className="flex flex-wrap gap-1 text-sm">
              {diffs.map((d, i) => (
                <span
                  key={`${i}-${d.expected}-${d.given}`}
                  className={
                    d.ok
                      ? "rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-800"
                      : "rounded bg-rose-50 px-1.5 py-0.5 text-rose-800"
                  }
                >
                  {d.given ?? "∅"}
                  {!d.ok && d.expected ? (
                    <span className="ml-1 opacity-70">→ {d.expected}</span>
                  ) : null}
                </span>
              ))}
            </p>
            {current.type === "grammar" && current.rule ? (
              <p className="text-sm text-muted-foreground">Rule: {current.rule}</p>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(
              [
                ["again", "Again"],
                ["hard", "Hard"],
                ["good", "Good"],
                ["easy", "Easy"],
              ] as const
            ).map(([value, label]) => (
              <Button
                key={value}
                type="button"
                variant={value === "good" ? "default" : "secondary"}
                disabled={pending}
                onClick={() => rate(value)}
              >
                {label}
              </Button>
            ))}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
