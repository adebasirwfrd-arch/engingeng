"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { getSpeakingPrompt } from "@/data/speaking-prompts";
import { getWritingPrompt } from "@/data/writing-prompts";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Pressable } from "@/components/motion/pressable";

type Mode = "TOEFL" | "DET";

export function TestSimLab() {
  const [mode, setMode] = useState<Mode>("TOEFL");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [speakingTranscript, setSpeakingTranscript] = useState("");
  const [writingContent, setWritingContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    sectionScores: Record<string, number>;
    weakestArea: string;
    recommendationHref: string;
  } | null>(null);
  const [pending, startTransition] = useTransition();

  const speakPrompt = useMemo(
    () => getSpeakingPrompt(mode === "DET" ? "spk-photo" : "spk-problem"),
    [mode]
  );
  const writePrompt = useMemo(
    () => getWritingPrompt(mode === "DET" ? "wrt-summary" : "wrt-argument"),
    [mode]
  );

  function submit() {
    setError(null);
    startTransition(async () => {
      const res = await fetch("/api/test-sim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          speakingTranscript,
          speakingDurationSec: speakPrompt.speakSec,
          writingContent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not score test.");
        return;
      }
      setResult({
        sectionScores: data.sectionScores,
        weakestArea: data.weakestArea,
        recommendationHref: data.recommendationHref,
      });
      setStep(3);
    });
  }

  return (
    <div className="space-y-6">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            SIM · Test simulator
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Mini mock</h1>
          <p className="text-sm text-muted-foreground">
            Production scoring across speaking + writing, with SRS pressure
            signal. Full multi-hour sims can be expanded later; this run is
            scored and saved now.
          </p>
        </header>
      </Reveal>

      <div className="flex gap-2">
        {(["TOEFL", "DET"] as const).map((m) => (
          <Button
            key={m}
            type="button"
            variant={mode === m ? "default" : "secondary"}
            disabled={step !== 1 && mode !== m}
            onClick={() => {
              setMode(m);
              setStep(1);
              setResult(null);
            }}
          >
            {m}
          </Button>
        ))}
      </div>

      {step === 1 ? (
        <Reveal className="space-y-4">
          <div className="gojek-card space-y-2 px-4 py-4 soft-green">
            <p className="text-xs font-bold text-primary">Section 1 · Speaking</p>
            <p className="text-sm font-semibold">{speakPrompt.prompt}</p>
            <p className="font-mono text-[11px] text-muted-foreground">
              Target ~{speakPrompt.speakSec}s. Paste transcript from Speaking lab
              or type what you said.
            </p>
          </div>
          <textarea
            value={speakingTranscript}
            onChange={(e) => setSpeakingTranscript(e.target.value)}
            rows={6}
            className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm"
            placeholder="Your spoken response transcript..."
          />
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary">
              <Link href={`/speaking?prompt=${speakPrompt.id}`}>
                Record in Speaking lab
              </Link>
            </Button>
            <Button
              type="button"
              disabled={!speakingTranscript.trim()}
              onClick={() => setStep(2)}
            >
              Continue to writing
            </Button>
          </div>
        </Reveal>
      ) : null}

      {step === 2 ? (
        <Reveal className="space-y-4">
          <div className="gojek-card space-y-2 px-4 py-4 soft-green">
            <p className="text-xs font-bold text-primary">Section 2 · Writing</p>
            <p className="text-sm font-semibold">{writePrompt.prompt}</p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {writePrompt.minWords}-{writePrompt.maxWords} words
            </p>
          </div>
          <textarea
            value={writingContent}
            onChange={(e) => setWritingContent(e.target.value)}
            rows={10}
            className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm"
            placeholder="Write your response..."
          />
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Pressable>
              <Button
                type="button"
                disabled={pending || !writingContent.trim()}
                onClick={submit}
              >
                {pending ? "Scoring..." : "Finish & score"}
              </Button>
            </Pressable>
          </div>
        </Reveal>
      ) : null}

      {step === 3 && result ? (
        <Reveal className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {Object.entries(result.sectionScores).map(([k, v]) => (
              <div key={k} className="gojek-card px-4 py-3">
                <p className="text-xs capitalize text-muted-foreground">{k}</p>
                <p className="font-mono text-2xl font-bold text-primary">{v}</p>
              </div>
            ))}
          </div>
          <div className="gojek-card px-4 py-4 soft-green">
            <p className="text-xs font-bold text-primary">Weakest area</p>
            <p className="text-sm font-semibold">{result.weakestArea}</p>
          </div>
          <Button asChild>
            <Link href={result.recommendationHref}>Train weakest area</Link>
          </Button>
        </Reveal>
      ) : null}

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
