import { DateTime } from "luxon";

export type EpochPrecision = "seconds" | "milliseconds";

/** Heuristic: integer length distinguishes seconds vs ms for “normal” ranges. */
export function inferEpochPrecision(raw: string): EpochPrecision | null {
  const trimmed = raw.trim().replace(/^['"]|['"]$/g, "");
  if (!/^-?\d+$/.test(trimmed)) return null;
  const digitsOnly = trimmed.startsWith("-") ? trimmed.slice(1) : trimmed;
  const digits = digitsOnly.length;
  if (digits <= 10) return "seconds";
  if (digits >= 13) return "milliseconds";
  // 11–12 digit values are ambiguous; treat as milliseconds (API-style drift).
  return "milliseconds";
}

export type EpochParseOk = { millis: number; precision: EpochPrecision };
export type EpochParseErr = { error: string };

export function epochStringToMillis(input: string): EpochParseOk | EpochParseErr {
  const trimmed = input.trim();
  if (!trimmed) return { error: "Enter a numeric Unix timestamp." };
  const precision = inferEpochPrecision(trimmed);
  if (!precision)
    return {
      error:
        "Use whole seconds or milliseconds (digits only, optional leading minus).",
    };

  let millis: number;
  try {
    const n = BigInt(trimmed);
    const asNum =
      precision === "seconds" ? Number(n * BigInt(1000)) : Number(n);
    if (!Number.isFinite(asNum)) {
      return { error: "That timestamp is outside the supported range." };
    }
    millis = asNum;
  } catch {
    return { error: "Could not parse that value as an integer." };
  }

  return { millis, precision };
}

export function millisToIsoUtc(millis: number): string {
  return DateTime.fromMillis(millis, { zone: "utc" }).toISO() ?? "";
}

export function millisFormatted(
  millis: number,
  zone: string,
): {
  isoInZone: string;
  offset: string;
} {
  const dt = DateTime.fromMillis(millis, { zone });
  return {
    isoInZone: dt.toISO() ?? "",
    offset: dt.toFormat("ZZ"),
  };
}

export function datePartsToMillisUtc(parts: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}): number | null {
  const dt = DateTime.fromObject(
    {
      year: parts.year,
      month: parts.month,
      day: parts.day,
      hour: parts.hour,
      minute: parts.minute,
      second: parts.second,
    },
    { zone: "utc" },
  );
  if (!dt.isValid) return null;
  return dt.toMillis();
}

export function datePartsToMillisInZone(
  parts: {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
  },
  zone: string,
): number | null {
  const dt = DateTime.fromObject(
    {
      year: parts.year,
      month: parts.month,
      day: parts.day,
      hour: parts.hour,
      minute: parts.minute,
      second: parts.second,
    },
    { zone },
  );
  if (!dt.isValid) return null;
  return dt.toMillis();
}
