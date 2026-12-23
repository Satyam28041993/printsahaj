import type { Metadata } from "next";
import CrmHero from "@/components/crm/CrmHero";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/crm/");

export default function CrmPage() {
  return <CrmHero />;
}
