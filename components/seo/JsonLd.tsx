import { absoluteUrl, getSiteUrl } from "@/lib/site";

type JsonLdGraph = Record<string, unknown> | Record<string, unknown>[];

export function JsonLd(props: { data: JsonLdGraph }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(props.data),
      }}
    />
  );
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site}${it.path.startsWith("/") ? it.path : `/${it.path}`}`,
    })),
  };
}

export function faqPage(mainEntity: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mainEntity.map((row) => ({
      "@type": "Question",
      name: row.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: row.answer,
      },
    })),
  };
}

export function webSiteJsonLd() {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dev Helper",
    url: site,
    description:
      "Developer utilities for Unix epoch timestamps, ISO-8601 parsing, cron previews, HTTP-date decoding, and an engineering blog with technical guides.",
  };
}

export function webApplicationJsonLd() {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Dev Helper toolkit",
    url: site,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function blogJsonLd() {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Dev Helper — engineering blog",
    description:
      "Technical guides on timestamps, scheduling, security, and developer workflows. Written for engineers maintaining production systems.",
    url: `${site}/blog`,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: "Dev Helper",
      url: site,
    },
  };
}

export function blogIndexItemListJsonLd(
  posts: { title: string; path: string; description: string }[],
) {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Dev Helper recent posts",
    numberOfItems: posts.length,
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      description: p.description,
      url: `${site}${p.path.startsWith("/") ? p.path : `/${p.path}`}`,
    })),
  };
}

export function blogPostingJsonLd(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
  tags?: string[];
}) {
  const site = getSiteUrl();
  const url = absoluteUrl(input.path);
  const imageUrl = input.image ? absoluteUrl(input.image) : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Person",
      name: input.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Dev Helper",
      url: site,
    },
    ...(imageUrl
      ? {
          image: {
            "@type": "ImageObject",
            url: imageUrl,
          },
        }
      : {}),
    ...(input.tags?.length ? { keywords: input.tags.join(", ") } : {}),
  };
}
