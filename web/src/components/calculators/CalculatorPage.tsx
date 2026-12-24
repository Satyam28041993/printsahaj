import React from "react";
import Link from "next/link";
import { calculatorPages, type CalculatorPageContent } from "@content/calculators";
import { flexpack } from "@content/flexpack";
import { SITE_URL } from "@content/seo";

const h2 = "font-display text-title font-semibold text-primary";

function jsonLd(page: CalculatorPageContent) {
  const url = `${SITE_URL}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Calculators", item: `${SITE_URL}/calculators/` },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
      {
        "@type": "WebApplication",
        name: page.name,
        url,
        description: page.lead,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/** Shell for a standalone calculator: the tool first, then formula, example, chart and questions as plain HTML. */
export default function CalculatorPage({ page, children }: { page: CalculatorPageContent; children: React.ReactNode }) {
  const related = [
    ...calculatorPages.filter((item) => item.slug !== page.slug).map((item) => ({ name: item.name, href: item.path })),
    ...flexpack.tools.map((tool) => ({ name: tool.name, href: tool.href })),
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(page)) }} />
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <Link href="/calculators/" className="font-semibold text-accent underline-offset-4 hover:underline">
          Calculators
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{page.name}</span>
      </nav>

      <header className="mb-8 mt-5 max-w-3xl">
        <h1 className="font-display text-display-md font-bold text-primary">{page.heading}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[1rem]">{page.lead}</p>
      </header>

      {children}

      <div className="mt-14 max-w-3xl space-y-12">
        <section aria-labelledby="formula">
          <h2 id="formula" className={h2}>{page.formulaHeading}</h2>
          <ul className="mt-4 space-y-2">
            {page.formulas.map((formula) => (
              <li key={formula} className="rounded-xl border border-hairline bg-sunken px-4 py-3 font-mono text-xs leading-relaxed text-primary sm:text-sm">
                {formula}
              </li>
            ))}
          </ul>
          {page.formulaNotes.map((note) => (
            <p key={note} className="mt-3 text-sm leading-relaxed text-muted">{note}</p>
          ))}
        </section>

        <section aria-labelledby="example">
          <h2 id="example" className={h2}>{page.exampleHeading}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {page.exampleSteps.map((step) => <li key={step}>{step}</li>)}
          </ul>
        </section>

        {page.table && (
          <section aria-labelledby="chart">
            <h2 id="chart" className={h2}>{page.table.heading}</h2>
            {page.table.note && (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {page.table.note}{" "}
                {page.table.source && (
                  <a href={page.table.source.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">
                    {page.table.source.label}
                  </a>
                )}
              </p>
            )}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-hairline text-xs text-muted">
                    {page.table.columns.map((column) => <th key={column} scope="col" className="whitespace-nowrap py-2 pr-4 font-semibold">{column}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {page.table.rows.map((row) => (
                    <tr key={row.join("|")} className="border-b border-hairline text-primary">
                      {row.map((cell, index) => <td key={index} className="whitespace-nowrap py-2 pr-4">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section aria-labelledby="questions">
          <h2 id="questions" className={h2}>Common questions</h2>
          <dl className="mt-4 space-y-5">
            {page.faq.map((item) => (
              <div key={item.question}>
                <dt className="text-sm font-semibold text-primary sm:text-[1rem]">{item.question}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="related">
          <h2 id="related" className={h2}>More calculators</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-full border border-hairline px-4 py-2 text-xs font-semibold text-muted transition-colors hover:border-hairline-hover hover:text-primary">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
