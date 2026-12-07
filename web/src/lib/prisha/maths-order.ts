import type { Question, Worksheet } from "./types";

/*
 * Maths: add one more, ascending order, descending order (Sr. KG).
 * Follows Prisha's class notebook, pages photographed on 07/12/2026:
 *   - "+1" sums 2+1 … 9+1, each drawn with circles and the answer in a box
 *   - Ascending order: 4 sets of 5 numbers
 *   - Descending order: 4 sets of 4 numbers
 * The notebook sets come first, in the notebook's order. The sets marked
 * "practice" are our own extra items at the same level.
 *
 * Ordering uses the tap-to-build ("order") question: the numbers are tiles,
 * tapped smallest-first or biggest-first into the boxes.
 */

const dots = (n: number) => "🔵".repeat(n);

const plusOne = (n: number): Question => ({
  id: `m-add-${n}`,
  prompt: `${n} + 1 = ?`,
  image: `${dots(n)} ➕ 🟢`,
  say: `${n} plus 1`,
  answer: String(n + 1),
  choices: [String(n), String(n + 2)],
  hint: `Count all the circles: ${n} blue and 1 more green. One more than ${n} is ${n + 1}.`,
});

const ascending = (id: string, nums: number[]): Question => {
  const sorted = [...nums].sort((a, b) => a - b);
  return {
    id,
    kind: "order",
    prompt: `${nums.join(", ")} — smallest first`,
    image: "🪜",
    say: `Ascending order. Smallest first: ${nums.join(", ")}`,
    answer: sorted.join(" "),
    hint: `Smallest to biggest, like climbing up a ladder: ${sorted.join(" → ")}`,
  };
};

const descending = (id: string, nums: number[]): Question => {
  const sorted = [...nums].sort((a, b) => b - a);
  return {
    id,
    kind: "order",
    prompt: `${nums.join(", ")} — biggest first`,
    image: "🛝",
    say: `Descending order. Biggest first: ${nums.join(", ")}`,
    answer: sorted.join(" "),
    hint: `Biggest to smallest, like going down a slide: ${sorted.join(" → ")}`,
  };
};

export const MATHS_ORDER: Worksheet = {
  id: "m-add-order",
  title: "Maths – Add 1, Ascending & Descending",
  subject: "Maths",
  lang: "en",
  builtIn: true,
  parts: [
    {
      id: "m-add",
      instruction: "Add one more.",
      helper: "Add 1 — count the circles",
      questions: [2, 3, 4, 5, 6, 7, 8, 9].map(plusOne),
    },
    {
      id: "m-asc",
      instruction: "Ascending order — smallest to biggest.",
      helper: "Ascending order ⬆️ — tap the smallest number first",
      questions: [
        ascending("m-asc-1", [5, 2, 1, 3, 4]),
        ascending("m-asc-2", [5, 2, 6, 4, 3]),
        ascending("m-asc-3", [5, 6, 7, 8, 4]),
        ascending("m-asc-4", [9, 5, 6, 7, 8]),
        // practice
        ascending("m-asc-5", [3, 7, 4, 6, 5]),
        ascending("m-asc-6", [10, 8, 6, 9, 7]),
      ],
    },
    {
      id: "m-desc",
      instruction: "Descending order — biggest to smallest.",
      helper: "Descending order ⬇️ — tap the biggest number first",
      questions: [
        descending("m-desc-1", [5, 7, 6, 4]),
        descending("m-desc-2", [5, 8, 3, 2]),
        descending("m-desc-3", [6, 3, 7, 4]),
        descending("m-desc-4", [3, 4, 5, 6]),
        // practice
        descending("m-desc-5", [2, 9, 4, 6]),
        descending("m-desc-6", [1, 5, 10, 7]),
      ],
    },
  ],
};
