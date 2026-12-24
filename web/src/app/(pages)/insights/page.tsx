import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { articlePath, articles, insightsPage } from "@content/insights";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/insights/");

export default function InsightsPage() {
  return (
    <PageIntro intent="Insight" title={insightsPage.title} description={insightsPage.description}>
      <ul className="mt-12 space-y-4">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={articlePath(article.slug)} className="surface-card block rounded-2xl p-6">
              <h2 className="font-display text-title font-semibold text-primary">{article.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{article.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm leading-relaxed text-muted">
        Want to run your own numbers? Open the{" "}
        <Link href="/calculators/" className="font-semibold text-accent underline underline-offset-4">printing and packaging calculators</Link>.
      </p>
    </PageIntro>
  );
}
