"use client";

import { DateTime } from "luxon";
import { useMemo, useState } from "react";
import { TimeZoneSelect } from "@/components/tools/TimeZoneSelect";
import { nextCronRuns } from "@/lib/cron";

export function CronToolClient() {
  const [expr, setExpr] = useState("0 * * * *");
  const [zone, setZone] = useState("UTC");
  const [count, setCount] = useState(5);

  const preview = useMemo(() => {
    const from = DateTime.now().setZone(zone);
    const n = Number.isFinite(count) ? count : 5;
    const safe = Math.min(32, Math.max(1, Math.trunc(n)));
    return nextCronRuns(expr, zone, from, safe, 250_000);
  }, [expr, zone, count]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-[rgb(var(--ink-muted))]">
        Supported: five fields{" "}
        <code className="rounded bg-[rgb(var(--surface-muted))] px-1 font-mono text-xs">
          minute hour day-of-month month day-of-week
        </code>
        . Lists, ranges, steps, month names (JAN–DEC), day names (SUN–SAT), Sunday as 0 or 7.
        If both day-of-month and day-of-week are restricted, matches follow common cron OR
        semantics.
      </p>
      <label className="block text-sm font-medium" htmlFor="cron-expr">
        Cron expression
      </label>
      <input
        id="cron-expr"
        className="w-full rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface))] px-3 py-2 font-mono text-sm focus-visible:focus-ring"
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        spellCheck={false}
      />
      <TimeZoneSelect
        id="cron-zone"
        label="Interpret schedule in"
        value={zone}
        onChange={setZone}
      />
      <label className="block text-sm font-medium" htmlFor="cron-count">
        Next runs to show (1–32)
      </label>
      <input
        id="cron-count"
        type="number"
        min={1}
        max={32}
        className="w-28 rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface))] px-3 py-2 font-mono text-sm focus-visible:focus-ring"
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
      />
      {!preview.ok && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {preview.error}
        </p>
      )}
      {preview.ok && (
        <ul className="space-y-2 rounded-lg border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface-muted))] p-4 font-mono text-sm">
          {preview.times.map((t) => (
            <li key={t.toISO()}>
              {t.setZone(zone).toISO()} ({zone})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
