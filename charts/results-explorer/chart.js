/* 06 · results-explorer – Results table, 39 agents
   Figma 1419:1321 · width wide · interactions: view tabs (06/06b/06c/06d/06e); domain pills All/Data/Infra/SRE/ML/Product; task set All 41 / Showdown 11 / Remaining 30; mini-swe toggle; column sort */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Results table, 39 agents",
  };
  // --------------------------------------------------------------------

  PEB.register("results-explorer", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
