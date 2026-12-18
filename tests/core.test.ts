import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, DEMO, graficoSvg } from "../src/core.ts";

test("demo split: total, per person, balances sum to zero", () => {
  const r = analyze(DEMO);
  assert.equal(r.total, 772);
  assert.equal(r.per_person, 193);
  const sum = Object.values(r.balances).reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(sum) < 0.001);
  assert.equal(r.balances["Ana"], 287);
  assert.equal(r.settlements.length, 3);
});
test("settlements actually settle everyone", () => {
  const r = analyze(DEMO);
  const bal = { ...r.balances };
  for (const s of r.settlements) {
    const m = s.match(/^(\S+) → (\S+) · ([0-9.]+)$/);
    assert.ok(m, s);
    bal[m[1]] += parseFloat(m[3]); bal[m[2]] -= parseFloat(m[3]);
  }
  for (const v of Object.values(bal)) assert.ok(Math.abs(v) < 0.001);
});
test("tie detection and meeting readiness", () => {
  const r = analyze({ members: ["A", "B"], expenses: [],
    decisions: [{ topic: "X", options: { one: 1, two: 1 } }],
    meetings: [{ name: "Gate", time: "10:00", arrived: 1, total: 2 }] });
  assert.equal(r.decisions[0].tie, true);
  assert.equal(r.meeting_pct, 50);
  assert.ok(r.alerts.includes("alert_tie"));
});
test("uneven split keeps every cent", () => {
  const r = analyze({ members: ["A", "B", "C"],
    expenses: [{ payer: "A", amount: 10, label: "Taxi" }] });
  assert.equal(r.total, 10);
  const sum = Object.values(r.balances).reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(sum) < 0.001);
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(analyze(DEMO)), graficoSvg(analyze(DEMO)));
  assert.ok(graficoSvg(analyze(DEMO)).includes("ARA 1837"));
});
