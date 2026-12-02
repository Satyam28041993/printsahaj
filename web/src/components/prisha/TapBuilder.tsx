"use client";

import { useState } from "react";
import { shuffle, speak } from "./ui";

/*
 * Tap-to-build answers, no keyboard and no dragging: the child taps tiles in
 * order and each one moves into the next empty slot. Used for spelling
 * (letters of one word) and for arranging the week (whole day names).
 *
 * Tiles are tracked by position, not by text, so repeated letters
 * (WEDNESDAY has two Ds and two Es) each move on their own.
 */

type Props = {
  /** The tokens in the right order; they are shuffled for display. */
  tokens: string[];
  /** Joins the picked tokens into the answer text ("" letters, " " words). */
  joiner: string;
  lang: string;
  /** "word" tiles are wide cards in a column (day names). */
  variant: "letter" | "word";
  /** After a right answer the slots show the answer and tiles lock. */
  solved: boolean;
  onCheck: (value: string) => void;
};

/** A shuffled order of indices that is not already the answer. */
function scramble(n: number): number[] {
  const idx = Array.from({ length: n }, (_, i) => i);
  if (n < 2) return idx;
  for (let tries = 0; tries < 10; tries++) {
    const s = shuffle(idx);
    if (s.some((v, i) => v !== i)) return s;
  }
  return [...idx.slice(1), idx[0]];
}

export default function TapBuilder({ tokens, joiner, lang, variant, solved, onCheck }: Props) {
  const [order] = useState(() => scramble(tokens.length));
  /** Indices into `tokens`, in the order tapped. */
  const [picked, setPicked] = useState<number[]>([]);
  const full = picked.length === tokens.length;
  const shown = solved ? tokens.map((_, i) => i) : picked;

  const tap = (i: number) => {
    if (solved || picked.includes(i) || full) return;
    setPicked([...picked, i]);
    speak(tokens[i].length === 1 ? tokens[i].toLowerCase() : tokens[i], lang);
  };

  return (
    <div className={`ph-build ph-build-${variant}`}>
      <ol className="ph-slots" aria-label="Your answer">
        {tokens.map((_, s) => {
          const t = shown[s];
          return (
            <li key={s} className={`ph-slot${t !== undefined ? " on" : ""}${solved ? " right" : ""}`}>
              {variant === "word" && <small>{s + 1}</small>}
              {t !== undefined ? tokens[t] : variant === "letter" ? "_" : ""}
            </li>
          );
        })}
      </ol>

      {!solved && (
        <>
          <div className="ph-pool" role="group" aria-label="Tap to choose">
            {order.map((i) => {
              const used = picked.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  className={`ph-pooltile${used ? " used" : ""}`}
                  onClick={() => tap(i)}
                  disabled={used || full}
                  aria-label={used ? `${tokens[i]} (used)` : tokens[i]}
                >
                  {tokens[i]}
                </button>
              );
            })}
          </div>
          <div className="ph-actions">
            <button type="button" className="ph-btn" onClick={() => setPicked(picked.slice(0, -1))} disabled={!picked.length}>
              ↩ Undo
            </button>
            <button type="button" className="ph-btn ph-btn-ghost" onClick={() => setPicked([])} disabled={!picked.length}>
              🧹 Clear
            </button>
            <button type="button" className="ph-btn ph-btn-main" onClick={() => onCheck(picked.map((i) => tokens[i]).join(joiner))} disabled={!full}>
              ✔ Check
            </button>
          </div>
        </>
      )}
    </div>
  );
}
