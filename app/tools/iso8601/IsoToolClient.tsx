"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { millisToIsoUtc, parseIsoInput } from "@/lib/time";

export function IsoToolClient() {
  const [input, setInput] = useState("");
  const result = useMemo(() => {
    if (!input.trim()) return null;
    return parseIsoInput(input);
  }, [input]);

  return (
    <div className="space-y-6">
      <label className="block text-sm font-medium" htmlFor="iso-in">
        ISO-8601 / RFC 3339 string
      </label>
      <textarea
        id="iso-in"
        rows={3}
        className="w-full rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface))] px-3 py-2 font-mono text-sm focus-visible:focus-ring"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="2024-06-15T12:30:00Z or 2024-06-15T14:30:00+02:00"
      />
      {result && !result.ok && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {result.error}
        </p>
      )}
      {result && result.ok && (
        <div className="space-y-3 rounded-lg border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface-muted))] p-4 text-sm">
          <p className="font-mono">
            Milliseconds: <strong>{result.millis}</strong>
          </p>
          <p className="font-mono">
            Seconds: <strong>{Math.floor(result.millis / 1000)}</strong>
          </p>
          <p>
            Zone name:{" "}
            <span className="font-mono text-[rgb(var(--ink))]">{result.zone}</span>{" "}
            (offset {result.offsetLabel})
          </p>
          <p className="font-mono break-all">
            UTC: {millisToIsoUtc(result.millis)}
          </p>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={String(result.millis)} label="Copy ms" />
            <CopyButton
              text={String(Math.floor(result.millis / 1000))}
              label="Copy s"
            />
            <CopyButton text={millisToIsoUtc(result.millis)} label="Copy ISO UTC" />
          </div>
        </div>
      )}
    </div>
  );
}
