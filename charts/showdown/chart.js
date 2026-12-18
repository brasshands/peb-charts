/* 09 · showdown – Showdown: 11 tasks walkthrough
   Figma 1419:3239 · width wide · interactions: none */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Showdown: 11 tasks walkthrough",
  };
  // --------------------------------------------------------------------

  PEB.register("showdown", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
