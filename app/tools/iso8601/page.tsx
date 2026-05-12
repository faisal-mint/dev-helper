import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonLd, breadcrumbList, faqPage } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { IsoToolClient } from "./IsoToolClient";

export const metadata = pageMetadata({
  title: "ISO-8601 & RFC 3339 parser",
  description:
    "Paste ISO-8601 timestamps with offsets or Zulu suffixes and get milliseconds, seconds, and normalized UTC ISO output in your browser.",
  path: "/tools/iso8601",
});

const faqs = [
  {
    question: "Does this replace a full timezone database?",
    answer:
      "It surfaces what Luxon successfully parses from your pasted string. If you need historic offset rules (pre-1970 changes, special cases), validate against the IANA data shipped with your runtime as well.",
  },
  {
    question: "Why is RFC 3339 mentioned?",
    answer:
      "RFC 3339 is a profile of ISO-8601 used heavily in JSON APIs. Most strings you encounter in the wild satisfy both names simultaneously.",
  },
];

export default function IsoToolPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Tools", path: "/tools" },
          { name: "ISO-8601", path: "/tools/iso8601" },
        ])}
      />
      <JsonLd data={faqPage(faqs)} />

      <ToolDoc
        title="ISO-8601 & RFC 3339 parser"
        description="Inspect API timestamps: offsets, milliseconds, and UTC ISO copies."
      >
        <IsoToolClient />

        <section className="dh-seo mt-10" aria-labelledby="learn-iso">
          <h2 id="learn-iso">Reading ISO timestamps critically</h2>
          <p>
            ISO-8601 is flexible by design; two strings can describe the same instant differently.
            Prefer storing UTC (Z) or plain epoch in backends, and only apply IANA zones at display
            time.
          </p>
          <p>
            Continue to the{" "}
            <Link className="dh-inline-link" href="/">
              epoch converter
            </Link>{" "}
            or{" "}
            <Link className="dh-inline-link" href="/tools/between">
              span utility
            </Link>
            .
          </p>
        </section>

        <section className="dh-seo dh-faq mt-10">
          <h2>FAQ</h2>
          <dl className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-[rgb(var(--ink))]">{f.question}</dt>
                <dd className="mt-2 text-[rgb(var(--ink-muted))]">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </ToolDoc>
    </>
  );
}
