import type { Metadata } from "next";
import CalculatorPage from "@/components/calculators/CalculatorPage";
import { MicronGsmTool } from "@/components/calculators/tools";
import { calculatorPage } from "@content/calculators";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/micron-gsm/");

export default function Page() {
  return (
    <CalculatorPage page={calculatorPage("micron-gsm")}>
      <MicronGsmTool />
    </CalculatorPage>
  );
}
