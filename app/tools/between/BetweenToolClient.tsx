"use client";

import { useMemo, useState } from "react";
import { diffUserInputs } from "@/lib/time/between";

export function BetweenToolClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [modeA, setModeA] = useState<"epoch" | "iso">("epoch");
  const [modeB, setModeB] = useState<"epoch" | "iso">("epoch");

  const result = useMemo(
    () => diffUserInputs(a, b, modeA, modeB),
    [a, b, modeA, modeB],
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium">Start</p>
          <div className="flex gap-3 text-sm">
            <label className="inline-flex items-center gap-1">
              <input
                type="radio"
                name="ma"
                checked={modeA === "epoch"}
                onChange={() => setModeA("epoch")}
              />
              Epoch
            </label>
            <label className="inline-flex items-center gap-1">
              <input
                type="radio"
                name="ma"
                checked={modeA === "iso"}
                onChange={() => setModeA("iso")}
              />
              ISO
            </label>
          </div>
          <textarea
            rows={3}
            className="w-full rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface))] px-3 py-2 font-mono text-sm focus-visible:focus-ring"
            value={a}
            onChange={(e) => setA(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">End</p>
          <div className="flex gap-3 text-sm">
            <label className="inline-flex items-center gap-1">
              <input
                type="radio"
                name="mb"
                checked={modeB === "epoch"}
                onChange={() => setModeB("epoch")}
              />
              Epoch
            </label>
            <label className="inline-flex items-center gap-1">
              <input
                type="radio"
                name="mb"
                checked={modeB === "iso"}
                onChange={() => setModeB("iso")}
              />
              ISO
            </label>
          </div>
          <textarea
            rows={3}
            className="w-full rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface))] px-3 py-2 font-mono text-sm focus-visible:focus-ring"
            value={b}
            onChange={(e) => setB(e.target.value)}
          />
        </div>
      </div>

      {!result.ok && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {result.error}
        </p>
      )}

      {result.ok && (
        <div className="space-y-3 rounded-lg border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface-muted))] p-4 text-sm">
          <p>
            <span className="text-[rgb(var(--ink-muted))]">Span in days (floating point)</span>
            <br />
            <span className="font-mono text-base font-semibold text-[rgb(var(--ink))]">
              {result.duration.asDays.toFixed(8)}
            </span>
          </p>
          <p className="text-[rgb(var(--ink-muted))]">
            Readable summary:
            <br />
            <span className="font-mono text-[rgb(var(--ink))]">{result.duration.human}</span>
          </p>
        </div>
      )}
    </div>
  );
}
