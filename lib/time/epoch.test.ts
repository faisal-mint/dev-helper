import { describe, expect, it } from "vitest";
import {
  epochStringToMillis,
  inferEpochPrecision,
  millisFormatted,
  millisToIsoUtc,
} from "./epoch";

describe("inferEpochPrecision", () => {
  it("detects seconds for 10-digit values", () => {
    expect(inferEpochPrecision("1735689600")).toBe("seconds");
  });

  it("detects milliseconds for 13-digit values", () => {
    expect(inferEpochPrecision("1735689600000")).toBe("milliseconds");
  });

  it("returns null for decimals", () => {
    expect(inferEpochPrecision("1735689600.5")).toBeNull();
  });
});

describe("epochStringToMillis", () => {
  it("converts seconds string to ms", () => {
    const r = epochStringToMillis("0");
    expect("error" in r).toBe(false);
    if ("millis" in r) expect(r.millis).toBe(0);
  });

  it("converts negative epoch", () => {
    const r = epochStringToMillis("-86400");
    expect("error" in r).toBe(false);
    if ("millis" in r) expect(r.millis).toBe(-86400_000);
  });
});

describe("millisToIsoUtc", () => {
  it("formats ISO in UTC", () => {
    expect(millisToIsoUtc(0)).toMatch(/1970-01-01T00:00:00\.000Z/);
  });
});

describe("millisFormatted", () => {
  it("uses IANA zone", () => {
    const { isoInZone, offset } = millisFormatted(0, "America/New_York");
    expect(isoInZone.length).toBeGreaterThan(10);
    expect(offset).toMatch(/[-+]\d{2}:\d{2}|Z/);
  });
});
