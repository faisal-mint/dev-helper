import type { ReactNode } from "react";

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** Stroke icons keyed by `href` (matches lib/nav-config). */
export function navIconForHref(href: string): ReactNode {
  switch (href) {
    case "/":
      return (
        <Svg>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </Svg>
      );
    case "/tools/iso8601":
      return (
        <Svg>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </Svg>
      );
    case "/tools/between":
      return (
        <Svg>
          <path d="M8 3v18M16 3v18" />
          <path d="M5 12h6M13 12h6" />
          <path d="M8 8l-3 4 3 4M16 8l3 4-3 4" />
        </Svg>
      );
    case "/tools/http-date":
      return (
        <Svg>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="14" y2="17" />
        </Svg>
      );
    case "/tools/day-of-year":
      return (
        <Svg>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </Svg>
      );
    case "/tools/my-ip":
      return (
        <Svg>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </Svg>
      );
    case "/tools/json-formatter":
      return (
        <Svg>
          <polyline points="4 7 4 4 20 4 20 7" />
          <line x1="10" y1="11" x2="20" y2="11" />
          <line x1="10" y1="15" x2="17" y2="15" />
          <line x1="10" y1="19" x2="14" y2="19" />
          <polyline points="6 11 7 12 6 13" />
          <polyline points="6 15 7 16 6 17" />
        </Svg>
      );
    case "/tools/base64":
      return (
        <Svg>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <line x1="12" y1="6" x2="12" y2="18" />
          <path d="M7 10v4M17 10v4" />
        </Svg>
      );
    case "/tools/url-encoder":
      return (
        <Svg>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </Svg>
      );
    case "/tools/uuid-generator":
      return (
        <Svg>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </Svg>
      );
    case "/tools/regex-tester":
      return (
        <Svg>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <path d="M8 11h6" />
        </Svg>
      );
    case "/tools/jwt-decoder":
      return (
        <Svg>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
          <line x1="2" y1="15" x2="22" y2="15" />
        </Svg>
      );
    case "/tools/hash-generator":
      return (
        <Svg>
          <line x1="4" y1="9" x2="20" y2="9" />
          <line x1="4" y1="15" x2="20" y2="15" />
          <line x1="10" y1="3" x2="8" y2="21" />
          <line x1="16" y1="3" x2="14" y2="21" />
        </Svg>
      );
    case "/tools/diff":
      return (
        <Svg>
          <path d="M12 3v18" />
          <path d="M5 7l3-3 3 3" />
          <path d="M19 17l-3 3-3-3" />
          <line x1="5" y1="12" x2="8" y2="12" />
          <line x1="16" y1="12" x2="19" y2="12" />
        </Svg>
      );
    case "/tools/minifier":
      return (
        <Svg>
          <path d="M6 3l-3 9h6L6 21" />
          <path d="M18 3l-3 9h6L18 21" />
        </Svg>
      );
    case "/tools/color-converter":
      return (
        <Svg>
          <circle cx="12" cy="8" r="5" />
          <circle cx="8" cy="16" r="5" />
          <circle cx="16" cy="16" r="5" />
        </Svg>
      );
    case "/tools/yaml-json":
      return (
        <Svg>
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 5h18" />
          <polyline points="7 15 3 19 7 23" />
          <path d="M21 19H3" />
        </Svg>
      );
    case "/tools/markdown-preview":
      return (
        <Svg>
          <path d="M4 5h2l3 7-3 7H4" />
          <path d="M20 5h-2l-3 7 3 7h2" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </Svg>
      );
    case "/tools/lorem-ipsum":
      return (
        <Svg>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <line x1="3" y1="14" x2="18" y2="14" />
          <line x1="3" y1="18" x2="15" y2="18" />
        </Svg>
      );
    case "/tools/sql-formatter":
      return (
        <Svg>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </Svg>
      );
    case "/tools/password-generator":
      return (
        <Svg>
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
        </Svg>
      );
    case "/tools/qr-code":
      return (
        <Svg>
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="3" height="3" />
          <line x1="21" y1="14" x2="21" y2="21" />
          <line x1="14" y1="21" x2="21" y2="21" />
        </Svg>
      );
    case "/tools/json-csv":
      return (
        <Svg>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
          <line x1="9" y1="3" x2="9" y2="21" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </Svg>
      );
    case "/tools/html-entity":
      return (
        <Svg>
          <polyline points="7 8 3 12 7 16" />
          <polyline points="17 8 21 12 17 16" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </Svg>
      );
    case "/tools/cron":
      return (
        <Svg>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 8 14" />
          <path d="M17 3l2-1M7 3L5 2" />
        </Svg>
      );
    case "/tools/case-converter":
      return (
        <Svg>
          <path d="M3 18l5-12h.5L13.5 18" />
          <line x1="5" y1="14" x2="12" y2="14" />
          <path d="M15 12h4c1.1 0 2 .9 2 2v0c0 1.1-.9 2-2 2h-4v-4zm0 4h4.5c1.1 0 2 .9 2 2v0c0 1.1-.9 2-2 2H15v-4z" />
        </Svg>
      );
    case "/tools/base-converter":
      return (
        <Svg>
          <path d="M8 3v18" />
          <circle cx="8" cy="8" r="2.5" />
          <circle cx="8" cy="16" r="2.5" />
          <path d="M16 3v18" />
          <circle cx="16" cy="12" r="2.5" />
        </Svg>
      );
    case "/tools/byte-size":
      return (
        <Svg>
          <line x1="3" y1="21" x2="21" y2="21" />
          <line x1="3" y1="21" x2="3" y2="3" />
          <polyline points="7 17 11 10 15 14 19 7" />
        </Svg>
      );
    case "/tools/image-tools":
      return (
        <Svg>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </Svg>
      );
    case "/tools/svg-optimizer":
      return (
        <Svg>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          <line x1="8" y1="21" x2="16" y2="21" />
        </Svg>
      );
    case "/tools":
      return (
        <Svg>
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <line x1="3" y1="6" x2="3.01" y2="6" />
          <line x1="3" y1="12" x2="3.01" y2="12" />
          <line x1="3" y1="18" x2="3.01" y2="18" />
        </Svg>
      );
    case "/about":
      return (
        <Svg>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </Svg>
      );
    case "/blog":
      return (
        <Svg>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <line x1="12" y1="6" x2="12" y2="6.01" />
          <line x1="12" y1="10" x2="12" y2="14" />
        </Svg>
      );
    default:
      return (
        <Svg>
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
        </Svg>
      );
  }
}
