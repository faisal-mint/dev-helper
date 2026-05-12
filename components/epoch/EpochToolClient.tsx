"use client";

import { DateTime } from "luxon";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { TimeZoneSelect } from "@/components/tools/TimeZoneSelect";
import {
  epochStringToMillis,
  millisFormatted,
  millisToIsoUtc,
} from "@/lib/time";

function useNowMillis(): number {
  const [ms, setMs] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return ms;
}

export function EpochToolClient() {
  const params = useSearchParams();
  const nowMs = useNowMillis();
  const [zone, setZone] = useState("UTC");
  const [tsInput, setTsInput] = useState("");
  const [localInput, setLocalInput] = useState("");
  const [useUtcForPicker, setUseUtcForPicker] = useState(false);

  useEffect(() => {
    const q = params.get("ts");
    if (q) setTsInput(q);
  }, [params]);

  const parsedEpoch = useMemo(() => {
    if (!tsInput.trim()) return null;
    return epochStringToMillis(tsInput);
  }, [tsInput]);

  const fromPicker = useMemo((): { error: string } | { millis: number } | null => {
    if (!localInput.trim()) return null;
    const mode = useUtcForPicker ? "utc" : zone;
    const dt = DateTime.fromFormat(localInput, "yyyy-MM-dd'T'HH:mm", {
      zone: mode,
    });
    if (!dt.isValid) return { error: "Could not read that date/time." };
    const millis = dt.toMillis();
    if (millis === undefined || !Number.isFinite(millis)) {
      return { error: "Could not read that date/time." };
    }
    return { millis };
  }, [localInput, useUtcForPicker, zone]);

  const liveUtc = millisToIsoUtc(nowMs);
  const liveInZone = millisFormatted(nowMs, zone);
  const liveSec = Math.floor(nowMs / 1000);
  const liveMs = nowMs;

  return (
    <div className="space-y-10">
      <section aria-labelledby="live-heading" className="dh-section space-y-4 border-t-0 pt-0">
        <div className="dh-now-label">Current Unix time</div>
        <div className="dh-now-row">
          <div className="dh-now tabular-nums" id="timestamp">
            {liveSec}
          </div>
          <CopyButton text={String(liveSec)} label="Copy" />
        </div>
        <div className="dh-now-date font-mono text-sm">
          {liveUtc} · {zone}: {liveInZone.isoInZone} ({liveInZone.offset})
        </div>
        <p className="dh-section-label">Milliseconds</p>
        <div className="dh-now-row items-center">
          <span className="font-mono text-xl font-semibold tabular-nums">{liveMs}</span>
          <CopyButton text={String(liveMs)} label="Copy" />
        </div>
        <TimeZoneSelect
          id="epoch-zone"
          label="Display timezone"
          value={zone}
          onChange={setZone}
        />
      </section>

      <section aria-labelledby="convert-heading" className="dh-section space-y-4">
        <div className="dh-section-label" id="convert-heading">
          Timestamp to date
        </div>
        <input
          id="ts-in"
          className="dh-input font-mono max-w-md"
          value={tsInput}
          onChange={(e) => setTsInput(e.target.value)}
          placeholder="1735689600 or 1735689600000"
          inputMode="numeric"
          autoComplete="off"
        />
        {parsedEpoch && "error" in parsedEpoch && (
          <p className="dh-error" role="alert">
            {parsedEpoch.error}
          </p>
        )}
        {parsedEpoch && "millis" in parsedEpoch && (
          <div className="space-y-2 rounded border border-[rgb(var(--surface-muted))] bg-[rgb(var(--surface-muted))] p-4 text-sm">
            <p>
              <span className="text-[rgb(var(--ink-muted))]">Interpreted as</span>{" "}
              <strong>{parsedEpoch.precision}</strong>
            </p>
            <p className="font-mono break-all">
              UTC: {millisToIsoUtc(parsedEpoch.millis)}
            </p>
            <p className="font-mono break-all">
              {zone}: {millisFormatted(parsedEpoch.millis, zone).isoInZone} (
              {millisFormatted(parsedEpoch.millis, zone).offset})
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <CopyButton text={millisToIsoUtc(parsedEpoch.millis)} label="Copy ISO (UTC)" />
              <CopyButton
                text={String(
                  parsedEpoch.precision === "seconds"
                    ? Math.floor(parsedEpoch.millis / 1000)
                    : parsedEpoch.millis,
                )}
                label="Copy original scale"
              />
            </div>
            <p className="pt-2 text-xs text-[rgb(var(--ink-muted))]">
              Share:{" "}
              <a className="dh-inline-link" href={`/?ts=${encodeURIComponent(tsInput.trim())}`}>
                Link with query
              </a>
            </p>
          </div>
        )}
      </section>

      <section aria-labelledby="picker-heading" className="dh-section space-y-4">
        <div className="dh-section-label" id="picker-heading">
          Date to timestamp
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <input
            id="local-in"
            type="datetime-local"
            step={1}
            className="dh-input font-mono max-w-xs flex-1 min-w-[200px]"
            value={localInput}
            onChange={(e) => setLocalInput(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="tz-mode"
              checked={!useUtcForPicker}
              onChange={() => setUseUtcForPicker(false)}
            />
            IANA zone (below)
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="tz-mode"
              checked={useUtcForPicker}
              onChange={() => setUseUtcForPicker(true)}
            />
            UTC
          </label>
        </div>
        {!useUtcForPicker && (
          <TimeZoneSelect id="epoch-zone-picker" label="Zone" value={zone} onChange={setZone} />
        )}
        {fromPicker && "error" in fromPicker && (
          <p className="dh-error" role="alert">
            {fromPicker.error}
          </p>
        )}
        {fromPicker && "millis" in fromPicker && (
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="dh-section-label">Seconds</p>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-lg font-bold">
                  {Math.floor(fromPicker.millis / 1000)}
                </span>
                <CopyButton
                  text={String(Math.floor(fromPicker.millis / 1000))}
                  label="Copy"
                />
              </div>
            </div>
            <div>
              <p className="dh-section-label">Milliseconds</p>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-lg font-bold">{fromPicker.millis}</span>
                <CopyButton text={String(fromPicker.millis)} label="Copy" />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
