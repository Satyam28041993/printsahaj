import React from "react";

/** One boxed line per formula. */
export default function FormulaList({ formulas }: { formulas: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {formulas.map((formula) => (
        <li key={formula} className="rounded-xl border border-hairline bg-sunken px-4 py-3 font-mono text-xs leading-relaxed text-primary sm:text-sm">
          {formula}
        </li>
      ))}
    </ul>
  );
}
