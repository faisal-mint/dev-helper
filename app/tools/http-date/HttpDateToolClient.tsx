"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { millisToIsoUtc, parseHttpDate } from "@/lib/time";

export function HttpDateToolClient() {
  const [input, setInput] = useState("");
  const result = useMemo(() => {
    if (!input.trim()) return null;
    return parseHttpDate(input);
  }, [input]);

  return (
    <div className="space-y-6">
      <label className="block text-sm font-medium" htmlFor="http-date-in">
        HTTP-date value (RFC 7231 / RFC 9110)
      </label>
      <textarea
        id="http-date-in"
        rows={2}
        className="w-full rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface))] px-3 py-2 font-mono text-sm focus-visible:focus-ring"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Sun, 06 Nov 1994 08:49:37 GMT"
      />
      {result && !result.ok && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {result.error}
        </p>
      )}
      {result && result.ok && (
        <div className="space-y-3 rounded-lg border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface-muted))] p-4 text-sm">
          <p className="font-mono">Milliseconds: {result.millis}</p>
          <p className="font-mono">UTC ISO: {millisToIsoUtc(result.millis)}</p>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={String(result.millis)} label="Copy ms" />
            <CopyButton
              text={String(Math.floor(result.millis / 1000))}
              label="Copy s"
            />
            <CopyButton text={millisToIsoUtc(result.millis)} label="Copy ISO" />
          </div>
        </div>
      )}
    </div>
  );
}
