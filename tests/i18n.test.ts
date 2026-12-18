import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

test("en/pt/es dictionaries share the exact same key set, all non-empty", () => {
  const en = Object.keys(DICIONARIOS.en).sort();
  assert.deepEqual(Object.keys(DICIONARIOS.pt).sort(), en);
  assert.deepEqual(Object.keys(DICIONARIOS.es).sort(), en);
  for (const lang of ["en", "pt", "es"] as const)
    for (const [k, v] of Object.entries(DICIONARIOS[lang]))
      assert.ok(typeof v === "string" && v.trim().length > 0, `${lang}.${k} empty`);
});
test("served HTML embeds dictionaries, selector, EN default, localStorage", () => {
  const html = paginaHtml();
  for (const s of ['"en":', '"pt":', '"es":', "localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"', 'lang="en"'])
    assert.ok(html.includes(s), "missing " + s);
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(new URL("../" + f, import.meta.url)), f);
    const body = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png"])
      assert.ok(body.includes(link), `${f} missing ${link}`);
  }
});
