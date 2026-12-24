import type { MetadataRoute } from "next";
import { SITE_URL } from "@content/seo";

/**
 * No Disallow for the client demos, the CRM demo or /prisha/. They are kept out
 * of search by noindex (meta tag, plus X-Robots-Tag in public/.htaccess), and a
 * crawler that robots.txt turns away never gets to read that noindex.
 */

/** Required so `output: "export"` writes a real robots.txt into `out/`. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
