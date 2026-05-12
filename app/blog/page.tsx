import Link from "next/link";
import { ToolDoc } from "@/components/layout/ToolDoc";
import {
  JsonLd,
  blogIndexItemListJsonLd,
  blogJsonLd,
  breadcrumbList,
} from "@/components/seo/JsonLd";
import { getAllPostMeta } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Deep dives on Unix timestamps, cron schedules, JWT structure, and binary prefixes—practical engineering notes that pair with Dev Helper’s browser tools.",
  path: "/blog",
});

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function BlogIndexPage() {
  const posts = await getAllPostMeta();

  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Blog", path: "/blog" }])} />
      <JsonLd data={blogJsonLd()} />
      <JsonLd
        data={blogIndexItemListJsonLd(
          posts.map((p) => ({
            title: p.title,
            path: `/blog/${p.slug}`,
            description: p.description,
          })),
        )}
      />
      <ToolDoc
        title="Blog"
        description="Technical articles for engineers, aligned with the utilities on this site."
      >
        <p className="-mt-2 mb-8">
          <a className="dh-inline-link font-semibold" href={absoluteUrl("/rss.xml")}>
            RSS feed
          </a>
          .
        </p>
        <div>
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="dh-blog-card"
              prefetch
            >
              <time
                className="text-xs uppercase tracking-wider text-[rgb(var(--ink-muted))] font-semibold"
                dateTime={p.date}
              >
                {formatDate(p.date)}
              </time>
              <h2 className="dh-blog-card-title">{p.title}</h2>
              <p className="dh-blog-card-desc">{p.description}</p>
              {p.tags.length > 0 ? (
                <div className="flex flex-wrap gap-2 mt-3">
                  {p.tags.slice(0, 4).map((t) => (
                    <span key={t} className="dh-prose-tag">
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </Link>
          ))}
        </div>
        <p className="text-sm text-[rgb(var(--ink-muted))] mt-10">
          Articles are edited for clarity and technical accuracy. For hands-on checks, use
          the tools in the{" "}
          <Link className="dh-inline-link" href="/tools">
            directory
          </Link>
          .
        </p>
      </ToolDoc>
    </>
  );
}
