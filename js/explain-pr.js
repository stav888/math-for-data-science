// Interactive visual essay: Precision & Recall.
// Pattern: sticky beeswarm + scrolly steps + draggable threshold + F1 lab.
// Open at #/explain/precision-recall.
(function () {
  "use strict";

  const N_POS = 10;
  const N_NEG = 24;
  const SEED = 7;

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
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

  function makePatients() {
    const rng = mulberry32(SEED);
    const pts = [];
    for (let i = 0; i < N_POS; i++) {
      pts.push({ id: "p" + i, positive: true, score: clamp(0.68 + 0.18 * randn(rng), 0.05, 0.98) });
    }
    for (let i = 0; i < N_NEG; i++) {
      pts.push({ id: "n" + i, positive: false, score: clamp(0.28 + 0.16 * randn(rng), 0.02, 0.92) });
    }
    return pts;
  }

  function metrics(pts, thr) {
    let tp = 0, fp = 0, tn = 0, fn = 0;
    pts.forEach(p => {
      const pred = p.score >= thr;
      if (pred && p.positive) tp++;
      else if (pred && !p.positive) fp++;
      else if (!pred && !p.positive) tn++;
      else fn++;
    });
    const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
    const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
    const f1 = precision + recall === 0 ? 0 : 2 * precision * recall / (precision + recall);
    const accuracy = (tp + tn) / pts.length;
    return { tp, fp, tn, fn, precision, recall, f1, accuracy };
  }

  // Simple force-like beeswarm packing on one horizontal axis.
  function layoutBeeswarm(pts, width, height, r) {
    const pad = 36;
    const usable = width - pad * 2;
    const midY = height / 2;
    const nodes = pts.map(p => ({
      p,
      tx: pad + p.score * usable,
      x: pad + p.score * usable,
      y: midY + (p.positive ? -8 : 8)
    }));
    for (let iter = 0; iter < 80; iter++) {
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += (a.tx - a.x) * 0.35;
        a.y += (midY - a.y) * 0.08;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let dist = Math.hypot(dx, dy) || 0.01;
          const min = 2 * r + 1.5;
          if (dist < min) {
            const push = (min - dist) / 2;
            dx /= dist; dy /= dist;
            a.x -= dx * push; a.y -= dy * push;
            b.x += dx * push; b.y += dy * push;
          }
        }
        a.y = clamp(a.y, r + 8, height - r - 18);
        a.x = clamp(a.x, pad, width - pad);
      }
    }
    return nodes;
  }

  function cssVars() {
    const s = getComputedStyle(document.documentElement);
    return {
      paper: s.getPropertyValue("--paper").trim() || "#ecebe7",
      ink: s.getPropertyValue("--ink").trim() || "#26251e",
      inkSoft: s.getPropertyValue("--ink-soft").trim() || "#46453d",
      faint: s.getPropertyValue("--ink-faint").trim() || "#5f5d55",
      accent: s.getPropertyValue("--accent").trim() || "#2456d6",
      accentTint: s.getPropertyValue("--accent-tint").trim() || "#dbe1f1",
      good: s.getPropertyValue("--good").trim() || "#16624a",
      bad: s.getPropertyValue("--bad").trim() || "#a8322d",
      warn: s.getPropertyValue("--warn").trim() || "#7a5a00",
      rule: s.getPropertyValue("--rule").trim() || "#cfcdc7",
      pos: "#5b6fe8",
      neg: "#e070d0",
    };
  }

  function cellClass(p, thr) {
    const pred = p.score >= thr;
    if (pred && p.positive) return "tp";
    if (pred && !p.positive) return "fp";
    if (!pred && !p.positive) return "tn";
    return "fn";
  }

  function fillFor(cls, css, stage) {
    const base = { tp: css.good, fp: css.warn, fn: css.bad, tn: css.faint };
    if (stage === "precision") {
      // Emphasize predicted positives (TP + FP)
      if (cls === "tp" || cls === "fp") return base[cls];
      return css.rule;
    }
    if (stage === "recall") {
      // Emphasize true positives side (TP + FN)
      if (cls === "tp" || cls === "fn") return base[cls];
      return css.rule;
    }
    return base[cls];
  }

  function render(main, opts) {
    const home = opts.home || "#/";
    const pts = makePatients();
    let thr = 0.5;
    let stage = "none"; // none | precision | recall
    let scrollIndex = 0;

    const CHAPTERS = [
      { id: "ch-accuracy", label: "Accuracy" },
      { id: "ch-precision", label: "Precision" },
      { id: "ch-recall", label: "Recall" },
      { id: "ch-tradeoff", label: "Tradeoff" },
      { id: "ch-f1", label: "F1" }
    ];
    const steps = [
      {
        title: "Accuracy",
        anchor: "ch-accuracy",
        ch: "ch-accuracy",
        stage: "none",
        body: (m) => `The model scores each person from 0 to 1. Everyone to the <b>right</b> of the threshold is called “sick”. Drag the threshold line (or use the slider).<br><br>
          Accuracy = (TP + TN) ÷ all = <b>${m.tp + m.tn}</b> / <b>${pts.length}</b> ≈ <b>${pct(m.accuracy)}%</b>.`
      },
      {
        title: "The catch",
        ch: "ch-accuracy",
        stage: "none",
        body: () => `Most people here are healthy (${N_NEG} of ${pts.length}). A model that always says “healthy” would already look about <b>${pct(N_NEG / pts.length)}%</b> accurate — and never catch a single sick person. Accuracy alone hides that.`
      },
      {
        title: "Precision",
        anchor: "ch-precision",
        ch: "ch-precision",
        stage: "precision",
        body: (m) => `Precision asks: of everyone we called sick, how many really are?<br><br>
          Precision = TP ÷ (TP + FP) = <b>${m.tp}</b> / <b>${m.tp + m.fp || "—"}</b> ≈ <b>${pct(m.precision)}%</b>.<br><br>
          Drag the threshold right to raise precision (fewer false alarms). The highlighted dots are the predicted-sick group.`
      },
      {
        title: "Recall",
        anchor: "ch-recall",
        ch: "ch-recall",
        stage: "recall",
        body: (m) => `Recall asks: of everyone who is truly sick, how many did we catch?<br><br>
          Recall = TP ÷ (TP + FN) = <b>${m.tp}</b> / <b>${m.tp + m.fn}</b> ≈ <b>${pct(m.recall)}%</b>.<br><br>
          Drag the threshold left to raise recall (fewer misses). The highlighted dots are the truly sick group.`
      },
      {
        title: "The tradeoff",
        anchor: "ch-tradeoff",
        ch: "ch-tradeoff",
        stage: "none",
        body: (m) => `You rarely get both at once. Move the line and watch them pull apart:<br><br>
          <b>Precision ${pct(m.precision)}%</b> · <b>Recall ${pct(m.recall)}%</b> · <b>F1 ${pct(m.f1)}%</b><br><br>
          For screening, missing a sick person (FN) is often worse than a false alarm (FP) — so you may prefer higher recall.`
      }
    ];

    main.innerHTML = `
      <article class="pr-essay">
        <nav class="pr-folio" id="prFolio" aria-label="Chapters">
          <span class="pr-folio-h">Chapters</span>
          ${CHAPTERS.map((c, i) => `<a href="#${c.id}" data-ch="${c.id}"${i === 0 ? ' class="active"' : ""}><i>${i + 1}</i>${c.label}</a>`).join("")}
        </nav>
        <div class="crumbs"><a href="${home}">Home</a> / <a href="#/python">Python</a> / Precision &amp; Recall</div>
        <header class="pr-hero">
          <p class="pr-kicker">Interactive essay</p>
          <h1>Precision &amp; Recall</h1>
          <p class="lead">Accuracy can look fine while a rare class is ignored. Scroll the story, drag the threshold, and feel the tradeoff.</p>
          <figure class="topic-img"><img src="images/explain-precision-recall.png?v=2" alt="Confusion matrix plus icon cards: Precision as arrows into a bullseye, Recall as catching real cases among people dots, and a threshold tradeoff strip" loading="lazy"></figure>
        </header>

        <section class="pr-cards" aria-label="Three key ideas">
          <article class="pr-card c-precision">
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="22" cy="26" r="15" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="22" cy="26" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="22" cy="26" r="3" fill="currentColor"/><path d="M44 4 L23 25" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M44 4 v9 M44 4 h-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/></svg>
            <h3>Precision</h3>
            <p>When we raise the alarm, how often are we right?</p>
          </article>
          <article class="pr-card c-recall">
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="12" cy="30" r="4" fill="currentColor"/><circle cx="24" cy="30" r="4" fill="currentColor"/><circle cx="36" cy="30" r="4" fill="currentColor"/><path d="M5 42c0-5 3-8 7-8s7 3 7 8M17 42c0-5 3-8 7-8s7 3 7 8M29 42c0-5 3-8 7-8s7 3 7 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M6 20c4-12 32-12 36 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M42 20l0-7M42 20l-7-1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
            <h3>Recall</h3>
            <p>Of everyone truly sick, how many did we catch?</p>
          </article>
          <article class="pr-card c-f1">
            <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8v32M14 40h20" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M8 18h32" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M8 18l-5 12h10zM40 18l-5 12h10z" fill="currentColor" opacity=".85"/><circle cx="24" cy="8" r="3" fill="currentColor"/></svg>
            <h3>F1</h3>
            <p>One score that stays high only if both are good.</p>
          </article>
        </section>

        <section class="pr-scroll" aria-label="Interactive precision and recall story">
          <div class="pr-steps" id="prSteps"></div>
          <aside class="pr-sticky" id="prSticky">
            <div class="pr-sticky-inner">
              <div class="pr-drag-hint" id="prDragHint">Drag the threshold ↕</div>
              <svg class="pr-svg" id="prSvg" viewBox="0 0 640 280" role="img" aria-label="People by model score; drag the vertical threshold"></svg>
              <label class="pr-slider-label" for="prThr">Threshold
                <input type="range" id="prThr" min="0.05" max="0.95" step="0.01" value="0.50">
                <output id="prThrOut" for="prThr">0.50</output>
              </label>
              <div class="pr-legend" aria-hidden="true">
                <span><i class="dot tp"></i> TP</span>
                <span><i class="dot fp"></i> FP</span>
                <span><i class="dot fn"></i> FN</span>
                <span><i class="dot tn"></i> TN</span>
              </div>
              <div class="pr-matrix" id="prMatrix" role="table" aria-label="Confusion matrix"></div>
              <div class="pr-live-metrics" id="prLive"></div>
            </div>
          </aside>
        </section>

        <section class="pr-sec pr-cells">
          <h2>What the four cells mean</h2>
          <ul class="pr-defs">
            <li><b>True positive (TP)</b> — sick, and flagged sick.</li>
            <li><b>False positive (FP)</b> — healthy, but flagged sick.</li>
            <li><b>False negative (FN)</b> — sick, but cleared as healthy.</li>
            <li><b>True negative (TN)</b> — healthy, and cleared.</li>
          </ul>
        </section>

        <section class="pr-f1" id="ch-f1" aria-label="F1 score lab">
          <h2>The F1 score</h2>
          <p>F1 is the harmonic mean of precision and recall. It is high only when <b>both</b> are decent. Move the two sliders, or <b>hover</b> (or click) a cell in the grid.</p>
          <div class="pr-f1-grid">
            <div class="pr-heat-wrap">
              <canvas id="prHeat" width="320" height="320" aria-label="F1 heatmap of precision versus recall"></canvas>
              <div class="pr-heat-labels"><span>Recall →</span><span class="pr-heat-y">↑ Precision</span></div>
            </div>
            <div class="pr-f1-controls">
              <p class="pr-f1-eq" id="prF1Eq"></p>
              <label>Precision <input type="range" id="f1P" min="0.05" max="1" step="0.05" value="0.5"><output id="f1Po">0.50</output></label>
              <label>Recall <input type="range" id="f1R" min="0.05" max="1" step="0.05" value="0.5"><output id="f1Ro">0.50</output></label>
              <p class="pr-f1-note" id="prF1Note"></p>
            </div>
          </div>
        </section>

        <section class="pr-sec pr-next">
          <h2>Try it in code</h2>
          <p>The Machine Learning path has a lesson with <code>precision_score</code> and <code>recall_score</code>.</p>
          <p><a class="btn" href="#/l/ml-classify">Open Classification and the Confusion Matrix</a>
             <a class="btn ghost" href="#/python">Back to Python home</a></p>
        </section>
      </article>`;

    const stepsEl = main.querySelector("#prSteps");
    const svg = main.querySelector("#prSvg");
    const thrEl = main.querySelector("#prThr");
    const thrOut = main.querySelector("#prThrOut");
    const matrixEl = main.querySelector("#prMatrix");
    const liveEl = main.querySelector("#prLive");
    const dragHint = main.querySelector("#prDragHint");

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

    function drawSvg() {
      const css = cssVars();
      const w = 640, h = 280;
      const r = 11;
      const nodes = layoutBeeswarm(pts, w, h, r);
      const pad = 36;
      const usable = w - pad * 2;
      const tx = pad + thr * usable;

      let circles = "";
      nodes.forEach(n => {
        const cls = cellClass(n.p, thr);
        const fill = fillFor(cls, css, stage);
        const mark = n.p.positive ? "+" : "−";
        circles += `<g class="pr-node" data-id="${n.p.id}">
          <circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${css.paper}" stroke-width="2"/>
          <text x="${n.x.toFixed(1)}" y="${(n.y + 4).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="12" font-weight="700" font-family="system-ui">${mark}</text>
        </g>`;
      });

      svg.innerHTML = `
        <rect x="0" y="0" width="${w}" height="${h}" fill="${css.paper}"/>
        <text x="${pad}" y="18" fill="${css.faint}" font-size="12" font-weight="600">Model score →</text>
        <text x="${pad}" y="${h - 6}" fill="${css.faint}" font-size="11">0</text>
        <text x="${w - pad}" y="${h - 6}" fill="${css.faint}" font-size="11" text-anchor="end">1</text>
        <rect x="${tx}" y="24" width="${Math.max(0, w - pad - tx)}" height="${h - 42}" fill="${css.accent}" opacity="0.08"/>
        ${circles}
        <g class="pr-boundary" style="cursor:ew-resize">
          <rect x="${tx - 10}" y="20" width="20" height="${h - 36}" fill="transparent"/>
          <line x1="${tx}" y1="24" x2="${tx}" y2="${h - 16}" stroke="${css.accent}" stroke-width="3" stroke-dasharray="6 4"/>
          <rect x="${tx - 14}" y="8" width="28" height="22" rx="4" fill="${css.accent}"/>
          <text x="${tx}" y="23" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${f2(thr)}</text>
        </g>`;
    }

    function paintMatrix(m) {
      matrixEl.innerHTML = `
        <div class="pr-m-corner"></div>
        <div class="pr-m-h">Predicted sick</div>
        <div class="pr-m-h">Predicted healthy</div>
        <div class="pr-m-r">Truly sick</div>
        <div class="pr-cell tp"><span class="pr-n">${m.tp}</span><span class="pr-l">TP</span></div>
        <div class="pr-cell fn"><span class="pr-n">${m.fn}</span><span class="pr-l">FN</span></div>
        <div class="pr-m-r">Truly healthy</div>
        <div class="pr-cell fp"><span class="pr-n">${m.fp}</span><span class="pr-l">FP</span></div>
        <div class="pr-cell tn"><span class="pr-n">${m.tn}</span><span class="pr-l">TN</span></div>`;
      liveEl.innerHTML = `<span>Precision <b>${pct(m.precision)}%</b></span><span>Recall <b>${pct(m.recall)}%</b></span><span>F1 <b>${pct(m.f1)}%</b></span><span>Accuracy <b>${pct(m.accuracy)}%</b></span>`;
    }

    function paintSteps(m) {
      main.querySelectorAll(".pr-step").forEach((el, i) => {
        el.classList.toggle("active", i === scrollIndex);
        const body = el.querySelector(".pr-step-body");
        if (body) body.innerHTML = steps[i].body(m);
      });
    }

    function update() {
      thr = +thrEl.value;
      thrOut.textContent = f2(thr);
      const m = metrics(pts, thr);
      drawSvg();
      paintMatrix(m);
      paintSteps(m);
      bindDrag();
    }

    function setThr(v) {
      thr = clamp(v, 0.05, 0.95);
      thrEl.value = String(Math.round(thr * 100) / 100);
      update();
    }

    function bindDrag() {
      const g = svg.querySelector(".pr-boundary");
      if (!g) return;
      const onMove = (clientX) => {
        const rect = svg.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 640;
        const pad = 36;
        const usable = 640 - pad * 2;
        setThr((x - pad) / usable);
        if (dragHint) dragHint.hidden = true;
      };
      const start = (e) => {
        e.preventDefault();
        const move = (ev) => {
          const pt = ev.touches ? ev.touches[0].clientX : ev.clientX;
          onMove(pt);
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
    }

    thrEl.addEventListener("input", update);

    // Scrolly: which step is most in view
    const stepNodes = [...main.querySelectorAll(".pr-step")];
    const ratios = stepNodes.map(() => 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        const i = +en.target.dataset.i;
        ratios[i] = en.isIntersecting ? en.intersectionRatio : 0;
      });
      let best = 0, bestR = -1;
      ratios.forEach((r, i) => { if (r > bestR) { bestR = r; best = i; } });
      if (bestR > 0 && best !== scrollIndex) {
        scrollIndex = best;
        stage = steps[best].stage;
        update();
        setChapter(steps[best].ch);
      }
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20), rootMargin: "-10% 0px -35% 0px" });
    stepNodes.forEach(n => io.observe(n));

    // Chapter folio: highlight active chapter; F1 lab and top of page handled separately.
    const folioLinks = [...main.querySelectorAll("#prFolio a")];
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
    const f1Sec = main.querySelector("#ch-f1");
    const f1Io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) setChapter("ch-f1");
        else if (en.boundingClientRect.top > 0) setChapter(steps[scrollIndex].ch);
      });
    }, { rootMargin: "-20% 0px -50% 0px" });
    if (f1Sec) f1Io.observe(f1Sec);

    // F1 lab
    const heat = main.querySelector("#prHeat");
    const f1P = main.querySelector("#f1P");
    const f1R = main.querySelector("#f1R");
    const f1Po = main.querySelector("#f1Po");
    const f1Ro = main.querySelector("#f1Ro");
    const f1Eq = main.querySelector("#prF1Eq");
    const f1Note = main.querySelector("#prF1Note");

    function f1Val(p, r) {
      return p + r === 0 ? 0 : 2 * p * r / (p + r);
    }
    function drawHeat() {
      const css = cssVars();
      const ctx = heat.getContext("2d");
      const n = 20;
      const cell = heat.width / n;
      const selP = +f1P.value, selR = +f1R.value;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const recall = (i + 0.5) / n;
          const precision = 1 - (j + 0.5) / n;
          const v = f1Val(precision, recall);
          const t = Math.round(v * 220);
          ctx.fillStyle = `rgb(${40 + (220 - t) * 0.3}, ${60 + t * 0.7}, ${140 + t * 0.3})`;
          ctx.fillRect(i * cell, j * cell, cell + 0.5, cell + 0.5);
        }
      }
      const sx = Math.floor(selR * n) * cell;
      const sy = Math.floor((1 - selP) * n) * cell;
      ctx.strokeStyle = css.ink;
      ctx.lineWidth = 3;
      ctx.strokeRect(sx + 1, sy + 1, cell - 2, cell - 2);
    }
    function updateF1() {
      const p = +f1P.value, r = +f1R.value;
      f1Po.textContent = f2(p);
      f1Ro.textContent = f2(r);
      const v = f1Val(p, r);
      f1Eq.innerHTML = `F1 = 2 · ${f2(p)} · ${f2(r)} / (${f2(p)} + ${f2(r)}) = <b>${f2(v)}</b> (${pct(v)}%)`;
      f1Note.textContent = v < 0.4
        ? "One side is weak, so F1 stays low."
        : v < 0.7
          ? "Decent balance — both metrics matter."
          : "Both precision and recall are strong.";
      drawHeat();
    }
    f1P.addEventListener("input", updateF1);
    f1R.addEventListener("input", updateF1);
    function heatToValues(e) {
      const rect = heat.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      f1R.value = String(Math.round(clamp(x, 0.05, 1) * 20) / 20);
      f1P.value = String(Math.round(clamp(1 - y, 0.05, 1) * 20) / 20);
      updateF1();
    }
    // Explore the grid while moving the pointer (MLU-style hover), not only on click.
    heat.addEventListener("pointermove", heatToValues);
    heat.addEventListener("click", heatToValues);
    heat.style.touchAction = "none";

    const themeObs = new MutationObserver(() => { if (document.body.contains(svg)) { update(); updateF1(); } });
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
    updateF1();
  }

  window.EXPLAIN_PR = { render, route: "explain/precision-recall" };
})();
