import { SHEET_SIZES } from "../src/lib/printCalc";

/**
 * Guides under /insights/<slug>/. Worked numbers are checked in
 * src/lib/printCalc.test.ts and insights.test.ts. Every outside fact names its source.
 * Each guide needs its own record in content/seo.ts.
 */

export interface ArticleLink {
  label: string;
  href: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  formulas?: string[];
  list?: string[];
  table?: { columns: string[]; rows: string[][] };
  /** Shown under the table or list, for limits and rounding. */
  note?: string;
}

export interface Article {
  slug: string;
  heading: string;
  summary: string;
  /** The direct answer, first thing on the page. */
  answer: string;
  published: string;
  sections: ArticleSection[];
  calculator: ArticleLink & { text: string };
  faq: { question: string; answer: string }[];
  sources: ArticleLink[];
}

export const insightsPage = {
  title: "Printing & Packaging Guides",
  description:
    "Short guides for printers and converters: what the numbers on a paper quote mean, the formula behind them, and a worked example you can check.",
};

/** Bursting strength in kg/cm² from GSM and BF. */
export const burstingStrength = (gsm: number, bf: number): number => (gsm * bf) / 1000;

const BF_COLUMNS = [16, 18, 20, 22, 24, 28];

const TRADE_SIZES: [string, number, number][] = [
  ["Demy", 18, 23],
  ["Double Demy", 23, 36],
  ["Crown", 15, 20],
  ["Double Crown", 20, 30],
  ["Quad Crown", 30, 40],
  ["Royal", 20, 26],
  ["Double Royal", 26, 40],
  ["Double Foolscap", 17, 27],
  ["Imperial", 22, 30],
];

const mm = (inches: number) => Math.round(inches * 25.4);

const A_SERIES: [string, number, number][] = [
  ["A0", 841, 1189],
  ["A1", 594, 841],
  ["A2", 420, 594],
  ["A3", 297, 420],
  ["A4", 210, 297],
  ["A5", 148, 210],
  ["A6", 105, 148],
];

const unnamed = SHEET_SIZES.filter((size) => !size.name).map((size) => size.inches);

export const articles: Article[] = [
  {
    slug: "what-is-gsm-in-paper",
    heading: "What is GSM in Paper? Meaning, Formula and Chart",
    summary: "What paper GSM means, how to calculate it, and which GSM suits which print job.",
    answer:
      "GSM stands for grams per square metre. It is the weight of one square metre of a paper or board. An 80 GSM paper weighs 80 grams per square metre, and a 300 GSM board weighs 300 grams.",
    published: "2026-12-24",
    sections: [
      {
        heading: "What GSM tells you",
        paragraphs: [
          "GSM measures weight, not thickness. A higher GSM usually feels heavier and stiffer, but two papers of the same GSM can differ in thickness, because one is pressed denser than the other.",
          "It matters in a quotation because paper is bought by the kilogram and used by the sheet. The GSM is what connects the two.",
        ],
      },
      {
        heading: "How to calculate GSM",
        paragraphs: ["Cut a piece with a scale, weigh it on a gram balance, and use the first formula. If you know the ream weight, use the second."],
        formulas: [
          "GSM = Weight (g) × 10,000 ÷ (Length cm × Width cm)",
          "GSM = Weight of 500 sheets (kg) × 3100 ÷ (Length in × Width in)",
        ],
        list: [
          "A 10 × 10 cm piece weighs 3 g: 3 × 10,000 ÷ 100 = 300 GSM.",
          "One A4 sheet is one sixteenth of a square metre, so an 80 GSM A4 sheet weighs about 5 g.",
        ],
        note: "One small piece gives a rough figure. Weigh several pieces together and divide, and the answer gets steadier. Paper also takes up moisture from the air, so its weight moves a little with the weather.",
      },
      {
        heading: "Which GSM for which job",
        paragraphs: ["These are common starting points from published printers' guides. The right choice still depends on the paper, the press and the finishing."],
        table: {
          columns: ["GSM", "Typical use"],
          rows: [
            ["About 75–80", "Office and copier paper"],
            ["80–100", "Letterheads, forms, inserts"],
            ["110–150", "Flyers, leaflets, booklet pages"],
            ["160–200", "Posters, menus, booklet covers"],
            ["250–300", "Invitations, postcards, certificates"],
            ["350–400", "Visiting cards, greeting cards"],
          ],
        },
      },
      {
        heading: "How GSM changes your paper cost",
        paragraphs: [
          "Take a 23 × 36 inch sheet. A 500-sheet ream weighs 21.37 kg at 80 GSM and 24.04 kg at 90 GSM. That is 2.67 kg more paper to pay for on every ream, for the same number of sheets.",
          "So when two quotations differ, check that both used the same GSM before you compare the rates.",
        ],
      },
    ],
    calculator: {
      label: "GSM Calculator",
      href: "/calculators/gsm/",
      text: "Find GSM from a cut sample, or ream weight and cost per sheet from size and GSM.",
    },
    faq: [
      { question: "What is the full form of GSM in paper?", answer: "GSM is grams per square metre, also written g/m². The technical word for it is grammage." },
      { question: "Is higher GSM paper better?", answer: "Not always. Higher GSM is heavier and often stiffer, but it costs more, adds weight and may crack on a fold if it is not creased. Pick the GSM for the job." },
      { question: "What is the GSM of A4 paper?", answer: "A4 is a size, not a weight, so A4 paper is sold in many GSMs. Office copier paper is commonly 75 or 80 GSM." },
      { question: "Can I convert GSM to thickness?", answer: "Only if you know the density or bulk of that paper. Thickness in microns = GSM ÷ density in g/cm³." },
    ],
    sources: [
      { label: "WTTB, paper GSM guide", href: "https://wttb.co.uk/blog/paper-gsm-guide" },
      { label: "Printerland, guide to GSM", href: "https://www.printerland.co.uk/blog/guide-to-gsm/" },
      { label: "Wikipedia, Grammage", href: "https://en.wikipedia.org/wiki/Grammage" },
    ],
  },
  {
    slug: "bursting-factor-formula",
    heading: "Bursting Factor (BF) and Bursting Strength Formula",
    summary: "How BF, GSM and bursting strength are linked, with a chart and 3-ply and 5-ply examples.",
    answer:
      "Bursting factor (BF) = Bursting strength in kg/cm² × 1000 ÷ GSM. Turn it around to get strength from a paper's BF: Bursting strength = GSM × BF ÷ 1000. A 180 GSM kraft paper of 20 BF bursts at about 3.6 kg/cm².",
    published: "2026-12-24",
    sections: [
      {
        heading: "Bursting strength and bursting factor are different",
        paragraphs: [
          "Bursting strength (BS) is the pressure at which the paper breaks. A heavier paper of the same quality has a higher BS.",
          "Bursting factor (BF) divides that pressure by the GSM. It lets you compare the quality of two papers even when their weights differ. This is why kraft paper is sold by BF.",
        ],
      },
      {
        heading: "The formulas",
        paragraphs: [],
        formulas: [
          "BF = Bursting strength (kg/cm²) × 1000 ÷ GSM",
          "Bursting strength (kg/cm²) = GSM × BF ÷ 1000",
          "1 kg/cm² = 98.07 kPa = 14.22 psi",
        ],
        note: "If your report gives kPa, divide by 98.07 first. A paper that bursts at 353 kPa has a BS of 3.6 kg/cm².",
      },
      {
        heading: "Bursting strength chart by GSM and BF",
        paragraphs: ["Each figure is GSM × BF ÷ 1000, in kg/cm², for one layer of paper."],
        table: {
          columns: ["GSM", ...BF_COLUMNS.map((bf) => `${bf} BF`)],
          rows: [100, 120, 140, 150, 180, 200, 230, 250].map((gsm) => [
            String(gsm),
            ...BF_COLUMNS.map((bf) => burstingStrength(gsm, bf).toFixed(2)),
          ]),
        },
      },
      {
        heading: "Working it out for a corrugated box",
        paragraphs: ["For a cautious figure, add the bursting strength of the flat papers only and leave the flutes out. The wavy flute adds little to bursting strength."],
        list: [
          "3-ply, two 180 GSM liners of 20 BF: 3.6 + 3.6 = 7.2 kg/cm².",
          "5-ply, 180 GSM 20 BF liners outside and a 140 GSM 18 BF paper in the middle: 3.6 + 2.52 + 3.6 = 9.72 kg/cm².",
        ],
        note: "This is an estimate for planning and quoting. A lab test on the finished board gives the figure to put on a certificate.",
      },
      {
        heading: "How it is tested",
        paragraphs: [
          "The sample is clamped over a rubber diaphragm. Hydraulic pressure pushes the diaphragm up until the sample breaks, and the highest pressure is the bursting strength. ISO 2758 covers paper and ISO 2759 covers board, including corrugated.",
          "In India, IS 2771 (Part 1) gives general guidance on bursting strength for corrugated boxes by the weight of the contents and the box size. It says compression and puncture strength are outside its scope and are for the buyer to specify, so do not judge a box that will be stacked on bursting strength alone.",
        ],
      },
    ],
    calculator: {
      label: "Corrugated BF Calculator",
      href: "/calculators/corrugated-bf/",
      text: "Enter liner GSM, flute GSM and BF to get board GSM and estimated bursting strength for 3-ply.",
    },
    faq: [
      { question: "What is the full form of BF in paper?", answer: "BF is bursting factor, also called burst factor. It is bursting strength compared with the weight of the paper." },
      { question: "What is the unit of bursting strength?", answer: "In Indian box factories it is usually kg/cm². Lab reports may use kPa or psi. 1 kg/cm² is 98.07 kPa." },
      { question: "What is the difference between 18 BF and 20 BF paper?", answer: "At the same GSM, 20 BF paper has about 11% more bursting strength. At 150 GSM that is 3.00 kg/cm² against 2.70 kg/cm²." },
      { question: "Is burst index the same as BF?", answer: "It is the same idea in different units. Burst index is kPa divided by GSM. Multiply BF by 0.098 to get it, so 20 BF is about 1.96 kPa·m²/g." },
    ],
    sources: [
      { label: "Presto, how to check bursting factor", href: "https://www.prestogroup.com/blog/how-to-check-bursting-factor-for-paper-and-board/" },
      { label: "IS 2771 (Part 1): 1990, corrugated fibreboard boxes", href: "https://law.resource.org/pub/in/bis/S02/is.2771.1.1990.pdf" },
    ],
  },
  {
    slug: "paper-sizes-india",
    heading: "Paper Sizes in India: Demy, Crown, Royal, Foolscap and A Series",
    summary: "Indian printing sheet sizes in inches and mm, and how many A4 pages each one gives.",
    answer:
      "Indian printers buy sheets in two systems. Traditional sizes go by name and inches, such as Demy (18 × 23) and Double Demy (23 × 36). ISO sizes go by letters and mm, such as A4 (210 × 297) for finished work and SRA1 (640 × 900) for press sheets.",
    published: "2026-12-24",
    sections: [
      {
        heading: "Traditional Indian paper sizes",
        paragraphs: ["The millimetres are the inches converted. Mills round them, and some sell a slightly different sheet under the same name, so confirm the inches when you order."],
        table: {
          columns: ["Name", "Inches", "mm"],
          rows: TRADE_SIZES.map(([name, short, long]) => [name, `${short} × ${long}`, `${mm(short)} × ${mm(long)}`]),
        },
        note: `Demy is also sold as 18 × 22 inches. Common sizes such as ${unnamed.join(", ")} inches have no trade name and are asked for by their inches.`,
      },
      {
        heading: "What the names mean",
        paragraphs: ["Double doubles the shorter side of the sheet, and Quad doubles both sides."],
        list: [
          "Crown 15 × 20 becomes Double Crown 20 × 30, then Quad Crown 30 × 40.",
          "Royal 20 × 26 becomes Double Royal 26 × 40.",
          "Demy 18 × 23 becomes Double Demy 23 × 36.",
        ],
      },
      {
        heading: "A series sizes",
        paragraphs: ["Each A size is the one before it cut in half. These are finished, trimmed sizes."],
        table: {
          columns: ["Size", "mm", "Inches"],
          rows: A_SERIES.map(([name, w, h]) => [name, `${w} × ${h}`, `${(w / 25.4).toFixed(2)} × ${(h / 25.4).toFixed(2)}`]),
        },
      },
      {
        heading: "RA and SRA press sheets",
        paragraphs: ["An A1 poster cannot be printed edge to edge on an A1 sheet. RA and SRA sheets are larger, so there is room for bleed, gripper and trimming."],
        table: {
          columns: ["Size", "mm"],
          rows: [
            ["RA1", "610 × 860"],
            ["RA2", "430 × 610"],
            ["SRA1", "640 × 900"],
            ["SRA2", "450 × 640"],
          ],
        },
      },
      {
        heading: "Which sheet wastes less for A4 work",
        paragraphs: ["The sheet you pick decides how much paper goes in the bin. This is the count for A4 pages with a 10 mm margin on all sides and no gap between pages."],
        table: {
          columns: ["Sheet", "A4 ups", "Sheet used"],
          rows: [
            ["23 × 36 in (Double Demy)", "6", "70.1%"],
            ["25 × 36 in", "8", "86.0%"],
            ["640 × 900 mm (SRA1)", "8", "86.6%"],
          ],
        },
        note: "Bleed and gripper needs differ by press, so check the layout with your own margin before you order paper.",
      },
    ],
    calculator: {
      label: "Sheet Ups Calculator",
      href: "/calculators/sheet-ups/",
      text: "Enter your item size and see how many fit on each Indian sheet size, straight or rotated.",
    },
    faq: [
      { question: "What is Demy paper size in inches?", answer: "Demy is 18 × 23 inches in India, about 457 × 584 mm. Some mills also sell 18 × 22 inches as Demy." },
      { question: "What is foolscap paper size?", answer: "The cut foolscap sheet used in copiers, marked FS, is listed by Andhra Paper as 215 × 345 mm, about 8.5 × 13.6 inches. The full printing sheet, Double Foolscap, is 17 × 27 inches." },
      { question: "Is foolscap the same as legal size?", answer: "No. US legal paper is 8.5 × 14 inches, a little longer than foolscap. Shops sometimes use the names loosely, so ask for the inches." },
      { question: "What is A4 size in inches?", answer: "A4 is 210 × 297 mm, which is 8.27 × 11.69 inches." },
    ],
    sources: [
      { label: "Andhra Paper, paper sizes", href: "https://andhrapaper.com/products-select-paper-paper-sizes/" },
      { label: "Papersizes.io, imperial paper sizes", href: "https://papersizes.io/imperial" },
    ],
  },
];

export const articlePath = (slug: string): string => `/insights/${slug}/`;
