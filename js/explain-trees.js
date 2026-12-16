// Interactive visual essay: Decision Trees.
// Pattern: chapter rail + scrolly + sticky scatter with axis-aligned splits + depth + entropy lab.
// Open at #/explain/decision-trees.
(function () {
  "use strict";

  const SEED = 19;
  const N = 72;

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
      inkSoft: s.getPropertyValue("--ink-soft").trim() || "#46453d",
      faint: s.getPropertyValue("--ink-faint").trim() || "#5f5d55",
      accent: s.getPropertyValue("--accent").trim() || "#2456d6",
      good: s.getPropertyValue("--good").trim() || "#16624a",
      bad: s.getPropertyValue("--bad").trim() || "#a8322d",
      rule: s.getPropertyValue("--rule").trim() || "#cfcdc7",
      a: "#5b6fe8",
      b: "#e07070"
    };
  }

  // Two fruit types: apple (lighter, taller-ish) vs cherry (heavier trunk feel via diameter/height)
  function makePoints() {
    const rng = mulberry32(SEED);
    const pts = [];
    for (let i = 0; i < N / 2; i++) {
      pts.push({
        id: "a" + i, y: 0, // apple
        x: clamp(0.28 + 0.14 * randn(rng), 0.04, 0.96), // diameter
        z: clamp(0.62 + 0.16 * randn(rng), 0.04, 0.96)  // height
      });
      pts.push({
        id: "c" + i, y: 1, // cherry
        x: clamp(0.62 + 0.16 * randn(rng), 0.04, 0.96),
        z: clamp(0.35 + 0.16 * randn(rng), 0.04, 0.96)
      });
    }
    return pts;
  }

  function entropyBinary(n0, n1) {
    const n = n0 + n1;
    if (n === 0) return 0;
    let h = 0;
    [n0, n1].forEach(c => {
      if (c <= 0) return;
      const p = c / n;
      h -= p * Math.log2(p);
    });
    return h;
  }

  function entropyPts(pts) {
    let n0 = 0, n1 = 0;
    pts.forEach(p => { if (p.y === 0) n0++; else n1++; });
    return { h: entropyBinary(n0, n1), n0, n1, n: pts.length };
  }

  function bestSplit(pts) {
    if (pts.length < 2) return null;
    const parent = entropyPts(pts).h;
    let best = null;
    ["x", "z"].forEach(feat => {
      const vals = [...new Set(pts.map(p => p[feat]))].sort((a, b) => a - b);
      for (let i = 0; i < vals.length - 1; i++) {
        const thr = (vals[i] + vals[i + 1]) / 2;
        const left = [], right = [];
        pts.forEach(p => (p[feat] <= thr ? left : right).push(p));
        if (!left.length || !right.length) continue;
        const hl = entropyPts(left).h, hr = entropyPts(right).h;
        const hAfter = (left.length * hl + right.length * hr) / pts.length;
        const gain = parent - hAfter;
        if (!best || gain > best.gain) best = { feat, thr, gain, left, right, hl, hr, parent };
      }
    });
    return best;
  }

  function majority(pts) {
    let n0 = 0, n1 = 0;
    pts.forEach(p => { if (p.y === 0) n0++; else n1++; });
    return n0 >= n1 ? 0 : 1;
  }

  function buildTree(pts, depth, maxDepth) {
    const e = entropyPts(pts);
    const node = { n: pts.length, n0: e.n0, n1: e.n1, h: e.h, depth, label: majority(pts) };
    if (depth >= maxDepth || e.h < 1e-9 || pts.length < 3) {
      node.leaf = true;
      return node;
    }
    const split = bestSplit(pts);
    if (!split || split.gain < 1e-6) {
      node.leaf = true;
      return node;
    }
    node.leaf = false;
    node.feat = split.feat;
    node.thr = split.thr;
    node.gain = split.gain;
    node.left = buildTree(split.left, depth + 1, maxDepth);
    node.right = buildTree(split.right, depth + 1, maxDepth);
    return node;
  }

  function predict(node, p) {
    if (node.leaf) return node.label;
    const v = p[node.feat];
    return predict(v <= node.thr ? node.left : node.right, p);
  }

  function accuracy(tree, pts) {
    let ok = 0;
    pts.forEach(p => { if (predict(tree, p) === p.y) ok++; });
    return ok / pts.length;
  }

  function collectSplits(node, box, out) {
    if (!node || node.leaf) return;
    const { x0, x1, z0, z1 } = box;
    if (node.feat === "x") {
      out.push({ feat: "x", thr: node.thr, x0: node.thr, x1: node.thr, z0, z1, depth: node.depth });
      collectSplits(node.left, { x0, x1: node.thr, z0, z1 }, out);
      collectSplits(node.right, { x0: node.thr, x1, z0, z1 }, out);
    } else {
      out.push({ feat: "z", thr: node.thr, x0, x1, z0: node.thr, z1: node.thr, depth: node.depth });
      collectSplits(node.left, { x0, x1, z0, z1: node.thr }, out);
      collectSplits(node.right, { x0, x1, z0: node.thr, z1 }, out);
    }
  }

  function countLeaves(node) {
    if (!node) return 0;
    if (node.leaf) return 1;
    return countLeaves(node.left) + countLeaves(node.right);
  }

  function render(main, opts) {
    const home = opts.home || "#/";
    const pts = makePoints();
    // Train on a clean subset; held-out uses a noisier redraw so deep trees look worse.
    const train = pts.slice(0, 54);
    const rngH = mulberry32(SEED + 99);
    const held = pts.slice(54).map(p => ({
      ...p,
      x: clamp(p.x + 0.12 * randn(rngH), 0.04, 0.96),
      z: clamp(p.z + 0.12 * randn(rngH), 0.04, 0.96)
    }));
    let maxDepth = 2;
    let tree = buildTree(train, 0, maxDepth);
    let scrollIndex = 0;
    let entPos = 3, entNeg = 3;

    const CHAPTERS = [
      { id: "ch-idea", label: "Idea" },
      { id: "ch-split", label: "Splits" },
      { id: "ch-entropy", label: "Entropy" },
      { id: "ch-gain", label: "Info gain" },
      { id: "ch-depth", label: "Depth" },
      { id: "ch-overfit", label: "Overfit" }
    ];

    const steps = [
      {
        title: "A tree of yes / no questions",
        anchor: "ch-idea",
        ch: "ch-idea",
        body: () => `Each point is a trunk: <b>diameter</b> (→) and <b>height</b> (↑). Blue = apple, coral = cherry.<br><br>
          A decision tree asks nested questions like “diameter ≤ 0.45?” until it reaches a <b>leaf</b> — a final guess.`
      },
      {
        title: "Axis-aligned splits",
        anchor: "ch-split",
        ch: "ch-split",
        body: () => `Every split is a vertical or horizontal cut. The sticky chart shows the cuts for the current max depth.<br><br>
          Move the <b>depth</b> slider: shallow trees draw a few big regions; deep trees carve the plot into tiny pockets.`
      },
      {
        title: "Entropy: how mixed is a pile?",
        anchor: "ch-entropy",
        ch: "ch-entropy",
        body: () => `Entropy is high when a region mixes classes, and <b>0</b> when every point is the same class.<br><br>
          In the lab below the story, add or remove apples and cherries and watch entropy move.`
      },
      {
        title: "Information gain picks the cut",
        anchor: "ch-gain",
        ch: "ch-gain",
        body: () => {
          const s = bestSplit(train);
          if (!s) return "Not enough data to split.";
          const name = s.feat === "x" ? "diameter" : "height";
          return `The algorithm tries many cut values and keeps the one that lowers entropy the most — that drop is <b>information gain</b>.<br><br>
            On this training set the best first cut is <b>${name} ≤ ${f2(s.thr)}</b> with gain ≈ <b>${f2(s.gain)}</b>.`;
        }
      },
      {
        title: "Depth is a dial",
        anchor: "ch-depth",
        ch: "ch-depth",
        body: () => {
          const accT = accuracy(tree, train);
          const accH = accuracy(tree, held);
          return `Max depth <b>${maxDepth}</b> → <b>${countLeaves(tree)}</b> leaves.<br>
            Train accuracy <b>${pct(accT)}%</b> · held-out <b>${pct(accH)}%</b>.<br><br>
            Depth 1 is a single question. Larger depth asks follow-ups on each side.`;
        }
      },
      {
        title: "Don't go too deep",
        anchor: "ch-overfit",
        ch: "ch-overfit",
        body: () => {
          const deep = buildTree(train, 0, 8);
          const shallow = buildTree(train, 0, 2);
          return `A very deep tree can get near-perfect on the training trunks (<b>${pct(accuracy(deep, train))}%</b>) while slipping on new ones (<b>${pct(accuracy(deep, held))}%</b>).<br><br>
            A modest depth stays closer on both (train <b>${pct(accuracy(shallow, train))}%</b>, held <b>${pct(accuracy(shallow, held))}%</b>). That gap is <b>overfitting</b>.`;
        }
      }
    ];

    main.innerHTML = `
      <article class="pr-essay trees-essay">
        <nav class="pr-folio" id="trFolio" aria-label="Chapters">
          <span class="pr-folio-h">Chapters</span>
          ${CHAPTERS.map((c, i) => `<a href="#${c.id}" data-ch="${c.id}"${i === 0 ? ' class="active"' : ""}><i>${i + 1}</i>${c.label}</a>`).join("")}
        </nav>
        <div class="crumbs"><a href="${home}">Home</a> / <a href="#/python">Python</a> / Decision Trees</div>
        <header class="pr-hero">
          <p class="pr-kicker">Interactive essay</p>
          <h1>Decision Trees</h1>
          <p class="lead">Nested yes/no cuts carve the plane. Scroll the story, change the depth, and feel how entropy and information gain choose each split — and why going too deep memorises noise.</p>
          <figure class="topic-img"><img src="images/explain-decision-trees.png?v=1" alt="Decision tree: root question, branches, and leaf predictions over a scatter of two classes" loading="lazy"></figure>
        </header>

        <section class="pr-cards" aria-label="Three key ideas">
          <article class="pr-card c-precision">
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="10" r="5" fill="currentColor"/><path d="M24 15v8M16 36l8-13 8 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="38" r="4" fill="currentColor"/><circle cx="32" cy="38" r="4" fill="currentColor"/></svg>
            <h3>Splits</h3>
            <p>Each node asks one feature question and draws a cut.</p>
          </article>
          <article class="pr-card c-recall">
            <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 34c4-16 28-16 32 0" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="16" cy="28" r="3" fill="currentColor"/><circle cx="24" cy="22" r="3" fill="currentColor"/><circle cx="32" cy="28" r="3" fill="currentColor"/></svg>
            <h3>Entropy</h3>
            <p>Mixed piles are surprising; pure piles score near zero.</p>
          </article>
          <article class="pr-card c-f1">
            <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 38V14h8v24M22 38V22h8v16M34 38V10h6v28" fill="currentColor" opacity=".85"/></svg>
            <h3>Depth</h3>
            <p>Too deep fits noise; a short tree often generalises better.</p>
          </article>
        </section>

        <section class="pr-scroll" aria-label="Interactive decision tree story">
          <div class="pr-steps" id="trSteps"></div>
          <aside class="pr-sticky">
            <div class="pr-sticky-inner">
              <label class="pr-slider-label" for="trDepth">Max depth
                <input type="range" id="trDepth" min="1" max="6" step="1" value="2">
                <output id="trDepthOut" for="trDepth">2</output>
              </label>
              <svg class="pr-svg" id="trSvg" viewBox="0 0 640 340" role="img" aria-label="Trunks by diameter and height with tree splits"></svg>
              <div class="pr-legend" aria-hidden="true">
                <span><i class="dot" style="background:#5b6fe8"></i> Apple</span>
                <span><i class="dot" style="background:#e07070"></i> Cherry</span>
                <span>Cuts follow max depth</span>
              </div>
              <div class="ttv-scores" id="trScores" aria-live="polite"></div>
            </div>
          </aside>
        </section>

        <section class="pr-sec" id="ch-entropy-lab" aria-label="Entropy lab">
          <h2>Entropy lab</h2>
          <p>Binary entropy for a tiny bag of apples and cherries. Pure bags hit 0; a 50/50 mix hits 1.</p>
          <div class="tr-ent-lab">
            <div class="tr-ent-controls">
              <div>
                <span class="tr-ent-label apple">Apples</span>
                <button type="button" data-ent="pos" data-d="-1">−</button>
                <b id="trEntPos">3</b>
                <button type="button" data-ent="pos" data-d="1">+</button>
              </div>
              <div>
                <span class="tr-ent-label cherry">Cherries</span>
                <button type="button" data-ent="neg" data-d="-1">−</button>
                <b id="trEntNeg">3</b>
                <button type="button" data-ent="neg" data-d="1">+</button>
              </div>
            </div>
            <div class="tr-ent-viz" id="trEntViz" aria-hidden="true"></div>
            <p class="tr-ent-readout" id="trEntOut"></p>
          </div>
        </section>

        <section class="pr-sec">
          <h2>Key takeaways</h2>
          <ul class="pr-defs">
            <li><b>Root → leaves</b> — questions cascade until a class guess.</li>
            <li><b>Information gain</b> — prefer the cut that cleans the mix the most.</li>
            <li><b>Limit depth</b> — stop before the tree memorises every odd trunk.</li>
            <li><b>Forests</b> — many slightly different trees vote to calm the variance of one tree.</li>
          </ul>
        </section>

        <section class="pr-sec pr-next">
          <h2>Try it in code</h2>
          <p>The Trees lesson fits <code>DecisionTreeClassifier</code> at several depths and compares train vs test scores.</p>
          <p><a class="btn" href="#/l/ml-trees">Open Trees, Forests and Overfitting</a>
             <a class="btn ghost" href="#/explain/train-test-validation">Train / Test / Validation</a>
             <a class="btn ghost" href="#/python">Python home</a></p>
        </section>
      </article>`;

    const stepsEl = main.querySelector("#trSteps");
    const svg = main.querySelector("#trSvg");
    const depthEl = main.querySelector("#trDepth");
    const depthOut = main.querySelector("#trDepthOut");
    const scoresEl = main.querySelector("#trScores");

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

    function rebuild() {
      maxDepth = +depthEl.value;
      depthOut.textContent = String(maxDepth);
      tree = buildTree(train, 0, maxDepth);
    }

    function drawSvg() {
      const css = cssVars();
      const w = 640, h = 340, pad = 48, r = 8;
      const ux = w - pad * 2, uz = h - pad * 2;
      const splits = [];
      collectSplits(tree, { x0: 0, x1: 1, z0: 0, z1: 1 }, splits);
      let lines = splits.map(s => {
        if (s.feat === "x") {
          const x = pad + s.thr * ux;
          return `<line x1="${x}" y1="${pad + (1 - s.z1) * uz}" x2="${x}" y2="${pad + (1 - s.z0) * uz}" stroke="${css.accent}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
        }
        const y = pad + (1 - s.thr) * uz;
        return `<line x1="${pad + s.x0 * ux}" y1="${y}" x2="${pad + s.x1 * ux}" y2="${y}" stroke="${css.accent}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
      }).join("");
      let marks = pts.map(p => {
        const x = pad + p.x * ux;
        const y = pad + (1 - p.z) * uz;
        const fill = p.y === 0 ? css.a : css.b;
        const heldMark = held.includes(p);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${heldMark ? css.ink : css.paper}" stroke-width="${heldMark ? 2 : 1.5}" opacity="${heldMark ? 0.55 : 1}"/>`;
      }).join("");
      svg.innerHTML = `
        <rect width="${w}" height="${h}" rx="12" fill="${css.paper}"/>
        <text x="${pad}" y="28" fill="${css.faint}" font-size="12" font-family="system-ui">Height ↑</text>
        <text x="${w - pad}" y="${h - 14}" fill="${css.faint}" font-size="12" font-family="system-ui" text-anchor="end">Diameter →</text>
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="${css.rule}"/>
        <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="${css.rule}"/>
        ${lines}${marks}`;
    }

    function updateBodies() {
      main.querySelectorAll(".pr-step").forEach((el, i) => {
        const body = el.querySelector(".pr-step-body");
        if (body && steps[i]) body.innerHTML = steps[i].body();
      });
      const accT = accuracy(tree, train);
      const accH = accuracy(tree, held);
      scoresEl.innerHTML = `
        <div class="ttv-score-row"><span>Train</span><b>${pct(accT)}%</b></div>
        <div class="ttv-score-row"><span>Held-out</span><b>${pct(accH)}%</b></div>
        <div class="ttv-score-row"><span>Leaves</span><b>${countLeaves(tree)}</b></div>
        <div class="ttv-score-note">Max depth ${maxDepth} · held points have a dark ring</div>`;
    }

    function update() {
      rebuild();
      drawSvg();
      updateBodies();
    }

    depthEl.addEventListener("input", update);

    // Entropy lab
    const entOut = main.querySelector("#trEntOut");
    const entViz = main.querySelector("#trEntViz");
    const entPosEl = main.querySelector("#trEntPos");
    const entNegEl = main.querySelector("#trEntNeg");
    function updateEnt() {
      entPosEl.textContent = String(entPos);
      entNegEl.textContent = String(entNeg);
      const h = entropyBinary(entPos, entNeg);
      entOut.innerHTML = `H = <b>${f2(h)}</b> · apples ${entPos}, cherries ${entNeg}` +
        (h < 0.05 ? " — nearly pure." : h > 0.95 ? " — maximally mixed." : " — some mix left.");
      let dots = "";
      for (let i = 0; i < entPos; i++) dots += `<i class="tr-dot apple"></i>`;
      for (let i = 0; i < entNeg; i++) dots += `<i class="tr-dot cherry"></i>`;
      entViz.innerHTML = dots || "<span class='tr-ent-empty'>empty bag</span>";
    }
    main.querySelectorAll("[data-ent]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.ent === "pos") entPos = clamp(entPos + +btn.dataset.d, 0, 12);
        else entNeg = clamp(entNeg + +btn.dataset.d, 0, 12);
        updateEnt();
      });
    });
    updateEnt();

    const stepNodes = [...main.querySelectorAll(".pr-step")];
    const ratios = stepNodes.map(() => 0);
    const folioLinks = [...main.querySelectorAll("#trFolio a")];
    function setChapter(id) {
      folioLinks.forEach(a => {
        const on = a.dataset.ch === id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    folioLinks.forEach(a => a.addEventListener("click", (e) => {
      e.preventDefault();
      const t = main.querySelector("#" + a.dataset.ch) || main.querySelector("#ch-entropy-lab");
      if (a.dataset.ch === "ch-entropy") {
        const lab = main.querySelector("#ch-entropy-lab");
        if (lab) lab.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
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
        updateBodies();
        setChapter(steps[best].ch);
      }
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20), rootMargin: "-10% 0px -35% 0px" });
    stepNodes.forEach(n => io.observe(n));

    const themeObs = new MutationObserver(() => { if (document.body.contains(svg)) { drawSvg(); } });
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

  window.EXPLAIN_TREES = { render, route: "explain/decision-trees" };
})();
