import type { HomeFaqContent } from "./home";

/**
 * Longer copy for /products/, /products/flexora/, /crm/, /work/ and /contact/.
 *
 * Screens are demo screens with sample data. The Flexora feature list
 * describes only what is built in the flexora_erp code (it has no HR module), and the CRM copy only what opens in the live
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
  lead: "Flexora is ERP software shaped around how flexographic label printers actually run. A label job moves through plates, dies, the press and QC before it ships, and Flexora is laid out in that same order.",
  shots: [
    {
      src: "/showcase/hd/flexora-dashboard.webp",
      width: 2000,
      height: 1250,
      alt: "Design preview of the Flexora plant dashboard with open orders, jobs in production, production stages and pending dispatch, filled with sample data",
      caption: "Plant dashboard. Design preview with sample data.",
    },
    {
      src: "/showcase/hd/flexora-flow.webp",
      width: 2000,
      height: 1250,
      alt: "Design preview showing nine stages of a label job from order in to shipping, with the press stage active",
      caption: "One job, stage by stage. Design preview with sample data.",
    },
  ] satisfies PageShot[],
  features: {
    heading: "What Flexora does",
    intro: "These are the parts you can use today, in the order a label job moves through them.",
    items: [
      { title: "Orders and job cards", body: "Enter the customer's PO with its delivery date, then make the job card with material, colours, winding direction and special instructions." },
      { title: "Plates and dies", body: "Each plate and die has a code, rack location, condition, revision and running count, so you know what is ready before the job starts." },
      { title: "Press planning and stages", body: "Jobs are queued by machine and shift, then move from approval and plate to schedule, post-press and dispatch. Setup time, downtime and waste are logged." },
      { title: "Material rolls", body: "Rolls are received, issued to a job and returned as separate entries, so you can compare planned, issued and used metres for each job." },
      { title: "Quality checks", body: "Checks for incoming material, press start-up and final inspection. A failed check is recorded with its reason." },
      { title: "Packing and dispatch", body: "Packing lists by box and roll, and delivery challans that show the dispatched and balance quantity." },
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
        question: "Is the data in these pictures from a real plant?",
        answer: "No. They are design previews with sample data, so some panels differ from the screens in the software. We do not show a client's orders, stock or rates.",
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

export interface WorkProject {
  name: string;
  /** Trade and place, as Satyam gave them on 24 Dec 2026. */
  meta: string;
  body: string;
  points?: string[];
  image: string;
  alt: string;
  /** The client's live site. The whole card opens it in a new tab. */
  url?: string;
  /** What the reader is looking at, where the picture needs explaining. */
  note?: string;
}

/**
 * Clients named here were cleared by Satyam on 24 Dec 2026. Not shown yet:
 * the Applied Techno website and the Inpack CRM, because neither is live.
 * Pictures carry no client logo and no customer data: sample data or blurred.
 * All images are 16:9.
 */
export const workPage = {
  websites: {
    heading: "Client websites",
    intro: "Websites we built for printers, packaging makers and other businesses. Client logos in the pictures are blurred on purpose. Click a website to open it.",
    items: [
      {
        name: "Prakruti Graphic Pvt Ltd (PGPL Group)",
        meta: "Label printing · Vasai East",
        body: "A website for a label printer, with its products, a gallery and a quote request on the first screen.",
        url: "https://pgpltechprint.com/",
        image: "/showcase/web-pgpl-full.webp",
        alt: "PGPL Group website home page for a label printer, built by PrintSahaj",
      },
      {
        name: "Tricil Packaging",
        meta: "Flexible packaging · Vasai East",
        body: "Pouches, rolls, cartons and BOPP films each get their own section, along with machinery and certificates.",
        url: "https://tricil.in/",
        image: "/showcase/web-tricil.webp",
        alt: "Tricil Packaging website home page with the heading Packaging Perfection",
      },
      {
        name: "Shalom Print",
        meta: "Digital printing · Vasai East",
        body: "An online print shop in Hinglish. The customer sees the price for stickers or visiting cards first, then sends the order on WhatsApp.",
        url: "https://shalomprint.printsahaj.com/",
        image: "/showcase/web-shalom.webp",
        alt: "Shalom Print website home page inviting customers to order printing from home on WhatsApp",
      },
      {
        name: "Propack Industries",
        meta: "Flexible packaging · Vasai East",
        body: "A website for a flexible packaging manufacturer, with product pages, a gallery, the production process and a WhatsApp quote button.",
        url: "https://propackind.in/",
        image: "/showcase/web-propack.webp",
        alt: "Propack Industries website home page showing printed pouches and a WhatsApp quote button",
      },
      {
        name: "Ashokraj Industries",
        meta: "Perforated metal · Vasai East",
        body: "A website for a perforated metal manufacturer, arranged by product and by the industries it serves.",
        url: "https://ashokrajindustries.com/",
        image: "/showcase/web-ashokraj.webp",
        alt: "Ashokraj Industries website home page: Precision perforated metal solutions",
      },
      {
        name: "GR8 Offices",
        meta: "Coworking and managed offices · Dadar",
        body: "Visitors pick a workspace type and a city, compare coworking spaces and private offices, and enquire for a shortlist.",
        url: "https://gr8offices.com/",
        image: "/showcase/web-gr8-offices.webp",
        alt: "GR8 Offices website home page with the heading Find your perfect workspace and a search by type and city",
      },
    ] satisfies WorkProject[],
  },
  crms: {
    heading: "CRM systems",
    intro: "CRMs we built, each one shaped around how that team sells. The screens show sample data, or have the client's figures blurred.",
    items: [
      {
        name: "Pactech Machinery",
        meta: "Full CRM with stock · Vasai",
        body: "One system from the first enquiry to material, production and dispatch for a machinery company.",
        points: [
          "Leads from TradeIndia and IndiaMART",
          "Quotations and proforma invoices as PDF",
          "Vendor purchase orders, goods receipt and raw material stock",
          "Production orders, dispatch and field visits",
          "Trading: sales, purchases and party balance",
        ],
        image: "/showcase/crm-pactech-trading.webp",
        alt: "CRM trading screen with sales, purchases, GST and pending payment totals, filled with sample data",
        note: "The Trading module, shown in our demo CRM with sample data.",
      },
      {
        name: "Next Packaging",
        meta: "Sales, service and HR CRM",
        body: "Sales, dispatch, service and HR for a packaging machine team, on the web and on Android.",
        points: [
          "Leads, follow-ups and field visits",
          "Quotation to proforma invoice, sales order and dispatch",
          "Ready stock, spare parts and service tickets",
          "Payment follow-ups",
          "Staff attendance and leave",
        ],
        image: "/showcase/crm-next-packaging.webp",
        alt: "CRM dashboard with total leads, won deals, follow-ups due and an activity table for each employee, filled with sample data",
        note: "Dashboard with sample data.",
      },
      {
        name: "Applied Techno Group",
        meta: "Lead and tender CRM",
        body: "A CRM that keeps regular leads and tenders in one place, with reminders so nothing is left waiting.",
        points: [
          "Kanban board for leads, and a separate list for tenders",
          "Follow-up reminders",
          "Quotations made from the product catalogue",
          "Daily work report for each person",
          "Warning when the same lead is entered twice",
        ],
        image: "/showcase/crm-applied-techno.webp",
        alt: "CRM dashboard with a menu for kanban, tender, follow-ups, analytics, catalogue and quotations; figures are blurred",
        note: "Original dashboard. The client's figures and names are blurred.",
      },
      {
        name: "Lead Track CRM",
        meta: "PrintSahaj product · Basic lead management",
        body: "Enquiries from TradeIndia come in on their own every hour, so nobody has to copy them into a sheet.",
        points: [
          "Automatic lead fetch from TradeIndia",
          "Every lead with its status",
          "Follow-ups and customer list",
          "Analytics and export",
        ],
        image: "/showcase/crm-lead-track.webp",
        alt: "CRM board of TradeIndia leads in new, contacted, proposal and follow-up columns, filled with sample data",
        note: "Platform leads, shown in our demo CRM with sample data.",
      },
    ] satisfies WorkProject[],
    cta: { label: "Try the live CRM demo", href: "/crm/" },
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
