// "Beginner → Expert" tab: three explanations per topic.
// Flat tier: { t, q }. Stepped tier (one screen at a time): { h?, steps: [{ h, t, q }] }.
// All three tiers (Beginner, Advanced, Expert) are always open; steps inside a tier unlock one at a time.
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

  const qBlock = (q, qi) => `<div class="lv-q" data-qi="${qi}"><p class="lv-qt"><b>Check:</b> ${q.q}</p>
    ${q.type === "choice"
      ? `<div class="lv-opts">${q.options.map((o, oi) => `<button type="button" class="lv-opt" data-o="${oi}">${o}</button>`).join("")}</div>`
      : `<div class="lv-num"><input class="lv-input" type="text" inputmode="decimal" placeholder="Your answer" aria-label="Your answer"><button type="button" class="btn small lv-check">Check</button></div>`}
    <p class="lv-fb" aria-live="polite" hidden></p></div>`;

  const renderTiers = function (box, l, typeset, parseNum) {
    const L = window.LEVELS[l.id];
    const mark = (k) => (done[l.id] || {})[k];
    const stepped = !!(L.b && L.b.steps);
    const locked = () => false; // tabs are always open
    const tiers = TIERS.filter(t => L[t[0]]);
    const first = (tiers.find(t => !mark(t[0]) && !locked(t[0])) || tiers[0])[0];
    const lockNote = (k) => k === "a" ? "Finish Beginner first" : "Finish Advanced first";
    box.innerHTML = `<div class="lv-tabbar" role="tablist" aria-label="Level">` + tiers.map(([k, name, cls]) =>
      `<button type="button" role="tab" class="lv-tabbtn ${cls}${k === first ? " on" : ""}${locked(k) ? " is-locked" : ""}" data-k="${k}" aria-selected="${k === first}"${locked(k) ? ` disabled title="${lockNote(k)}"` : ""}>${name}${mark(k) ? ` <span class="lv-tick">✓</span>` : ""}</button>`).join("") + `</div>` +
      `<div class="lv-wrap">` + tiers.map(([k, name, cls, sub]) => {
      const T = L[k];
      if (T.steps) {
        const n = T.steps.length;
        return `<article class="lv-card ${cls} lv-stepped" data-k="${k}" role="tabpanel"${k === first ? "" : " hidden"}>
          <header class="lv-head"><span class="lv-badge">${name}</span><span class="lv-sub">${sub}</span>${mark(k) ? `<span class="lv-ok">✓ done</span>` : ""}</header>
          ${T.h ? `<h2 class="lv-title">${T.h}</h2>` : ""}
          <div class="lv-stepbar">
            <button type="button" class="btn small ghost lv-prev" disabled>Back</button>
            <span class="lv-steppos">Step 1 of ${n}</span>
            <button type="button" class="btn small lv-next" disabled>Next</button>
          </div>
          ${T.steps.map((s, i) => `<section class="lv-step" data-i="${i}"${i ? " hidden" : ""}>
            <h3 class="lv-step-h">${esc(s.h || "")}</h3>
            <div class="lv-body">${s.t}</div>
            ${qBlock(s.q, 0)}
          </section>`).join("")}
        </article>`;
      }
      const qs = [].concat(T.q || []);
      return `<article class="lv-card ${cls}" data-k="${k}" role="tabpanel"${k === first ? "" : " hidden"}>
        <header class="lv-head"><span class="lv-badge">${name}</span><span class="lv-sub">${sub}</span>${mark(k) ? `<span class="lv-ok">✓ done</span>` : ""}</header>
        ${T.h ? `<h2 class="lv-title">${T.h}</h2>` : ""}
        <div class="lv-body">${T.t || ""}</div>
        ${qs.map((q, qi) => qBlock(q, qi)).join("")}
      </article>`;
    }).join("") + `</div>`;
    typeset(box);
    if (window.mountLvw) window.mountLvw(box);

    const refreshLocks = () => {
      box.querySelectorAll(".lv-tabbtn").forEach(tb => {
        const k = tb.dataset.k, on = locked(k);
        tb.disabled = on;
        tb.classList.toggle("is-locked", on);
        if (on) tb.title = lockNote(k); else tb.removeAttribute("title");
      });
    };
    const showTier = (k) => {
      if (locked(k)) return;
      box.querySelectorAll(".lv-tabbtn").forEach(x => { const on = x.dataset.k === k; x.classList.toggle("on", on); x.setAttribute("aria-selected", on); });
      box.querySelectorAll(".lv-card").forEach(c => { c.hidden = c.dataset.k !== k; });
    };
    box.querySelectorAll(".lv-tabbtn").forEach(tb => tb.addEventListener("click", () => showTier(tb.dataset.k)));

    const markDone = (k, card) => {
      (done[l.id] = done[l.id] || {})[k] = 1; save();
      const h = card.querySelector(".lv-head"); if (!h.querySelector(".lv-ok")) h.insertAdjacentHTML("beforeend", `<span class="lv-ok">✓ done</span>`);
      const tb = box.querySelector(`.lv-tabbtn[data-k="${k}"]`); if (tb && !tb.querySelector(".lv-tick")) tb.insertAdjacentHTML("beforeend", ` <span class="lv-tick">✓</span>`);
      refreshLocks();
    };
    const wireQ = (wrap, q, onOk) => {
      const fb = wrap.querySelector(".lv-fb");
      const verdict = (ok) => {
        fb.hidden = false; fb.className = "lv-fb " + (ok ? "good" : "bad");
        fb.innerHTML = (ok ? "<b>Correct.</b> " : "<b>Not yet.</b> ") + (ok ? (q.explain || "") : (q.hint ? "Hint: " + q.hint : "Try again."));
        typeset(fb);
        if (ok) onOk();
      };
      if (q.type === "choice") {
        wrap.querySelectorAll(".lv-opt").forEach(b => b.addEventListener("click", () => {
          if (wrap.dataset.solved) return;
          const ok = +b.dataset.o === q.answer;
          b.classList.add(ok ? "right" : "wrong");
          if (ok) wrap.dataset.solved = "1";
          verdict(ok);
        }));
      } else {
        const inp = wrap.querySelector(".lv-input"), go = () => {
          if (wrap.dataset.solved) return;
          const v = parseNum(inp.value), tol = q.tol == null ? 0.01 : q.tol;
          const ok = Number.isFinite(v) && Math.abs(v - q.answer) <= tol + 1e-9;
          if (ok) wrap.dataset.solved = "1";
          verdict(ok);
        };
        wrap.querySelector(".lv-check").addEventListener("click", go);
        inp.addEventListener("keydown", ev => { if (ev.key === "Enter") go(); });
      }
    };

    box.querySelectorAll(".lv-card").forEach(card => {
      const k = card.dataset.k, T = L[k];
      if (T.steps) {
        const steps = [...card.querySelectorAll(".lv-step")];
        const pos = card.querySelector(".lv-steppos");
        const prev = card.querySelector(".lv-prev");
        const next = card.querySelector(".lv-next");
        const solved = new Set();
        let i = 0;
        const paint = () => {
          steps.forEach((s, n) => { s.hidden = n !== i; });
          const last = i === steps.length - 1;
          pos.textContent = `Step ${i + 1} of ${steps.length}` + (last && solved.has(i) ? " · level complete" : "");
          prev.disabled = i === 0;
          next.hidden = last;
          next.disabled = !solved.has(i);
        };
        steps.forEach((s, n) => wireQ(s.querySelector(".lv-q"), T.steps[n].q, () => {
          solved.add(n);
          if (solved.size === steps.length) markDone(k, card);
          paint();
        }));
        prev.addEventListener("click", () => { if (i > 0) { i -= 1; paint(); } });
        next.addEventListener("click", () => { if (solved.has(i) && i < steps.length - 1) { i += 1; paint(); } });
        paint();
        return;
      }
      const qs = [].concat(T.q || []);
      const solved = new Set();
      card.querySelectorAll(".lv-q").forEach(w => {
        const qi = +w.dataset.qi;
        wireQ(w, qs[qi], () => {
          solved.add(qi);
          if (solved.size === qs.length) markDone(k, card);
        });
      });
    });
  };
  // Lessons with an interactive page get a switch: "Interactive page" (default) and "Levels" (the step-by-step tiers).
  window.renderLevels = function (box, l, typeset, parseNum) {
    const L = window.LEVELS[l.id];
    if (!L || !L.page) return renderTiers(box, l, typeset, parseNum);
    box.innerHTML = `<div class="lvp-switch" role="tablist" aria-label="View">
        <button type="button" role="tab" class="lvp-sw on" data-v="page" aria-selected="true">Interactive page</button>
        <button type="button" role="tab" class="lvp-sw" data-v="tiers" aria-selected="false">Beginner → Expert steps</button>
      </div>
      <div class="lvp-page">${L.page}</div><div class="lvp-tiers" hidden></div>`;
    const pg = box.querySelector(".lvp-page"), tr = box.querySelector(".lvp-tiers");
    typeset(pg);
    if (window.mountLvw) window.mountLvw(pg);
    let built = false;
    box.querySelectorAll(".lvp-sw").forEach(b => b.addEventListener("click", () => {
      const v = b.dataset.v;
      box.querySelectorAll(".lvp-sw").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-selected", on); });
      pg.hidden = v !== "page"; tr.hidden = v !== "tiers";
      if (v === "tiers" && !built) { built = true; renderTiers(tr, l, typeset, parseNum); }
    }));
  };
})();
