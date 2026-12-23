import type { MetadataRoute } from "next";
import { SITE_URL } from "@content/seo";

/** Required so `output: "export"` writes a real robots.txt into `out/`. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/demo/", "/prisha/", "/crm/demo/", "/clinic-demo-preview/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
