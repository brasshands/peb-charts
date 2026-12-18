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
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
