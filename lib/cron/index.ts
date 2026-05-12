import { DateTime } from "luxon";

export type Matcher = { kind: "any" } | { kind: "set"; values: Set<number> };

const MONTH_NAMES: Record<string, number> = {
  JAN: 1,
  FEB: 2,
  MAR: 3,
  APR: 4,
  MAY: 5,
  JUN: 6,
  JUL: 7,
  AUG: 8,
  SEP: 9,
  OCT: 10,
  NOV: 11,
  DEC: 12,
};

const DOW_NAMES: Record<string, number> = {
  SUN: 0,
  MON: 1,
  TUE: 2,
  WED: 3,
  THU: 4,
  FRI: 5,
  SAT: 6,
};

function parseToken(
  token: string,
  names: Record<string, number> | undefined,
): number | null {
  const upper = token.toUpperCase();
  if (names && upper in names) return names[upper];
  const n = Number(token);
  if (!Number.isInteger(n)) return null;
  return n;
}

function addRange(set: Set<number>, start: number, end: number, step: number) {
  for (let i = start; i <= end; i += step) set.add(i);
}

function addDowRange(
  set: Set<number>,
  start: number,
  end: number,
  step: number,
): { error?: string } {
  for (let i = start; i <= end; i += step) {
    if (i < 0 || i > 7) {
      return { error: `Invalid day-of-week value ${i}` };
    }
    set.add(i === 7 ? 0 : i);
  }
  return {};
}

/** Expand a single cron field. For day-of-week, Sunday is 0 or 7 (stored as 0). */
export function expandField(
  field: string,
  min: number,
  max: number,
  names: Record<string, number> | undefined,
  options: { isDow?: boolean } = {},
): Matcher | { error: string } {
  const part = field.trim();
  if (part === "" || part === "*") return { kind: "any" };

  const segments = part.split(",");
  const values = new Set<number>();

  for (const segRaw of segments) {
    const seg = segRaw.trim();
    if (!seg) return { error: `Invalid empty segment in "${field}"` };

    const [rangePartRaw, stepRaw] = seg.split("/");
    const step =
      stepRaw === undefined ? 1 : Number.parseInt(stepRaw, 10);
    if (stepRaw !== undefined && (!Number.isInteger(step) || step <= 0)) {
      return { error: `Invalid step in "${seg}"` };
    }

    const rangePart = rangePartRaw ?? "*";

    let start = min;
    let end = max;

    if (rangePart !== "*") {
      if (rangePart.includes("-")) {
        const [aStr, bStr] = rangePart.split("-");
        const a = parseToken(aStr, names);
        const b = parseToken(bStr, names);
        if (a === null || b === null) {
          return { error: `Invalid range "${rangePart}"` };
        }
        start = Math.min(a, b);
        end = Math.max(a, b);
      } else {
        const n = parseToken(rangePart, names);
        if (n === null) return { error: `Invalid value "${rangePart}"` };
        start = end = n;
      }
    }

    if (start < min || end > max) {
      return { error: `Out of range in "${seg}"` };
    }

    if (options.isDow) {
      const err = addDowRange(values, start, end, step);
      if (err.error) return { error: err.error };
    } else {
      addRange(values, start, end, step);
    }
  }

  return { kind: "set", values };
}

function fieldMatches(m: Matcher, value: number): boolean {
  return m.kind === "any" || m.values.has(value);
}

/**
 * Vixie-style DOM/DOW rule: if both fields are restricted (not '*'), fire when either matches.
 */
export function domDowMatches(dom: Matcher, dow: Matcher, dt: DateTime): boolean {
  const domRestricted = dom.kind === "set";
  const dowRestricted = dow.kind === "set";
  const domOk = dom.kind === "any" || dom.values.has(dt.day);
  const cronDow = dt.weekday % 7;
  const dowOk = dow.kind === "any" || dow.values.has(cronDow);

  if (!domRestricted && !dowRestricted) return true;
  if (domRestricted && !dowRestricted) return domOk;
  if (!domRestricted && dowRestricted) return dowOk;
  return domOk || dowOk;
}

export type ParsedCron = {
  minute: Matcher;
  hour: Matcher;
  dom: Matcher;
  month: Matcher;
  dow: Matcher;
  raw: string;
};

export function parseCron(expression: string): ParsedCron | { error: string } {
  const raw = expression.trim().replace(/\s+/g, " ");
  const parts = raw.split(" ");
  if (parts.length !== 5) {
    return {
      error:
        "Use five fields: minute hour day-of-month month day-of-week (space-separated).",
    };
  }

  const [minS, hourS, domS, monS, dowS] = parts;

  const minute = expandField(minS, 0, 59, undefined);
  if ("error" in minute) return { error: minute.error };

  const hour = expandField(hourS, 0, 23, undefined);
  if ("error" in hour) return { error: hour.error };

  const dom = expandField(domS, 1, 31, undefined);
  if ("error" in dom) return { error: dom.error };

  const month = expandField(monS, 1, 12, MONTH_NAMES);
  if ("error" in month) return { error: month.error };

  const dow = expandField(dowS, 0, 7, DOW_NAMES, { isDow: true });
  if ("error" in dow) return { error: dow.error };

  return { minute, hour, dom, month, dow, raw };
}

export function instantMatchesCron(parsed: ParsedCron, dt: DateTime): boolean {
  if (!fieldMatches(parsed.minute, dt.minute)) return false;
  if (!fieldMatches(parsed.hour, dt.hour)) return false;
  if (!fieldMatches(parsed.month, dt.month)) return false;
  if (!domDowMatches(parsed.dom, parsed.dow, dt)) return false;
  return true;
}

export type NextCronResult =
  | { ok: true; times: DateTime[] }
  | { ok: false; error: string };

/** Next occurrences interpreted in `zone` (IANA), starting at `from` (same zone). */
export function nextCronRuns(
  expression: string,
  zone: string,
  from: DateTime,
  count: number,
  maxIterations = 600_000,
): NextCronResult {
  const parsed = parseCron(expression);
  if ("error" in parsed) return { ok: false, error: parsed.error };

  let cursor = from.setZone(zone).startOf("minute");
  const times: DateTime[] = [];
  let iterations = 0;

  while (times.length < count && iterations < maxIterations) {
    if (cursor >= from && instantMatchesCron(parsed, cursor)) {
      times.push(cursor);
    }
    cursor = cursor.plus({ minutes: 1 });
    iterations++;
  }

  if (times.length < count) {
    return {
      ok: false,
      error:
        "Could not find enough matches in the search window. Double-check fields and ranges.",
    };
  }

  return { ok: true, times };
}
