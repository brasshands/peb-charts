/* PEB charts – shared runtime. Loaded once per page; each chart.js calls PEB.register(slug, render).
   Mount point in Webflow: <div class="peb-chart" data-chart="<slug>"></div> */
(function () {
  if (window.PEB) return;

  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    // Base URL the charts are served from (jsDelivr off the GitHub repo). Overridden by data-base on the script tag.
    base: "https://cdn.jsdelivr.net/gh/brasshands/peb-charts@main/",
    tooltipOffset: 12,
  };
  // --------------------------------------------------------------------

  const script = document.currentScript;
  if (script && script.dataset.base) TUNE.base = script.dataset.base;

  const registry = {};
  let models = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  async function getModels() {
    if (!models) models = fetch(TUNE.base + "shared/models.json").then(r => r.json());
    return models;
  }

  async function modelColor(name) {
    const m = await getModels();
    return `var(${(m.models[name] || m.fallback).var})`;
  }

  async function mount(el) {
    const slug = el.dataset.chart;
    if (el.dataset.mounted || !registry[slug]) return;
    el.dataset.mounted = "1";
    const data = await fetch(TUNE.base + `charts/${slug}/data.json`).then(r => r.json());
    registry[slug](el, data, { TUNE, modelColor, getModels, reducedMotion: reducedMotion.matches, h, tooltip });
  }

  function register(slug, render) {
    registry[slug] = render;
    document.querySelectorAll(`.peb-chart[data-chart="${slug}"]`).forEach(mount);
  }

  // Tiny element helper: h("div", {class: "x"}, "text", child)
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null) el.append(k.nodeType ? k : String(k));
    return el;
  }

  // One dark tooltip per chart. show(html, x, y) relative to the chart root.
  function tooltip(root) {
    root.style.position = root.style.position || "relative";
    const tip = h("div", { class: "peb-tooltip", "data-theme": "dark", role: "tooltip", hidden: true });
    root.append(tip);
    return {
      show(content, x, y) {
        tip.replaceChildren(content);
        tip.hidden = false;
        const max = root.clientWidth - tip.offsetWidth;
        tip.style.left = Math.min(x + TUNE.tooltipOffset, max) + "px";
        tip.style.top = y + TUNE.tooltipOffset + "px";
      },
      hide() { tip.hidden = true; },
    };
  }

  window.PEB = { register, h, modelColor, TUNE };
})();
