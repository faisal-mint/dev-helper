import { DateTime } from "luxon";

export type HttpDateResult =
  | { ok: true; millis: number }
  | { ok: false; error: string };

/**
 * IMF-fixdate and other HTTP-date shapes that ECMA-262 Date parsing accepts.
 * Prefer validating with Luxon after parse for display consistency.
 */
export function parseHttpDate(input: string): HttpDateResult {
  const s = input.trim();
  if (!s) return { ok: false, error: "Paste an HTTP Date value (RFC 7231)." };

  const ms = Date.parse(s);
  if (Number.isNaN(ms)) {
    return {
      ok: false,
      error:
        "Could not parse that header value. Example: Sun, 06 Nov 1994 08:49:37 GMT",
    };
  }

  const dt = DateTime.fromMillis(ms, { zone: "utc" });
  if (!dt.isValid) {
    return { ok: false, error: "Parsed, but the result is not a valid instant." };
  }

  return { ok: true, millis: ms };
}
