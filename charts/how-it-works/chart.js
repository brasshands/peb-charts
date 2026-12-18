/* 05 · how-it-works – Agent sees vs Verifier replays
   Figma 1419:1156 · width wide · interactions: none */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Agent sees vs Verifier replays",
  };
  // --------------------------------------------------------------------

  PEB.register("how-it-works", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
