import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ToolPage from "@/components/flexpack/ToolPage";
import StructureTool from "@/components/flexpack/StructureTool";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/flexible/structure/");

export default function Page() {
  return (
    <ToolPage title="Structure / GSM / Yield Calculator" lead="Laminate ko layer by layer banao. GSM = micron × density, paper mill GSM mein, aur sirf dry ink / adhesive. Result: total GSM, m²/kg, ₹/m² aur ₹/kg.">
      <BreadcrumbJsonLd trail={[{ name: "Calculators", path: "/calculators/" }, { name: "Flexible packaging", path: "/calculators/flexible/" }, { name: "Structure / GSM / Yield Calculator", path: "/calculators/flexible/structure/" }]} />
      <StructureTool />
    </ToolPage>
  );
}
