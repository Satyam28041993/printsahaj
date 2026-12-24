"use client";

import React, { useState } from "react";
import { Card, NumberField, Row, SelectField, Stat } from "@/components/flexpack/ui";
import { formatInr, formatInt, formatNumber } from "@/lib/flexpack/format";
import { LABEL_RATE_DEFAULTS, labelAreaPer1kSqm, labelRatePerThousand, type LabelRateInput } from "@/lib/labelRate";
import { MATERIALS } from "@/lib/flexpack/materials";
import { filmGsm, gsmFromSample, MICRON_PER_GAUGE, micronFromGsm, reamWeightKg, repeatFromTeeth, SHEET_SIZES, sheetUps, threePlyBoard } from "@/lib/printCalc";

const inputs = "grid grid-cols-1 gap-4 sm:grid-cols-2";

/** Inputs on the left, results on the right; stacked on phones. */
function Split({ children }: { children: React.ReactNode }) {
  return <div className="grid items-start gap-5 lg:grid-cols-[7fr_5fr]">{children}</div>;
}

export function GsmTool() {
  const [sample, setSample] = useState({ weight: 3, l: 10, w: 10 });
  const [ream, setReam] = useState({ l: 20, w: 30, gsm: 300, rate: 75 });
  const weight = reamWeightKg(ream.l, ream.w, ream.gsm);
  return (
    <div className="space-y-5">
      <Split>
        <Card title="Find GSM from a sample" hint="Weigh a cut piece and enter its size.">
          <div className={inputs}>
            <NumberField label="Sample weight" unit="g" value={sample.weight} onChange={(weight) => setSample({ ...sample, weight })} />
            <NumberField label="Length" unit="cm" value={sample.l} onChange={(l) => setSample({ ...sample, l })} />
            <NumberField label="Width" unit="cm" value={sample.w} onChange={(w) => setSample({ ...sample, w })} />
          </div>
        </Card>
        <Card title="GSM">
          <Stat label="Paper GSM" value={`${formatNumber(gsmFromSample(sample.weight, sample.l, sample.w), 1)} g/m²`} />
        </Card>
      </Split>
      <Split>
        <Card title="Ream weight and sheet cost" hint="For a 500-sheet ream.">
          <div className={inputs}>
            <NumberField label="Length" unit="inches" value={ream.l} onChange={(l) => setReam({ ...ream, l })} />
            <NumberField label="Width" unit="inches" value={ream.w} onChange={(w) => setReam({ ...ream, w })} />
            <NumberField label="Paper GSM" value={ream.gsm} onChange={(gsm) => setReam({ ...ream, gsm })} />
            <NumberField label="Paper rate" unit="₹/kg" value={ream.rate} onChange={(rate) => setReam({ ...ream, rate })} />
          </div>
        </Card>
        <Card title="Weight and cost">
          <Stat label="Ream weight" value={`${formatNumber(weight)} kg`} />
          <div className="mt-4">
            <Row label="Cost per ream" value={formatInr(weight * ream.rate)} />
            <Row label="Cost per sheet" value={formatInr((weight * ream.rate) / 500)} strong />
          </div>
        </Card>
      </Split>
    </div>
  );
}

/** Plain films and foil. Metallised grades need a metal add-on, and paper has no fixed density. */
const PLAIN_FILMS = MATERIALS.filter((item) => item.density !== null && !item.metallised);

export function MicronGsmTool() {
  const [film, setFilm] = useState({ id: "pet", density: 1.4 });
  const [micron, setMicron] = useState(12);
  const [gsm, setGsm] = useState(16.8);
  const result = filmGsm(micron, film.density);
  return (
    <div className="space-y-5">
      <Card title="Material" hint="Pick a film, or type the density from your data sheet.">
        <div className={inputs}>
          <SelectField
            label="Film or foil"
            value={film.id}
            onChange={(id) => setFilm({ id, density: PLAIN_FILMS.find((item) => item.id === id)?.density ?? film.density })}
            options={PLAIN_FILMS.map((item) => ({ value: item.id, label: item.id === "custom" ? "Paper or other material" : item.label }))}
          />
          <NumberField label="Density" unit="g/cm³" value={film.density} onChange={(density) => setFilm({ ...film, density })} />
        </div>
      </Card>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title="Micron to GSM">
          <NumberField label="Thickness" unit="micron" value={micron} onChange={setMicron} />
          <div className="mt-5">
            <Stat label="GSM" value={`${formatNumber(result)} g/m²`} />
          </div>
          <div className="mt-4">
            <Row label="Area per kg" value={result > 0 ? `${formatNumber(1000 / result)} m²` : "—"} />
            <Row label="Same thickness in gauge" value={formatNumber(micron / MICRON_PER_GAUGE, 0)} />
          </div>
        </Card>
        <Card title="GSM to micron">
          <NumberField label="Film weight" unit="g/m²" value={gsm} onChange={setGsm} />
          <div className="mt-5">
            <Stat label="Thickness" value={film.density > 0 ? `${formatNumber(micronFromGsm(gsm, film.density))} micron` : "—"} />
          </div>
        </Card>
      </div>
    </div>
  );
}

const LABEL_FIELDS: { key: keyof LabelRateInput; label: string; unit: string }[] = [
  { key: "labelW", label: "Label width", unit: "mm" },
  { key: "labelH", label: "Label height", unit: "mm" },
  { key: "gapAround", label: "Gap around", unit: "mm" },
  { key: "gapAcross", label: "Gap across", unit: "mm" },
  { key: "paperRate", label: "Paper rate", unit: "₹/m²" },
  { key: "inkCostPer1k", label: "Ink", unit: "₹ per 1,000" },
  { key: "varnishCostPer1k", label: "Varnish", unit: "₹ per 1,000" },
  { key: "wastagePercent", label: "Wastage", unit: "%" },
];

export function LabelRateTool() {
  const [job, setJob] = useState(LABEL_RATE_DEFAULTS);
  const [qty, setQty] = useState(50000);
  const area = labelAreaPer1kSqm(job);
  const rate = labelRatePerThousand(job);
  return (
    <Split>
      <Card title="Label and rates">
        <div className={inputs}>
          {LABEL_FIELDS.map(({ key, label, unit }) => (
            <NumberField key={key} label={label} unit={unit} value={job[key]} onChange={(value) => setJob({ ...job, [key]: value })} />
          ))}
          <NumberField label="Order quantity" unit="labels" value={qty} onChange={setQty} />
        </div>
      </Card>
      <Card title="Costing">
        <Stat label="Rate per 1,000 labels" value={formatInr(rate)} />
        <div className="mt-4">
          <Row label="Area per 1,000 labels" value={`${formatNumber(area, 3)} m²`} />
          <Row label="Paper cost per 1,000" value={formatInr(rate - job.inkCostPer1k - job.varnishCostPer1k)} />
          <Row label="Cost per label" value={formatInr(rate / 1000, 4)} />
          <Row label={`Job value (${formatInt(qty)} labels)`} value={formatInr((rate * qty) / 1000)} strong />
        </div>
      </Card>
    </Split>
  );
}

const sheetOptions = SHEET_SIZES.map((size) => ({
  value: size.id,
  label: `${size.name ? `${size.name}, ` : ""}${size.inches} in (${size.w} × ${size.l} mm)`,
}));

export function SheetUpsTool() {
  const [sheetId, setSheetId] = useState("20x30");
  const [item, setItem] = useState({ l: 120, w: 90, margin: 15 });
  const sheet = SHEET_SIZES.find((size) => size.id === sheetId) ?? SHEET_SIZES[0];
  const ups = sheetUps(sheet, item.l, item.w, item.margin);
  return (
    <Split>
      <Card title="Sheet and item">
        <div className={inputs}>
          <SelectField label="Sheet size" value={sheetId} onChange={setSheetId} options={sheetOptions} />
          <NumberField label="Margin / gripper" unit="mm" value={item.margin} onChange={(margin) => setItem({ ...item, margin })} />
          <NumberField label="Item length" unit="mm" value={item.l} onChange={(l) => setItem({ ...item, l })} />
          <NumberField label="Item width" unit="mm" value={item.w} onChange={(w) => setItem({ ...item, w })} />
        </div>
      </Card>
      <Card title="Ups per sheet">
        <Stat label="Best fit" value={`${formatInt(ups.best)} ups`} />
        <div className="mt-4">
          <Row label="Straight" value={`${formatInt(ups.straight)} ups`} />
          <Row label="Rotated" value={`${formatInt(ups.rotated)} ups`} />
          <Row label="Sheet used" value={`${formatNumber(ups.utilisation, 1)}%`} strong />
        </div>
      </Card>
    </Split>
  );
}

export function FlexoRepeatTool() {
  const [teeth, setTeeth] = useState(96);
  const repeat = repeatFromTeeth(teeth);
  return (
    <Split>
      <Card title="Gear">
        <NumberField label="Gear teeth" value={teeth} onChange={setTeeth} step={1} help="1/8 inch circular pitch gears only." />
      </Card>
      <Card title="Cylinder">
        <Stat label="Repeat length" value={`${formatNumber(repeat.mm, 3)} mm`} />
        <div className="mt-4">
          <Row label="Repeat in inches" value={`${formatNumber(repeat.inches, 3)} in`} />
          <Row label="Pitch diameter" value={`${formatNumber(repeat.pitchDiameterMm, 3)} mm`} />
        </div>
      </Card>
    </Split>
  );
}

export function CorrugatedTool() {
  const [board, setBoard] = useState({ top: 180, flute: 140, bottom: 180, bf: 20 });
  const result = threePlyBoard(board.top, board.flute, board.bottom, board.bf);
  return (
    <Split>
      <Card title="3-ply board">
        <div className={inputs}>
          <NumberField label="Top liner" unit="GSM" value={board.top} onChange={(top) => setBoard({ ...board, top })} />
          <NumberField label="Flute" unit="GSM" value={board.flute} onChange={(flute) => setBoard({ ...board, flute })} />
          <NumberField label="Bottom liner" unit="GSM" value={board.bottom} onChange={(bottom) => setBoard({ ...board, bottom })} />
          <NumberField label="Paper BF" value={board.bf} onChange={(bf) => setBoard({ ...board, bf })} />
        </div>
      </Card>
      <Card title="Estimated strength">
        <Stat label="Board GSM" value={`${formatNumber(result.boardGsm, 1)} g/m²`} />
        <div className="mt-4">
          <Row label="Bursting strength, liners only" sub="Cautious figure" value={`${formatNumber(result.linersOnly)} kg/cm²`} strong />
          <Row label="Bursting strength, all layers" sub="Upper limit" value={`${formatNumber(result.allLayers)} kg/cm²`} />
        </div>
      </Card>
    </Split>
  );
}
