import type { HomeFaqContent } from "./home";
import { workPage, type FeatureItem, type WorkProject } from "./productPages";

/**
 * One page per service under /solutions/<slug>/. Each page answers one search:
 * what we build, how it goes, what we have already built, and common questions.
 *
 * Say only what the Work page, the products or /solutions already show. No
 * prices, no delivery dates, no result claims.
 */

export interface Service {
  slug: string;
  /** Short name for menus, footer and breadcrumbs. */
  name: string;
  /** One line for the card on /solutions. */
  summary: string;
  heading: string;
  lead: string;
  fit: { heading: string; items: string[] };
  build: { heading: string; intro: string; items: FeatureItem[] };
  proof: { heading: string; intro: string; items: WorkProject[] };
  link: { label: string; href: string };
  faq: HomeFaqContent;
}

const websites = workPage.websites.items;
const crms = workPage.crms.items;

function pick(items: WorkProject[], names: string[]): WorkProject[] {
  return names.map((name) => {
    const item = items.find((project) => project.name === name);
    if (!item) throw new Error(`No project called ${name} on the Work page`);
    return item;
  });
}

const flexora: WorkProject = {
  name: "Flexora",
  meta: "PrintSahaj product · Flexographic label printing",
  body: "Our own ERP for label printers. It follows a job from the order through plates, press and QC to dispatch.",
  image: "/showcase/hd/flexora-dashboard.webp",
  alt: "Design preview of the Flexora dashboard for a label plant, with orders, production stages and dispatch, filled with sample data",
  note: "Design preview with sample data.",
};

/** The same four steps on every service page, in the words of /solutions. */
export const serviceSteps = {
  heading: "How we work",
  items: [
    { title: "Understand", body: "We look at how the work happens today and what takes too much time." },
    { title: "Find", body: "We find the real problem. Sometimes it is a manual task, sometimes it is scattered information." },
    { title: "Simplify", body: "We suggest the easiest fix, even if that is a tool you already have." },
    { title: "Build", body: "If something needs to be built, we build it around the way your team works." },
  ] satisfies FeatureItem[],
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website development",
    summary: "Business websites that explain what you make and bring the enquiry to you.",
    heading: "Website development for businesses in Vasai and Mumbai",
    lead: "We are based in Vasai East and build websites for manufacturers, printers and service businesses. A buyer should understand what you make, trust that you can make it, and reach you in one tap.",
    fit: {
      heading: "This is for you if",
      items: [
        "Your website is old, slow or hard to use on a phone.",
        "Buyers ask for a catalogue on WhatsApp because the website does not show your products.",
        "You have no website yet and depend on marketplaces for enquiries.",
      ],
    },
    build: {
      heading: "What goes into the website",
      intro: "We choose the parts your business needs. Not every website needs all of them.",
      items: [
        { title: "Product pages", body: "Each product or service on its own page, so people and Google can both find it." },
        { title: "Enquiry on every page", body: "WhatsApp, call and quote buttons where the buyer is already looking." },
        { title: "Made for phones", body: "Pages are laid out for a small screen first and checked on both phone and desktop." },
        { title: "Search basics", body: "Titles, descriptions, sitemap and page structure done properly from the first day." },
        { title: "Calculators and tools", body: "A price or size calculator can sit on the site when it helps the buyer decide." },
        { title: "Connected to your CRM", body: "Website enquiries can go into a CRM, so nobody has to copy them by hand." },
      ],
    },
    proof: {
      heading: "Websites we have built",
      intro: "Client logos in the pictures are blurred on purpose.",
      items: pick(websites, ["Tricil Packaging", "Shalom Print", "Ashokraj Industries", "GR8 Offices"]),
    },
    link: { label: "See all our work", href: "/work/" },
    faq: {
      heading: "Questions about websites",
      items: [
        {
          question: "How much does a website cost?",
          answer: "It depends on the number of pages, the content you already have, and whether you need extras such as a calculator or CRM connection. Tell us what you need and we will give you a clear quote.",
        },
        {
          question: "Do you only work with companies in Vasai?",
          answer: "No. We are in Vasai East and also work with businesses in Mumbai, Palghar and the rest of India. Most of the work can be done over calls and WhatsApp.",
        },
        {
          question: "Can you improve the website I already have?",
          answer: "Yes. If the current site is a good base, improving it can be better than starting again. We look at it first and tell you which one makes sense.",
        },
        {
          question: "Will my website come first on Google?",
          answer: "Nobody can honestly promise that. We build the pages so Google can read them, and give each product a page of its own. Ranking also depends on your competition, your content and time.",
        },
      ],
    },
  },
  {
    slug: "custom-crm-development",
    name: "Custom CRM development",
    summary: "Leads, quotations and follow-ups in one place, shaped around how your team sells.",
    heading: "Custom CRM development for sales teams",
    lead: "When leads sit in WhatsApp, email and Excel, some of them are forgotten. We build CRMs that keep the enquiry, the quotation and the next follow-up together, in the steps your team already uses.",
    fit: {
      heading: "This is for you if",
      items: [
        "TradeIndia or IndiaMART leads are copied into a sheet by hand.",
        "You have to ask each salesperson for an update.",
        "Quotations are made in Word or Excel and are hard to find later.",
      ],
    },
    build: {
      heading: "What a CRM from us can do",
      intro: "All of these are already part of CRMs we have built.",
      items: [
        { title: "Lead capture", body: "Leads from TradeIndia and IndiaMART come in on their own, next to calls, visits and website enquiries." },
        { title: "Follow-up reminders", body: "Everyone sees what is due today and what is overdue." },
        { title: "Quotation to invoice", body: "One quotation goes forward to a proforma invoice, sales order and dispatch." },
        { title: "Field visits", body: "The team logs customer visits from the phone." },
        { title: "Stock and purchase", body: "Vendor orders, goods receipt and raw material, for companies that need more than sales." },
        { title: "Reports for the owner", body: "Leads, calls, quotes and won deals for each person, without asking anyone." },
      ],
    },
    proof: {
      heading: "CRMs we have built",
      intro: "The screens show sample data, or have the client's figures blurred.",
      items: pick(crms, ["Pactech Machinery", "Next Packaging", "Applied Techno Group", "Lead Track CRM"]),
    },
    link: { label: "Try the live CRM demo", href: "/crm/" },
    faq: {
      heading: "Questions about custom CRM",
      items: [
        {
          question: "Should I buy a ready CRM or get a custom one?",
          answer: "If a ready CRM fits the way you sell, use it. A custom CRM makes sense when your quotations, stock or approval steps do not fit into a ready one and your team keeps going back to Excel.",
        },
        {
          question: "Can leads from IndiaMART and TradeIndia come in automatically?",
          answer: "Yes. We have built CRMs that fetch leads from both. TradeIndia needs its API details and IndiaMART needs its Pull API key, both from your own seller account. New leads are then checked every hour.",
        },
        {
          question: "Does it work on a phone?",
          answer: "Yes. Our CRMs open in a browser on a computer or a phone, and we have also made Android apps for client teams.",
        },
        {
          question: "Can you bring in our old data?",
          answer: "Usually, if it is in Excel or can be exported from the old software. We check a sample first and tell you what can be moved.",
        },
      ],
    },
  },
  {
    slug: "erp-for-printing-packaging",
    name: "ERP for printing",
    summary: "Orders, production, stock and dispatch in one system for printing and packaging plants.",
    heading: "ERP software for printing and packaging companies",
    lead: "A print job passes through many hands before it ships. We build ERP software that follows the job, so you can see where it is, what it is waiting for and what goes out today.",
    fit: {
      heading: "This is for you if",
      items: [
        "You walk to the shop floor to find out where a job has reached.",
        "Material shortages are noticed only when the job is about to start.",
        "Job cards, plates and stock are each kept in a different register.",
      ],
    },
    build: {
      heading: "What the ERP can cover",
      intro: "Start with the part that hurts most and add the rest later.",
      items: [
        { title: "Orders and job cards", body: "The confirmed order becomes a job card with the product details already filled in." },
        { title: "Plates, dies and tooling", body: "Know which plate or die a job needs and whether it is ready." },
        { title: "Production planning", body: "Which job runs next, and at which stage each running job is." },
        { title: "Material and stock", body: "Receipts and issues are recorded as entries, so the balance can always be explained." },
        { title: "Quality checks", body: "QC results stay with the job, not in a separate file." },
        { title: "Packing and dispatch", body: "See finished goods that are ready and what is still pending." },
      ],
    },
    proof: {
      heading: "What we have built",
      intro: "Flexora is our own ERP. Pactech Machinery uses a CRM with stock and production built in.",
      items: [flexora, ...pick(crms, ["Pactech Machinery"])],
    },
    link: { label: "See Flexora", href: "/products/flexora/" },
    faq: {
      heading: "Questions about ERP",
      items: [
        {
          question: "Is Flexora only for label printing?",
          answer: "Flexora is designed for flexographic label printing. For offset, flexible packaging or other work, tell us how your plant runs and we will say whether to adapt it or build something separate.",
        },
        {
          question: "What is the difference between a CRM and an ERP?",
          answer: "A CRM looks after the customer until the order is confirmed: enquiry, quotation and follow-up. An ERP takes over after that: job card, material, production, quality and dispatch.",
        },
        {
          question: "Do we have to change everything at once?",
          answer: "No. It is better to start with one part, such as job cards or stock, and add the next one when the team is comfortable.",
        },
        {
          question: "What does it cost?",
          answer: "It depends on which parts you need and how many people will use it. Talk to us about your plant and we will give you a quote for the first step.",
        },
      ],
    },
  },
  {
    slug: "ai-automation",
    name: "AI & automation",
    summary: "Reports, reminders and data entry that happen without someone doing them by hand.",
    heading: "AI and business process automation services",
    lead: "If your team does the same task every day, a computer can probably do most of it. We automate the repeated work and use AI only where it saves real time.",
    fit: {
      heading: "This is for you if",
      items: [
        "The same information is typed in three places.",
        "A daily or weekly report takes someone two hours.",
        "Follow-ups and approvals depend on one person remembering them.",
      ],
    },
    build: {
      heading: "What can be automated",
      intro: "Good first projects are small, repeated every day and easy to check.",
      items: [
        { title: "Lead entry", body: "Enquiries from marketplaces and your website go straight into one list." },
        { title: "Reminders and approvals", body: "The right person gets the reminder, and you can see what is still waiting." },
        { title: "Reports", body: "Daily numbers are ready when you open the screen." },
        { title: "Documents", body: "AI can read a document, pull out the details and prepare a first draft for a person to check." },
        { title: "Calculations", body: "Costing that lives in one person's Excel file becomes a tool the whole team can use." },
        { title: "Checking", body: "Software compares two versions of a file and points to the differences." },
      ],
    },
    proof: {
      heading: "Automation we have built",
      intro: "Two examples from our CRM work.",
      items: pick(crms, ["Lead Track CRM", "Applied Techno Group"]),
    },
    link: { label: "Try our free calculators", href: "/calculators/" },
    faq: {
      heading: "Questions about automation",
      items: [
        {
          question: "Do I need AI, or is simple automation enough?",
          answer: "Often simple automation is enough. AI helps when the input is messy, such as emails, scanned documents or long text. We suggest the simpler option when it does the job.",
        },
        {
          question: "What if I don't know what to automate?",
          answer: "Tell us what your team repeats every day or what keeps getting delayed. We will help you pick one task to start with.",
        },
        {
          question: "Will it work with the tools we already use?",
          answer: "In many cases, yes. If a tool allows data to be connected or exported, we would rather work with it than replace it.",
        },
        {
          question: "Can AI make mistakes with our data?",
          answer: "Yes, it can. That is why we keep a person in the loop for anything that goes to a customer or affects money.",
        },
      ],
    },
  },
  {
    slug: "digital-marketing",
    name: "SEO & digital marketing",
    summary: "Search, landing pages and lead tracking connected to your follow-up.",
    heading: "SEO and digital marketing that ends in a follow-up",
    lead: "Traffic alone does not bring orders. We connect the search page, the landing page, the enquiry and the follow-up, so you can see which effort brought which lead.",
    fit: {
      heading: "This is for you if",
      items: [
        "People cannot find you on Google unless they type your company name.",
        "You get enquiries but cannot say where they came from.",
        "Leads arrive, but nobody calls them back in time.",
      ],
    },
    build: {
      heading: "What we work on",
      intro: "We usually start with your website and tracking, because every other step depends on them.",
      items: [
        { title: "SEO audit and fixes", body: "We check every page for the problems that stop Google from reading or ranking it, then fix them in order." },
        { title: "Pages for real searches", body: "A page for each product, service or question your buyers actually search for." },
        { title: "Landing pages", body: "One page for one offer, with one clear way to enquire." },
        { title: "Tracking", body: "Search Console and Analytics set up so you can see visits and enquiries." },
        { title: "Content and branding", body: "Text and visuals that explain your work in the words your customers use." },
        { title: "CRM connection", body: "Each lead goes to a person with a follow-up date." },
      ],
    },
    proof: {
      heading: "Websites we have built",
      intro: "The base of the work is a website that is easy to find and easy to enquire from.",
      items: pick(websites, ["Shalom Print", "Propack Industries"]),
    },
    link: { label: "See all our work", href: "/work/" },
    faq: {
      heading: "Questions about marketing",
      items: [
        {
          question: "How long does SEO take?",
          answer: "Google needs time to read and trust changes, so think in months, not days. Fixing technical problems is quick. Ranking for a competitive search takes longer.",
        },
        {
          question: "Do you sell backlink packages?",
          answer: "No. Bulk links can harm a site. We prefer real listings, client and partner mentions, and pages that are worth linking to.",
        },
        {
          question: "Should I do ads or SEO?",
          answer: "Ads can bring visits as soon as they start and stop when you stop paying. SEO is slower but keeps working. The right mix depends on how soon you need leads.",
        },
        {
          question: "Do you guarantee leads or rankings?",
          answer: "No. We can promise the work, clear tracking and honest reporting, not a position on Google.",
        },
      ],
    },
  },
];

export const servicesSection = {
  heading: "Our services",
  intro: "Pick the one closest to your problem.",
};

export function servicePath(slug: string): string {
  return `/solutions/${slug}/`;
}
