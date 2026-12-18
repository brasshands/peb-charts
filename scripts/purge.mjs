// Purge jsDelivr's @main cache for every file the charts load, so a fresh push shows up right away.
// Run after `git push`:  node scripts/purge.mjs            (all files)
//                        node scripts/purge.mjs whats-hidden (shared files + one chart)
import { readdirSync, existsSync } from "node:fs";

const REPO = "brasshands/peb-charts", REF = "main";
const only = process.argv[2];
const files = ["shared/tokens.css", "shared/base.css", "shared/fonts.css", "shared/peb.js", "shared/models.json"];
for (const slug of readdirSync("charts")) {
  if (only && slug !== only) continue;
  for (const f of ["chart.js", "chart.css", "data.json"]) if (existsSync(`charts/${slug}/${f}`)) files.push(`charts/${slug}/${f}`);
}

let ok = 0;
for (let i = 0; i < files.length; i += 8) {
  await Promise.all(files.slice(i, i + 8).map(async (f) => {
    const res = await fetch(`https://purge.jsdelivr.net/gh/${REPO}@${REF}/${f}`);
    const body = await res.json().catch(() => ({}));
    const good = res.ok && body.status !== "error";
    if (good) ok++;
    console.log(`${good ? "✓" : "✗"} ${f}`);
  }));
}
console.log(`\n${ok}/${files.length} purged. Hard-refresh the page (Cmd+Shift+R).`);
