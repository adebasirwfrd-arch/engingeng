"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function SettingsPanel() {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function exportBackup() {
    setMessage(null);
    startTransition(async () => {
      const res = await fetch("/api/settings/export");
      if (!res.ok) {
        setMessage("Export failed.");
        return;
      }
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `examcoach-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage("Backup downloaded.");
    });
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Reveal>
        <header className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Settings
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Local controls</h1>
          <p className="text-sm text-muted-foreground">
            Single-user local app. Export your full SQLite-backed progress as
            JSON for backup.
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="gojek-card space-y-3 px-5 py-5">
          <p className="text-sm font-semibold">Data backup</p>
          <p className="text-sm text-muted-foreground">
            Includes cards, syllabus progress, speaking/writing sessions, grades,
            and settings.
          </p>
          <Button type="button" disabled={pending} onClick={exportBackup}>
            {pending ? "Preparing..." : "Export full backup JSON"}
          </Button>
          {message ? (
            <p className="text-sm text-primary" role="status">
              {message}
            </p>
          ) : null}
        </div>
      </Reveal>

      <Button asChild variant="secondary">
        <Link href="/dashboard">Back to dashboard</Link>
      </Button>
    </div>
  );
}
