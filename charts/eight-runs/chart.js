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
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
