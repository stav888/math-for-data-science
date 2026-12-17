// Interactive visualizers shown on top of a lesson: change a value, the picture and the answer update at once.
(function () {
  "use strict";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const clone = o => JSON.parse(JSON.stringify(o));
  const f = (x, d = 2) => Number(x.toFixed(d)).toString();
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // controls: {k, label, type: "num"|"range"|"text"|"select"|"step"|"button", min, max, step, options, run}
  // draw(state) returns {html, result, ok}; click(state, x, y, el) handles clicks on the picture.
  function make(cfg) {
    return host => {
      let state = clone(cfg.state);
      const ctl = c => {
        if (c.type === "button") return `<button type="button" class="vz-btn" data-run="${c.k}">${c.label}</button>`;
        if (c.type === "step") return `<div class="vz-field"><span>${c.label}</span><div class="vz-stepper"><button type="button" class="vz-btn" data-step="${c.k}" data-d="-1" aria-label="${c.label} minus">−</button><output data-out="${c.k}"></output><button type="button" class="vz-btn" data-step="${c.k}" data-d="1" aria-label="${c.label} plus">+</button></div></div>`;
        const input = c.type === "select"
          ? `<select data-k="${c.k}">${c.options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`
          : `<input data-k="${c.k}" type="${c.type === "num" ? "number" : c.type}"${c.min != null ? ` min="${c.min}"` : ""}${c.max != null ? ` max="${c.max}"` : ""}${c.step != null ? ` step="${c.step}"` : ""}>`;
        return `<label class="vz-field${c.type === "text" ? " vz-wide" : ""}"><span>${c.label}${c.type === "range" ? ` <output data-out="${c.k}"></output>` : ""}</span>${input}</label>`;
      };
      host.innerHTML = `<h2>${cfg.title}</h2><p class="vz-lead">${cfg.lead}</p>
        <div class="vz-controls">${cfg.controls.map(ctl).join("")}<button type="button" class="vz-btn vz-reset">Reset</button></div>
        <div class="vz-stage"></div><p class="vz-result" aria-live="polite"></p>`;
      const stage = host.querySelector(".vz-stage"), res = host.querySelector(".vz-result");
      const fill = () => host.querySelectorAll("[data-k]").forEach(el => { el.value = state[el.dataset.k]; });
      const draw = () => {
        const r = cfg.draw(state);
        stage.innerHTML = r.html;
        res.innerHTML = r.result;
        res.className = "vz-result" + (r.ok === true ? " yes" : r.ok === false ? " no" : "");
        host.querySelectorAll("[data-out]").forEach(o => { o.textContent = state[o.dataset.out]; });
      };
      host.addEventListener("input", e => {
        const el = e.target.closest("[data-k]");
        if (!el) return;
        const c = cfg.controls.find(x => x.k === el.dataset.k);
        if (c.type === "num" || c.type === "range") {
          const v = parseFloat(el.value);
          if (!isFinite(v)) return;
          state[el.dataset.k] = clamp(v, c.min ?? -1e9, c.max ?? 1e9);
        } else state[el.dataset.k] = el.value;
        draw();
      });
      host.addEventListener("click", e => {
        const t = e.target;
        const step = t.closest("[data-step]"), run = t.closest("[data-run]");
        if (t.closest(".vz-reset")) { state = clone(cfg.state); fill(); }
        else if (step) { const c = cfg.controls.find(x => x.k === step.dataset.step); state[c.k] = clamp(state[c.k] + +step.dataset.d * (c.step || 1), c.min, c.max); }
        else if (run) { cfg.controls.find(x => x.k === run.dataset.run).run(state); fill(); }
        else if (cfg.click && stage.contains(t)) {
          const svg = t.closest("svg"), cell = t.closest("[data-i]");
          let x, y;
          if (svg && svg.dataset.plot) {
            const b = svg.getBoundingClientRect();
            x = clamp(((e.clientX - b.left) / b.width * 320 - 10) / 30, 0, 10);
            y = clamp((310 - (e.clientY - b.top) / b.height * 320) / 30, 0, 10);
          }
          cfg.click(state, x, y, cell);
          fill();
        } else return;
        draw();
      });
      fill(); draw();
    };
  }

  // A 10 x 10 plane drawn as SVG.
  const px = x => 10 + x * 30, py = y => 310 - y * 30;
  const plot = inner => `<svg class="vz-plot" data-plot="1" viewBox="0 0 320 320" role="img" aria-label="Points on a plane">
    <rect x="10" y="10" width="300" height="300" class="vz-bg"/>${[2, 4, 6, 8].map(i => `<path class="vz-grid" d="M${px(i)} 10V310M10 ${py(i)}H310"/>`).join("")}${inner}</svg>`;
  const dot = (x, y, cls, r = 7) => `<circle cx="${px(x)}" cy="${py(y)}" r="${r}" class="${cls}"/>`;
  const emoji = (x, y, e) => `<text x="${px(x)}" y="${py(y)}" class="vz-emoji">${e}</text>`;
  const bar = (label, share, extra = "") => `<div class="vz-bar ${extra}"><span>${esc(label)}</span><i><b style="width:${Math.round(share * 100)}%"></b></i><em>${f(share)}</em></div>`;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  const V = {};

  // ---------- KNN ----------
  const spots = [[[2, 8], [3, 6], [1, 4], [4, 7], [6, 8], [2, 2], [3, 9], [5, 6], [1, 7], [4, 3]],
    [[7, 3], [8, 5], [6, 2], [9, 8], [5, 4], [8, 1], [9, 4], [7, 6], [6, 5], [4, 1]]];
  V["ml-knn"] = make({
    title: "Emoji KNN Simulator",
    lead: "Click anywhere on the board to place the new point ❓. Change K, or add and remove points.",
    state: { k: 3, a: 5, b: 5, x: 5, y: 5 },
    controls: [
      { k: "k", label: "K (neighbours)", type: "step", min: 1, max: 15 },
      { k: "a", label: "🌟 points", type: "step", min: 1, max: 10 },
      { k: "b", label: "🚀 points", type: "step", min: 1, max: 10 }
    ],
    click: (s, x, y) => { if (x != null) { s.x = Math.round(x * 10) / 10; s.y = Math.round(y * 10) / 10; } },
    draw: s => {
      const pts = spots[0].slice(0, s.a).map(p => ({ p, c: 0 })).concat(spots[1].slice(0, s.b).map(p => ({ p, c: 1 })));
      const k = Math.min(s.k, pts.length);
      const near = pts.map(q => ({ ...q, d: dist(q.p, [s.x, s.y]) })).sort((a, b) => a.d - b.d).slice(0, k);
      const stars = near.filter(n => n.c === 0).length, rockets = k - stars;
      const win = stars === rockets ? "a tie" : stars > rockets ? "🌟" : "🚀";
      const html = plot(near.map(n => `<path class="vz-link" d="M${px(s.x)} ${py(s.y)}L${px(n.p[0])} ${py(n.p[1])}"/>${dot(n.p[0], n.p[1], "vz-ring", 13)}`).join("") +
        `<circle cx="${px(s.x)}" cy="${py(s.y)}" r="${near[k - 1].d * 30}" class="vz-area"/>` +
        pts.map(q => emoji(q.p[0], q.p[1], q.c ? "🚀" : "🌟")).join("") + emoji(s.x, s.y, "❓"));
      return { html, result: `The ${k} nearest: 🌟 ${stars} · 🚀 ${rockets} → the new point is <b>${win}</b>` };
    }
  });

  // ---------- Linear regression ----------
  V["ml-regression"] = make({
    title: "Linear Regression Tool",
    lead: "Change the test scores. The best line is calculated again, and predicts a score for your hours.",
    state: { y1: 50, y2: 55, y3: 65, y4: 70, y5: 80, h: 6 },
    controls: [1, 2, 3, 4, 5].map(i => ({ k: "y" + i, label: "Score after " + i + "h", type: "num", min: 0, max: 100 }))
      .concat([{ k: "h", label: "Predict for hours", type: "range", min: 0, max: 10, step: 0.5 }]),
    draw: s => {
      const ys = [s.y1, s.y2, s.y3, s.y4, s.y5];
      const my = ys.reduce((a, b) => a + b) / 5;
      const m = ys.reduce((a, y, i) => a + (i - 2) * (y - my), 0) / 10, b = my - 3 * m;
      const pred = m * s.h + b, lo = Math.min(0, b, b + 10 * m), hi = Math.max(100, b, b + 10 * m), Y = v => (v - lo) / (hi - lo) * 10;
      const html = plot(`<path class="vz-line" d="M${px(0)} ${py(Y(b))}L${px(10)} ${py(Y(b + 10 * m))}"/>` +
        ys.map((y, i) => `<path class="vz-link" d="M${px(i + 1)} ${py(Y(y))}V${py(Y(m * (i + 1) + b))}"/>${dot(i + 1, Y(y), "vz-c0")}`).join("") + dot(s.h, Y(pred), "vz-new", 8));
      return { html, result: `Score = ${f(b)} + ${f(m)} × hours → after ${s.h} hours: <b>${f(pred)}</b>` };
    }
  });

  // ---------- SVM ----------
  const svmPts = [[2, 3, 0], [3, 2, 0], [1, 5, 0], [3, 4, 0], [2, 1, 0], [7, 8, 1], [8, 6, 1], [6, 7, 1], [9, 9, 1], [8, 4, 1]];
  V["ml-svm"] = make({
    title: "Find the widest street",
    lead: "Turn and move the line. It must separate the colours; then make the empty strip as wide as you can.",
    state: { angle: 100, off: 5 },
    controls: [
      { k: "angle", label: "Line angle", type: "range", min: 91, max: 179 },
      { k: "off", label: "Line position", type: "range", min: 2, max: 9, step: 0.1 }
    ],
    draw: s => {
      const t = s.angle * Math.PI / 180, n = [Math.sin(t), -Math.cos(t)];
      const c = (n[0] + n[1]) * s.off;
      const d = svmPts.map(p => (n[0] * p[0] + n[1] * p[1] - c) * (p[2] ? 1 : -1));
      const min = Math.min(...d), ok = min > 0;
      const line = (shift, cls) => {
        const C = c + shift, y = x => (C - n[0] * x) / n[1];
        return `<path class="${cls}" d="M${px(-5)} ${py(y(-5))}L${px(15)} ${py(y(15))}"/>`;
      };
      const html = plot(`<g clip-path="url(#vzclip)">${line(0, "vz-line")}${ok ? line(min, "vz-edge") + line(-min, "vz-edge") : ""}</g><clipPath id="vzclip"><rect x="10" y="10" width="300" height="300"/></clipPath>` +
        svmPts.map((p, i) => (ok && d[i] - min < 0.25 ? dot(p[0], p[1], "vz-ring", 12) : "") + dot(p[0], p[1], "vz-c" + p[2]) + (d[i] <= 0 ? emoji(p[0], p[1], "✖") : "")).join(""));
      return { html, ok, result: ok ? `Separated: TRUE · margin width <b>${f(2 * min)}</b> (ringed points are the support vectors)` : `Separated: FALSE · ${d.filter(v => v <= 0).length} points are on the wrong side` };
    }
  });

  // ---------- Gini ----------
  V["ml-gini"] = make({
    title: "Gini Split Visualizer",
    lead: "Choose how many blue and red rows go left and right. A good question leaves each side with one colour.",
    state: { lb: 5, lr: 1, rb: 1, rr: 5 },
    controls: [["lb", "Left: blue"], ["lr", "Left: red"], ["rb", "Right: blue"], ["rr", "Right: red"]].map(c => ({ k: c[0], label: c[1], type: "step", min: 0, max: 12 })),
    draw: s => {
      const gini = (a, b) => a + b ? 1 - (a / (a + b)) ** 2 - (b / (a + b)) ** 2 : 0;
      const box = (name, a, b) => `<div class="vz-node"><h3>${name}</h3><div class="vz-blocks">${"<i class='vz-b0'></i>".repeat(a)}${"<i class='vz-b1'></i>".repeat(b)}</div><p>Gini = ${f(gini(a, b), 3)}</p></div>`;
      const L = s.lb + s.lr, R = s.rb + s.rr, n = L + R;
      const parent = gini(s.lb + s.rb, s.lr + s.rr), w = n ? (L * gini(s.lb, s.lr) + R * gini(s.rb, s.rr)) / n : 0;
      return { html: `<div class="vz-row">${box("Before the question", s.lb + s.rb, s.lr + s.rr)}<span class="vz-op">→</span>${box("Left (yes)", s.lb, s.lr)}<span class="vz-op">+</span>${box("Right (no)", s.rb, s.rr)}</div>`,
        result: `Weighted Gini = ${f(w, 3)} · gain = ${f(parent, 3)} − ${f(w, 3)} = <b>${f(parent - w, 3)}</b>` };
    }
  });

  // ---------- Hierarchical and DBSCAN ----------
  const cPts = [[1, 8], [2, 8.5], [1.5, 7], [2.6, 7.4], [7, 7], [8, 7.6], [7.6, 6.2], [3, 2], [4, 2.2], [5, 2], [6, 2.4], [7, 2], [9.3, 0.7]];
  const cCls = g => g < 0 ? "vz-noise" : "vz-c" + (g % 6);
  V["ml-hclust"] = make({
    title: "Clustering Playground",
    lead: "Switch between DBSCAN and merging step by step, and watch the groups change. Grey points are noise.",
    state: { mode: "db", eps: 1.4, min: 3, k: 4 },
    controls: [
      { k: "mode", label: "Method", type: "select", options: [["db", "DBSCAN"], ["h", "Hierarchical (single linkage)"]] },
      { k: "eps", label: "eps", type: "range", min: 0.4, max: 5, step: 0.1 },
      { k: "min", label: "min_samples", type: "step", min: 1, max: 6 },
      { k: "k", label: "Groups (hierarchical)", type: "step", min: 1, max: 13 }
    ],
    draw: s => {
      const n = cPts.length, lab = Array(n).fill(-1);
      let groups = 0, extra = "";
      if (s.mode === "db") {
        const near = cPts.map(p => cPts.map((q, i) => [dist(p, q), i]).filter(d => d[0] <= s.eps).map(d => d[1]));
        const core = near.map(a => a.length >= s.min);
        for (let i = 0; i < n; i++) {
          if (!core[i] || lab[i] >= 0) continue;
          const todo = [i]; lab[i] = groups;
          while (todo.length) for (const j of near[todo.pop()]) if (lab[j] < 0) { lab[j] = groups; if (core[j]) todo.push(j); }
          groups++;
        }
        extra = cPts.map((p, i) => core[i] ? `<circle cx="${px(p[0])}" cy="${py(p[1])}" r="${s.eps * 30}" class="vz-area"/>` : "").join("");
      } else {
        const g = cPts.map((_, i) => i);
        const pairs = [];
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([dist(cPts[i], cPts[j]), i, j]);
        pairs.sort((a, b) => a[0] - b[0]);
        let left = n;
        for (const [, i, j] of pairs) {
          if (left <= s.k) break;
          if (g[i] === g[j]) continue;
          const old = g[j]; g.forEach((v, m) => { if (v === old) g[m] = g[i]; });
          extra += `<path class="vz-link" d="M${px(cPts[i][0])} ${py(cPts[i][1])}L${px(cPts[j][0])} ${py(cPts[j][1])}"/>`;
          left--;
        }
        const ids = [...new Set(g)];
        g.forEach((v, i) => { lab[i] = ids.indexOf(v); });
        groups = ids.length;
      }
      const noise = lab.filter(v => v < 0).length;
      return { html: plot(extra + cPts.map((p, i) => dot(p[0], p[1], cCls(lab[i]))).join("")),
        result: s.mode === "db" ? `Groups: <b>${groups}</b> · noise points: <b>${noise}</b>` : `Groups: <b>${groups}</b> · merges done: ${n - groups}` };
    }
  });

  // ---------- NLP and Naive Bayes ----------
  const train = { good: "great coffee lovely staff tasty cake great service friendly staff love it", bad: "cold coffee rude staff stale cake slow service bad taste hate it" };
  const stopWords = ["the", "a", "an", "is", "was", "and", "it", "i", "to", "of", "very"];
  V["py-nlp"] = make({
    title: "Naive Bayes Sentence Lab",
    lead: "Write a short review. See the tokens, which ones are stop words, and how each class scores.",
    state: { text: "The coffee was great and the staff friendly", stop: "yes" },
    controls: [
      { k: "text", label: "Your sentence", type: "text" },
      { k: "stop", label: "Remove stop words", type: "select", options: [["yes", "Yes"], ["no", "No"]] }
    ],
    draw: s => {
      const tokens = (s.text.toLowerCase().match(/[a-z']+/g) || []).slice(0, 30);
      const used = tokens.filter(t => s.stop === "no" || !stopWords.includes(t));
      const count = {}, vocab = new Set();
      for (const c in train) { count[c] = {}; for (const w of train[c].split(" ")) { count[c][w] = (count[c][w] || 0) + 1; vocab.add(w); } }
      const known = used.filter(t => vocab.has(t));
      const score = {};
      for (const c in train) {
        const total = train[c].split(" ").length;
        score[c] = known.reduce((a, w) => a + Math.log(((count[c][w] || 0) + 1) / (total + vocab.size)), Math.log(0.5));
      }
      const good = 1 / (1 + Math.exp(score.bad - score.good));
      const chip = t => `<span class="vz-chip ${!used.includes(t) ? "off" : !vocab.has(t) ? "unknown" : (count.good[t] || 0) > (count.bad[t] || 0) ? "good" : (count.bad[t] || 0) > (count.good[t] || 0) ? "bad" : ""}">${esc(t)}</span>`;
      return { html: `<div class="vz-chips">${tokens.map(chip).join("") || "Type a sentence."}</div>${bar("good", good, "good")}${bar("bad", 1 - good, "bad")}<p class="vz-note">Green and red words appear more often in one class. Crossed words were removed; dotted words were never seen.</p>`,
        ok: known.length ? good >= 0.5 : undefined,
        result: known.length ? `Prediction: <b>${Math.abs(good - 0.5) < 1e-9 ? "tie" : good > 0.5 ? "good" : "bad"}</b>` : "No known words: both classes stay at 0.5." };
    }
  });

  // ---------- CNN ----------
  const pics = {
    edge: "000111 000111 000111 000111 000111 000111", floor: "000000 000000 000000 111111 111111 111111",
    cross: "001100 001100 111111 111111 001100 001100"
  };
  const toGrid = s => s.split(" ").join("").split("").map(Number);
  const filters = { v: [-1, 0, 1, -1, 0, 1, -1, 0, 1], h: [-1, -1, -1, 0, 0, 0, 1, 1, 1], b: [1, 1, 1, 1, 1, 1, 1, 1, 1] };
  V["nn-cnn"] = make({
    title: "Convolution Visualizer",
    lead: "Click pixels to paint. Choose a filter, then move the 3×3 window and see one output number at a time.",
    state: { px: toGrid(pics.edge), filter: "v", col: 1, row: 1, pic: "edge" },
    controls: [
      { k: "filter", label: "Filter", type: "select", options: [["v", "Vertical edge"], ["h", "Horizontal edge"], ["b", "Blur (sum)"]] },
      { k: "col", label: "Window column", type: "step", min: 0, max: 3 },
      { k: "row", label: "Window row", type: "step", min: 0, max: 3 },
      { k: "edge", label: "Picture: edge", type: "button", run: s => { s.px = toGrid(pics.edge); } },
      { k: "floor", label: "Picture: floor", type: "button", run: s => { s.px = toGrid(pics.floor); } },
      { k: "cross", label: "Picture: cross", type: "button", run: s => { s.px = toGrid(pics.cross); } }
    ],
    click: (s, x, y, cell) => { if (cell) { const i = +cell.dataset.i; s.px[i] = 1 - s.px[i]; } },
    draw: s => {
      const k = filters[s.filter];
      const conv = (r, c) => k.reduce((a, w, i) => a + w * s.px[(r + Math.floor(i / 3)) * 6 + c + i % 3], 0);
      const img = s.px.map((v, i) => {
        const r = Math.floor(i / 6), c = i % 6, inside = r >= s.row && r < s.row + 3 && c >= s.col && c < s.col + 3;
        return `<button type="button" data-i="${i}" class="vz-cell ${v ? "on" : ""} ${inside ? "win" : ""}" aria-label="pixel ${r + 1},${c + 1}">${v}</button>`;
      }).join("");
      const grid = (cols, cells) => `<div class="vz-grid-n" style="grid-template-columns:repeat(${cols},36px)">${cells}</div>`;
      const out = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) out.push(`<span class="vz-cell ${r === s.row && c === s.col ? "win" : ""}">${conv(r, c)}</span>`);
      return { html: `<div class="vz-row"><div class="vz-node"><h3>Image 6×6</h3>${grid(6, img)}</div><span class="vz-op">∗</span><div class="vz-node"><h3>Filter 3×3</h3>${grid(3, k.map(v => `<span class="vz-cell">${v}</span>`).join(""))}</div><span class="vz-op">=</span><div class="vz-node"><h3>Feature map 4×4</h3>${grid(4, out.join(""))}</div></div>`,
        result: `This window gives <b>${conv(s.row, s.col)}</b>. Without padding: 6 − 3 + 1 = 4 per side.` };
    }
  });

  // ---------- Generative AI ----------
  const prompts = {
    cup: ["I drink a cup of", ["coffee", 3.2], ["tea", 2.6], ["water", 1.9], ["juice", 1.1], ["rocks", -1.5]],
    cat: ["The cat sat on the", ["mat", 3.0], ["sofa", 2.4], ["roof", 1.6], ["keyboard", 1.3], ["moon", -0.8]]
  };
  V["nn-genai"] = make({
    title: "Next-Token Playground",
    lead: "The scores are made up for the demo. Change temperature and top-k, then let the model pick.",
    state: { p: "cup", t: 1, k: 5, pick: "" },
    controls: [
      { k: "p", label: "Prompt", type: "select", options: [["cup", "I drink a cup of"], ["cat", "The cat sat on the"]] },
      { k: "t", label: "Temperature", type: "range", min: 0.1, max: 3, step: 0.1 },
      { k: "k", label: "Top-k", type: "step", min: 1, max: 5 },
      { k: "go", label: "Pick a token", type: "button", run: s => {
        const list = shares(s); let r = Math.random(), i = 0;
        while (i < list.length - 1 && r > list[i][1]) r -= list[i++][1];
        s.pick = list[i][0];
      } }
    ],
    draw: s => {
      const list = shares(s), shown = list.some(w => w[0] === s.pick && w[1] > 0) ? s.pick : "…";
      return { html: list.map(w => bar(w[0], w[1], w[1] ? "" : "off")).join(""), result: `${prompts[s.p][0]} <b>${esc(shown)}</b>` };
    }
  });
  function shares(s) {
    const words = prompts[s.p].slice(1);
    const e = words.map((w, i) => i < s.k ? Math.exp((w[1] - words[0][1]) / s.t) : 0);
    const sum = e.reduce((a, b) => a + b);
    return words.map((w, i) => [w[0], e[i] / sum]);
  }

  // ---------- RAG ----------
  const chunks = ["The library opens at nine and closes at six on weekdays.", "Members may borrow five books at a time.",
    "A borrowed book is due after two weeks.", "The cafe on the ground floor sells coffee and cake.", "Study rooms can be booked online by members."];
  const terms = t => (t.toLowerCase().match(/[a-z]+/g) || []).filter(w => !stopWords.concat(["at", "on", "be", "by", "can", "how", "many", "what", "when", "may", "do"]).includes(w)).map(w => w.length > 3 ? w.replace(/s$/, "") : w);
  V["nn-rag"] = make({
    title: "Retrieval Visualizer",
    lead: "Ask about the library. See which chunks match and what would be sent to the model. (Matching by words here; real systems match by meaning.)",
    state: { q: "How many books can members borrow?", k: 2 },
    controls: [{ k: "q", label: "Your question", type: "text" }, { k: "k", label: "Top-k chunks", type: "step", min: 1, max: 4 }],
    draw: s => {
      const q = [...new Set(terms(s.q))];
      const ranked = chunks.map(c => { const w = new Set(terms(c)); return { c, s: q.length ? q.filter(t => w.has(t)).length / Math.sqrt(q.length * w.size) : 0 }; }).sort((a, b) => b.s - a.s);
      const top = ranked.slice(0, s.k).filter(r => r.s > 0);
      return { html: ranked.map(r => bar(r.c, r.s, top.includes(r) ? "good" : "off")).join("") +
        `<pre class="vz-prompt">Answer only from the context. If it is not there, say you do not know.\n\nContext:\n${esc(top.map(r => "- " + r.c).join("\n") || "(nothing found)")}\n\nQuestion: ${esc(s.q)}</pre>`,
        ok: top.length > 0, result: top.length ? `${top.length} chunk(s) go into the prompt.` : "No chunk matches: the right answer is “I do not know”." };
    }
  });

  window.LESSON_VIZ = V;
})();
