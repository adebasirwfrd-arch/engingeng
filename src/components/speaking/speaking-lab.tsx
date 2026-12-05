"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import {
  SPEAKING_PROMPTS,
  type SpeakingPrompt,
} from "@/data/speaking-prompts";
import {
  analyzeFluency,
  pronunciationAccuracy,
  type FluencyAnalysis,
} from "@/lib/speaking/analyze";
import { saveAudioBlob } from "@/lib/audio-db";
import { Button } from "@/components/ui/button";
import { Pressable } from "@/components/motion/pressable";
import { Reveal } from "@/components/motion/reveal";

type Phase = "idle" | "prep" | "speak" | "review";

type RecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
};

function getRecognition(): RecognitionLike | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => RecognitionLike;
    webkitSpeechRecognition?: new () => RecognitionLike;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

export function SpeakingLab({ initialPromptId }: { initialPromptId?: string }) {
  const initial =
    SPEAKING_PROMPTS.find((p) => p.id === initialPromptId) ?? SPEAKING_PROMPTS[0];
  const [prompt, setPrompt] = useState<SpeakingPrompt>(initial);
  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [analysis, setAnalysis] = useState<FluencyAnalysis | null>(null);
  const [shadowScore, setShadowScore] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const speakStartedAt = useRef<number>(0);
  const durationRef = useRef(0);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      mediaRecorderRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (phase !== "prep" && phase !== "speak") return;
    if (secondsLeft <= 0) {
      if (phase === "prep") {
        void beginSpeak();
      } else {
        void finishSpeak();
      }
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // Timer tick only; begin/finish are stable session transitions.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  function selectPrompt(id: string) {
    const p = SPEAKING_PROMPTS.find((x) => x.id === id);
    if (!p) return;
    resetSession(p);
  }

  function resetSession(p: SpeakingPrompt) {
    recognitionRef.current?.stop();
    mediaRecorderRef.current?.stop();
    setPrompt(p);
    setPhase("idle");
    setSecondsLeft(0);
    setTranscript("");
    setInterim("");
    setAnalysis(null);
    setShadowScore(null);
    setNote("");
    setError(null);
    setSavedId(null);
  }

  function speakShadowModel() {
    if (!prompt.shadowText || typeof window === "undefined") return;
    const u = new SpeechSynthesisUtterance(prompt.shadowText);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  async function startPrep() {
    setError(null);
    setTranscript("");
    setInterim("");
    setAnalysis(null);
    setSavedId(null);
    if (prompt.mode === "shadow") speakShadowModel();
    setPhase("prep");
    setSecondsLeft(prompt.prepSec);
  }

  async function beginSpeak() {
    setPhase("speak");
    setSecondsLeft(prompt.speakSec);
    speakStartedAt.current = Date.now();
    chunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.start();
    } catch {
      setError("Microphone permission is required for recording.");
    }

    const recognition = getRecognition();
    if (!recognition) {
      setError(
        "Web Speech API unavailable in this browser. Use Chrome on desktop/Android for transcription."
      );
      return;
    }
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += `${piece} `;
        else interimText += piece;
      }
      if (finalText) {
        setTranscript((prev) => `${prev} ${finalText}`.trim());
      }
      setInterim(interimText);
    };
    recognition.onerror = (e) => {
      if (e.error !== "no-speech") {
        setError(`Speech recognition: ${e.error}`);
      }
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      // already started
    }
  }

  async function finishSpeak() {
    setPhase("review");
    durationRef.current = Math.max(
      1,
      Math.round((Date.now() - speakStartedAt.current) / 1000)
    );
    recognitionRef.current?.stop();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      await new Promise<void>((resolve) => {
        recorder.onstop = () => resolve();
        recorder.stop();
        recorder.stream.getTracks().forEach((t) => t.stop());
      });
    }
    const full = `${transcript} ${interim}`.trim();
    setTranscript(full);
    setInterim("");
    const flu = analyzeFluency(full, durationRef.current);
    setAnalysis(flu);
    if (prompt.mode === "shadow" && prompt.shadowText) {
      setShadowScore(pronunciationAccuracy(prompt.shadowText, full));
    }
  }

  function saveSession() {
    setError(null);
    startTransition(async () => {
      const audioId = `spk-${Date.now()}`;
      if (chunksRef.current.length > 0) {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        await saveAudioBlob(audioId, blob);
      }
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptId: prompt.id,
          transcript,
          durationSec: durationRef.current,
          improvementNote: note,
          audioBlobId: chunksRef.current.length > 0 ? audioId : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save speaking session.");
        return;
      }
      setSavedId(data.id);
      if (data.analysis) setAnalysis(data.analysis);
    });
  }

  return (
    <div className="space-y-6">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            SPK · Forced speaking
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Speaking lab</h1>
          <p className="text-sm text-muted-foreground">
            Timed TOEFL/DET-style output with in-browser transcription. No paid
            API.
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.05} className="space-y-3">
        <select
          className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium"
          value={prompt.id}
          disabled={phase === "prep" || phase === "speak"}
          onChange={(e) => selectPrompt(e.target.value)}
        >
          {SPEAKING_PROMPTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
        <div className="gojek-card space-y-2 px-4 py-4 soft-green">
          <p className="text-sm font-semibold">{prompt.prompt}</p>
          {prompt.shadowText ? (
            <p className="text-sm italic text-muted-foreground">
              Model: {prompt.shadowText}
            </p>
          ) : null}
          <p className="font-mono text-[11px] text-muted-foreground">
            Prep {prompt.prepSec}s · Speak {prompt.speakSec}s · {prompt.mode} ·{" "}
            {prompt.sourceNote}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
        <div className="rounded-full bg-card px-4 py-2 font-mono text-sm font-bold shadow-sm">
          {phase.toUpperCase()} {phase === "prep" || phase === "speak" ? secondsLeft : ""}
        </div>
        {phase === "idle" ? (
          <Pressable>
            <Button type="button" size="lg" onClick={startPrep}>
              Start timed attempt
            </Button>
          </Pressable>
        ) : null}
        {phase === "speak" ? (
          <Button type="button" variant="secondary" onClick={finishSpeak}>
            Finish early
          </Button>
        ) : null}
        {prompt.mode === "shadow" && phase === "idle" ? (
          <Button type="button" variant="secondary" onClick={speakShadowModel}>
            Play model (TTS)
          </Button>
        ) : null}
      </Reveal>

      {(phase === "speak" || phase === "review") && (
        <div className="gojek-card space-y-2 px-4 py-4">
          <p className="text-xs font-bold uppercase text-muted-foreground">
            Live transcript
          </p>
          <p className="min-h-24 text-sm leading-relaxed">
            {transcript || interim ? (
              <>
                {transcript}{" "}
                <span className="text-muted-foreground">{interim}</span>
              </>
            ) : (
              <span className="text-muted-foreground">
                Speak now. Transcript appears here.
              </span>
            )}
          </p>
        </div>
      )}

      {phase === "review" && analysis ? (
        <Reveal className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="gojek-card px-4 py-3">
              <p className="text-xs text-muted-foreground">Fluency</p>
              <p className="font-mono text-2xl font-bold text-primary">
                {analysis.fluencyScore}/100
              </p>
            </div>
            <div className="gojek-card px-4 py-3">
              <p className="text-xs text-muted-foreground">WPM</p>
              <p className="font-mono text-2xl font-bold">{analysis.wpm}</p>
            </div>
            <div className="gojek-card px-4 py-3">
              <p className="text-xs text-muted-foreground">Fillers</p>
              <p className="font-mono text-2xl font-bold">{analysis.fillerCount}</p>
            </div>
          </div>
          {shadowScore !== null ? (
            <div className="gojek-card px-4 py-3 soft-green">
              <p className="text-xs font-bold text-primary">Shadow accuracy</p>
              <p className="font-mono text-2xl font-bold text-primary">
                {shadowScore}%
              </p>
            </div>
          ) : null}
          {analysis.repeatedWords.length > 0 ? (
            <p className="text-sm text-muted-foreground">
              Repeated:{" "}
              {analysis.repeatedWords
                .map((w) => `${w.word}(${w.count})`)
                .join(", ")}
            </p>
          ) : null}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">
              One improvement note (required)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm"
              placeholder="Example: Pause instead of saying 'um' before key nouns."
            />
          </div>
          <Pressable className="inline-flex">
            <Button
              type="button"
              size="lg"
              disabled={pending || !note.trim() || Boolean(savedId)}
              onClick={saveSession}
            >
              {savedId ? "Saved" : pending ? "Saving..." : "Save session"}
            </Button>
          </Pressable>
          <Button type="button" variant="secondary" onClick={() => resetSession(prompt)}>
            New attempt
          </Button>
        </Reveal>
      ) : null}

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Button asChild variant="ghost">
        <Link href="/practice">Practice hub</Link>
      </Button>
    </div>
  );
}
