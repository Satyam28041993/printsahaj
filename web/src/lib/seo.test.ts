import { test } from "node:test";
import assert from "node:assert/strict";
import { indexablePages } from "../../content/seo";

test("titles and descriptions fit a search result, and none repeat", () => {
  for (const page of indexablePages) {
    assert.ok(page.title.length <= 60, `${page.path} title is ${page.title.length} characters`);
    assert.ok(page.description.length <= 160, `${page.path} description is ${page.description.length} characters`);
  }
  for (const key of ["path", "title", "description"] as const) {
    assert.equal(new Set(indexablePages.map((page) => page[key])).size, indexablePages.length, `duplicate ${key}`);
  }
});

test("last updated dates are real dates", () => {
  for (const page of indexablePages) {
    assert.match(page.updated, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(page.updated)), page.path);
  }
});
