/* 02 · eight-runs – INFRA-4236: 8 runs per model
   Figma 1419:564 · width wide · interactions: hover tooltip per cluster */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "INFRA-4236: 8 runs per model",
  };
  // --------------------------------------------------------------------

  PEB.register("eight-runs", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
