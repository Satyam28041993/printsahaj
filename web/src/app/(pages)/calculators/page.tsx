import Link from "next/link";
import OldTabRedirect from "@/components/calculators/OldTabRedirect";
import { calculatorPages } from "@content/calculators";
import { flexpack } from "@content/flexpack";

const groups = [
  {
    heading: "Paper, label and box calculators",
    items: calculatorPages.map((page) => ({ name: page.name, summary: page.summary, href: page.path })),
  },
  {
    heading: "Flexible packaging calculators",
    items: [...flexpack.tools, flexpack.rateBook].map((tool) => ({ name: tool.name, summary: tool.summary, href: tool.href })),
  },
];

export default function CalculatorsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <OldTabRedirect />
      <header className="max-w-3xl">
        <h1 className="font-display text-display-lg font-bold text-primary">Printing & Packaging Calculators</h1>
        <p className="mt-4 text-body-lg text-muted">
          Free calculators for Indian printers and converters: paper GSM, label rate, sheet ups, flexo repeat, corrugated
          strength and flexible packaging cost. Each page shows its formula and a worked example.
        </p>
      </header>

      {groups.map((group) => (
        <section key={group.heading} className="mt-12">
          <h2 className="font-display text-title font-semibold text-primary">{group.heading}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group surface-card flex h-full flex-col rounded-3xl p-6">
                  <h3 className="font-display text-lg font-semibold text-primary">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                  <span className="mt-auto pt-5 text-sm font-semibold text-accent" aria-hidden="true">Open →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
