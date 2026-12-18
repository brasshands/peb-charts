/* 08 · false-greens – False greens vs critical failures
   Figma 1419:2608 · width wide · interactions: point/group hover; table sort */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "False greens vs critical failures",
  };
  // --------------------------------------------------------------------

  PEB.register("false-greens", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
