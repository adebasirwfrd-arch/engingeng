"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import {
  ALL_MEETING_CONVERSATIONS,
  type MeetingConversation,
  type MeetingTurn,
} from "@/data/meeting-conversations";
import { analyzeFluency, type FluencyAnalysis } from "@/lib/speaking/analyze";
import { saveAudioBlob } from "@/lib/audio-db";
import { Button } from "@/components/ui/button";
import { Pressable } from "@/components/motion/pressable";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Phase = "brief" | "prep" | "speak" | "between" | "review";

type RecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult:
    | ((event: {
        resultIndex: number;
        results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }>;
      }) => void)
    | null;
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

type TurnRecord = {
  turnId: string;
  partnerLine: string;
  yourTranscript: string;
  durationSec: number;
};

export function ConversationLab({
  initialId,
}: {
  initialId?: string;
}) {
  const initial =
    ALL_MEETING_CONVERSATIONS.find((c) => c.id === initialId) ??
    ALL_MEETING_CONVERSATIONS[0];
  const [scenario, setScenario] = useState<MeetingConversation>(initial);
  const [turnIndex, setTurnIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("brief");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [records, setRecords] = useState<TurnRecord[]>([]);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<FluencyAnalysis | null>(null);
  const [pending, startTransition] = useTransition();

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const speakStartedAt = useRef(0);
  const durationRef = useRef(0);

  const turn: MeetingTurn | undefined = scenario.turns[turnIndex];
  const progress = useMemo(
    () => `${Math.min(turnIndex + 1, scenario.turns.length)}/${scenario.turns.length}`,
    [turnIndex, scenario.turns.length]
  );

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      mediaRecorderRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (phase !== "prep" && phase !== "speak") return;
    if (secondsLeft <= 0) {
      if (phase === "prep") void beginSpeak();
      else void finishTurn();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  function selectScenario(id: string) {
    const next = ALL_MEETING_CONVERSATIONS.find((c) => c.id === id);
    if (!next) return;
    recognitionRef.current?.stop();
    mediaRecorderRef.current?.stop();
    setScenario(next);
    setTurnIndex(0);
    setPhase("brief");
    setSecondsLeft(0);
    setTranscript("");
    setInterim("");
    setRecords([]);
    setNote("");
    setError(null);
    setSavedId(null);
    setAnalysis(null);
  }

  function speakPartnerLine(line: string) {
    if (typeof window === "undefined") return;
    const u = new SpeechSynthesisUtterance(line);
    u.lang = "en-US";
    u.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function startTurn() {
    if (!turn) return;
    setError(null);
    setTranscript("");
    setInterim("");
    if (turn.speaker !== "You-cue") speakPartnerLine(turn.line);
    setPhase("prep");
    setSecondsLeft(turn.prepSec);
  }

  async function beginSpeak() {
    if (!turn) return;
    setPhase("speak");
    setSecondsLeft(turn.speakSec);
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
      setError("Microphone permission is required.");
    }

    const recognition = getRecognition();
    if (!recognition) {
      setError(
        "Web Speech API unavailable. Use Chrome on desktop/Android for transcription."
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
      if (finalText) setTranscript((prev) => `${prev} ${finalText}`.trim());
      setInterim(interimText);
    };
    recognition.onerror = (e) => {
      if (e.error !== "no-speech") setError(`Speech recognition: ${e.error}`);
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      // already started
    }
  }

  async function finishTurn() {
    if (!turn) return;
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

    const nextRecords = [
      ...records,
      {
        turnId: turn.id,
        partnerLine: turn.line,
        yourTranscript: full,
        durationSec: durationRef.current,
      },
    ];
    setRecords(nextRecords);

    if (turnIndex >= scenario.turns.length - 1) {
      const joined = nextRecords
        .map(
          (r, i) =>
            `Turn ${i + 1}\nPartner: ${r.partnerLine}\nYou: ${r.yourTranscript}`
        )
        .join("\n\n");
      const totalSec = nextRecords.reduce((a, r) => a + r.durationSec, 0);
      setAnalysis(analyzeFluency(joined, totalSec));
      setPhase("review");
      return;
    }

    setPhase("between");
  }

  function continueNext() {
    setTurnIndex((i) => i + 1);
    setTranscript("");
    setInterim("");
    setPhase("brief");
  }

  function saveSession() {
    setError(null);
    startTransition(async () => {
      const joined = records
        .map(
          (r, i) =>
            `Turn ${i + 1}\nPartner: ${r.partnerLine}\nYou: ${r.yourTranscript}`
        )
        .join("\n\n");
      const totalSec = records.reduce((a, r) => a + r.durationSec, 0);
      const audioId = `mtg-${Date.now()}`;
      if (chunksRef.current.length > 0) {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        await saveAudioBlob(audioId, blob);
      }
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptId: scenario.id,
          transcript: joined,
          durationSec: totalSec,
          improvementNote: note,
          audioBlobId: chunksRef.current.length > 0 ? audioId : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save conversation.");
        return;
      }
      setSavedId(data.id);
      if (data.analysis) setAnalysis(data.analysis);
    });
  }

  return (
    <div className="space-y-6 pb-8">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            MTG · Long conversation
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Meeting conversation lab
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            HSE oil &amp; gas first (toolbox, Stop Work, incident review, client
            audit, SIMOPS), plus general multinational meetings. Speak every
            turn.
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.04}>
        <select
          className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium"
          value={scenario.id}
          disabled={phase === "prep" || phase === "speak"}
          onChange={(e) => selectScenario(e.target.value)}
        >
          {ALL_MEETING_CONVERSATIONS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.id.startsWith("hse-") ? "HSE" : "MNC"} · {c.level} · {c.title}
            </option>
          ))}
        </select>
      </Reveal>

      <Reveal delay={0.06} className="gojek-card space-y-3 px-5 py-5 soft-green">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">{scenario.title}</h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            {scenario.level} · ~{scenario.estimatedMinutes} min · turn {progress}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{scenario.setting}</p>
        <p className="text-sm">
          <span className="font-semibold">Your role:</span> {scenario.yourRole}
        </p>
        <p className="text-sm">
          <span className="font-semibold">Objective:</span> {scenario.objective}
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {scenario.successCriteria.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Reveal>

      {turn && phase !== "review" ? (
        <Reveal className="space-y-3">
          <div className="gojek-card space-y-3 px-5 py-5">
            <p className="font-mono text-[11px] font-bold uppercase text-primary">
              Turn {turnIndex + 1} · {turn.speaker}
            </p>
            <p className="text-sm leading-relaxed">{turn.line}</p>
            <p className="text-sm">
              <span className="font-semibold">Your goal:</span> {turn.yourGoal}
            </p>
            <div className="flex flex-wrap gap-2">
              {turn.targetChunks.map((chunk) => (
                <span
                  key={chunk}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs"
                >
                  {chunk}
                </span>
              ))}
            </div>
            <p className="font-mono text-[11px] text-muted-foreground">
              Prep {turn.prepSec}s · Speak {turn.speakSec}s
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={cn(
                "rounded-full bg-card px-4 py-2 font-mono text-sm font-bold shadow-sm",
                phase === "speak" && "text-primary"
              )}
            >
              {phase.toUpperCase()}{" "}
              {phase === "prep" || phase === "speak" ? secondsLeft : ""}
            </div>
            {phase === "brief" ? (
              <Pressable>
                <Button type="button" size="lg" onClick={startTurn}>
                  Start this turn
                </Button>
              </Pressable>
            ) : null}
            {phase === "brief" && turn.speaker !== "You-cue" ? (
              <Button
                type="button"
                variant="secondary"
                onClick={() => speakPartnerLine(turn.line)}
              >
                Replay partner (TTS)
              </Button>
            ) : null}
            {phase === "speak" ? (
              <Button type="button" variant="secondary" onClick={finishTurn}>
                Finish turn
              </Button>
            ) : null}
          </div>

          {phase === "between" ? (
            <div className="gojek-card space-y-3 px-4 py-4 text-sm">
              <p className="text-muted-foreground">
                Turn saved. Review your line, then continue.
              </p>
              <p className="text-foreground">
                {transcript || "(no transcript)"}
              </p>
              <Pressable className="inline-flex">
                <Button type="button" size="lg" onClick={continueNext}>
                  Next turn
                </Button>
              </Pressable>
            </div>
          ) : null}

          {(phase === "speak" || phase === "prep") && (
            <div className="gojek-card space-y-2 px-4 py-4">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Live transcript
              </p>
              <p className="min-h-20 text-sm leading-relaxed">
                {transcript || interim ? (
                  <>
                    {transcript}{" "}
                    <span className="text-muted-foreground">{interim}</span>
                  </>
                ) : (
                  <span className="text-muted-foreground">
                    {phase === "prep"
                      ? "Prepare your response..."
                      : "Speak now."}
                  </span>
                )}
              </p>
            </div>
          )}
        </Reveal>
      ) : null}

      {phase === "review" && analysis ? (
        <Reveal className="space-y-4">
          <h2 className="text-lg font-bold">Conversation complete</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="gojek-card px-4 py-3">
              <p className="text-xs text-muted-foreground">Overall fluency</p>
              <p className="font-mono text-2xl font-bold text-primary">
                {analysis.fluencyScore}/100
              </p>
            </div>
            <div className="gojek-card px-4 py-3">
              <p className="text-xs text-muted-foreground">Turns</p>
              <p className="font-mono text-2xl font-bold">{records.length}</p>
            </div>
            <div className="gojek-card px-4 py-3">
              <p className="text-xs text-muted-foreground">Fillers</p>
              <p className="font-mono text-2xl font-bold">
                {analysis.fillerCount}
              </p>
            </div>
          </div>
          <div className="gojek-card max-h-64 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {records.map((r, i) => (
              <div key={r.turnId} className="border-b border-border pb-3 last:border-0">
                <p className="font-mono text-[11px] text-primary">Turn {i + 1}</p>
                <p className="text-muted-foreground">Partner: {r.partnerLine}</p>
                <p className="mt-1">You: {r.yourTranscript || "(empty)"}</p>
              </div>
            ))}
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm"
            placeholder="One improvement note for multinational meetings (required)."
          />
          <Pressable className="inline-flex">
            <Button
              type="button"
              size="lg"
              disabled={pending || !note.trim() || Boolean(savedId)}
              onClick={saveSession}
            >
              {savedId ? "Saved" : pending ? "Saving..." : "Save full conversation"}
            </Button>
          </Pressable>
          <Button
            type="button"
            variant="secondary"
            onClick={() => selectScenario(scenario.id)}
          >
            Restart scenario
          </Button>
        </Reveal>
      ) : null}

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button asChild variant="ghost">
          <Link href="/practice">Practice hub</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/speaking">Short speaking lab</Link>
        </Button>
      </div>
    </div>
  );
}
