import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  heroImage?: string;
  heroAlt?: string;
};

export type BlogPostMeta = BlogFrontmatter & { slug: string };

function normalizeMeta(data: Record<string, unknown>, slug: string): BlogPostMeta {
  return {
    slug,
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    updated: data.updated ? String(data.updated) : undefined,
    author: String(data.author ?? "Dev Helper"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    heroImage: data.heroImage ? String(data.heroImage) : undefined,
    heroAlt: data.heroAlt ? String(data.heroAlt) : undefined,
  };
}

export async function getPostSlugs(): Promise<string[]> {
  try {
    const entries = await fs.readdir(BLOG_DIR);
    return entries
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

/** Sorted newest first; uses frontmatter only (no MDX compile). */
export async function getPostMeta(slug: string): Promise<BlogPostMeta | null> {
  try {
    const raw = await fs.readFile(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
    const { data } = matter(raw);
    return normalizeMeta(data as Record<string, unknown>, slug);
  } catch {
    return null;
  }
}

export async function getAllPostMeta(): Promise<BlogPostMeta[]> {
  const slugs = await getPostSlugs();
  const rows = await Promise.all(slugs.map((slug) => getPostMeta(slug)));
  const ok = rows.filter((m): m is BlogPostMeta => m != null);
  return ok.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function loadPostRaw(slug: string): Promise<string | null> {
  try {
    return await fs.readFile(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
  } catch {
    return null;
  }
}

export function buildPostMeta(
  data: Record<string, unknown>,
  slug: string,
): BlogPostMeta {
  return normalizeMeta(data, slug);
}

export function isCompleteMeta(m: BlogPostMeta): boolean {
  return (
    m.title.length > 0 &&
    m.description.length > 0 &&
    m.date.length > 0 &&
    m.slug.length > 0
  );
}
