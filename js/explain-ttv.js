// Interactive visual essay: Train / Test / Validation.
// Pattern: chapter rail + scrolly steps + sticky scatter + feature picker + drag train points.
// Open at #/explain/train-test-validation.
(function () {
  "use strict";

  const SEED = 11;
  const N_TRAIN = 24;
  const N_VAL = 12;
  const N_TEST = 12;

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
  function sigmoid(z) { return 1 / (1 + Math.exp(-clamp(z, -20, 20))); }

  function cssVars() {
    const s = getComputedStyle(document.documentElement);
    return {
      paper: s.getPropertyValue("--paper").trim() || "#ecebe7",
      ink: s.getPropertyValue("--ink").trim() || "#26251e",
      inkSoft: s.getPropertyValue("--ink-soft").trim() || "#46453d",
      faint: s.getPropertyValue("--ink-faint").trim() || "#5f5d55",
      accent: s.getPropertyValue("--accent").trim() || "#2456d6",
      good: s.getPropertyValue("--good").trim() || "#16624a",
      bad: s.getPropertyValue("--bad").trim() || "#a8322d",
      warn: s.getPropertyValue("--warn").trim() || "#7a5a00",
      rule: s.getPropertyValue("--rule").trim() || "#cfcdc7",
      cat: "#5b6fe8",
      dog: "#e07070",
      train: "#2456d6",
      val: "#22b8a6",
      test: "#f5a524"
    };
  }

  // weight 0..1, fluff 0..1; cats tend lighter+fluffier, dogs heavier+less fluffy (with overlap)
  function makePets() {
    const rng = mulberry32(SEED);
    const pets = [];
    function one(kind, split, i) {
      const isCat = kind === "cat";
      let w = clamp((isCat ? 0.32 : 0.68) + 0.16 * randn(rng), 0.05, 0.95);
      let f = clamp((isCat ? 0.7 : 0.32) + 0.16 * randn(rng), 0.05, 0.95);
      pets.push({ id: kind[0] + split[0] + i, kind, y: isCat ? 1 : 0, w, f, split });
    }
    for (let i = 0; i < N_TRAIN / 2; i++) { one("cat", "train", i); one("dog", "train", i); }
    for (let i = 0; i < N_VAL / 2; i++) { one("cat", "val", i); one("dog", "val", i); }
    for (let i = 0; i < N_TEST / 2; i++) { one("cat", "test", i); one("dog", "test", i); }
    return pets;
  }

  function feats(p, mode) {
    if (mode === "weight") return [1, p.w];
    if (mode === "fluff") return [1, p.f];
    if (mode === "both") return [1, p.w, p.f];
    return [1];
  }

  function fitLogReg(train, mode, steps) {
    const dim = feats(train[0], mode).length;
    const w = new Array(dim).fill(0);
    if (mode === "none") {
      const cats = train.filter(p => p.y === 1).length;
      w[0] = cats >= train.length / 2 ? 2 : -2;
      return w;
    }
    const lr = 0.35;
    const n = train.length;
    for (let s = 0; s < (steps || 220); s++) {
      const grad = new Array(dim).fill(0);
      for (let i = 0; i < n; i++) {
        const x = feats(train[i], mode);
        const pred = sigmoid(dot(w, x));
        const err = pred - train[i].y;
        for (let j = 0; j < dim; j++) grad[j] += err * x[j];
      }
      for (let j = 0; j < dim; j++) w[j] -= lr * (grad[j] / n);
    }
    return w;
  }

  function dot(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  }

  function predict(w, p, mode) {
    return sigmoid(dot(w, feats(p, mode))) >= 0.5 ? 1 : 0;
  }

  function accuracy(pets, w, mode) {
    if (!pets.length) return 0;
    let ok = 0;
    pets.forEach(p => { if (predict(w, p, mode) === p.y) ok++; });
    return ok / pets.length;
  }

  function render(main, opts) {
    const home = opts.home || "#/";
    const pets = makePets();
    let mode = "both";
    let focusSplit = "all"; // all | train | val | test
    let scrollIndex = 0;
    let weights = fitLogReg(pets.filter(p => p.split === "train"), mode);

    const CHAPTERS = [
      { id: "ch-split", label: "The split" },
      { id: "ch-train", label: "Train" },
      { id: "ch-model", label: "Model" },
      { id: "ch-val", label: "Validation" },
      { id: "ch-test", label: "Test" },
      { id: "ch-summary", label: "Summary" }
    ];

    const steps = [
      {
        title: "Why split at all?",
        anchor: "ch-split",
        ch: "ch-split",
        focus: "all",
        body: () => `We have pets with two features: <b>weight</b> and <b>fluffiness</b>. The job is to tell cats from dogs.<br><br>
          If we train and score on the <i>same</i> pets, a model can memorise noise and look perfect — then fail on new pets. So we cut the data into three piles.`
      },
      {
        title: "Three piles",
        ch: "ch-split",
        focus: "all",
        body: () => `<b>Train</b> (${N_TRAIN}) — the model learns here.<br>
          <b>Validation</b> (${N_VAL}) — compare feature choices without peeking at the final score.<br>
          <b>Test</b> (${N_TEST}) — one last check, only after you pick a model.<br><br>
          Colours on the chart mark which pile each pet belongs to.`
      },
      {
        title: "The training set",
        anchor: "ch-train",
        ch: "ch-train",
        focus: "train",
        body: () => `Only the training pets (highlighted) teach the model. Drag a training pet to a new place and watch the decision boundary move.<br><br>
          Keep this set as representative as you can: bias here travels into every later score.`
      },
      {
        title: "Pick features, fit a line",
        anchor: "ch-model",
        ch: "ch-model",
        focus: "train",
        body: () => `We fit a simple logistic regression: a soft line that separates cats from dogs on the training set.<br><br>
          Use the buttons: <b>Weight</b>, <b>Fluffiness</b>, <b>Both</b>, or <b>None</b> (always guess the majority class). The boundary updates on the chart.`
      },
      {
        title: "The validation set",
        anchor: "ch-val",
        ch: "ch-val",
        focus: "val",
        body: (m) => `Validation pets were <b>not</b> used to fit the line. Compare models here:<br><br>
          Weight only · val <b>${pct(m.valW)}%</b><br>
          Fluffiness only · val <b>${pct(m.valF)}%</b><br>
          Both · val <b>${pct(m.valB)}%</b><br><br>
          Pick the option with the best validation score — not the best training score.`
      },
      {
        title: "The test set",
        anchor: "ch-test",
        ch: "ch-test",
        focus: "test",
        body: (m) => `Open the test set once, after choosing features with validation.<br><br>
          With <b>${modeLabel(mode)}</b> the test accuracy is about <b>${pct(m.test)}%</b>.<br><br>
          Peeking at test while you still tune is a form of overfitting — the number stops being an honest forecast.`
      },
      {
        title: "Keep the roles straight",
        anchor: "ch-summary",
        ch: "ch-summary",
        focus: "all",
        body: (m) => `Train teaches. Validation chooses. Test reports.<br><br>
          Right now: train <b>${pct(m.train)}%</b> · val <b>${pct(m.val)}%</b> · test <b>${pct(m.test)}%</b> (${modeLabel(mode)}).<br><br>
          A high train score with a weak val/test score usually means the model memorised the training pets.`
      }
    ];

    function modeLabel(m) {
      return ({ none: "no features", weight: "weight only", fluff: "fluffiness only", both: "both features" })[m] || m;
    }

    function metricsBundle() {
      const train = pets.filter(p => p.split === "train");
      const val = pets.filter(p => p.split === "val");
      const test = pets.filter(p => p.split === "test");
      const wW = fitLogReg(train, "weight");
      const wF = fitLogReg(train, "fluff");
      const wB = fitLogReg(train, "both");
      return {
        train: accuracy(train, weights, mode),
        val: accuracy(val, weights, mode),
        test: accuracy(test, weights, mode),
        valW: accuracy(val, wW, "weight"),
        valF: accuracy(val, wF, "fluff"),
        valB: accuracy(val, wB, "both")
      };
    }

    main.innerHTML = `
      <article class="pr-essay ttv-essay">
        <nav class="pr-folio" id="ttvFolio" aria-label="Chapters">
          <span class="pr-folio-h">Chapters</span>
          ${CHAPTERS.map((c, i) => `<a href="#${c.id}" data-ch="${c.id}"${i === 0 ? ' class="active"' : ""}><i>${i + 1}</i>${c.label}</a>`).join("")}
        </nav>
        <div class="crumbs"><a href="${home}">Home</a> / <a href="#/python">Python</a> / Train, Test &amp; Validation</div>
        <header class="pr-hero">
          <p class="pr-kicker">Interactive essay</p>
          <h1>Train, Test &amp; Validation</h1>
          <p class="lead">One dataset, three jobs. Scroll the story, pick features, drag training pets, and see why peeking at the test set lies to you.</p>
          <figure class="topic-img"><img src="images/explain-train-test-validation.png?v=1" alt="Three piles of data: train for learning, validation for choosing a model, test for a final honest score" loading="lazy"></figure>
        </header>

        <section class="pr-cards" aria-label="Three key ideas">
          <article class="pr-card c-precision">
            <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="12" height="28" rx="3" fill="currentColor" opacity=".9"/><rect x="20" y="18" width="12" height="20" rx="3" fill="currentColor" opacity=".65"/><rect x="34" y="26" width="10" height="12" rx="3" fill="currentColor" opacity=".4"/></svg>
            <h3>Train</h3>
            <p>The pets the model is allowed to learn from.</p>
          </article>
          <article class="pr-card c-recall">
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="22" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 16v8l5 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M10 38h28" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
            <h3>Validation</h3>
            <p>Compare feature choices without touching the final score.</p>
          </article>
          <article class="pr-card c-f1">
            <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 34l8-16 8 10 8-18 8 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="34" r="3" fill="currentColor"/></svg>
            <h3>Test</h3>
            <p>One honest look at how the model may do in the wild.</p>
          </article>
        </section>

        <section class="pr-scroll" aria-label="Interactive train test validation story">
          <div class="pr-steps" id="ttvSteps"></div>
          <aside class="pr-sticky" id="ttvSticky">
            <div class="pr-sticky-inner">
              <div class="ttv-feat" role="group" aria-label="Features for the model">
                <button type="button" data-mode="none">None</button>
                <button type="button" data-mode="weight">Weight</button>
                <button type="button" data-mode="fluff">Fluffiness</button>
                <button type="button" data-mode="both" class="on">Both</button>
              </div>
              <div class="pr-drag-hint" id="ttvHint">Drag training pets · boundary follows</div>
              <svg class="pr-svg ttv-svg" id="ttvSvg" viewBox="0 0 640 340" role="img" aria-label="Pets by weight and fluffiness; decision boundary"></svg>
              <div class="pr-legend ttv-legend" aria-hidden="true">
                <span><i class="dot" style="background:var(--accent,#2456d6)"></i> Train</span>
                <span><i class="dot" style="background:#22b8a6"></i> Val</span>
                <span><i class="dot" style="background:#f5a524"></i> Test</span>
                <span><i class="dot" style="background:#5b6fe8"></i> Cat</span>
                <span><i class="dot" style="background:#e07070"></i> Dog</span>
              </div>
              <div class="ttv-scores" id="ttvScores" aria-live="polite"></div>
            </div>
          </aside>
        </section>

        <section class="pr-sec" id="ch-summary-extra">
          <h2>Key takeaways</h2>
          <ul class="pr-defs">
            <li><b>Train</b> — fit the model; never report this as “the” accuracy.</li>
            <li><b>Validation</b> — choose features, depth, or other settings.</li>
            <li><b>Test</b> — estimate future performance once, after choices are locked.</li>
            <li><b>Leakage</b> — tuning on the test set makes the score look better than the wild will feel.</li>
          </ul>
        </section>

        <section class="pr-sec pr-next">
          <h2>Try it in code</h2>
          <p>Your first scikit-learn lesson keeps a test set aside with <code>train_test_split</code>. Pipelines and grid search use training data only for tuning.</p>
          <p><a class="btn" href="#/l/ml-first">Open Your First Model</a>
             <a class="btn ghost" href="#/l/ml-pipeline">Pipelines &amp; Tuning</a>
             <a class="btn ghost" href="#/python">Python home</a></p>
        </section>
      </article>`;

    const stepsEl = main.querySelector("#ttvSteps");
    const svg = main.querySelector("#ttvSvg");
    const scoresEl = main.querySelector("#ttvScores");
    const hint = main.querySelector("#ttvHint");

    steps.forEach((s, i) => {
      const div = document.createElement("div");
      div.className = "pr-step";
      div.dataset.i = String(i);
      if (s.anchor) div.id = s.anchor;
      div.innerHTML = `<div class="pr-step-card"><h2>${s.title}</h2><div class="pr-step-body"></div></div>`;
      stepsEl.appendChild(div);
    });
    const spacer = document.createElement("div");
    spacer.className = "pr-spacer";
    stepsEl.appendChild(spacer);

    main.querySelectorAll(".ttv-feat button").forEach(btn => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode;
        main.querySelectorAll(".ttv-feat button").forEach(b => b.classList.toggle("on", b === btn));
        refit();
        update();
      });
    });

    function refit() {
      weights = fitLogReg(pets.filter(p => p.split === "train"), mode);
    }

    function boundaryPath(css) {
      const pad = 48, w = 640, h = 340;
      const usableX = w - pad * 2, usableY = h - pad * 2;
      if (mode === "none") return "";
      // decision: w0 + w1*x1 (+ w2*x2) = 0
      const ww = weights;
      let pts = [];
      if (mode === "weight") {
        // 1D on x (weight); vertical line at threshold
        const thr = ww[1] === 0 ? 0.5 : clamp(-ww[0] / ww[1], 0.02, 0.98);
        const x = pad + thr * usableX;
        pts = [[x, pad], [x, h - pad]];
      } else if (mode === "fluff") {
        const thr = ww[1] === 0 ? 0.5 : clamp(-ww[0] / ww[1], 0.02, 0.98);
        const y = pad + (1 - thr) * usableY;
        pts = [[pad, y], [w - pad, y]];
      } else {
        // both: w0 + w1*weight + w2*fluff = 0 → fluff = -(w0 + w1*weight)/w2
        if (Math.abs(ww[2]) < 1e-6) {
          const thr = ww[1] === 0 ? 0.5 : clamp(-ww[0] / ww[1], 0.02, 0.98);
          const x = pad + thr * usableX;
          pts = [[x, pad], [x, h - pad]];
        } else {
          for (let i = 0; i <= 20; i++) {
            const weight = i / 20;
            const fluff = clamp(-(ww[0] + ww[1] * weight) / ww[2], -0.2, 1.2);
            pts.push([pad + weight * usableX, pad + (1 - fluff) * usableY]);
          }
        }
      }
      if (pts.length < 2) return "";
      const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
      return `<path d="${d}" fill="none" stroke="${css.accent}" stroke-width="3" stroke-dasharray="6 5" opacity=".9"/>`;
    }

    function drawSvg() {
      const css = cssVars();
      const w = 640, h = 340, pad = 48, r = 11;
      const usableX = w - pad * 2, usableY = h - pad * 2;
      let marks = "";
      pets.forEach(p => {
        const x = pad + p.w * usableX;
        const y = pad + (1 - p.f) * usableY;
        const dim = focusSplit !== "all" && p.split !== focusSplit;
        const fill = p.kind === "cat" ? css.cat : css.dog;
        const ring = p.split === "train" ? css.train : p.split === "val" ? css.val : css.test;
        const op = dim ? 0.22 : 1;
        const shape = p.kind === "cat"
          ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${ring}" stroke-width="3" opacity="${op}"/>`
          : `<rect x="${(x - r).toFixed(1)}" y="${(y - r).toFixed(1)}" width="${2 * r}" height="${2 * r}" rx="3" fill="${fill}" stroke="${ring}" stroke-width="3" opacity="${op}"/>`;
        marks += `<g class="ttv-pet" data-id="${p.id}" data-split="${p.split}" style="cursor:${p.split === "train" ? "grab" : "default"}">${shape}</g>`;
      });
      svg.innerHTML = `
        <rect x="0" y="0" width="${w}" height="${h}" fill="${css.paper}" rx="12"/>
        <text x="${pad}" y="28" fill="${css.faint}" font-size="12" font-family="system-ui">Fluffiness ↑</text>
        <text x="${w - pad}" y="${h - 14}" fill="${css.faint}" font-size="12" font-family="system-ui" text-anchor="end">Weight →</text>
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="${css.rule}" stroke-width="1.5"/>
        <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="${css.rule}" stroke-width="1.5"/>
        ${boundaryPath(css)}
        ${marks}`;
      bindDrag();
    }

    function bindDrag() {
      svg.querySelectorAll(".ttv-pet").forEach(g => {
        if (g.dataset.split !== "train") return;
        const pet = pets.find(p => p.id === g.dataset.id);
        if (!pet) return;
        const start = (ev) => {
          ev.preventDefault();
          const move = (e) => {
            const pt = e.touches ? e.touches[0] : e;
            const rect = svg.getBoundingClientRect();
            const pad = 48;
            const nx = clamp((pt.clientX - rect.left) / rect.width, 0, 1);
            const ny = clamp((pt.clientY - rect.top) / rect.height, 0, 1);
            const usable = 1 - (2 * pad) / 640;
            const origin = pad / 640;
            pet.w = clamp((nx - origin) / usable, 0.02, 0.98);
            pet.f = clamp(1 - (ny - pad / 340) / (1 - 2 * pad / 340), 0.02, 0.98);
            refit();
            update(true);
          };
          const end = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", end);
            window.removeEventListener("touchmove", move);
            window.removeEventListener("touchend", end);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", end);
          window.addEventListener("touchmove", move, { passive: false });
          window.addEventListener("touchend", end);
        };
        g.addEventListener("pointerdown", start);
        g.addEventListener("touchstart", start, { passive: false });
      });
    }

    function updateBodies() {
      const m = metricsBundle();
      main.querySelectorAll(".pr-step").forEach((el, i) => {
        const body = el.querySelector(".pr-step-body");
        if (body && steps[i]) body.innerHTML = steps[i].body(m);
      });
      scoresEl.innerHTML = `
        <div class="ttv-score-row"><span>Train</span><b>${pct(m.train)}%</b></div>
        <div class="ttv-score-row"><span>Validation</span><b>${pct(m.val)}%</b></div>
        <div class="ttv-score-row"><span>Test</span><b>${pct(m.test)}%</b></div>
        <div class="ttv-score-note">Features: ${modeLabel(mode)}</div>`;
      hint.textContent = focusSplit === "train"
        ? "Drag training pets · boundary follows"
        : focusSplit === "val"
          ? "Validation pets are highlighted · compare features"
          : focusSplit === "test"
            ? "Test pets highlighted · final honest score"
            : "All piles visible · pick features above";
    }

    function update(skipBodies) {
      drawSvg();
      if (!skipBodies) updateBodies();
      else {
        const m = metricsBundle();
        scoresEl.innerHTML = `
          <div class="ttv-score-row"><span>Train</span><b>${pct(m.train)}%</b></div>
          <div class="ttv-score-row"><span>Validation</span><b>${pct(m.val)}%</b></div>
          <div class="ttv-score-row"><span>Test</span><b>${pct(m.test)}%</b></div>
          <div class="ttv-score-note">Features: ${modeLabel(mode)}</div>`;
      }
    }

    const stepNodes = [...main.querySelectorAll(".pr-step")];
    const ratios = stepNodes.map(() => 0);
    const folioLinks = [...main.querySelectorAll("#ttvFolio a")];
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
      entries.forEach(en => {
        const i = +en.target.dataset.i;
        ratios[i] = en.isIntersecting ? en.intersectionRatio : 0;
      });
      let best = 0, bestR = -1;
      ratios.forEach((r, i) => { if (r > bestR) { bestR = r; best = i; } });
      if (bestR > 0 && best !== scrollIndex) {
        scrollIndex = best;
        focusSplit = steps[best].focus;
        update();
        setChapter(steps[best].ch);
      }
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20), rootMargin: "-10% 0px -35% 0px" });
    stepNodes.forEach(n => io.observe(n));

    const themeObs = new MutationObserver(() => { if (document.body.contains(svg)) update(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const kill = new MutationObserver(() => {
      if (!document.body.contains(svg)) {
        io.disconnect();
        themeObs.disconnect();
        kill.disconnect();
      }
    });
    kill.observe(document.getElementById("main") || document.body, { childList: true });

    update();
  }

  window.EXPLAIN_TTV = { render, route: "explain/train-test-validation" };
})();
