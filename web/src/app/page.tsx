import type { Metadata } from "next";
import Analytics from "@/components/Analytics";
import SiteNav from "@/components/landing/SiteNav";
import ScrollProgress from "@/components/landing/ScrollProgress";
import HomeHero from "@/components/landing/HomeHero";
import HomeShowcase from "@/components/landing/showcase/HomeShowcase";
import HelpScroll from "@/components/landing/HelpScroll";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import ProductChapters from "@/components/landing/ProductChapters";
import LiveTool from "@/components/landing/LiveTool";
import Pillars from "@/components/landing/Pillars";
import DigitalGrowth from "@/components/landing/DigitalGrowth";
import Specialization from "@/components/landing/Specialization";
import CaseStudy from "@/components/landing/CaseStudy";
import Founder from "@/components/landing/Founder";
import FaqSection from "@/components/landing/FaqSection";
import HomeFinalCta from "@/components/landing/HomeFinalCta";
import SiteFooter from "@/components/landing/SiteFooter";
import MotionRoot from "@/lib/motion/MotionRoot";
import { metadataForPath } from "@/lib/seo";

export const metadata: Metadata = metadataForPath("/");

export default function HomePage() {
  return (
    <div data-motion-page>
      <MotionRoot />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <SiteNav variant="overlay" />
      <main id="main">
        <HomeHero />
        <HomeShowcase />
        <HelpScroll />
        <Pillars />
        <DigitalGrowth />
        <Specialization />
        <ProductChapters />
        <LiveTool />
        <CaseStudy />
        <Founder />
        <FaqSection gsap />
        <HomeFinalCta />
      </main>
      <SiteFooter />
      <MobileCtaBar />
      <Analytics />
    </div>
  );
}
