import { getMaterial } from "../src/lib/flexpack/materials";
import { filmGsm } from "../src/lib/printCalc";
import type { CalculatorTab } from "./tools";

/** Films shown in the micron to GSM chart. Densities come from the flexible packaging materials table. */
const CHART_FILMS = ["pet", "bopp", "cpp", "ldpe", "hdpe", "bopa", "alu"].map(getMaterial);

/** Copy for the standalone calculators. Formulas live in src/lib/printCalc.ts and labelRate.ts. */
export interface CalculatorPageContent {
  slug: string;
  path: string;
  /** Value this calculator had as /calculators/?tab=… — public/.htaccess redirects it here. New pages never had one. */
  oldTab?: CalculatorTab;
  /** Short name for buttons and breadcrumbs */
  name: string;
  summary: string;
  heading: string;
  lead: string;
  formulaHeading: string;
  formulas: string[];
  formulaNotes: string[];
  exampleHeading: string;
  exampleSteps: string[];
  table?: { heading: string; note?: string; source?: { label: string; href: string }; columns: string[]; rows: string[][] };
  faq: { question: string; answer: string }[];
}

export const calculatorPages: CalculatorPageContent[] = [
  {
    slug: "gsm",
    path: "/calculators/gsm/",
    oldTab: "gsm-weight",
    name: "GSM Calculator",
    summary: "Find paper GSM from a cut sample, or ream weight and sheet cost from GSM.",
    heading: "GSM Calculator for Paper and Board",
    lead: "Find the GSM of paper from a cut sample, or work out ream weight, cost per ream and cost per sheet from the sheet size and GSM.",
    formulaHeading: "GSM calculation formula",
    formulas: [
      "GSM = Weight (g) × 10,000 ÷ (Length cm × Width cm)",
      "Ream weight (kg) = Length (in) × Width (in) × GSM ÷ 3100",
      "GSM = Ream weight (kg) × 3100 ÷ (Length in × Width in)",
    ],
    formulaNotes: [
      "GSM means grams per square metre: the weight of one square metre of the paper.",
      "The 3100 comes from unit conversion. One square metre is 1,550 square inches, and the ream here is 500 sheets.",
    ],
    exampleHeading: "Worked examples",
    exampleSteps: [
      "From a sample: a 10 × 10 cm piece weighs 3 g. GSM = 3 × 10,000 ÷ (10 × 10) = 300 GSM.",
      "Ream weight: a 20 × 30 inch sheet at 300 GSM. 20 × 30 × 300 ÷ 3100 = 58.06 kg for 500 sheets.",
      "Cost: at ₹75 per kg, that ream costs about ₹4,354.84, or ₹8.71 per sheet.",
    ],
    table: {
      heading: "Ream weight chart (kg per 500 sheets)",
      columns: ["GSM", "18 × 23 in", "20 × 30 in", "23 × 36 in", "25 × 36 in"],
      rows: [60, 70, 80, 90, 100, 130, 170, 210, 250, 300].map((gsm) => [
        String(gsm),
        ...[[18, 23], [20, 30], [23, 36], [25, 36]].map(([a, b]) => ((a * b * gsm) / 3100).toFixed(2)),
      ]),
    },
    faq: [
      {
        question: "How do I calculate the GSM of paper without a GSM cutter?",
        answer:
          "Cut a square with a scale, such as 10 × 10 cm, and weigh it on a gram balance. Multiply the weight in grams by 100 for a 10 × 10 cm piece. A larger piece, or several sheets weighed together and divided, gives a steadier reading.",
      },
      {
        question: "Can GSM be converted to mm or microns?",
        answer:
          "Not from GSM alone. Thickness also depends on how dense the paper is, so two 300 GSM boards can have different thickness. If you know the density in g/cm³, thickness in microns = GSM ÷ density. The micron to GSM calculator does this for you.",
      },
      {
        question: "Does this work for fabric?",
        answer:
          "The sample formula works for any flat sheet, including fabric. The ream weight part is only for paper and board sold in 500-sheet reams.",
      },
      {
        question: "What if my packet does not have 500 sheets?",
        answer: "Divide the ream weight by 500 and multiply by the number of sheets in your packet.",
      },
    ],
  },
  {
    slug: "micron-gsm",
    path: "/calculators/micron-gsm/",
    name: "Micron to GSM Calculator",
    summary: "Convert film thickness in microns to GSM and back, for PET, BOPP, CPP, LDPE, nylon and foil.",
    heading: "Micron to GSM Calculator for Films and Foil",
    lead: "Convert microns to GSM, or GSM to microns, for PET, BOPP, CPP, polythene, nylon and aluminium foil. Change the density to match your own film or paper.",
    formulaHeading: "Micron to GSM formula",
    formulas: [
      "GSM = Micron × Density (g/cm³)",
      "Micron = GSM ÷ Density (g/cm³)",
      "Micron = Gauge × 0.254",
    ],
    formulaNotes: [
      "A layer 1 micron thick over 1 square metre has a volume of 1 cm³. That is why the density in g/cm³ gives the GSM directly.",
      "Gauge is a thickness unit used for polythene: 100 gauge is one thousandth of an inch, or 25.4 microns. The trade often rounds it to 25.",
      "Metallised film adds a little metal weight on top. For film already in your factory, a weighed sample is better than any calculated GSM.",
    ],
    exampleHeading: "Worked examples",
    exampleSteps: [
      "12 micron PET at 1.40 g/cm³: 12 × 1.40 = 16.8 GSM.",
      "20 micron BOPP at 0.905 g/cm³: 20 × 0.905 = 18.1 GSM.",
      "A polythene film weighs 46.1 GSM at 0.922 g/cm³: 46.1 ÷ 0.922 = 50 microns.",
      "200 gauge polythene: 200 × 0.254 = 50.8 microns.",
    ],
    table: {
      heading: "Micron to GSM chart",
      note: `GSM at nominal density in g/cm³: ${CHART_FILMS.map((film) => `${film.label} ${film.density}`).join(", ")}. Matte, pearl and blended grades differ, so use the density on your supplier's data sheet.`,
      columns: ["Micron", ...CHART_FILMS.map((film) => film.label)],
      rows: [10, 12, 15, 18, 20, 25, 30, 40, 50, 60, 80, 100].map((micron) => [
        String(micron),
        ...CHART_FILMS.map((film) => filmGsm(micron, film.density ?? 0).toFixed(1)),
      ]),
    },
    faq: [
      {
        question: "Is 1 micron equal to 1 GSM?",
        answer:
          "Only for a material with a density of 1 g/cm³. BOPP is lighter, so 20 microns is about 18.1 GSM. PET is heavier, so 20 microns is 28 GSM.",
      },
      {
        question: "How do I convert paper GSM to microns?",
        answer:
          "Paper has no single density, so you need the figure for your grade. Divide GSM by density in g/cm³, or multiply GSM by bulk in cm³/g if the mill gives bulk. For example, 80 GSM paper with a bulk of 1.25 is 100 microns thick.",
      },
      {
        question: "How do I get the GSM of a laminate?",
        answer:
          "Work out each film separately and add them, then add the dry adhesive and ink. The laminate GSM calculator in the flexible packaging section does this layer by layer.",
      },
      {
        question: "How many square metres are in one kg of film?",
        answer: "Divide 1,000 by the GSM. A 16.8 GSM film gives 1,000 ÷ 16.8 = 59.5 square metres per kg.",
      },
    ],
  },
  {
    slug: "label-rate",
    path: "/calculators/label-rate/",
    oldTab: "label-rate",
    name: "Label Rate Calculator",
    summary: "Roll-label cost per 1,000 and per label from size, gaps, paper rate, ink, varnish and wastage.",
    heading: "Label Rate Calculator for Roll Labels",
    lead: "Work out the cost per 1,000 labels, the cost per label and the job value from label size, gaps, paper rate, ink, varnish and wastage.",
    formulaHeading: "Label cost formula",
    formulas: [
      "Area per 1,000 labels (m²) = (Width + Gap across) × (Height + Gap around) ÷ 1,000",
      "Paper cost per 1,000 = Area × Paper rate × (1 + Wastage % ÷ 100)",
      "Cost per 1,000 = Paper cost + Ink + Varnish",
    ],
    formulaNotes: [
      "Sizes and gaps are in mm. The gaps count because the paper between labels, the matrix, is bought and then thrown away.",
      "This is material cost. Plates, punch, machine time, packing, profit and GST are not included.",
    ],
    exampleHeading: "Worked example",
    exampleSteps: [
      "Label 114 × 76 mm with 3 mm gaps: (114 + 3) × (76 + 3) ÷ 1,000 = 9.243 m² per 1,000 labels.",
      "Paper at ₹48 per m² with 12% wastage: 9.243 × 48 × 1.12 = ₹496.90.",
      "Add ink ₹35 and varnish ₹15: ₹546.90 per 1,000 labels, or about ₹0.55 per label.",
    ],
    faq: [
      {
        question: "What wastage percentage should I enter?",
        answer:
          "Use your own plant's figure. Setting waste is spread over the whole job, so short runs carry a higher percentage than long runs.",
      },
      {
        question: "Does the rate include the die or plate cost?",
        answer:
          "No. Add plate and punch cost separately, and divide it over the order quantity if you want a per-label figure.",
      },
      {
        question: "Which paper rate do I use?",
        answer: "The rate per square metre of the self-adhesive stock you are quoting, such as chromo, PP or PE.",
      },
    ],
  },
  {
    slug: "sheet-ups",
    path: "/calculators/sheet-ups/",
    oldTab: "sheet-ups",
    name: "Sheet Ups Calculator",
    summary: "How many cartons or labels fit on an Indian sheet size, straight or rotated.",
    heading: "Sheet Ups Calculator for Indian Paper Sizes",
    lead: "See how many ups fit on Demy, Double Demy, Double Crown and other Indian sheet sizes, straight or rotated, and how much of the sheet you use.",
    formulaHeading: "How ups are counted",
    formulas: [
      "Usable side = Sheet side − 2 × Margin",
      "Ups = (Usable length ÷ Item length) × (Usable width ÷ Item width), each rounded down",
      "Sheet use % = Ups × Item area ÷ Sheet area × 100",
    ],
    formulaNotes: [
      "The calculator tries the item straight and turned by 90 degrees, and shows the better one.",
      "Use the open (flat) size of the carton, with bleed added. Mixed or interlocked layouts can fit more than this count.",
    ],
    exampleHeading: "Worked example",
    exampleSteps: [
      "Item 120 × 90 mm on a 20 × 30 inch sheet (508 × 762 mm) with a 15 mm margin. Usable area is 732 × 478 mm.",
      "Straight: 732 ÷ 120 = 6, and 478 ÷ 90 = 5, so 30 ups.",
      "Rotated: 732 ÷ 90 = 8, and 478 ÷ 120 = 3, so 24 ups.",
      "Straight wins with 30 ups and uses 83.7% of the sheet.",
    ],
    table: {
      heading: "Demy and other Indian paper sizes",
      note: "Sizes without a trade name are sold by their inches. Trade names follow the mill's chart:",
      source: { label: "Andhra Paper", href: "https://andhrapaper.com/products-select-paper-paper-sizes/" },
      columns: ["Trade name", "Inches", "mm"],
      rows: [
        ["Demy", "18 × 23", "457 × 584"],
        ["Double Demy", "23 × 36", "584 × 914"],
        ["Double Crown", "20 × 30", "508 × 762"],
        ["Quad Crown", "30 × 40", "762 × 1016"],
        ["—", "19 × 29", "483 × 737"],
        ["—", "25 × 36", "635 × 914"],
        ["—", "28 × 40", "711 × 1016"],
      ],
    },
    faq: [
      {
        question: "What is Demy paper size?",
        answer:
          "In India, Demy is sold as 18 × 23 inches, about 457 × 584 mm. Double Demy is 23 × 36 inches. Mills can differ slightly, so check the size with your supplier.",
      },
      {
        question: "How much margin should I keep?",
        answer:
          "It depends on your machine's gripper and side lay. This calculator leaves the same margin on all four sides, so enter the largest one you need.",
      },
      {
        question: "Does it add a gap between items?",
        answer: "No. If you need a gap or bleed between items, add it to the item length and width first.",
      },
    ],
  },
  {
    slug: "flexo-repeat",
    path: "/calculators/flexo-repeat/",
    oldTab: "gear-repeat",
    name: "Flexo Repeat Calculator",
    summary: "Gear teeth to repeat length and pitch diameter at 1/8 inch circular pitch.",
    heading: "Flexo Repeat Length Calculator (1/8 inch CP)",
    lead: "Enter the gear teeth to get the print repeat in mm and inches, and the pitch diameter, for 1/8 inch circular pitch gears.",
    formulaHeading: "Teeth to repeat formula",
    formulas: [
      "Repeat (mm) = Teeth × 3.175",
      "Repeat (inches) = Teeth ÷ 8",
      "Pitch diameter (mm) = Repeat ÷ 3.1416",
    ],
    formulaNotes: [
      "Circular pitch is the distance from one tooth to the next, measured along the pitch circle. 1/8 inch is 3.175 mm.",
      "For any other gear pitch, such as 1/4 inch CP or a module gear, this figure does not apply.",
    ],
    exampleHeading: "Worked example",
    exampleSteps: [
      "A 96-tooth gear: 96 × 3.175 = 304.8 mm, which is 12 inches.",
      "Pitch diameter: 304.8 ÷ 3.1416 = 97.02 mm.",
      "Four labels around that cylinder leave 304.8 ÷ 4 = 76.2 mm for each label with its gap.",
    ],
    table: {
      heading: "Teeth to repeat chart, 1/8 inch CP",
      columns: ["Teeth", "Repeat (mm)", "Repeat (in)"],
      rows: [64, 72, 80, 88, 96, 104, 112, 120, 128, 144].map((teeth) => [
        String(teeth),
        (teeth * 3.175).toFixed(1),
        String(teeth / 8),
      ]),
    },
    faq: [
      {
        question: "How do I find the teeth I need for a label?",
        answer:
          "Multiply the label height plus gap by the number of labels around, then divide by 3.175. Round to a gear you have, and the gap changes slightly to match.",
      },
      {
        question: "Is the pitch diameter the same as the bare cylinder diameter?",
        answer:
          "No. The bare cylinder is smaller, because the plate and mounting tape sit on top of it. Take that figure from your cylinder or plate supplier.",
      },
    ],
  },
  {
    slug: "corrugated-bf",
    path: "/calculators/corrugated-bf/",
    oldTab: "corrugated-bf",
    name: "Corrugated BF Calculator",
    summary: "3-ply board GSM and bursting strength from liner GSM, flute GSM and BF.",
    heading: "Bursting Strength Calculator for 3-Ply Corrugated Box",
    lead: "Work out the board GSM and an estimated bursting strength for 3-ply corrugated board from the liner GSM, flute GSM and paper BF.",
    formulaHeading: "Bursting factor formula",
    formulas: [
      "Bursting strength (kg/cm²) = GSM × BF ÷ 1000",
      "BF = Bursting strength (kg/cm²) × 1000 ÷ GSM",
      "3-ply board GSM = Top liner + Flute × 1.45 + Bottom liner",
    ],
    formulaNotes: [
      "BF, the bursting factor, compares paper strength with its weight, so papers of different GSM can be compared.",
      "The flute is wavy, so it uses more paper than the flat liners. This calculator takes 1.45 times. The real take-up depends on the flute type, and glue weight is not added.",
      "The flute adds little to real bursting strength. Read the liners-only figure as the cautious one and the all-layers figure as the upper limit.",
    ],
    exampleHeading: "Worked example",
    exampleSteps: [
      "Top liner 180, flute 140 and bottom liner 180 GSM, all 20 BF.",
      "Board GSM: 180 + 140 × 1.45 + 180 = 563 GSM.",
      "Liners only: (180 + 180) × 20 ÷ 1000 = 7.2 kg/cm².",
      "All layers at full weight: 563 × 20 ÷ 1000 = 11.26 kg/cm².",
    ],
    faq: [
      {
        question: "What does 20 BF mean?",
        answer:
          "A 20 BF paper has a bursting strength in kg/cm² equal to 20 × GSM ÷ 1000. So a 180 GSM paper of 20 BF bursts at about 3.6 kg/cm².",
      },
      {
        question: "Why are there two bursting strength figures?",
        answer:
          "Packaging references count the flute at only a small part of its strength, or not at all. The two figures show the range, and a lab test of the finished board gives the real one.",
      },
      {
        question: "Can I use this for a 5-ply box?",
        answer:
          "Not directly. A 5-ply board has three flat papers and two flutes. Add GSM × BF ÷ 1000 for each flat paper to get a cautious figure.",
      },
    ],
  },
];

export function calculatorPage(slug: string): CalculatorPageContent {
  const page = calculatorPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`No calculator page for ${slug}`);
  return page;
}
