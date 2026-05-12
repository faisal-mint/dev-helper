"use client";

import { useCallback, useMemo, useState } from "react";
import { format } from "sql-formatter";
import { parse, stringify } from "yaml";

export function JsonFormatterClient() {
  const [raw, setRaw] = useState('{\n  "hello": "world"\n}');
  const [err, setErr] = useState<string | null>(null);

  const pretty = useCallback(() => {
    try {
      const o = JSON.parse(raw);
      setRaw(JSON.stringify(o, null, 2));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  }, [raw]);

  const minify = useCallback(() => {
    try {
      setRaw(JSON.stringify(JSON.parse(raw)));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  }, [raw]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="dh-btn dh-btn-sm" onClick={pretty}>
          Prettify
        </button>
        <button type="button" className="dh-btn dh-btn-ghost dh-btn-sm" onClick={minify}>
          Minify
        </button>
      </div>
      {err && <p className="dh-error">{err}</p>}
      <textarea className="dh-textarea min-h-[280px]" value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} />
    </div>
  );
}

function utf8ToBase64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin);
}

function base64ToUtf8(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function Base64Client() {
  const [text, setText] = useState("Hello, 世界");
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const out = useMemo(() => {
    try {
      return mode === "enc" ? utf8ToBase64(text) : base64ToUtf8(text.trim());
    } catch {
      return "(invalid base64 or binary data)";
    }
  }, [text, mode]);

  return (
    <div className="space-y-3">
      <div className="flex gap-0 border border-[rgb(var(--surface-muted))] rounded overflow-hidden w-fit">
        <button
          type="button"
          className={`dh-btn dh-btn-sm rounded-none border-0 ${mode === "enc" ? "dh-btn-primary" : "dh-btn-ghost"}`}
          onClick={() => setMode("enc")}
        >
          Encode
        </button>
        <button
          type="button"
          className={`dh-btn dh-btn-sm rounded-none border-0 ${mode === "dec" ? "dh-btn-primary" : "dh-btn-ghost"}`}
          onClick={() => setMode("dec")}
        >
          Decode
        </button>
      </div>
      <textarea className="dh-textarea" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="dh-section-label">Output</div>
      <textarea className="dh-textarea min-h-[120px] bg-[rgb(var(--surface-muted))]" readOnly value={out} />
    </div>
  );
}

export function UrlEncoderClient() {
  const [text, setText] = useState("hello world & foo=bar");
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const out = useMemo(() => {
    try {
      return mode === "enc" ? encodeURIComponent(text) : decodeURIComponent(text);
    } catch {
      return "(invalid encoding)";
    }
  }, [text, mode]);

  return (
    <div className="space-y-3">
      <div className="flex gap-0 border border-[rgb(var(--surface-muted))] rounded overflow-hidden w-fit">
        <button
          type="button"
          className={`dh-btn dh-btn-sm rounded-none border-0 ${mode === "enc" ? "dh-btn-primary" : "dh-btn-ghost"}`}
          onClick={() => setMode("enc")}
        >
          Encode
        </button>
        <button
          type="button"
          className={`dh-btn dh-btn-sm rounded-none border-0 ${mode === "dec" ? "dh-btn-primary" : "dh-btn-ghost"}`}
          onClick={() => setMode("dec")}
        >
          Decode
        </button>
      </div>
      <textarea className="dh-textarea" value={text} onChange={(e) => setText(e.target.value)} />
      <textarea className="dh-textarea min-h-[100px]" readOnly value={out} />
    </div>
  );
}

export function HtmlEntityClient() {
  const [text, setText] = useState(`<div class="x">"a"&'b'</div>`);
  const [mode, setMode] = useState<"enc" | "dec">("enc");

  const out = useMemo(() => {
    if (mode === "enc") {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }
    const ta = document.createElement("textarea");
    ta.innerHTML = text;
    return ta.value;
  }, [text, mode]);

  return (
    <div className="space-y-3">
      <div className="flex gap-0 border rounded overflow-hidden w-fit border-[rgb(var(--surface-muted))]">
        <button
          type="button"
          className={`dh-btn dh-btn-sm rounded-none border-0 ${mode === "enc" ? "dh-btn-primary" : "dh-btn-ghost"}`}
          onClick={() => setMode("enc")}
        >
          Encode
        </button>
        <button
          type="button"
          className={`dh-btn dh-btn-sm rounded-none border-0 ${mode === "dec" ? "dh-btn-primary" : "dh-btn-ghost"}`}
          onClick={() => setMode("dec")}
        >
          Decode
        </button>
      </div>
      <textarea className="dh-textarea" value={text} onChange={(e) => setText(e.target.value)} />
      <textarea className="dh-textarea min-h-[120px]" readOnly value={out} />
    </div>
  );
}

export function CaseConverterClient() {
  const [text, setText] = useState("Hello World Example-String");
  return (
    <div className="space-y-3">
      <textarea className="dh-textarea" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex flex-wrap gap-2">
        <button type="button" className="dh-btn dh-btn-sm" onClick={() => setText((t) => t.toUpperCase())}>
          UPPER
        </button>
        <button type="button" className="dh-btn dh-btn-sm" onClick={() => setText((t) => t.toLowerCase())}>
          lower
        </button>
        <button
          type="button"
          className="dh-btn dh-btn-sm"
          onClick={() =>
            setText((t) =>
              t.replace(
                /\w\S*/g,
                (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(),
              ),
            )
          }
        >
          Title
        </button>
        <button
          type="button"
          className="dh-btn dh-btn-sm"
          onClick={() =>
            setText((t) =>
              t
                .trim()
                .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
                .replace(/^./, (c) => c.toLowerCase()),
            )
          }
        >
          camelCase
        </button>
        <button
          type="button"
          className="dh-btn dh-btn-sm"
          onClick={() =>
            setText((t) =>
              t
                .trim()
                .toLowerCase()
                .replace(/[-_\s]+(.)?/g, (_, c) => (c ? "_" + c : ""))
                .replace(/([A-Z])/g, "_$1")
                .toLowerCase(),
            )
          }
        >
          snake_case
        </button>
      </div>
    </div>
  );
}

export function YamlJsonClient() {
  const [yamlText, setYamlText] = useState("foo: 1\nbar: [a, b]");
  const [err, setErr] = useState<string | null>(null);
  const [jsonOut, setJsonOut] = useState("");

  const toJson = () => {
    try {
      const data = parse(yamlText);
      setJsonOut(JSON.stringify(data, null, 2));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "YAML error");
    }
  };

  const yamlFromJson = () => {
    try {
      const data = JSON.parse(jsonOut || "{}");
      setYamlText(stringify(data));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "JSON error");
    }
  };

  return (
    <div className="space-y-4">
      {err && <p className="dh-error">{err}</p>}
      <div className="dh-section-label">YAML</div>
      <textarea className="dh-textarea" value={yamlText} onChange={(e) => setYamlText(e.target.value)} />
      <button type="button" className="dh-btn dh-btn-sm" onClick={toJson}>
        YAML → JSON
      </button>
      <div className="dh-section-label">JSON</div>
      <textarea className="dh-textarea min-h-[200px]" value={jsonOut} onChange={(e) => setJsonOut(e.target.value)} spellCheck={false} />
      <button type="button" className="dh-btn dh-btn-ghost dh-btn-sm" onClick={yamlFromJson}>
        JSON → YAML
      </button>
    </div>
  );
}

export function JsonCsvClient() {
  const [raw, setRaw] = useState('[{"name":"Ada","y":1815},{"name":"Grace","y":1906}]');
  const [err, setErr] = useState<string | null>(null);
  const [csv, setCsv] = useState("");

  const convert = () => {
    try {
      const data: unknown = JSON.parse(raw);
      if (!Array.isArray(data) || data.length === 0 || typeof data[0] !== "object" || data[0] === null) {
        setErr("JSON must be a non-empty array of objects.");
        return;
      }
      const rows = data as Record<string, unknown>[];
      const keys = Array.from(
        rows.reduce((s, row) => {
          Object.keys(row).forEach((k) => s.add(k));
          return s;
        }, new Set<string>()),
      );
      const esc = (v: unknown) => {
        const s = v == null ? "" : String(v);
        if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
        return s;
      };
      const lines = [
        keys.join(","),
        ...rows.map((row) => keys.map((k) => esc(row[k])).join(",")),
      ];
      setCsv(lines.join("\n"));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  return (
    <div className="space-y-3">
      <textarea className="dh-textarea" value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} />
      <button type="button" className="dh-btn dh-btn-sm" onClick={convert}>
        Convert to CSV
      </button>
      {err && <p className="dh-error">{err}</p>}
      <textarea className="dh-textarea min-h-[160px]" readOnly value={csv} />
    </div>
  );
}

export function MinifierClient() {
  const [raw, setRaw] = useState('{\n  "a": 1\n}');
  const [err, setErr] = useState<string | null>(null);

  const pretty = () => {
    try {
      setRaw(JSON.stringify(JSON.parse(raw), null, 2));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const min = () => {
    try {
      setRaw(JSON.stringify(JSON.parse(raw)));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const textCollapse = () => {
    setRaw((t) =>
      t
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .join(" "),
    );
    setErr(null);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-[rgb(var(--ink-muted))]">
        JSON minify/prettify plus a safe whitespace collapser for plain text (lines → single spaces).
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="dh-btn dh-btn-sm" onClick={pretty}>
          JSON prettify
        </button>
        <button type="button" className="dh-btn dh-btn-sm" onClick={min}>
          JSON minify
        </button>
        <button type="button" className="dh-btn dh-btn-ghost dh-btn-sm" onClick={textCollapse}>
          Collapse lines (text)
        </button>
      </div>
      {err && <p className="dh-error">{err}</p>}
      <textarea className="dh-textarea min-h-[260px]" value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} />
    </div>
  );
}

export function SqlFormatterClient() {
  const [sql, setSql] = useState("select a,b from t where id=1");
  const [err, setErr] = useState<string | null>(null);

  const run = () => {
    try {
      setSql(format(sql, { language: "sql", tabWidth: 2 }));
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Format error");
    }
  };

  return (
    <div className="space-y-3">
      <button type="button" className="dh-btn dh-btn-sm" onClick={run}>
        Format SQL
      </button>
      {err && <p className="dh-error">{err}</p>}
      <textarea className="dh-textarea min-h-[280px] font-mono text-sm" value={sql} onChange={(e) => setSql(e.target.value)} spellCheck={false} />
    </div>
  );
}
