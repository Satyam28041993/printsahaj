import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageIntro from "@/components/PageIntro";
import CtaButton from "@/components/landing/CtaButton";
import { PrintVerifyFaqSection } from "@/components/landing/FaqSection";
import { home } from "@content/home";
import { artworkTool } from "@content/tools";
import { metadataForPath } from "@/lib/seo";

const product = home.selectedProducts.items.find((item) => item.name === "PrintVerify");

export const metadata: Metadata = metadataForPath("/products/printverify/");

export default function PrintVerifyProductPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Products", path: "/products/" }, { name: "PrintVerify", path: "/products/printverify/" }]} />
      <PageIntro
        intent="Product"
        title="PrintVerify: artwork verification for print and packaging"
        description={product?.positioning ?? artworkTool.summary}
      >
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
          {product?.status ?? "Building"}
        </p>
        <p className="mt-8 text-sm leading-relaxed text-muted">
          {artworkTool.summary}
        </p>
        <h2 className="mt-10 font-display text-title font-semibold text-primary">What it compares</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {artworkTool.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-8 text-sm leading-relaxed text-muted">
          See three jobs where a file was wrong in the{" "}
          <Link href="/case-studies/" className="font-semibold text-accent underline-offset-4 hover:underline">
            PrintVerify case studies
          </Link>
          .
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaButton href="/tools/artwork-verification">Open PrintVerify</CtaButton>
          <CtaButton href="/products" variant="ghost">
            All products
          </CtaButton>
        </div>
      </PageIntro>
      <PrintVerifyFaqSection />
    </>
  );
}
