import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ToolPage from "@/components/flexpack/ToolPage";
import CylinderTool from "@/components/flexpack/CylinderTool";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/flexible/cylinder/");

export default function Page() {
  return (
    <ToolPage title="Cylinder / Plate Cost Spread" lead="Gravure cylinder ya flexo plate ka kharcha, aur woh first order ke har pouch par kitna padta hai. Repeat order par tooling nahi lagti.">
      <BreadcrumbJsonLd trail={[{ name: "Calculators", path: "/calculators/" }, { name: "Flexible packaging", path: "/calculators/flexible/" }, { name: "Cylinder / Plate Cost Spread", path: "/calculators/flexible/cylinder/" }]} />
      <CylinderTool />
    </ToolPage>
  );
}
