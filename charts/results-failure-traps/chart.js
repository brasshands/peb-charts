/* 06e · results-failure-traps – Trap-encounter heatmap
   Figma 1456:161 · width wide · interactions: cell hover */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Trap-encounter heatmap",
  };
  // --------------------------------------------------------------------

  PEB.register("results-failure-traps", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
