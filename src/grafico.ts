// Deterministic SVG chart from the demo routine (byte-for-byte stable).
import { analyze, DEMO_INPUT } from "./core.ts";

export function graficoSvg(): string {
  const plan = analyze({ ...DEMO_INPUT });
  const max = Math.max(...plan.routine.map((s) => s.seconds));
  const W = 880, rowH = 44, H = 90 + plan.routine.length * rowH;
  let bars = "";
  plan.routine.forEach((s, i) => {
    const y = 70 + i * rowH;
    const w = Math.round((s.seconds / max) * 520);
    const color = i % 2 === 0 ? "#22d3ee" : "#a3e635";
    bars += '<text x="24" y="' + (y + 20) + '" fill="#ecfeff" font-size="16">' + s.code + "</text>"
      + '<rect x="170" y="' + y + '" width="' + w + '" height="26" rx="8" fill="' + color + '"/>'
      + '<text x="' + (182 + w) + '" y="' + (y + 20) + '" fill="#93b8c4" font-size="15">' + s.seconds + "s</text>";
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" font-family="sans-serif">'
    + '<rect width="' + W + '" height="' + H + '" fill="#04121a"/>'
    + '<text x="24" y="40" fill="#ecfeff" font-size="22" font-weight="bold">ARA 1113 · Demo stretch routine (seconds)</text>'
    + bars + "</svg>\n";
}
