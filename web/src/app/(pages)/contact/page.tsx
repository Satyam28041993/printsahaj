import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import CtaButton from "@/components/landing/CtaButton";
import { FeatureGrid } from "@/components/PageSections";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/data/contact";
import { about } from "@content/about";
import { contactPage } from "@content/productPages";
import { home } from "@content/home";
import { printSahajSite } from "@content/site";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/contact/");

const address = about.founder.contact.address;

const rows: { label: string; link: string; href: string; text?: string; external?: boolean }[] = [
  { label: contactPage.labels.phone, link: PHONE_DISPLAY, href: PHONE_TEL },
  { label: contactPage.labels.whatsapp, link: contactPage.whatsappAction, href: WHATSAPP_URL, external: true },
  { label: contactPage.labels.email, link: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: contactPage.labels.address,
    text: address,
    link: contactPage.mapAction,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div id="book-crm-demo" className="scroll-mt-24">
      <PageIntro
        intent={["Custom Project", "Business Solution", "Product", "Digital Growth & Marketing"]}
        title={home.finalCta.heading}
        description={home.finalCta.supporting}
      >
        <p className="mt-8 text-sm leading-relaxed text-muted">{contactPage.note}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {rows.map((row) => (
            <div key={row.label} className="surface-card rounded-2xl p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">{row.label}</dt>
              <dd className="mt-2">
                {row.text ? <p className="text-sm leading-relaxed text-primary">{row.text}</p> : null}
                <a
                  href={row.href}
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-block py-1 font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {row.link}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <FeatureGrid content={contactPage.include} />
        <div className="mt-10">
          <CtaButton href={printSahajSite.ctas.secondary.href} variant="ghost">
            {printSahajSite.ctas.secondary.label}
          </CtaButton>
        </div>
      </PageIntro>
    </div>
  );
}
