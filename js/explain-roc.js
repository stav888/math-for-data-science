// Interactive visual essay: ROC & AUC.
// Pattern: chapter rail + scrolly + sticky ROC curve + threshold on score strip.
// Open at #/explain/roc-auc.
(function () {
  "use strict";

  const SEED = 23;
  const N_POS = 28;
  const N_NEG = 42;

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function randn(rng) {
    let u = 0, v = 0;
    while (!u) u = rng();
    while (!v) v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function pct(x) { return Math.round((x || 0) * 100); }
  function f2(x) { return (Math.round(x * 100) / 100).toFixed(2); }

  function cssVars() {
    const s = getComputedStyle(document.documentElement);
    return {
      paper: s.getPropertyValue("--paper").trim() || "#ecebe7",
      ink: s.getPropertyValue("--ink").trim() || "#26251e",
      faint: s.getPropertyValue("--ink-faint").trim() || "#5f5d55",
      accent: s.getPropertyValue("--accent").trim() || "#2456d6",
      good: s.getPropertyValue("--good").trim() || "#16624a",
      bad: s.getPropertyValue("--bad").trim() || "#a8322d",
      rule: s.getPropertyValue("--rule").trim() || "#cfcdc7",
      pos: "#5b6fe8",
      neg: "#e070d0"
    };
  }

  function makeScores() {
    const rng = mulberry32(SEED);
    const pts = [];
    for (let i = 0; i < N_POS; i++) pts.push({ id: "p" + i, y: 1, s: clamp(0.68 + 0.18 * randn(rng), 0.02, 0.98) });
    for (let i = 0; i < N_NEG; i++) pts.push({ id: "n" + i, y: 0, s: clamp(0.32 + 0.18 * randn(rng), 0.02, 0.98) });
    return pts;
  }

  function confusion(pts, thr) {
    let tp = 0, fp = 0, tn = 0, fn = 0;
    pts.forEach(p => {
      const pred = p.s >= thr;
      if (pred && p.y) tp++;
      else if (pred && !p.y) fp++;
      else if (!pred && !p.y) tn++;
      else fn++;
    });
    const tpr = tp + fn === 0 ? 0 : tp / (tp + fn);
    const fpr = fp + tn === 0 ? 0 : fp / (fp + tn);
    return { tp, fp, tn, fn, tpr, fpr };
  }

  function rocCurve(pts) {
    const scores = [...new Set(pts.map(p => p.s))].sort((a, b) => b - a);
    const thrList = [1.01, ...scores, 0];
    const curve = [];
    thrList.forEach(thr => {
      const m = confusion(pts, thr);
      curve.push({ thr, tpr: m.tpr, fpr: m.fpr });
    });
    // ensure (0,0) and (1,1)
    curve.sort((a, b) => a.fpr - b.fpr || a.tpr - b.tpr);
    return curve;
  }

  function auc(curve) {
    let a = 0;
    for (let i = 1; i < curve.length; i++) {
      const x0 = curve[i - 1].fpr, x1 = curve[i].fpr;
      const y0 = curve[i - 1].tpr, y1 = curve[i].tpr;
      a += (x1 - x0) * (y0 + y1) / 2;
    }
    return a;
  }

  function render(main, opts) {
    const home = opts.home || "#/";
    const pts = makeScores();
    let thr = 0.5;
    let scrollIndex = 0;
    const curve = rocCurve(pts);
    const area = auc(curve);

    const CHAPTERS = [
      { id: "ch-scores", label: "Scores" },
      { id: "ch-thr", label: "Threshold" },
      { id: "ch-roc", label: "ROC" },
      { id: "ch-auc", label: "AUC" },
      { id: "ch-use", label: "When to use" }
    ];

    const steps = [
      {
        title: "A score for every case",
        anchor: "ch-scores",
        ch: "ch-scores",
        body: () => `The model gives each example a score from 0 to 1 (chance of “yes”). Blues are true positives-to-be; pinks are true negatives-to-be.<br><br>
          Drag the threshold on the strip or the ROC chart.`
      },
      {
        title: "One threshold, four counts",
        anchor: "ch-thr",
        ch: "ch-thr",
        body: (m) => `At threshold <b>${f2(thr)}</b>:<br>
          TPR (recall) = <b>${pct(m.tpr)}%</b> · FPR = <b>${pct(m.fpr)}%</b><br>
          TP ${m.tp} · FP ${m.fp} · FN ${m.fn} · TN ${m.tn}<br><br>
          Lower threshold → catch more yeses (higher TPR) and more false alarms (higher FPR).`
      },
      {
        title: "The ROC curve",
        anchor: "ch-roc",
        ch: "ch-roc",
        body: (m) => `ROC plots <b>FPR →</b> against <b>TPR ↑</b> as the threshold sweeps from strict to loose.<br><br>
          The highlighted point is your current threshold (TPR ${pct(m.tpr)}%, FPR ${pct(m.fpr)}%). The dashed diagonal is a random guesser.`
      },
      {
        title: "AUC in one number",
        anchor: "ch-auc",
        ch: "ch-auc",
        body: () => `AUC is the area under the ROC — here about <b>${f2(area)}</b> (${pct(area)}%).<br><br>
          0.5 ≈ coin flip. Closer to 1 means better ranking of yeses above nos across thresholds.`
      },
      {
        title: "When AUC helps",
        anchor: "ch-use",
        ch: "ch-use",
        body: () => `AUC summarises ranking quality without picking one threshold yet. For a live product you still choose a threshold for precision/recall costs — see the Precision & Recall essay.`
      }
    ];

    main.innerHTML = `
      <article class="pr-essay roc-essay">
        <nav class="pr-folio" id="rocFolio" aria-label="Chapters">
          <span class="pr-folio-h">Chapters</span>
          ${CHAPTERS.map((c, i) => `<a href="#${c.id}" data-ch="${c.id}"${i === 0 ? ' class="active"' : ""}><i>${i + 1}</i>${c.label}</a>`).join("")}
        </nav>
        <div class="crumbs"><a href="${home}">Home</a> / <a href="#/python">Python</a> / ROC &amp; AUC</div>
        <header class="pr-hero">
          <p class="pr-kicker">Interactive essay</p>
          <h1>ROC &amp; AUC</h1>
          <p class="lead">Sweep the threshold, watch true-positive rate trade with false-positive rate, and read the area under the curve as a single ranking score.</p>
          <figure class="topic-img"><img src="images/explain-roc-auc.png?v=1" alt="ROC curve from FPR to TPR with AUC shaded and a moving threshold point" loading="lazy"></figure>
        </header>

        <section class="pr-cards" aria-label="Three key ideas">
          <article class="pr-card c-precision"><h3>TPR</h3><p>Of the real yeses, how many did we catch?</p></article>
          <article class="pr-card c-recall"><h3>FPR</h3><p>Of the real nos, how many did we wrongly flag?</p></article>
          <article class="pr-card c-f1"><h3>AUC</h3><p>Area under ROC — ranking quality in one number.</p></article>
        </section>

        <section class="pr-scroll">
          <div class="pr-steps" id="rocSteps"></div>
          <aside class="pr-sticky">
            <div class="pr-sticky-inner">
              <label class="pr-slider-label" for="rocThr">Threshold
                <input type="range" id="rocThr" min="0.05" max="0.95" step="0.01" value="0.50">
                <output id="rocThrOut" for="rocThr">0.50</output>
              </label>
              <svg class="pr-svg" id="rocSvg" viewBox="0 0 640 340" role="img" aria-label="ROC curve"></svg>
              <div class="ttv-scores" id="rocScores" aria-live="polite"></div>
            </div>
          </aside>
        </section>

        <section class="pr-sec">
          <h2>Key takeaways</h2>
          <ul class="pr-defs">
            <li><b>ROC</b> — every threshold becomes one (FPR, TPR) point.</li>
            <li><b>AUC</b> — chance a random yes scores above a random no.</li>
            <li><b>Threshold still matters</b> — AUC does not pick your operating point.</li>
          </ul>
        </section>

        <section class="pr-sec pr-next">
          <h2>Related</h2>
          <p><a class="btn" href="#/explain/precision-recall">Precision &amp; Recall</a>
             <a class="btn ghost" href="#/l/ml-classify">Classification lesson</a>
             <a class="btn ghost" href="#/python">Python home</a></p>
        </section>
      </article>`;

    const stepsEl = main.querySelector("#rocSteps");
    const svg = main.querySelector("#rocSvg");
    const thrEl = main.querySelector("#rocThr");
    const thrOut = main.querySelector("#rocThrOut");
    const scoresEl = main.querySelector("#rocScores");

    steps.forEach((s, i) => {
      const div = document.createElement("div");
      div.className = "pr-step";
      div.dataset.i = String(i);
      if (s.anchor) div.id = s.anchor;
      div.innerHTML = `<div class="pr-step-card"><h2>${s.title}</h2><div class="pr-step-body"></div></div>`;
      stepsEl.appendChild(div);
    });
    stepsEl.appendChild(Object.assign(document.createElement("div"), { className: "pr-spacer" }));

    function draw() {
      const css = cssVars();
      const w = 640, h = 340, pad = 48;
      const ux = w - pad * 2, uy = h - pad * 2;
      const m = confusion(pts, thr);
      let path = curve.map((p, i) => {
        const x = pad + p.fpr * ux;
        const y = pad + (1 - p.tpr) * uy;
        return (i ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
      }).join(" ");
      const fillPath = path + ` L${pad + ux},${pad + uy} L${pad},${pad + uy} Z`;
      const cx = pad + m.fpr * ux;
      const cy = pad + (1 - m.tpr) * uy;
      // score strip
      let bees = "";
      pts.forEach(p => {
        const x = pad + p.s * ux;
        const y = h - 22;
        bees += `<circle cx="${x.toFixed(1)}" cy="${y}" r="4" fill="${p.y ? css.pos : css.neg}" opacity=".75"/>`;
      });
      const tx = pad + thr * ux;
      svg.innerHTML = `
        <rect width="${w}" height="${h}" rx="12" fill="${css.paper}"/>
        <text x="${pad}" y="26" fill="${css.faint}" font-size="12" font-family="system-ui">TPR ↑</text>
        <text x="${w - pad}" y="${h - 36}" fill="${css.faint}" font-size="12" font-family="system-ui" text-anchor="end">FPR →</text>
        <line x1="${pad}" y1="${pad + uy}" x2="${pad + ux}" y2="${pad}" stroke="${css.rule}" stroke-dasharray="4 4"/>
        <path d="${fillPath}" fill="${css.accent}" opacity=".12"/>
        <path d="${path}" fill="none" stroke="${css.accent}" stroke-width="3"/>
        <circle cx="${cx}" cy="${cy}" r="8" fill="${css.good}" stroke="${css.paper}" stroke-width="2"/>
        <line x1="${pad}" y1="${pad + uy}" x2="${pad + ux}" y2="${pad + uy}" stroke="${css.rule}"/>
        <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${pad + uy}" stroke="${css.rule}"/>
        ${bees}
        <line x1="${tx}" y1="${h - 34}" x2="${tx}" y2="${h - 10}" stroke="${css.ink}" stroke-width="2"/>
        <text x="${pad}" y="${h - 8}" fill="${css.faint}" font-size="11" font-family="system-ui">scores</text>`;
    }

    function update() {
      thr = +thrEl.value;
      thrOut.textContent = f2(thr);
      const m = confusion(pts, thr);
      main.querySelectorAll(".pr-step").forEach((el, i) => {
        const body = el.querySelector(".pr-step-body");
        if (body && steps[i]) body.innerHTML = steps[i].body(m);
      });
      scoresEl.innerHTML = `
        <div class="ttv-score-row"><span>TPR</span><b>${pct(m.tpr)}%</b></div>
        <div class="ttv-score-row"><span>FPR</span><b>${pct(m.fpr)}%</b></div>
        <div class="ttv-score-row"><span>AUC</span><b>${f2(area)}</b></div>
        <div class="ttv-score-note">Threshold ${f2(thr)}</div>`;
      draw();
    }

    thrEl.addEventListener("input", update);
    // click on ROC to set threshold approximately via nearest curve point
    svg.addEventListener("pointerdown", (e) => {
      const rect = svg.getBoundingClientRect();
      const pad = 48, ux = 640 - 96, uy = 340 - 96;
      const fpr = clamp((e.clientX - rect.left) / rect.width * 640 - pad, 0, ux) / ux;
      // pick threshold whose FPR is closest
      let best = curve[0], bestD = Infinity;
      curve.forEach(p => {
        const d = Math.abs(p.fpr - fpr);
        if (d < bestD) { bestD = d; best = p; }
      });
      thrEl.value = String(clamp(best.thr === 1.01 ? 0.99 : best.thr, 0.05, 0.95));
      update();
    });

    const stepNodes = [...main.querySelectorAll(".pr-step")];
    const ratios = stepNodes.map(() => 0);
    const folioLinks = [...main.querySelectorAll("#rocFolio a")];
    function setChapter(id) {
      folioLinks.forEach(a => {
        const on = a.dataset.ch === id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    folioLinks.forEach(a => a.addEventListener("click", (e) => {
      e.preventDefault();
      const t = main.querySelector("#" + a.dataset.ch);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      setChapter(a.dataset.ch);
    }));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { ratios[+en.target.dataset.i] = en.isIntersecting ? en.intersectionRatio : 0; });
      let best = 0, bestR = -1;
      ratios.forEach((r, i) => { if (r > bestR) { bestR = r; best = i; } });
      if (bestR > 0 && best !== scrollIndex) {
        scrollIndex = best;
        update();
        setChapter(steps[best].ch);
      }
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20), rootMargin: "-10% 0px -35% 0px" });
    stepNodes.forEach(n => io.observe(n));
    const themeObs = new MutationObserver(() => { if (document.body.contains(svg)) draw(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const kill = new MutationObserver(() => {
      if (!document.body.contains(svg)) { io.disconnect(); themeObs.disconnect(); kill.disconnect(); }
    });
    kill.observe(document.getElementById("main") || document.body, { childList: true });

    update();
  }

  window.EXPLAIN_ROC = { render, route: "explain/roc-auc" };
})();
