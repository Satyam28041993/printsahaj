import { test } from "node:test";
import assert from "node:assert/strict";
import { filmGsm, gsmFromSample, MICRON_PER_GAUGE, micronFromGsm, reamWeightKg, repeatFromTeeth, SHEET_SIZES, sheetUps, threePlyBoard } from "./printCalc";
import { LABEL_RATE_DEFAULTS, labelAreaPer1kSqm, labelRatePerThousand } from "./labelRate";
import { calculatorPages } from "../../content/calculators";
import { CALCULATOR_TABS } from "../../content/tools";

const close = (actual: number, expected: number, tolerance = 0.005) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not close to ${expected}`);

// These are the worked examples printed on the pages. If one fails, the page text is wrong too.
test("ream weight: 20 × 30 in, 300 GSM", () => close(reamWeightKg(20, 30, 300), 58.06));

test("the 3100 shortcut agrees with the metric calculation", () => {
  const exact = (20 * 0.0254 * 30 * 0.0254 * 300 * 500) / 1000;
  close(reamWeightKg(20, 30, 300), exact, 0.001);
});

test("GSM from a 10 × 10 cm sample weighing 3 g", () => {
  assert.equal(gsmFromSample(3, 10, 10), 300);
  assert.equal(gsmFromSample(3, 0, 10), 0);
});

test("micron to GSM examples", () => {
  close(filmGsm(12, 1.4), 16.8);
  close(filmGsm(20, 0.905), 18.1);
  close(micronFromGsm(46.1, 0.922), 50);
  close(200 * MICRON_PER_GAUGE, 50.8);
  assert.equal(micronFromGsm(50, 0), 0);
});

// Worked numbers in content/insights.ts.
test("guide examples: ream weights and A4 ups", () => {
  close(reamWeightKg(23, 36, 80), 21.37);
  close(reamWeightKg(23, 36, 90), 24.04);
  const a4On = (l: number, w: number) => sheetUps({ l, w }, 297, 210, 10);
  assert.equal(a4On(914, 584).best, 6);
  close(a4On(914, 584).utilisation, 70.1, 0.05);
  assert.equal(a4On(914, 635).best, 8);
  close(a4On(914, 635).utilisation, 86, 0.05);
  assert.equal(a4On(900, 640).best, 8);
  close(a4On(900, 640).utilisation, 86.6, 0.05);
});

test("label example", () => {
  close(labelAreaPer1kSqm(LABEL_RATE_DEFAULTS), 9.243, 0.0005);
  close(labelRatePerThousand(LABEL_RATE_DEFAULTS), 546.9);
});

test("sheet ups: 120 × 90 mm on 20 × 30 in with 15 mm margin", () => {
  const sheet = SHEET_SIZES.find((size) => size.id === "20x30")!;
  const result = sheetUps(sheet, 120, 90, 15);
  assert.deepEqual([result.straight, result.rotated, result.best], [30, 24, 30]);
  close(result.utilisation, 83.7, 0.05);
  assert.equal(sheetUps(sheet, 0, 90, 15).best, 0);
  assert.equal(sheetUps(sheet, 120, 90, 400).best, 0);
});

test("sheet sizes in mm match their inches", () => {
  for (const size of SHEET_SIZES) {
    const [short, long] = size.id.split("x").map(Number);
    close(size.w, short * 25.4, 0.51);
    close(size.l, long * 25.4, 0.51);
  }
});

test("96 teeth repeat", () => {
  const result = repeatFromTeeth(96);
  close(result.mm, 304.8);
  close(result.inches, 12);
  close(result.pitchDiameterMm, 97.02);
});

test("3-ply board 180 / 140 / 180 at 20 BF", () => {
  const board = threePlyBoard(180, 140, 180, 20);
  close(board.boardGsm, 563);
  close(board.allLayers, 11.26);
  close(board.linersOnly, 7.2);
});

test("every old ?tab= value has a page", () => {
  assert.deepEqual([...CALCULATOR_TABS].sort(), calculatorPages.flatMap((page) => page.oldTab ?? []).sort());
});
