/* 06b · results-reliability – pass@k curves k=1–8
   Figma 1456:158 · width wide · interactions: shares tabs + filters with 06 */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "pass@k curves k=1–8",
  };
  // --------------------------------------------------------------------

  PEB.register("results-reliability", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
