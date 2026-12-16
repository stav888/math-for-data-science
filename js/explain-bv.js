// Interactive visual essay: Bias–Variance tradeoff.
// Pattern: chapter rail + scrolly + sticky fit chart with complexity slider.
// Open at #/explain/bias-variance.
(function () {
  "use strict";

  const SEED = 31;
  const N = 40;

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
      warn: s.getPropertyValue("--warn").trim() || "#7a5a00",
      rule: s.getPropertyValue("--rule").trim() || "#cfcdc7"
    };
  }

  function truth(x) { return Math.sin(2 * Math.PI * x); }

  function makeData() {
    const rng = mulberry32(SEED);
    const pts = [];
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N;
      pts.push({ x, y: truth(x) + 0.28 * randn(rng) });
    }
    return pts;
  }

  // Polynomial fit via normal equations (degree d)
  function fitPoly(pts, degree) {
    const m = degree + 1;
    const A = Array.from({ length: m }, () => Array(m).fill(0));
    const b = Array(m).fill(0);
    pts.forEach(p => {
      const row = [];
      let v = 1;
      for (let j = 0; j < m; j++) { row.push(v); v *= p.x; }
      for (let r = 0; r < m; r++) {
        b[r] += row[r] * p.y;
        for (let c = 0; c < m; c++) A[r][c] += row[r] * row[c];
      }
    });
    // ridge tiny for stability
    for (let i = 0; i < m; i++) A[i][i] += 1e-8;
    return solve(A, b);
  }

  function solve(A, b) {
    const n = b.length;
    const M = A.map((row, i) => row.slice().concat([b[i]]));
    for (let col = 0; col < n; col++) {
      let piv = col;
      for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
      [M[col], M[piv]] = [M[piv], M[col]];
      const div = M[col][col] || 1e-12;
      for (let c = col; c <= n; c++) M[col][c] /= div;
      for (let r = 0; r < n; r++) {
        if (r === col) continue;
        const f = M[r][col];
        for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c];
      }
    }
    return M.map(row => row[n]);
  }

  function predict(coef, x) {
    let y = 0, v = 1;
    for (let i = 0; i < coef.length; i++) { y += coef[i] * v; v *= x; }
    return y;
  }

  function mse(pts, coef) {
    let s = 0;
    pts.forEach(p => { const e = predict(coef, p.x) - p.y; s += e * e; });
    return s / pts.length;
  }

  function mseTruth(coef, samples) {
    let s = 0;
    for (let i = 0; i < samples; i++) {
      const x = i / (samples - 1);
      const e = predict(coef, x) - truth(x);
      s += e * e;
    }
    return s / samples;
  }

  function render(main, opts) {
    const home = opts.home || "#/";
    const pts = makeData();
    const held = pts.filter((_, i) => i % 5 === 0);
    const train = pts.filter((_, i) => i % 5 !== 0);
    let degree = 3;
    let coef = fitPoly(train, degree);
    let scrollIndex = 0;

    const CHAPTERS = [
      { id: "ch-fit", label: "Fit" },
      { id: "ch-bias", label: "Bias" },
      { id: "ch-var", label: "Variance" },
      { id: "ch-trade", label: "Tradeoff" },
      { id: "ch-sweet", label: "Sweet spot" }
    ];

    const steps = [
      {
        title: "A noisy sine to learn",
        anchor: "ch-fit",
        ch: "ch-fit",
        body: () => `Dots are noisy samples of a smooth curve. We fit a polynomial of degree <b>${degree}</b>. Drag the complexity slider.`
      },
      {
        title: "High bias: too simple",
        anchor: "ch-bias",
        ch: "ch-bias",
        body: () => {
          const c = fitPoly(train, 1);
          return `A straight line (degree 1) misses the wiggles: train MSE <b>${f2(mse(train, c))}</b>, true-curve MSE <b>${f2(mseTruth(c, 80))}</b>. That systematic miss is <b>bias</b>.`;
        }
      },
      {
        title: "High variance: too wiggly",
        anchor: "ch-var",
        ch: "ch-var",
        body: () => {
          const c = fitPoly(train, 9);
          return `Degree 9 hugs every training bump (train MSE <b>${f2(mse(train, c))}</b>) but drifts from the true sine (MSE <b>${f2(mseTruth(c, 80))}</b>). Sensitivity to sample noise is <b>variance</b>.`;
        }
      },
      {
        title: "The tradeoff",
        anchor: "ch-trade",
        ch: "ch-trade",
        body: () => `As degree rises, train error falls, but held-out / true error often U-turns. Watch the sticky scores while you move the slider.`
      },
      {
        title: "Pick the sweet spot",
        anchor: "ch-sweet",
        ch: "ch-sweet",
        body: () => {
          let bestD = 1, best = Infinity;
          for (let d = 1; d <= 9; d++) {
            const c = fitPoly(train, d);
            const e = mse(held, c);
            if (e < best) { best = e; bestD = d; }
          }
          return `On this held-out slice, degree <b>${bestD}</b> wins (MSE <b>${f2(best)}</b>). In practice use validation or cross-validation — same idea as the Train / Test / Validation essay.`;
        }
      }
    ];

    main.innerHTML = `
      <article class="pr-essay bv-essay">
        <nav class="pr-folio" id="bvFolio" aria-label="Chapters">
          <span class="pr-folio-h">Chapters</span>
          ${CHAPTERS.map((c, i) => `<a href="#${c.id}" data-ch="${c.id}"${i === 0 ? ' class="active"' : ""}><i>${i + 1}</i>${c.label}</a>`).join("")}
        </nav>
        <div class="crumbs"><a href="${home}">Home</a> / <a href="#/python">Python</a> / Bias &amp; Variance</div>
        <header class="pr-hero">
          <p class="pr-kicker">Interactive essay</p>
          <h1>Bias &amp; Variance</h1>
          <p class="lead">Too simple misses the pattern. Too complex chases noise. Move the complexity dial and watch both errors.</p>
          <figure class="topic-img"><img src="images/explain-bias-variance.png?v=1" alt="Underfit line, good curve, and overfit wiggle around noisy points" loading="lazy"></figure>
        </header>

        <section class="pr-cards" aria-label="Three key ideas">
          <article class="pr-card c-precision"><h3>Bias</h3><p>Wrong assumptions — the model cannot express the truth.</p></article>
          <article class="pr-card c-recall"><h3>Variance</h3><p>Fits dance when the sample changes slightly.</p></article>
          <article class="pr-card c-f1"><h3>Tradeoff</h3><p>Total error bottoms out between the extremes.</p></article>
        </section>

        <section class="pr-scroll">
          <div class="pr-steps" id="bvSteps"></div>
          <aside class="pr-sticky">
            <div class="pr-sticky-inner">
              <label class="pr-slider-label" for="bvDeg">Polynomial degree
                <input type="range" id="bvDeg" min="1" max="9" step="1" value="3">
                <output id="bvDegOut" for="bvDeg">3</output>
              </label>
              <svg class="pr-svg" id="bvSvg" viewBox="0 0 640 340" role="img" aria-label="Polynomial fit to noisy sine"></svg>
              <div class="ttv-scores" id="bvScores" aria-live="polite"></div>
            </div>
          </aside>
        </section>

        <section class="pr-sec">
          <h2>Key takeaways</h2>
          <ul class="pr-defs">
            <li><b>Underfit</b> — high bias, both train and test look weak.</li>
            <li><b>Overfit</b> — low train error, worse on new data.</li>
            <li><b>Validate</b> — choose complexity on held-out data, not train score alone.</li>
          </ul>
        </section>

        <section class="pr-sec pr-next">
          <h2>Related</h2>
          <p><a class="btn" href="#/l/ml-curves">Fitting Curves lesson</a>
             <a class="btn ghost" href="#/explain/decision-trees">Decision Trees</a>
             <a class="btn ghost" href="#/explain/train-test-validation">Train / Test / Validation</a></p>
        </section>
      </article>`;

    const stepsEl = main.querySelector("#bvSteps");
    const svg = main.querySelector("#bvSvg");
    const degEl = main.querySelector("#bvDeg");
    const degOut = main.querySelector("#bvDegOut");
    const scoresEl = main.querySelector("#bvScores");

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
      function X(x) { return pad + x * ux; }
      function Y(y) { return pad + (1 - (y + 1.6) / 3.2) * uy; }
      let truthPath = "", fitPath = "";
      for (let i = 0; i <= 80; i++) {
        const x = i / 80;
        truthPath += (i ? "L" : "M") + X(x).toFixed(1) + "," + Y(truth(x)).toFixed(1);
        fitPath += (i ? "L" : "M") + X(x).toFixed(1) + "," + Y(predict(coef, x)).toFixed(1);
      }
      const dots = pts.map(p => {
        const heldMark = held.includes(p);
        return `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="5" fill="${heldMark ? css.warn : css.accent}" opacity=".85"/>`;
      }).join("");
      svg.innerHTML = `
        <rect width="${w}" height="${h}" rx="12" fill="${css.paper}"/>
        <path d="${truthPath}" fill="none" stroke="${css.faint}" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="${fitPath}" fill="none" stroke="${css.good}" stroke-width="3"/>
        ${dots}
        <text x="${pad}" y="26" fill="${css.faint}" font-size="12" font-family="system-ui">dashed = truth · green = fit</text>`;
    }

    function update() {
      degree = +degEl.value;
      degOut.textContent = String(degree);
      coef = fitPoly(train, degree);
      main.querySelectorAll(".pr-step").forEach((el, i) => {
        const body = el.querySelector(".pr-step-body");
        if (body && steps[i]) body.innerHTML = steps[i].body();
      });
      scoresEl.innerHTML = `
        <div class="ttv-score-row"><span>Train MSE</span><b>${f2(mse(train, coef))}</b></div>
        <div class="ttv-score-row"><span>Held MSE</span><b>${f2(mse(held, coef))}</b></div>
        <div class="ttv-score-row"><span>vs truth</span><b>${f2(mseTruth(coef, 80))}</b></div>
        <div class="ttv-score-note">Degree ${degree} · amber dots = held-out</div>`;
      draw();
    }

    degEl.addEventListener("input", update);

    const stepNodes = [...main.querySelectorAll(".pr-step")];
    const ratios = stepNodes.map(() => 0);
    const folioLinks = [...main.querySelectorAll("#bvFolio a")];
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

  window.EXPLAIN_BV = { render, route: "explain/bias-variance" };
})();
