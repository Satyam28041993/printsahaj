import type { MetadataRoute } from "next";
import { SITE_URL, indexablePages } from "@content/seo";

/** Required so `output: "export"` writes a real sitemap.xml into `out/`. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePages.map((page) => ({
    url: page.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.path}`,
    lastModified: page.updated,
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : 0.7,
  }));
}
