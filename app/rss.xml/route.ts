import { getAllPostMeta } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";

export async function GET() {
  const site = getSiteUrl();
  const posts = await getAllPostMeta();

  const items = posts
    .map((p) => {
      const link = `${site}/blog/${p.slug}`;
      const pub = new Date(p.date).toUTCString();
      const desc = p.description.replace(/]]>/g, "]]&gt;");
      const title = p.title.replace(/]]>/g, "]]&gt;");
      return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pub}</pubDate>
      <description><![CDATA[${desc}]]></description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dev Helper Blog</title>
    <link>${site}/blog</link>
    <description><![CDATA[Technical guides on timestamps, scheduling, security, and developer tooling. Pair these articles with Dev Helper's browser utilities.]]></description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
