export type ByteUnit = "B" | "KB" | "MB" | "GB" | "TB";

const MULT: Record<ByteUnit, number> = {
  B: 1,
  KB: 1024,
  MB: 1024 ** 2,
  GB: 1024 ** 3,
  TB: 1024 ** 4,
};

export function bytesFromQuantity(
  raw: string,
  unit: ByteUnit,
): { ok: true; bytes: number } | { ok: false; reason: "empty" | "invalid" } {
  const t = raw.trim();
  if (t === "") return { ok: false, reason: "empty" };
  const n = Number.parseFloat(t);
  if (!Number.isFinite(n) || n < 0) return { ok: false, reason: "invalid" };
  return { ok: true, bytes: Math.round(n * MULT[unit]) };
}

export function formatBytesHuman(b: number): string {
  if (b === 0) return "0 B";
  const e = Math.floor(Math.log(b) / Math.log(1024));
  const idx = Math.min(e, 4);
  const labels: ByteUnit[] = ["B", "KB", "MB", "GB", "TB"];
  return `${(b / 1024 ** idx).toFixed(2)} ${labels[idx]}`;
}
