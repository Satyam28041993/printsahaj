import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/landing/SiteNav";
import SiteFooter from "@/components/landing/SiteFooter";
import CtaButton from "@/components/landing/CtaButton";
import { printSahajSite } from "@content/site";

export const metadata: Metadata = {
  title: { absolute: "Page not found | PrintSahaj" },
  description: "This address is not a page on printsahaj.com.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-full flex flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav variant="solid" />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">404</p>
          <h1 className="mt-6 font-display text-display-lg font-bold text-primary">
            This page is not on the site.
          </h1>
          <p className="mt-5 text-body-lg text-muted">
            The address may be mistyped, or the page may have moved. Start from the homepage, or tell
            us what you were looking for.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <CtaButton href="/">Back to homepage</CtaButton>
            <CtaButton href={printSahajSite.ctas.primary.href} variant="ghost">
              {printSahajSite.ctas.primary.label}
            </CtaButton>
          </div>
          <p className="mt-8 text-sm text-muted">
            Or open{" "}
            <Link href="/tools/" className="text-teal-700 hover:underline dark:text-teal-400">
              Tools
            </Link>
            {" · "}
            <Link href="/contact/" className="text-teal-700 hover:underline dark:text-teal-400">
              Contact
            </Link>
            .
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
