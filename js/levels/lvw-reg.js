// Interactive widgets for "Linear Regression" (Statistics, lesson 8). Own code and wording.
// Registered on window.LVW, mounted by window.mountLvw (see lvw-arith.js) via data-lvw="<name>".
// Practice uses the shared engine in lvw-vec.js (LVW._practice), so load this file after it.
(function () {
  const MINUS = "\u2212";
  const num = (v, d) => { const s = String(Number(v.toFixed(d == null ? 2 : d))); return (s === "-0" ? "0" : s).replace("-", MINUS); };
  const par = (v) => v < 0 ? "(" + num(v) + ")" : num(v);
  const line = (b0, b1) => `ŷ = ${num(b0)} ${b1 < 0 ? MINUS : "+"} ${num(Math.abs(b1))}x`;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Five students: hours studied and test score (the same example as in the full notes)
  const HX = [1, 2, 3, 4, 5], HY = [52, 60, 71, 80, 88];
  const sse = (xs, ys, b0, b1) => xs.reduce((s, x, i) => s + (ys[i] - b0 - b1 * x) ** 2, 0);
  function fit(xs, ys) {
    const n = xs.length, mx = xs.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
    let sxx = 0, sxy = 0, sst = 0;
    xs.forEach((x, i) => { sxx += (x - mx) ** 2; sxy += (x - mx) * (ys[i] - my); sst += (ys[i] - my) ** 2; });
    const b1 = sxy / sxx, b0 = my - b1 * mx;
    return { mx, my, sxx, sxy, sst, b1, b0, ssr: sse(xs, ys, b0, b1) };
  }
  const r2of = (f) => f.sst < 1e-9 ? null : 1 - f.ssr / f.sst;
  const BEST = fit(HX, HY);

  // ---- drawing: a small scatter plot ----------------------------------------------
  const W = 400, H = 320, L = 40, R = 390, T = 14, B = 278;
  let uid = 0;
  function plot(o) {
    const id = "lvwR" + (++uid);
    const X = (v) => L + (v - o.x[0]) * (R - L) / (o.x[1] - o.x[0]), Y = (v) => B - (v - o.y[0]) * (B - T) / (o.y[1] - o.y[0]);
    const clip = `clip-path="url(#${id})"`, floor = o.zero ? 0 : o.y[0];
    let g = `<defs><clipPath id="${id}"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}"/></clipPath></defs>`;
    for (let v = o.x[0]; v <= o.x[1]; v += o.x[2]) {
      g += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${B}" stroke="currentColor" stroke-opacity="${v === o.x[0] ? 0.55 : 0.08}"/>`;
      if (!o.bare) g += `<text x="${X(v)}" y="${B + 16}" text-anchor="middle" font-size="11" fill="currentColor">${num(v)}</text>`;
    }
    for (let v = o.y[0]; v <= o.y[1]; v += o.y[2]) {
      g += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" stroke="currentColor" stroke-opacity="${v === floor ? 0.55 : 0.08}"/>`;
      if (!o.bare || v === 0) g += `<text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${num(v)}</text>`;
    }
    g += `<text x="${R}" y="${B + 34}" text-anchor="end" font-size="12" fill="currentColor">${o.xl}</text><text x="${L + 6}" y="${T + 12}" font-size="12" fill="currentColor">${o.yl}</text>`;
    return {
      X, Y,
      seg(x0, y0, x1, y1, a) { g += `<line ${clip} x1="${X(x0)}" y1="${Y(y0)}" x2="${X(x1)}" y2="${Y(y1)}" stroke="currentColor" ${a || ""}/>`; },
      dot(x, y, a) { g += `<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="currentColor" ${a || ""}/>`; },
      text(x, y, s, dx, dy, a) { g += `<text x="${X(x) + dx}" y="${Y(y) + dy}" font-size="12.5" fill="currentColor" ${a || ""}>${s}</text>`; },
      square(x, y0, y1) { const s = Math.abs(Y(y0) - Y(y1)); g += `<rect ${clip} class="lvw-move" x="${X(x)}" y="${Math.min(Y(y0), Y(y1))}" width="${s}" height="${s}" fill="currentColor" fill-opacity="0.13" stroke="currentColor" stroke-opacity="0.5"/>`; },
      raw(s) { g += s; },
      html: () => g
    };
  }
  const MAIN = 'class="lvw-move" stroke-width="3"', MISS = 'stroke-width="1.8" stroke-dasharray="4 3" stroke-opacity="0.7"';
  const svgTag = (label, cls) => `<svg class="lvw-svg lvw-plane ${cls || ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"></svg>`;
  const range = (cls, text, min, max, step, val) => `<label class="lvw-range"><span>${text}: <b class="${cls}-v"></b></span><input type="range" class="${cls}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;

  // ---- widget: fit the line by hand -------------------------------------------------
  function regfit(el) {
    el.classList.add("lvw-box", "lvw-two");
    el.innerHTML = `${svgTag("Five students, your line, and a square on every miss")}
      <div>
        <p class="lvw-big f-eq"></p>
        ${range("f-b0", "Start height (intercept)", 20, 80, 0.2, 60)}
        ${range("f-b1", "Tilt (slope)", -5, 20, 0.1, 3)}
        <p class="lvw-read" aria-live="polite">All squares together: <b class="f-sse"></b></p>
        <p class="lvw-fb f-tip" aria-live="polite"></p>
        <div class="lvw-row"><button type="button" class="btn small f-best">Show the best line</button><button type="button" class="btn small f-reset">Start over</button></div>
      </div>`;
    const q = (s) => el.querySelector(s);
    const draw = () => {
      const b0 = +q(".f-b0").value, b1 = +q(".f-b1").value, s = sse(HX, HY, b0, b1);
      const p = plot({ x: [0, 6, 1], y: [30, 100, 10], xl: "hours studied", yl: "score" });
      HX.forEach((x, i) => p.square(x, HY[i], b0 + b1 * x));
      p.seg(0, b0, 6, b0 + 6 * b1, MAIN);
      HX.forEach((x, i) => p.dot(x, HY[i]));
      q("svg").innerHTML = p.html();
      q(".f-eq").textContent = line(b0, b1);
      q(".f-b0-v").textContent = num(b0); q(".f-b1-v").textContent = num(b1);
      q(".f-sse").textContent = num(s, 1);
      const left = fit(HX, HX.map((x, i) => HY[i] - b0 - b1 * x)), m = left.my, t = left.b1;
      q(".f-tip").textContent = s < BEST.ssr + 0.05 ? "This is the best line. No other straight line gets below 2.4."
        : s < 12 ? "Very close. The best possible total is 2.4."
        : Math.abs(t) > 0.6 ? (t > 0 ? "Too flat: the points climb faster than the line. Raise the tilt." : "Too steep: the line climbs faster than the points. Lower the tilt.")
        : m > 0 ? "The tilt is about right, but the line sits too low. Raise the start." : "The tilt is about right, but the line sits too high. Lower the start.";
    };
    const set = (a, b) => { q(".f-b0").value = a; q(".f-b1").value = b; draw(); };
    el.querySelectorAll("input").forEach(i => i.addEventListener("input", draw));
    q(".f-best").addEventListener("click", () => set(42.6, 9.2));
    q(".f-reset").addEventListener("click", () => set(60, 3));
    draw();
  }

  // ---- widget: use the line to predict ------------------------------------------------
  function regpred(el) {
    el.classList.add("lvw-box", "lvw-two");
    el.innerHTML = `${svgTag("The fitted line with your chosen number of hours marked")}
      <div>
        ${range("p-x", "Hours studied", 0, 10, 0.5, 3.5)}
        <p class="lvw-big lvw-vq p-eq" aria-live="polite"></p>
        <p class="lvw-read p-more"></p>
        <p class="lvw-fb p-tip" aria-live="polite"></p>
      </div>`;
    const q = (s) => el.querySelector(s), at = (x) => BEST.b0 + BEST.b1 * x;
    const draw = () => {
      const x = +q(".p-x").value, y = at(x), dash = 'class="lvw-move" stroke-width="2" stroke-dasharray="5 5"';
      const p = plot({ x: [0, 10, 1], y: [20, 140, 20], xl: "hours studied", yl: "predicted score" });
      p.seg(0, 100, 10, 100, 'stroke-opacity="0.5"'); p.text(10, 100, "top mark: 100", 0, 16, 'text-anchor="end"');
      p.seg(0, at(0), 1, at(1), dash); p.seg(1, at(1), 5, at(5), MAIN); p.seg(5, at(5), 10, at(10), dash);
      HX.forEach((h, i) => p.dot(h, HY[i], 'fill-opacity="0.45"'));
      p.seg(x, 20, x, y, MISS); p.seg(0, y, x, y, MISS); p.dot(x, y, 'class="lvw-move"');
      q("svg").innerHTML = p.html();
      q(".p-x-v").textContent = num(x);
      q(".p-eq").textContent = `42.6 + 9.2 × ${num(x)} = ${num(y)}`;
      q(".p-more").textContent = `One more hour adds 9.2: at ${num(x + 1)} the line says ${num(y + 9.2)}.`;
      q(".p-tip").textContent = x === 0 ? "This is the intercept, the prediction for zero hours. Nobody in the data studied zero hours, so read it as the height where the line starts."
        : x < 1 ? "Below the data. Nobody studied this little, so this is a guess."
        : x <= 5 ? "Inside the data (1 to 5 hours). This is where the line has evidence behind it."
        : y > 100 ? "Above the top mark. The line does not know that a test stops at 100. Outside the data it just keeps climbing."
        : "Outside the data. Nobody studied this long, so the line is only guessing.";
    };
    q("input").addEventListener("input", draw); draw();
  }

  // ---- widget: who did the line miss? ---------------------------------------------------
  const NAMES = ["Ana", "Ben", "Cleo", "Dan", "Eli", "Fay"];
  const ASK = [
    { t: "Who beat the prediction by the most?", pick: (r) => r.indexOf(Math.max(...r)), yes: "The point furthest above the line has the largest positive residual.", no: (v) => v < 0 ? "Below the line, so the score was lower than predicted." : "Above the line, yes, but someone else is further above it." },
    { t: "Who fell short of the prediction by the most?", pick: (r) => r.indexOf(Math.min(...r)), yes: "The point furthest below the line has the most negative residual.", no: (v) => v > 0 ? "Above the line, so the score was higher than predicted." : "Below the line, yes, but someone else is further below it." },
    { t: "Whose score did the line predict best?", pick: (r) => r.findIndex(v => Math.abs(v) === Math.min(...r.map(Math.abs))), yes: "The residual closest to 0 is the smallest miss. The sign does not matter here.", no: () => "Someone else is closer to the line. Compare the vertical gaps." }
  ];
  function regmiss(el) {
    el.classList.add("lvw-box", "lvw-two");
    el.innerHTML = `${svgTag("Six students around a line. Click a student, or use the name buttons.")}
      <div>
        <p class="lvw-big lvw-vq m-q"></p>
        <div class="lvw-chips" role="group" aria-label="Student">${NAMES.map((n, i) => `<button type="button" class="lvw-chip" data-i="${i}">${n}</button>`).join("")}</div>
        <p class="lvw-fb" aria-live="polite" hidden></p>
        <div class="lvw-row"><button type="button" class="btn small m-new">Next question</button></div>
      </div>`;
    const q = (s) => el.querySelector(s), fb = q(".lvw-fb");
    let kind = 0, res, shown, done;
    const draw = () => {
      const p = plot({ x: [0, 7, 1], y: [30, 110, 10], xl: "hours studied", yl: "score" });
      p.seg(0, 40, 7, 96, MAIN);
      p.text(7, 30, "ŷ = 40 + 8x", -8, -10, 'text-anchor="end"');
      NAMES.forEach((n, i) => {
        const x = i + 1, y = 40 + 8 * x + res[i];
        if (shown.has(i)) p.seg(x, 40 + 8 * x, x, y, MISS);
        p.raw(`<g data-i="${i}" class="m-pt"><circle cx="${p.X(x)}" cy="${p.Y(y)}" r="17" fill="transparent"/>`);
        p.dot(x, y, done && i === ASK[kind].pick(res) ? 'class="lvw-move"' : "");
        p.text(x, y, n, 0, res[i] > 0 ? -11 : 21, 'text-anchor="middle"');
        p.raw("</g>");
      });
      q("svg").innerHTML = p.html();
    };
    const fresh = () => {
      res = shuffle([12, -14, 7, -8, 2, -5]); shown = new Set(); done = false; fb.hidden = true;
      q(".m-q").textContent = ASK[kind].t;
      el.querySelectorAll(".lvw-chip").forEach(c => c.classList.remove("on")); draw();
    };
    const choose = (i) => {
      if (done) return;
      const pr = 40 + 8 * (i + 1), A = ASK[kind], ok = i === A.pick(res);
      shown.add(i); done = ok; fb.hidden = false;
      fb.innerHTML = `${ok ? "Yes. " : ""}${NAMES[i]}: actual ${pr + res[i]} ${MINUS} predicted ${pr} = <b>${num(res[i])}</b>. ${ok ? A.yes : A.no(res[i])}`;
      el.querySelectorAll(".lvw-chip").forEach((c, k) => c.classList.toggle("on", k === i)); draw();
    };
    q("svg").addEventListener("click", (e) => { const g = e.target.closest("[data-i]"); if (g) choose(+g.dataset.i); });
    el.querySelectorAll(".lvw-chip").forEach(c => c.addEventListener("click", () => choose(+c.dataset.i)));
    q(".m-new").addEventListener("click", () => { kind = (kind + 1) % 3; fresh(); });
    fresh();
  }

  // ---- widget: work out the best line ----------------------------------------------------
  function regcalc(el) {
    el.classList.add("lvw-box");
    el.innerHTML = `
      <p class="lvw-label">Change any score and every step follows.</p>
      <div class="lvw-scroll"><table class="lvw-grid lvw-calc">
        <thead><tr><th>Hours x</th><th>Score y</th><th>x ${MINUS} mean</th><th>y ${MINUS} mean</th><th>Product</th><th>(x ${MINUS} mean)²</th></tr></thead>
        <tbody>${HX.map((x, i) => `<tr><td>${x}</td><td class="lvw-fields"><input type="number" min="0" max="100" value="${HY[i]}" aria-label="Score for ${x} hours"></td><td></td><td></td><td></td><td></td></tr>`).join("")}</tbody>
        <tfoot><tr><td class="c-mx"></td><td class="c-my"></td><td></td><td></td><td class="c-sxy"></td><td class="c-sxx"></td></tr></tfoot></table></div>
      <ol class="lvw-trace" aria-live="polite"></ol>
      <p class="lvw-py"></p>`;
    const q = (s) => el.querySelector(s), ins = [...el.querySelectorAll("input")];
    const val = (i) => Math.max(0, Math.min(100, Math.round(Number(i.value) || 0)));
    const draw = () => {
      const ys = ins.map(val), f = fit(HX, ys);
      el.querySelectorAll("tbody tr").forEach((tr, i) => {
        const dx = HX[i] - f.mx, dy = ys[i] - f.my;
        [dx, dy, dx * dy, dx * dx].forEach((v, k) => { tr.children[k + 2].textContent = num(v); });
      });
      q(".c-mx").textContent = "mean " + num(f.mx); q(".c-my").textContent = "mean " + num(f.my);
      q(".c-sxy").textContent = "sum " + num(f.sxy); q(".c-sxx").textContent = "sum " + num(f.sxx);
      q(".lvw-trace").innerHTML = [
        ["Slope: divide the two sums", `${num(f.sxy)} ÷ ${num(f.sxx)} = <b>${num(f.b1)}</b>`],
        ["Intercept: the line must pass through the two means", `${num(f.my)} ${MINUS} ${par(f.b1)} × ${num(f.mx)} = <b>${num(f.b0)}</b>`],
        ["The line", line(f.b0, f.b1)]
      ].map(r => `<li><span class="lvw-rung">${r[0]}</span><span class="lvw-line">${r[1]}</span></li>`).join("");
      q(".lvw-py").innerHTML = `In Python: <code>np.polyfit([1, 2, 3, 4, 5], [${ys.join(", ")}], 1)</code> returns the slope first, then the intercept: <b>${num(f.b1)}</b> and <b>${num(f.b0)}</b>.`;
    };
    ins.forEach(i => { i.addEventListener("input", draw); i.addEventListener("change", () => { i.value = val(i); draw(); }); });
    draw();
  }

  // ---- widget: R² as "better than guessing the average" --------------------------------------
  // The scatter pattern sums to 0 and is flat against x, so the best line stays 42 + 6x at every setting.
  const NX = [1, 2, 3, 4, 5, 6, 7, 8];
  const NE = (() => { const raw = [1, -1.4, 0.9, 0.5, -1.2, 1.3, -1.1, 0.4], f = fit(NX, raw); return raw.map((v, i) => v - f.b0 - f.b1 * NX[i]); })();
  function regr2(el) {
    el.classList.add("lvw-box");
    el.innerHTML = `${range("r-k", "How scattered are the points", 0, 20, 1, 6)}
      <div class="lvw-vs lvw-pair">
        <div><p class="lvw-label">Always guess the average</p>${svgTag("Misses measured from the average", "r-a")}<p class="lvw-eq r-at"></p></div>
        <div><p class="lvw-label">Use the line</p>${svgTag("Misses measured from the line", "r-b")}<p class="lvw-eq r-bt"></p></div>
      </div>
      <p class="lvw-big lvw-vq r-eq" aria-live="polite"></p>
      <p class="r-say"></p>`;
    const q = (s) => el.querySelector(s);
    const draw = () => {
      const k = +q(".r-k").value, ys = NX.map((x, i) => 42 + 6 * x + k * NE[i]), f = fit(NX, ys), r2 = r2of(f);
      [["a", f.my, 0], ["b", f.b0, f.b1]].forEach(([c, b0, b1]) => {
        const p = plot({ x: [0, 9, 1], y: [10, 120, 10], xl: "", yl: "", bare: true });
        NX.forEach((x, i) => p.seg(x, ys[i], x, b0 + b1 * x, MISS));
        p.seg(0, b0, 9, b0 + 9 * b1, c === "b" ? MAIN : 'stroke-width="2.4"');
        NX.forEach((x, i) => p.dot(x, ys[i]));
        q(".r-" + c).innerHTML = p.html();
      });
      const res = Math.round(f.ssr), tot = Math.round(f.sst);
      q(".r-k-v").textContent = k === 0 ? "not at all" : k < 8 ? "a little" : k < 15 ? "quite a lot" : "a lot";
      q(".r-at").innerHTML = `Squared misses: <b>${tot}</b>`; q(".r-bt").innerHTML = `Squared misses: <b>${res}</b>`;
      q(".r-eq").innerHTML = `R² = 1 ${MINUS} ${res} ÷ ${tot} ${k === 0 ? "=" : "≈"} <b>${num(r2)}</b>`;
      q(".r-say").textContent = k === 0 ? "Every point is on the line, so nothing is left over. R² is 1." : `The line removes ${Math.round(r2 * 100)}% of the squared misses you had with the average. The slope is 6 at every setting: R² says how tight the points are, not how steep the line is.`;
    };
    q("input").addEventListener("input", draw); draw();
  }

  // ---- widget: read the residual plot ---------------------------------------------------------
  const noise = (s) => (Math.random() * 2 - 1) * s;
  const PATT = [
    { n: "Nothing left", gen: () => noise(5.5), yes: "A band with no shape around 0. The line took everything a line can take.", say: "has no shape: the dots are spread evenly above and below 0 all the way" },
    { n: "A curve", gen: (x) => 0.45 * (x - 5) ** 2 - 3.7 + noise(1.5), yes: "The line is too high in the middle and too low at both ends. The real pattern bends, so add x² or transform the data.", say: "bends: high at both ends, low in the middle" },
    { n: "A funnel", gen: (x, i) => (i % 2 ? 1 : -1) * (0.3 + 0.7 * Math.random()) * (0.4 + 0.95 * x), yes: "Misses grow with the prediction. The line may be fine, but its usual margins of error are not. Try a log of y or robust errors.", say: "starts narrow on the left and gets wide on the right" },
    { n: "One odd point", gen: (x, i) => i === 19 ? 10.5 : noise(2.4), yes: "One point sits far from the rest. Check it for a typing error, then see how much the line moves without it.", say: "is a calm band with one dot far away from it" }
  ];
  function regplot(el) {
    el.classList.add("lvw-box", "lvw-two");
    el.innerHTML = `${svgTag("A residual plot: predictions across, residuals up")}
      <div>
        <p class="lvw-big lvw-vq">What did the line leave behind?</p>
        <div class="lvw-chips" role="group" aria-label="Pattern">${PATT.map((p, i) => `<button type="button" class="lvw-chip" data-i="${i}">${p.n}</button>`).join("")}</div>
        <p class="lvw-fb" aria-live="polite" hidden></p>
        <div class="lvw-row"><button type="button" class="btn small t-new">Another plot</button><span class="lvw-cap t-score"></span></div>
      </div>`;
    const q = (s) => el.querySelector(s), fb = q(".lvw-fb");
    let bag = [], cur = -1, tried, done, ok = 0, seen = 0;
    const fresh = () => {
      if (!bag.length) { bag = shuffle([0, 1, 2, 3]); if (bag[0] === cur) bag.reverse(); }
      cur = bag.shift(); tried = done = false; fb.hidden = true;
      el.querySelectorAll(".lvw-chip").forEach(c => c.classList.remove("on"));
      const p = plot({ x: [0, 10, 1], y: [-12, 12, 4], xl: "predicted value", yl: "residual", bare: true, zero: true });
      for (let i = 0; i < 28; i++) { const x = 0.4 + i * 0.34; p.dot(x, PATT[cur].gen(x, i), 'fill-opacity="0.75"'); }
      q("svg").innerHTML = p.html();
    };
    el.querySelectorAll(".lvw-chip").forEach(c => c.addEventListener("click", () => {
      if (done) return;
      const i = +c.dataset.i, right = i === cur;
      if (!tried) { seen++; if (right) ok++; }
      tried = true; done = right; fb.hidden = false;
      el.querySelectorAll(".lvw-chip").forEach(b => b.classList.toggle("on", b === c));
      fb.textContent = right ? "Yes. " + PATT[cur].yes : `Not this one. "${PATT[i].n}" ${PATT[i].say}.`;
      q(".t-score").textContent = `${ok} of ${seen} right on the first click`;
    }));
    q(".t-new").addEventListener("click", fresh);
    fresh();
  }

  // ---- widget: one point pulls the line ---------------------------------------------------------
  function regpull(el) {
    el.classList.add("lvw-box", "lvw-two");
    el.innerHTML = `${svgTag("The line with the true score, and the line after you move the last point")}
      <div>
        ${range("u-y", "Score typed for the 5-hour student", 0, 100, 1, 58)}
        <p class="lvw-big u-eq" aria-live="polite"></p>
        <p class="lvw-read u-r"></p>
        <p class="lvw-fb u-tip" aria-live="polite"></p>
        <div class="lvw-row"><button type="button" class="btn small u-back">Back to the true score, 88</button></div>
      </div>`;
    const q = (s) => el.querySelector(s);
    const draw = () => {
      const v = +q(".u-y").value, ys = HY.slice(0, 4).concat(v), f = fit(HX, ys);
      const p = plot({ x: [0, 6, 1], y: [0, 110, 10], xl: "hours studied", yl: "score" });
      p.seg(0, BEST.b0, 6, BEST.b0 + 6 * BEST.b1, MISS);
      p.seg(0, f.b0, 6, f.b0 + 6 * f.b1, MAIN);
      HX.forEach((x, i) => p.dot(x, ys[i], i === 4 ? 'class="lvw-move"' : ""));
      q("svg").innerHTML = p.html();
      q(".u-y-v").textContent = v;
      q(".u-eq").textContent = line(f.b0, f.b1);
      q(".u-r").textContent = v === 88 ? `Slope 9.2, R² = ${num(r2of(f), 3)}.` : `Slope ${num(f.b1)} instead of 9.2. R² = ${num(r2of(f), 3)} instead of ${num(r2of(BEST), 3)}.`;
      q(".u-tip").textContent = v === 88 ? "The true score. Both lines are the same."
        : Math.abs(f.b1) < 1e-9 ? "The line is flat: one point hid the whole pattern."
        : f.b1 < 0 ? "Four students still climb, but now the line says that more study goes with lower scores. One point did that."
        : `Only one of five points moved, and the slope changed by ${num(Math.abs(f.b1 - BEST.b1))}.`;
    };
    q("input").addEventListener("input", draw);
    q(".u-back").addEventListener("click", () => { q(".u-y").value = 88; draw(); });
    draw();
  }

  // ---- widget: four traps ---------------------------------------------------------------------
  const TRAPS = [
    { h: "The slope is for one unit", bad: "3 more hours: +9.2", good: "3 more hours: +27.6", why: "The slope is the change for one more hour. For three hours, multiply: 3 × 9.2." },
    { h: "Actual first, then predicted", bad: "46 − 40 = 6", good: "40 − 46 = −6", why: "Here the score is 40 and the line said 46. A minus means the point is below the line." },
    { h: "A high R² is not proof", bad: "R² = 0.95, so a line is right", good: "R² = 0.95, now plot it", why: "A gentle curve can still reach 0.95 with a straight line. The residual plot shows the bend, R² does not." },
    { h: "Goes with, not causes", bad: "An hour causes +9.2", good: "An hour goes with +9.2", why: "Keen students may study more and also score more. A randomised experiment can separate the two; a line alone cannot." }
  ];
  function regtraps(el) {
    el.classList.add("lvw-traps");
    el.innerHTML = TRAPS.map(t => `<div class="lvw-trap"><h4>${t.h}</h4>
      <p class="lvw-eq lvw-bad"><s>${t.bad}</s></p><p class="lvw-eq lvw-good">${t.good}</p><p>${t.why}</p></div>`).join("");
  }

  // ---- practice ---------------------------------------------------------------------------------
  const r4 = (v) => Number(v.toFixed(4));
  const THINGS = [["Ad budget", "sales"], ["Size", "price"], ["Hours", "score"], ["Temperature", "ice creams"]];
  const GEN = [
    () => { // predict
      const b0 = rnd(5, 60), b1 = rnd(2, 9) * (Math.random() < 0.25 ? -1 : 1), x = rnd(2, 9);
      return { q: `${line(b0, b1)}. What does the line predict at x = ${x}?`, ans: b0 + b1 * x,
        wrong: [[(b0 + b1) * x, "You added before multiplying. The slope times x comes first."], [b1 * x, "That is only the slope part. Add the intercept."], [b0 + b1 + x, "The slope multiplies x. It is not added to it."], [b0 - b1 * x, "Check the sign in front of the slope."]],
        hint: "Put x into the line. Multiply by the slope first, then add the intercept.",
        sol: [`Slope part: ${par(b1)} × ${x} = ${num(b1 * x)}`, `Add the intercept: ${b0} + ${par(b1 * x)} = ${num(b0 + b1 * x)}`] };
    },
    () => { // residual
      const b0 = rnd(5, 40), b1 = rnd(2, 8), x = rnd(2, 8), pr = b0 + b1 * x; let e; do { e = rnd(-12, 12); } while (!e);
      return { q: `${line(b0, b1)}. At x = ${x} the actual value is ${num(pr + e)}. What is the residual?`, ans: e,
        wrong: [[-e, `The size is right, the order is not. Residual = actual ${MINUS} predicted.`], [pr, "That is the prediction. Now subtract it from the actual value."], [pr + e, "That is the actual value. Take the prediction away from it."]],
        hint: `First work out the prediction. Then actual ${MINUS} predicted.`,
        sol: [`Predicted: ${b0} + ${b1} × ${x} = ${pr}`, `Residual: ${num(pr + e)} ${MINUS} ${pr} = ${num(e)}`] };
    },
    () => { // slope or intercept
      const b1 = rnd(2, 9), mx = rnd(2, 8);
      if (Math.random() < 0.5) {
        const sxx = [4, 8, 10, 20][rnd(0, 3)], sxy = b1 * sxx;
        return { q: `The products add up to ${sxy}. The squares of (x ${MINUS} mean) add up to ${sxx}. What is the slope?`, ans: b1,
          wrong: [[r4(sxx / sxy), "Upside down. The products go on top."], [sxy * sxx, "You multiplied. Divide the two sums."], [sxy - sxx, "You subtracted. Divide the two sums."]],
          hint: "Slope = sum of the products ÷ sum of the squares.", sol: [`Slope: ${sxy} ÷ ${sxx} = ${b1}`] };
      }
      const b0 = rnd(3, 40), my = b0 + b1 * mx;
      return { q: `The mean of x is ${mx}, the mean of y is ${my} and the slope is ${b1}. What is the intercept?`, ans: b0,
        wrong: [[my + b1 * mx, "You added. Walk back from the mean to x = 0, so subtract."], [my - b1, "Subtract the slope times the mean of x, not the slope alone."], [b1 * mx, "That is the part to take away from the mean of y."], [my - mx, "Multiply the mean of x by the slope before you subtract."]],
        hint: `Intercept = mean of y ${MINUS} slope × mean of x.`,
        sol: [`Slope × mean of x: ${b1} × ${mx} = ${b1 * mx}`, `Intercept: ${my} ${MINUS} ${b1 * mx} = ${b0}`] };
    },
    () => { // R squared
      const tot = [40, 60, 80, 100, 200, 400][rnd(0, 5)]; let p; do { p = rnd(1, 19) * 5; } while (p === 50 || (tot * p) % 100);
      const res = tot * p / 100, a = r4(1 - p / 100);
      return { q: `Squared misses: ${res} from the line, ${tot} from the average. What is R²?`, ans: a,
        wrong: [[r4(p / 100), "That is the share the line left over. Take it away from 1."], [100 - p, "Right idea, as a percent. Write R² as a number from 0 to 1."], [r4(tot / res), "Upside down. Divide the line's misses by the average's misses."], [tot - res, "That is how much was removed. Divide it by the starting amount."]],
        hint: `R² = 1 ${MINUS} (misses from the line ÷ misses from the average).`,
        sol: [`Left over: ${res} ÷ ${tot} = ${r4(p / 100)}`, `R²: 1 ${MINUS} ${r4(p / 100)} = ${a}`] };
    },
    () => { // what the slope says
      const b0 = rnd(10, 60), b1 = rnd(2, 9), k = rnd(2, 6), t = THINGS[rnd(0, 3)];
      if (Math.random() < 0.5) return { q: `Predicted ${t[1]} = ${b0} + ${b1} × ${t[0].toLowerCase()}. ${t[0]} goes up by ${k}. By how much does the prediction change?`, ans: b1 * k,
        wrong: [[b0 + b1 * k, "That is a whole prediction. For a change, the intercept cancels out."], [b1, `That is the change for one unit. Here there are ${k}.`], [b1 + k, "Multiply the slope by the number of units."]],
        hint: "The intercept is in both predictions, so only the slope part changes.", sol: [`${k} units × ${b1} per unit = ${b1 * k}`] };
      const x = rnd(2, 8), y = b0 + b1 * x, y2 = b0 + b1 * (x + k);
      return { q: `A line predicts ${y} at x = ${x} and ${y2} at x = ${x + k}. What is its slope?`, ans: b1,
        wrong: [[y2 - y, `That is the change over ${k} units. The slope is for one unit.`]],
        hint: "Change in the prediction ÷ change in x.", sol: [`Change in the prediction: ${y2} ${MINUS} ${y} = ${y2 - y}`, `Change in x: ${x + k} ${MINUS} ${x} = ${k}`, `Slope: ${y2 - y} ÷ ${k} = ${b1}`] };
    }
  ];
  const regprac = (el) => window.LVW._practice(el, GEN, ["Predict", "Residual", "Slope and intercept", "R²", "What the slope says"]);

  window.LVW = window.LVW || {};
  Object.assign(window.LVW, { regfit, regpred, regmiss, regcalc, regr2, regplot, regpull, regtraps, regprac, _regGen: GEN });
})();
