import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonLd, breadcrumbList, faqPage } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { CronToolClient } from "./CronToolClient";

export const metadata = pageMetadata({
  title: "Cron schedule preview",
  description:
    "Preview the next runs for five-field cron expressions in any IANA zone.",
  path: "/tools/cron",
});

const faqs = [
  {
    question: "Which cron dialect is implemented?",
    answer:
      "Five fields: minute hour day-of-month month day-of-week. No @yearly macros or Quartz seconds.",
  },
  {
    question: "How are day-of-month and day-of-week combined?",
    answer:
      "Vixie-style OR when both are restricted; a single * defers to the other field.",
  },
];

export default function CronToolPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Tools", path: "/tools" },
          { name: "Cron preview", path: "/tools/cron" },
        ])}
      />
      <JsonLd data={faqPage(faqs)} />

      <ToolDoc
        title="Cron schedule preview"
        description="Walk minute-by-minute until the next firings appear in your chosen zone."
      >
        <CronToolClient />

        <section className="dh-seo mt-10">
          <h2>Preview locally</h2>
          <p>
            DST shifts change wall-clock meaning; evaluate in the zone you deploy to. Pair with the{" "}
            <Link className="dh-inline-link" href="/">
              epoch converter
            </Link>
            .
          </p>
        </section>

        <section className="dh-seo mt-8">
          <h2>FAQ</h2>
          <dl className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold">{f.question}</dt>
                <dd className="mt-2 text-[rgb(var(--ink-muted))]">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </ToolDoc>
    </>
  );
}
