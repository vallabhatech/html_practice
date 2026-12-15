import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { matchesCategory, formatMessage } from "../assets/app.js";

test("project filters match whole categories", () => {
  assert.equal(matchesCategory("ai security", "all"), true);
  assert.equal(matchesCategory("ai security", "security"), true);
  assert.equal(matchesCategory("ai security", "web"), false);
  assert.equal(matchesCategory("web", "eb"), false);
});

test("contact message trims input", () => {
  assert.equal(formatMessage(" Ada ", " ada@example.com ", " Hello there "), "From: Ada <ada@example.com>\n\nHello there");
});

test("navigation links point to existing sections", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  for (const id of ["home", "about", "skills", "projects", "education", "contact"]) {
    assert.ok(html.includes(`id="${id}"`));
    assert.ok(html.includes(`href="#${id}"`));
  }
});

test("all local page assets exist", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const paths = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map(match => match[1]);
  assert.equal(paths.length, 2);
  for (const path of paths) assert.ok((await readFile(new URL("../" + path, import.meta.url))).length);
});
