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
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
