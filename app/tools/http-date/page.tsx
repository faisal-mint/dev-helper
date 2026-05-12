import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonLd, breadcrumbList, faqPage } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { HttpDateToolClient } from "./HttpDateToolClient";

export const metadata = pageMetadata({
  title: "HTTP-date (RFC 7231) decoder",
  description:
    "Decode IMF-fixdate values from HTTP headers into Unix milliseconds and ISO UTC strings.",
  path: "/tools/http-date",
});

const faqs = [
  {
    question: "Which header formats are accepted?",
    answer:
      "We use the browser’s Date.parse, which covers IMF-fixdate and related HTTP-date shapes.",
  },
  {
    question: "Is this a substitute for reading raw bytes?",
    answer: "No. Copy the exact header value from DevTools for trustworthy parsing.",
  },
];

export default function HttpDatePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Tools", path: "/tools" },
          { name: "HTTP date", path: "/tools/http-date" },
        ])}
      />
      <JsonLd data={faqPage(faqs)} />

      <ToolDoc
        title="HTTP-date decoder"
        description="Translate caching and metadata headers into the same millisecond clock as your traces."
      >
        <HttpDateToolClient />

        <section className="dh-seo mt-10">
          <h2>Where it shows up</h2>
          <p>
            <code>Date</code>, <code>Expires</code>, <code>Last-Modified</code>, and occasional{" "}
            <code>Retry-After</code> fields still speak HTTP-date.
          </p>
          <p>
            <Link className="dh-inline-link" href="/">
              Epoch converter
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
