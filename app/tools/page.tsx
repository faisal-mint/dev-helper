import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { JsonLd, breadcrumbList } from "@/components/seo/JsonLd";
import { TOOL_NAV } from "@/lib/nav-config";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "All tools",
  description:
    "Directory of Dev Helper utilities: epoch time, IP lookup, encoders, JWT, YAML, Markdown, QR, and more—all client-side.",
  path: "/tools",
});

export default function ToolsIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([{ name: "Tools", path: "/tools" }])}
      />
      <ToolDoc
        title="Tools"
        description="Jump to any page; the right rail mirrors this list for quick jumps while you work."
      >
        <p className="-mt-3 mb-6 text-[rgb(var(--ink-muted))] text-sm">
          <Link className="dh-inline-link font-medium" href="/blog">
            engineering blog
          </Link>
          {" "}(RSS:{" "}
          <a className="dh-inline-link" href={absoluteUrl("/rss.xml")}>
            feed
          </a>
          ).
        </p>
        <ul className="space-y-2 text-left">
          <li>
            <Link className="dh-inline-link font-semibold" href="/">
              Epoch &amp; Unix timestamp (home)
            </Link>
          </li>
          {TOOL_NAV.filter((t) => t.href !== "/").map((item) => (
            <li key={item.href}>
              <Link className="dh-inline-link" href={item.href} title={item.title}>
                {item.title}
              </Link>
              <span className="text-[rgb(var(--ink-muted))] text-sm">
                {" "}
                — {item.short}
              </span>
            </li>
          ))}
        </ul>
      </ToolDoc>
    </>
  );
}
