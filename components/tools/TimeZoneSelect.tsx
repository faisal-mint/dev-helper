"use client";

import { useMemo } from "react";

const FALLBACK = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Australia/Sydney",
  "Pacific/Auckland",
];

function listTimeZones(): string[] {
  try {
    const fn = (
      Intl as unknown as { supportedValuesOf?: (k: string) => string[] }
    ).supportedValuesOf;
    if (typeof fn === "function") {
      return fn.call(Intl, "timeZone");
    }
  } catch {
    /* ignore */
  }
  return FALLBACK;
}

export function TimeZoneSelect(props: {
  id: string;
  value: string;
  onChange: (zone: string) => void;
  label: string;
}) {
  const zones = useMemo(() => listTimeZones(), []);

  return (
    <div className="flex flex-col gap-1 max-w-md">
      <label htmlFor={props.id} className="dh-section-label">
        {props.label}
      </label>
      <select
        id={props.id}
        className="dh-select w-full"
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
      >
        {zones.map((z) => (
          <option key={z} value={z}>
            {z}
          </option>
        ))}
      </select>
    </div>
  );
}
