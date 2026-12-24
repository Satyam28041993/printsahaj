import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ToolPage from "@/components/flexpack/ToolPage";
import PouchCostTool from "@/components/flexpack/PouchCostTool";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/flexible/cost/");

export default function Page() {
  return (
    <ToolPage title="Pouch Cost Calculator" lead="3-side seal, center seal ya standy pouch ka cost — film, conversion, cylinder, zipper, packing aur profit ke saath. First order aur repeat order alag, GST alag.">
      <BreadcrumbJsonLd trail={[{ name: "Calculators", path: "/calculators/" }, { name: "Flexible packaging", path: "/calculators/flexible/" }, { name: "Pouch Cost Calculator", path: "/calculators/flexible/cost/" }]} />
      <PouchCostTool />
    </ToolPage>
  );
}
