import type { Metadata } from "next";
import CalculatorPage from "@/components/calculators/CalculatorPage";
import { SheetUpsTool } from "@/components/calculators/tools";
import { calculatorPage } from "@content/calculators";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/sheet-ups/");

export default function Page() {
  return (
    <CalculatorPage page={calculatorPage("sheet-ups")}>
      <SheetUpsTool />
    </CalculatorPage>
  );
}
