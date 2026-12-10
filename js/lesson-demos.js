// Live demos shown above a lesson: edit the numbers, the worked solution below updates at once.
(function () {
  "use strict";
  const D = window.TRYDEMOS = window.TRYDEMOS || {};
  const fmt = v => isNaN(v) ? "" : Number.isInteger(v) ? String(v) : String(Math.round(v * 1e6) / 1e6);
  const grid = (M, cls = "", mark = null) => `<table class="dm-mat ${cls}">${M.map((r, i) => `<tr>${r.map((v, j) => `<td class="${mark && mark.r === i && mark.c === j ? "hit" : ""}">${fmt(v)}</td>`).join("")}</tr>`).join("")}</table>`;

  // Plain text field like the exercises: delete the value and type a new one. Accepts -3, 2.5, 1/2. Empty or half-typed = NaN (the solution waits).
  const num = t => { t = String(t).trim().replace(/,/g, "."); if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(t)) { const [a, b] = t.split("/"); return +b ? +a / +b : NaN; } return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN; };
  D.matrices = function (host) {
    const st = (window.TRYKEEP = window.TRYKEEP || {}).matrices = (window.TRYKEEP || {}).matrices || { m: 2, n: 3, p: 2, op: "mul", A: [[1, 2, 0], [3, -1, 4], [2, 0, 1]], B: [[2, 1, 0], [0, 3, 1], [1, 0, 2]] };
    // Segmented buttons instead of native dropdowns: always visible, one click, no popup to fail.
    const seg = (id, vals) => `<span class="dm-seg" role="group" aria-label="${id}" data-dm="${id}">${vals.map(([v, lab]) => `<button type="button" data-v="${v}" aria-pressed="false">${lab || v}</button>`).join("")}</span>`;
    host.innerHTML = `
      <div class="dm-ctl">
        <div>Operation ${seg("op", [["mul", "A × B"], ["t", "Aᵀ"]])}</div>
        <div>A has ${seg("m", [[1], [2], [3]])} rows and ${seg("n", [[1], [2], [3]])} columns</div>
        <div class="dm-pl">B has <b class="dm-bn"></b> rows and ${seg("p", [[1], [2], [3]])} columns <small>(B's rows must equal A's columns)</small></div>
      </div>
      <div class="dm-body"></div>`;
    const paintSeg = () => host.querySelectorAll(".dm-seg").forEach(g => g.querySelectorAll("button").forEach(b => { const on = String(st[g.dataset.dm]) === b.dataset.v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }));
    const draw = () => {
      paintSeg();
      host.querySelector(".dm-pl").hidden = st.op !== "mul";
      host.querySelector(".dm-bn").textContent = st.n;
      const body = host.querySelector(".dm-body");
      body.innerHTML = `
        <div class="dm-in">
          <div class="dm-m"><i class="dm-name">A&nbsp;=</i>${inputs("A", st.m, st.n)}</div>
          ${st.op === "mul" ? `<div class="dm-x">×</div><div class="dm-m"><i class="dm-name">B&nbsp;=</i>${inputs("B", st.n, st.p)}</div>` : ""}
        </div>
        <div class="dm-flow" aria-live="polite"></div>
        <p class="dm-note">Change any number or size: every step below is recalculated at once.</p>`;
      body.querySelectorAll("input[data-mx]").forEach(i => {
        i.oninput = () => { const [k, r, c] = i.dataset.mx.split(","); st[k][+r][+c] = num(i.value); i.classList.toggle("bad", isNaN(st[k][+r][+c]) && i.value.trim() !== ""); flow(); };
        i.onfocus = () => i.select();
        // Arrow keys move between cells (and Enter goes to the next one) so the numbers can be changed without the mouse.
        i.onkeydown = e => {
          const [k, r, c] = i.dataset.mx.split(","), R = +r, C = +c;
          const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0], Enter: [0, 1] }[e.key];
          if (!d || e.ctrlKey || e.metaKey || e.altKey) return;
          let tr = R + d[0], tc = C + d[1];
          if (e.key === "Enter") { const cols = body.querySelectorAll(`input[data-mx^="${k},${R},"]`).length; if (tc >= cols) { tc = 0; tr = R + 1; } }
          const t = body.querySelector(`input[data-mx="${k},${tr},${tc}"]`);
          e.preventDefault(); e.stopPropagation();
          if (t) { t.focus(); t.select(); }
        };
      });
      flow();
    };
    host.querySelectorAll(".dm-seg button").forEach(b => b.addEventListener("click", () => { const k = b.parentNode.dataset.dm; st[k] = k === "op" ? b.dataset.v : +b.dataset.v; draw(); }));
    const inputs = (k, r, c) => `<table class="dm-mat in">${Array.from({ length: r }, (_, i) => `<tr>${Array.from({ length: c }, (_, j) => `<td><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="${fmt(st[k][i][j])}" data-mx="${k},${i},${j}" aria-label="${k} row ${i + 1} column ${j + 1}"></td>`).join("")}</tr>`).join("")}</table>`;
    const sub = (k, r, c) => Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => st[k][i][j]));
    function flow() {
      const f = host.querySelector(".dm-flow"), { m, n, p } = st, A = sub("A", m, n);
      const all = [...A.flat(), ...(st.op === "mul" ? sub("B", n, p).flat() : [])];
      if (all.some(v => isNaN(v))) { f.innerHTML = '<p class="dm-wait">Type a number in every cell (like 3, -2, 0.5 or 1/2) and the solution appears here.</p>'; return; }
      if (st.op === "t") {
        const T = Array.from({ length: n }, (_, j) => Array.from({ length: m }, (_, i) => A[i][j]));
        f.innerHTML = `<ol class="dm-steps">
          <li><b>Shape.</b> A is ${m}×${n}, so Aᵀ is ${n}×${m}: rows and columns swap.</li>
          <li><b>Rule.</b> Row <i>i</i> of A becomes column <i>i</i> of Aᵀ.</li>
          <li><b>Result.</b> ${grid(A)} <span class="dm-arrow">→</span> ${grid(T)}</li></ol>`;
        return;
      }
      const B = sub("B", n, p), C = [], rows = [];
      for (let i = 0; i < m; i++) { C.push([]); for (let j = 0; j < p; j++) {
        const terms = A[i].map((a, k) => a * B[k][j]), v = terms.reduce((s, x) => s + x, 0);
        C[i].push(v);
        const prod = A[i].map((a, k) => `${fmt(a)}·${fmt(B[k][j])}`).join(" + "), mid = terms.map(fmt).join(" + ");
        rows.push(`<li><code>C[${i + 1},${j + 1}]</code> = ${prod}${(prod + mid).length <= 34 ? " = " + mid : ""} = <b>${fmt(v)}</b></li>`); } }
      f.innerHTML = `<ol class="dm-steps">
        <li><b>Check the shapes.</b> A is ${m}×${n} and B is ${n}×${p}. The inner numbers match (${n} = ${n}), so A×B exists and is ${m}×${p} (the outer numbers).</li>
        <li><b>Each entry</b> C[row,col] = that row of A times that column of B, multiplied pair by pair and added up:<ul class="dm-cells">${rows.join("")}</ul></li>
        <li><b>Result</b> (${m}×${p}): <span class="dm-m"><i class="dm-name">C&nbsp;=</i>${grid(C)}</span></li></ol>`;
    }
    draw();
  };
})();
