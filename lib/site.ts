/**
 * Canonical base URL for metadata, sitemap, and JSON-LD (no trailing slash).
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base =
    raw && raw.length > 0 ? raw.replace(/\/+$/, "") : "http://localhost:3000";
  return base;
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
