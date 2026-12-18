/* 06c · results-per-task – Heatmap tasks × models
   Figma 1456:159 · width wide · interactions: cell hover ring + dim others 40%; dark tooltip with swatch */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Heatmap tasks × models",
  };
  // --------------------------------------------------------------------

  PEB.register("results-per-task", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
