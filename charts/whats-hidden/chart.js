/* 01 · whats-hidden – Agent sees vs hidden state
   Figma 1419:352 · width wide · interactions: none */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    title: "Agent sees vs hidden state",
  };
  // --------------------------------------------------------------------

  PEB.register("whats-hidden", (root, data, { h }) => {
    // Placeholder render: headline + raw data, so the preview shows the wiring works.
    root.append(
      h("h3", { class: "peb-chart__title" }, TUNE.title),
      h("pre", { class: "peb-data", style: "white-space:pre-wrap;color:var(--gray-50)" }, JSON.stringify(data, null, 2))
    );
  });
})();
