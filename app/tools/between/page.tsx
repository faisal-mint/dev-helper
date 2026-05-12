import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonLd, breadcrumbList, faqPage } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { BetweenToolClient } from "./BetweenToolClient";

export const metadata = pageMetadata({
  title: "Time between two instants",
  description:
    "Compute the distance between two moments when one log line uses Unix epoch and another uses ISO-8601.",
  path: "/tools/between",
});

const faqs = [
  {
    question: "Is the duration signed?",
    answer:
      "Yes. If the end instant is before the start instant you still get a mathematically consistent negative span.",
  },
  {
    question: "Does this account for leap seconds?",
    answer:
      "Luxon follows JavaScript’s behavior and does not smear leap seconds.",
  },
];

export default function BetweenToolPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Tools", path: "/tools" },
          { name: "Time between", path: "/tools/between" },
        ])}
      />
      <JsonLd data={faqPage(faqs)} />

      <ToolDoc
        title="Time between two instants"
        description="Mix epoch digits and ISO strings in one view for incident timelines."
      >
        <BetweenToolClient />

        <section className="dh-seo mt-10">
          <h2>Why mix formats?</h2>
          <p>Vendors serialize the same instant differently. This page keeps both parsers side by side.</p>
          <p>
            <Link className="dh-inline-link" href="/">
              Epoch home
            </Link>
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
