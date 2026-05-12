"use client";

import { bytesFromQuantity, formatBytesHuman } from "@/lib/bytes";
import { useCallback, useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import ReactMarkdown from "react-markdown";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

function parseInBase(s: string, base: number): bigint {
  const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
  let r = 0n;
  const str = s.trim().toLowerCase();
  if (!str) throw new Error("empty");
  for (const c of str) {
    const v = digits.indexOf(c);
    if (v < 0 || v >= base) throw new Error("digit");
    r = r * BigInt(base) + BigInt(v);
  }
  return r;
}

function b64UrlToUtf8(s: string): string {
  const pad = "=".repeat((4 - (s.length % 4)) % 4);
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function UuidClient() {
  const [ids, setIds] = useState<string[]>([]);
  const [n, setN] = useState(3);

  const gen = () => {
    const out: string[] = [];
    const c = Math.min(50, Math.max(1, n));
    for (let i = 0; i < c; i++) {
      out.push(crypto.randomUUID());
    }
    setIds(out);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <label className="text-sm">
          Count{" "}
          <input
            type="number"
            min={1}
            max={50}
            className="dh-input w-20 inline-block"
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </label>
        <button type="button" className="dh-btn dh-btn-sm" onClick={gen}>
          Generate
        </button>
      </div>
      <ul className="font-mono text-sm space-y-2 break-all">
        {ids.map((id) => (
          <li key={id} className="flex gap-2 items-start">
            <span className="flex-1">{id}</span>
            <button type="button" className="dh-btn dh-btn-ghost dh-btn-sm shrink-0" onClick={() => navigator.clipboard.writeText(id)}>
              Copy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function JwtDecoderClient() {
  const [raw, setRaw] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [header, setHeader] = useState("");
  const [payload, setPayload] = useState("");

  const decode = useCallback(() => {
    const parts = raw.trim().split(".");
    if (parts.length < 2) {
      setErr("Paste a JWT with at least header and payload segments.");
      setHeader("");
      setPayload("");
      return;
    }
    try {
      setHeader(JSON.stringify(JSON.parse(b64UrlToUtf8(parts[0])), null, 2));
      setPayload(JSON.stringify(JSON.parse(b64UrlToUtf8(parts[1])), null, 2));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not decode");
    }
  }, [raw]);

  return (
    <div className="space-y-3">
      <p className="text-sm text-[rgb(var(--ink-muted))]">
        Decodes header and payload only (no signature verification).
      </p>
      <textarea className="dh-textarea min-h-[100px]" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="eyJhb..." spellCheck={false} />
      <button type="button" className="dh-btn dh-btn-sm" onClick={decode}>
        Decode
      </button>
      {err && <p className="dh-error">{err}</p>}
      <div className="dh-section-label">Header</div>
      <pre className="dh-textarea text-xs overflow-auto min-h-[80px] whitespace-pre-wrap">{header}</pre>
      <div className="dh-section-label">Payload</div>
      <pre className="dh-textarea text-xs overflow-auto min-h-[120px] whitespace-pre-wrap">{payload}</pre>
    </div>
  );
}

const HASH_ALGOS = ["SHA-256", "SHA-384", "SHA-512"] as const;

export function HashGeneratorClient() {
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState<(typeof HASH_ALGOS)[number]>("SHA-256");
  const [hex, setHex] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      const enc = new TextEncoder().encode(text);
      const buf = await crypto.subtle.digest(algo, enc);
      const arr = Array.from(new Uint8Array(buf));
      setHex(arr.map((b) => b.toString(16).padStart(2, "0")).join(""));
    } catch {
      setHex("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <select className="dh-select max-w-xs" value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)}>
        {HASH_ALGOS.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>
      <textarea className="dh-textarea" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="button" disabled={busy} className="dh-btn dh-btn-sm" onClick={run}>
        Hash
      </button>
      {hex && <textarea className="dh-textarea font-mono text-xs" readOnly value={hex} />}
    </div>
  );
}

export function RegexTesterClient() {
  const [pattern, setPattern] = useState("\\w+");
  const [flags, setFlags] = useState("g");
  const [haystack, setHaystack] = useState("foo bar 123");
  const [err, setErr] = useState<string | null>(null);
  const [matches, setMatches] = useState<string[]>([]);

  const test = () => {
    try {
      const re = new RegExp(pattern, flags);
      setMatches(Array.from(haystack.matchAll(re)).map((m) => m[0]));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid regex");
      setMatches([]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-2xl text-[rgb(var(--ink-muted))]">/</span>
        <input className="dh-input flex-1 min-w-[120px] font-mono" value={pattern} onChange={(e) => setPattern(e.target.value)} />
        <span className="text-2xl text-[rgb(var(--ink-muted))]">/</span>
        <input className="dh-input w-20 font-mono" value={flags} onChange={(e) => setFlags(e.target.value)} maxLength={6} />
        <button type="button" className="dh-btn dh-btn-sm" onClick={test}>
          Test
        </button>
      </div>
      {err && <p className="dh-error">{err}</p>}
      <textarea className="dh-textarea min-h-[120px]" value={haystack} onChange={(e) => setHaystack(e.target.value)} />
      <div className="dh-section-label">{matches.length} match(es)</div>
      <ul className="text-sm font-mono space-y-1 break-all">
        {matches.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}

export function DiffClient() {
  const [a, setA] = useState("line one\nline two");
  const [b, setB] = useState("line one\nline changed");
  const out = useMemo(() => {
    const A = a.split(/\r?\n/);
    const B = b.split(/\r?\n/);
    const n = Math.max(A.length, B.length);
    const lines: string[] = [];
    for (let i = 0; i < n; i++) {
      const la = A[i];
      const lb = B[i];
      if (la === lb) lines.push(`  ${la ?? ""}`);
      else {
        if (la !== undefined) lines.push(`- ${la}`);
        if (lb !== undefined) lines.push(`+ ${lb}`);
      }
    }
    return lines.join("\n");
  }, [a, b]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <div className="dh-section-label">A</div>
        <textarea className="dh-textarea min-h-[200px]" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div>
        <div className="dh-section-label">B</div>
        <textarea className="dh-textarea min-h-[200px]" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="md:col-span-2">
        <div className="dh-section-label">Naive line diff</div>
        <pre className="dh-textarea text-xs min-h-[200px] whitespace-pre font-mono overflow-auto">{out}</pre>
      </div>
    </div>
  );
}

export function ColorConverterClient() {
  const [hex, setHex] = useState("#550000");
  const rgb = useMemo(() => {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
    if (!m) return { r: 0, g: 0, b: 0 };
    return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
  }, [hex]);

  const hsl = useMemo(() => {
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    const d = max - min;
    if (d !== 0) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
          break;
        case g:
          h = ((b - r) / d + 2) / 6;
          break;
        default:
          h = ((r - g) / d + 4) / 6;
      }
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  }, [rgb]);

  return (
    <div className="space-y-4">
      <input type="color" value={hex.length === 7 ? hex : "#000000"} onChange={(e) => setHex(e.target.value)} className="w-16 h-12 p-1 border rounded cursor-pointer" />
      <div>
        <div className="dh-section-label">Hex</div>
        <input className="dh-input font-mono max-w-xs" value={hex} onChange={(e) => setHex(e.target.value)} />
      </div>
      <div>
        <div className="dh-section-label">RGB</div>
        <p className="font-mono text-sm">
          rgb({rgb.r}, {rgb.g}, {rgb.b})
        </p>
      </div>
      <div>
        <div className="dh-section-label">HSL</div>
        <p className="font-mono text-sm">
          hsl({hsl.h}, {hsl.s}%, {hsl.l}%)
        </p>
      </div>
      <div className="h-16 rounded border" style={{ backgroundColor: hex.match(/^#[0-9a-f]{6}$/i) ? hex : "#ccc" }} />
    </div>
  );
}

export function LoremClient() {
  const [paras, setParas] = useState(3);
  const [out, setOut] = useState("");
  const gen = () => {
    const n = Math.min(20, Math.max(1, paras));
    setOut(Array.from({ length: n }, () => LOREM).join("\n\n"));
  };
  return (
    <div className="space-y-3">
      <div className="flex gap-2 items-center">
        <input type="number" min={1} max={20} className="dh-input w-20" value={paras} onChange={(e) => setParas(Number(e.target.value))} />
        <button type="button" className="dh-btn dh-btn-sm" onClick={gen}>
          Generate
        </button>
      </div>
      <textarea className="dh-textarea min-h-[200px]" readOnly value={out} />
    </div>
  );
}

const CHARSET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export function PasswordGeneratorClient() {
  const [len, setLen] = useState(16);
  const [pwd, setPwd] = useState("");

  const gen = () => {
    const bytes = new Uint8Array(Math.min(128, Math.max(8, len)));
    crypto.getRandomValues(bytes);
    let s = "";
    for (let i = 0; i < bytes.length; i++) {
      s += CHARSET[bytes[i] % CHARSET.length];
    }
    setPwd(s);
  };

  return (
    <div className="space-y-3">
      <label className="text-sm flex items-center gap-2">
        Length
        <input type="number" min={8} max={128} className="dh-input w-24" value={len} onChange={(e) => setLen(Number(e.target.value))} />
      </label>
      <button type="button" className="dh-btn dh-btn-sm" onClick={gen}>
        Generate
      </button>
      <div className="flex gap-2 items-center flex-wrap">
        <code className="flex-1 font-mono text-sm break-all bg-[rgb(var(--surface-muted))] p-2 rounded">{pwd}</code>
        {pwd && (
          <button type="button" className="dh-btn dh-btn-ghost dh-btn-sm" onClick={() => navigator.clipboard.writeText(pwd)}>
            Copy
          </button>
        )}
      </div>
    </div>
  );
}

export function QrCodeClient() {
  const [text, setText] = useState("https://example.com");
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const gen = async () => {
    try {
      const url = await QRCode.toDataURL(text, { width: 280, margin: 1 });
      setDataUrl(url);
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "QR error");
    }
  };

  return (
    <div className="space-y-3">
      <textarea className="dh-textarea" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="button" className="dh-btn dh-btn-sm" onClick={gen}>
        Generate
      </button>
      {err && <p className="dh-error">{err}</p>}
      {/* data: URL from qrcode — next/image not applicable */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {dataUrl && <img src={dataUrl} alt="QR code" className="max-w-full border rounded" />}
    </div>
  );
}

export function MarkdownPreviewClient() {
  const [md, setMd] = useState("# Hello\n\n- **bold** item");
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <textarea className="dh-textarea min-h-[320px]" value={md} onChange={(e) => setMd(e.target.value)} />
      <div className="dh-textarea min-h-[320px] overflow-auto text-left border text-sm p-3 bg-[rgb(var(--surface-muted))] [&_ul]:list-disc [&_ul]:pl-5 [&_h1]:text-xl [&_h1]:font-bold">
        <ReactMarkdown>{md}</ReactMarkdown>
      </div>
    </div>
  );
}

export function BaseConverterClient() {
  const [value, setValue] = useState("255");
  const [from, setFrom] = useState(10);
  const [to, setTo] = useState(16);
  const [err, setErr] = useState<string | null>(null);
  const [out, setOut] = useState("");

  const convert = () => {
    try {
      if (from < 2 || from > 36 || to < 2 || to > 36) {
        setErr("Bases must be 2–36.");
        return;
      }
      const n = parseInBase(value, from);
      setOut(n.toString(to));
      setErr(null);
    } catch {
      setErr("Invalid number for selected base.");
    }
  };

  return (
    <div className="space-y-3 max-w-md">
      <input className="dh-input font-mono" value={value} onChange={(e) => setValue(e.target.value)} />
      <div className="flex gap-2 flex-wrap">
        <label className="text-sm">
          From{" "}
          <input type="number" min={2} max={36} className="dh-input w-16 inline-block" value={from} onChange={(e) => setFrom(Number(e.target.value))} />
        </label>
        <label className="text-sm">
          To{" "}
          <input type="number" min={2} max={36} className="dh-input w-16 inline-block" value={to} onChange={(e) => setTo(Number(e.target.value))} />
        </label>
      </div>
      <button type="button" className="dh-btn dh-btn-sm" onClick={convert}>
        Convert
      </button>
      {err && <p className="dh-error">{err}</p>}
      <textarea className="dh-textarea font-mono" readOnly value={out} />
    </div>
  );
}

export function ByteSizeClient() {
  const [raw, setRaw] = useState("1.5");
  const [unit, setUnit] = useState<"B" | "KB" | "MB" | "GB" | "TB">("MB");
  const parsed = useMemo(() => bytesFromQuantity(raw, unit), [raw, unit]);

  return (
    <div className="space-y-3 max-w-md">
      <div className="flex gap-2 items-stretch">
        <div className="min-w-0 flex-1">
          <input
            className="dh-input w-full"
            inputMode="decimal"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
          />
        </div>
        <select
          className="dh-select w-28 shrink-0"
          aria-label="Unit"
          value={unit}
          onChange={(e) => setUnit(e.target.value as typeof unit)}
        >
          {(["B", "KB", "MB", "GB", "TB"] as const).map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>
      {parsed.ok === false && parsed.reason === "invalid" && (
        <p className="dh-error text-sm">Enter a valid non-negative number.</p>
      )}
      {parsed.ok && (
        <div className="font-mono text-sm space-y-1">
          <div className="text-[rgb(var(--ink-muted))]">
            <span className="not-italic font-sans">{raw.trim() || "0"}</span> {unit}
          </div>
          <div>
            <span className="text-[rgb(var(--ink-muted))]">Bytes:</span>{" "}
            {parsed.bytes.toLocaleString()}
          </div>
          <div>
            <span className="text-[rgb(var(--ink-muted))]">≈</span>{" "}
            {formatBytesHuman(parsed.bytes)}
          </div>
        </div>
      )}
    </div>
  );
}

export function ImageToolsClient() {
  const [src, setSrc] = useState<string | null>(null);
  const [scale, setScale] = useState(100);
  const [name, setName] = useState("image");

  useEffect(() => {
    return () => {
      if (src) URL.revokeObjectURL(src);
    };
  }, [src]);

  const onFile = (f: File | null) => {
    if (src) URL.revokeObjectURL(src);
    if (!f) {
      setSrc(null);
      return;
    }
    setName(f.name.replace(/\.[^.]+$/, "") || "image");
    setSrc(URL.createObjectURL(f));
  };

  const download = () => {
    if (!src) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const c = document.createElement("canvas");
      const w = (img.width * scale) / 100;
      const h = (img.height * scale) / 100;
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      c.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${name}-scaled.png`;
        a.click();
        URL.revokeObjectURL(a.href);
      }, "image/png");
    };
    img.src = src;
  };

  return (
    <div className="space-y-3">
      <input
        type="file"
        accept="image/*"
        className="text-sm"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />
      <label className="text-sm flex items-center gap-2">
        Scale %
        <input type="number" min={1} max={400} className="dh-input w-24" value={scale} onChange={(e) => setScale(Number(e.target.value))} />
      </label>
      {src && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="Preview" className="max-w-full max-h-64 border rounded object-contain" />
          <button type="button" className="dh-btn dh-btn-sm" onClick={download}>
            Download PNG
          </button>
        </>
      )}
    </div>
  );
}

export function SvgOptimizerClient() {
  const [svgIn, setSvgIn] = useState(`<!-- c -->\n<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10">\n  <circle cx="5" cy="5" r="4" />\n</svg>`);
  const out = useMemo(() => {
    return svgIn
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\s+/g, " ")
      .replace(/> </g, "><")
      .trim();
  }, [svgIn]);

  return (
    <div className="space-y-3">
      <p className="text-sm text-[rgb(var(--ink-muted))]">
        Lightweight whitespace and XML comment stripper—not a full SVGO replacement.
      </p>
      <textarea className="dh-textarea min-h-[200px] font-mono text-xs" value={svgIn} onChange={(e) => setSvgIn(e.target.value)} spellCheck={false} />
      <textarea className="dh-textarea min-h-[120px] font-mono text-xs" readOnly value={out} />
    </div>
  );
}
