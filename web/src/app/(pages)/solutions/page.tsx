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
import ServiceLinks from "@/components/ServiceLinks";
import { servicesSection } from "@content/services";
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
      <ServiceLinks intro={servicesSection.intro} className="mx-auto w-full max-w-4xl px-5 py-20 sm:px-8" />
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
