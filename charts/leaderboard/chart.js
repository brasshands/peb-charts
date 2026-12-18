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
      h("p", { class: "peb-chart__meta", style: "margin:12px 0 0;padding:48px 24px;border:1px dashed var(--gray-20);text-align:center" }, "Chart in progress")
    );
  });
})();
