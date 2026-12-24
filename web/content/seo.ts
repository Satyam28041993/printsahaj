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

/** Public marketing pages that belong in sitemap.xml. */
export const indexablePages: PageSeo[] = [
  {
    path: "/",
    title: "PrintSahaj — Technology, AI & Digital Solutions for Modern Businesses",
    description:
      "Website development, custom CRM and ERP software, AI and automation, and print and packaging tools from PrintSahaj in Vasai East. Serving Mumbai, Vasai-Virar, Palghar and India.",
  },
  {
    path: "/about/",
    title: "About PrintSahaj | Technology, AI & Digital Solutions in Vasai East",
    description:
      "PrintSahaj is a technology, AI and digital solutions company founded by Satyam Singh, based in Sativali, Vasai East, Maharashtra.",
  },
  {
    path: "/solutions/",
    title: "Solutions | Websites, CRM, ERP, AI & Automation | PrintSahaj",
    description:
      "PrintSahaj helps growing businesses with websites, custom CRM and ERP software, AI, automation and Digital Growth & Marketing — practical systems for real problems.",
  },
  {
    path: "/products/",
    title: "Products | PrintVerify, Flexora & CRM | PrintSahaj",
    description:
      "PrintSahaj products: PrintVerify for artwork checks, Flexora ERP + HRMS for flexographic labels, and CRM for printing and packaging teams.",
  },
  {
    path: "/products/printverify/",
    title: "PrintVerify | Artwork Verification for Print & Packaging | PrintSahaj",
    description:
      "PrintVerify is a pre-production verification product for checking important artwork and separation information before production.",
  },
  {
    path: "/products/flexora/",
    title: "Flexora | ERP + HRMS for Flexographic Label Printing | PrintSahaj",
    description:
      "Flexora is an ERP + HRMS platform designed for flexographic label printing workflows.",
  },
  {
    path: "/crm/",
    title: "Custom CRM for Printing & Packaging Teams | PrintSahaj",
    description:
      "Follow a customer from the first call to dispatch — a CRM built for the way printing and packaging teams actually work.",
  },
  {
    path: "/tools/",
    title: "Printing, Packaging & Business Tools | PrintSahaj",
    description:
      "Practical calculators and utilities for printing, packaging and business workflows, including PrintVerify and the calculator hub.",
  },
  {
    path: "/tools/artwork-verification/",
    title: "PrintVerify Tool | Job Sheet, Artwork & Plate Check | PrintSahaj",
    description:
      "This tool holds the job sheet, the approved artwork, and the plate files together and shows a person where they do not match. The sign-off stays with the person who signs.",
  },
  {
    path: "/calculators/",
    title: "Printing & Packaging Calculators | PrintSahaj",
    description:
      "Free printing and packaging calculators for label rate, GSM, sheet ups, gear repeat, corrugated BF, and flexible packaging costing.",
  },
  {
    path: "/calculators/gsm/",
    title: "GSM Calculator: Paper GSM, Ream Weight & Cost | PrintSahaj",
    description:
      "Free GSM calculator for paper and board. Find GSM from a cut sample, or ream weight and cost per sheet from size and GSM, with formula and chart.",
  },
  {
    path: "/calculators/label-rate/",
    title: "Label Rate Calculator: Cost per 1,000 Labels | PrintSahaj",
    description:
      "Free label rate calculator for roll labels. Cost per label and per 1,000 from size, gaps, paper rate per m², ink, varnish and wastage.",
  },
  {
    path: "/calculators/sheet-ups/",
    title: "Sheet Ups Calculator & Demy Paper Size Chart | PrintSahaj",
    description:
      "Count how many ups fit on Demy, Double Demy, Double Crown and other Indian sheet sizes, straight or rotated, with a size chart in inches and mm.",
  },
  {
    path: "/calculators/flexo-repeat/",
    title: "Flexo Repeat Calculator: Teeth to mm, 1/8 CP | PrintSahaj",
    description:
      "Convert gear teeth to flexo repeat length in mm and inches at 1/8 inch circular pitch, with pitch diameter, formula and a teeth-to-repeat chart.",
  },
  {
    path: "/calculators/corrugated-bf/",
    title: "Bursting Strength & BF Calculator, 3-Ply | PrintSahaj",
    description:
      "Bursting factor formula and calculator for 3-ply corrugated board. Get board GSM and estimated bursting strength from liner GSM, flute GSM and BF.",
  },
  {
    path: "/calculators/flexible/",
    title: "Flexible Packaging Calculators | GSM, Cost, Cylinder & Ink | PrintSahaj",
    description:
      "Laminate GSM, pouch cost, cylinder spread and ink / adhesive consumption for gravure and flexo converters. Formulas and film densities are sourced.",
  },
  {
    path: "/calculators/flexible/structure/",
    title: "Structure / GSM / Yield Calculator | Flexible Packaging | PrintSahaj",
    description:
      "Build a laminate layer by layer. GSM = micron × density, with total GSM, m²/kg, ₹/m² and ₹/kg for flexible packaging structures.",
  },
  {
    path: "/calculators/flexible/cost/",
    title: "Pouch Cost Calculator | 3-Side, Center Seal & Standy | PrintSahaj",
    description:
      "Pouch cost for 3-side seal, center seal or standy pouches — film, conversion, cylinder, zipper, packing and profit. First order and repeat order separately, GST separately.",
  },
  {
    path: "/calculators/flexible/cylinder/",
    title: "Cylinder / Plate Cost Spread Calculator | PrintSahaj",
    description:
      "Spread gravure cylinder or flexo plate cost across the first order. Repeat orders do not carry tooling.",
  },
  {
    path: "/calculators/flexible/ink/",
    title: "Ink & Adhesive Consumption Calculator | PrintSahaj",
    description:
      "Ink and adhesive consumption from area, coverage, dry GSM and solids — dry kg and wet kg for gravure and flexo work.",
  },
  {
    path: "/calculators/flexible/rates/",
    title: "Flexible Packaging Rate Book | PrintSahaj Calculators",
    description:
      "One rate book for the flexible packaging calculators. Rates you enter stay in this browser and feed the structure, cost, cylinder and ink tools.",
  },
  {
    path: "/case-studies/",
    title: "PrintVerify Case Studies | Artwork & Plate Errors | PrintSahaj",
    description:
      "A missing plate is the easy one. These PrintVerify cases show errors that survive a careful person reading the same files twice.",
  },
  {
    path: "/work/",
    title: "Work | Products, Systems & Digital Projects | PrintSahaj",
    description:
      "A selection of products, systems and digital work built around practical business problems.",
  },
  {
    path: "/contact/",
    title: "Start a Project | Websites, CRM, ERP & Automation | PrintSahaj",
    description:
      "Tell us what you are trying to improve. PrintSahaj builds websites, custom CRM and ERP software, automation and Digital Growth & Marketing systems.",
  },
  {
    path: "/privacy/",
    title: "Privacy Policy | PrintSahaj",
    description:
      "How PrintSahaj handles client data isolation and privacy for packaging artwork, business files and project information.",
  },
  {
    path: "/terms/",
    title: "Terms of Service | PrintSahaj",
    description:
      "Terms of service for PrintSahaj technology, software and digital solutions. Governed by the laws of India, with jurisdiction in Mumbai, Thane and Palghar.",
  },
  {
    path: "/disclaimer/",
    title: "Decision-Support Disclaimer | PrintSahaj",
    description:
      "PrintSahaj tools support decisions. They surface mismatches and estimates. Final artwork, costing and production sign-off stays with the person who signs.",
  },
];

/** Live, but empty until the first article is published. */
export const insightsSeo: PageSeo = {
  path: "/insights/",
  title: "Insights | PrintSahaj",
  description:
    "Notes and writing from PrintSahaj will appear here when there is something worth publishing.",
};

export function seoFor(path: string): PageSeo {
  const normalised = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  const page = indexablePages.find((item) => item.path === normalised);
  if (!page) {
    throw new Error(`No SEO record for ${normalised}`);
  }
  return page;
}
