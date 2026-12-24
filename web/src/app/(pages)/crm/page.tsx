import type { Metadata } from "next";
import CrmHero from "@/components/crm/CrmHero";
import FaqSection from "@/components/landing/FaqSection";
import { FeatureGrid, Shot } from "@/components/PageSections";
import { crmPage } from "@content/productPages";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/crm/");

export default function CrmPage() {
  return (
    <>
      <CrmHero />
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
        <FeatureGrid content={crmPage.features} />
        <Shot shot={crmPage.shot} className="mt-12" />
      </div>
      <FaqSection content={crmPage.faq} />
    </>
  );
}
