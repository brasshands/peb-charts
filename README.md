# PEB blog charts

Embeds for the Arcfront post **"Production Engineering Benchmark: Grading AI Agents on Live Production Systems"**. Each chart is a standalone HTML/CSS/JS embed dropped into Webflow rich text as a `.w-embed`.

Design source: Figma `8Es9PVZV5p39R4tUuOHznB`, working copy section `1419:78`, `post_body` `1419:245`. Full decisions are in the handoff doc (`PEB-blog-charts-handoff.md` in the Arcfront project).

## Layout

```
charts.config.json      registry: slug, Figma node, width, owner, status, interactions, data status, open questions
shared/
  tokens.css            brand, gray, semantic, model and theme vars ([data-theme="dark"|"light"])
  base.css              line spec, tabs, pills, tooltip, heatmap hover, table, "best" box
  fonts.css             local preview only (Webflow self-hosts the fonts)
  models.json           model > color token (unlisted = grey "other")
  peb.js                runtime: PEB.register(slug, render), data fetch, h(), tooltip()
charts/<slug>/
  index.html            local preview
  chart.css             GLOBAL / TABLET <=991 / PHONE <=767 blocks, scoped to [data-chart]
  chart.js              TUNE block at top, then PEB.register
  data.json             the only place numbers live
  embed.html            paste-ready Webflow embed (loads from jsDelivr)
webflow/rich-text.css   .post_rich-text width rules (site-wide custom code)
scripts/
  scaffold.mjs          creates missing chart files from the config (never overwrites)
  check.mjs             missing files, raw hex / alpha in chart CSS, data TODOs, data cross-checks
```

## Workflow

```
node scripts/scaffold.mjs     # after adding a chart to charts.config.json
node scripts/check.mjs        # before every push
npx serve .                   # previews at /charts/<slug>/
```

Mount point in Webflow: `<div class="peb-chart" data-chart="<slug>" data-width="medium|wide|full">`. Shared CSS and `peb.js` load once per page even with many embeds. Pin `@main` in `embed.html` to a tag before launch so a push can't change the live post.

## Rules (from the handoff)

- Widths: medium 899 (hero), wide 1360 (most charts), full 1520 (five-realities). Content must reach both edges of the 1360.
- Neutrals are gray tokens, never transparency. Lines gray/20; baseline void; no y-axis line or ticks.
- Saans / Construct Mono / Reclett only, no Inter. Plain `>` and `–`, no arrow glyphs.
- Data comes from `data.json`, never markup. Real text, table fallbacks, keyboard-reachable tabs and tooltips, `prefers-reduced-motion`.
- Provider logos ship as files in Webflow, not redrawn.
- `showdown` is Serge's; the folder only exists so it shares tokens and the runtime.
