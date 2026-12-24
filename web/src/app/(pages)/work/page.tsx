import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import CtaButton from "@/components/landing/CtaButton";
import { workPage } from "@content/productPages";
import { printSahajSite } from "@content/site";
import { home } from "@content/home";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/work/");

export default function WorkPage() {
  const items = home.selectedWork.items.filter((item) => item.public);

  return (
    <PageIntro
      intent={["Product", "Custom Project"]}
      title="Work"
      description={home.selectedWork.supporting}
    >
      <h2 className="mt-12 font-display text-title font-semibold text-primary">{workPage.websites.heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{workPage.websites.intro}</p>
      <ul className="mt-6 space-y-6">
        {workPage.websites.items.map((site) => (
          <li key={site.name} className="surface-card overflow-hidden rounded-2xl">
            {/* Static export ships images unoptimized; next/image is not used on this site. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.shot.src}
              width={site.shot.width}
              height={site.shot.height}
              alt={site.shot.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] h-auto w-full object-cover"
              style={{ objectPosition: site.shot.position }}
            />
            <div className="p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">{site.trade}</p>
              <h3 className="mt-3 font-display text-title font-semibold text-primary">{site.name}</h3>
              <p className="mt-1 text-sm text-muted">{site.site}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{site.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <h2 className="mt-16 font-display text-title font-semibold text-primary">{workPage.products.heading}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{workPage.products.intro}</p>
      <ul className="mt-6 space-y-4">
        {items.map((item) => {
          const body = (
            <>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                {item.category}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <h3 className="font-display text-title font-semibold text-primary">{item.name}</h3>
                {item.status ? (
                  <span className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {item.status}
                  </span>
                ) : null}
              </div>
              {item.description ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              ) : null}
            </>
          );

          return (
            <li key={item.name}>
              {item.url ? (
                <Link href={item.url} className="surface-card block rounded-2xl p-6">
                  {body}
                </Link>
              ) : (
                <div className="surface-card rounded-2xl p-6">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <CtaButton href={printSahajSite.ctas.primary.href}>{printSahajSite.ctas.primary.label}</CtaButton>
        <CtaButton href={workPage.caseStudies.href} variant="ghost">
          {workPage.caseStudies.label}
        </CtaButton>
      </div>
    </PageIntro>
  );
}
