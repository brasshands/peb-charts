/* 06d · results-cost – Cost per run vs mean score
   Figma 1456:160 · width wide · interactions: point hover; table sort */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Cost per run vs mean score",
  };
  // --------------------------------------------------------------------

  PEB.register("results-cost", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
