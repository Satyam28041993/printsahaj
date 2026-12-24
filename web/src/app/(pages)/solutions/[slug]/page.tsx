import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CtaButton from "@/components/landing/CtaButton";
import FaqSection from "@/components/landing/FaqSection";
import PageIntro from "@/components/PageIntro";
import { FeatureGrid, ProjectSection } from "@/components/PageSections";
import ServiceLinks from "@/components/ServiceLinks";
import { SERVICE_AREA_JSON_LD } from "@/lib/jsonLd";
import { metadataForPath } from "@/lib/seo";
import { SITE_URL } from "@content/seo";
import { servicePath, services, serviceSteps } from "@content/services";
import { printSahajSite } from "@content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadataForPath(servicePath((await params).slug));
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const path = servicePath(service.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    url: `${SITE_URL}${path}`,
    ...SERVICE_AREA_JSON_LD,
  };

  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Solutions", path: "/solutions/" }, { name: service.name, path }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageIntro intent={service.slug === "digital-marketing" ? "Digital Growth & Marketing" : "Business Solution"} title={service.heading} description={service.lead}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CtaButton href={printSahajSite.ctas.primary.href}>{printSahajSite.ctas.primary.label}</CtaButton>
          <CtaButton href={service.link.href} variant="ghost">
            {service.link.label}
          </CtaButton>
        </div>
        <h2 className="mt-14 font-display text-title font-semibold text-primary">{service.fit.heading}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {service.fit.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <FeatureGrid content={service.build} />
        <ProjectSection {...service.proof} />
        <section className="mt-16">
          <h2 className="font-display text-title font-semibold text-primary">{serviceSteps.heading}</h2>
          <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted">
            {serviceSteps.items.map((step) => (
              <li key={step.title}>
                <strong className="font-semibold text-primary">{step.title}.</strong> {step.body}
              </li>
            ))}
          </ol>
        </section>
        <ServiceLinks className="mt-16" exclude={service.slug} heading="Other services" />
      </PageIntro>
      <FaqSection content={service.faq} />
    </>
  );
}
