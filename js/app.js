(function () {
  "use strict";
  const modules = window.COURSE.modules;
  const KEY = "m4ds-progress-v1";
  const main = document.getElementById("main");
  const sidebar = document.getElementById("sidebar");

  // ---------- data helpers ----------
  const all = [];
  modules.forEach(m => m.lessons.forEach((l, i) => { l.module = m; l.index = i; all.push(l); }));
  const byId = id => all.find(l => l.id === id);
  const modById = id => modules.find(m => m.id === id);

  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { progress = {}; }
  const save = () => localStorage.setItem(KEY, JSON.stringify(progress));
  const isDone = id => !!progress[id];
  const pct = list => list.length ? Math.round(100 * list.filter(l => isDone(l.id)).length / list.length) : 0;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- math rendering ----------
  function typeset(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false
      });
    }
  }

  // ---------- sidebar ----------
  function renderSidebar(activeId) {
    sidebar.innerHTML = modules.map(m => `
      <h4><a href="#/m/${m.id}" style="padding:0;color:inherit">${m.icon} ${esc(m.title)}</a><span>${pct(m.lessons)}%</span></h4>
      ${m.lessons.map(l => `
        <a href="#/l/${l.id}" data-title="${esc(l.title.toLowerCase())}" class="${l.id === activeId ? "active" : ""}">
          <span class="chk ${isDone(l.id) ? "done" : ""}">${isDone(l.id) ? "&#10003;" : ""}</span>${esc(l.title)}
        </a>`).join("")}
    `).join("");
    const p = pct(all);
    document.getElementById("overallBar").style.width = p + "%";
    document.getElementById("overallTxt").textContent = p + "%";
    applySearch();
    const act = sidebar.querySelector("a.active");
    if (act) act.scrollIntoView({ block: "nearest" });
  }

  function applySearch() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    sidebar.querySelectorAll("a[data-title]").forEach(a => {
      const lesson = byId(a.getAttribute("href").slice(4));
      const hay = a.dataset.title + " " + (lesson.summary || "").toLowerCase() + " " + (lesson.tags || []).join(" ");
      a.classList.toggle("hidden", q && !hay.includes(q));
    });
  }

  // ---------- views ----------
  function home() {
    main.innerHTML = `
      <h1>Math for Data Science</h1>
      <p class="lead">The math you actually need for data science and machine learning — explained from scratch, with worked examples, Python code, interactive demos and quick quizzes.</p>
      <div class="box tip"><p><b>How to use this site:</b> every lesson starts as a <b>🧭 guided lesson</b> — short steps that build intuition first, with a small problem to solve at each step (you can retry, get a hint, or reveal the answer). Switch to <b>📘 Full notes &amp; quiz</b> for the complete write-up, formulas and Python code. Finishing either marks the lesson complete. Progress and your 🔥 daily streak are saved in this browser.</p></div>
      <div class="cards">
        ${modules.map(m => `
          <a class="card" href="#/m/${m.id}">
            <div class="icon">${m.icon}</div>
            <h3>${esc(m.title)}</h3>
            <p>${esc(m.desc)}</p>
            <div class="bar"><div style="width:${pct(m.lessons)}%"></div></div>
            <small>${m.lessons.filter(l => isDone(l.id)).length} / ${m.lessons.length} lessons</small>
          </a>`).join("")}
      </div>
      <h2>Suggested path</h2>
      <ol>
        <li><b>Linear algebra</b> — data is stored as vectors and matrices; most models are matrix operations.</li>
        <li><b>Probability</b> — the language of uncertainty, used by every predictive model.</li>
        <li><b>Statistics</b> — summarize data, estimate, and test whether effects are real.</li>
        <li><b>Calculus</b> — how models learn: derivatives, gradients and gradient descent.</li>
      </ol>
      <p class="footer-note">Original lessons. Topic outline inspired by common data-science math curricula. Built with plain HTML/CSS/JS and KaTeX.</p>`;
    renderSidebar(null);
    document.title = "Math for Data Science";
  }

  function moduleView(m) {
    main.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> / ${esc(m.title)}</div>
      <h1>${m.icon} ${esc(m.title)}</h1>
      <p class="lead">${esc(m.desc)}</p>
      <div class="bar" style="width:100%;max-width:400px"><div style="width:${pct(m.lessons)}%"></div></div>
      <ul class="lesson-list" style="margin-top:22px">
        ${m.lessons.map(l => `<li class="${isDone(l.id) ? "done" : ""}"><a href="#/l/${l.id}"><div><b>${esc(l.title)}</b><span>${esc(l.summary)}</span></div></a></li>`).join("")}
      </ul>`;
    renderSidebar(null);
    document.title = m.title + " · Math for Data Science";
  }

  function runDemos(el) {
    el.querySelectorAll("[data-demo]").forEach(d => {
      const fn = window.DEMOS && window.DEMOS[d.dataset.demo];
      if (fn) { try { fn(d); } catch (e) { d.textContent = "Demo failed to load: " + e.message; } }
    });
  }

  // ---------- streak (days in a row with learning activity) ----------
  const DAYS = "m4ds-days-v1";
  const today = () => new Date().toISOString().slice(0, 10);
  function logActivity() {
    let d = []; try { d = JSON.parse(localStorage.getItem(DAYS)) || []; } catch (e) { }
    if (!d.includes(today())) { d.push(today()); localStorage.setItem(DAYS, JSON.stringify(d.slice(-400))); }
    renderStreak();
  }
  function renderStreak() {
    let d = []; try { d = JSON.parse(localStorage.getItem(DAYS)) || []; } catch (e) { }
    const set = new Set(d); let n = 0; const t = new Date();
    if (!set.has(today())) t.setDate(t.getDate() - 1);
    while (set.has(t.toISOString().slice(0, 10))) { n++; t.setDate(t.getDate() - 1); }
    const el = document.getElementById("streak");
    el.textContent = "🔥 " + n; el.title = n + "-day learning streak";
  }

  // ---------- guided mode ----------
  const GKEY = "m4ds-guided-v1";
  let gpos = {}; try { gpos = JSON.parse(localStorage.getItem(GKEY)) || {}; } catch (e) { gpos = {}; }

  function parseNum(s) {
    s = String(s).trim().replace(/,/g, "").replace(/\s+/g, "");
    if (!s) return NaN;
    if (s.endsWith("%")) return parseFloat(s) / 100;
    if (/^-?[\d.]+\/[\d.]+$/.test(s)) { const [a, b] = s.split("/"); return +a / +b; }
    return Number(s);
  }

  function guidedView(l, box, onFinish) {
    const steps = window.GUIDED[l.id];
    let i = Math.min(gpos[l.id] || 0, steps.length - 1);

    function render() {
      const s = steps[i], a = s.ask;
      gpos[l.id] = i; localStorage.setItem(GKEY, JSON.stringify(gpos));
      box.innerHTML = `
        <div class="g-progress">${steps.map((_, k) => `<span class="${k < i ? "done" : k === i ? "cur" : ""}"></span>`).join("")}</div>
        <div class="g-card">
          <div class="g-step">Step ${i + 1} of ${steps.length}</div>
          <div class="g-text">${s.t}</div>
          ${s.demo ? `<div data-demo="${s.demo}"></div>` : ""}
          ${a ? `<div class="g-ask"><p class="g-q">${a.q}</p>${a.type === "choice"
            ? `<div class="g-opts">${a.options.map((o, k) => `<button class="g-opt" data-o="${k}">${o}</button>`).join("")}</div>`
            : `<input class="g-input" type="text" inputmode="decimal" placeholder="Your answer (e.g. 0.25, 1/4, 25%)" autocomplete="off">`}</div>` : ""}
          <div class="g-feedback"></div>
          <div class="g-nav">
            <button class="btn ghost" data-back ${i === 0 ? "disabled" : ""}>&larr; Back</button>
            <span class="spacer"></span>
            ${a ? `<button class="btn ghost" data-reveal hidden>Show answer</button><button class="btn" data-check disabled>Check</button>` : ""}
            <button class="btn" data-next ${a ? "hidden" : ""}>${i === steps.length - 1 ? "Finish lesson" : "Continue &rarr;"}</button>
          </div>
        </div>`;
      const $ = sel => box.querySelector(sel);
      const fb = $(".g-feedback"), check = $("[data-check]"), next = $("[data-next]"), reveal = $("[data-reveal]");
      let chosen = null, tries = 0, solved = false;

      function succeed(msg) {
        solved = true;
        fb.className = "g-feedback ok";
        fb.innerHTML = `<b>${msg}</b> ${a.explain || ""}`;
        check.hidden = true; reveal.hidden = true; next.hidden = false;
        box.querySelectorAll(".g-opt").forEach(b => { b.disabled = true; if (+b.dataset.o === a.answer) b.classList.add("right"); });
        const inp = $(".g-input"); if (inp) inp.disabled = true;
        typeset(fb); next.focus(); logActivity();
      }
      if (a) {
        if (a.type === "choice") {
          box.querySelectorAll(".g-opt").forEach(b => b.addEventListener("click", () => {
            if (solved) return;
            box.querySelectorAll(".g-opt").forEach(x => x.classList.remove("sel", "wrong"));
            b.classList.add("sel"); chosen = +b.dataset.o; check.disabled = false;
          }));
        } else {
          const inp = $(".g-input");
          inp.addEventListener("input", () => { check.disabled = !inp.value.trim(); });
          inp.addEventListener("keydown", e => { if (e.key === "Enter" && !check.disabled && !solved) check.click(); });
        }
        check.addEventListener("click", () => {
          let ok;
          if (a.type === "choice") ok = chosen === a.answer;
          else { const v = parseNum($(".g-input").value); const tol = a.tol != null ? a.tol : Math.max(1e-9, Math.abs(a.answer) * 0.01); ok = Math.abs(v - a.answer) <= tol; }
          if (ok) return succeed(tries === 0 ? "Correct!" : "Got it!");
          tries++;
          if (a.type === "choice") box.querySelector(`.g-opt[data-o="${chosen}"]`).classList.add("wrong");
          fb.className = "g-feedback bad";
          fb.innerHTML = `<b>Not quite — try again.</b> ${a.hint && tries === 1 ? "Hint: " + a.hint : ""}`;
          if (tries >= 2) reveal.hidden = false;
          typeset(fb);
        });
        reveal.addEventListener("click", () => {
          if (a.type === "number") $(".g-input").value = a.answer;
          succeed("Answer: " + (a.type === "choice" ? a.options[a.answer] : a.answer) + ".");
        });
      }
      $("[data-back]").addEventListener("click", () => { i--; render(); });
      next.addEventListener("click", () => {
        if (i < steps.length - 1) { i++; render(); box.scrollIntoView({ block: "start", behavior: "smooth" }); }
        else { gpos[l.id] = 0; localStorage.setItem(GKEY, JSON.stringify(gpos)); onFinish(); }
      });
      runDemos(box);
      typeset(box);
    }
    render();
  }

  function lessonView(l, forceMode) {
    const i = all.indexOf(l);
    const prev = all[i - 1], next = all[i + 1];
    const quiz = l.quiz || [];
    const hasGuided = !!(window.GUIDED && window.GUIDED[l.id]);
    const mode = hasGuided ? (forceMode || localStorage.getItem("m4ds-mode") || "guided") : "notes";
    main.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> / <a href="#/m/${l.module.id}">${esc(l.module.title)}</a> / Lesson ${l.index + 1}</div>
      <h1>${esc(l.title)}</h1>
      <p class="lead">${l.summary}</p>
      ${hasGuided ? `<div class="tabs"><button data-mode="guided" class="${mode === "guided" ? "on" : ""}">🧭 Guided lesson</button><button data-mode="notes" class="${mode === "notes" ? "on" : ""}">📘 Full notes &amp; quiz</button></div>` : ""}
      ${mode === "guided" ? `<section class="guided"></section>` : `
      <article class="content">${l.body}</article>
      ${quiz.length ? `<section class="quiz"><h2>Check yourself</h2>
        ${quiz.map((q, qi) => `
          <div class="q" data-q="${qi}">
            <p>${qi + 1}. ${q.q}</p>
            ${q.options.map((o, oi) => `<button class="opt" data-o="${oi}">${o}</button>`).join("")}
            <div class="explain">${q.explain || ""}</div>
          </div>`).join("")}
      </section>` : ""}`}
      <div class="complete-row">${completeBtn(l)}</div>
      <nav class="pager">
        ${prev ? `<a href="#/l/${prev.id}"><small>&larr; Previous</small>${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="next" href="#/l/${next.id}"><small>Next &rarr;</small>${esc(next.title)}</a>` : `<a class="next" href="#/"><small>Finished!</small>Back to home</a>`}
      </nav>`;

    // quiz logic
    let correct = 0;
    main.querySelectorAll(".q").forEach(box => {
      const q = quiz[+box.dataset.q];
      box.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => {
        if (box.classList.contains("answered")) return;
        const o = +btn.dataset.o;
        box.classList.add("answered");
        box.querySelectorAll(".opt").forEach(b => { b.disabled = true; });
        box.querySelector(`[data-o="${q.answer}"]`).classList.add("right");
        if (o === q.answer) { correct++; } else { btn.classList.add("wrong"); }
        const answered = main.querySelectorAll(".q.answered").length;
        if (o === q.answer) logActivity();
        if (answered === quiz.length && correct === quiz.length) setDone(l, true);
        else if (answered === quiz.length) {
          const row = main.querySelector(".complete-row");
          row.insertAdjacentHTML("beforeend", `<span>${correct}/${quiz.length} correct. <a href="#" id="retry">Try again</a></span>`);
          row.querySelector("#retry").addEventListener("click", e => { e.preventDefault(); lessonView(l); });
        }
      }));
    });
    bindComplete(l);

    main.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => {
      localStorage.setItem("m4ds-mode", b.dataset.mode);
      lessonView(l, b.dataset.mode);
    }));

    if (mode === "guided") {
      typeset(main.querySelector(".lead"));
      const box = main.querySelector(".guided");
      guidedView(l, box, () => {
        setDone(l, true); logActivity();
        box.innerHTML = `<div class="g-card g-finish">
          <div class="big">🎉</div><h2>Lesson complete!</h2>
          <p>You finished <b>${esc(l.title)}</b>. Want the formulas and code in one place? Open the full notes.</p>
          <div class="g-nav" style="justify-content:center">
            <button class="btn ghost" data-notes>📘 Full notes &amp; quiz</button>
            <button class="btn ghost" data-again>↺ Restart</button>
            ${next ? `<a class="btn" href="#/l/${next.id}">Next: ${esc(next.title)} &rarr;</a>` : `<a class="btn" href="#/">Back to home</a>`}
          </div></div>`;
        box.querySelector("[data-notes]").onclick = () => { localStorage.setItem("m4ds-mode", "notes"); lessonView(l, "notes"); };
        box.querySelector("[data-again]").onclick = () => lessonView(l, "guided");
      });
    } else {
      runDemos(main);
      typeset(main);
    }
    renderSidebar(l.id);
    document.title = l.title + " · Math for Data Science";
  }

  function completeBtn(l) {
    return isDone(l.id)
      ? `<span class="done-badge">&#10003; Completed</span> <button class="btn ghost" id="toggleDone">Mark as not complete</button>`
      : `<button class="btn" id="toggleDone">Mark as complete</button>`;
  }
  function bindComplete(l) {
    const b = main.querySelector("#toggleDone");
    if (b) b.addEventListener("click", () => setDone(l, !isDone(l.id)));
  }
  function setDone(l, v) {
    if (v) progress[l.id] = Date.now(); else delete progress[l.id];
    save();
    const row = main.querySelector(".complete-row");
    row.innerHTML = completeBtn(l);
    bindComplete(l);
    renderSidebar(l.id);
  }

  // ---------- router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [kind, id] = h.split("/");
    sidebar.classList.remove("open");
    if (kind === "l" && byId(id)) lessonView(byId(id));
    else if (kind === "m" && modById(id)) moduleView(modById(id));
    else home();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  renderStreak();
  document.getElementById("search").addEventListener("input", applySearch);
  document.getElementById("menuBtn").addEventListener("click", () => sidebar.classList.toggle("open"));
  window.addEventListener("hashchange", route);
  // KaTeX loads with "defer"; wait for it so the first render is typeset.
  if (window.renderMathInElement) route();
  else window.addEventListener("load", route);
})();
