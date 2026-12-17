#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { analyze, DEMO_INPUT, DEMO_DATE, type BreakPlan } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve, PORT } from "./servidor.ts";

const VERSION = "1.0.0";

function printPlan(plan: BreakPlan, title: string): void {
  const s = plan.summary;
  console.log(title);
  console.log("Movement score: " + s.score + "/100 (" + s.band + ") · Break every " + s.intervalMin
    + " min · Next break in " + s.nextBreakInMin + " min");
  console.log("Stretch routine (" + s.routineSeconds + "s, " + s.routineSteps + " stretches):");
  for (const step of plan.routine) console.log("  - " + step.code + " " + step.seconds + "s (" + step.note + ")");
  if (plan.alerts.length) {
    console.log("Gentle alerts:");
    for (const a of plan.alerts) console.log("  [" + a.level + "] " + a.code);
  }
  console.log("General movement support only — not medical advice. Stop if something hurts.");
}

const cmd = process.argv[2] || "demo";
if (cmd === "--version" || cmd === "version") {
  console.log("ara1113 " + VERSION);
} else if (cmd === "demo") {
  printPlan(analyze({ ...DEMO_INPUT }),
    "ARA 1113 Daily Movement Support — demo (fictional day) (" + DEMO_DATE + ")");
} else if (cmd === "analyze") {
  const file = process.argv[3];
  if (!file) { console.error("usage: ara1113 analyze <day.json>"); process.exit(2); }
  printPlan(analyze(JSON.parse(readFileSync(file, "utf-8"))), "ARA 1113 Daily Movement Support — your day");
} else if (cmd === "grafico") {
  process.stdout.write(graficoSvg());
} else if (cmd === "serve") {
  serve(PORT);
} else {
  console.error("usage: ara1113 [demo|analyze <file>|grafico|serve|--version]");
  process.exit(2);
}
