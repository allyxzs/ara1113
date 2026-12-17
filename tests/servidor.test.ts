import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/servidor.ts";
import { graficoSvg } from "../src/grafico.ts";

let server: ReturnType<typeof createApp>;
let base = "";

before(async () => {
  server = createApp();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  base = "http://127.0.0.1:" + addr.port;
});
after(() => server.close());

test("health, demo and page respond", async () => {
  const health = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(health, { ok: true, agente: "ara1113", porta: 11130 });
  const demo = await (await fetch(base + "/api/demo")).json();
  assert.equal(demo.summary.score, 43);
  const page = await (await fetch(base + "/")).text();
  assert.ok(page.includes("ARA 1113"));
});

test("POST /api/analyze validates and plans", async () => {
  const ok = await fetch(base + "/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sittingMinutes: 60, minutesSinceLastBreak: 5, breaksTaken: 4, steps: 6000, energy: 4, stiffness: 2, availableMinutes: 5 }) });
  assert.equal(ok.status, 200);
  const bad = await fetch(base + "/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ energy: 42 }) });
  assert.equal(bad.status, 400);
});

test("grafico is deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("ARA 1113"));
});
