import { DateTime } from "luxon";

export type IsoParseResult =
  | { ok: true; millis: number; zone: string; offsetLabel: string }
  | { ok: false; error: string };

/** Accept ISO 8601 / RFC 3339-style strings Luxon understands. */
export function parseIsoInput(input: string): IsoParseResult {
  const s = input.trim();
  if (!s) return { ok: false, error: "Paste an ISO-8601-style timestamp." };

  const dt = DateTime.fromISO(s, { setZone: true });
  if (!dt.isValid) {
    return {
      ok: false,
      error: dt.invalidReason
        ? `${dt.invalidReason}: ${dt.invalidExplanation ?? ""}`.trim()
        : "Could not parse that string as ISO-8601.",
    };
  }

  return {
    ok: true,
    millis: dt.toMillis(),
    zone: dt.zone.name,
    offsetLabel: dt.toFormat("ZZ"),
  };
}
