import type { Metadata } from "next";
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/brand";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

const titleDefault = {
  template: `%s · ${SITE_NAME}`,
  default: SITE_NAME,
};

export function rootMetadata(): Metadata {
  const base = getSiteUrl();
  return {
    metadataBase: new URL(base),
    title: titleDefault,
    description: DEFAULT_DESCRIPTION,
    alternates: { canonical: absoluteUrl("/") },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      url: absoluteUrl("/"),
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
    },
  };
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = absoluteUrl(input.path);
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title: `${input.title} · ${SITE_NAME}`,
      description: input.description,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title: `${input.title} · ${SITE_NAME}`,
      description: input.description,
    },
  };
}

/** Open Graph `article` type for blog posts and long-form guides. */
export function articleMetadata(input: {
  title: string;
  description: string;
  path: string;
  publishedTime: string;
  modifiedTime?: string;
  tags?: string[];
  /** Path under `public/`, e.g. `/blog/hero.svg` */
  image?: string;
}): Metadata {
  const canonical = absoluteUrl(input.path);
  const ogImage = input.image ? absoluteUrl(input.image) : undefined;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: `${input.title} · ${SITE_NAME}`,
      description: input.description,
      url: canonical,
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime ?? input.publishedTime,
      tags: input.tags,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${input.title} · ${SITE_NAME}`,
      description: input.description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}
