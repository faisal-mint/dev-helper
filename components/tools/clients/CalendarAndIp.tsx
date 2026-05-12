"use client";

import { DateTime } from "luxon";
import { useEffect, useMemo, useState } from "react";

function westernZodiac(month: number, day: number): string {
  const m = month * 100 + day;
  if (m >= 321 && m <= 419) return "Aries";
  if (m >= 420 && m <= 520) return "Taurus";
  if (m >= 521 && m <= 620) return "Gemini";
  if (m >= 621 && m <= 722) return "Cancer";
  if (m >= 723 && m <= 822) return "Leo";
  if (m >= 823 && m <= 922) return "Virgo";
  if (m >= 923 && m <= 1022) return "Libra";
  if (m >= 1023 && m <= 1121) return "Scorpio";
  if (m >= 1122 && m <= 1221) return "Sagittarius";
  if (m >= 1222 || m <= 119) return "Capricorn";
  if (m <= 218) return "Aquarius";
  return "Pisces";
}

function seasonNorth(m: number): string {
  if (m === 12 || m <= 2) return "Winter (N. hemisphere)";
  if (m <= 5) return "Spring";
  if (m <= 8) return "Summer";
  return "Fall";
}

export function DayOfYearClient() {
  const [dateStr, setDateStr] = useState(() =>
    DateTime.now().toISODate() ?? "",
  );
  const [doyLookup, setDoyLookup] = useState("");

  const dt = useMemo(() => {
    const d = DateTime.fromISO(dateStr);
    return d.isValid ? d : DateTime.now();
  }, [dateStr]);

  const daysInYear = dt.isInLeapYear ? 366 : 365;
  const ordinal = dt.ordinal;
  const remaining = daysInYear - ordinal;
  const quarter = Math.ceil(dt.month / 3);
  const isoWeek = dt.weekNumber;

  const fromDoy = useMemo(() => {
    const n = Number.parseInt(doyLookup, 10);
    if (!Number.isFinite(n) || n < 1 || n > daysInYear) return null;
    return dt.startOf("year").plus({ days: n - 1 });
  }, [doyLookup, daysInYear, dt]);

  return (
    <div className="space-y-8">
      <div className="doy-hero">
        <div className="text-sm uppercase tracking-wider text-[rgb(var(--ink-muted))] font-semibold">
          {dt.toFormat("cccc, MMMM d, yyyy")}
        </div>
        <div className="flex items-baseline gap-1 flex-wrap">
          <span className="text-6xl sm:text-7xl font-extrabold tracking-tight tabular-nums text-[rgb(var(--ink))]">
            {ordinal}
          </span>
          <span className="text-2xl text-[rgb(var(--ink-muted))]">/ {daysInYear}</span>
        </div>
        <div className="h-1 bg-[rgb(var(--surface-muted))] rounded mt-2 overflow-hidden">
          <div
            className="h-full bg-[rgb(var(--accent))]"
            style={{ width: `${(ordinal / daysInYear) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs uppercase tracking-wide text-[rgb(var(--ink-muted))] font-semibold mt-1">
          <span>Jan 1</span>
          <span>Dec 31</span>
        </div>
      </div>

      <div className="dh-stat-grid">
        <div>
          <div className="dh-section-label">Days remaining</div>
          <div className="text-2xl font-extrabold tabular-nums">{remaining}</div>
        </div>
        <div>
          <div className="dh-section-label">ISO week</div>
          <div className="text-2xl font-extrabold tabular-nums">{isoWeek}</div>
        </div>
        <div>
          <div className="dh-section-label">Quarter</div>
          <div className="text-2xl font-extrabold tabular-nums">Q{quarter}</div>
        </div>
        <div>
          <div className="dh-section-label">Leap year</div>
          <div className="text-2xl font-extrabold">{dt.isInLeapYear ? "Yes" : "No"}</div>
        </div>
        <div>
          <div className="dh-section-label">Season</div>
          <div className="text-lg font-bold leading-tight">{seasonNorth(dt.month)}</div>
        </div>
        <div>
          <div className="dh-section-label">Zodiac</div>
          <div className="text-lg font-bold leading-tight">
            {westernZodiac(dt.month, dt.day)}
          </div>
        </div>
      </div>

      <div className="dh-section space-y-4 border-t pt-6">
        <div className="dh-section-label">Look up a date</div>
        <input
          type="date"
          className="dh-input max-w-xs"
          value={dateStr}
          onChange={(e) => setDateStr(e.target.value)}
        />
      </div>

      <div className="dh-section space-y-4">
        <div className="dh-section-label">Look up day number (1–{daysInYear})</div>
        <input
          type="number"
          min={1}
          max={daysInYear}
          className="dh-input max-w-[120px]"
          value={doyLookup}
          onChange={(e) => setDoyLookup(e.target.value)}
          placeholder="182"
        />
        {fromDoy && (
          <p className="text-sm">
            <strong>{fromDoy.toFormat("DD")}</strong>
          </p>
        )}
      </div>
    </div>
  );
}

type IpWho = {
  success?: boolean;
  ip?: string;
  type?: string;
  continent?: string;
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  connection?: { isp?: string; org?: string };
  timezone?: { id?: string; utc?: string };
  message?: string;
};

export function MyIpClient() {
  const [data, setData] = useState<IpWho | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("https://ipwho.is/");
        const json = (await res.json()) as IpWho;
        if (!cancelled) {
          if (json.success === false) setErr(json.message ?? "Lookup failed.");
          else setData(json);
        }
      } catch {
        if (!cancelled) setErr("Network error fetching IP data.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p className="text-sm text-[rgb(var(--ink-muted))]">Loading…</p>;
  if (err) return <p className="dh-error">{err}</p>;
  if (!data?.ip) return <p className="dh-error">No data.</p>;

  const rows: { label: string; value: string }[] = [
    { label: "IPv4 / IPv6", value: data.ip ?? "" },
    { label: "Type", value: data.type ?? "—" },
    { label: "Location", value: [data.city, data.region, data.country].filter(Boolean).join(", ") },
    { label: "ISP", value: data.connection?.isp ?? data.connection?.org ?? "—" },
    {
      label: "Timezone",
      value: data.timezone?.id ? `${data.timezone.id} (${data.timezone.utc ?? ""})` : "—",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="dh-now-row flex-wrap">
        <div className="dh-now font-mono text-2xl sm:text-3xl break-all">{data.ip}</div>
        <button
          type="button"
          className="dh-btn dh-btn-ghost dh-btn-sm"
          onClick={() => navigator.clipboard.writeText(data.ip ?? "")}
        >
          Copy
        </button>
      </div>
      <dl className="space-y-3">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="dh-section-label mb-1">{r.label}</dt>
            <dd className="text-sm break-words">{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs uppercase tracking-wide text-[rgb(var(--ink-muted))] font-semibold">
        Location is approximate, based on IP geolocation (third-party ipwho.is). Dev Helper does not
        store your address.
      </p>
    </div>
  );
}
