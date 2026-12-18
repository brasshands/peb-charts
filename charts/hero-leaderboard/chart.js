/* 00 · hero-leaderboard – Hero pass@8 top 10. Figma 1419:123, medium 899.
   Dark ranked bar list, winner row highlighted, bottom fade. "Show all" appears only when data has more rows than visibleRows. */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    visibleRows: 10,
    leaderShare: 445 / 539,   // leader's bar as a share of the bar column (Figma: 445px of 539px)
    animate: true,
    duration: 900,            // ms per bar
    stagger: 60,              // ms between rows
    inViewThreshold: 0.3,
    logoPath: "shared/logos/", // + <provider>.svg – provider marks ship as files, never redrawn
  };
  // --------------------------------------------------------------------

  PEB.register("hero-leaderboard", async (root, data, { h, modelColor, reducedMotion }) => {
    const rows = [...data.rows].sort((a, b) => a.rank - b.rank);
    const max = Math.max(...rows.map(r => r.value));
    const fmt = v => v.toFixed(1) + data.unit;
    const base = PEB.TUNE.base;

    const colors = await Promise.all(rows.map(async r => {
      const c = await modelColor(r.model);
      return c.includes("--model-other") && data.otherColor ? `var(${data.otherColor})` : c;
    }));

    // Eyebrow is NOT part of the chart: it comes from the CMS "Hero Chart Label" field above the embed.
    const list = h("ol", { class: "peb-hero__list", "aria-label": data.ariaLabel || `Top ${rows.length} models by ${data.metric}` },
      rows.map((r, i) => {
        const logo = h("img", { class: "peb-hero__logo", src: base + TUNE.logoPath + r.provider + ".svg", alt: "", "aria-hidden": "true",
          onerror: e => { e.target.style.visibility = "hidden"; } });
        const fill = h("span", { class: "peb-hero__fill" });
        fill.style.setProperty("--w", (r.value / max) * TUNE.leaderShare * 100 + "%");
        fill.style.setProperty("--delay", i * TUNE.stagger + "ms");
        fill.style.setProperty("--dur", TUNE.duration + "ms");
        const li = h("li", { class: ["peb-hero__row", i === 0 && "is-winner", i >= TUNE.visibleRows && "is-hidden"].filter(Boolean).join(" ") },
          h("span", { class: "peb-hero__rank", "aria-hidden": "true" }, String(r.rank).padStart(2, "0")),
          logo,
          h("span", { class: "peb-hero__name" }, r.model),
          h("span", { class: "peb-hero__bar", "aria-hidden": "true" }, fill),
          h("span", { class: "peb-hero__value" }, h("span", { class: "peb-sr" }, `rank ${r.rank}, ${data.metric} `), fmt(r.value)),
        );
        li.style.setProperty("--bar", colors[i]);
        return li;
      }));

    const card = h("div", { class: "peb-hero__card" }, list, h("div", { class: "peb-hero__fade", "aria-hidden": "true" }));

    const hidden = rows.length - TUNE.visibleRows;
    if (hidden > 0) {
      const btn = h("button", { class: "peb-hero__more", type: "button", "aria-expanded": "false" }, `Show all ${data.totalModels || rows.length}`);
      btn.addEventListener("click", () => {
        const open = card.classList.toggle("is-expanded");
        list.querySelectorAll(".peb-hero__row").forEach((li, i) => li.classList.toggle("is-hidden", !open && i >= TUNE.visibleRows));
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? `Show top ${TUNE.visibleRows}` : `Show all ${data.totalModels || rows.length}`;
      });
      card.append(btn);
    }

    root.append(card);

    // Grow bars once on scroll-in (instantly if reduced motion or no IntersectionObserver)
    if (!TUNE.animate || reducedMotion || !("IntersectionObserver" in window)) {
      card.querySelectorAll(".peb-hero__fill").forEach(f => (f.style.transition = "none"));
      card.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { card.classList.add("is-in"); io.disconnect(); }
    }, { threshold: TUNE.inViewThreshold });
    io.observe(card);
  });
})();
