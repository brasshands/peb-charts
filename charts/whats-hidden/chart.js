/* 01 · whats-hidden – Agent sees vs hidden state
   Figma 1419:352 · width wide · interactions: none (traffic squares flow along backend1 → downloads).
   Cards are HTML in a 3-column grid; connectors are an SVG overlay measured from the cards, so they follow the layout at any width.
   Below TUNE.stackBelow (container width) the cards stack in one column and the overlay is hidden. */
(function () {
  // ---- TUNE ----------------------------------------------------------
  const TUNE = {
    stackBelow: 900,        // px of chart width; narrower = single column, no connector overlay
    marker: 12,             // connector squares, px
    calloutDrop: 112,       // px from top of row 2 to the callout box (Figma 485 − 373)
    calloutNodeDrop: 20,    // px from top of row 2 to the red node on the backend2 line
    trafficFlow: true,      // green squares travel backend1 → downloads; false = static at Figma positions
    flowSeconds: 2.4,       // one square's trip
    animate: true,          // cards rise in on scroll
    stagger: 70,            // ms between cards
    inViewThreshold: 0.25,
  };
  // --------------------------------------------------------------------

  const NS = "http://www.w3.org/2000/svg";
  const order = ["consul", "haproxy", "runtime", "downloads", "downloadsB"];

  PEB.register("whats-hidden", (root, data, { h, reducedMotion }) => {
    const check = () => {
      const s = document.createElementNS(NS, "svg");
      s.setAttribute("viewBox", "0 0 20 20"); s.setAttribute("class", "wh__check"); s.setAttribute("aria-hidden", "true");
      s.innerHTML = '<rect width="20" height="20"/><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke-width="2"/>';
      return s;
    };

    const line = (l) => {
      if (l.label) {
        return h("li", { class: "wh__line wh__line--leader" },
          h("span", null, l.label),
          h("span", { class: "wh__dots", "aria-hidden": "true" }),
          h("span", { class: "wh__value" }, l.value),
          l.check ? check() : null);
      }
      return h("li", { class: `wh__line${l.tone ? " is-" + l.tone : ""}`, "data-id": l.id },
        h("span", null, l.text),
        l.badge ? h("span", { class: `wh__badge is-${l.badge.tone}` }, l.badge.label) : null);
    };

    const cards = order.map((key, i) => {
      const n = data.nodes[key];
      return h("div", { class: `wh__card wh__card--${key}`, "data-key": key, style: `--accent: var(${n.accent}); --i: ${i}` },
        h("h4", { class: "wh__title" }, n.title),
        h("ul", { class: "wh__lines" }, n.lines.map(line)));
    });

    const callout = h("div", { class: "wh__callout", style: `--drop: ${TUNE.calloutDrop}px; --i: 5` },
      h("p", { class: "wh__flag" }, data.callout.flag),
      h("p", { class: "wh__note" }, data.callout.note));

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "wh__wires"); svg.setAttribute("aria-hidden", "true");

    const map = h("div", { class: "wh__map", "aria-hidden": "true" }, cards, callout, svg);
    root.append(
      h("div", { class: "wh__head" },
        h("h3", { class: "peb-chart__title" }, data.title),
        h("p", { class: "peb-chart__meta wh__meta" }, data.meta)),
      h("p", { class: "peb-sr" }, data.summary),
      map);

    // ---- connectors ----
    const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
    const card = (k) => map.querySelector(`[data-key="${k}"]`);
    const lineEl = (id) => map.querySelector(`[data-id="${id}"]`);

    function draw() {
      svg.replaceChildren();
      const stacked = root.clientWidth < TUNE.stackBelow;
      root.classList.toggle("is-stacked", stacked);
      if (stacked) return;

      const m = map.getBoundingClientRect();
      const r = (e) => { const b = e.getBoundingClientRect(); return { l: b.left - m.left, r: b.right - m.left, t: b.top - m.top, b: b.bottom - m.top, cx: (b.left + b.right) / 2 - m.left, cy: (b.top + b.bottom) / 2 - m.top }; };
      const C = r(card("consul")), H = r(card("haproxy")), R = r(card("runtime")), D = r(card("downloads")), B = r(card("downloadsB"));
      const K = r(callout);
      const y1 = r(lineEl("backend1")).cy, y2 = r(lineEl("backend2")).cy;
      const yD = r(lineEl("current")).cy, yB = r(lineEl("stale")).cy;
      const gL = (C.r + H.l) / 2, gR = (H.r + R.l) / 2;
      const s = TUNE.marker, half = s / 2;

      const path = (d, cls) => svg.append(el("path", { d, class: cls }));
      const sq = (x, y, cls) => svg.append(el("rect", { x: x - half, y: y - half, width: s, height: s, class: cls }));

      // Consul → HAProxy, HAProxy → Runtime Socket (mid-height of row 1)
      const yRow1 = C.cy;
      path(`M${C.r} ${yRow1}H${H.l}`, "wh__wire");
      path(`M${H.r} ${yRow1}H${R.l}`, "wh__wire");
      // backend1 → Downloads
      path(`M${H.l} ${y1}H${gL}V${yD}H${D.r}`, "wh__wire");
      // backend2 → Downloads B (dormant, impulse)
      path(`M${H.r} ${y2}H${gR}V${yB}H${B.l}`, "wh__wire is-dormant");
      // callout leader: node on the backend2 line → over → down to the callout box
      const yNode = B.t + TUNE.calloutNodeDrop;
      path(`M${gR} ${yNode}H${K.cx}V${K.t}`, "wh__wire is-callout");

      sq(C.r, yRow1, "wh__sq"); sq(H.r, yRow1, "wh__sq");
      sq(D.r, yD, "wh__sq"); sq(H.r, y2, "wh__sq");
      const v = yB - y2;
      sq(gR, y2 + v * 0.12, "wh__sq is-dormant"); sq(gR, yB - v * 0.12, "wh__sq is-dormant");
      sq(gR, yNode, "wh__sq is-node");

      // traffic on backend1's vertical
      const len = yD - y1;
      [0.25, 0.46, 0.67].forEach((f, i) => {
        const flow = TUNE.trafficFlow && !reducedMotion;
        const rect = el("rect", { x: gL - half, y: (flow ? y1 : y1 + len * f) - half, width: s, height: s, class: "wh__sq is-traffic" + (flow ? " is-flow" : "") });
        if (flow) rect.setAttribute("style", `--d:${len}px; --t:${TUNE.flowSeconds}s; animation-delay:${-(TUNE.flowSeconds / 3) * (2 - i)}s`);
        svg.append(rect);
      });
    }

    draw();
    new ResizeObserver(draw).observe(root);
    if (document.fonts) document.fonts.ready.then(draw);

    // ---- reveal ----
    if (!TUNE.animate || reducedMotion) { root.classList.add("is-in"); return; }
    root.classList.add("is-armed");
    root.style.setProperty("--stagger", TUNE.stagger + "ms");
    const io = new IntersectionObserver(([e]) => {
      root.classList.toggle("is-in", e.isIntersecting || root.classList.contains("is-in"));
      root.classList.toggle("is-offscreen", !e.isIntersecting);
    }, { threshold: TUNE.inViewThreshold });
    io.observe(root);
  });
})();
