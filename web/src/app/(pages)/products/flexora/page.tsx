import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageIntro from "@/components/PageIntro";
import CtaButton from "@/components/landing/CtaButton";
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
        title="Flexora"
        description={product?.positioning ?? ""}
      >
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
          {product?.status ?? "Live"}
        </p>
        <p className="mt-8 text-sm leading-relaxed text-muted">
          Flexora is a PrintSahaj product: ERP + HRMS shaped around flexographic label printing
          workflows. Talk to us to see how it fits the way your plant runs.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaButton href={printSahajSite.ctas.primary.href}>
            {printSahajSite.ctas.primary.label}
          </CtaButton>
          <CtaButton href="/products" variant="ghost">
            All products
          </CtaButton>
        </div>
      </PageIntro>
    </>
  );
}
