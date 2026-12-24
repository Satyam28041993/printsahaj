import { test } from "node:test";
import assert from "node:assert/strict";
import { articlePath, articles, burstingStrength } from "../../content/insights";
import { calculatorPages } from "../../content/calculators";
import { seoFor } from "../../content/seo";

test("every guide has a search record and points at a real calculator", () => {
  for (const article of articles) {
    assert.ok(seoFor(articlePath(article.slug)));
    assert.ok(calculatorPages.some((page) => page.path === article.calculator.href), article.slug);
  }
});

test("bursting factor examples", () => {
  const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 0.005, `${actual} vs ${expected}`);
  near(burstingStrength(180, 20), 3.6);
  near(2 * burstingStrength(180, 20) + burstingStrength(140, 18), 9.72);
  near(burstingStrength(150, 18), 2.7);
  near(353 / 98.07, 3.6);
  near(20 * 0.0980665, 1.96);
});
