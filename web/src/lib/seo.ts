import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL, seoFor, type PageSeo } from "@content/seo";

export function canonicalUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return `${SITE_URL}${withSlash}`;
}

export function pageMetadata(
  page: PageSeo,
  extras?: { robots?: Metadata["robots"] },
): Metadata {
  const url = canonicalUrl(page.path);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: "website",
      siteName: "PrintSahaj",
      locale: "en_IN",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [OG_IMAGE.url],
    },
    ...(extras?.robots ? { robots: extras.robots } : {}),
  };
}

export function metadataForPath(
  path: string,
  extras?: { robots?: Metadata["robots"] },
): Metadata {
  return pageMetadata(seoFor(path), extras);
}
