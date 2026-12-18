// Creates charts/<slug>/{index.html, chart.css, chart.js, data.json, embed.html} for every chart in
// charts.config.json. Never overwrites an existing file, so it's safe to re-run after adding a chart.
// Usage: node scripts/scaffold.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(root, "charts.config.json"), "utf8"));
const CDN = "https://cdn.jsdelivr.net/gh/brasshands/peb-charts@main/";

const put = (path, body) => {
  if (existsSync(path)) return false;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, body);
  return true;
};

const indexHtml = c => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.n} · ${c.slug} – PEB chart preview</title>
<link rel="stylesheet" href="../../shared/fonts.css">
<link rel="stylesheet" href="../../shared/tokens.css">
<link rel="stylesheet" href="../../shared/base.css">
<link rel="stylesheet" href="chart.css">
<style>body{margin:0;padding:80px 0;background:#fff} .frame{max-width:1520px;margin:auto;padding:0 80px;box-sizing:border-box} @media(max-width:767px){body{padding:24px 0}.frame{padding:0 16px}}</style>
</head>
<body>
<!-- Preview only. Figma: ${c.figma ?? "n/a"} · width: ${c.width} -->
<div class="frame">
  <div class="peb-chart" data-chart="${c.slug}" data-width="${c.width}"></div>
</div>
<script src="../../shared/peb.js" data-base="../../"></script>
<script src="chart.js"></script>
</body>
</html>
`;

const chartCss = c => `/* ${c.n} · ${c.slug} – ${c.name}
   Scope every rule under .peb-chart[data-chart="${c.slug}"]. Tokens only, no raw hexes, no alpha neutrals. */

/* ===== GLOBAL ===== */
.peb-chart[data-chart="${c.slug}"] {}

/* ===== TABLET (<=991px) ===== */
@media (max-width: 991px) {
}

/* ===== PHONE (<=767px) ===== */
@media (max-width: 767px) {
}
`;

const chartJs = c => `/* ${c.n} · ${c.slug} – ${c.name}
   Figma ${c.figma ?? "n/a"} · width ${c.width} · interactions: ${(c.interactions || []).join("; ") || "none"} */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: ${JSON.stringify(c.name)},
  };
  // --------------------------------------------------------------------

  PEB.register(${JSON.stringify(c.slug)}, (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
`;

const dataJson = c => JSON.stringify({ _todo: c.data?.missing || "fill from source", _source: c.data?.source || null }, null, 2) + "\n";

// Webflow .w-embed snippet. CSS/JS load from jsDelivr; shared files dedupe via the id checks.
const embedHtml = c => `<!-- ${c.n} · ${c.slug} – paste into a Webflow Embed inside .post_rich-text -->
<div class="peb-chart" data-chart="${c.slug}" data-width="${c.width}"></div>
<script>
(function(){var b="${CDN}",d=document;
function css(id,h){if(d.getElementById(id))return;var l=d.createElement("link");l.id=id;l.rel="stylesheet";l.href=b+h;d.head.appendChild(l)}
function js(id,h,cb){var s=d.getElementById(id);if(s){s.dataset.ready?cb&&cb():s.addEventListener("load",cb);return}s=d.createElement("script");s.id=id;s.src=b+h;s.dataset.base=b;s.onload=function(){s.dataset.ready=1;cb&&cb()};d.head.appendChild(s)}
css("peb-tokens","shared/tokens.css");css("peb-base","shared/base.css");css("peb-${c.slug}","charts/${c.slug}/chart.css");
js("peb-runtime","shared/peb.js",function(){js("peb-js-${c.slug}","charts/${c.slug}/chart.js")});})();
</script>
`;

let made = [];
for (const c of cfg.charts) {
  if (c.isChart === false) continue;
  const dir = join(root, "charts", c.slug);
  for (const [f, fn] of [["index.html", indexHtml], ["chart.css", chartCss], ["chart.js", chartJs], ["data.json", dataJson], ["embed.html", embedHtml]]) {
    if (put(join(dir, f), fn(c))) made.push(`charts/${c.slug}/${f}`);
  }
}
console.log(made.length ? `created ${made.length} files\n` + made.join("\n") : "nothing new");
