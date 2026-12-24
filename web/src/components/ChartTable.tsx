import React from "react";

export interface ChartTableContent {
  columns: string[];
  rows: string[][];
}

/** Plain HTML table that scrolls sideways on phones instead of stretching the page. */
export default function ChartTable({ columns, rows, className = "mt-4" }: ChartTableContent & { className?: string }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full text-left text-sm tabular-nums">
        <thead>
          <tr className="border-b border-hairline text-xs text-muted">
            {columns.map((column) => <th key={column} scope="col" className="whitespace-nowrap py-2 pr-4 font-semibold">{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-hairline text-primary">
              {row.map((cell, index) => <td key={index} className="whitespace-nowrap py-2 pr-4">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
