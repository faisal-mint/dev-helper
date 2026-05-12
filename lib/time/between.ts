import { DateTime } from "luxon";
import { epochStringToMillis } from "./epoch";
import { parseIsoInput } from "./iso";

export type BetweenResult =
  | {
      ok: true;
      millisA: number;
      millisB: number;
      duration: {
        asDays: number;
        hours: number;
        minutes: number;
        seconds: number;
        human: string;
      };
    }
  | { ok: false; error: string };

function fromUserInputToMillis(
  raw: string,
  mode: "epoch" | "iso",
): { millis: number } | { error: string } {
  const s = raw.trim();
  if (!s) return { error: "This field is empty." };
  if (mode === "epoch") {
    const r = epochStringToMillis(s);
    if ("error" in r) return { error: r.error };
    return { millis: r.millis };
  }
  const r = parseIsoInput(s);
  if (!r.ok) return { error: r.error };
  return { millis: r.millis };
}

/** Resolve two user inputs (each either epoch digits or ISO) to a duration. */
export function diffUserInputs(
  aRaw: string,
  bRaw: string,
  modeA: "epoch" | "iso",
  modeB: "epoch" | "iso",
): BetweenResult {
  const a = fromUserInputToMillis(aRaw, modeA);
  if ("error" in a) return { ok: false, error: `Start: ${a.error}` };
  const b = fromUserInputToMillis(bRaw, modeB);
  if ("error" in b) return { ok: false, error: `End: ${b.error}` };

  const start = DateTime.fromMillis(a.millis);
  const end = DateTime.fromMillis(b.millis);
  const dur = end.diff(start, ["days", "hours", "minutes", "seconds"]);

  return {
    ok: true,
    millisA: a.millis,
    millisB: b.millis,
    duration: {
      asDays: dur.as("days"),
      hours: dur.hours,
      minutes: dur.minutes,
      seconds: dur.seconds,
      human: dur.toHuman({
        maximumFractionDigits: 0,
      }),
    },
  };
}
