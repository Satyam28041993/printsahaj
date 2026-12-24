import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ToolPage from "@/components/flexpack/ToolPage";
import RateBookPanel from "@/components/flexpack/RateBookPanel";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/flexible/rates/");

export default function Page() {
  return (
    <ToolPage title="Rate Book" lead="Saare rates ek jagah. Jo yahan badloge woh chaaron calculators mein chalega aur isi browser mein save rahega.">
      <BreadcrumbJsonLd trail={[{ name: "Calculators", path: "/calculators/" }, { name: "Flexible packaging", path: "/calculators/flexible/" }, { name: "Rate Book", path: "/calculators/flexible/rates/" }]} />
      <RateBookPanel />
    </ToolPage>
  );
}
