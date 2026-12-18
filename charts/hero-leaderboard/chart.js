/* 00 · hero-leaderboard – Hero pass@8 top 10
   Figma n/a · width medium · interactions: show-all-39 toggle */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Hero pass@8 top 10",
  };
  // --------------------------------------------------------------------

  PEB.register("hero-leaderboard", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
