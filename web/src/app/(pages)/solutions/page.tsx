import type { Metadata } from "next";
import SolutionsApproach from "@/components/solutions/SolutionsApproach";
import SolutionsAreas from "@/components/solutions/SolutionsAreas";
import SolutionsClose from "@/components/solutions/SolutionsClose";
import SolutionsFaq from "@/components/solutions/SolutionsFaq";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsIndustries from "@/components/solutions/SolutionsIndustries";
import SolutionsPrinciples from "@/components/solutions/SolutionsPrinciples";
import SolutionsPrint from "@/components/solutions/SolutionsPrint";
import SolutionsProblem from "@/components/solutions/SolutionsProblem";
import SolutionsStartSmall from "@/components/solutions/SolutionsStartSmall";
import SolutionsTrust from "@/components/solutions/SolutionsTrust";
import { metadataForPath } from "@/lib/seo";
import "../../solutions.css";

export const metadata: Metadata = metadataForPath("/solutions/");

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionsProblem />
      <SolutionsApproach />
      <SolutionsAreas />
      <SolutionsTrust />
      <SolutionsIndustries />
      <SolutionsPrint />
      <SolutionsStartSmall />
      <SolutionsPrinciples />
      <SolutionsFaq />
      <SolutionsClose />
    </>
  );
}
