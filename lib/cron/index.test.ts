import { DateTime } from "luxon";
import { describe, expect, it } from "vitest";
import {
  instantMatchesCron,
  nextCronRuns,
  parseCron,
} from "@/lib/cron";

describe("parseCron", () => {
  it("parses a simple wildcard expression", () => {
    const r = parseCron("* * * * *");
    expect("error" in r).toBe(false);
  });

  it("rejects wrong field count", () => {
    const r = parseCron("* * * *");
    expect("error" in r).toBe(true);
  });
});

describe("instantMatchesCron", () => {
  it("matches every minute for star expression", () => {
    const parsed = parseCron("* * * * *");
    if ("error" in parsed) throw new Error(parsed.error);
    const dt = DateTime.fromObject(
      { year: 2024, month: 6, day: 15, hour: 12, minute: 30 },
      { zone: "utc" },
    );
    expect(instantMatchesCron(parsed, dt)).toBe(true);
  });

  it("matches specific minute", () => {
    const parsed = parseCron("30 * * * *");
    if ("error" in parsed) throw new Error(parsed.error);
    const ok = DateTime.fromObject(
      { year: 2024, month: 6, day: 15, hour: 12, minute: 30 },
      { zone: "utc" },
    );
    const no = DateTime.fromObject(
      { year: 2024, month: 6, day: 15, hour: 12, minute: 29 },
      { zone: "utc" },
    );
    expect(instantMatchesCron(parsed, ok)).toBe(true);
    expect(instantMatchesCron(parsed, no)).toBe(false);
  });
});

describe("nextCronRuns", () => {
  it("returns hourly top-of-hour times", () => {
    const from = DateTime.fromObject(
      { year: 2024, month: 1, day: 1, hour: 0, minute: 0 },
      { zone: "utc" },
    );
    const r = nextCronRuns("0 * * * *", "utc", from, 3);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.times.map((t) => t.hour)).toEqual([0, 1, 2]);
      expect(r.times.every((t) => t.minute === 0)).toBe(true);
    }
  });
});
