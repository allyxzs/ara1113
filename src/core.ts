// ARA 1113 · Daily Movement Support — pure core (no I/O).
// General movement support only: not medical advice or physiotherapy.

export interface DayInput {
  sittingMinutes: number;
  minutesSinceLastBreak: number;
  breaksTaken: number;
  steps: number;
  energy: number; // 1..5 self-reported
  stiffness: number; // 1..5 self-reported
  availableMinutes: number;
}

export interface RoutineStep { code: string; seconds: number; note: string }
export interface Alert { code: string; level: string }
export interface BreakPlan {
  summary: Record<string, number | string>;
  items: { code: string; value: string; note: string }[];
  alerts: Alert[];
  routine: RoutineStep[];
}

const POOL: { code: string; seconds: number; note: string; when: (d: DayInput) => number }[] = [
  { code: "neck", seconds: 60, note: "both", when: (d) => d.stiffness * 2 },
  { code: "shoulders", seconds: 60, note: "gentle", when: (d) => d.stiffness + d.sittingMinutes / 120 },
  { code: "hips", seconds: 60, note: "both", when: (d) => d.sittingMinutes / 90 },
  { code: "back", seconds: 45, note: "posture", when: (d) => d.stiffness * 1.5 },
  { code: "legs", seconds: 45, note: "posture", when: (d) => 6 - Math.min(d.steps / 1500, 5) },
  { code: "wrists", seconds: 45, note: "both", when: (d) => d.sittingMinutes / 150 },
  { code: "walk", seconds: 120, note: "easy", when: (d) => (d.steps < 3000 ? 9 : 3) + (6 - d.energy) },
  { code: "breath", seconds: 60, note: "gentle", when: (d) => 6 - d.energy },
];

function num(v: unknown, name: string, min: number, max: number): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(name + " must be between " + min + " and " + max);
  return n;
}

export function validate(raw: Record<string, unknown>): DayInput {
  return {
    sittingMinutes: num(raw.sittingMinutes ?? 0, "sittingMinutes", 0, 1440),
    minutesSinceLastBreak: num(raw.minutesSinceLastBreak ?? 0, "minutesSinceLastBreak", 0, 1440),
    breaksTaken: num(raw.breaksTaken ?? 0, "breaksTaken", 0, 100),
    steps: num(raw.steps ?? 0, "steps", 0, 100000),
    energy: num(raw.energy ?? 3, "energy", 1, 5),
    stiffness: num(raw.stiffness ?? 3, "stiffness", 1, 5),
    availableMinutes: num(raw.availableMinutes ?? 5, "availableMinutes", 1, 60),
  };
}

export function movementScore(d: DayInput): number {
  const stepsPart = Math.min(d.steps / 8000, 1) * 40;
  const breaksPart = Math.min(d.breaksTaken / 6, 1) * 30;
  const stiffnessPart = ((6 - d.stiffness) / 5) * 15;
  const energyPart = (d.energy / 5) * 15;
  return Math.round((stepsPart + breaksPart + stiffnessPart + energyPart) * 10) / 10;
}

export function band(score: number): string {
  if (score >= 75) return "active";
  if (score >= 50) return "moving";
  if (score >= 30) return "low";
  return "very-still";
}

export function breakInterval(d: DayInput): number {
  if (d.stiffness >= 4 || d.sittingMinutes > 360) return 25;
  if (d.sittingMinutes > 180 || d.stiffness === 3) return 30;
  return 45;
}

export function buildRoutine(d: DayInput): RoutineStep[] {
  const budget = Math.round(d.availableMinutes * 60);
  const ranked = [...POOL].sort((a, b) => b.when(d) - a.when(d));
  const steps: RoutineStep[] = [];
  let used = 0;
  for (const p of ranked) {
    if (used + p.seconds <= budget) {
      steps.push({ code: p.code, seconds: p.seconds, note: p.note });
      used += p.seconds;
    }
  }
  if (steps.length === 0) steps.push({ code: "breath", seconds: budget, note: "gentle" });
  return steps;
}

export function analyze(raw: Record<string, unknown>): BreakPlan {
  const d = validate(raw);
  const score = movementScore(d);
  const interval = breakInterval(d);
  const nextBreak = Math.max(0, interval - d.minutesSinceLastBreak);
  const routine = buildRoutine(d);
  const alerts: Alert[] = [];
  if (d.minutesSinceLastBreak >= 90) alerts.push({ code: "long_sitting", level: "high" });
  else if (d.minutesSinceLastBreak >= interval) alerts.push({ code: "long_sitting", level: "medium" });
  if (d.steps < 2000) alerts.push({ code: "low_steps", level: "medium" });
  if (d.stiffness >= 4) alerts.push({ code: "high_stiffness", level: "medium" });
  if (d.energy <= 2) alerts.push({ code: "low_energy", level: "low" });
  return {
    summary: {
      score, band: band(score), intervalMin: interval, nextBreakInMin: nextBreak,
      routineSeconds: routine.reduce((a, s) => a + s.seconds, 0), routineSteps: routine.length,
    },
    items: routine.map((s) => ({ code: s.code, value: s.seconds + "s", note: s.note })),
    alerts, routine,
  };
}

export const DEMO_INPUT: DayInput = {
  sittingMinutes: 420, minutesSinceLastBreak: 95, breaksTaken: 3,
  steps: 2600, energy: 3, stiffness: 4, availableMinutes: 5,
};
export const DEMO_DATE = "2026-12-17";
