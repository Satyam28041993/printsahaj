import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageIntro from "@/components/PageIntro";
import CtaButton from "@/components/landing/CtaButton";
import FaqSection from "@/components/landing/FaqSection";
import { FeatureGrid, Shot } from "@/components/PageSections";
import { flexoraPage } from "@content/productPages";
import { home } from "@content/home";
import { printSahajSite } from "@content/site";
import { metadataForPath } from "@/lib/seo";

const product = home.selectedProducts.items.find((item) => item.name === "Flexora");

export const metadata: Metadata = metadataForPath("/products/flexora/");

export default function FlexoraProductPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Products", path: "/products/" }, { name: "Flexora", path: "/products/flexora/" }]} />
      <PageIntro
        intent="Product"
        title="Flexora: ERP for flexo label printers"
        description={product?.positioning ?? ""}
      >
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
          {product?.status ?? "Live"}
        </p>
        <p className="mt-8 text-sm leading-relaxed text-muted">
          {flexoraPage.lead}
        </p>
        {flexoraPage.shots.map((shot) => (
          <Shot key={shot.src} shot={shot} />
        ))}
        <FeatureGrid content={flexoraPage.features} />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaButton href={printSahajSite.ctas.primary.href}>
            {printSahajSite.ctas.primary.label}
          </CtaButton>
          <CtaButton href="/products" variant="ghost">
            All products
          </CtaButton>
        </div>
      </PageIntro>
      <FaqSection content={flexoraPage.faq} />
    </>
  );
}
