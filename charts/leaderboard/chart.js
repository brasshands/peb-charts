/* 03 · leaderboard – How agents score on 41 live tasks
   Figma 1419:852 · width wide · interactions: tabs: pass@8 / pass@4 / pass@1 / pass^8 / Mean / False green / Critical failures */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "How agents score on 41 live tasks",
  };
  // --------------------------------------------------------------------

  PEB.register("leaderboard", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
