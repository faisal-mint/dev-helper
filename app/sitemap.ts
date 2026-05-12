import type { MetadataRoute } from "next";
import { getAllPostMeta } from "@/lib/blog";
import { TOOL_NAV } from "@/lib/nav-config";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const now = new Date();
  const posts = await getAllPostMeta();

  const fromNav = TOOL_NAV.map((t) => ({
    url: `${base}${t.href === "/" ? "" : t.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: t.href === "/" ? 1 : 0.8,
  }));

  const extra = ["/about", "/tools", "/blog"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority:
      path === "/tools" ? 0.9 : path === "/blog" ? 0.85 : 0.6,
  }));

  const blogEntries = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...fromNav, ...extra, ...blogEntries];
}
