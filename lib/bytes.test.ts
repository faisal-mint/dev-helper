import { describe, expect, it } from "vitest";
import { bytesFromQuantity, formatBytesHuman } from "./bytes";

describe("bytesFromQuantity", () => {
  it("converts MB", () => {
    const r = bytesFromQuantity("1.5", "MB");
    expect(r).toEqual({ ok: true, bytes: 1_572_864 });
  });

  it("trims whitespace", () => {
    expect(bytesFromQuantity("  2  ", "KB")).toEqual({ ok: true, bytes: 2048 });
  });

  it("rejects empty", () => {
    expect(bytesFromQuantity("", "MB")).toEqual({ ok: false, reason: "empty" });
    expect(bytesFromQuantity("   ", "MB")).toEqual({ ok: false, reason: "empty" });
  });

  it("rejects negative and non-finite", () => {
    expect(bytesFromQuantity("-1", "B")).toEqual({ ok: false, reason: "invalid" });
    expect(bytesFromQuantity("x", "GB")).toEqual({ ok: false, reason: "invalid" });
  });
});

describe("formatBytesHuman", () => {
  it("formats zero", () => {
    expect(formatBytesHuman(0)).toBe("0 B");
  });

  it("round-trips KB scale", () => {
    expect(formatBytesHuman(1536)).toBe("1.50 KB");
  });
});
