import matter from "gray-matter";
import Image from "next/image";
import { compileMDX } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { ToolDoc } from "@/components/layout/ToolDoc";
import { mdxComponents } from "@/components/blog/mdx-components";
import {
  JsonLd,
  blogPostingJsonLd,
  breadcrumbList,
} from "@/components/seo/JsonLd";
import type { BlogFrontmatter } from "@/lib/blog";
import {
  buildPostMeta,
  getPostSlugs,
  isCompleteMeta,
  loadPostRaw,
} from "@/lib/blog";
import { articleMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const raw = await loadPostRaw(params.slug);
  if (!raw) return {};
  const { data } = matter(raw);
  const meta = buildPostMeta(data as Record<string, unknown>, params.slug);
  if (!isCompleteMeta(meta)) return {};
  return articleMetadata({
    title: meta.title,
    description: meta.description,
    path: `/blog/${meta.slug}`,
    publishedTime: meta.date,
    modifiedTime: meta.updated,
    tags: meta.tags,
    image: meta.heroImage,
  });
}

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

export default async function BlogArticlePage({ params }: Props) {
  const raw = await loadPostRaw(params.slug);
  if (!raw) notFound();

  const { content, frontmatter } = await compileMDX<BlogFrontmatter>({
    source: raw,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "wrap",
              properties: {
                className: ["dh-heading-anchor"],
              },
            },
          ],
        ],
      },
    },
    components: mdxComponents,
  });

  const meta = buildPostMeta(frontmatter as unknown as Record<string, unknown>, params.slug);
  if (!isCompleteMeta(meta)) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Blog", path: "/blog" },
          { name: meta.title, path: `/blog/${meta.slug}` },
        ])}
      />
      <JsonLd
        data={blogPostingJsonLd({
          title: meta.title,
          description: meta.description,
          path: `/blog/${meta.slug}`,
          datePublished: meta.date,
          dateModified: meta.updated,
          author: meta.author,
          image: meta.heroImage,
          tags: meta.tags,
        })}
      />
      <ToolDoc title={meta.title} description={meta.description}>
        <div className="dh-prose-meta">
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          {meta.updated ? <span>Updated {formatDate(meta.updated)}</span> : null}
          <span>By {meta.author}</span>
        </div>
        {meta.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2 mb-6">
            {meta.tags.map((t) => (
              <span key={t} className="dh-prose-tag">
                {t}
              </span>
            ))}
          </div>
        ) : null}
        {meta.heroImage ? (
          <div className="dh-hero-image">
            <Image
              src={meta.heroImage}
              alt={meta.heroAlt ?? meta.title}
              width={1200}
              height={630}
              unoptimized={meta.heroImage.endsWith(".svg")}
              className="w-full h-auto block"
              priority
            />
          </div>
        ) : null}
        <div className="dh-prose pb-20">{content}</div>
      </ToolDoc>
    </>
  );
}
