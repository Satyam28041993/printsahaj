/**
 * Formulas behind the paper, sheet, flexo and corrugated calculators under
 * /calculators/. Pure functions, so the pages and the tests share one source.
 */

const finite = (value: number): number => (Number.isFinite(value) ? value : 0);

/** Kg in a 500-sheet ream, sheet size in inches. 3100 ≈ 1550.0031 sq in per m² × 1000 g ÷ 500 sheets. */
export function reamWeightKg(lengthIn: number, widthIn: number, gsm: number): number {
  return (lengthIn * widthIn * gsm) / 3100;
}

/** GSM of a cut sample: grams ÷ area in m². Sides in cm. 0 when the sample has no area. */
export function gsmFromSample(weightG: number, lengthCm: number, widthCm: number): number {
  return finite((weightG * 10_000) / (lengthCm * widthCm));
}

/** Film or foil GSM: micron × density in g/cm³. */
export function filmGsm(micron: number, density: number): number {
  return micron * density;
}

/** Thickness in micron from GSM and density in g/cm³. 0 when no density is given. */
export function micronFromGsm(gsm: number, density: number): number {
  return finite(gsm / density);
}

/** 100 gauge = 1/1000 inch = 25.4 micron. */
export const MICRON_PER_GAUGE = 0.254;

export interface SheetSize {
  id: string;
  /** Trade name, only where an Indian mill publishes it for this size. */
  name: string | null;
  inches: string;
  /** Long side, mm */
  l: number;
  /** Short side, mm */
  w: number;
}

/**
 * Names follow the Andhra Paper size chart:
 * https://andhrapaper.com/products-select-paper-paper-sizes/
 * Sizes sold only by their inches carry no name.
 */
export const SHEET_SIZES: SheetSize[] = [
  { id: "18x23", name: "Demy", inches: "18 × 23", l: 584, w: 457 },
  { id: "19x29", name: null, inches: "19 × 29", l: 737, w: 483 },
  { id: "20x30", name: "Double Crown", inches: "20 × 30", l: 762, w: 508 },
  { id: "23x36", name: "Double Demy", inches: "23 × 36", l: 914, w: 584 },
  { id: "25x36", name: null, inches: "25 × 36", l: 914, w: 635 },
  { id: "28x40", name: null, inches: "28 × 40", l: 1016, w: 711 },
  { id: "30x40", name: "Quad Crown", inches: "30 × 40", l: 1016, w: 762 },
];

export interface UpsResult {
  straight: number;
  rotated: number;
  best: number;
  /** Item area ÷ full sheet area, % */
  utilisation: number;
}

/** Ups on one sheet, all items facing one way. `margin` is left blank on all four sides. All mm. */
export function sheetUps(sheet: Pick<SheetSize, "l" | "w">, itemL: number, itemW: number, margin: number): UpsResult {
  const usableL = Math.max(0, sheet.l - margin * 2);
  const usableW = Math.max(0, sheet.w - margin * 2);
  const fit = (a: number, b: number) =>
    a > 0 && b > 0 ? Math.floor(usableL / a) * Math.floor(usableW / b) : 0;
  const straight = fit(itemL, itemW);
  const rotated = fit(itemW, itemL);
  const best = Math.max(straight, rotated);
  return { straight, rotated, best, utilisation: ((best * itemL * itemW) / (sheet.l * sheet.w)) * 100 };
}

/** 1/8 inch circular pitch */
export const CIRCULAR_PITCH_MM = 3.175;

export function repeatFromTeeth(teeth: number): { mm: number; inches: number; pitchDiameterMm: number } {
  const mm = teeth * CIRCULAR_PITCH_MM;
  return { mm, inches: mm / 25.4, pitchDiameterMm: mm / Math.PI };
}

/** Extra flute paper length per metre of board used by this calculator. */
export const FLUTE_TAKE_UP = 1.45;

export interface BoardResult {
  boardGsm: number;
  /** kg/cm², every layer counted at full weight including flute take-up: the upper limit. */
  allLayers: number;
  /** kg/cm², the two liners only: the cautious figure. */
  linersOnly: number;
}

/** 3-ply board. Bursting strength (kg/cm²) = GSM × BF ÷ 1000, one BF for every layer. */
export function threePlyBoard(topGsm: number, fluteGsm: number, bottomGsm: number, bf: number): BoardResult {
  const boardGsm = topGsm + fluteGsm * FLUTE_TAKE_UP + bottomGsm;
  return {
    boardGsm,
    allLayers: (boardGsm * bf) / 1000,
    linersOnly: ((topGsm + bottomGsm) * bf) / 1000,
  };
}
