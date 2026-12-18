/* 07 · env-traps – Failure causes by domain
   Figma 1419:2285 · width wide · interactions: bar hover */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Failure causes by domain",
  };
  // --------------------------------------------------------------------

  PEB.register("env-traps", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
