// "Try it yourself" panels for every Math lesson: type your own numbers, the worked solution recalculates at once.
(function () {
  "use strict";
  const T = window.TRYDEMOS = window.TRYDEMOS || {};

  // ---------- number helpers ----------
  const R = (v, d = 4) => Number.isNaN(v) ? "undefined" : !isFinite(v) ? (v > 0 ? "a huge number" : "a huge negative number") : (v !== 0 && Math.abs(v) < 1e-4 ? v.toExponential(2) : String(+v.toFixed(d)));
  const num = t => { t = String(t).trim().replace(/,/g, "."); if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(t)) { const [a, b] = t.split("/"); return +b ? +a / +b : NaN; } return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN; };
  const lst = t => { const a = String(t).split(/[\s;]+|,(?=\s|-|\d)/).filter(Boolean).map(x => num(x.replace(/,$/, ""))); return a.length && a.every(x => !isNaN(x)) ? a : null; };
  const sum = a => a.reduce((s, x) => s + x, 0), mean = a => sum(a) / a.length;
  const vari = (a, d = 1) => { const m = mean(a); return sum(a.map(x => (x - m) ** 2)) / (a.length - d); };
  const srt = a => [...a].sort((x, y) => x - y);
  const med = a => { const s = srt(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const quant = (a, p) => { const s = srt(a), i = (s.length - 1) * p, lo = Math.floor(i), hi = Math.ceil(i); return s[lo] + (s[hi] - s[lo]) * (i - lo); };
  const sg = v => (v < 0 ? "− " : "+ ") + R(Math.abs(v));
  const L = a => a.map(x => R(x)).join(", ");
  const V = a => "(" + L(a) + ")";
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const neg = v => v < 0 ? "(" + R(v) + ")" : R(v);
  const intn = (v, min = 2) => Number.isInteger(v) && v >= min;
  const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const erf = x => { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + .3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return s * y; };
  const Phi = z => .5 * (1 + erf(z / Math.SQRT2));
  const invNorm = p => { // Acklam
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
      c = [-.007784894002430293, -.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [.007784695709041462, .3224671290700398, 2.445134137142996, 3.754408661907416];
    const lo = .02425; let q, r;
    if (p < lo) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - lo) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - .5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };
  const lg = x => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, .1208650973866179e-2, -.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + .5) * Math.log(t); let s = 1.000000000190015; for (const k of c) s += k / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
  const bcf = (a, b, x) => { const FP = 1e-30, qab = a + b, qap = a + 1, qam = a - 1; let c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < FP) d = FP; d = 1 / d; let h = d;
    for (let m = 1; m <= 200; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-12) break; } return h; };
  const ib = (x, a, b) => { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(lg(a + b) - lg(a) - lg(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; };
  const tcdf = (t, df) => { const p = .5 * ib(df / (df + t * t), df / 2, .5); return t > 0 ? 1 - p : p; };
  const tcrit = (q, df) => { let lo = 0, hi = 200; while (tcdf(hi, df) < q && hi < 1e9) hi *= 10; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (tcdf(m, df) < q) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pTxt = p => p < 0.0001 ? "< 0.0001" : R(p, 4);
  const mt = M => `<span class="dm-m"><table class="dm-mat">${M.map(r => `<tr>${r.map(v => `<td>${R(v)}</td>`).join("")}</tr>`).join("")}</table></span>`;

  // ---------- panel builder ----------
  // fields: { k, label, v (start text), kind: "n" number | "l" list }. solve(values) -> [[label, html], ...] or a string (message).
  // ---- tiny SVG plotter used by the "Show graph" button ----
  function plot(g) {
    const W = 300, H = 190, L = 34, B = 22, T = 8, Rr = 10, N = 90, ys = [];
    const fns = (g.fn || []).filter(Boolean), pts = g.pts || [], bars = g.bars || [], path = g.path || [], segs = g.segs || [], polys = g.polys || [], areas = g.area ? [].concat(g.area) : [];
    let x0 = g.xr ? g.xr[0] : 0, x1 = g.xr ? g.xr[1] : 1;
    if (bars.length) { x0 = -0.6; x1 = Math.max(...bars.map(b => b.x)) + 0.6; }
    if (!(x1 > x0)) { x0 -= 1; x1 += 1; }
    const curves = fns.map(f => { const o = []; for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N, y = f.f(x); if (isFinite(y)) o.push([x, y]); else o.push(null); } return o; });
    curves.forEach((c, i) => { if (!fns[i].aux) c.forEach(q => q && ys.push(q[1])); });
    pts.forEach(q => ys.push(q[1])); path.forEach(q => ys.push(q[1])); bars.forEach(b => ys.push(0, b.h)); segs.forEach(q => ys.push(q[1], q[3])); polys.forEach(pl => pl.p.forEach(q => ys.push(q[1])));
    areas.forEach(ar => { ys.push(0); for (let i = 0; i <= 30; i++) { const y = ar.f(ar.a + (ar.b - ar.a) * i / 30); if (isFinite(y)) ys.push(y); } });
    if (!ys.length && !g.yr) return "";
    let y0 = Math.min(...ys), y1 = Math.max(...ys); if (!(y1 > y0)) { y0 -= 1; y1 += 1; }
    const pad = (y1 - y0) * 0.08; y0 -= pad; y1 += pad; if (g.yr) { y0 = g.yr[0]; y1 = g.yr[1]; }
    const sx = x => L + (x - x0) / (x1 - x0) * (W - L - Rr), sy = y => H - B - (y - y0) / (y1 - y0) * (H - B - T);
    let o = `<svg viewBox="0 0 ${W} ${H}" class="dm-svg" role="img" aria-label="graph"><defs><clipPath id="dmc"><rect x="${L}" y="${T}" width="${W - L - Rr}" height="${H - B - T}"/></clipPath></defs>`;
    o += `<rect x="${L}" y="${T}" width="${W - L - Rr}" height="${H - B - T}" fill="none" stroke="#3a4560" stroke-width="1"/>`;
    if (y0 < 0 && y1 > 0) o += `<line x1="${L}" x2="${W - Rr}" y1="${sy(0)}" y2="${sy(0)}" stroke="#6b7794" stroke-width="1"/>`;
    if (x0 < 0 && x1 > 0) o += `<line y1="${T}" y2="${H - B}" x1="${sx(0)}" x2="${sx(0)}" stroke="#6b7794" stroke-width="1"/>`;
    o += `<g clip-path="url(#dmc)">`;
    areas.forEach(a => { const f = a.f; let d = `M${sx(a.a)},${sy(0)}`; for (let i = 0; i <= 40; i++) { const x = a.a + (a.b - a.a) * i / 40, y = f(x); if (isFinite(y)) d += `L${sx(x)},${sy(y)}`; } d += `L${sx(a.b)},${sy(0)}Z`; o += `<path d="${d}" fill="${a.c || "rgba(34,184,166,.35)"}" stroke="none"/>`; });
    polys.forEach(pl => { o += `<polygon points="${pl.p.map(q => sx(q[0]).toFixed(1) + "," + sy(q[1]).toFixed(1)).join(" ")}" fill="${pl.fill || "none"}" stroke="${pl.c || "#4a90ff"}" stroke-width="2"/>`; });
    segs.forEach(q => { o += `<line x1="${sx(q[0])}" y1="${sy(q[1])}" x2="${sx(q[2])}" y2="${sy(q[3])}" stroke="${q[4] || "#4a90ff"}" stroke-width="2.2" stroke-linecap="round"/>`; if (q[5]) o += `<circle cx="${sx(q[2])}" cy="${sy(q[3])}" r="3.5" fill="${q[4] || "#4a90ff"}"/>`; });
    bars.forEach(b => { o += `<rect x="${sx(b.x - 0.4)}" y="${sy(b.h)}" width="${Math.max(1, sx(b.x + 0.4) - sx(b.x - 0.4))}" height="${Math.max(0, sy(0) - sy(b.h))}" fill="${b.hi ? "#f5a524" : b.on ? "#22b8a6" : "#4a90ff"}"/>`; });
    curves.forEach((c, i) => { let d = "", pen = false; c.forEach(q => { if (!q) { pen = false; return; } d += (pen ? "L" : "M") + sx(q[0]).toFixed(1) + "," + sy(q[1]).toFixed(1); pen = true; }); o += `<path d="${d}" fill="none" stroke="${fns[i].c || "#4a90ff"}" stroke-width="2" ${fns[i].dash ? 'stroke-dasharray="5 4"' : ""}/>`; });
    if (path.length > 1) o += `<polyline fill="none" stroke="#f56565" stroke-width="1.5" stroke-dasharray="4 3" points="${path.map(q => sx(q[0]).toFixed(1) + "," + sy(q[1]).toFixed(1)).join(" ")}"/>`;
    path.forEach((q, i) => { o += `<circle cx="${sx(q[0])}" cy="${sy(q[1])}" r="${i === 0 ? 4 : 3}" fill="${i === 0 ? "#f5a524" : "#f56565"}"/>`; });
    pts.forEach(q => { o += `<circle cx="${sx(q[0])}" cy="${sy(q[1])}" r="4" fill="${q[2] || "#f5a524"}" stroke="#101722" stroke-width="1"/>`; });
    o += `</g>`;
    const tx = (t, x, y, a) => `<text x="${x}" y="${y}" fill="#9aa6c4" font-size="9" text-anchor="${a}">${t}</text>`;
    o += tx(R(x0, 2), L, H - 9, "start") + tx(R(x1, 2), W - Rr, H - 9, "end") + tx(R(y1, 2), L - 3, T + 8, "end") + tx(R(y0, 2), L - 3, H - B, "end");
    if (g.xl) o += tx(g.xl, (L + W - Rr) / 2, H - 2, "middle");
    return o + `</svg>` + (g.note ? `<p class="dm-gnote">${g.note}</p>` : "");
  }
  const rngOf = (vals, pad = 0.15) => { const lo = Math.min(...vals), hi = Math.max(...vals), w = (hi - lo) || 1; return [lo - w * pad, hi + w * pad]; };
  const dots = (arr, c) => { const cnt = {}; return srt(arr).map(v => { const k = R(v, 6); cnt[k] = (cnt[k] || 0) + 1; return [v, cnt[k], c]; }); };
  const sq = (vals) => { const m = Math.max(1, ...vals.map(Math.abs)) * 1.25; return [-m, m]; };
  const pdfN = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const KEEP = (window.TRYKEEP = window.TRYKEEP || {});
  function mk(id, spec) {
    T[id] = function (host) {
      const inp = f => `<input type="text" inputmode="text" autocomplete="off" spellcheck="false" data-k="${f.k}" value="${f.v}" aria-label="${f.label}"${f.opt ? ' placeholder="–" data-opt="1"' : ""}${f.kind === "l" ? ' class="lst"' : ""}>`;
      const flowOk = spec.exprF && spec.exprF.replace(/<[^>]+>/g, "").replace(/\{(\w+)\}/g, (m, k) => ((spec.fields.find(f => f.k === k) || {}).v || "  ").padEnd(3, " ")).length <= 125;
      const exSrc = flowOk ? spec.exprF : spec.expr;
      const top = spec.expr ? `<div class="dm-expr"><span class="dm-exlab">Exercise</span><div class="dm-exbody">${exSrc.replace(/\{(\w+)\}/g, (m, k) => inp(spec.fields.find(f => f.k === k)))}</div></div>` : `<div class="dm-fields">${spec.fields.map(f => `<label class="dm-f${f.kind === "l" ? " wide" : ""}"><span>${f.label}</span><input type="text" inputmode="text" autocomplete="off" spellcheck="false" data-k="${f.k}" value="${f.v}"></label>`).join("")}</div>`;
      host.innerHTML = `${top}<div class="dm-flow" aria-live="polite"></div>${spec.graph ? `<button type="button" class="dm-gbtn" aria-expanded="false">📈 Show graph</button><div class="dm-graph" hidden></div>` : ""}`;
      const flow = host.querySelector(".dm-flow"), ins = [...host.querySelectorAll("input")];
      const kept = KEEP[id]; if (kept) ins.forEach(i => { if (kept[i.dataset.k] !== undefined) i.value = kept[i.dataset.k]; });
      const gb = host.querySelector(".dm-gbtn"), gd = host.querySelector(".dm-graph"); let gOn = !!(KEEP[id] && KEEP[id].__g), lastV = null;
      const drawG = () => { if (!gb) return; gd.hidden = !gOn; gb.textContent = gOn ? "📈 Hide graph" : "📈 Show graph"; gb.setAttribute("aria-expanded", gOn); if (!gOn) return; let h = ""; try { h = lastV ? plot(spec.graph(lastV)) : ""; } catch (e) { h = ""; } gd.innerHTML = h || '<p class="dm-wait">Nothing to draw for these numbers.</p>'; };
      if (gb) gb.onclick = () => { gOn = !gOn; KEEP[id].__g = gOn; drawG(); };
      const run = () => {
        KEEP[id] = Object.assign(Object.fromEntries(ins.map(i => [i.dataset.k, i.value])), { __g: gOn });
        const v = {}; let bad = false;
        ins.forEach(i => { const f = spec.fields.find(x => x.k === i.dataset.k); if (f.opt && i.value.trim() === "") { v[f.k] = null; i.classList.remove("bad"); return; } const val = f.kind === "l" ? lst(i.value) : num(i.value); v[f.k] = val; const b = (f.kind === "l" ? !val : isNaN(val)); i.classList.toggle("bad", b && i.value.trim() !== ""); if (b) bad = true; });
        if (bad) { flow.innerHTML = '<p class="dm-wait">Fill in every box with numbers (like 3, -2, 0.5 or 1/2; lists like 4, 8, 6) and the solution appears here.</p>'; lastV = null; if (gb) drawG(); return; }
        lastV = v;
        let out; try { out = spec.solve(v); } catch (e) { out = "These numbers don't work here. Try other values."; }
        flow.innerHTML = typeof out === "string" ? `<p class="dm-wait">${out}</p>` : `<ol class="dm-steps">${out.map(([l, h]) => `<li><b>${l}.</b> ${h}</li>`).join("")}</ol>`;
        drawG();
      };
      ins.forEach((i, n) => {
        i.oninput = run; 
        i.onkeydown = e => {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          if ((e.key === "ArrowUp" || e.key === "ArrowDown") && i.classList.contains("lst")) {
            const val = i.value, pos = i.selectionStart, re = /-?\d+(?:\.\d+)?/g; let m, hit = null;
            while ((m = re.exec(val))) { if (pos >= m.index && pos <= m.index + m[0].length) { hit = m; break; } if (m.index > pos) break; }
            if (hit) {
              e.preventDefault(); e.stopPropagation();
              const dec = (hit[0].split(".")[1] || "").length, st = Math.pow(10, -dec) * (e.shiftKey ? 10 : 1);
              const nv = String(+(Number(hit[0]) + (e.key === "ArrowUp" ? st : -st)).toFixed(dec + 1));
              i.value = val.slice(0, hit.index) + nv + val.slice(hit.index + hit[0].length);
              const c = hit.index + nv.length; i.setSelectionRange(c, c); run();
              return;
            }
          }
          if ((e.key === "ArrowUp" || e.key === "ArrowDown") && i.classList.contains("lst") === false) {
            const txt = i.value.trim(), x = Number(txt);
            if (txt !== "" && isFinite(x)) {
              e.preventDefault(); e.stopPropagation();
              const dec = (txt.split(".")[1] || "").length, st = Math.pow(10, -dec) * (e.shiftKey ? 10 : 1);
              i.value = String(+(x + (e.key === "ArrowUp" ? st : -st)).toFixed(dec + 1)); run();
              return;
            }
          }
          const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1, Enter: 1 }[e.key]; if (!d) return;
          if ((e.key === "ArrowLeft" && i.selectionStart > 0) || (e.key === "ArrowRight" && i.selectionEnd < i.value.length)) return;
          const t = ins[n + d]; e.preventDefault(); e.stopPropagation(); if (t) { t.focus(); const L = t.value.length; t.setSelectionRange(L, L); }
        };
      });
      run();
    };
  }
  const n = (k, label, v) => ({ k, label, v: String(v), kind: "n" }), l = (k, label, v) => ({ k, label, v, kind: "l" });

  // ================= Foundations =================
  mk("arithmetic", { exprF: `Take <span class="dm-math">a = {a}</span>, <span class="dm-math">b = {b}</span> and <span class="dm-math">c = {c}</span>: work out a + b, a − b, a × b, a ÷ b and <span class="dm-math">a + b × c</span>`, expr: `Work out a + b, a − b, a × b, a ÷ b and a + b × c<br><span class="dm-math">a = {a}</span><br><span class="dm-math">b = {b}</span><br><span class="dm-math">c = {c}</span>`, fields: [n("a", "a", 12), n("b", "b", 5), Object.assign(n("c", "c", 3), { opt: 1 })], solve: ({ a, b, c }) => {
    const out = [
    ["Basic operations", `${R(a)} + ${neg(b)} = <b>${R(a + b)}</b>; ${R(a)} − ${neg(b)} = <b>${R(a - b)}</b>; ${R(a)} × ${neg(b)} = <b>${R(a * b)}</b>; ${R(a)} ÷ ${neg(b)} = <b>${b === 0 ? "not allowed (dividing by 0)" : R(a / b)}</b>`]];
    if (c === null) return out;
    out.push(["Order matters", `Multiply before you add: ${R(a)} + ${R(b)} × ${R(c)} = ${R(a)} + ${R(b * c)} = <b>${R(a + b * c)}</b>`],
      ["Brackets first", `(${R(a)} + ${R(b)}) × ${R(c)} = ${R(a + b)} × ${R(c)} = <b>${R((a + b) * c)}</b>`]);
    return out;
  } });

  mk("fractions-percent", { exprF: `Add <span class="dm-math">{n1}/{d1} + {n2}/{d2}</span>, then find <span class="dm-math">{p}%</span> of <span class="dm-math">{of}</span>`, expr: `Add the fractions, then find a percentage<br><span class="dm-math">{n1}/{d1} + {n2}/{d2}</span><br>Find <span class="dm-math">{p}%</span> of <span class="dm-math">{of}</span>`, fields: [Object.assign(n("n1", "top 1", 1), { opt: 1 }), Object.assign(n("d1", "bottom 1", 2), { opt: 1 }), Object.assign(n("n2", "top 2", 1), { opt: 1 }), Object.assign(n("d2", "bottom 2", 3), { opt: 1 }), Object.assign(n("p", "percent %", 15), { opt: 1 }), Object.assign(n("of", "of", 80), { opt: 1 })], solve: ({ n1, d1, n2, d2, p, of }) => {
    const has = x => x !== null && x !== undefined, f1 = has(n1) || has(d1), f2 = has(n2) || has(d2), pc = has(p) || has(of), out = [];
    if (!f1 && !f2 && !pc) return "Fill in a fraction, two fractions, or a percent and a number, and the solution appears here.";
    if (f1 && !(has(n1) && has(d1))) return "Fill in both the top and the bottom of the first fraction.";
    if (f2 && !(has(n2) && has(d2))) return "Fill in both the top and the bottom of the second fraction.";
    if (pc && !(has(p) && has(of))) return "Fill in both the percent and the number to find a percent of.";
    if (f2 && !f1) return "Fill in the first fraction too.";
    const fr = (a, b) => { let dn = b, tp = a; if (dn < 0) { dn = -dn; tp = -tp; } const g = gcd(tp, dn) || 1; return g > 1 ? `Divide both by ${g}: <b>${tp / g}/${dn / g}</b> = ${R(tp / dn)}` : `Already in lowest terms: <b>${tp}/${dn}</b> = ${R(tp / dn)}`; };
    if (f1 && !f2) {
      if (![n1, d1].every(Number.isInteger)) return "Use whole numbers for the fraction.";
      if (!d1) return "A bottom number can't be 0.";
      out.push(["Fraction", fr(n1, d1)]);
    } else if (f1 && f2) {
      if (![n1, d1, n2, d2].every(Number.isInteger)) return "Use whole numbers for the fractions.";
      if (!d1 || !d2) return "A bottom number can't be 0.";
      let den = d1 * d2, top = n1 * d2 + n2 * d1; if (den < 0) { den = -den; top = -top; }
      out.push(["Common bottom", `${n1}/${d1} + ${n2}/${d2}: use ${d1}×${d2} = ${den} as the bottom.`], ["Add the tops", `${n1}×${d2} + ${n2}×${d1} = ${top}, so the sum is ${top}/${den}.`], ["Simplify", fr(top, den)]);
    }
    if (pc) out.push(["Percent", `${R(p)}% of ${R(of)} = ${R(p)}/100 × ${R(of)} = <b>${R(p / 100 * of)}</b>`]);
    return out;
  } });

  mk("powers-roots", { exprF: `Compute <span class="dm-math">{b}<sup>{e}</sup></span> and the square root of <span class="dm-math">{r}</span>`, expr: `Compute a power and a square root<br><span class="dm-math">{b}<sup>{e}</sup></span><br>Square root of <span class="dm-math">{r}</span>`, fields: [Object.assign(n("b", "base", 2), { opt: 1 }), Object.assign(n("e", "exponent", 5), { opt: 1 }), Object.assign(n("r", "root of", 49), { opt: 1 })], solve: ({ b, e, r }) => {
    const out = [], hasP = b !== null || e !== null;
    if (!hasP && r === null) return "Fill in a base and an exponent, a number to take the square root of, or both.";
    if (hasP && (b === null || e === null)) return "Fill in both the base and the exponent.";
    if (!hasP) { /* root only */ }
    else if (Number.isInteger(e) && e >= 1 && e <= 8) out.push(["Power", `${neg(b)}<sup>${e}</sup> = ${Array(e).fill(neg(b)).join(" × ")} = <b>${R(b ** e)}</b>`]);
    else if (Number.isInteger(e) && e < 0 && e >= -8) out.push(["Power", `${neg(b)}<sup>${e}</sup> = 1 ÷ ${neg(b)}<sup>${-e}</sup> = 1 ÷ ${R(b ** -e)} = <b>${R(b ** e)}</b>`]);
    else out.push(["Power", `${neg(b)}<sup>${R(e)}</sup> = <b>${R(b ** e)}</b>`]);
    if (r === null) return out;
    if (r < 0) out.push(["Square root", "Negative numbers have no real square root."]);
    else { const s = Math.sqrt(r); out.push(["Square root", Number.isInteger(s) ? `√${R(r)} = <b>${R(s)}</b>, because ${R(s)} × ${R(s)} = ${R(r)} (a perfect square)` : `√${R(r)} ≈ <b>${R(s)}</b> (not a whole number; ${R(s)} × ${R(s)} is close to ${R(r)})`]); }
    if (r >= 0) out.push(["Link", `A root is a power: √x = x<sup>1/2</sup>, so ${R(r)}<sup>1/2</sup> = ${R(Math.sqrt(r))}`]);
    return out;
  } });

  mk("factorization", { exprF: `Find the prime factors, HCF and LCM of <span class="dm-math">{a}</span> and <span class="dm-math">{b}</span>`, expr: `Prime factors, HCF and LCM<br><span class="dm-math">a = {a}</span><br><span class="dm-math">b = {b}</span>`, fields: [n("a", "a", 24), n("b", "b", 36)], solve: ({ a, b }) => {
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 1) return "Use whole numbers of at least 1.";
    const pf = n => { const out = []; let x = n, d = 2; while (d * d <= x) { while (x % d === 0) { out.push(d); x /= d; } d++; } if (x > 1) out.push(x); return out; };
    const g = gcd(a, b), l = a / g * b;
    return [
      ["Prime factors of a", `${R(a)} = <b>${pf(a).join(" × ") || "1"}</b>`],
      ["Prime factors of b", `${R(b)} = <b>${pf(b).join(" × ") || "1"}</b>`],
      ["HCF (biggest shared factor)", `<b>${R(g)}</b>`],
      ["LCM (smallest shared multiple)", `<b>${R(l)}</b>`],
      ["Check", `HCF × LCM = ${R(g)} × ${R(l)} = ${R(g * l)}, and a × b = ${R(a * b)}.`]
    ];
  } });

  mk("irrational-numbers", { exprF: `Turn <span class="dm-math">{t}/{b}</span> into a decimal, and place √<span class="dm-math">{n}</span>`, expr: `Fraction to decimal, and place a square root<br><span class="dm-math">{t}/{b}</span><br>√<span class="dm-math">{n}</span>`, fields: [n("t", "top", 1), n("b", "bottom", 3), Object.assign(n("n", "under √", 20), { opt: 1 })], solve: ({ t, b, n }) => {
    if (!Number.isInteger(t) || !Number.isInteger(b) || b === 0) return "Use whole numbers, and a bottom that is not 0.";
    let d = Math.abs(b) / gcd(t, b); while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5;
    const kind = d === 1 ? "terminating" : "repeating";
    const out = [
      ["Decimal", `${R(t)}/${R(b)} = <b>${R(t / b)}</b> (${kind})`],
      ["Kind", kind === "terminating" ? "The decimal stops, so it is rational." : "The decimal repeats, so it is still rational."]
    ];
    if (n === null) return out;
    if (!Number.isInteger(n) || n < 0) return out.concat([["Square root", "Use a whole number of at least 0 under the root."]]);
    const lo = Math.floor(Math.sqrt(n)), hi = lo + 1, s = Math.sqrt(n);
    if (lo * lo === n) out.push(["Square root", `√${R(n)} = <b>${R(lo)}</b> (a perfect square, so rational)`]);
    else out.push(["Square root", `√${R(n)} ≈ <b>${R(s)}</b>, between ${R(lo)} and ${R(hi)} (not a perfect square, so irrational)`],
      ["Check the squares", `${R(lo)}² = ${R(lo * lo)} < ${R(n)} < ${R(hi * hi)} = ${R(hi)}²`]);
    return out;
  } });

  mk("variables-equations", { graph: ({ a, b, c }) => { if (!a) return null; const x = (c - b) / a; return { xr: [x - 4, x + 4], fn: [{ f: t => a * t + b }, { f: () => c, c: "#f56565", dash: true }], pts: [[x, c]], note: "Blue: y = ax + b. Dashed red: y = c. They meet at the solution x." }; }, exprF: `Solve <span class="dm-math">{a}x + {b} = {c}</span> for x`, expr: `Solve <span class="dm-math">{a}x + {b} = {c}</span> for x`, fields: [n("a", "a", 3), n("b", "b", 4), n("c", "c", 19)], solve: ({ a, b, c }) => {
    if (!a) return "a can't be 0 (then x disappears).";
    const x = (c - b) / a;
    return [["Equation", `${R(a)}x ${sg(b)} = ${R(c)}`], [b < 0 ? "Add " + R(-b) + " to both sides" : "Subtract " + R(b) + " from both sides", `${R(a)}x = ${R(c)} ${b < 0 ? "+" : "−"} ${R(Math.abs(b))} = ${R(c - b)}`],
      ["Divide both sides by " + R(a), `x = ${R(c - b)} ÷ ${R(a)} = <b>${R(x)}</b>`], ["Check", `${R(a)}×${neg(x)} ${sg(b)} = ${R(a * x + b)} ${Math.abs(a * x + b - c) < 1e-9 ? "= " + R(c) + " ✓" : "(rounded)"}`]];
  } });

  mk("graphs-coordinates", { exprF: `Find the line through <span class="dm-math">({x1}, {y1})</span> and <span class="dm-math">({x2}, {y2})</span>`, expr: `Find the line through two points<br><span class="dm-math">({x1}, {y1})</span><br><span class="dm-math">({x2}, {y2})</span>`, graph: ({ x1, y1, x2, y2 }) => { const dx = x2 - x1, m = (y2 - y1) / dx, lo = Math.min(x1, x2) - 2, hi = Math.max(x1, x2) + 2; return { xr: [lo, hi], fn: dx ? [{ f: t => y1 + m * (t - x1), c: "#4a90ff" }] : [], pts: [[x1, y1], [x2, y2]], note: dx ? "The line through your two points." : "Vertical line: both points share the same x." }; }, fields: [n("x1", "x₁", 1), n("y1", "y₁", 2), n("x2", "x₂", 4), n("y2", "y₂", 8)], solve: ({ x1, y1, x2, y2 }) => {
    const dx = x2 - x1, dy = y2 - y1, out = [];
    out.push(["Distance", `√((${R(dx)})² + (${R(dy)})²) = <b>${R(Math.hypot(dx, dy))}</b>`], ["Midpoint", `(${R((x1 + x2) / 2)}, ${R((y1 + y2) / 2)})`]);
    if (!dx && !dy) return "The two points are the same: a line needs two different points.";
    if (!dx) return [["Vertical line", `Both points have x = ${R(x1)}: the line is x = ${R(x1)} (no slope).`], ...out];
    const m = dy / dx, b = y1 - m * x1;
    return [["Slope", `m = rise ÷ run = ${R(dy)} ÷ ${R(dx)} = <b>${R(m)}</b>`], ["Intercept", `b = y₁ − m·x₁ = ${R(y1)} − ${R(m)}×${R(x1)} = <b>${R(b)}</b>`], ["Line", `y = ${R(m)}x ${b < 0 ? "−" : "+"} ${R(Math.abs(b))}`], ...out];
  } });

  mk("functions-basics", { exprF: `Evaluate <span class="dm-math">f(x) = {a}x² + {b}x + {c}</span> at <span class="dm-math">x = {x}</span>`, expr: `Evaluate the function<br><span class="dm-math">f(x) = {a}x² + {b}x + {c}</span><br>at <span class="dm-math">x = {x}</span>`, graph: ({ a, b, c, x }) => ({ xr: [x - 4, x + 4], fn: [{ f: t => a * t * t + b * t + c }], pts: [[x, a * x * x + b * x + c]], note: "The dot is f at your x." }), fields: [n("a", "a", 1), n("b", "b", -2), n("c", "c", 3), n("x", "x", 4)], solve: ({ a, b, c, x }) => {
    const f = t => a * t * t + b * t + c;
    const out = [["Function", `f(x) = ${R(a)}x² ${sg(b)}x ${sg(c)}`], ["Put in x = " + R(x), `${R(a)}×${R(x * x)} + ${R(b)}×${R(x)} + ${R(c)} = ${R(a * x * x)} + ${R(b * x)} + ${R(c)} = <b>${R(f(x))}</b>`],
      ["Neighbours", `f(${R(x - 1)}) = ${R(f(x - 1))}, f(${R(x)}) = ${R(f(x))}, f(${R(x + 1)}) = ${R(f(x + 1))}`]];
    if (a) out.push(["Turning point", `x = −b ÷ (2a) = ${R(-b / (2 * a))}, where f = <b>${R(f(-b / (2 * a)))}</b> (a ${a > 0 ? "minimum" : "maximum"})`]);
    return out;
  } });

  mk("graphing-functions", { exprF: `Graph <span class="dm-math">y = {a}x² + {b}x + {c}</span>`, expr: `Graph<br><span class="dm-math">y = {a}x² + {b}x + {c}</span>`, graph: ({ a, b, c }) => { const f = t => a * t * t + b * t + c, h = a ? -b / (2 * a) : 0, d = b * b - 4 * a * c; const roots = a ? (d >= 0 ? [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)] : []) : b ? [-c / b] : []; const reach = Math.max(3, ...roots.map(r => Math.abs(r - h) + 1)); return { xr: [h - reach, h + reach], fn: [{ f }], pts: [[0, c], ...roots.map(r => [r, 0]), ...(a ? [[h, f(h)]] : [])], note: a ? "Dots: the intercepts and the vertex." : "a = 0 gives a straight line." }; }, fields: [n("a", "a", 1), n("b", "b", -2), n("c", "c", -8)], solve: ({ a, b, c }) => {
    const out = [["y-intercept", `x = 0 gives y = <b>${R(c)}</b>`]];
    if (!a) return out.concat([["Line", `a = 0, so this is a line with slope <b>${R(b)}</b>`], ["x-intercept", b ? `x = <b>${R(-c / b)}</b>` : c ? "none: the line is flat" : "every x: the line is the x-axis"]]);
    const h = -b / (2 * a), d = b * b - 4 * a * c;
    out.push(["Vertex", `x = −b ÷ (2a) = ${R(h)}, y = <b>${R(a * h * h + b * h + c)}</b> (a ${a > 0 ? "minimum" : "maximum"})`], ["Discriminant", `b² − 4ac = <b>${R(d)}</b>`]);
    out.push(["x-intercepts", d < 0 ? "none" : d === 0 ? `one: x = <b>${R(h)}</b>` : `x = <b>${L([(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((p, q) => p - q))}</b>`]);
    return out;
  } });

  mk("logarithms", { exprF: `Find <span class="dm-math">log base {b} of {y}</span>`, expr: `Find the logarithm<br><span class="dm-math">log base {b} of {y}</span>`, fields: [n("b", "base", 2), n("y", "number", 32)], solve: ({ b, y }) => (b <= 0 || b === 1 || y <= 0) ? "The base must be positive and not 1, and the number must be positive." : [["Question", `${R(b)} to which power gives ${R(y)}?`], ["Use ln", `ln ${R(y)} ÷ ln ${R(b)} = ${R(Math.log(y))} ÷ ${R(Math.log(b))}`], ["Answer", `<b>${R(Math.log(y) / Math.log(b))}</b>`]] });
  mk("expected-value", { exprF: `Win <span class="dm-math">{a}</span> with probability <span class="dm-math">{p}</span>, else <span class="dm-math">{c}</span>`, expr: `Win <span class="dm-math">{a}</span> with probability <span class="dm-math">{p}</span>, otherwise <span class="dm-math">{c}</span>`, fields: [n("a", "a", 10), n("p", "p", 0.2), n("c", "otherwise", 0)], solve: ({ a, p, c }) => { if (p < 0 || p > 1) return "p must be between 0 and 1."; const m = a * p + c * (1 - p), v = (a - m) ** 2 * p + (c - m) ** 2 * (1 - p); return [["Expected value", `${neg(a)}×${R(p)} + ${neg(c)}×${R(1 - p)} = <b>${R(m)}</b>`], ["Variance", `<b>${R(v)}</b>`], ["Standard deviation", `<b>${R(Math.sqrt(v))}</b>`]]; } });
  mk("combinatorics", { exprF: `Choose <span class="dm-math">{k}</span> of <span class="dm-math">{m}</span>`, expr: `Choose <span class="dm-math">{k}</span> items out of <span class="dm-math">{m}</span>`, fields: [n("m", "n", 5), n("k", "k", 2)], solve: ({ m, k }) => (!intn(m, 0) || !intn(k, 0) || k > m || m > 50) ? "Use whole numbers with 0 ≤ k ≤ n ≤ 50." : [["Combinations (order does not matter)", `<b>${R(choose(m, k))}</b>`], ["Orders of the chosen items", `${R(k)}! = ${R(Array.from({ length: k }, (_, i) => i + 1).reduce((s, x) => s * x, 1))}`], ["Permutations (order matters)", `<b>${R(Array.from({ length: k }, (_, i) => m - i).reduce((s, x) => s * x, 1))}</b>`]] });
  mk("markov-chains", { exprF: `Two states: A to B <span class="dm-math">{a}</span>, B to A <span class="dm-math">{b}</span>`, expr: `Two states<br>A to B with probability <span class="dm-math">{a}</span><br>B to A with probability <span class="dm-math">{b}</span>`, fields: [n("a", "A to B", 0.1), n("b", "B to A", 0.5)], solve: ({ a, b }) => (a < 0 || a > 1 || b < 0 || b > 1 || !(a + b)) ? "Use probabilities between 0 and 1, not both zero." : [["Matrix rows", `A: (${R(1 - a)}, ${R(a)})   B: (${R(b)}, ${R(1 - b)})`], ["Steady share of A", `b ÷ (a + b) = <b>${R(b / (a + b))}</b>`], ["Steady share of B", `<b>${R(a / (a + b))}</b>`]] });
  mk("logistic-regression", { exprF: `Probability from <span class="dm-math">z = {b0} + {b1}·x</span> at <span class="dm-math">x = {x}</span>`, expr: `Probability from<br><span class="dm-math">z = {b0} + {b1}·x</span><br>at <span class="dm-math">x = {x}</span>`, graph: ({ b0, b1, x }) => ({ xr: [x - 5, x + 5], fn: [{ f: t => 1 / (1 + Math.exp(-(b0 + b1 * t))) }], pts: [[x, 1 / (1 + Math.exp(-(b0 + b1 * x)))]], note: "The S-shaped curve gives the probability." }), fields: [n("b0", "b0", -4), n("b1", "b1", 0.8), n("x", "x", 6)], solve: ({ b0, b1, x }) => { const z = b0 + b1 * x, p = 1 / (1 + Math.exp(-z)); return [["Score", `z = ${R(b0)} + ${R(b1)}×${neg(x)} = <b>${R(z)}</b>`], ["Probability", `1 ÷ (1 + e^−z) = <b>${R(p)}</b>`], ["Odds", `<b>${R(Math.exp(z))}</b>`], ["Class at 0.5", p >= 0.5 ? "yes" : "no"]]; } });
  mk("likelihood-cross-entropy", { exprF: `<span class="dm-math">{h}</span> heads and <span class="dm-math">{t}</span> tails`, expr: `A coin shows <span class="dm-math">{h}</span> heads and <span class="dm-math">{t}</span> tails`, fields: [n("h", "heads", 7), n("t", "tails", 3)], solve: ({ h, t }) => { if (!intn(h, 0) || !intn(t, 0) || !(h + t)) return "Use whole numbers, at least one flip."; const p = h / (h + t), loss = -((h ? h * Math.log(p) : 0) + (t ? t * Math.log(1 - p) : 0)) / (h + t); return [["Best estimate", `p = ${R(h)} ÷ ${R(h + t)} = <b>${R(p)}</b>`], ["Likelihood", `<b>${R(p ** h * (1 - p) ** t)}</b>`], ["Average log-loss", `<b>${R(loss)}</b>`]]; } });
  mk("time-series", { exprF: `Smooth <span class="dm-math">{y}</span> with window <span class="dm-math">{k}</span>`, expr: `Smooth the series <span class="dm-math">{y}</span> with window <span class="dm-math">{k}</span>`, fields: [l("y", "values (separate with commas)", "10, 12, 14, 13, 15"), n("k", "window", 3)], solve: ({ y, k }) => (!y || !intn(k, 1) || k > y.length) ? "The window must be a whole number no longer than the series." : [["Moving average", L(y.slice(k - 1).map((_, i) => mean(y.slice(i, i + k))))], ["Differences", L(y.slice(1).map((v, i) => v - y[i]))], ["Naive forecast", `<b>${R(y[y.length - 1])}</b>`]] });
  mk("lagrange", { exprF: `Maximise <span class="dm-math">x·y</span> with <span class="dm-math">{a}x + {b}y = {c}</span>`, expr: `Maximise <span class="dm-math">x·y</span><br>with <span class="dm-math">{a}x + {b}y = {c}</span>`, fields: [n("a", "a", 1), n("b", "b", 1), n("c", "c", 10)], solve: ({ a, b, c }) => (a <= 0 || b <= 0 || c <= 0) ? "Use positive numbers." : [["Gradients", `(y, x) = λ(${R(a)}, ${R(b)})`], ["Best point", `x = ${R(c / (2 * a))}, y = ${R(c / (2 * b))}`], ["Best value", `<b>${R(c * c / (4 * a * b))}</b>`], ["Multiplier", `λ = <b>${R(c / (2 * a * b))}</b>`]] });
  mk("sums-averages", { graph: ({ x }) => { if (!x || !x.length) return null; const m = mean(x); return { xr: rngOf(x.concat([m])), pts: dots(x, "#4a90ff"), segs: [[m, 0, m, 0.4, "#f56565", true]], note: "Blue dots: your numbers. Red marker: the mean." }; }, exprF: `Find the sum, mean, median and spread of <span class="dm-math">{x}</span>`, expr: `Find the sum, mean, median and spread of <span class="dm-math">{x}</span>`, fields: [l("x", "numbers (separate with commas)", "4, 8, 6, 5, 7")], solve: ({ x }) => {
    const s = sum(x), m = s / x.length;
    return [["Add up", `Σx = ${x.map(R).join(" + ")} = <b>${R(s)}</b>`], ["Count", `n = ${x.length}`], ["Mean", `Σx ÷ n = ${R(s)} ÷ ${x.length} = <b>${R(m)}</b>`],
      ["Median", `Sorted: ${L(srt(x))}. Middle value: <b>${R(med(x))}</b>`], ["Sanity check", `The signed gaps (x − mean) always add up to ${R(sum(x.map(v => v - m)), 6)}`]];
  } });

  // ================= Linear algebra =================
  const same = (u, v) => u.length === v.length ? null : "The two lists need the same length.";
  mk("vectors", { graph: ({ u, v }) => { if (!(u && v && u.length === 2 && v.length === 2)) return null; const w = [u[0] + v[0], u[1] + v[1]], r = sq([...u, ...v, ...w]); return { xr: r, yr: r, segs: [[0, 0, u[0], u[1], "#4a90ff", true], [0, 0, v[0], v[1], "#22b8a6", true], [0, 0, w[0], w[1], "#f56565", true]], note: "Blue: u. Green: v. Red: u + v. (The graph needs vectors with 2 numbers.)" }; }, exprF: `Take <span class="dm-math">u = ({u})</span>, <span class="dm-math">v = ({v})</span> and <span class="dm-math">k = {k}</span>: add, subtract and scale them`, expr: `Add, subtract and scale the vectors<br><span class="dm-math">u = ({u})</span><br><span class="dm-math">v = ({v})</span><br><span class="dm-math">k = {k}</span>`, fields: [l("u", "u", "1, 2"), l("v", "v", "4, -1"), Object.assign(n("k", "k", 2), { opt: 1 })], solve: ({ u, v, k }) => same(u, v) || [
    ["Add", `u + v = ${V(u.map((a, i) => a + v[i]))}`], ["Subtract", `u − v = ${V(u.map((a, i) => a - v[i]))}`], ...(k === null ? [] : [["Scale", `${R(k)}·u = ${V(u.map(a => k * a))}`]]),
    ["Length of u", `|u| = √(${u.map(a => R(a * a)).join(" + ")}) = <b>${R(Math.sqrt(sum(u.map(a => a * a))))}</b>`]] });

  mk("linear-combinations", { graph: ({ a, b, v1, v2 }) => { if (!(v1 && v2 && v1.length === 2 && v2.length === 2)) return null; const w = [a * v1[0] + b * v2[0], a * v1[1] + b * v2[1]], r = sq([...v1, ...v2, ...w]); return { xr: r, yr: r, segs: [[0, 0, v1[0], v1[1], "#4a90ff", true], [0, 0, v2[0], v2[1], "#22b8a6", true], [0, 0, w[0], w[1], "#f56565", true]], note: "Blue: v₁. Green: v₂. Red: a·v₁ + b·v₂. (The graph needs vectors with 2 numbers.)" }; }, exprF: `Compute <span class="dm-math">{a}·v₁ + {b}·v₂</span> where <span class="dm-math">v₁ = ({v1})</span> and <span class="dm-math">v₂ = ({v2})</span>`, expr: `Compute the linear combination<br><span class="dm-math">{a}·v₁ + {b}·v₂</span><br>where <span class="dm-math">v₁ = ({v1})</span><br>and <span class="dm-math">v₂ = ({v2})</span>`, fields: [n("a", "a", 2), n("b", "b", -1), l("v1", "v₁", "1, 2"), l("v2", "v₂", "3, 1")], solve: ({ a, b, v1, v2 }) => same(v1, v2) || [
    ["Scale v₁", `${R(a)}·v₁ = ${V(v1.map(x => a * x))}`], ["Scale v₂", `${R(b)}·v₂ = ${V(v2.map(x => b * x))}`],
    ["Add", `a·v₁ + b·v₂ = <b>${V(v1.map((x, i) => a * x + b * v2[i]))}</b>`], ["Idea", "Every point you can reach by changing a and b is a linear combination of v₁ and v₂."]] });

  mk("dot-product", { graph: ({ u, v }) => { if (!(u && v && u.length === 2 && v.length === 2)) return null; const r = sq([...u, ...v]); return { xr: r, yr: r, segs: [[0, 0, u[0], u[1], "#4a90ff", true], [0, 0, v[0], v[1], "#22b8a6", true]], note: "The angle between the arrows is the angle in the steps. (The graph needs vectors with 2 numbers.)" }; }, exprF: `Find the dot product and the angle between <span class="dm-math">u = ({u})</span> and <span class="dm-math">v = ({v})</span>`, expr: `Find the dot product and the angle between<br><span class="dm-math">u = ({u})</span><br><span class="dm-math">v = ({v})</span>`, fields: [l("u", "u", "1, 2"), l("v", "v", "4, -1")], solve: ({ u, v }) => {
    const e = same(u, v); if (e) return e;
    const d = sum(u.map((a, i) => a * v[i])), nu = Math.sqrt(sum(u.map(a => a * a))), nv = Math.sqrt(sum(v.map(a => a * a)));
    const out = [["Multiply pairs", u.map((a, i) => `${R(a)}·${R(v[i])}`).join(" + ")], ["Add", `u·v = ${u.map((a, i) => R(a * v[i])).join(" + ")} = <b>${R(d)}</b>`]];
    if (!nu || !nv) return [...out, ["Angle", "A zero vector has no angle."]];
    const c = Math.max(-1, Math.min(1, d / (nu * nv)));
    out.push(["Lengths", `|u| = ${R(nu)}, |v| = ${R(nv)}`], ["Angle", `cos θ = u·v ÷ (|u||v|) = ${R(c)}, so θ = <b>${R(Math.acos(c) * 180 / Math.PI, 2)}°</b>${Math.abs(c) < 1e-9 ? " (perpendicular)" : ""}`],
      ["Projection of u on v", `(u·v ÷ v·v)·v = ${V(v.map(a => d / (nv * nv) * a))}`]);
    return out;
  } });

  mk("linear-transformations", { graph: ({ a, b, c, d }) => { const sqr = [[0, 0], [1, 0], [1, 1], [0, 1]], im = sqr.map(([x, y]) => [a * x + b * y, c * x + d * y]), r = sq(im.flat().concat([1])); return { xr: r, yr: r, polys: [{ p: sqr, c: "#4a90ff", fill: "rgba(74,144,255,.15)" }, { p: im, c: "#f56565", fill: "rgba(245,101,101,.18)" }], note: "Blue: the unit square. Red: where M sends it. The area ratio is |det M|." }; }, exprF: `Apply <span class="dm-math">M = [[{a}, {b}], [{c}, {d}]]</span> to the vector <span class="dm-math">v = ({x}, {y})</span>`, expr: `Apply the matrix to the vector<br><span class="dm-math">M = [[{a}, {b}], [{c}, {d}]]</span><br><span class="dm-math">v = ({x}, {y})</span>`, fields: [n("a", "a", 2), n("b", "b", 0), n("c", "c", 1), n("d", "d", 3), n("x", "x", 1), n("y", "y", 2)], solve: ({ a, b, c, d, x, y }) => {
    const det = a * d - b * c;
    return [["Matrix", `M = ${mt([[a, b], [c, d]])} acting on v = (${R(x)}, ${R(y)})`], ["Multiply", `M·v = (${R(a)}·${R(x)} + ${R(b)}·${R(y)}, ${R(c)}·${R(x)} + ${R(d)}·${R(y)}) = <b>(${R(a * x + b * y)}, ${R(c * x + d * y)})</b>`],
      ["Where the axes go", `e₁ = (1,0) → (${R(a)}, ${R(c)}); e₂ = (0,1) → (${R(b)}, ${R(d)}). These are the columns of M.`],
      ["Area scale", `det M = ${R(a)}·${R(d)} − ${R(b)}·${R(c)} = <b>${R(Math.abs(det) < 1e-9 ? 0 : det)}</b>${Math.abs(det) < 1e-9 ? ": the plane is squashed flat." : det < 0 ? ": areas scale by " + R(Math.abs(det)) + " and flip." : ": areas scale by " + R(det) + "."}`]];
  } });

  mk("linear-systems", { graph: ({ a, b, c, d, e, f }) => { const det = a * d - b * c; const L1 = b ? { f: t => (e - a * t) / b } : null, L2 = d ? { f: t => (f - c * t) / d, c: "#f56565" } : null; const sol = Math.abs(det) > 1e-12 ? [(e * d - b * f) / det, (a * f - e * c) / det] : null; if (!L1 && !L2) return null; return { xr: sol ? [sol[0] - 4, sol[0] + 4] : [-5, 5], fn: [L1, L2], pts: sol ? [sol] : [], note: sol ? "Each line is one equation. The dot is where they cross: the solution." : "These lines never cross at one point (parallel or the same)." }; }, exprF: `Solve <span class="dm-math">{a}x + {b}y = {e}</span> and <span class="dm-math">{c}x + {d}y = {f}</span>`, expr: `Solve the system<br><span class="dm-math">{a}x + {b}y = {e}</span><br><span class="dm-math">{c}x + {d}y = {f}</span>`, fields: [n("a", "a", 2), n("b", "b", 1), n("e", "= e", 5), n("c", "c", 1), n("d", "d", -1), n("f", "= f", 1)], solve: ({ a, b, c, d, e, f }) => {
    const det = a * d - b * c, eq = [`${R(a)}x ${sg(b)}y = ${R(e)}`, `${R(c)}x ${sg(d)}y = ${R(f)}`];
    const out = [["System", eq.join(" &nbsp;and&nbsp; ")], ["Determinant", `${R(a)}·${R(d)} − ${R(b)}·${R(c)} = <b>${R(det)}</b>`]];
    if (Math.abs(det) < 1e-9 * (Math.abs(a * d) + Math.abs(b * c) + 1e-300)) { if ((!a && !b && e) || (!c && !d && f)) return [...out, ["Result", "One equation says 0 = a non-zero number: no solution."]]; const same = Math.abs(a * f - c * e) < 1e-9 && Math.abs(b * f - d * e) < 1e-9; return [...out, ["Result", same ? "The two lines are the same: infinitely many solutions." : "The lines are parallel: no solution."]]; }
    const x = (e * d - b * f) / det, y = (a * f - e * c) / det;
    return [...out, ["Solve (Cramer)", `x = (${R(e)}·${R(d)} − ${R(b)}·${R(f)}) ÷ ${R(det)} = <b>${R(x)}</b>; y = (${R(a)}·${R(f)} − ${R(e)}·${R(c)}) ÷ ${R(det)} = <b>${R(y)}</b>`], ["Check", `${R(a)}·${neg(x)} ${sg(b)}·${neg(y)} = ${R(a * x + b * y)} (want ${R(e)}); ${R(c)}·${neg(x)} ${sg(d)}·${neg(y)} = ${R(c * x + d * y)} (want ${R(f)}) ✓`]];
  } });

  mk("eigen", { exprF: `Find the eigenvalues and eigenvectors of <span class="dm-math">A = [[{a}, {b}], [{c}, {d}]]</span>`, expr: `Find the eigenvalues and eigenvectors of <span class="dm-math">A = [[{a}, {b}], [{c}, {d}]]</span>`, fields: [n("a", "a", 2), n("b", "b", 1), n("c", "c", 1), n("d", "d", 2)], solve: ({ a, b, c, d }) => {
    const tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
    const out = [["Matrix", mt([[a, b], [c, d]])], ["Characteristic equation", `λ² − (${R(tr)})λ + (${R(det)}) = 0 &nbsp;(trace and determinant)`]];
    if (disc < -1e-12) return [...out, ["Result", `No real eigenvalues: λ = ${R(tr / 2)} ± ${R(Math.sqrt(-disc) / 2)}i (a rotation-like matrix).`]];
    const s = Math.sqrt(Math.max(0, disc)), l1 = (tr + s) / 2, l2 = (tr - s) / 2;
    const vec = lam => { if (Math.abs(b) > 1e-12) return [b, lam - a]; if (Math.abs(c) > 1e-12) return [lam - d, c]; return Math.abs(lam - a) < 1e-12 ? [1, 0] : [0, 1]; };
    const ev = lam => { const w = vec(lam); return `λ = <b>${R(lam)}</b> with v = ${V(w)}: A·v = ${V([a * w[0] + b * w[1], c * w[0] + d * w[1]])} = ${R(lam)}·v ✓`; };
    return [...out, ["Eigenvalues", `λ = (${R(tr)} ± √${R(disc)}) ÷ 2 = <b>${R(l1)}</b> and <b>${R(l2)}</b>`], ["Eigenvector 1", ev(l1)], ["Eigenvector 2", Math.abs(l1 - l2) < 1e-9 ? (Math.abs(b) < 1e-9 && Math.abs(c) < 1e-9 ? "Same eigenvalue twice and A is a multiple of the identity: every non-zero vector is an eigenvector." : "Same eigenvalue twice, but only one independent eigenvector (the matrix is “defective”).") : ev(l2)]];
  } });

  mk("svd", { exprF: `Find the singular values of <span class="dm-math">A = [[{a}, {b}], [{c}, {d}]]</span>`, expr: `Find the singular values of <span class="dm-math">A = [[{a}, {b}], [{c}, {d}]]</span>`, fields: [n("a", "a", 3), n("b", "b", 0), n("c", "c", 4), n("d", "d", 5)], solve: ({ a, b, c, d }) => {
    const s11 = a * a + c * c, s12 = a * b + c * d, s22 = b * b + d * d, p = (s11 + s22) / 2, q = Math.sqrt(((s11 - s22) / 2) ** 2 + s12 * s12);
    const l1 = p + q, l2 = Math.max(0, p - q), s1 = Math.sqrt(l1), s2 = s1 ? Math.abs(a * d - b * c) / s1 : 0, rank = [s1, s2].filter(x => x > 1e-9 * Math.max(1, s1)).length;
    return [["Matrix", mt([[a, b], [c, d]])], ["Form AᵀA", mt([[s11, s12], [s12, s22]])], ["Its eigenvalues", `λ = ${R(l1)} and ${R(l2)}`],
      ["Singular values", `σ = √λ = <b>${R(s1)}</b> and <b>${R(s2)}</b>`], ["Rank", `${rank} non-zero singular value${rank === 1 ? "" : "s"}, so the rank is <b>${rank}</b>`],
      ["Check", `σ₁·σ₂ = ${R(s1 * s2)} = |det| = ${R(Math.abs(a * d - b * c))}`]];
  } });

  mk("norms", { graph: ({ x }) => { if (!(x && x.length === 2)) return null; const r = sq(x); return { xr: r, yr: r, segs: [[0, 0, x[0], x[1], "#4a90ff", true]], note: "The arrow's length is the L2 norm. (The graph needs a vector with 2 numbers.)" }; }, exprF: `Find the norms (lengths) of <span class="dm-math">x = ({x})</span>`, expr: `Find the norms (lengths) of <span class="dm-math">x = ({x})</span>`, fields: [l("x", "vector x", "3, -4")], solve: ({ x }) => {
    const l1 = sum(x.map(Math.abs)), l2 = Math.sqrt(sum(x.map(a => a * a))), li = Math.max(...x.map(Math.abs));
    return [["L1 (Manhattan)", `|${x.map(R).join("| + |")}| = <b>${R(l1)}</b>`], ["L2 (Euclidean)", `√(${x.map(a => R(a * a)).join(" + ")}) = <b>${R(l2)}</b>`], ["L∞ (largest entry)", `<b>${R(li)}</b>`],
      ["Unit vector", l2 ? `x ÷ ${R(l2)} = ${V(x.map(a => a / l2))}` : "The zero vector has no direction."]];
  } });

  mk("distances", { graph: ({ p, q }) => { if (!(p && q && p.length === 2 && q.length === 2)) return null; const r = sq([...p, ...q]); return { xr: r, yr: r, segs: [[p[0], p[1], q[0], q[1], "#f56565"]], pts: [[p[0], p[1], "#4a90ff"], [q[0], q[1], "#22b8a6"]], note: "Blue: p. Green: q. The red line is the straight-line distance. (The graph needs points with 2 numbers.)" }; }, exprF: `Find the distance between <span class="dm-math">p = ({p})</span> and <span class="dm-math">q = ({q})</span>`, expr: `Find the distance between two points<br><span class="dm-math">p = ({p})</span><br><span class="dm-math">q = ({q})</span>`, fields: [l("p", "point p", "1, 2"), l("q", "point q", "4, 6")], solve: ({ p, q }) => {
    const e = same(p, q); if (e) return e;
    const df = p.map((a, i) => a - q[i]), eu = Math.sqrt(sum(df.map(a => a * a))), np = Math.sqrt(sum(p.map(a => a * a))), nq = Math.sqrt(sum(q.map(a => a * a)));
    const out = [["Differences", `p − q = ${V(df)}`], ["Euclidean", `√(${df.map(a => R(a * a)).join(" + ")}) = <b>${R(eu)}</b>`], ["Manhattan", `${df.map(a => R(Math.abs(a))).join(" + ")} = <b>${R(sum(df.map(Math.abs)))}</b>`]];
    if (np && nq) { const cs = sum(p.map((a, i) => a * q[i])) / (np * nq); out.push(["Cosine", `similarity = ${R(cs)}, distance = 1 − ${R(cs)} = <b>${R(1 - cs)}</b>`]); }
    return out;
  } });

  // ================= Calculus =================
  mk("derivatives", { graph: ({ a, p, x }) => ({ xr: [x - 3, x + 3], fn: [{ f: t => a * t ** p }, { f: t => a * x ** p + a * p * x ** (p - 1) * (t - x), c: "#f56565", aux: true, dash: true }], pts: [[x, a * x ** p]], note: "Blue: f(x). Dashed red: the tangent line at your x." }), exprF: `Find the slope of <span class="dm-math">f(x) = {a}·x<sup>{p}</sup></span> at <span class="dm-math">x = {x}</span>`, expr: `Find the slope<br><span class="dm-math">f(x) = {a}·x<sup>{p}</sup></span><br>at <span class="dm-math">x = {x}</span>`, fields: [n("a", "a", 3), n("p", "power n", 2), n("x", "at x =", 4)], solve: ({ a, p, x }) => {
    const f = a * x ** p, d = a * p * x ** (p - 1);
    if (!isFinite(f) || !isFinite(d)) return "That point isn't defined for this function.";
    return [["Function", `f(x) = ${R(a)}·x<sup>${R(p)}</sup>`], ["Power rule", `f′(x) = ${R(a)}·${R(p)}·x<sup>${R(p - 1)}</sup> = ${R(a * p)}·x<sup>${R(p - 1)}</sup>`],
      ["Put in x = " + R(x), `f(${R(x)}) = <b>${R(f)}</b>, slope f′(${R(x)}) = <b>${R(d)}</b>`], ["Tangent line", `y = ${R(f)} + ${R(d)}·(x − ${R(x)})`]];
  } });

  mk("partial-derivatives", { exprF: `Differentiate <span class="dm-math">f(x, y) = {a}x² + {b}xy + {c}y²</span> at <span class="dm-math">({x}, {y})</span>`, expr: `Differentiate<br><span class="dm-math">f(x, y) = {a}x² + {b}xy + {c}y²</span><br>at <span class="dm-math">({x}, {y})</span>`, fields: [n("a", "a", 1), n("b", "b", 3), n("c", "c", 2), n("x", "x", 1), n("y", "y", 2)], solve: ({ a, b, c, x, y }) => [
    ["Function", `f(x,y) = ${R(a)}x² ${sg(b)}xy ${sg(c)}y²`], ["∂f/∂x (treat y as a constant)", `2·${R(a)}·x ${sg(b)}·y = ${R(2 * a)}x ${sg(b)}y`], ["∂f/∂y (treat x as a constant)", `${R(b)}·x ${sg(2 * c)}·y`],
    ["At (" + R(x) + ", " + R(y) + ")", `f = <b>${R(a * x * x + b * x * y + c * y * y)}</b>; ∂f/∂x = <b>${R(2 * a * x + b * y)}</b>; ∂f/∂y = <b>${R(b * x + 2 * c * y)}</b>`]] });

  mk("gradient", { exprF: `Take one downhill step on <span class="dm-math">f(x, y) = {a}x² + {b}y²</span> from <span class="dm-math">({x}, {y})</span> with step size <span class="dm-math">{lr}</span>`, expr: `Take one downhill step on<br><span class="dm-math">f(x, y) = {a}x² + {b}y²</span><br>starting from <span class="dm-math">({x}, {y})</span><br>step size <span class="dm-math">{lr}</span>`, fields: [n("a", "a", 1), n("b", "b", 3), n("x", "x", 2), n("y", "y", 1), n("lr", "step size", 0.1)], solve: ({ a, b, x, y, lr }) => {
    const f = (X, Y) => a * X * X + b * Y * Y, gx = 2 * a * x, gy = 2 * b * y, g = Math.hypot(gx, gy), nx = x - lr * gx, ny = y - lr * gy;
    return [["Function", `f(x,y) = ${R(a)}x² ${sg(b)}y², f(${R(x)}, ${R(y)}) = <b>${R(f(x, y))}</b>`], ["Gradient", `∇f = (2·${R(a)}·${R(x)}, 2·${R(b)}·${R(y)}) = <b>(${R(gx)}, ${R(gy)})</b>`],
      ["Steepest slope", `|∇f| = ${R(g)}; it points uphill, so go the opposite way to go down.`], ["One downhill step", `(${R(x)}, ${R(y)}) − ${R(lr)}·∇f = (${R(nx)}, ${R(ny)}), f = <b>${R(f(nx, ny))}</b>`]];
  } });

  mk("gradient-descent", { exprF: `Minimise <span class="dm-math">f(x) = (x − {t})²</span> starting at <span class="dm-math">x = {x0}</span> with learning rate <span class="dm-math">{lr}</span> for <span class="dm-math">{k}</span> steps`, expr: `Minimise<br><span class="dm-math">f(x) = (x − {t})²</span><br>start at <span class="dm-math">x = {x0}</span><br>learning rate <span class="dm-math">{lr}</span><br>number of steps <span class="dm-math">{k}</span>`, graph: ({ x0, lr, t, k }) => { const kk = Math.max(1, Math.min(15, Math.round(k))); let x = x0; const path = [[x, (x - t) ** 2]]; for (let i = 0; i < kk; i++) { x -= lr * 2 * (x - t); if (!isFinite(x) || Math.abs(x) > 1e6) break; path.push([x, (x - t) ** 2]); } const xs = path.map(q => q[0]).concat([t]); return { xr: [Math.min(...xs) - 1, Math.max(...xs) + 1], fn: [{ f: u => (u - t) ** 2 }], path, note: "Amber: where it starts. Red: each step downhill." }; }, fields: [n("x0", "start x", 8), n("lr", "learning rate", 0.3), n("t", "minimum at", 2), n("k", "steps", 6)], solve: ({ x0, lr, t, k }) => {
    const kr = Math.max(1, Math.min(15, Math.round(k))); k = kr; let x = x0; const rows = [];
    for (let i = 1; i <= k; i++) { const g = 2 * (x - t); x -= lr * g; rows.push(`<li>step ${i}: x = ${R(x)}, f = ${R((x - t) ** 2)}</li>`); if (!isFinite(x) || Math.abs(x) > 1e9) break; }
    return [["Function", `f(x) = (x − ${R(t)})², slope f′(x) = 2(x − ${R(t)})`], ["Update rule", `x ← x − (learning rate) × slope`], ["Steps", `<ul class="dm-cells">${rows.join("")}</ul>`],
      ["Verdict", lr <= 0 ? "The learning rate must be positive to go downhill." : lr > 1 ? "Each step multiplies the distance by (1 − 2·rate) = " + R(1 - 2 * lr) + ", which is bigger than 1 in size: it diverges." : lr === 1 ? "Rate 1 jumps to the other side every time and never settles (it bounces)." : lr > 0.5 ? "It overshoots the minimum each step but still homes in (the error flips sign and shrinks)." : Math.abs(x - t) < 0.01 ? "It reached the minimum." : "Getting closer. Try more steps."]];
  } });

  mk("chain-rule", { exprF: `Differentiate <span class="dm-math">y = ({a}x + {b})<sup>{p}</sup></span> at <span class="dm-math">x = {x}</span>`, expr: `Differentiate<br><span class="dm-math">y = ({a}x + {b})<sup>{p}</sup></span><br>at <span class="dm-math">x = {x}</span>`, fields: [n("a", "a", 3), n("b", "b", 1), n("p", "power n", 2), n("x", "at x =", 2)], solve: ({ a, b, p, x }) => {
    const u = a * x + b, y = u ** p, dy = p * u ** (p - 1), dx = a;
    if (!isFinite(y) || !isFinite(dy)) return "That point isn't defined for this function.";
    return [["Function", `y = (${R(a)}x ${sg(b)})<sup>${R(p)}</sup> = u<sup>${R(p)}</sup> with u = ${R(a)}x ${sg(b)}`], ["Outside", `dy/du = ${R(p)}·u<sup>${R(p - 1)}</sup>`], ["Inside", `du/dx = ${R(a)}`],
      ["Multiply", `dy/dx = ${R(p)}·u<sup>${R(p - 1)}</sup> × ${R(a)}`], ["At x = " + R(x), `u = ${R(u)}, y = ${R(y)}, dy/dx = ${R(dy)} × ${R(dx)} = <b>${R(dy * dx)}</b>`]];
  } });

  mk("jacobian-hessian", { exprF: `Study <span class="dm-math">f(x, y) = {a}x² + {b}xy + {c}y²</span> at <span class="dm-math">({x}, {y})</span>`, expr: `Study<br><span class="dm-math">f(x, y) = {a}x² + {b}xy + {c}y²</span><br>at <span class="dm-math">({x}, {y})</span>`, fields: [n("a", "a", 1), n("b", "b", 1), n("c", "c", 2), n("x", "x", 1), n("y", "y", 1)], solve: ({ a, b, c, x, y }) => {
    const fx = 2 * a * x + b * y, fy = b * x + 2 * c * y, fxx = 2 * a, fyy = 2 * c, det = fxx * fyy - b * b;
    const kind = det > 1e-9 ? (fxx > 0 ? "a bowl (minimum)" : "a hill (maximum)") : det < -1e-9 ? "a saddle" : "flat in one direction (inconclusive)";
    return [["Function", `f = ${R(a)}x² ${sg(b)}xy ${sg(c)}y²`], ["Gradient / Jacobian row", `[∂f/∂x, ∂f/∂y] = [${R(fx)}, ${R(fy)}] at (${R(x)}, ${R(y)})`],
      ["Hessian", `${mt([[fxx, b], [b, fyy]])} (second derivatives)`], ["Curvature test", `det H = ${R(fxx)}·${R(fyy)} − ${R(b)}² = ${R(det)} → the surface is ${kind}, with its critical point (gradient = 0) at the origin. The point you typed need not be that point.`]];
  } });

  mk("integrals-auc", { exprF: `Find the area under <span class="dm-math">f(x) = {a}x²</span> from <span class="dm-math">x = {p}</span> to <span class="dm-math">{q}</span> using <span class="dm-math">{k}</span> slices`, expr: `Find the area under<br><span class="dm-math">f(x) = {a}x²</span><br>from <span class="dm-math">x = {p}</span> to <span class="dm-math">{q}</span><br>using <span class="dm-math">{k}</span> slices`, graph: ({ a, p, q }) => ({ xr: [Math.min(p, q) - 1, Math.max(p, q) + 1], fn: [{ f: t => a * t * t }], area: { f: t => a * t * t, a: p, b: q }, note: "The shaded area is the integral from your start to your end." }), fields: [n("a", "a", 3), n("p", "from", 0), n("q", "to", 2), n("k", "slices", 4)], solve: ({ a, p, q, k }) => {
    k = Math.max(1, Math.min(200, Math.round(k)));
    const F = t => a * t ** 3 / 3, exact = F(q) - F(p), h = (q - p) / k, f = t => a * t * t; let tr = 0;
    for (let i = 0; i < k; i++) tr += (f(p + i * h) + f(p + (i + 1) * h)) / 2 * h;
    return [["Area under", `f(x) = ${R(a)}x² from x = ${R(p)} to ${R(q)}`], ["Antiderivative", `F(x) = ${R(a)}x³ ÷ 3`], ["Exact", `F(${R(q)}) − F(${R(p)}) = ${R(F(q))} − ${R(F(p))} = <b>${R(exact)}</b>`],
      ["Trapezoids", `${k} slices of width ${R(h)} give <b>${R(tr)}</b> (error ${R(Math.abs(tr - exact))}). More slices, smaller error.`]];
  } });

  // ================= Probability =================
  mk("sample-space", { exprF: `Roll two <span class="dm-math">{n}</span>-sided dice: how likely is a sum of <span class="dm-math">{s}</span>?`, expr: `Roll two dice<br><span class="dm-math">{n}</span>-sided<br>How likely is a sum of <span class="dm-math">{s}</span>?`, fields: [n("n", "sides of a die", 6), n("s", "target sum", 7)], solve: ({ n: sd, s }) => {
    if (!Number.isInteger(sd) || sd < 2 || sd > 30) return "Choose a whole number of sides between 2 and 30."; if (!Number.isInteger(s)) return "The target sum must be a whole number.";
    const pairs = []; for (let i = 1; i <= sd; i++) { const j = s - i; if (j >= 1 && j <= sd) pairs.push(`(${i},${j})`); }
    return [["Sample space", `Two dice give ${sd} × ${sd} = <b>${sd * sd}</b> equally likely outcomes.`], ["Favourable", `Sum = ${R(s)}: ${pairs.length ? (pairs.length <= 8 ? pairs.join(" ") + " = " : "") + "<b>" + pairs.length + "</b> outcomes" : "no outcomes"}`],
      ["Probability", `${pairs.length} ÷ ${sd * sd} = <b>${R(pairs.length / (sd * sd))}</b>`], ["Doubles", `${sd} of ${sd * sd} outcomes: ${R(1 / sd)}`]];
  } });

  mk("event-types", { exprF: `Out of <span class="dm-math">{N}</span> outcomes, A has <span class="dm-math">{A}</span>, B has <span class="dm-math">{B}</span>, and <span class="dm-math">{AB}</span> are in both`, expr: `Count the outcomes<br><span class="dm-math">total = {N}</span><br><span class="dm-math">A = {A}</span><br><span class="dm-math">B = {B}</span><br><span class="dm-math">both = {AB}</span>`, fields: [n("N", "all outcomes", 52), n("A", "in A", 13), n("B", "in B", 12), n("AB", "in both", 3)], solve: ({ N, A, B, AB }) => {
    if (![N, A, B, AB].every(v => Number.isInteger(v) && v >= 0) || N <= 0 || A > N || B > N || AB > Math.min(A, B) || A + B - AB > N) return "Use whole numbers that fit together: both ≤ A and B, and A or B ≤ all.";
    const pA = A / N, pB = B / N, pAB = AB / N, ind = Math.abs(pAB - pA * pB) < 1e-9;
    return [["Single events", `P(A) = ${R(pA)}, P(B) = ${R(pB)}, P(A and B) = ${R(pAB)}`], ["Union", `P(A or B) = ${R(pA)} + ${R(pB)} − ${R(pAB)} = <b>${R(pA + pB - pAB)}</b>`], ["Complement", `P(not A) = 1 − ${R(pA)} = ${R(1 - pA)}`],
      ["Mutually exclusive?", AB === 0 ? "Yes: they never happen together." : "No: they can happen together."], ["Independent?", `P(A)·P(B) = ${R(pA * pB)} vs P(A and B) = ${R(pAB)} → <b>${ind ? "independent" : "not independent"}</b>`]];
  } });

  mk("probability-rules", { exprF: `<span class="dm-math">P(A) = {pA}</span>, <span class="dm-math">P(B) = {pB}</span>, <span class="dm-math">P(A and B) = {pAB}</span>. A try succeeds with chance <span class="dm-math">{p}</span>, repeated <span class="dm-math">{k}</span> times`, expr: `Use the probabilities<br><span class="dm-math">P(A) = {pA}</span><br><span class="dm-math">P(B) = {pB}</span><br><span class="dm-math">P(A and B) = {pAB}</span><br>A try succeeds with chance <span class="dm-math">{p}</span><br>repeated <span class="dm-math">{k}</span> times`, fields: [Object.assign(n("pA", "P(A)", 0.4), { opt: 1 }), Object.assign(n("pB", "P(B)", 0.3), { opt: 1 }), Object.assign(n("pAB", "P(A and B)", 0.1), { opt: 1 }), Object.assign(n("p", "chance per try", 0.1), { opt: 1 }), Object.assign(n("k", "tries", 5), { opt: 1 })], solve: ({ pA, pB, pAB, p, k }) => {
    const g1 = [pA, pB, pAB].some(v => v !== null), g2 = p !== null || k !== null;
    if (!g1 && !g2) return "Fill in P(A), P(B) and P(A and B), or a chance per try and a number of tries, or both.";
    if (g1 && [pA, pB, pAB].some(v => v === null)) return "Fill in P(A), P(B) and P(A and B).";
    if (g2 && (p === null || k === null)) return "Fill in both the chance per try and the number of tries.";
    // A whole number above 1 is a percent, so 60 from the lesson means 60%, same as 0.6.
    const asChance = v => (v > 1 && v <= 100) ? v / 100 : v;
    const read = [];
    const take = (name, v) => { if (v !== null && v > 1 && v <= 100) read.push(`${name} = ${R(v, 2)} means ${R(v, 2)}%`); return asChance(v); };
    if (g1) { pA = take("P(A)", pA); pB = take("P(B)", pB); pAB = take("P(A and B)", pAB); }
    if (p !== null) p = take("chance per try", p);
    const badChance = "Type a chance from 0 to 1 (like 0.6) or a whole percent (like 60). P(A and B) can't exceed P(A) or P(B), and P(A or B) can't pass 1.";
    if (g1 && ([pA, pB, pAB].some(v => v < 0 || v > 1) || pAB > Math.min(pA, pB) || pA + pB - pAB > 1)) return badChance;
    if (g2 && (p < 0 || p > 1)) return "The chance per try must be from 0 to 1 (like 0.3) or a whole percent (like 30).";
    if (g2 && (!Number.isInteger(k) || k < 1)) return "Tries must be a whole number, 1 or more.";
    const out = [];
    if (read.length) out.push(["Your numbers", read.join("; ") + "."]);
    if (g1) out.push(["Addition rule", `P(A or B) = ${R(pA)} + ${R(pB)} − ${R(pAB)} = <b>${R(pA + pB - pAB)}</b>`], ["Complement", `P(not A) = 1 − ${R(pA)} = <b>${R(1 - pA)}</b>`]);
    if (g2) out.push(["Multiplication (independent)", `${k} tries in a row all succeed: ${R(p)}<sup>${k}</sup> = <b>${R(p ** k, 6)}</b>`], ["At least one success", `1 − (1 − ${R(p)})<sup>${k}</sup> = 1 − ${R((1 - p) ** k, 6)} = <b>${R(1 - (1 - p) ** k, 6)}</b>`]);
    return out;
  } });

  mk("conditional-probability", { exprF: `Out of <span class="dm-math">{N}</span> outcomes, A has <span class="dm-math">{A}</span>, B has <span class="dm-math">{B}</span>, and <span class="dm-math">{AB}</span> are in both`, expr: `Count the outcomes<br><span class="dm-math">total = {N}</span><br><span class="dm-math">A = {A}</span><br><span class="dm-math">B = {B}</span><br><span class="dm-math">both = {AB}</span>`, fields: [n("N", "all", 100), n("A", "in A", 25), n("B", "in B", 40), n("AB", "in both", 10)], solve: ({ N, A, B, AB }) => {
    if (![N, A, B, AB].every(v => Number.isInteger(v) && v >= 0) || N <= 0 || A > N || B > N || AB > Math.min(A, B) || A + B - AB > N) return "Use whole numbers that fit together (both ≤ A and B, and A or B ≤ all).";
    if (!A || !B) return "A and B each need at least one outcome.";
    return [["Joint", `P(A and B) = ${AB}/${N} = ${R(AB / N)}`], ["Given B", `P(A | B) = ${AB} ÷ ${B} = <b>${R(AB / B)}</b> (look only inside B)`], ["Given A", `P(B | A) = ${AB} ÷ ${A} = <b>${R(AB / A)}</b>`],
      ["Not the same", `P(A) = ${R(A / N)} vs P(A | B) = ${R(AB / B)}: ${Math.abs(A / N - AB / B) < 1e-9 ? "equal, so A and B are independent" : "B changes the chance of A"}`]];
  } });

  mk("bayes", { exprF: `A condition affects <span class="dm-math">{pr}%</span> of people. The test catches <span class="dm-math">{se}%</span> of cases and falsely alarms on <span class="dm-math">{fp}%</span> of healthy people`, expr: `Use Bayes’ rule<br><span class="dm-math">{pr}%</span> of people have the condition<br><span class="dm-math">{se}%</span> of cases are caught by the test<br><span class="dm-math">{fp}%</span> of healthy people get a false alarm`, fields: [n("pr", "prior %", 1), n("se", "sensitivity %", 90), n("fp", "false alarm %", 5)], solve: ({ pr, se, fp }) => {
    if ([pr, se, fp].some(v => v < 0 || v > 100)) return "Use percentages between 0 and 100.";
    const tp = 1000 * pr / 100 * se / 100, fa = 1000 * (1 - pr / 100) * fp / 100;
    if (tp + fa === 0) return "Nobody tests positive with these numbers.";
    return [["Imagine 1000 people", `${R(1000 * pr / 100)} have the condition, ${R(1000 - 1000 * pr / 100)} don't.`], ["Positive tests", `True: ${R(tp)} (${R(se)}% of sick). False: ${R(fa)} (${R(fp)}% of healthy).`],
      ["Bayes", `P(sick | positive) = ${R(tp)} ÷ (${R(tp)} + ${R(fa)}) = <b>${R(tp / (tp + fa) * 100, 2)}%</b>`], ["Lesson", `The prior (${R(pr)}%) matters: a rare condition gives many false alarms.`]];
  } });

  mk("distributions", { exprF: `Flip <span class="dm-math">{n}</span> times with chance <span class="dm-math">{p}</span> of success: how likely are exactly <span class="dm-math">{k}</span> successes?`, expr: `Flip a coin several times<br><span class="dm-math">{n}</span> flips<br><span class="dm-math">{p}</span> chance of success each time<br>How likely are exactly <span class="dm-math">{k}</span> successes?`, graph: ({ n: tn, k, p }) => { tn = Math.round(tn); k = Math.round(k); if (!(tn >= 1 && tn <= 60 && k >= 0 && k <= tn && p >= 0 && p <= 1)) return null; const bars = []; for (let j = 0; j <= tn; j++) bars.push({ x: j, h: choose(tn, j) * p ** j * (1 - p) ** (tn - j), on: j < k, hi: j === k }); return { bars, xl: "successes", note: "Amber: P(X = k). Green plus amber: P(X ≤ k)." }; }, fields: [n("n", "trials n", 10), n("k", "successes k", 3), n("p", "chance p", 0.5)], solve: ({ n: tn, k, p }) => {
    tn = Math.round(tn); k = Math.round(k); if (tn < 1 || tn > 60 || k < 0 || k > tn || p < 0 || p > 1) return "Use 1 ≤ n ≤ 60, 0 ≤ k ≤ n and 0 ≤ p ≤ 1.";
    const pm = j => choose(tn, j) * p ** j * (1 - p) ** (tn - j); let cum = 0; for (let j = 0; j <= k; j++) cum += pm(j);
    return [["Ways", `C(${tn},${k}) = <b>${choose(tn, k)}</b>`], ["Each way", `${R(p)}<sup>${k}</sup> × ${R(1 - p)}<sup>${tn - k}</sup> = ${R(p ** k * (1 - p) ** (tn - k), 6)}`], ["P(X = " + k + ")", `<b>${R(pm(k), 6)}</b>`],
      ["P(X ≤ " + k + ")", `<b>${R(cum, 6)}</b>`], ["Centre", `mean = n·p = ${R(tn * p)}, spread = √(n·p·(1−p)) = ${R(Math.sqrt(tn * p * (1 - p)))}`]];
  } });

  // ================= Statistics =================
  mk("descriptive-statistics", { graph: ({ x }) => { if (!x || !x.length) return null; const m = mean(x); return { xr: rngOf(x.concat([m])), pts: dots(x, "#4a90ff"), segs: [[m, 0, m, 0.4, "#f56565", true]], note: "Each dot is a value (stacked when repeated). Red: the mean." }; }, exprF: `Describe the data <span class="dm-math">{x}</span>`, expr: `Describe the data <span class="dm-math">{x}</span>`, fields: [l("x", "data", "4, 8, 6, 5, 3, 8, 9")], solve: ({ x }) => {
    const m = mean(x), cnt = {}; x.forEach(a => cnt[a] = (cnt[a] || 0) + 1); const top = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(k => cnt[k] === top);
    const sd = x.length > 1 ? Math.sqrt(vari(x)) : NaN, s = srt(x);
    return [["Centre", `mean = ${R(sum(x))} ÷ ${x.length} = <b>${R(m)}</b>; median = <b>${R(med(x))}</b>; mode = ${top > 1 ? modes.join(", ") : "none (all different)"}`],
      ["Range", `${R(s[0])} to ${R(s[s.length - 1])}: <b>${R(s[s.length - 1] - s[0])}</b>`], ["Quartiles", `Q1 = ${R(quant(x, .25))}, Q3 = ${R(quant(x, .75))}, IQR = ${R(quant(x, .75) - quant(x, .25))}`],
      ["Spread", x.length > 1 ? `variance = Σ(x − ${R(m)})² ÷ (n−1) = ${R(vari(x))}; standard deviation = <b>${R(sd)}</b>` : "Need 2+ numbers for a spread."]];
  } });

  mk("inferential-statistics", { graph: ({ m, s, n: sn, mu }) => { if (!(sn >= 2 && s > 0)) return null; const t = (m - mu) / (s / Math.sqrt(sn)), at = Math.min(Math.abs(t), 3.9); return { xr: [-4, 4], fn: [{ f: pdfN }], area: [{ f: pdfN, a: at, b: 4, c: "rgba(245,101,101,.45)" }, { f: pdfN, a: -4, b: -at, c: "rgba(245,101,101,.45)" }], pts: [[Math.max(-3.9, Math.min(3.9, t)), pdfN(Math.max(-3.9, Math.min(3.9, t)))]], note: "Bell curve of what chance alone gives. Amber: your t. Red tails: how extreme (the p-value). Drawn as a normal curve for simplicity." }; }, exprF: `A sample of <span class="dm-math">n = {n}</span> has mean <span class="dm-math">{m}</span> and sd <span class="dm-math">{s}</span>. The claimed mean is <span class="dm-math">{mu}</span>`, expr: `Compare a sample with a claim<br><span class="dm-math">n = {n}</span><br>sample mean <span class="dm-math">{m}</span><br>sd <span class="dm-math">{s}</span><br>claimed mean <span class="dm-math">{mu}</span>`, fields: [n("m", "sample mean", 52), n("s", "sample sd", 10), n("n", "n", 25), n("mu", "claimed mean", 50)], solve: ({ m, s, n: sn, mu }) => {
    if (!intn(sn) || s <= 0) return "Need a whole n ≥ 2 and a positive spread.";
    const se = s / Math.sqrt(sn), z = (m - mu) / se, df = sn - 1, tp = 2 * (1 - tcdf(Math.abs(z), df)), tc = tcrit(0.975, df);
    return [["Standard error", `s ÷ √n = ${R(s)} ÷ √${R(sn)} = <b>${R(se)}</b> (how much sample means wobble)`], ["Distance in SEs", `t = (${R(m)} − ${R(mu)}) ÷ ${R(se)} = <b>${R(z)}</b>`],
      ["Two-sided p (t, " + df + " df)", `<b>${pTxt(tp)}</b>`], ["Typical range", `If the claim is true, about 95% of sample means land in ${R(mu - tc * se)} to ${R(mu + tc * se)} (using t* = ${R(tc, 3)}).`]];
  } });

  mk("confidence-intervals", { graph: ({ m, s, n: sn, cl }) => { if (!(sn >= 2 && s > 0 && cl > 0 && cl < 100)) return null; const df = Math.round(sn) - 1, tc = tcrit(1 - (1 - cl / 100) / 2, df), me = tc * s / Math.sqrt(sn); return { xr: rngOf([m - me, m + me], 0.4), yr: [-1, 1], segs: [[m - me, 0, m + me, 0, "#4a90ff"]], pts: [[m, 0, "#f5a524"], [m - me, 0, "#4a90ff"], [m + me, 0, "#4a90ff"]], note: "Amber: your sample mean. The blue bar is the confidence interval." }; }, exprF: `Sample mean <span class="dm-math">{m}</span>, sd <span class="dm-math">{s}</span>, <span class="dm-math">n = {n}</span>: build a <span class="dm-math">{cl}%</span> confidence interval`, expr: `Build a confidence interval<br><span class="dm-math">mean = {m}</span><br><span class="dm-math">sd = {s}</span><br><span class="dm-math">n = {n}</span><br>confidence <span class="dm-math">{cl}%</span>`, fields: [n("m", "sample mean", 52), n("s", "sample sd", 10), n("n", "n", 25), n("cl", "confidence %", 95)], solve: ({ m, s, n: sn, cl }) => {
    if (sn < 2 || s <= 0 || cl <= 50 || cl >= 99.99) return "Need n ≥ 2, a positive sd and a confidence between 50 and 99.99.";
    const df = Math.round(sn) - 1, tc = tcrit(1 - (1 - cl / 100) / 2, df), se = s / Math.sqrt(sn), me = tc * se;
    return [["Standard error", `${R(s)} ÷ √${R(sn)} = ${R(se)}`], ["Critical t", `${R(cl)}% with ${df} degrees of freedom: t* = <b>${R(tc, 3)}</b>`], ["Margin", `${R(tc, 3)} × ${R(se)} = <b>${R(me)}</b>`],
      ["Interval", `${R(m)} ± ${R(me)} = <b>${R(m - me)} to ${R(m + me)}</b>`], ["Tip", "Raise n and the interval shrinks; ask for more confidence and it widens."]];
  } });

  mk("skewness-kurtosis", { graph: ({ x }) => { if (!x || !x.length) return null; const m = mean(x); return { xr: rngOf(x.concat([m])), pts: dots(x, "#4a90ff"), segs: [[m, 0, m, 0.4, "#f56565", true]], note: "A long tail on one side means skew. Red: the mean." }; }, exprF: `Measure the shape of the data <span class="dm-math">{x}</span>`, expr: `Measure the shape of the data <span class="dm-math">{x}</span>`, fields: [l("x", "data", "2, 3, 3, 4, 4, 4, 5, 12")], solve: ({ x }) => {
    if (x.length < 3) return "Need at least 3 numbers.";
    const m = mean(x), m2 = mean(x.map(a => (a - m) ** 2)), m3 = mean(x.map(a => (a - m) ** 3)), m4 = mean(x.map(a => (a - m) ** 4));
    if (m2 === 0) return "All numbers are equal: no spread.";
    const sk = m3 / m2 ** 1.5, ku = m4 / (m2 * m2) - 3;
    return [["Mean and spread", `mean = ${R(m)}, variance (÷n) = ${R(m2)}`], ["Skewness", `average (x − mean)³ ÷ spread³ = <b>${R(sk)}</b>: ${Math.abs(sk) < .5 ? "roughly symmetric" : sk > 0 ? "a long tail to the right" : "a long tail to the left"}`],
      ["Excess kurtosis", `average (x − mean)⁴ ÷ variance² − 3 = <b>${R(ku)}</b>: ${Math.abs(ku) < .5 ? "tails like a normal curve" : ku > 0 ? "heavy tails / outliers" : "light tails"}`]];
  } });

  mk("hypothesis-testing", { graph: ({ m, mu, s, n: sn }) => { if (!(sn >= 2 && s > 0)) return null; const t = (m - mu) / (s / Math.sqrt(sn)), at = Math.min(Math.abs(t), 3.9); return { xr: [-4, 4], fn: [{ f: pdfN }], area: [{ f: pdfN, a: at, b: 4, c: "rgba(245,101,101,.45)" }, { f: pdfN, a: -4, b: -at, c: "rgba(245,101,101,.45)" }], pts: [[Math.max(-3.9, Math.min(3.9, t)), pdfN(Math.max(-3.9, Math.min(3.9, t)))]], note: "Bell curve if H₀ is true. Amber: your t. Red tails: how extreme (the p-value). Drawn as a normal curve for simplicity." }; }, exprF: `Test <span class="dm-math">H₀: μ = {mu}</span> with sample mean <span class="dm-math">{m}</span>, sd <span class="dm-math">{s}</span>, <span class="dm-math">n = {n}</span>, at <span class="dm-math">α = {al}</span>`, expr: `Test the hypothesis<br><span class="dm-math">H₀: μ = {mu}</span><br>sample mean <span class="dm-math">{m}</span><br>sd <span class="dm-math">{s}</span><br><span class="dm-math">n = {n}</span><br>significance <span class="dm-math">α = {al}</span>`, fields: [n("m", "sample mean", 52), n("mu", "H₀ mean", 50), n("s", "sample sd", 6), n("n", "n", 25), n("al", "α", 0.05)], solve: ({ m, mu, s, n: sn, al }) => {
    if (sn < 2 || s <= 0 || al <= 0 || al >= 1) return "Need n ≥ 2, a positive sd and 0 < α < 1.";
    const df = Math.round(sn) - 1, se = s / Math.sqrt(sn), t = (m - mu) / se, p = 2 * (1 - tcdf(Math.abs(t), df)), tc = tcrit(1 - al / 2, df);
    return [["Hypotheses", `H₀: mean = ${R(mu)} &nbsp; H₁: mean ≠ ${R(mu)}`], ["Test statistic", `t = (${R(m)} − ${R(mu)}) ÷ (${R(s)} ÷ √${R(sn)}) = <b>${R(t, 3)}</b>, df = ${df}`],
      ["p-value", `<b>${pTxt(p)}</b> (critical t = ±${R(tc, 3)} at α = ${R(al)})`], ["Decision", p < al ? `p < α: <b>reject H₀</b>, the data disagree with ${R(mu)}.` : `p ≥ α: <b>keep H₀</b>, not enough evidence against ${R(mu)}.`]];
  } });

  mk("statistical-tests", { exprF: `Compare group 1 (mean <span class="dm-math">{m1}</span>, sd <span class="dm-math">{s1}</span>, <span class="dm-math">n = {n1}</span>) with group 2 (mean <span class="dm-math">{m2}</span>, sd <span class="dm-math">{s2}</span>, <span class="dm-math">n = {n2}</span>)`, expr: `Compare two groups<br>Group 1: mean <span class="dm-math">{m1}</span>, sd <span class="dm-math">{s1}</span>, <span class="dm-math">n = {n1}</span><br>Group 2: mean <span class="dm-math">{m2}</span>, sd <span class="dm-math">{s2}</span>, <span class="dm-math">n = {n2}</span>`, fields: [n("m1", "mean 1", 5.2), n("s1", "sd 1", 1.1), n("n1", "n₁", 30), n("m2", "mean 2", 4.6), n("s2", "sd 2", 1.3), n("n2", "n₂", 28)], solve: ({ m1, s1, n1, m2, s2, n2 }) => {
    if (n1 < 2 || n2 < 2 || s1 <= 0 || s2 <= 0) return "Each group needs n ≥ 2 and a positive sd.";
    const a = s1 * s1 / n1, b = s2 * s2 / n2, se = Math.sqrt(a + b), t = (m1 - m2) / se, df = (a + b) ** 2 / (a * a / (n1 - 1) + b * b / (n2 - 1)), p = 2 * (1 - tcdf(Math.abs(t), df));
    return [["Difference", `${R(m1)} − ${R(m2)} = ${R(m1 - m2)}`], ["Standard error", `√(${R(s1)}²/${R(n1)} + ${R(s2)}²/${R(n2)}) = ${R(se)}`], ["t statistic (Welch)", `${R(m1 - m2)} ÷ ${R(se)} = <b>${R(t, 3)}</b>, df ≈ ${R(df, 1)}`],
      ["p-value", `<b>${pTxt(p)}</b>`], ["Decision (α = 0.05)", p < .05 ? "<b>Significant</b>: the group means differ." : "<b>Not significant</b>: the difference could be chance."]];
  } });

  const xy = (x, y) => x.length !== y.length ? "x and y need the same number of values." : x.length < 3 ? "Need at least 3 pairs." : null;
  mk("correlation", { exprF: `Find the correlation of <span class="dm-math">x = ({x})</span> and <span class="dm-math">y = ({y})</span>`, expr: `Find the correlation<br><span class="dm-math">x = ({x})</span><br><span class="dm-math">y = ({y})</span>`, graph: ({ x, y }) => { if (!x || !y || x.length !== y.length || x.length < 2) return null; const mx = mean(x), my = mean(y), sxx = sum(x.map(u => (u - mx) ** 2)), sxy = sum(x.map((u, i) => (u - mx) * (y[i] - my))); const b = sxx ? sxy / sxx : 0, a = my - b * mx, lo = Math.min(...x), hi = Math.max(...x), w = (hi - lo) || 1; return { xr: [lo - w * .15, hi + w * .15], fn: sxx ? [{ f: u => a + b * u, c: "#f56565" }] : [], pts: x.map((u, i) => [u, y[i], "#4a90ff"]), note: "Blue dots: your data. Red: the best straight line." }; }, fields: [l("x", "x values", "1, 2, 3, 4, 5"), l("y", "y values", "2, 4, 5, 4, 6")], solve: ({ x, y }) => {
    const e = xy(x, y); if (e) return e;
    const mx = mean(x), my = mean(y), sxy = sum(x.map((a, i) => (a - mx) * (y[i] - my))), sxx = sum(x.map(a => (a - mx) ** 2)), syy = sum(y.map(b => (b - my) ** 2));
    if (!sxx || !syy) return "x and y both need some variation.";
    const r = sxy / Math.sqrt(sxx * syy), a = Math.abs(r);
    return [["Means", `x̄ = ${R(mx)}, ȳ = ${R(my)}`], ["Co-movement", `Σ(x−x̄)(y−ȳ) = ${R(sxy)}; Σ(x−x̄)² = ${R(sxx)}; Σ(y−ȳ)² = ${R(syy)}`], ["Correlation", `r = ${R(sxy)} ÷ √(${R(sxx)}·${R(syy)}) = <b>${R(r)}</b>`],
      ["Meaning", `${a > .7 ? "strong" : a > .4 ? "moderate" : "weak"} ${r >= 0 ? "positive" : "negative"} link; r² = ${R(r * r)} of the change in y goes with x.`]];
  } });

  mk("linear-regression", { exprF: `Fit a line to <span class="dm-math">x = ({x})</span> and <span class="dm-math">y = ({y})</span>, then predict at <span class="dm-math">x = {x0}</span>`, expr: `Fit a line<br><span class="dm-math">x = ({x})</span><br><span class="dm-math">y = ({y})</span><br>then predict at <span class="dm-math">x = {x0}</span>`, graph: ({ x, y }) => { if (!x || !y || x.length !== y.length || x.length < 2) return null; const mx = mean(x), my = mean(y), sxx = sum(x.map(u => (u - mx) ** 2)), sxy = sum(x.map((u, i) => (u - mx) * (y[i] - my))); const b = sxx ? sxy / sxx : 0, a = my - b * mx, lo = Math.min(...x), hi = Math.max(...x), w = (hi - lo) || 1; return { xr: [lo - w * .15, hi + w * .15], fn: sxx ? [{ f: u => a + b * u, c: "#f56565" }] : [], pts: x.map((u, i) => [u, y[i], "#4a90ff"]), note: "Blue dots: your data. Red: the best straight line." }; }, fields: [l("x", "x values", "1, 2, 3, 4, 5"), l("y", "y values", "2, 4, 5, 4, 6"), Object.assign(n("x0", "predict at x", 6), { opt: 1 })], solve: ({ x, y, x0 }) => {
    const e = xy(x, y); if (e) return e;
    const mx = mean(x), my = mean(y), sxy = sum(x.map((a, i) => (a - mx) * (y[i] - my))), sxx = sum(x.map(a => (a - mx) ** 2));
    if (!sxx) return "The x values must not all be equal.";
    const b1 = sxy / sxx, b0 = my - b1 * mx, ss = sum(y.map((b, i) => (b - (b0 + b1 * x[i])) ** 2)), st = sum(y.map(b => (b - my) ** 2));
    return [["Means", `x̄ = ${R(mx)}, ȳ = ${R(my)}`], ["Slope", `b₁ = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)² = ${R(sxy)} ÷ ${R(sxx)} = <b>${R(b1)}</b>`], ["Intercept", `b₀ = ȳ − b₁·x̄ = <b>${R(b0)}</b>`],
      ["Line", `ŷ = ${R(b0)} ${b1 < 0 ? "−" : "+"} ${R(Math.abs(b1))}·x`], ["Fit", `R² = ${st ? R(1 - ss / st) : "undefined"}`], ...(x0 === null ? [] : [["Prediction", `x = ${R(x0)} → ŷ = <b>${R(b0 + b1 * x0)}</b>`]])];
  } });

  mk("sampling", { exprF: `Population sd <span class="dm-math">σ = {sd}</span>. With <span class="dm-math">n = {n}</span> and <span class="dm-math">{cl}%</span> confidence, what is the margin? What n gives a margin of <span class="dm-math">{me}</span>?`, expr: `Estimate a margin of error<br><span class="dm-math">σ = {sd}</span><br><span class="dm-math">n = {n}</span><br>confidence <span class="dm-math">{cl}%</span><br>Which n gives a margin of <span class="dm-math">{me}</span>?`, fields: [n("sd", "population sd σ", 15), Object.assign(n("n", "sample size n", 36), { opt: 1 }), Object.assign(n("me", "wanted margin", 2.5), { opt: 1 }), n("cl", "confidence %", 95)], solve: ({ sd, n: sn, me, cl }) => {
    if (sn === null && me === null) return "Fill in the sample size n, the wanted margin, or both.";
    if (sd <= 0 || (sn !== null && sn < 1) || (me !== null && me <= 0) || cl <= 50 || cl >= 99.99) return "Use σ > 0, n ≥ 1, margin > 0 and confidence between 50 and 99.99.";
    const z = invNorm(1 - (1 - cl / 100) / 2), out = [];
    if (sn !== null) out.push(["Standard error", `σ ÷ √n = ${R(sd)} ÷ √${R(sn)} = <b>${R(sd / Math.sqrt(sn))}</b> (spread of sample means)`], ["Margin of error", `${R(cl)}% → z = ${R(z, 3)}, margin = z × σ ÷ √n = <b>${R(z * sd / Math.sqrt(sn))}</b>`], ["Quadruple n", `n = ${R(sn * 4)} halves it: ${R(sd / Math.sqrt(sn * 4))}`]);
    if (me !== null) { const need = Math.ceil((z * sd / me) ** 2); out.push(["Critical z", `${R(cl)}% → z = ${R(z, 3)}`],
      ["Sample needed", `n = (z·σ ÷ margin)² = (${R(z, 3)}·${R(sd)} ÷ ${R(me)})² → <b>${need}</b> people`]); }
    return out;
  } });

  mk("test-assumptions", { graph: ({ x }) => { if (!x || !x.length) return null; const m = mean(x); return { xr: rngOf(x.concat([m])), pts: dots(x, "#4a90ff"), segs: [[m, 0, m, 0.4, "#f56565", true]], note: "Look for a long tail or a far-away point. Red: the mean." }; }, exprF: `Check the assumptions for the sample <span class="dm-math">{x}</span>`, expr: `Check the assumptions for the sample <span class="dm-math">{x}</span>`, fields: [l("x", "sample", "12, 14, 15, 15, 16, 17, 18, 19, 21, 35")], solve: ({ x }) => {
    if (x.length < 4) return "Need at least 4 numbers.";
    const m = mean(x), m2 = mean(x.map(a => (a - m) ** 2)); if (!m2) return "All numbers are equal.";
    const sk = mean(x.map(a => (a - m) ** 3)) / m2 ** 1.5, ku = mean(x.map(a => (a - m) ** 4)) / (m2 * m2) - 3, q1 = quant(x, .25), q3 = quant(x, .75), lo = q1 - 1.5 * (q3 - q1), hi = q3 + 1.5 * (q3 - q1), out = x.filter(a => a < lo || a > hi);
    const ok = Math.abs(sk) < 1 && Math.abs(ku) < 2 && !out.length;
    return [["Sample size", `n = ${x.length} ${x.length >= 30 ? "(large: averages are close to normal anyway)" : "(small: shape matters)"}`], ["Shape", `skewness = ${R(sk)}, excess kurtosis = ${R(ku)} (aim for |skew| < 1, |kurt| < 2)`],
      ["Outliers", `Fences ${R(lo)} to ${R(hi)}: ${out.length ? "<b>outliers: " + L(out) + "</b>" : "none"}`], ["Verdict", ok ? "A t-test looks reasonable." : "Be careful: consider removing/checking outliers or a non-parametric test."]];
  } });

  mk("nonparametric", { graph: ({ a, b }) => { if (!a || !b) return null; return { xr: rngOf(a.concat(b)), pts: dots(a, "#4a90ff").concat(dots(b, "#f5a524")), note: "Blue: group 1. Amber: group 2. If one group sits mostly to the side of the other, the groups differ." }; }, exprF: `Compare group 1 = <span class="dm-math">({a})</span> with group 2 = <span class="dm-math">({b})</span>`, expr: `Compare two groups<br>group 1 = <span class="dm-math">({a})</span><br>group 2 = <span class="dm-math">({b})</span>`, fields: [l("a", "group 1", "12, 15, 14, 10, 18"), l("b", "group 2", "22, 19, 25, 17, 21, 20")], solve: ({ a, b }) => {
    const all = [...a.map(v => ({ v, g: 1 })), ...b.map(v => ({ v, g: 2 }))].sort((p, q) => p.v - q.v);
    for (let i = 0; i < all.length;) { let j = i; while (j + 1 < all.length && all[j + 1].v === all[i].v) j++; for (let k = i; k <= j; k++) all[k].r = (i + j) / 2 + 1; i = j + 1; }
    if (a.length < 2 || b.length < 2) return "Each group needs at least 2 numbers.";
    const n1 = a.length, n2 = b.length, r1 = sum(all.filter(o => o.g === 1).map(o => o.r)), u1 = r1 - n1 * (n1 + 1) / 2, u = Math.min(u1, n1 * n2 - u1);
    const N = n1 + n2, ties = {}; all.forEach(o => ties[o.v] = (ties[o.v] || 0) + 1); const tc = sum(Object.values(ties).map(t => t ** 3 - t));
    const mu = n1 * n2 / 2, sd = Math.sqrt(n1 * n2 / 12 * ((N + 1) - tc / (N * (N - 1)))); if (!(sd > 0)) return "All the values are equal, so there is nothing to rank apart.";
    const z = Math.min(0, (u - mu + 0.5) / sd), p = Math.min(1, 2 * Phi(z));
    return [["Rank everything together", all.map(o => `${R(o.v)}<sub>(g${o.g})</sub>→${R(o.r, 1)}`).join(" ")], ["Rank sum of group 1", `R₁ = <b>${R(r1, 1)}</b>`], ["U statistic", `U₁ = R₁ − n₁(n₁+1)/2 = ${R(u1, 1)}; U = smaller of U₁ and ${R(n1 * n2 - u1, 1)} = <b>${R(u, 1)}</b>`],
      ["Normal approximation", `z = (${R(u, 1)} − ${R(mu, 1)} + 0.5) ÷ ${R(sd)} = ${R(z, 3)} (with tie and continuity corrections), p ≈ <b>${pTxt(p)}</b>`], ["Decision (α = 0.05)", (n1 < 8 || n2 < 8 ? "With groups this small the normal approximation is rough (exact tables are better). " : "") + (p < .05 ? "p < 0.05: evidence that the groups differ." : "p ≥ 0.05: not enough evidence of a difference (that is not proof they are equal).")]];
  } });
})();
