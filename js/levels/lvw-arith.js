// Interactive widgets for "Numbers & Order of Operations" (Beginner -> Expert tab).
// Mounted by levels.js on any element with data-lvw="<name>". Own code and wording.
(function () {
  const MINUS = "\u2212";
  const fmt = (v) => {
    let s = String(Number(v.toFixed(8)));
    return s.replace("-", MINUS);
  };
  const OPNAME = { "+": "Add", "-": "Subtract", "*": "Multiply", "/": "Divide", "^": "Power" };
  const OPSHOW = { "+": "+", "-": MINUS, "*": "\u00d7", "/": "\u00f7", "^": "^" };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // ---- tokens -------------------------------------------------------------
  function tokenize(src) {
    const s = String(src).replace(/\s+/g, "");
    if (!s) return { err: "Type an expression first." };
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) {
        let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const v = Number(s.slice(i, j));
        if (!Number.isFinite(v)) return { err: "That number looks odd: " + s.slice(i, j) };
        out.push({ k: "n", v }); i = j; continue;
      }
      if (c === "+") out.push({ k: "o", o: "+" });
      else if (c === "-" || c === "\u2212" || c === "\u2013") out.push({ k: "o", o: "-" });
      else if (c === "\u00d7" || c === "*" || c === "x" || c === "X" || c === "\u00b7") {
        if (c === "*" && s[i + 1] === "*") { out.push({ k: "o", o: "^" }); i += 2; continue; }
        out.push({ k: "o", o: "*" });
      }
      else if (c === "\u00f7" || c === "/") out.push({ k: "o", o: "/" });
      else if (c === "^") out.push({ k: "o", o: "^" });
      else if (c === "(") out.push({ k: "(" });
      else if (c === ")") out.push({ k: ")" });
      else return { err: "I can't read \"" + c + "\". Use numbers, + \u2212 \u00d7 \u00f7 ^ and brackets." };
      i++;
    }
    // unary minus and syntax check
    let depth = 0, prev = null;
    for (let n = 0; n < out.length; n++) {
      const t = out[n], p = prev;
      const startsOperand = !p || p.k === "o" || p.k === "(" || p.k === "u";
      if (t.k === "o" && (t.o === "-" || t.o === "+") && startsOperand) {
        if (t.o === "+") { out.splice(n, 1); n--; continue; }
        t.k = "u"; delete t.o;
      } else if (t.k === "o" && startsOperand) return { err: "An operation needs a number on its left." };
      else if (t.k === "n" && p && (p.k === "n" || p.k === ")")) return { err: "Put an operation (like \u00d7) between those." };
      else if (t.k === "(" && p && (p.k === "n" || p.k === ")")) return { err: "Put an operation (like \u00d7) before the bracket." };
      else if (t.k === ")") {
        if (startsOperand) return { err: "A bracket closed too early." };
        depth--; if (depth < 0) return { err: "There is a ) without a (." };
      }
      if (t.k === "(") depth++;
      prev = t;
    }
    if (depth !== 0) return { err: "A bracket is not closed." };
    if (!prev || prev.k === "o" || prev.k === "u" || prev.k === "(") return { err: "The expression ends too soon." };
    // "(−5)" typed on its own is already a negative number: no steps needed for it
    for (let n = 0; n + 3 < out.length + 0; n++) {
      if (out[n].k === "(" && out[n + 1].k === "u" && out[n + 2].k === "n" && out[n + 3].k === ")" && !(out[n + 4] && out[n + 4].k === "n")) {
        out.splice(n, 4, { k: "n", v: -out[n + 2].v });
      }
    }
    return { tokens: out };
  }

  const clone = (arr) => arr.map(t => Object.assign({}, t));
  function show(tokens, hl) {
    let out = "", glue = true;
    tokens.forEach((t, i) => {
      let h;
      if (t.k === "n") {
        const wrap = t.v < 0 && ((i > 0 && tokens[i - 1].k !== "(") || (i === 0 && tokens[1] && tokens[1].k === "o" && "*/".includes(tokens[1].o)) || (tokens[i + 1] && tokens[i + 1].k === "o" && tokens[i + 1].o === "^"));
        h = wrap ? "(" + fmt(t.v) + ")" : fmt(t.v);
      } else if (t.k === "o") h = OPSHOW[t.o];
      else if (t.k === "u") h = MINUS;
      else h = t.k;
      let piece = esc(h);
      if (Array.isArray(hl)) { if (i === hl[0]) piece = "<mark>" + piece; if (i === hl[1]) piece += "</mark>"; }
      else if (hl != null && i === hl) piece = "<mark>" + piece + "</mark>";
      out += (glue ? "" : " ") + piece;
      glue = t.k === "(" || t.k === "u";
      if (tokens[i + 1] && tokens[i + 1].k === ")") glue = true;
    });
    return out;
  }
  const plain = (tokens) => show(tokens).replace(/<[^>]+>/g, "");

  // One reduction. Returns { tokens, note, rung, hl } or null when finished.
  function stepOnce(tokens) {
    if (tokens.length === 1 && tokens[0].k === "n") return null;
    let lo = 0, hi = tokens.length, open = -1;
    for (let i = 0; i < tokens.length; i++) if (tokens[i].k === "(") open = i;
    if (open >= 0) {
      let j = open + 1; while (tokens[j].k !== ")") j++;
      lo = open + 1; hi = j;
      if (hi - lo === 1 && tokens[lo].k === "n") {
        const t = clone(tokens); t.splice(open, 3, tokens[lo]);
        return { tokens: t, rung: "Brackets", note: "The bracket holds a single number now, so the brackets can go.", hl: open, pre: [open, open + 2] };
      }
    }
    const find = (pred, fromRight) => {
      if (fromRight) { for (let i = hi - 1; i >= lo; i--) if (pred(i)) return i; }
      else for (let i = lo; i < hi; i++) if (pred(i)) return i;
      return -1;
    };
    const isOp = (i, set) => tokens[i].k === "o" && set.includes(tokens[i].o);
    let idx;
    // minus sign right after a power sign belongs to the exponent
    idx = find(i => tokens[i].k === "u" && i > 0 && isOp(i - 1, "^") && tokens[i + 1] && tokens[i + 1].k === "n");
    if (idx >= 0) return negate(tokens, idx, "Powers");
    idx = find(i => isOp(i, "^"), true);
    if (idx >= 0) return binary(tokens, idx, "Powers");
    idx = find(i => tokens[i].k === "u" && tokens[i + 1] && tokens[i + 1].k === "n");
    if (idx >= 0) return negate(tokens, idx, "Minus sign");
    idx = find(i => isOp(i, "*/"));
    if (idx >= 0) return binary(tokens, idx, "\u00d7 \u00f7 left to right");
    idx = find(i => isOp(i, "+-"));
    if (idx >= 0) return binary(tokens, idx, "+ " + MINUS + " left to right");
    return null;
  }
  // A negative number alone in brackets that would be shown in brackets anyway: drop the real ones now.
  function autoDrop(t, i) {
    if (t[i].v < 0 && t[i - 1] && t[i - 1].k === "(" && t[i + 1] && t[i + 1].k === ")") {
      const outer = i - 1 > 0 && t[i - 2].k !== "(";
      const powNext = t[i + 2] && t[i + 2].k === "o" && t[i + 2].o === "^";
      if (outer || powNext) { t.splice(i + 1, 1); t.splice(i - 1, 1); return i - 1; }
    }
    return i;
  }
  function negate(tokens, idx, rung) {
    const v = tokens[idx + 1].v, r = -v, t = clone(tokens);
    t.splice(idx, 2, { k: "n", v: r });
    const h = autoDrop(t, idx);
    return { tokens: t, rung, hl: h, pre: [idx, idx + 1], note: "Apply the minus sign to " + fmt(v) + ": it becomes " + fmt(r) + "." };
  }
  function binary(tokens, idx, rung) {
    const a = tokens[idx - 1].v, b = tokens[idx + 1].v, o = tokens[idx].o;
    let r;
    if (o === "+") r = a + b; else if (o === "-") r = a - b; else if (o === "*") r = a * b;
    else if (o === "/") { if (b === 0) return { error: "Division by zero has no answer." }; r = a / b; }
    else r = Math.pow(a, b);
    if (!Number.isFinite(r)) return { error: "That number is too big or not real." };
    const t = clone(tokens); t.splice(idx - 1, 3, { k: "n", v: r });
    const h = autoDrop(t, idx - 1);
    const A = a < 0 ? "(" + fmt(a) + ")" : fmt(a), B = b < 0 ? "(" + fmt(b) + ")" : fmt(b);
    return { tokens: t, rung, hl: h, pre: [idx - 1, idx + 1], note: OPNAME[o] + ": " + A + " " + OPSHOW[o] + " " + B + " = " + fmt(r) };
  }

  function trace(src) {
    const tk = tokenize(src);
    if (tk.err) return { err: tk.err };
    let cur = tk.tokens;
    const steps = [], start = clone(cur);
    for (let guard = 0; guard < 80; guard++) {
      const s = stepOnce(cur);
      if (!s) break;
      if (s.error) return { err: s.error };
      steps.push({ line: show(s.tokens, s.hl), pre: show(cur, s.pre), rung: s.rung, note: s.note });
      cur = s.tokens;
    }
    const value = cur[0] && cur[0].k === "n" ? cur[0].v : NaN;
    return { start: plain(start), steps, value, py: pyOf(start) };
  }
  function pyOf(tokens) {
    let out = "", glue = true;
    tokens.forEach((t, i) => {
      const h = t.k === "n" ? (t.v < 0 ? "(" + t.v + ")" : String(t.v)) : t.k === "o" ? ({ "+": "+", "-": "-", "*": "*", "/": "/", "^": "**" })[t.o] : t.k === "u" ? "-" : t.k;
      out += (glue ? "" : " ") + h;
      glue = t.k === "(" || t.k === "u";
      if (tokens[i + 1] && tokens[i + 1].k === ")") glue = true;
    });
    return out;
  }
  const pyValue = (py, v) => (py.includes("/") && Number.isInteger(v)) ? v.toFixed(1) : fmt(v).replace(MINUS, "-");

  // ---- widget: step-by-step solver ---------------------------------------
  const PRESETS = ["2 + 3 \u00d7 4", "(2 + 3) \u00d7 4", "10 \u2212 2 \u00d7 3 + 1", "8 \u00f7 2 \u00d7 4", "\u22123^2", "(\u22123)^2", "2 \u00d7 (3 + (6 \u2212 1))^2", "15 \u2212 3 \u00d7 2 + 1"];
  function solver(el, opts) {
    opts = opts || {};
    const initial = opts.expr || PRESETS[2];
    el.classList.add("lvw-box");
    el.innerHTML = `
      <div class="lvw-row">
        <input class="lvw-in" type="text" spellcheck="false" autocomplete="off" aria-label="Expression" value="${esc(initial)}">
        <button type="button" class="btn small lvw-solve">Solve</button>
      </div>
      ${opts.compact ? "" : `<div class="lvw-chips">${PRESETS.map(p => `<button type="button" class="lvw-chip">${esc(p)}</button>`).join("")}</div>`}
      <p class="lvw-err" hidden></p>
      <div class="lvw-stage" hidden aria-live="polite"><div class="lvw-now"></div><div class="lvw-cap"></div></div>
      <p class="lvw-left" hidden></p>
      <ol class="lvw-trace"></ol>
      <div class="lvw-row lvw-ctl" hidden>
        <button type="button" class="btn small lvw-next">Next step \u2192</button>
        <button type="button" class="btn small ghost lvw-all">Show all</button>
        <button type="button" class="btn small ghost lvw-reset">Start over</button>
      </div>
      <p class="lvw-py" hidden></p>`;
    const inp = el.querySelector(".lvw-in"), err = el.querySelector(".lvw-err"), ol = el.querySelector(".lvw-trace");
    const stage = el.querySelector(".lvw-stage"), now = el.querySelector(".lvw-now"), cap = el.querySelector(".lvw-cap"), left = el.querySelector(".lvw-left");
    const ladder = (() => { const pg = opts.compact ? null : el.closest(".lvp-page"); return pg ? pg.querySelector(".lvp-ladder") : null; })();
    const ctl = el.querySelector(".lvw-ctl"), py = el.querySelector(".lvw-py"), nextB = el.querySelector(".lvw-next");
    let tr = null, shown = 0;
    const paint = () => {
      const total = tr.steps.length, doneNow = shown >= total, nxt = doneNow ? null : tr.steps[shown];
      stage.hidden = false; left.hidden = false;
      now.innerHTML = doneNow ? esc(total ? fmt(tr.value) : tr.start) : nxt.pre;
      cap.textContent = doneNow ? "Done" : (shown + 1) + ". " + nxt.rung;
      left.textContent = doneNow ? "That is the answer." : (total - shown) + " more step" + (total - shown === 1 ? "" : "s") + " to the answer.";
      if (ladder) { const r = nxt ? nxt.rung : "", k = !nxt ? -1 : r === "Brackets" ? 0 : r === "Powers" ? 1 : r === "Minus sign" ? 2 : r.charAt(0) === "\u00d7" ? 3 : 4; ladder.querySelectorAll("li").forEach((li, i) => li.classList.toggle("on", i === k)); }
      ol.innerHTML = shown === 0 ? "" : `<li class="lvw-start"><span class="lvw-line">${esc(tr.start)}</span></li>` +
        tr.steps.slice(0, shown).map((s, i) => `<li><span class="lvw-rung">${i + 1}. ${esc(s.rung)}</span><span class="lvw-note">${esc(s.note)}</span><span class="lvw-line">${s.line}</span></li>`).join("");
      const done = shown >= tr.steps.length;
      if (done && shown > 0) ol.insertAdjacentHTML("beforeend", `<li class="lvw-final">= <b>${fmt(tr.value)}</b> <span class="lvw-doneTag">Done</span></li>`);
      nextB.disabled = done;
      py.hidden = !done;
      if (done) py.innerHTML = `In Python: <code>${esc(tr.py)}</code> \u2192 <b>${pyValue(tr.py, tr.value)}</b>`;
    };
    const run = () => {
      const r = trace(inp.value);
      if (r.err) { err.hidden = false; err.textContent = r.err; ctl.hidden = true; ol.innerHTML = ""; py.hidden = true; stage.hidden = true; left.hidden = true; tr = null; return; }
      err.hidden = true; tr = r; shown = 0; ctl.hidden = false;
      if (!r.steps.length) shown = 0;
      paint();
    };
    el.querySelector(".lvw-solve").addEventListener("click", run);
    inp.addEventListener("keydown", e => { if (e.key === "Enter") run(); });
    nextB.addEventListener("click", () => { if (tr && shown < tr.steps.length) { shown++; paint(); } });
    el.querySelector(".lvw-all").addEventListener("click", () => { if (tr) { shown = tr.steps.length; paint(); } });
    el.querySelector(".lvw-reset").addEventListener("click", () => { if (tr) { shown = 0; paint(); } });
    el.querySelectorAll(".lvw-chip").forEach(c => c.addEventListener("click", () => { inp.value = c.textContent; run(); }));
    el._lvwLoad = (expr, reveal) => { inp.value = expr; run(); if (reveal && tr) { shown = tr.steps.length; paint(); } };
    run();
    if (opts.autoOpen) { shown = 0; paint(); }
  }

  // ---- widget: number line -------------------------------------------------
  let arrN = 0;
  function numline(el) {
    el.classList.add("lvw-box");
    el.innerHTML = `
      <p class="lvw-label">Adding a negative is walking left. Pick a start and a move.</p>
      <div class="lvw-row lvw-fields">
        <label>Start at <input type="number" class="lvw-start" min="-5" max="5" step="1" value="-3"></label>
        <label>Operation <select class="lvw-op"><option value="+">+ add</option><option value="-">\u2212 subtract</option></select></label>
        <label>Number <input type="number" class="lvw-n" min="-5" max="5" step="1" value="5"></label>
      </div>
      <svg class="lvw-svg" viewBox="0 0 460 120" role="img" aria-label="Number line from -10 to 10"></svg>
      <p class="lvw-read" aria-live="polite"></p>`;
    const svg = el.querySelector("svg"), read = el.querySelector(".lvw-read");
    const sI = el.querySelector(".lvw-start"), oI = el.querySelector(".lvw-op"), nI = el.querySelector(".lvw-n");
    const aid = "lvwArr" + (++arrN);
    const X = (n) => 20 + (n + 10) * 21;
    const clamp = (v) => Math.max(-5, Math.min(5, Math.round(Number(v) || 0)));
    const draw = () => {
      const a = clamp(sI.value), b = clamp(nI.value), op = oI.value;
      const r = op === "+" ? a + b : a - b;
      const dir = (op === "+" ? b : -b);
      let ticks = "";
      for (let n = -10; n <= 10; n++) ticks += `<line x1="${X(n)}" y1="62" x2="${X(n)}" y2="${n === 0 ? 78 : 72}" stroke="currentColor" stroke-width="${n === 0 ? 2.4 : 1.2}"/>` +
        (n % 2 === 0 ? `<text x="${X(n)}" y="96" text-anchor="middle" font-size="11" fill="currentColor">${n < 0 ? MINUS + Math.abs(n) : n}</text>` : "");
      const mid = (X(a) + X(r)) / 2, w = Math.abs(X(r) - X(a));
      const arc = dir === 0 ? "" : `<path d="M ${X(a)} 58 Q ${mid} ${58 - Math.min(40, 10 + w / 6)} ${X(r)} 58" fill="none" stroke="currentColor" stroke-width="2.4" marker-end="url(#${aid})"/>`;
      svg.innerHTML = `<defs><marker id="${aid}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
        <line x1="14" y1="67" x2="446" y2="67" stroke="currentColor" stroke-width="2"/>${ticks}${arc}
        <circle cx="${X(a)}" cy="67" r="6" fill="currentColor"/><text x="${X(a)}" y="50" text-anchor="middle" font-size="11" fill="currentColor" font-weight="700">start</text>
        <circle cx="${X(r)}" cy="67" r="6" fill="var(--paper)" stroke="currentColor" stroke-width="2.4"/>`;
      const bs = b < 0 ? "(" + fmt(b) + ")" : fmt(b);
      let words = dir === 0 ? "No move." : `${Math.abs(dir)} step${Math.abs(dir) === 1 ? "" : "s"} ${dir > 0 ? "right" : "left"}.`;
      if (op === "-" && b < 0) words += " Subtracting a negative turns around and walks right.";
      read.innerHTML = `<b>${fmt(a)} ${op === "+" ? "+" : MINUS} ${bs} = ${fmt(r)}</b> \u00b7 ${words}`;
    };
    [sI, oI, nI].forEach(x => x.addEventListener("input", draw));
    [sI, nI].forEach(x => x.addEventListener("change", () => { x.value = clamp(x.value); draw(); }));
    draw();
  }

  // ---- widget: sign rule ---------------------------------------------------
  function signs(el) {
    el.classList.add("lvw-box");
    el.innerHTML = `
      <p class="lvw-label">Work out the size first, then the sign. Drag to count the minus signs.</p>
      <table class="lvw-grid"><tr><th>\u00d7</th><th>(+3)</th><th>(${MINUS}3)</th></tr>
        <tr><th>(+2)</th><td class="pos">+6</td><td class="neg">${MINUS}6</td></tr>
        <tr><th>(${MINUS}2)</th><td class="neg">${MINUS}6</td><td class="pos">+6</td></tr></table>
      <label class="lvw-slide">Minus signs: <input type="range" min="0" max="6" step="1" value="3" class="lvw-r"> <b class="lvw-cnt"></b></label>
      <p class="lvw-read" aria-live="polite"></p>`;
    const r = el.querySelector(".lvw-r"), cnt = el.querySelector(".lvw-cnt"), read = el.querySelector(".lvw-read");
    const paint = () => {
      const n = +r.value, pos = n % 2 === 0;
      cnt.textContent = n;
      const parts = []; for (let i = 0; i < 6; i++) parts.push(i < n ? "(" + MINUS + "2)" : "(2)");
      const prod = Math.pow(2, 6) * (pos ? 1 : -1);
      read.innerHTML = `${parts.join(" \u00d7 ")} = <b class="${pos ? "pos" : "neg"}">${fmt(prod)}</b>. ${n} minus sign${n === 1 ? "" : "s"}: ${pos ? "an even count, so the answer is positive" : "an odd count, so the answer is negative"}.`;
    };
    r.addEventListener("input", paint); paint();
  }

  // ---- widget: four traps --------------------------------------------------
  const TRAPS = [
    { h: "\u00d7 before +", e: "2 + 3 \u00d7 4", bad: "20", good: "14", why: "Multiplication is done before addition, even though + comes first in the line." },
    { h: "\u00f7 and \u00d7 share a rung", e: "8 \u00f7 2 \u00d7 4", bad: "1", good: "16", why: "Same rank, so go left to right: 8 \u00f7 2 = 4, then 4 \u00d7 4." },
    { h: "The minus waits for the power", e: "\u22123^2", bad: "9", good: "\u22129", why: "Only the 3 is squared, then the minus is applied. Write (\u22123)^2 to square the negative." },
    { h: "+ and \u2212 share a rung", e: "10 \u2212 4 + 2", bad: "4", good: "8", why: "Subtraction is not done after addition. Read left to right: 10 \u2212 4 = 6, then 6 + 2." }
  ];
  function traps(el) {
    el.classList.add("lvw-traps");
    el.innerHTML = TRAPS.map((t, i) => `<div class="lvw-trap"><h4>${t.h}</h4>
      <p class="lvw-eq lvw-bad"><s>${esc(t.e)} = ${esc(t.bad)}</s></p>
      <p class="lvw-eq lvw-good">${esc(t.e)} = <b>${esc(t.good)}</b></p>
      <p>${esc(t.why)}</p><button type="button" class="btn small ghost lvw-go">Step through it</button><div class="lvw-slot"></div></div>`).join("");
    el.querySelectorAll(".lvw-trap").forEach((c, i) => {
      const slot = c.querySelector(".lvw-slot"), b = c.querySelector(".lvw-go");
      b.addEventListener("click", () => {
        if (loadMain(TRAPS[i].e, el)) return;
        if (slot.dataset.open) { slot.innerHTML = ""; delete slot.dataset.open; b.textContent = "Step through it"; return; }
        slot.dataset.open = "1"; b.textContent = "Hide";
        const d = document.createElement("div"); slot.appendChild(d);
        solver(d, { expr: TRAPS[i].e, compact: true, autoOpen: true });
        d.querySelector(".lvw-all").click();
      });
    });
  }

  // ---- widget: practice that never runs out ---------------------------------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[rnd(0, arr.length - 1)];
  const GEN = [
    () => pick([() => `${rnd(2, 20)} + ${rnd(2, 9)} \u00d7 ${rnd(2, 9)}`, () => `${rnd(10, 30)} \u2212 ${rnd(2, 6)} \u00d7 ${rnd(2, 6)} + ${rnd(1, 9)}`, () => `${rnd(2, 9)} \u00d7 ${rnd(2, 9)} \u2212 ${rnd(2, 9)}`])(),
    () => pick([() => `(${rnd(2, 12)} + ${rnd(2, 12)}) \u00d7 ${rnd(2, 9)}`, () => `${rnd(2, 9)} \u00d7 (${rnd(10, 20)} \u2212 ${rnd(2, 9)})`, () => { const d = rnd(2, 6); return `(${d * rnd(2, 9)} + ${d * rnd(1, 6)}) \u00f7 ${d} + ${rnd(1, 9)}`; }])(),
    () => pick([() => `\u2212${rnd(2, 9)}^2 + ${rnd(10, 30)}`, () => `(\u2212${rnd(2, 9)}) \u00d7 ${rnd(2, 9)} + ${rnd(10, 30)}`, () => `${rnd(2, 9)} \u2212 (\u2212${rnd(2, 9)}) \u00d7 ${rnd(2, 6)}`, () => `(\u2212${rnd(2, 6)})^2 \u2212 ${rnd(2, 9)}`])(),
    () => pick([() => `${rnd(2, 9)} + ${rnd(2, 6)} \u00d7 (${rnd(8, 15)} \u2212 ${rnd(2, 7)})^2`.replace(/\^2$/, "^2"), () => { const d = rnd(2, 5); return `${d * rnd(3, 9)} \u00f7 ${d} \u00d7 ${rnd(2, 6)} \u2212 ${rnd(2, 9)}`; }, () => `${rnd(2, 5)} \u00d7 (${rnd(2, 6)} + (${rnd(7, 12)} \u2212 ${rnd(1, 6)})) \u2212 ${rnd(2, 9)}`])()
  ];
  const LVNAMES = ["\u00d7 before +", "Brackets", "Negatives", "Mixed"];
  function practice(el) {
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
    let lvl = 0, prob = "", ans = 0, tries = 0, okN = 0, row = 0, best = 0, hist = [], solved = false;
    const fresh = () => {
      let r, g = 0;
      do { prob = GEN[lvl](); r = trace(prob); g++; } while ((r.err || !Number.isInteger(r.value) || Math.abs(r.value) > 999) && g < 50);
      ans = r.value; tries = 0; solved = false;
      q(".lvw-prob").innerHTML = `<span class="lvw-big">${esc(prob)} = ?</span>`;
      q(".lvw-in").value = ""; q(".lvw-fb").hidden = true; q(".lvw-sol").hidden = true; q(".lvw-in").focus();
    };
    const paintStats = () => {
      q(".s-ok").textContent = okN; q(".s-row").textContent = row; q(".s-best").textContent = best;
      q(".lvw-hist").innerHTML = hist.slice(-12).map(h => `<span class="lvw-dot ${h ? "g" : "p"}"></span>`).join("");
    };
    const showSol = () => {
      const r = trace(prob), sol = q(".lvw-sol");
      sol.hidden = false;
      sol.innerHTML = `<li class="lvw-start"><span class="lvw-line">${esc(r.start)}</span></li>` + r.steps.map((s, i) => `<li><span class="lvw-rung">${i + 1}. ${esc(s.rung)}</span><span class="lvw-note">${esc(s.note)}</span><span class="lvw-line">${s.line}</span></li>`).join("") + `<li class="lvw-final">= <b>${fmt(r.value)}</b></li>`;
    };
    const check = () => {
      if (solved) return;
      const raw = q(".lvw-in").value.replace(/\u2212/g, "-").replace(",", ".").trim();
      const v = Number(raw), fb = q(".lvw-fb");
      if (raw === "" || !Number.isFinite(v)) { fb.hidden = false; fb.className = "lvw-fb bad"; fb.textContent = "Type a number."; return; }
      fb.hidden = false;
      if (Math.abs(v - ans) < 1e-9) {
        solved = true;
        fb.className = "lvw-fb good"; fb.innerHTML = tries === 0 ? "<b>Correct, first try.</b>" : "<b>Correct.</b> Now do the next one without help.";
        if (tries === 0) { okN++; row++; best = Math.max(best, row); hist.push(1); } else { row = 0; hist.push(0); }
        paintStats();
      } else {
        tries++; row = 0;
        if (tries === 1) {
          const r = trace(prob); fb.className = "lvw-fb bad";
          fb.innerHTML = `<b>Not yet.</b> Hint: the first move is on the rung \u201c${esc(r.steps[0] ? r.steps[0].rung : "")}\u201d.`;
        } else {
          fb.className = "lvw-fb bad"; fb.innerHTML = `<b>Here is the full solution.</b> The answer is ${fmt(ans)}.`; showSol();
          if (!solved) { solved = true; hist.push(0); paintStats(); }
        }
        paintStats();
      }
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

  // Load an expression into the page's main solver, scroll to it and show every step.
  function loadMain(expr, from) {
    const root = (from && from.closest(".lvp-page, .lvp-tiers")) || document;
    const m = [...root.querySelectorAll('[data-lvw="solver"]')].find(x => x._lvwLoad && x.offsetParent !== null);
    if (!m) return false;
    m._lvwLoad(expr, true);
    m.scrollIntoView({ block: "start" });
    return true;
  }
  function exprButtons(root) {
    root.querySelectorAll("[data-lvw-expr]").forEach(b => b.addEventListener("click", () => loadMain(b.dataset.lvwExpr, b)));
  }

  window.LVW = { solver, numline, signs, traps, practice, _trace: trace };
  window.mountLvw = function (root) {
    root.querySelectorAll("[data-lvw]").forEach(el => {
      if (el.dataset.lvwDone) return;
      el.dataset.lvwDone = "1";
      const f = window.LVW[el.dataset.lvw];
      if (f) f(el);
    });
    exprButtons(root);
  };
})();
