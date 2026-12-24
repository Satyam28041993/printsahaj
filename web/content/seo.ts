/**
 * Technical SEO copy and the public URL list.
 *
 * Titles and descriptions describe PrintSahaj as a technology, AI and digital
 * solutions company. Printing & packaging is the specialization, not the
 * whole offer. Location lines use only details already public on this site:
 * Sativali, Vasai East on /about, and Mumbai / Thane / Palghar on /terms.
 */

export const SITE_URL = "https://printsahaj.com";

export const OG_IMAGE = {
  url: "/og-printsahaj.png",
  width: 1200,
  height: 630,
  alt: "PrintSahaj — Technology, AI and digital solutions for modern businesses",
} as const;

export interface PageSeo {
  path: string;
  title: string;
  description: string;
}

export interface IndexablePage extends PageSeo {
  /** Date the page last changed for a reader. Goes into sitemap.xml, so move it only for a real change. */
  updated: string;
}

/** Public marketing pages that belong in sitemap.xml. */
export const indexablePages: IndexablePage[] = [
  {
    path: "/",
    title: "PrintSahaj | Websites, CRM, ERP, AI & Print Tools",
    description:
      "Websites, custom CRM and ERP software, AI automation, and print and packaging tools from PrintSahaj in Vasai East, serving Mumbai, Palghar and all India.",
    updated: "2026-12-24",
  },
  {
    path: "/about/",
    title: "About PrintSahaj | Technology Company in Vasai East",
    description:
      "PrintSahaj is a technology, AI and digital solutions company founded by Satyam Singh, based in Sativali, Vasai East, Maharashtra.",
    updated: "2026-12-24",
  },
  {
    path: "/solutions/",
    title: "Solutions | Websites, CRM, ERP, AI & Automation | PrintSahaj",
    description:
      "PrintSahaj helps growing businesses with websites, custom CRM and ERP software, AI, automation and digital marketing: practical systems for real problems.",
    updated: "2026-12-24",
  },
  {
    path: "/solutions/website-development/",
    title: "Website Development Company in Vasai, Mumbai | PrintSahaj",
    description:
      "Business websites for manufacturers, printers and service companies in Vasai, Mumbai and across India. See websites we built and what goes into them.",
    updated: "2026-12-24",
  },
  {
    path: "/solutions/custom-crm-development/",
    title: "Custom CRM Development Company | PrintSahaj",
    description:
      "Custom CRM software with TradeIndia and IndiaMART leads, follow-ups, quotations and stock. See CRMs we built and try a live demo with sample data.",
    updated: "2026-12-24",
  },
  {
    path: "/solutions/erp-for-printing-packaging/",
    title: "ERP Software for Printing & Packaging | PrintSahaj",
    description:
      "ERP for printing and packaging companies: job cards, plates and dies, production, stock, quality and dispatch in one system. See Flexora, our label ERP.",
    updated: "2026-12-24",
  },
  {
    path: "/solutions/ai-automation/",
    title: "AI & Business Process Automation Services | PrintSahaj",
    description:
      "Automate lead entry, reminders, reports and document work. AI and business process automation services from PrintSahaj, starting with one small task.",
    updated: "2026-12-24",
  },
  {
    path: "/solutions/digital-marketing/",
    title: "SEO & Digital Marketing Company in Vasai | PrintSahaj",
    description:
      "SEO audits, landing pages, tracking and lead follow-up for businesses in Vasai, Mumbai and across India. Honest reporting, no backlink packages.",
    updated: "2026-12-24",
  },
  {
    path: "/products/",
    title: "Products | PrintVerify, Flexora & CRM | PrintSahaj",
    description:
      "PrintSahaj products: PrintVerify for artwork checks, Flexora ERP for flexographic label printers, and CRM for printing and packaging teams.",
    updated: "2026-12-24",
  },
  {
    path: "/products/printverify/",
    title: "PrintVerify: Artwork Verification Software | PrintSahaj",
    description:
      "PrintVerify is a pre-production verification product for checking important artwork and separation information before production.",
    updated: "2026-12-24",
  },
  {
    path: "/products/flexora/",
    title: "Flexora: ERP for Flexo Label Printing | PrintSahaj",
    description:
      "Flexora is ERP software for flexo label printers: orders, job cards, plates and dies, press planning, material rolls, QC and dispatch in one place.",
    updated: "2026-12-24",
  },
  {
    path: "/crm/",
    title: "Custom CRM for Printing & Packaging Teams | PrintSahaj",
    description:
      "Follow a customer from the first call to dispatch — a CRM built for the way printing and packaging teams actually work.",
    updated: "2026-12-24",
  },
  {
    path: "/tools/",
    title: "Printing, Packaging & Business Tools | PrintSahaj",
    description:
      "Practical calculators and utilities for printing, packaging and business workflows, including PrintVerify and the calculator hub.",
    updated: "2026-12-23",
  },
  {
    path: "/tools/artwork-verification/",
    title: "Open PrintVerify: Sign In or Run Locally | PrintSahaj",
    description:
      "Open the PrintVerify online desk with your sign-in, or run it on your own computer. It compares the job sheet, the approved artwork and the plate files.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/",
    title: "Printing & Packaging Calculators | PrintSahaj",
    description:
      "Free printing and packaging calculators for label rate, GSM, sheet ups, gear repeat, corrugated BF, and flexible packaging costing.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/gsm/",
    title: "GSM Calculator: Paper GSM, Ream Weight & Cost | PrintSahaj",
    description:
      "Free GSM calculator for paper and board. Find GSM from a cut sample, or ream weight and cost per sheet from size and GSM, with formula and chart.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/micron-gsm/",
    title: "Micron to GSM Calculator & Chart, GSM to Micron | PrintSahaj",
    description:
      "Convert micron to GSM or GSM to micron for PET, BOPP, CPP, LDPE, HDPE, nylon and foil. Free calculator with formula, density chart and gauge to micron.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/label-rate/",
    title: "Label Rate Calculator: Cost per 1,000 Labels | PrintSahaj",
    description:
      "Free label rate calculator for roll labels. Cost per label and per 1,000 from size, gaps, paper rate per m², ink, varnish and wastage.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/sheet-ups/",
    title: "Sheet Ups Calculator & Demy Paper Size Chart | PrintSahaj",
    description:
      "Count how many ups fit on Demy, Double Demy, Double Crown and other Indian sheet sizes, straight or rotated, with a size chart in inches and mm.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/flexo-repeat/",
    title: "Flexo Repeat Calculator: Teeth to mm, 1/8 CP | PrintSahaj",
    description:
      "Convert gear teeth to flexo repeat length in mm and inches at 1/8 inch circular pitch, with pitch diameter, formula and a teeth-to-repeat chart.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/corrugated-bf/",
    title: "Bursting Strength & BF Calculator, 3-Ply | PrintSahaj",
    description:
      "Bursting factor formula and calculator for 3-ply corrugated board. Get board GSM and estimated bursting strength from liner GSM, flute GSM and BF.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/flexible/",
    title: "Flexible Packaging Cost & GSM Calculators | PrintSahaj",
    description:
      "Laminate GSM, pouch cost, cylinder spread and ink / adhesive consumption for gravure and flexo converters. Formulas and film densities are sourced.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/flexible/structure/",
    title: "Laminate GSM & Yield Calculator | PrintSahaj",
    description:
      "Build a laminate layer by layer. GSM = micron × density, with total GSM, m²/kg, ₹/m² and ₹/kg for flexible packaging structures.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/flexible/cost/",
    title: "Pouch Cost Calculator: 3-Side, Center, Standy | PrintSahaj",
    description:
      "Pouch cost for 3-side seal, center seal or standy pouches: film, conversion, cylinder, zipper, packing and profit. First and repeat orders, GST separate.",
    updated: "2026-12-24",
  },
  {
    path: "/calculators/flexible/cylinder/",
    title: "Cylinder / Plate Cost Spread Calculator | PrintSahaj",
    description:
      "Spread gravure cylinder or flexo plate cost across the first order. Repeat orders do not carry tooling.",
    updated: "2026-12-23",
  },
  {
    path: "/calculators/flexible/ink/",
    title: "Ink & Adhesive Consumption Calculator | PrintSahaj",
    description:
      "Ink and adhesive consumption from area, coverage, dry GSM and solids — dry kg and wet kg for gravure and flexo work.",
    updated: "2026-12-23",
  },
  {
    path: "/calculators/flexible/rates/",
    title: "Flexible Packaging Rate Book | PrintSahaj Calculators",
    description:
      "One rate book for the flexible packaging calculators. Rates you enter stay in this browser and feed the structure, cost, cylinder and ink tools.",
    updated: "2026-12-23",
  },
  {
    path: "/case-studies/",
    title: "PrintVerify Case Studies: Artwork Errors | PrintSahaj",
    description:
      "A missing plate is the easy one. These PrintVerify cases show errors that survive a careful person reading the same files twice.",
    updated: "2026-12-24",
  },
  {
    path: "/insights/",
    title: "Printing & Packaging Guides | PrintSahaj Insights",
    description:
      "Short, practical guides for Indian printers and converters: paper GSM, bursting factor and paper sizes, with formulas, charts and worked examples.",
    updated: "2026-12-24",
  },
  {
    path: "/insights/what-is-gsm-in-paper/",
    title: "GSM in Paper: Full Form, Meaning, Formula & Chart",
    description:
      "GSM full form is grams per square metre. See what paper GSM means, the formula, which GSM suits each print job, and how it changes ream weight.",
    updated: "2026-12-24",
  },
  {
    path: "/insights/bursting-factor-formula/",
    title: "Bursting Strength & Bursting Factor (BF) Formula, Chart",
    description:
      "Bursting factor formula for kraft paper with examples: BF = bursting strength × 1000 ÷ GSM. BF chart, kPa conversion and 3-ply and 5-ply box working.",
    updated: "2026-12-24",
  },
  {
    path: "/insights/paper-sizes-india/",
    title: "Paper Sizes in India: Demy, Crown, Foolscap, A3, A4",
    description:
      "Indian printing paper sizes in inches and mm: Demy, Double Demy, Crown, Royal and Foolscap, with A series, RA and SRA sheets and A4 ups per sheet.",
    updated: "2026-12-24",
  },
  {
    path: "/work/",
    title: "Our Work: Client Websites & CRM Systems | PrintSahaj",
    description:
      "Websites and CRM systems PrintSahaj built for label printers, packaging makers and machinery companies in Vasai and Mumbai, with screens and features.",
    updated: "2026-12-24",
  },
  {
    path: "/contact/",
    title: "Contact PrintSahaj | Websites, CRM, ERP & Automation",
    description:
      "Call, WhatsApp or email PrintSahaj in Sativali, Vasai East, Maharashtra for websites, custom CRM and ERP software, automation and digital marketing.",
    updated: "2026-12-24",
  },
  {
    path: "/privacy/",
    title: "Privacy Policy | PrintSahaj",
    description:
      "How PrintSahaj handles client data isolation and privacy for packaging artwork, business files and project information.",
    updated: "2026-12-24",
  },
  {
    path: "/terms/",
    title: "Terms of Service | PrintSahaj",
    description:
      "Terms of service for PrintSahaj technology, software and digital solutions. Governed by the laws of India, with jurisdiction in Mumbai, Thane and Palghar.",
    updated: "2026-12-23",
  },
  {
    path: "/disclaimer/",
    title: "Decision-Support Disclaimer | PrintSahaj",
    description:
      "PrintSahaj tools support decisions. They surface mismatches and estimates. Final artwork, costing and production sign-off stays with the person who signs.",
    updated: "2026-12-23",
  },
];

export function seoFor(path: string): PageSeo {
  const normalised = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const page = indexablePages.find((item) => item.path === normalised);
  if (!page) {
    throw new Error(`No SEO record for ${normalised}`);
  }
  return page;
}
