// Interactive demos. A lesson includes <div data-demo="name"></div> and app.js calls DEMOS[name](el).
window.DEMOS = (function () {
  "use strict";

  // ---------- helpers ----------
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  function setup(el, title, controlsHtml, w = 560, h = 340) {
    el.classList.add("demo");
    el.innerHTML = `<div class="demo-title">${title}</div><div class="controls">${controlsHtml}</div>
      <canvas width="${w * 2}" height="${h * 2}" style="aspect-ratio:${w}/${h}"></canvas><div class="out"></div>`;
    const c = el.querySelector("canvas");
    const ctx = c.getContext("2d");
    ctx.scale(2, 2);
    return { c, ctx, w, h, out: el.querySelector(".out"), $: s => el.querySelector(s) };
  }
  function slider(id, label, min, max, step, val) {
    return `<label>${label} <input type="range" data-id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><span data-v="${id}">${val}</span></label>`;
  }
  function bindSliders(el, cb) {
    const read = () => {
      const v = {};
      el.querySelectorAll("input[data-id]").forEach(i => { v[i.dataset.id] = +i.value; const s = el.querySelector(`[data-v="${i.dataset.id}"]`); if (s) s.textContent = i.value; });
      return v;
    };
    el.querySelectorAll("input[data-id]").forEach(i => i.addEventListener("input", () => cb(read())));
    cb(read());
  }
  // world -> screen transform for a centered plot
  function grid(ctx, w, h, scale, ox = w / 2, oy = h / 2) {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = css("--border"); ctx.lineWidth = 1;
    for (let x = ox % scale; x < w; x += scale) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = oy % scale; y < h; y += scale) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = css("--muted"); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();
    return { X: x => ox + x * scale, Y: y => oy - y * scale };
  }
  function arrow(ctx, x0, y0, x1, y1, color, label) {
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    const a = Math.atan2(y1 - y0, x1 - x0);
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - 11 * Math.cos(a - 0.4), y1 - 11 * Math.sin(a - 0.4));
    ctx.lineTo(x1 - 11 * Math.cos(a + 0.4), y1 - 11 * Math.sin(a + 0.4));
    ctx.fill();
    if (label) { ctx.font = "bold 14px system-ui"; ctx.fillText(label, x1 + 6, y1 - 6); }
  }
  const f3 = x => (Math.round(x * 1000) / 1000).toString();
  function randn() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  // ---------- demos ----------
  const D = {};

  D.vectors = el => {
    const { ctx, w, h, out } = setup(el, "Vector addition and scaling",
      slider("ax", "a&#8321;", -4, 4, 0.5, 2) + slider("ay", "a&#8322;", -4, 4, 0.5, 1) +
      slider("bx", "b&#8321;", -4, 4, 0.5, -1) + slider("by", "b&#8322;", -4, 4, 0.5, 2) + slider("k", "scale c", -2, 2, 0.25, 1));
    bindSliders(el, v => {
      const g = grid(ctx, w, h, 34);
      const sx = v.k * v.ax + v.bx, sy = v.k * v.ay + v.by;
      ctx.setLineDash([5, 5]); ctx.strokeStyle = css("--muted"); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(g.X(v.k * v.ax), g.Y(v.k * v.ay)); ctx.lineTo(g.X(sx), g.Y(sy)); ctx.stroke(); ctx.setLineDash([]);
      arrow(ctx, g.X(0), g.Y(0), g.X(v.k * v.ax), g.Y(v.k * v.ay), "#4f46e5", "c·a");
      arrow(ctx, g.X(0), g.Y(0), g.X(v.bx), g.Y(v.by), "#0891b2", "b");
      arrow(ctx, g.X(0), g.Y(0), g.X(sx), g.Y(sy), "#e11d48", "c·a + b");
      out.innerHTML = `c·a + b = <b>[${f3(sx)}, ${f3(sy)}]</b> &nbsp; ‖c·a + b‖ = <b>${f3(Math.hypot(sx, sy))}</b>`;
    });
  };

  D.dot = el => {
    const { ctx, w, h, out } = setup(el, "Dot product and the angle between vectors",
      slider("la", "‖a‖", 0.5, 4, 0.1, 3) + slider("ta", "angle a (°)", 0, 360, 1, 20) +
      slider("lb", "‖b‖", 0.5, 4, 0.1, 2.5) + slider("tb", "angle b (°)", 0, 360, 1, 80));
    bindSliders(el, v => {
      const g = grid(ctx, w, h, 36);
      const ra = v.ta * Math.PI / 180, rb = v.tb * Math.PI / 180;
      const a = [v.la * Math.cos(ra), v.la * Math.sin(ra)], b = [v.lb * Math.cos(rb), v.lb * Math.sin(rb)];
      const dot = a[0] * b[0] + a[1] * b[1];
      // projection of b onto a
      const p = dot / (v.la * v.la);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = css("--muted"); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(g.X(b[0]), g.Y(b[1])); ctx.lineTo(g.X(p * a[0]), g.Y(p * a[1])); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 6; ctx.globalAlpha = .5;
      ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(0)); ctx.lineTo(g.X(p * a[0]), g.Y(p * a[1])); ctx.stroke(); ctx.globalAlpha = 1;
      arrow(ctx, g.X(0), g.Y(0), g.X(a[0]), g.Y(a[1]), "#4f46e5", "a");
      arrow(ctx, g.X(0), g.Y(0), g.X(b[0]), g.Y(b[1]), "#0891b2", "b");
      const cos = dot / (v.la * v.lb);
      let ang = Math.abs(v.ta - v.tb) % 360; if (ang > 180) ang = 360 - ang;
      out.innerHTML = `a = [${f3(a[0])}, ${f3(a[1])}] &nbsp; b = [${f3(b[0])}, ${f3(b[1])}]<br>
        a·b = <b>${f3(dot)}</b> &nbsp; cos θ = <b>${f3(cos)}</b> &nbsp; θ = <b>${ang}°</b> &nbsp; ${Math.abs(dot) < 0.05 ? "<b>orthogonal!</b>" : dot > 0 ? "(pointing the same way)" : "(pointing opposite ways)"}<br>
        <span style="color:#f59e0b">orange</span> = projection of b onto a`;
    });
  };

  D.matrix = el => {
    el.classList.add("demo");
    const { ctx, w, h, out, $ } = setup(el, "A 2×2 matrix as a transformation of the plane",
      `<label>A = [ <input type="number" step="0.5" data-m="a" value="1.5"> <input type="number" step="0.5" data-m="b" value="0.5"> ;
       <input type="number" step="0.5" data-m="c" value="0"> <input type="number" step="0.5" data-m="d" value="1"> ]</label>
       <button class="btn ghost" data-p="rot">rotate 45°</button><button class="btn ghost" data-p="shear">shear</button><button class="btn ghost" data-p="sing">singular</button><button class="btn ghost" data-p="id">identity</button>`);
    const presets = { rot: [0.71, -0.71, 0.71, 0.71], shear: [1, 1, 0, 1], sing: [1, 2, 0.5, 1], id: [1, 0, 0, 1] };
    const inputs = ["a", "b", "c", "d"].map(k => el.querySelector(`[data-m="${k}"]`));
    function draw() {
      const [a, b, c, d] = inputs.map(i => +i.value || 0);
      const g = grid(ctx, w, h, 40);
      const T = (x, y) => [a * x + b * y, c * x + d * y];
      // original unit square
      ctx.fillStyle = "rgba(100,116,139,.18)";
      ctx.fillRect(g.X(0), g.Y(1), 40, 40);
      // transformed square
      const pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(p => T(...p));
      ctx.fillStyle = "rgba(79,70,229,.30)"; ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(g.X(p[0]), g.Y(p[1])) : ctx.moveTo(g.X(p[0]), g.Y(p[1])));
      ctx.closePath(); ctx.fill();
      arrow(ctx, g.X(0), g.Y(0), g.X(a), g.Y(c), "#e11d48", "A·e₁");
      arrow(ctx, g.X(0), g.Y(0), g.X(b), g.Y(d), "#0891b2", "A·e₂");
      const det = a * d - b * c;
      out.innerHTML = `Columns of A are where the basis vectors land. det(A) = <b>${f3(det)}</b> → area scales by ${f3(Math.abs(det))}${det < 0 ? " and orientation flips" : ""}${Math.abs(det) < 1e-9 ? " — <b>singular: the plane collapses to a line</b>, A has no inverse" : ""}.`;
    }
    inputs.forEach(i => i.addEventListener("input", draw));
    el.querySelectorAll("[data-p]").forEach(btn => btn.addEventListener("click", () => { presets[btn.dataset.p].forEach((v, i) => inputs[i].value = v); draw(); }));
    draw();
  };

  D.eigen = el => {
    const { ctx, w, h, out } = setup(el, "Eigenvectors: directions a matrix only stretches",
      slider("t", "input angle (°)", 0, 360, 1, 30) + `<span>A = [[2, 1], [1, 2]]</span>`);
    const A = [[2, 1], [1, 2]];
    bindSliders(el, v => {
      const g = grid(ctx, w, h, 32);
      // eigen-directions
      ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5; ctx.strokeStyle = "#16a34a";
      [[1, 1], [1, -1]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(g.X(-6 * x), g.Y(-6 * y)); ctx.lineTo(g.X(6 * x), g.Y(6 * y)); ctx.stroke(); });
      ctx.setLineDash([]);
      const r = v.t * Math.PI / 180, x = [Math.cos(r) * 1.5, Math.sin(r) * 1.5];
      const Ax = [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
      arrow(ctx, g.X(0), g.Y(0), g.X(Ax[0]), g.Y(Ax[1]), "#e11d48", "Ax");
      arrow(ctx, g.X(0), g.Y(0), g.X(x[0]), g.Y(x[1]), "#4f46e5", "x");
      const cross = x[0] * Ax[1] - x[1] * Ax[0];
      const isEig = Math.abs(cross) < 0.08;
      out.innerHTML = isEig
        ? `<b>x is an eigenvector!</b> Ax = ${f3(Math.hypot(...Ax) / 1.5)}·x (λ = ${Math.round(Math.hypot(...Ax) / 1.5)})`
        : `Ax points in a different direction than x. Rotate x onto a <span style="color:#16a34a">green line</span> (45° or 135°) — eigenvalues 3 and 1.`;
    });
  };

  D.gradient = el => {
    const { ctx, w, h, out, $ } = setup(el, "Gradient descent on f(x) = (x − 2)² + 1",
      slider("lr", "learning rate", 0.02, 1.05, 0.01, 0.1) + slider("x0", "start x", -3, 7, 0.5, -2.5) +
      `<button class="btn" data-a="step">Step</button><button class="btn ghost" data-a="run">Run 20</button><button class="btn ghost" data-a="reset">Reset</button>`);
    const f = x => (x - 2) ** 2 + 1, df = x => 2 * (x - 2);
    let st = { lr: 0.1, x0: -2.5 }, path = [];
    const X = x => (x + 4) / 12 * w, Y = y => h - 20 - y / 28 * (h - 40);
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = css("--muted"); ctx.lineWidth = 2; ctx.beginPath();
      for (let px = 0; px <= w; px++) { const x = px / w * 12 - 4; px ? ctx.lineTo(px, Y(f(x))) : ctx.moveTo(px, Y(f(x))); }
      ctx.stroke();
      ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 1.5; ctx.beginPath();
      path.forEach((x, i) => i ? ctx.lineTo(X(x), Y(f(x))) : ctx.moveTo(X(x), Y(f(x)))); ctx.stroke();
      path.forEach((x, i) => { ctx.fillStyle = i === path.length - 1 ? "#e11d48" : "rgba(225,29,72,.45)"; ctx.beginPath(); ctx.arc(X(x), Y(f(x)), 5, 0, 7); ctx.fill(); });
      const x = path[path.length - 1];
      const diverge = !isFinite(x) || Math.abs(x) > 1e6;
      out.innerHTML = diverge ? `<b>Diverged!</b> The learning rate is too large (here anything ≥ 1 fails).`
        : `step ${path.length - 1}: x = <b>${f3(x)}</b>, f(x) = <b>${f3(f(x))}</b>, f'(x) = ${f3(df(x))} &nbsp; (minimum at x = 2)`;
    }
    function reset() { path = [st.x0]; draw(); }
    function step() { const x = path[path.length - 1]; if (Math.abs(x) < 1e6) path.push(x - st.lr * df(x)); draw(); }
    bindSliders(el, v => { st = v; reset(); });
    el.querySelector('[data-a="step"]').onclick = step;
    el.querySelector('[data-a="run"]').onclick = () => { for (let i = 0; i < 20; i++) step(); };
    el.querySelector('[data-a="reset"]').onclick = reset;
  };

  D.derivative = el => {
    const { ctx, w, h, out } = setup(el, "The derivative as the slope of the tangent line, f(x) = x³ − 3x",
      slider("x", "x", -2.2, 2.2, 0.05, 0.8) + slider("hh", "h (secant gap)", 0.01, 1.5, 0.01, 1));
    const f = x => x ** 3 - 3 * x, df = x => 3 * x * x - 3;
    bindSliders(el, v => {
      const g = grid(ctx, w, h, 50);
      ctx.strokeStyle = css("--muted"); ctx.lineWidth = 2; ctx.beginPath();
      for (let px = 0; px <= w; px++) { const x = (px - w / 2) / 50; px ? ctx.lineTo(px, g.Y(f(x))) : ctx.moveTo(px, g.Y(f(x))); }
      ctx.stroke();
      const line = (m, x0, y0, color, dash) => { ctx.setLineDash(dash ? [6, 5] : []); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(g.X(-6), g.Y(y0 + m * (-6 - x0))); ctx.lineTo(g.X(6), g.Y(y0 + m * (6 - x0))); ctx.stroke(); ctx.setLineDash([]); };
      const sec = (f(v.x + v.hh) - f(v.x)) / v.hh;
      line(sec, v.x, f(v.x), "#0891b2", true);
      line(df(v.x), v.x, f(v.x), "#e11d48");
      [[v.x, "#e11d48"], [v.x + v.hh, "#0891b2"]].forEach(([x, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(g.X(x), g.Y(f(x)), 5, 0, 7); ctx.fill(); });
      out.innerHTML = `<span style="color:#0891b2">secant slope</span> [f(x+h) − f(x)] / h = <b>${f3(sec)}</b> &nbsp; <span style="color:#e11d48">tangent slope</span> f'(x) = 3x² − 3 = <b>${f3(df(v.x))}</b><br>Shrink h and watch the secant approach the tangent.`;
    });
  };

  D.normal = el => {
    const { ctx, w, h, out } = setup(el, "The normal distribution and the 68–95–99.7 rule",
      slider("mu", "mean μ", -3, 3, 0.1, 0) + slider("sd", "std σ", 0.3, 3, 0.1, 1) + slider("k", "shade ±kσ", 0.5, 3, 0.5, 1));
    const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
    bindSliders(el, v => {
      ctx.clearRect(0, 0, w, h);
      const X = x => (x + 8) / 16 * w, pdf = x => Math.exp(-0.5 * ((x - v.mu) / v.sd) ** 2) / (v.sd * Math.sqrt(2 * Math.PI));
      const Y = y => h - 25 - y / 1.4 * (h - 40);
      ctx.strokeStyle = css("--muted"); ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(w, Y(0)); ctx.stroke();
      ctx.fillStyle = css("--muted"); ctx.font = "11px system-ui";
      for (let t = -8; t <= 8; t += 2) ctx.fillText(t, X(t) - 4, h - 8);
      ctx.fillStyle = "rgba(79,70,229,.3)"; ctx.beginPath(); ctx.moveTo(X(v.mu - v.k * v.sd), Y(0));
      for (let x = v.mu - v.k * v.sd; x <= v.mu + v.k * v.sd; x += 0.02) ctx.lineTo(X(x), Y(pdf(x)));
      ctx.lineTo(X(v.mu + v.k * v.sd), Y(0)); ctx.fill();
      ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let px = 0; px <= w; px++) { const x = px / w * 16 - 8; px ? ctx.lineTo(px, Y(pdf(x))) : ctx.moveTo(px, Y(pdf(x))); }
      ctx.stroke();
      out.innerHTML = `P(μ − ${v.k}σ &lt; X &lt; μ + ${v.k}σ) = <b>${(100 * erf(v.k / Math.SQRT2)).toFixed(2)}%</b> — the same for every μ and σ.`;
    });
  };

  D.bayes = el => {
    el.classList.add("demo");
    el.innerHTML = `<div class="demo-title">Bayes' theorem: a medical test</div>
      <div class="controls">${slider("prior", "prevalence P(D) %", 0.1, 50, 0.1, 1)}${slider("sens", "sensitivity P(+|D) %", 50, 100, 0.5, 95)}${slider("fpr", "false-positive rate P(+|no D) %", 0.5, 30, 0.5, 5)}</div>
      <div class="bars" style="margin-top:14px"></div><div class="out"></div>`;
    const bars = el.querySelector(".bars"), out = el.querySelector(".out");
    bindSliders(el, v => {
      const p = v.prior / 100, s = v.sens / 100, f = v.fpr / 100;
      const tp = p * s, fp = (1 - p) * f, post = tp / (tp + fp);
      const N = 10000;
      bars.innerHTML = `<div style="display:flex;height:34px;border-radius:8px;overflow:hidden;border:1px solid var(--border)">
        <div title="true positives" style="background:#16a34a;width:${100 * tp / (tp + fp)}%"></div>
        <div title="false positives" style="background:#dc2626;width:${100 * fp / (tp + fp)}%"></div></div>
        <small><span style="color:#16a34a">■</span> true positives ${Math.round(N * tp)} &nbsp; <span style="color:#dc2626">■</span> false positives ${Math.round(N * fp)} (out of ${N} people tested)</small>`;
      out.innerHTML = `P(D | +) = P(+|D)·P(D) / P(+) = ${f3(tp)} / ${f3(tp + fp)} = <b>${(100 * post).toFixed(1)}%</b> chance of disease after a positive test.`;
    });
  };

  D.clt = el => {
    const { ctx, w, h, out } = setup(el, "Central Limit Theorem: averages become normal",
      `<label>population <select data-pop><option value="exp">exponential (skewed)</option><option value="uni">uniform</option><option value="bern">coin flips (0/1)</option></select></label>` +
      slider("n", "sample size n", 1, 50, 1, 2) + `<button class="btn" data-go>Draw 2000 samples</button>`);
    const pops = { exp: () => -Math.log(1 - Math.random()), uni: () => Math.random() * 2, bern: () => Math.random() < 0.5 ? 0 : 2 };
    let n = 2;
    function run() {
      const pop = pops[el.querySelector("[data-pop]").value];
      const means = [];
      for (let i = 0; i < 2000; i++) { let s = 0; for (let j = 0; j < n; j++) s += pop(); means.push(s / n); }
      const bins = new Array(40).fill(0), lo = 0, hi = 3;
      means.forEach(m => { const b = Math.floor((m - lo) / (hi - lo) * 40); if (b >= 0 && b < 40) bins[b]++; });
      const mx = Math.max(...bins);
      ctx.clearRect(0, 0, w, h);
      const bw = w / 40;
      bins.forEach((c, i) => { ctx.fillStyle = "#4f46e5"; const bh = c / mx * (h - 40); ctx.fillRect(i * bw + 1, h - 20 - bh, bw - 2, bh); });
      ctx.fillStyle = css("--muted"); ctx.font = "11px system-ui";
      [0, 0.5, 1, 1.5, 2, 2.5, 3].forEach(t => ctx.fillText(t, t / 3 * w - 6, h - 5));
      const mean = means.reduce((a, b) => a + b) / means.length;
      const sd = Math.sqrt(means.reduce((a, b) => a + (b - mean) ** 2, 0) / (means.length - 1));
      out.innerHTML = `Histogram of 2000 sample means (n = ${n}). mean ≈ <b>${f3(mean)}</b>, std ≈ <b>${f3(sd)}</b> (shrinks like σ/√n). Increase n: the shape turns into a bell curve.`;
    }
    bindSliders(el, v => { n = v.n; run(); });
    el.querySelector("[data-go]").onclick = run;
    el.querySelector("[data-pop]").onchange = run;
  };

  D.correlation = el => {
    const { ctx, w, h, out } = setup(el, "Correlation: how tightly points follow a line",
      slider("rho", "target ρ", -1, 1, 0.05, 0.7) + `<button class="btn ghost" data-go>New sample</button>`, 560, 320);
    let rho = 0.7;
    function run() {
      const pts = []; for (let i = 0; i < 150; i++) { const x = randn(), z = randn(); pts.push([x, rho * x + Math.sqrt(1 - rho * rho) * z]); }
      const g = grid(ctx, w, h, 45);
      ctx.fillStyle = "rgba(79,70,229,.7)"; pts.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(g.X(x), g.Y(y), 3, 0, 7); ctx.fill(); });
      const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      let sxy = 0, sxx = 0, syy = 0; pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
      const r = sxy / Math.sqrt(sxx * syy), slope = sxy / sxx;
      ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(g.X(-7), g.Y(my + slope * (-7 - mx))); ctx.lineTo(g.X(7), g.Y(my + slope * (7 - mx))); ctx.stroke();
      out.innerHTML = `sample Pearson r = <b>${f3(r)}</b>, r² = ${f3(r * r)} (share of variance explained by the line)`;
    }
    bindSliders(el, v => { rho = v.rho; run(); });
    el.querySelector("[data-go]").onclick = run;
  };

  D.integral = el => {
    const { ctx, w, h, out } = setup(el, "Area under a curve with rectangles (Riemann sum), f(x) = x² on [0, 2]",
      slider("n", "rectangles", 1, 60, 1, 6));
    bindSliders(el, v => {
      ctx.clearRect(0, 0, w, h);
      const X = x => 40 + x / 2.2 * (w - 60), Y = y => h - 25 - y / 4.4 * (h - 40);
      ctx.strokeStyle = css("--muted"); ctx.beginPath(); ctx.moveTo(30, Y(0)); ctx.lineTo(w, Y(0)); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h); ctx.stroke();
      const dx = 2 / v.n; let s = 0;
      for (let i = 0; i < v.n; i++) { const xm = (i + 0.5) * dx, y = xm * xm; s += y * dx; ctx.fillStyle = "rgba(79,70,229,.3)"; ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 1; ctx.fillRect(X(i * dx), Y(y), X(dx) - X(0), Y(0) - Y(y)); ctx.strokeRect(X(i * dx), Y(y), X(dx) - X(0), Y(0) - Y(y)); }
      ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let x = 0; x <= 2.1; x += 0.01) x ? ctx.lineTo(X(x), Y(x * x)) : ctx.moveTo(X(x), Y(0));
      ctx.stroke();
      out.innerHTML = `midpoint sum with ${v.n} rectangles = <b>${s.toFixed(5)}</b> &nbsp; exact ∫₀² x² dx = 8/3 = <b>2.66667</b> &nbsp; error = ${Math.abs(s - 8 / 3).toExponential(2)}`;
    });
  };

  return D;
})();
