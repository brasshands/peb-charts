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
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
