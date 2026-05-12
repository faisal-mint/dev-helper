/** Matches epochutils.com layout.js NAV order; hrefs are App Router paths. */
export type NavItem = {
  href: string;
  short: string;
  title: string;
};

export const TOOL_NAV: NavItem[] = [
  { href: "/", short: "Epoch", title: "Epoch & Unix Timestamp Converter" },
  { href: "/tools/iso8601", short: "ISO", title: "ISO-8601 parser" },
  { href: "/tools/between", short: "Span", title: "Time between instants" },
  { href: "/tools/http-date", short: "HTTP", title: "HTTP-date decoder" },
  { href: "/tools/day-of-year", short: "DOY", title: "Day of the year" },
  { href: "/tools/my-ip", short: "IP", title: "What's my IP address" },
  { href: "/tools/json-formatter", short: "JSON", title: "JSON formatter & validator" },
  { href: "/tools/base64", short: "B64", title: "Base64 encoder / decoder" },
  { href: "/tools/url-encoder", short: "URL", title: "URL encoder / decoder" },
  { href: "/tools/uuid-generator", short: "UUID", title: "UUID generator" },
  { href: "/tools/regex-tester", short: "Regex", title: "Regex tester" },
  { href: "/tools/jwt-decoder", short: "JWT", title: "JWT decoder" },
  { href: "/tools/hash-generator", short: "Hash", title: "Hash generator" },
  { href: "/tools/diff", short: "Diff", title: "Text diff" },
  { href: "/tools/minifier", short: "Minify", title: "Code minifier & beautifier" },
  { href: "/tools/color-converter", short: "Color", title: "Color converter" },
  { href: "/tools/yaml-json", short: "YAML", title: "YAML to JSON" },
  { href: "/tools/markdown-preview", short: "MD", title: "Markdown preview" },
  { href: "/tools/lorem-ipsum", short: "Lorem", title: "Lorem ipsum generator" },
  { href: "/tools/sql-formatter", short: "SQL", title: "SQL formatter" },
  { href: "/tools/password-generator", short: "Pass", title: "Password generator" },
  { href: "/tools/qr-code", short: "QR", title: "QR code generator" },
  { href: "/tools/json-csv", short: "CSV", title: "JSON to CSV" },
  { href: "/tools/html-entity", short: "Ent", title: "HTML entity encoder" },
  { href: "/tools/cron", short: "Cron", title: "Cron schedule preview" },
  { href: "/tools/case-converter", short: "Case", title: "Case converter" },
  { href: "/tools/base-converter", short: "Base", title: "Number base converter" },
  { href: "/tools/byte-size", short: "Bytes", title: "Byte size calculator" },
  { href: "/tools/image-tools", short: "Image", title: "Image resize & convert" },
  { href: "/tools/svg-optimizer", short: "SVG", title: "SVG optimizer" },
];

export const SECONDARY_NAV: NavItem[] = [
  { href: "/tools", short: "List", title: "All tools (list)" },
  { href: "/blog", short: "Blog", title: "Engineering blog" },
  { href: "/about", short: "ℹ", title: "About" },
];

function normalizePath(pathname: string): string {
  if (pathname === "/index.html") return "/";
  return pathname.replace(/\/$/, "") || "/";
}

export function navItemIsActive(pathname: string, href: string): boolean {
  const p = normalizePath(pathname);
  const h = normalizePath(href);
  if (h === "/") return p === "/";
  return p === h || p.startsWith(h + "/");
}
