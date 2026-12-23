import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import CtaButton from "@/components/landing/CtaButton";
import { printSahajSite } from "@content/site";
import { insightsSeo } from "@content/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(insightsSeo, {
  // No articles on this page yet. When the first piece is published:
  // 1. Remove this robots block (or set index: true).
  // 2. Add /insights/ to indexablePages in content/seo.ts so it enters sitemap.xml.
  robots: { index: false, follow: true },
});

export default function InsightsPage() {
  return (
    <PageIntro
      intent="Insight"
      title="Insights"
      description="Notes and writing from PrintSahaj will appear here when there is something worth publishing. There are no articles on this page yet."
    >
      <div className="mt-10">
        <CtaButton href={printSahajSite.ctas.primary.href}>
          {printSahajSite.ctas.primary.label}
        </CtaButton>
      </div>
    </PageIntro>
  );
}
