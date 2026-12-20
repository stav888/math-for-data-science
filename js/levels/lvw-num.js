// Interactive widgets for the two number-theory lessons: Factorization and Irrational Numbers.
// Own code and wording. Registered on window.LVW, mounted by window.mountLvw (see lvw-arith.js).
(function () {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];

  // ---- helpers -------------------------------------------------------------
  function factors(n) {
    const out = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
    return out;
  }
  function primeFactors(n) {
    const out = []; let d = 2;
    while (d * d <= n) { while (n % d === 0) { out.push(d); n /= d; } d++; }
    if (n > 1) out.push(n);
    return out;
  }
  function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function divisorsTest(d, n) {
    const rules = {
      2: n % 2 === 0, 3: String(n).split("").reduce((s, c) => s + +c, 0) % 3 === 0,
      4: +(String(n).slice(-2)) % 4 === 0, 5: n % 5 === 0,
      6: n % 2 === 0 && String(n).split("").reduce((s, c) => s + +c, 0) % 3 === 0,
      9: String(n).split("").reduce((s, c) => s + +c, 0) % 9 === 0, 10: n % 10 === 0
    };
    return rules[d];
  }

  // ---- factor tree ---------------------------------------------------------
  function factorTree(el) {
    const draw = (n) => {
      const pf = primeFactors(n);
      const counts = {}; pf.forEach(p => counts[p] = (counts[p] || 0) + 1);
      const exp = Object.keys(counts).map(p => counts[p] > 1 ? `${p}^${counts[p]}` : p).join(" × ");
      el.innerHTML = `<div class="lvw-tree">
        <div class="lvw-tree-root">${n}</div>
        <div class="lvw-tree-conn"></div>
        <div class="lvw-tree-leaves">${pf.map(p => `<span class="lvw-chip on">${p}</span>`).join("")}</div>
        <p class="lvw-note">${n} = ${exp}</p>
        <div class="lvw-row"><button type="button" class="btn small" data-act="again">Another number</button></div>
      </div>`;
      el.querySelector("[data-act=again]").onclick = () => draw(rnd(12, 120));
    };
    draw(48);
  }

  // ---- HCF / LCM -----------------------------------------------------------
  function hcfLcm(el) {
    let a = 24, b = 36;
    const draw = () => {
      const g = gcd(a, b), l = lcm(a, b);
      el.innerHTML = `<div class="lvw-hcf">
        <p class="lvw-note">Two numbers: <b>${a}</b> and <b>${b}</b></p>
        <div class="lvw-hcf-grid">
          <div><span>Highest common factor</span><b>${g}</b></div>
          <div><span>Lowest common multiple</span><b>${l}</b></div>
        </div>
        <p class="lvw-note">Prime factors: ${a} = ${primeFactors(a).join(" × ")}; ${b} = ${primeFactors(b).join(" × ")}</p>
        <div class="lvw-row">
          <label>A <input class="lvw-in" data-a type="number" min="1" max="200" value="${a}"></label>
          <label>B <input class="lvw-in" data-b type="number" min="1" max="200" value="${b}"></label>
          <button type="button" class="btn small" data-act="go">Update</button>
          <button type="button" class="btn small ghost" data-act="new">New pair</button>
        </div>
      </div>`;
      el.querySelector("[data-act=go]").onclick = () => { a = Math.max(1, +el.querySelector("[data-a]").value || 1); b = Math.max(1, +el.querySelector("[data-b]").value || 1); draw(); };
      el.querySelector("[data-act=new]").onclick = () => { a = rnd(6, 60); b = rnd(6, 60); draw(); };
    };
    draw();
  }

  // ---- divisibility shortcuts ---------------------------------------------
  function divisibility(el) {
    let n = 132;
    const ds = [2, 3, 4, 5, 6, 9, 10];
    const draw = () => {
      el.innerHTML = `<div class="lvw-div">
        <p class="lvw-note">Is <b>${n}</b> divisible by…</p>
        <div class="lvw-chips">${ds.map(d => `<button type="button" class="lvw-chip${divisorsTest(d, n) ? " on" : ""}" data-d="${d}">${d}</button>`).join("")}</div>
        <p class="lvw-note">A lit chip means yes, the division leaves no remainder.</p>
        <div class="lvw-row"><button type="button" class="btn small" data-act="new">Another number</button></div>
      </div>`;
      el.querySelectorAll("[data-d]").forEach(b => b.onclick = () => {
        const d = +b.dataset.d;
        b.title = divisorsTest(d, n) ? `${n} / ${d} = ${n / d}` : `${n} is not a multiple of ${d}`;
      });
      el.querySelector("[data-act=new]").onclick = () => { n = rnd(20, 400); draw(); };
    };
    draw();
  }

  // ---- decimal explorer (rational vs irrational) --------------------------
  function decimal(el) {
    const examples = [
      [1, 2], [1, 3], [2, 3], [1, 4], [1, 6], [5, 6], [1, 7], [2, 7], [1, 8], [3, 8]
    ];
    let top = 1, bot = 3;
    const classify = (t, b) => {
      // terminating iff denominator (after reducing) has only factors 2 and 5
      let d = b / gcd(t, b);
      while (d % 2 === 0) d /= 2;
      while (d % 5 === 0) d /= 5;
      return d === 1 ? "terminating" : "repeating";
    };
    const draw = () => {
      const val = top / bot;
      const kind = classify(top, bot);
      const shown = val.toFixed(10).replace(/0+$/, "").replace(/\.$/, "");
      el.innerHTML = `<div class="lvw-dec">
        <p class="lvw-note">Enter a fraction and watch its decimal.</p>
        <div class="lvw-row">
          <label>top <input class="lvw-in" data-t type="number" min="1" max="50" value="${top}"></label>
          <label>bottom <input class="lvw-in" data-b type="number" min="2" max="50" value="${bot}"></label>
          <button type="button" class="btn small" data-act="go">Show decimal</button>
        </div>
        <p class="lvw-dec-val">${top}/${bot} = ${shown}${kind === "repeating" ? "…" : ""}</p>
        <p class="lvw-dec-kind ${kind}">${kind === "terminating" ? "Terminating: a rational number" : "Repeating: still a rational number"}</p>
        <p class="lvw-note">A rational number always stops or repeats. √2 and π never do; those are irrational.</p>
        <div class="lvw-row"><button type="button" class="btn small ghost" data-act="new">Try an example</button></div>
      </div>`;
      el.querySelector("[data-act=go]").onclick = () => { top = Math.max(1, +el.querySelector("[data-t]").value || 1); bot = Math.max(2, +el.querySelector("[data-b]").value || 2); draw(); };
      el.querySelector("[data-act=new]").onclick = () => { [top, bot] = pick(examples); draw(); };
    };
    draw();
  }

  // ---- bracket an irrational root ----------------------------------------
  function bracket(el) {
    const targets = [20, 30, 50, 75, 90, 120, 7, 11];
    let n = pick(targets);
    const draw = () => {
      const lo = Math.floor(Math.sqrt(n)), hi = lo + 1;
      el.innerHTML = `<div class="lvw-bracket">
        <p class="lvw-note">Between which two whole numbers does √${n} lie?</p>
        <div class="lvw-chips">${[lo - 1, lo, hi, hi + 1].map(x => `<button type="button" class="lvw-chip" data-x="${x}">${x} and ${x + 1}</button>`).join("")}</div>
        <p class="lvw-fb" aria-live="polite"></p>
        <div class="lvw-row"><button type="button" class="btn small ghost" data-act="new">Another root</button></div>
      </div>`;
      el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
        const x = +b.dataset.x;
        el.querySelector(".lvw-fb").textContent = x === lo
          ? `Correct: ${lo}² = ${lo * lo} < ${n} < ${hi * hi} = ${hi}², so √${n} is between ${lo} and ${hi}.`
          : `Not quite. Compare the squares: ${lo * lo} and ${hi * hi}.`;
      });
      el.querySelector("[data-act=new]").onclick = () => { n = pick(targets); draw(); };
    };
    draw();
  }

  window.LVW = Object.assign(window.LVW || {}, { factorTree, hcfLcm, divisibility, decimal, bracket });
})();
