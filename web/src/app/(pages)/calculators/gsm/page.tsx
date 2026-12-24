import type { Metadata } from "next";
import CalculatorPage from "@/components/calculators/CalculatorPage";
import { GsmTool } from "@/components/calculators/tools";
import { calculatorPage } from "@content/calculators";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/gsm/");

export default function Page() {
  return (
    <CalculatorPage page={calculatorPage("gsm")}>
      <GsmTool />
    </CalculatorPage>
  );
}
