// llms.txt: every link points at a real page, and no unbacked claims slip in.
// Run with: npx tsx --test lib/__tests__/llms.test.ts

import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { buildLlmsTxt } from "../llms";

const text = buildLlmsTxt();
const appDir = join(__dirname, "..", "..", "app");

test("starts with the site name and a summary", () => {
  assert.match(text, /^# Technically Creative/);
  assert.match(text, /\n> .+/);
});

test("every site link resolves to a page in app/", () => {
  const paths = [...text.matchAll(/\]\(https:\/\/www\.tc\.agency([^)#]*)[^)]*\)/g)].map((m) => m[1]);
  assert.ok(paths.length > 15, `expected many links, got ${paths.length}`);
  for (const path of paths) {
    const page = join(appDir, path, "page.tsx");
    const dynamicInsight = path.startsWith("/insights/") && existsSync(join(appDir, "insights", "[slug]", "page.tsx"));
    assert.ok(existsSync(page) || dynamicInsight, `no page for ${path}`);
  }
});

test("case study links match published insight slugs", async () => {
  const { readFileSync } = await import("node:fs");
  const posts = readFileSync(join(appDir, "insights", "[slug]", "page.tsx"), "utf8");
  for (const m of text.matchAll(/tc\.agency\/insights\/([a-z0-9-]+)/g)) {
    assert.ok(posts.includes(`"${m[1]}": {`), `no insight post named ${m[1]}`);
  }
});

test("leaves out the unconfirmed headline stats", () => {
  for (const claim of ["99.97", "uptime", "200+", "30+ countries", "15+ years"]) {
    assert.ok(!text.includes(claim), `unexpected claim: ${claim}`);
  }
});

test("the homepage-only cut keeps Northline out of Selected work", () => {
  assert.ok(!text.includes("Northline"));
});
