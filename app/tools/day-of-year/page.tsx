import { ToolDoc } from "@/components/layout/ToolDoc";
import { DayOfYearClient } from "@/components/tools/clients/CalendarAndIp";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Day of year calculator",
  description:
    "Julian day-of-year, days remaining, ISO week, quarter, leap year, season, and zodiac from a date you pick—all in the browser.",
  path: "/tools/day-of-year",
});

export default function Page() {
  return (
    <ToolDoc
      title="Day of the year"
      description="Calendar position, progress through the year, and quick lookups—similar to dedicated DOY utilities."
    >
      <DayOfYearClient />
    </ToolDoc>
  );
}
