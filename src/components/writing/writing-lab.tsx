"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { WRITING_PROMPTS, type WritingPrompt } from "@/data/writing-prompts";
import type { WritingAnalysis } from "@/lib/writing/analyze";
import { Button } from "@/components/ui/button";
import { Pressable } from "@/components/motion/pressable";
import { Reveal } from "@/components/motion/reveal";

type Recent = {
  id: string;
  prompt: string;
  content: string;
  wordCount: number;
  scoreTask: number;
  scoreCoherence: number;
  scoreLexis: number;
  scoreGrammar: number;
  createdAt: string;
};

export function WritingLab({ initialPromptId }: { initialPromptId?: string }) {
  const initial =
    WRITING_PROMPTS.find((p) => p.id === initialPromptId) ?? WRITING_PROMPTS[0];
  const [prompt, setPrompt] = useState<WritingPrompt>(initial);
  const [content, setContent] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(initial.minutes * 60);
  const [running, setRunning] = useState(false);
  const [analysis, setAnalysis] = useState<WritingAnalysis | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [recent, setRecent] = useState<Recent[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const wordCount = useMemo(
    () => content.trim().split(/\s+/).filter(Boolean).length,
    [content]
  );

  useEffect(() => {
    fetch("/api/writing")
      .then((r) => r.json())
      .then((d) => setRecent(d.recent ?? []))
      .catch(() => undefined);
  }, [savedId]);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [running, secondsLeft]);

  function selectPrompt(id: string) {
    const p = WRITING_PROMPTS.find((x) => x.id === id);
    if (!p) return;
    setPrompt(p);
    setContent("");
    setAnalysis(null);
    setSavedId(null);
    setSecondsLeft(p.minutes * 60);
    setRunning(false);
    setError(null);
  }

  function submit(revisionOf?: string | null) {
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptId: prompt.id,
          content,
          revisionOf: revisionOf ?? savedId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save writing.");
        return;
      }
      setAnalysis(data.analysis);
      setSavedId(data.id);
      setRunning(false);
    });
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="space-y-6">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            WRT · Forced writing
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Writing lab</h1>
          <p className="text-sm text-muted-foreground">
            Cambridge-informed academic prompts. Offline rubric. Every draft is
            saved locally.
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.05} className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Prompt bank
        </label>
        <select
          className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium"
          value={prompt.id}
          onChange={(e) => selectPrompt(e.target.value)}
        >
          {WRITING_PROMPTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
        <div className="gojek-card space-y-2 px-4 py-4 soft-green">
          <p className="text-sm font-semibold">{prompt.prompt}</p>
          <p className="font-mono text-[11px] text-muted-foreground">
            {prompt.minWords}-{prompt.maxWords} words · {prompt.minutes} min ·{" "}
            {prompt.genre} · {prompt.sourceNote}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
        <div className="rounded-full bg-card px-4 py-2 font-mono text-sm font-bold shadow-sm">
          {mm}:{ss}
        </div>
        <div className="rounded-full bg-card px-4 py-2 font-mono text-sm font-bold shadow-sm">
          {wordCount} words
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Pause timer" : "Start timer"}
        </Button>
      </Reveal>

      <Reveal delay={0.1}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={14}
          placeholder="Write your response in academic English..."
          className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm leading-relaxed shadow-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
        />
      </Reveal>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Pressable className="inline-flex">
        <Button
          type="button"
          size="lg"
          disabled={pending || !content.trim()}
          onClick={() => submit(null)}
        >
          {pending ? "Scoring..." : "Submit & score"}
        </Button>
      </Pressable>

      {analysis ? (
        <Reveal className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-4">
            {(
              [
                ["Task", analysis.scores.task],
                ["Coherence", analysis.scores.coherence],
                ["Lexis", analysis.scores.lexis],
                ["Grammar", analysis.scores.grammar],
              ] as const
            ).map(([label, score]) => (
              <div key={label} className="gojek-card px-4 py-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-mono text-2xl font-bold text-primary">
                  {score}/5
                </p>
              </div>
            ))}
          </div>
          <div className="gojek-card space-y-2 px-4 py-4">
            <p className="text-sm font-semibold">Flagged issues</p>
            {analysis.flaggedIssues.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No major heuristic issues flagged.
              </p>
            ) : (
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {analysis.flaggedIssues.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => submit(savedId)}>
              Save rewrite as v2
            </Button>
            <Button asChild variant="ghost">
              <Link href="/syllabus">Back to syllabus</Link>
            </Button>
          </div>
        </Reveal>
      ) : null}

      {recent.length > 0 ? (
        <section className="space-y-2 border-t border-border pt-6">
          <h2 className="text-sm font-bold">Draft history</h2>
          <ul className="space-y-2">
            {recent.slice(0, 6).map((r) => (
              <li key={r.id} className="gojek-card px-4 py-3 text-sm">
                <p className="font-medium line-clamp-1">{r.prompt}</p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  {r.wordCount}w · T{r.scoreTask} C{r.scoreCoherence} L
                  {r.scoreLexis} G{r.scoreGrammar}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
