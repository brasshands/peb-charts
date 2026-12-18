/* 04 · five-realities – Arc diagram + Stage x/6 card
   Figma 1419:1080 · width full · interactions: step through 6 stages */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Arc diagram + Stage x/6 card",
  };
  // --------------------------------------------------------------------

  PEB.register("five-realities", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
