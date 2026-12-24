import type { Metadata } from "next";
import CalculatorPage from "@/components/calculators/CalculatorPage";
import { CorrugatedTool } from "@/components/calculators/tools";
import { calculatorPage } from "@content/calculators";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/corrugated-bf/");

export default function Page() {
  return (
    <CalculatorPage page={calculatorPage("corrugated-bf")}>
      <CorrugatedTool />
    </CalculatorPage>
  );
}
