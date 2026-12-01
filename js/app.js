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
      <div class="box tip"><p><b>How to use this site:</b> work through the modules in order, or jump to any topic. Each lesson ends with a short quiz; answer every question correctly (or press <i>Mark as complete</i>) to track your progress. Progress is saved in this browser.</p></div>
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

  function lessonView(l) {
    const i = all.indexOf(l);
    const prev = all[i - 1], next = all[i + 1];
    const quiz = l.quiz || [];
    main.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> / <a href="#/m/${l.module.id}">${esc(l.module.title)}</a> / Lesson ${l.index + 1}</div>
      <h1>${esc(l.title)}</h1>
      <p class="lead">${l.summary}</p>
      <article class="content">${l.body}</article>
      ${quiz.length ? `<section class="quiz"><h2>Check yourself</h2>
        ${quiz.map((q, qi) => `
          <div class="q" data-q="${qi}">
            <p>${qi + 1}. ${q.q}</p>
            ${q.options.map((o, oi) => `<button class="opt" data-o="${oi}">${o}</button>`).join("")}
            <div class="explain">${q.explain || ""}</div>
          </div>`).join("")}
      </section>` : ""}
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
        if (answered === quiz.length && correct === quiz.length) setDone(l, true);
        else if (answered === quiz.length) {
          const row = main.querySelector(".complete-row");
          row.insertAdjacentHTML("beforeend", `<span>${correct}/${quiz.length} correct. <a href="#" id="retry">Try again</a></span>`);
          row.querySelector("#retry").addEventListener("click", e => { e.preventDefault(); lessonView(l); });
        }
      }));
    });
    bindComplete(l);

    // demos
    main.querySelectorAll("[data-demo]").forEach(el => {
      const fn = window.DEMOS && window.DEMOS[el.dataset.demo];
      if (fn) { try { fn(el); } catch (e) { el.textContent = "Demo failed to load: " + e.message; } }
    });

    typeset(main);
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

  document.getElementById("search").addEventListener("input", applySearch);
  document.getElementById("menuBtn").addEventListener("click", () => sidebar.classList.toggle("open"));
  window.addEventListener("hashchange", route);
  // KaTeX loads with "defer"; wait for it so the first render is typeset.
  if (window.renderMathInElement) route();
  else window.addEventListener("load", route);
})();
