import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server; let base = "";
before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(base + "/api/health");
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1837", porta: 18370 });
});
test("GET /api/demo and POST /api/analyze", async () => {
  const demo = await (await fetch(base + "/api/demo")).json() as { total: number };
  assert.equal(demo.total, 772);
  const r = await fetch(base + "/api/analyze", { method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ members: ["A", "B"], expenses: [{ payer: "A", amount: 20, label: "Lunch" }] }) });
  assert.equal(r.status, 200);
  const body = await r.json() as { settlements: string[] };
  assert.deepEqual(body.settlements, ["B → A · 10.00"]);
});
test("GET / serves the trilingual page", async () => {
  const html = await (await fetch(base + "/")).text();
  assert.ok(html.includes("ARA 1837") && html.includes("localStorage"));
});
