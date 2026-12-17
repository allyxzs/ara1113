import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, band, breakInterval, buildRoutine, movementScore, validate, DEMO_INPUT } from "../src/core.ts";

test("demo day: score, interval, next break and routine fit the budget", () => {
  const plan = analyze({ ...DEMO_INPUT });
  assert.equal(plan.summary.score, 43);
  assert.equal(plan.summary.band, "low");
  assert.equal(plan.summary.intervalMin, 25);
  assert.equal(plan.summary.nextBreakInMin, 0);
  assert.ok(Number(plan.summary.routineSeconds) <= 300);
  assert.ok(plan.routine.length >= 4);
  assert.ok(plan.alerts.some((a) => a.code === "long_sitting" && a.level === "high"));
  assert.ok(plan.alerts.some((a) => a.code === "high_stiffness"));
});

test("active day scores high and gets a relaxed interval", () => {
  const d = validate({ sittingMinutes: 120, minutesSinceLastBreak: 10, breaksTaken: 6, steps: 9000, energy: 5, stiffness: 1, availableMinutes: 10 });
  assert.equal(movementScore(d), 100);
  assert.equal(band(100), "active");
  assert.equal(breakInterval(d), 45);
});

test("routine respects a tiny budget and always has a step", () => {
  const d = validate({ ...DEMO_INPUT, availableMinutes: 1 });
  const r = buildRoutine(d);
  assert.ok(r.reduce((a, s) => a + s.seconds, 0) <= 60);
  assert.ok(r.length >= 1);
});

test("validation rejects out-of-range self-reports", () => {
  assert.throws(() => validate({ energy: 9 }), /energy/);
  assert.throws(() => validate({ steps: -5 }), /steps/);
  assert.throws(() => validate({ availableMinutes: 0 }), /availableMinutes/);
});

test("low steps and low energy raise gentle alerts", () => {
  const plan = analyze({ sittingMinutes: 300, minutesSinceLastBreak: 20, breaksTaken: 2, steps: 800, energy: 1, stiffness: 2, availableMinutes: 5 });
  const codes = plan.alerts.map((a) => a.code);
  assert.ok(codes.includes("low_steps"));
  assert.ok(codes.includes("low_energy"));
});
