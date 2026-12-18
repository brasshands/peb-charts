// Sanity checks on chart data and CSS. Usage: node scripts/check.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = p => JSON.parse(readFileSync(join(root, p), "utf8"));
const cfg = read("charts.config.json");
const models = read("shared/models.json").models;
const out = [];
const warn = (slug, msg) => out.push(`  ${slug}: ${msg}`);

// 1. every chart has its 5 files and no raw hex / alpha neutrals in chart.css
for (const c of cfg.charts.filter(c => c.isChart !== false)) {
  for (const f of ["index.html", "chart.css", "chart.js", "data.json", "embed.html"])
    if (!existsSync(join(root, "charts", c.slug, f))) warn(c.slug, `missing ${f}`);
  const css = join(root, "charts", c.slug, "chart.css");
  if (existsSync(css)) {
    const s = readFileSync(css, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    if (/#[0-9a-f]{3,8}\b/i.test(s)) warn(c.slug, "raw hex in chart.css – use tokens");
    if (/rgba?\([^)]*(0?\.\d|\/)/.test(s)) warn(c.slug, "transparent color in chart.css – neutrals must be solid gray tokens");
  }
  const d = read(`charts/${c.slug}/data.json`);
  if (d._todo) warn(c.slug, `data TODO – ${d._todo}`);
}

// 2. data cross-checks
const cost = read("charts/results-cost/data.json");
for (const r of cost.rows) {
  if (r.costPerRun == null) continue;
  const calc = r.costPerRun / r.score, diff = Math.abs(calc - r.costPerPoint) / r.costPerPoint;
  if (diff > 0.03) warn("results-cost", `${r.model} $/point ${r.costPerPoint} vs $/run÷score ${calc.toFixed(2)} (${(diff * 100).toFixed(1)}% off)`);
}
const er = read("charts/eight-runs/data.json");
for (const m of er.models) {
  const n = Object.values(m.runs).reduce((a, b) => a + b, 0);
  if (n !== er.runsPerModel) warn("eight-runs", `${m.model} has ${n} runs, expected ${er.runsPerModel}`);
  if (m.runs.durable !== m.passed) warn("eight-runs", `${m.model} passed ${m.passed} but ${m.runs.durable} durable runs`);
}
const env = read("charts/env-traps/data.json");
for (const d of env.domains) {
  const t = Object.values(d.values).reduce((a, b) => a + (b || 0), 0);
  if (Math.abs(t - 100) > 2) warn("env-traps", `${d.label} sums to ${t}% (blanks: ${Object.entries(d.values).filter(([, v]) => v == null).map(([k]) => k).join(", ") || "none"})`);
}
const inside = env.insideWork.reasons.reduce((a, r) => a + r.value, 0);
if (inside !== env.insideWork.total) warn("env-traps", `inside-work reasons sum to ${inside}, not ${env.insideWork.total}`);
const hero = read("charts/hero-leaderboard/data.json");
for (const r of hero.rows) {
  const k = Math.round((r.value / 100) * 41);
  if (Math.abs((k / 41) * 100 - r.value) > 0.06) warn("hero-leaderboard", `${r.model} ${r.value}% is not k/41 (nearest ${k}/41 = ${((k / 41) * 100).toFixed(1)}%)`);
}

// 3. models named in data that have no color (render grey – fine for 'other', flag for highlighted ones)
const named = new Set([...hero.rows.map(r => r.model), ...er.models.map(m => m.model), ...cost.rows.slice(0, 6).map(r => r.model)]);
for (const m of named) if (!models[m]) warn("models", `${m} is highlighted but has no color in models.json`);

console.log(out.length ? `${out.length} notes:\n${out.join("\n")}` : "all clear");
