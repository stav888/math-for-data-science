// Interactive widgets for "Vectors" (Linear Algebra, lesson 1). Own code and wording.
// Registered on window.LVW, mounted by window.mountLvw (see lvw-arith.js) via data-lvw="<name>".
(function () {
  const MINUS = "\u2212";
  const num = (v) => { const s = String(Number(v.toFixed(4))); return s.replace("-", MINUS); };
  const pair = (x, y) => "(" + num(x) + ", " + num(y) + ")";
  const clamp = (v, lim) => Math.max(-lim, Math.min(lim, Math.round(Number(v) || 0)));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let uid = 0;

  // ---- drawing: a plane with arrows ---------------------------------------------
  const W = 420, H = 360, CX = 210, CY = 180, U = 17;
  const px = (x) => CX + x * U, py = (y) => CY - y * U;
  function plane(id) {
    let g = "";
    for (let i = -12; i <= 12; i++) {
      g += `<line x1="${px(i)}" y1="0" x2="${px(i)}" y2="${H}" stroke="currentColor" stroke-opacity="${i === 0 ? 0.55 : 0.1}" stroke-width="${i === 0 ? 1.6 : 1}"/>`;
    }
    for (let j = -10; j <= 10; j++) {
      g += `<line x1="0" y1="${py(j)}" x2="${W}" y2="${py(j)}" stroke="currentColor" stroke-opacity="${j === 0 ? 0.55 : 0.1}" stroke-width="${j === 0 ? 1.6 : 1}"/>`;
    }
    return `<defs><marker id="${id}" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 z" fill="currentColor"/></marker><marker id="${id}r" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path class="lvw-move" d="M0,0 L9,4.5 L0,9 z" fill="currentColor"/></marker></defs>${g}`;
  }
  function arrow(id, x0, y0, x1, y1, o) {
    o = o || {};
    if (x0 === x1 && y0 === y1) return `<circle cx="${px(x1)}" cy="${py(y1)}" r="4" fill="currentColor"/>`;
    return `<line x1="${px(x0)}" y1="${py(y0)}" x2="${px(x1)}" y2="${py(y1)}" stroke="currentColor" stroke-width="${o.w || 2.6}" ${o.dash ? 'stroke-dasharray="5 4"' : ""} stroke-opacity="${o.op || 1}" marker-end="url(#${id}${o.main ? "r" : ""})"${o.main ? ' class="lvw-move"' : ""}/>`;
  }
  const label = (x, y, t, dx, dy) => `<text x="${px(x) + (dx || 8)}" y="${py(y) + (dy || -8)}" font-size="13" font-weight="800" fill="currentColor" stroke="var(--paper)" stroke-width="3" paint-order="stroke">${esc(t)}</text>`;

  function field(lbl, cls, val, lim) {
    const nm = {"va-x":"a, first entry","va-y":"a, second entry","vb-x":"b, first entry","vb-y":"b, second entry",vx:"v, first entry",vy:"v, second entry"}[cls] || lbl;
    return `<label>${lbl} <input type="number" aria-label="${nm}" class="${cls}" min="${-lim}" max="${lim}" step="1" value="${val}"></label>`;
  }

  // ---- widget: vector playground -----------------------------------------------
  function vecplay(el) {
    const id = "lvwV" + (++uid);
    el.classList.add("lvw-box");
    el.innerHTML = `
      <div class="lvw-row lvw-fields">
        <span class="lvw-vf"><b>a</b> = ( ${field("", "va-x", 3, 5)} , ${field("", "va-y", 2, 5)} )</span>
        <span class="lvw-vf"><b>b</b> = ( ${field("", "vb-x", 1, 5)} , ${field("", "vb-y", 3, 5)} )</span>
        <span class="lvw-vf"><label>k <input type="number" class="vk" min="-4" max="4" step="1" value="2"></label></span>
      </div>
      <div class="lvw-chips lvw-ops" role="group" aria-label="Operation">
        <button type="button" class="lvw-chip on" data-op="add">a + b</button>
        <button type="button" class="lvw-chip" data-op="sub">a ${MINUS} b</button>
        <button type="button" class="lvw-chip" data-op="scale">k \u00d7 a</button>
      </div>
      <svg class="lvw-svg lvw-plane" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vectors drawn as arrows from the origin"></svg>
      <p class="lvw-stagevec" aria-live="polite"></p>
      <p class="lvw-py" hidden></p>`;
    const q = (s) => el.querySelector(s), svg = q("svg");
    let op = "add";
    const draw = () => {
      const ax = clamp(q(".va-x").value, 5), ay = clamp(q(".va-y").value, 5), bx = clamp(q(".vb-x").value, 5), by = clamp(q(".vb-y").value, 5), k = clamp(q(".vk").value, 4);
      let rx, ry, words, py;
      let body = plane(id) + arrow(id, 0, 0, ax, ay, { op: 0.55 }) + label(ax, ay, "a");
      if (op === "add") {
        rx = ax + bx; ry = ay + by;
        body += arrow(id, 0, 0, bx, by, { op: 0.55 }) + label(bx, by, "b") + arrow(id, ax, ay, rx, ry, { dash: 1, w: 2 });
        words = `<b>a + b</b> = ${pair(ax, ay)} + ${pair(bx, by)} = (${num(ax)} + ${num(bx)}, ${num(ay)} + ${num(by)}) = <b>${pair(rx, ry)}</b>`;
        py = `np.array([${ax}, ${ay}]) + np.array([${bx}, ${by}])`;
      } else if (op === "sub") {
        rx = ax - bx; ry = ay - by;
        body += arrow(id, 0, 0, bx, by, { op: 0.55 }) + label(bx, by, "b") + arrow(id, bx, by, ax, ay, { dash: 1, w: 2 });
        words = `<b>a ${MINUS} b</b> = ${pair(ax, ay)} ${MINUS} ${pair(bx, by)} = (${num(ax)} ${MINUS} ${num(bx)}, ${num(ay)} ${MINUS} ${num(by)}) = <b>${pair(rx, ry)}</b>. It is the arrow from b to a.`;
        py = `np.array([${ax}, ${ay}]) - np.array([${bx}, ${by}])`;
      } else {
        rx = k * ax; ry = k * ay;
        words = `<b>k \u00d7 a</b> = ${num(k)} \u00d7 ${pair(ax, ay)} = (${num(k)} \u00d7 ${num(ax)}, ${num(k)} \u00d7 ${num(ay)}) = <b>${pair(rx, ry)}</b>. ${k < 0 ? "A negative k flips the arrow." : k === 0 ? "Zero squashes it to a point." : Math.abs(k) > 1 ? "k stretches the arrow." : ""}`;
        py = `${k} * np.array([${ax}, ${ay}])`;
      }
      body += arrow(id, 0, 0, rx, ry, { w: 3, main: 1 }) + label(rx, ry, op === "scale" ? "k\u00d7a" : "result", 8, -10);
      svg.innerHTML = body;
      q(".lvw-stagevec").innerHTML = words;
      const p = q(".lvw-py"); p.hidden = false;
      p.innerHTML = `In NumPy: <code>${esc(py)}</code> gives <b>[${num(rx)} ${num(ry)}]</b>`;
    };
    el.querySelectorAll("input").forEach(i => {
      i.addEventListener("input", draw);
      i.addEventListener("change", () => { const lim = i.classList.contains("vk") ? 4 : 5; i.value = clamp(i.value, lim); draw(); });
    });
    el.querySelectorAll(".lvw-ops .lvw-chip").forEach(b => b.addEventListener("click", () => {
      op = b.dataset.op; el.querySelectorAll(".lvw-ops .lvw-chip").forEach(x => x.classList.toggle("on", x === b)); draw();
    }));
    draw();
  }

  // ---- widget: length and unit vector ------------------------------------------
  function veclen(el) {
    const id = "lvwV" + (++uid);
    el.classList.add("lvw-box");
    el.innerHTML = `
      <div class="lvw-row lvw-fields">
        <span class="lvw-vf"><b>v</b> = ( ${field("", "vx", 3, 8)} , ${field("", "vy", 4, 8)} )</span>
      </div>
      <svg class="lvw-svg lvw-plane" viewBox="0 0 ${W} ${H}" role="img" aria-label="A vector with its horizontal and vertical legs"></svg>
      <p class="lvw-stagevec" aria-live="polite"></p>
      <p class="lvw-py"></p>`;
    const q = (s) => el.querySelector(s), svg = q("svg");
    const draw = () => {
      const x = clamp(q(".vx").value, 8), y = clamp(q(".vy").value, 8);
      const sq = x * x + y * y, len = Math.sqrt(sq);
      let body = plane(id);
      if (x !== 0 && y !== 0) body += arrow(id, 0, 0, x, 0, { dash: 1, w: 2, op: 0.6 }).replace(/marker-end="[^"]*"/, "") + `<line x1="${px(x)}" y1="${py(0)}" x2="${px(x)}" y2="${py(y)}" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" stroke-opacity="0.6"/>`;
      body += arrow(id, 0, 0, x, y, { w: 3, main: 1 }) + label(x, y, "v", 8, -10);
      if (len > 0) body += arrow(id, 0, 0, x / len, y / len, { w: 3.4, op: 0.55 }) + label(x / len, y / len, "unit", 8, 16);
      svg.innerHTML = body;
      if (len === 0) {
        q(".lvw-stagevec").innerHTML = `<b>Length</b> = 0. The zero vector has no direction, so it has no unit vector.`;
      } else {
        const nice = Number.isInteger(len) ? num(len) : `${num(len)} (about)`;
        q(".lvw-stagevec").innerHTML = `<b>Length</b> = \u221a(${num(x)}\u00b2 + ${num(y)}\u00b2) = \u221a${sq} = <b>${nice}</b>. <b>Unit vector</b> = v \u00f7 length = <b>${pair(x / len, y / len)}</b>, length 1, same direction.`;
      }
      q(".lvw-py").innerHTML = `In NumPy: <code>np.linalg.norm([${String(x)}, ${String(y)}])</code> gives <b>${num(len)}</b>`;
    };
    el.querySelectorAll("input").forEach(i => {
      i.addEventListener("input", draw);
      i.addEventListener("change", () => { i.value = clamp(i.value, 8); draw(); });
    });
    draw();
  }

  // ---- widget: four traps -------------------------------------------------------
  const TRAPS = [
    { h: "Add matching positions", e: "(1, 2) + (3, 4)", bad: "(3, 7)", good: "(4, 6)", why: "First with first, second with second: 1 + 3 and 2 + 4. Never add across one vector." },
    { h: "A scalar hits every entry", e: "2 \u00d7 (1, 2)", bad: "(2, 2)", good: "(2, 4)", why: "Multiplying by a number multiplies each position, not just the first one." },
    { h: "Length is not the sum", e: "length of (3, 4)", bad: "7", good: "5", why: "Use Pythagoras: \u221a(3\u00b2 + 4\u00b2) = \u221a25 = 5. Adding 3 + 4 ignores the corner." },
    { h: "Order matters when you subtract", e: "(1, 2) \u2212 (3, 4)", bad: "(2, 2)", good: "(\u22122, \u22122)", why: "Take b away from a, entry by entry: 1 \u2212 3 and 2 \u2212 4. Swapping the order flips the signs." }
  ];
  function vtraps(el) {
    el.classList.add("lvw-traps");
    el.innerHTML = TRAPS.map(t => `<div class="lvw-trap"><h4>${t.h}</h4>
      <p class="lvw-eq lvw-bad"><s>${esc(t.e)} = ${esc(t.bad)}</s></p>
      <p class="lvw-eq lvw-good">${esc(t.e)} = <b>${esc(t.good)}</b></p>
      <p>${esc(t.why)}</p></div>`).join("");
  }

  // ---- widget: practice that never runs out -------------------------------------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];
  const sgn = () => (Math.random() < 0.5 ? -1 : 1);
  const GEN = [
    () => { // add / subtract
      const a = [rnd(-9, 9), rnd(-9, 9)], b = [rnd(-9, 9), rnd(-9, 9)], sub = Math.random() < 0.5, i = rnd(0, 1);
      const r = a.map((v, j) => sub ? v - b[j] : v + b[j]);
      return { q: `a = ${pair(a[0], a[1])}, b = ${pair(b[0], b[1])}. What is the ${i ? "second" : "first"} entry of a ${sub ? MINUS : "+"} b?`, ans: r[i],
        hint: `Work on matching positions only: take the ${i ? "second" : "first"} entry of each vector.`,
        sol: [`${i ? "Second" : "First"} entries: ${num(a[i])} ${sub ? MINUS : "+"} ${b[i] < 0 ? "(" + num(b[i]) + ")" : num(b[i])} = ${num(r[i])}`, `Whole answer: ${pair(r[0], r[1])}`] };
    },
    () => { // scalar
      const k = rnd(2, 5) * (Math.random() < 0.35 ? -1 : 1), a = [rnd(-8, 8), rnd(-8, 8)], i = rnd(0, 1);
      return { q: `${num(k)} \u00d7 ${pair(a[0], a[1])}. What is the ${i ? "second" : "first"} entry?`, ans: k * a[i],
        hint: "Multiply that position by the number. Nothing else moves.",
        sol: [`${num(k)} \u00d7 ${a[i] < 0 ? "(" + num(a[i]) + ")" : num(a[i])} = ${num(k * a[i])}`, `Whole answer: ${pair(k * a[0], k * a[1])}`] };
    },
    () => { // length
      const t = TRIPLES[rnd(0, TRIPLES.length - 1)], x = t[0] * sgn(), y = t[1] * sgn(), sw = Math.random() < 0.5;
      const v = sw ? [y, x] : [x, y];
      return { q: `What is the length of the vector ${pair(v[0], v[1])}?`, ans: t[2],
        hint: "Square both entries, add them, then take the square root.",
        sol: [`${num(v[0])}\u00b2 + ${num(v[1])}\u00b2 = ${v[0] * v[0]} + ${v[1] * v[1]} = ${t[0] * t[0] + t[1] * t[1]}`, `\u221a${t[0] * t[0] + t[1] * t[1]} = ${t[2]}`] };
    },
    () => { // mixed: length of a sum
      const t = TRIPLES[rnd(0, 2)], a = [rnd(-4, 4), rnd(-4, 4)], b = [t[0] - a[0], t[1] - a[1]];
      return { q: `a = ${pair(a[0], a[1])}, b = ${pair(b[0], b[1])}. What is the length of a + b?`, ans: t[2],
        hint: "First add the vectors position by position, then find the length of the result.",
        sol: [`a + b = ${pair(t[0], t[1])}`, `${t[0]}\u00b2 + ${t[1]}\u00b2 = ${t[0] * t[0] + t[1] * t[1]}`, `\u221a${t[0] * t[0] + t[1] * t[1]} = ${t[2]}`] };
    }
  ];
  const LVNAMES = ["Add and subtract", "Scale", "Length", "Mixed"];
  function vprac(el) {
    el.classList.add("lvw-box");
    el.innerHTML = `
      <p class="lvw-label">Pick a level. Miss once and you get a hint; miss twice and the full solution appears.</p>
      <div class="lvw-chips lvw-levels">${LVNAMES.map((n, i) => `<button type="button" class="lvw-chip${i ? "" : " on"}" data-l="${i}">${i + 1} \u00b7 ${esc(n)}</button>`).join("")}</div>
      <p class="lvw-prob"></p>
      <div class="lvw-row"><input class="lvw-in" type="text" inputmode="decimal" placeholder="Your answer" aria-label="Your answer"><button type="button" class="btn small lvw-chk">Check</button><button type="button" class="btn small ghost lvw-new">New problem</button></div>
      <p class="lvw-fb" aria-live="polite" hidden></p>
      <ol class="lvw-trace lvw-sol" hidden></ol>
      <h3 class="lvw-sess">Your session</h3>
      <p class="lvw-stats"><b class="s-ok">0</b> correct, <b class="s-row">0</b> in a row. Best streak so far: <b class="s-best">0</b>.</p>
      <p class="lvw-hist" aria-label="Recent results"></p>
      <p class="lvw-label">Each square is one problem. Filled: right the first time. Outlined: needed a hint or the solution.</p>`;
    const q = (s) => el.querySelector(s);
    let lvl = 0, p = null, tries = 0, okN = 0, row = 0, best = 0, hist = [], solved = false;
    const fresh = () => {
      p = GEN[lvl](); tries = 0; solved = false;
      q(".lvw-prob").innerHTML = `<span class="lvw-big lvw-vq">${esc(p.q)}</span>`;
      q(".lvw-in").value = ""; q(".lvw-fb").hidden = true; q(".lvw-sol").hidden = true; q(".lvw-in").focus();
    };
    const paintStats = () => {
      q(".s-ok").textContent = okN; q(".s-row").textContent = row; q(".s-best").textContent = best;
      q(".lvw-hist").innerHTML = hist.slice(-12).map(h => `<span class="lvw-dot ${h ? "g" : "p"}"></span>`).join("");
    };
    const check = () => {
      if (solved) return;
      const raw = q(".lvw-in").value.replace(/\u2212/g, "-").replace(",", ".").trim(), v = Number(raw), fb = q(".lvw-fb");
      fb.hidden = false;
      if (raw === "" || !Number.isFinite(v)) { fb.className = "lvw-fb bad"; fb.textContent = "Type a number."; return; }
      if (Math.abs(v - p.ans) < 1e-9) {
        solved = true; fb.className = "lvw-fb good";
        fb.innerHTML = tries === 0 ? "<b>Correct, first try.</b>" : "<b>Correct.</b> Now do the next one without help.";
        if (tries === 0) { okN++; row++; best = Math.max(best, row); hist.push(1); } else { row = 0; hist.push(0); }
      } else {
        tries++; row = 0; fb.className = "lvw-fb bad";
        if (tries === 1) fb.innerHTML = `<b>Not yet.</b> Hint: ${esc(p.hint)}`;
        else {
          fb.innerHTML = `<b>Here is the full solution.</b> The answer is ${num(p.ans)}.`;
          const sol = q(".lvw-sol"); sol.hidden = false;
          sol.innerHTML = p.sol.map((s, i) => `<li><span class="lvw-rung">Step ${i + 1}</span><span class="lvw-line">${esc(s)}</span></li>`).join("");
          solved = true; hist.push(0);
        }
      }
      paintStats();
    };
    q(".lvw-chk").addEventListener("click", check);
    q(".lvw-in").addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    q(".lvw-new").addEventListener("click", fresh);
    el.querySelectorAll(".lvw-levels .lvw-chip").forEach(b => b.addEventListener("click", () => {
      el.querySelectorAll(".lvw-levels .lvw-chip").forEach(x => x.classList.toggle("on", x === b));
      lvl = +b.dataset.l; fresh();
    }));
    fresh(); paintStats();
  }

  window.LVW = window.LVW || {};
  Object.assign(window.LVW, { vecplay, veclen, vtraps, vprac });
})();
