import type { HomeFaqContent } from "./home";

/**
 * Longer copy for /products/, /products/flexora/, /crm/, /work/ and /contact/.
 *
 * Screens are demo screens with sample data. The Flexora copy describes only
 * what those demo screens show, and the CRM copy only what opens in the live
 * demo at /crm/demo/. Add a feature here once it can be seen in one of them.
 */

export interface FeatureItem {
  title: string;
  body: string;
}

export interface FeatureSection {
  heading: string;
  intro: string;
  items: FeatureItem[];
}

export interface PageShot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const crmProduct = {
  name: "PrintSahaj CRM",
  status: "Live",
  positioning:
    "Every enquiry, quote and follow-up for a customer in one window. You can open the demo now, with sample data.",
  href: "/crm/",
};

export const productsPage = {
  choose: {
    heading: "Which one fits your problem?",
    intro: "Start from the thing that goes wrong most often.",
    items: [
      {
        title: "A wrong file reaches the plate stage",
        body: "Look at PrintVerify. It checks the job sheet, the approved artwork and the plate files against each other before a plate is made.",
      },
      {
        title: "Nobody can say where a label job has reached",
        body: "Look at Flexora. It follows a label job from order to dispatch, stage by stage.",
      },
      {
        title: "Enquiries come in and follow-ups get missed",
        body: "Look at the CRM. The enquiry, the quote and the next follow-up stay together for each customer.",
      },
    ],
  } satisfies FeatureSection,
  custom: "None of these fit? We also build custom software around the way your business works.",
};

export const flexoraPage = {
  lead: "Flexora is ERP + HRMS software shaped around how flexographic label printers actually run. A label job moves through plates, dies, the press and QC before it ships, and Flexora is laid out in that same order.",
  shots: [
    {
      src: "/showcase/hd/flexora-dashboard.webp",
      width: 2000,
      height: 1250,
      alt: "Flexora demo dashboard for a label plant: open orders, jobs in production, plates pending, production stage funnel, pending dispatch and low stock alerts",
      caption: "Plant dashboard. Demo screen with sample data.",
    },
    {
      src: "/showcase/hd/flexora-flow.webp",
      width: 2000,
      height: 1250,
      alt: "Flexora demo screen showing nine stages of a label job from order in to shipping, with the press stage active",
      caption: "One job, stage by stage. Demo screen with sample data.",
    },
  ] satisfies PageShot[],
  features: {
    heading: "What the demo screens show",
    intro: "These are the parts of a label plant you can follow in the Flexora demo screens above.",
    items: [
      { title: "Orders and jobs", body: "Open orders and the jobs in production, counted on one dashboard." },
      { title: "Plates and dies", body: "Pre-press and tooling sit before the press stage, so a pending plate is visible early." },
      { title: "Production stages", body: "Pre-press, plates and dies, press, post-press, QC hold and ready to ship, with the jobs at each stage." },
      { title: "Quality", body: "QC rejections grouped by reason, such as colour mismatch, register or barcode scan fail." },
      { title: "Materials and stores", body: "Low stock alerts for film, adhesive and ink that have dropped below the reorder level." },
      { title: "Dispatch", body: "Finished jobs waiting to go out, with roll quantity, promised date and status." },
    ],
  } satisfies FeatureSection,
  faq: {
    heading: "Questions about Flexora",
    items: [
      {
        question: "Who is Flexora for?",
        answer: "Flexographic label printers. The stages, screens and words follow a label job, from the order to the finished rolls.",
      },
      {
        question: "Does Flexora include HR?",
        answer: "Flexora is an ERP + HRMS product, so it is meant to cover the plant and its people together. Ask us to walk you through the HR side for your team.",
      },
      {
        question: "Is the data in these pictures from a real plant?",
        answer: "No. The screens use sample data. We do not show a client's orders, stock or rates.",
      },
      {
        question: "How do I see it?",
        answer: "Send us a WhatsApp message or an email about how your plant runs today and ask for a walkthrough.",
      },
    ],
  } satisfies HomeFaqContent,
};

export const crmPage = {
  features: {
    heading: "What you can open in the demo",
    intro: "The live demo is the real CRM filled with sample data. Sign in with one tap and try these.",
    items: [
      { title: "Leads", body: "Platform, digital, field and direct leads, each in its own list." },
      { title: "Follow-ups and visits", body: "What is due today, what is overdue, and the customer visits your team has logged." },
      { title: "Quotations", body: "Make a quotation, then take it forward to a proforma invoice, sales order, delivery challan or tax invoice." },
      { title: "Catalogue and stock", body: "Your products and what is in stock, next to the quote you are making." },
      { title: "Team activity", body: "Leads, calls, quotes, notes and visits for each person, by day, month or date range." },
      { title: "Separate logins", body: "Admin, sales, purchase, production and service each open their own view." },
    ],
  } satisfies FeatureSection,
  shot: {
    src: "/showcase/hd/crm-pipeline.webp",
    width: 2000,
    height: 1250,
    alt: "PrintSahaj CRM enquiry pipeline with sample enquiries for labels, pouches and sleeves in enquiry, quote sent and follow-up columns",
    caption: "Enquiry, quote and follow-up side by side. Design preview with sample data.",
  } satisfies PageShot,
  faq: {
    heading: "Questions about the CRM",
    items: [
      {
        question: "Can I try the CRM before talking to anyone?",
        answer: "Yes. Open the live demo from this page and use the one-tap login. It has sample data only, and nothing you change is saved.",
      },
      {
        question: "Is it only for printing and packaging companies?",
        answer: "It is built for the way printing and packaging teams work. If your business sells through enquiries, quotes and follow-ups, tell us how you work and we will say honestly whether it fits.",
      },
      {
        question: "Can it be changed for our process?",
        answer: "Yes. We build custom CRM software too, so your stages and documents can be part of the discussion from the start.",
      },
      {
        question: "What does it cost?",
        answer: "It depends on your team and what you need changed. Send us a short note and we will reply with the next step.",
      },
    ],
  } satisfies HomeFaqContent,
};

export const workPage = {
  websites: {
    heading: "Client websites",
    intro: "Websites we built for printing, packaging and industrial companies. Logos and contact details in the pictures are blurred on purpose.",
    items: [
      {
        name: "PGPL Group",
        site: "pgpltechprint.com",
        trade: "Label printing",
        body: "A website for a label printer, with its products, a gallery and a quote request that is easy to reach from the first screen.",
        shot: { src: "/showcase/web-pgpl-full.webp", width: 1200, height: 676, position: "top", alt: "PGPL Group website (pgpltechprint.com), home page built by PrintSahaj" },
      },
      {
        name: "Ashokraj Industries",
        site: "ashokrajindustries.com",
        trade: "Perforated metal",
        body: "A website for a perforated metal manufacturer, arranged by product and by the industries it serves, with a quote request on the first screen.",
        shot: { src: "/showcase/web-ashokraj.webp", width: 1200, height: 750, position: "top", alt: "Ashokraj Industries website home page: Precision perforated metal solutions" },
      },
      {
        name: "Tricil Packaging",
        site: "tricil.in",
        trade: "Flexible packaging",
        body: "A website for a maker of BOPP films, pouches, rolls and cartons. On a phone, the products and the quote button come first.",
        shot: { src: "/showcase/web-tricil-mobile.webp", width: 520, height: 1125, position: "50% 15%", alt: "Tricil Packaging website on a phone: Packaging Perfection, with buttons for products and a quote" },
      },
    ],
  },
  products: {
    heading: "Our own products",
    intro: "Software we design and build ourselves.",
  },
  caseStudies: { label: "Read the PrintVerify case studies", href: "/case-studies/" },
};

export const contactPage = {
  note: "A short note is enough: what you are trying to improve, how the work happens today, and whether you think the answer is software, automation, marketing, or something else.",
  labels: { phone: "Phone", whatsapp: "WhatsApp", email: "Email", address: "Address" },
  whatsappAction: "Send a message",
  mapAction: "Open in Google Maps",
  include: {
    heading: "What to write",
    intro: "These three things help us give you a useful first reply.",
    items: [
      { title: "The problem", body: "What goes wrong today, or what takes too long." },
      { title: "How it works now", body: "Excel, WhatsApp, a register or other software, and who uses it." },
      { title: "What you want to see", body: "A website, a CRM demo, Flexora, PrintVerify, or just some advice." },
    ],
  } satisfies FeatureSection,
};
