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
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
