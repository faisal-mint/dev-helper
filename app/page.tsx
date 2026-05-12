import { Suspense } from "react";
import Link from "next/link";
import { EpochToolClient } from "@/components/epoch/EpochToolClient";
import { JsonLd, faqPage, webApplicationJsonLd, webSiteJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Unix epoch & timestamp converter",
  description:
    "Convert Unix timestamps in seconds or milliseconds to human-readable UTC and IANA time zones. Copy ISO output, share ?ts= links—all client-side.",
  path: "/",
});

const faqs = [
  {
    question: "How does Dev Helper choose seconds versus milliseconds?",
    answer:
      "Whole numbers with up to ten digits are treated as seconds. Values with thirteen or more digits are treated as milliseconds. Eleven- and twelve-digit integers are treated as milliseconds for compatibility with some APIs.",
  },
  {
    question: "Are timestamps timezone-aware?",
    answer:
      "The integer is always UTC. You pick an IANA zone to format that instant for display; the millisecond value does not change.",
  },
  {
    question: "What is the Year 2038 problem?",
    answer:
      "Signed 32-bit second counters overflow after 03:14:07 UTC on 19 January 2038. Modern stacks usually use 64-bit time or milliseconds.",
  },
  {
    question: "Can I share a specific timestamp?",
    answer:
      "Yes. Use a link like /?ts=1735689600 so the digits appear pre-filled for anyone who opens it.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={webSiteJsonLd()} />
      <JsonLd data={webApplicationJsonLd()} />
      <JsonLd data={faqPage(faqs)} />

      <article>
        <header className="dh-header">
          <h1>Epoch &amp; Unix Timestamp Converter</h1>
          <p className="dh-lead">
            Translate integers from logs and JSON into readable instants. Uses the same maroon-accent,
            minimal layout spirit as classic epoch utility sites—with more tools in the right-hand
            rail.
          </p>
        </header>

        <Suspense fallback={<p className="text-sm text-[rgb(var(--ink-muted))]">Loading…</p>}>
          <EpochToolClient />
        </Suspense>

        <section className="dh-seo about-section" aria-labelledby="learn-epoch">
          <h2 id="learn-epoch">How Unix time works</h2>
          <p>
            Unix time counts seconds since midnight on 1 January 1970 UTC (ignoring leap seconds at
            this abstraction). Programs store one portable integer and only apply zones when
            rendering for humans.
          </p>
          <p>
            Browsers expose <code>Date.now()</code> in milliseconds; many CLIs print ten-digit
            seconds. This page infers scale from digit length so you can paste what you copied
            without fiddling toggles.
          </p>
          <p>
            A longer read on precision, leap seconds, and API boundaries lives on the{" "}
            <Link
              className="dh-inline-link"
              href="/blog/unix-timestamps-utc-precision-for-backend-teams"
            >
              Unix timestamps &amp; UTC guide
            </Link>
            .
          </p>
          <p>
            More utilities live in the rail:{" "}
            <Link className="dh-inline-link" href="/tools/day-of-year">
              day of year
            </Link>
            ,{" "}
            <Link className="dh-inline-link" href="/tools/my-ip">
              IP lookup
            </Link>
            ,{" "}
            <Link className="dh-inline-link" href="/tools/json-formatter">
              JSON
            </Link>
            , and the rest.
          </p>
        </section>

        <section className="dh-seo dh-faq" aria-labelledby="faq-epoch">
          <h2 id="faq-epoch">FAQ</h2>
          <dl className="space-y-4">
            {faqs.map((f) => (
              <details key={f.question} open>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </dl>
        </section>
      </article>
    </>
  );
}
