import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonLd, breadcrumbList } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Dev Helper",
  description:
    "Privacy stance, deployment notes for NEXT_PUBLIC_SITE_URL, and accuracy limits for browser-based utilities.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "About", path: "/about" }])} />
      <ToolDoc
        title="About"
        description="Developer utilities inspired by classic epoch sites—expanded with the same breadth of small tools many developers keep in their bookmarks."
      >
        <section className="dh-seo space-y-4">
          <h2>Privacy</h2>
          <p>
            Tools execute in your browser. This static deployment has no Dev Helper API that receives
            what you type. The IP lookup page calls ipwho.is from your network directly.
          </p>
          <h2>Production URLs</h2>
          <p>
            Set{" "}
            <code className="bg-[rgb(var(--surface-muted))] px-1 rounded text-sm">
              NEXT_PUBLIC_SITE_URL
            </code>{" "}
            to your canonical origin before{" "}
            <code className="text-sm">next build</code> so sitemaps and JSON-LD stay correct.
          </p>
          <p>
            <Link className="dh-inline-link" href="/tools">
              Browse tools
            </Link>
            {" · "}
            <Link className="dh-inline-link" href="/blog">
              Blog
            </Link>
            {" · "}
            <Link className="dh-inline-link" href="/">
              Epoch converter
            </Link>
          </p>
          <p className="text-sm text-[rgb(var(--ink-muted))]">Content last reviewed: May 2026.</p>
        </section>
      </ToolDoc>
    </>
  );
}
