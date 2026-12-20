// "Beginner → Expert" tab: three detailed explanations per topic, each with a check question.
// Data: LV(lessonId, { b: {t, q}, a: {t, q}, e: {t, q} })  (t = html, q = one ask or an array of asks)
(function () {
  window.LEVELS = window.LEVELS || {};
  window.LV = function (id, o) { window.LEVELS[id] = o; };
  const TIERS = [
    ["b", "Beginner", "lv-b", "Start here: the idea in everyday words."],
    ["a", "Advanced", "lv-a", "The rules, the reasons, and the usual traps."],
    ["e", "Expert", "lv-e", "Edge cases, proofs, and how practitioners think."]
  ];
  const DONE = "m4ds-levels-v1";
  let done = {}; try { done = JSON.parse(localStorage.getItem(DONE)) || {}; } catch (e) { done = {}; }
  const save = () => { try { localStorage.setItem(DONE, JSON.stringify(done)); } catch (e) {} };
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  window.renderLevels = function (box, l, typeset, parseNum) {
    const L = window.LEVELS[l.id];
    const mark = (k) => (done[l.id] || {})[k];
    const tiers = TIERS.filter(t => L[t[0]]);
    const first = (tiers.find(t => !mark(t[0])) || tiers[0])[0];
    box.innerHTML = `<div class="lv-tabbar" role="tablist" aria-label="Level">` + tiers.map(([k, name, cls]) =>
      `<button type="button" role="tab" class="lv-tabbtn ${cls}${k === first ? " on" : ""}" data-k="${k}" aria-selected="${k === first}">${name}${mark(k) ? ` <span class="lv-tick">✓</span>` : ""}</button>`).join("") + `</div>` +
      `<div class="lv-wrap">` + tiers.map(([k, name, cls, sub]) => {
      const T = L[k], qs = [].concat(T.q || []);
      return `<article class="lv-card ${cls}" data-k="${k}" role="tabpanel"${k === first ? "" : " hidden"}>
        <header class="lv-head"><span class="lv-badge">${name}</span><span class="lv-sub">${sub}</span>${mark(k) ? `<span class="lv-ok">✓ done</span>` : ""}</header>
        ${T.h ? `<h2 class="lv-title">${T.h}</h2>` : ""}
        <div class="lv-body">${T.t}</div>
        ${qs.map((q, qi) => `<div class="lv-q" data-qi="${qi}"><p class="lv-qt"><b>Check:</b> ${q.q}</p>
          ${q.type === "choice"
            ? `<div class="lv-opts">${q.options.map((o, oi) => `<button type="button" class="lv-opt" data-o="${oi}">${o}</button>`).join("")}</div>`
            : `<div class="lv-num"><input class="lv-input" type="text" inputmode="decimal" placeholder="Your answer" aria-label="Your answer"><button type="button" class="btn small lv-check">Check</button></div>`}
          <p class="lv-fb" aria-live="polite" hidden></p></div>`).join("")}
      </article>`;
    }).join("") + `</div>`;
    typeset(box);
    box.querySelectorAll(".lv-tabbtn").forEach(tb => tb.addEventListener("click", () => {
      box.querySelectorAll(".lv-tabbtn").forEach(x => { const on = x === tb; x.classList.toggle("on", on); x.setAttribute("aria-selected", on); });
      box.querySelectorAll(".lv-card").forEach(c => { c.hidden = c.dataset.k !== tb.dataset.k; });
    }));
    box.querySelectorAll(".lv-card").forEach(card => {
      const k = card.dataset.k, qs = [].concat(L[k].q || []);
      const solved = new Set();
      const verdict = (qi, ok) => {
        const q = qs[qi], wrap = card.querySelector(`.lv-q[data-qi="${qi}"]`), fb = wrap.querySelector(".lv-fb");
        fb.hidden = false; fb.className = "lv-fb " + (ok ? "good" : "bad");
        fb.innerHTML = (ok ? "<b>Correct.</b> " : "<b>Not yet.</b> ") + (ok ? (q.explain || "") : (q.hint ? "Hint: " + q.hint : "Try again."));
        typeset(fb);
        if (ok) {
          solved.add(qi);
          if (solved.size === qs.length) {
            (done[l.id] = done[l.id] || {})[k] = 1; save();
            const h = card.querySelector(".lv-head"); if (!h.querySelector(".lv-ok")) h.insertAdjacentHTML("beforeend", `<span class="lv-ok">✓ done</span>`);
            const tb = box.querySelector(`.lv-tabbtn[data-k="${k}"]`); if (tb && !tb.querySelector(".lv-tick")) tb.insertAdjacentHTML("beforeend", ` <span class="lv-tick">✓</span>`);
          }
        }
      };
      card.querySelectorAll(".lv-q").forEach(w => {
        const qi = +w.dataset.qi, q = qs[qi];
        if (q.type === "choice") {
          w.querySelectorAll(".lv-opt").forEach(b => b.addEventListener("click", () => {
            const ok = +b.dataset.o === q.answer;
            b.classList.add(ok ? "right" : "wrong");
            verdict(qi, ok);
          }));
        } else {
          const inp = w.querySelector(".lv-input"), go = () => {
            const v = parseNum(inp.value), tol = q.tol == null ? 0.01 : q.tol;
            verdict(qi, Number.isFinite(v) && Math.abs(v - q.answer) <= tol + 1e-9);
          };
          w.querySelector(".lv-check").addEventListener("click", go);
          inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
        }
      });
    });
  };
})();
