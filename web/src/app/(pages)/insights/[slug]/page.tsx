import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ChartTable from "@/components/ChartTable";
import FormulaList from "@/components/FormulaList";
import CtaButton from "@/components/landing/CtaButton";
import FaqSection from "@/components/landing/FaqSection";
import PageIntro from "@/components/PageIntro";
import { articlePath, articles } from "@content/insights";
import { indexablePages, SITE_URL } from "@content/seo";
import { metadataForPath } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const h2 = "font-display text-title font-semibold text-primary";
const body = "mt-4 text-[1rem] leading-relaxed text-muted";
const link = "font-semibold text-accent underline underline-offset-4";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadataForPath(articlePath((await params).slug));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const path = articlePath(article.slug);
  const organization = { "@id": `${SITE_URL}/#organization` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.heading,
    description: article.summary,
    datePublished: article.published,
    dateModified: indexablePages.find((page) => page.path === path)?.updated ?? article.published,
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: organization,
    publisher: organization,
    inLanguage: "en-IN",
  };

  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Guides", path: "/insights/" }, { name: article.heading, path }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageIntro intent="Insight" title={article.heading} description={article.answer}>
        {article.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className={h2}>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className={body}>{paragraph}</p>)}
            {section.formulas && <FormulaList formulas={section.formulas} />}
            {section.list && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[1rem] leading-relaxed text-muted">
                {section.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {section.table && <ChartTable {...section.table} />}
            {section.note && <p className="mt-4 text-sm leading-relaxed text-muted">{section.note}</p>}
          </section>
        ))}

        <section className="surface-card mt-14 rounded-2xl p-6">
          <h2 className={h2}>Work out your own numbers</h2>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{article.calculator.text}</p>
          <CtaButton href={article.calculator.href}>{article.calculator.label}</CtaButton>
        </section>

        <section className="mt-12">
          <h2 className={h2}>More guides</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {articles.filter((item) => item.slug !== article.slug).map((item) => (
              <li key={item.slug}><Link href={articlePath(item.slug)} className={link}>{item.heading}</Link></li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className={h2}>Sources</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {article.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer" className={link}>{source.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </PageIntro>
      <FaqSection content={{ heading: "Common questions", items: article.faq }} />
    </>
  );
}
