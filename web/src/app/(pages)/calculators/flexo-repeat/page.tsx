import type { Metadata } from "next";
import CalculatorPage from "@/components/calculators/CalculatorPage";
import { FlexoRepeatTool } from "@/components/calculators/tools";
import { calculatorPage } from "@content/calculators";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/calculators/flexo-repeat/");

export default function Page() {
  return (
    <CalculatorPage page={calculatorPage("flexo-repeat")}>
      <FlexoRepeatTool />
    </CalculatorPage>
  );
}
