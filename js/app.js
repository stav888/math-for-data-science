(function () {
  "use strict";
  const modules = window.COURSE.modules;
  const KEY = "m4ds-progress-v1";
  const main = document.getElementById("main");
  const sidebar = document.getElementById("sidebar");
  const sideList = document.getElementById("sideList");
  const NOTEBOOKS = {
    "foundations": "foundations.ipynb",
    "python": "python.ipynb",
    "py-text": "py-text.ipynb",
    "py-collections": "py-collections.ipynb",
    "py-funcs": "py-funcs.ipynb",
    "py-oop": "py-oop.ipynb",
    "py-io": "py-io.ipynb",
    "numpy": "numpy.ipynb",
    "pandas": "pandas.ipynb",
    "py-algo": "py-algo.ipynb",
    "py-charts": "py-charts.ipynb",
    "py-sql": "py-sql.ipynb",
    "py-product": "py-product.ipynb",
    "py-ml": "py-ml.ipynb",
    "py-nn": "py-nn.ipynb",
    "py-rl": "py-rl.ipynb",
    "linear-algebra": "linear-algebra.ipynb",
    "probability": "probability.ipynb",
    "statistics": "statistics.ipynb",
    "calculus": "calculus.ipynb"
  };

  // ---------- data helpers ----------
  const all = [];
  modules.forEach(m => m.lessons.forEach((l, i) => { l.module = m; l.index = i; all.push(l); }));
  const byId = id => all.find(l => l.id === id);
  const modById = id => modules.find(m => m.id === id);

  // ---------- categories (tracks): each has its own home, sidebar and progress ----------
  const TRACKS = {
    math: { title: "Math", logo: "M", home: "#/",
      lead: "The math you actually need for data science and machine learning, from scratch: a question at each step, then the formulas and Python." },
    python: { title: "Python", logo: "P", home: "#/python",
      lead: "Learn to code in Python from zero: one small idea per lesson, code that runs right on the page, and exercises that check your answers." },
    sql: { title: "SQL", logo: "S", home: "#/sql",
      lead: "Ask a database questions: filter, group, join tables, and build reports." }
  };
  modules.forEach(m => { m.track = m.track || "math"; });
  // Visual essays linked from related lessons (shown as a promo box, never buried).
  const ESSAYS = [
    {
      id: "train-test-validation",
      href: "#/explain/train-test-validation",
      title: "Train, Test & Validation",
      blurb: "Interactive essay: split the data, pick features, and see why peeking at the test set lies.",
      img: "images/explain-train-test-validation.png",
      lessons: ["ml-first", "ml-pipeline", "ml-trees"],
    },
    {
      id: "decision-trees",
      href: "#/explain/decision-trees",
      title: "Decision Trees",
      blurb: "Interactive essay: nested splits, entropy, information gain, and why depth too deep overfits.",
      img: "images/explain-decision-trees.png",
      lessons: ["ml-trees"],
    },
    {
      id: "roc-auc",
      href: "#/explain/roc-auc",
      title: "ROC & AUC",
      blurb: "Interactive essay: sweep the threshold on a ROC curve and read AUC as ranking quality.",
      img: "images/explain-roc-auc.png",
      lessons: ["ml-classify"],
    },
    {
      id: "bias-variance",
      href: "#/explain/bias-variance",
      title: "Bias & Variance",
      blurb: "Interactive essay: move model complexity and watch underfit vs overfit on a noisy curve.",
      img: "images/explain-bias-variance.png",
      lessons: ["ml-curves", "ml-trees"],
    },
    {
      id: "precision-recall",
      href: "#/explain/precision-recall",
      title: "Precision & Recall",
      blurb: "Interactive essay: scroll the story, drag the threshold, and feel the precision–recall tradeoff.",
      img: "images/explain-precision-recall.png",
      lessons: ["ml-classify", "ml-first"],
      modules: ["py-ml"]
    }
  ];
  function essaysForLesson(l) {
    return ESSAYS.filter(e =>
      (e.lessons && e.lessons.includes(l.id)) ||
      (e.modules && e.modules.includes(l.module.id) && e.lessons && e.lessons.includes(l.id))
    );
  }
  function essayPromoFor(l) {
    const list = essaysForLesson(l);
    if (!list.length) return "";
    return list.map(e =>
      `<a class="lab-promo essay-promo" href="${e.href}"><b>Interactive essay · ${esc(e.title)}</b><span>${esc(e.blurb)}</span><span class="lab-go" aria-hidden="true">→</span></a>`
    ).join("");
  }
  // One primary essay image per lesson when several essays match (OMP QA: avoid PR/TTV on wrong pages).
  const PRIMARY_ESSAY_BY_LESSON = {
    "ml-classify": "precision-recall",
    "ml-first": "train-test-validation",
    "ml-pipeline": "train-test-validation",
    "ml-trees": "decision-trees",
    "ml-curves": "bias-variance"
  };
  // Prefer a related essay diagram over the generic module picture (module img stays on #/m/…).
  function lessonTopicPicture(l) {
    const withImg = essaysForLesson(l).filter(e => e.img);
    const want = PRIMARY_ESSAY_BY_LESSON[l.id];
    const e = (want && withImg.find(x => x.id === want)) || withImg[0];
    if (e) {
      return `<figure class="topic-img topic-img-lesson"><figcaption class="topic-img-cap">${esc(e.title)} · open the interactive essay</figcaption><a class="topic-img-link" href="${e.href}"><img src="${e.img}?v=2" alt="${esc(e.title)} diagram — opens the interactive essay" loading="lazy"></a></figure>`;
    }
    if (l.module.img) {
      return `<figure class="topic-img topic-img-lesson"><figcaption class="topic-img-cap">Topic picture</figcaption><img src="${l.module.img}" alt="${esc(l.module.title)} explained in one picture" loading="lazy"></figure>`;
    }
    return "";
  }
  let track = ["python", "sql"].includes(localStorage.getItem("m4ds-track")) ? localStorage.getItem("m4ds-track") : "math";
  const tModules = () => modules.filter(m => m.track === track);
  const tAll = () => all.filter(l => l.module.track === track);
  function setTrack(t) {
    track = TRACKS[t] ? t : "math";
    localStorage.setItem("m4ds-track", track);
    const T = TRACKS[track];
    document.getElementById("logo").textContent = T.logo;
    document.getElementById("brand").href = T.home;
    const sl = document.getElementById("statsLink"); if (sl) sl.href = "#/stats/" + track;
    document.querySelectorAll("#tracks [data-track]").forEach(a => {
      const on = a.dataset.track === track;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.getElementById("search").placeholder = track === "python" ? "Search Python lessons..." : track === "sql" ? "Search SQL lessons..." : "Search math lessons...";
  }
  const siteTitle = () => TRACKS[track].title;

  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { progress = {}; }
  const save = () => localStorage.setItem(KEY, JSON.stringify(progress));
  const isDone = id => !!progress[id];
  const pct = list => list.length ? Math.round(100 * list.filter(l => isDone(l.id)).length / list.length) : 0;

  // Coding practices (CodeSignal-style tasks). Separate from lesson checkmarks.
  const PRKEY = "m4ds-practice-v1";
  const PRCODE = "m4ds-prcode-v1";
  let practice = {};
  try { practice = JSON.parse(localStorage.getItem(PRKEY)) || {}; } catch (e) { practice = {}; }
  let prcode = {};
  try { prcode = JSON.parse(localStorage.getItem(PRCODE)) || {}; } catch (e) { prcode = {}; }
  const practiceDone = id => !!practice[id];
  const savePractice = id => { practice[id] = Date.now(); localStorage.setItem(PRKEY, JSON.stringify(practice)); };
  const savePrCode = (id, code) => { prcode[id] = code; localStorage.setItem(PRCODE, JSON.stringify(prcode)); };
  const pathById = id => (window.PY_PATHS || []).find(p => p.id === id);
  const findTask = id => {
    for (const p of window.PY_PATHS || []) for (const c of p.courses || []) {
      const i = c.tasks.findIndex(t => t.id === id);
      if (i >= 0) return { path: p, course: c, task: c.tasks[i], index: i };
    }
    return null;
  };
  const pathLessons = p => (p.modules || []).flatMap(id => (modById(id) || { lessons: [] }).lessons);
  const pathTasks = p => (p.courses || []).flatMap(c => c.tasks);
  function pathProgress(p) {
    const lessons = pathLessons(p);
    const total = lessons.length;
    const done = lessons.filter(l => isDone(l.id)).length;
    return { lessons, tasks: [], total, done, pct: total ? Math.round(100 * done / total) : 0 };
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // One thin, consistent icon set. No emoji.
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    curve: '<path d="M3 19h18M4 16c4 0 5-10 9-10s5 10 8 10"/>',
    bars: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    code: '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/>',
    start: '<path d="M4 20h4v-4h4v-4h4V8h4V4"/>',
    text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    fn: '<path d="M15 4c-3 0-3 2-3.5 6S10 20 7 20M8 11h7"/>',
    obj: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    box: '<path d="M7 4H5v16h2M17 4h2v16h-2"/><circle cx="12" cy="12" r="1.2"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    table: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M3 14h18M9 4v16"/>',
    tree: '<circle cx="12" cy="5" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M11 7l-4 9M13 7l4 9"/>',
    slope: '<path d="M3 19h18M4 16L20 5"/><circle cx="9" cy="12" r="1.5"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="2.5"/><path d="M4 5v14c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V5M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5"/>',
    funnel: '<path d="M3 4h18l-7 8v7l-4 2v-9z"/>',
    dots: '<path d="M4 4v16h16"/><circle cx="9" cy="15" r="1.3"/><circle cx="12" cy="11" r="1.3"/><circle cx="17" cy="7" r="1.3"/>',
    net: '<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 7.5l10 4M7 16.5l10-4"/>'
  };
  const icon = name => `<svg class="mi" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.grid}</svg>`;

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
  // The strength chart now lives only on the Analysis page (simpler screen).
  function renderMiniStats() {
    return;
    const html = window.STATS.mini(tModules(), "#/stats/" + track, esc);
    let side = document.getElementById("statsSide");
    if (!side) { side = document.createElement("aside"); side.id = "statsSide"; side.className = "stats-side"; side.setAttribute("aria-label", "My strengths"); document.querySelector(".layout").appendChild(side); }
    side.innerHTML = html;
    const inSide = sidebar.querySelector(".side-mini");
    if (inSide) inSide.innerHTML = html;
  }
  window.addEventListener("m4ds-stats", renderMiniStats);

  function studyOptionLinks() {
    const items = [];
    if (track === "math") {
      if (window.LAB) items.push({ href: "#/lab/statistics", title: "Statistics Lab", desc: "Explore, Code & Practice interactively" });
      if (window.LAB && window.LAB.topics.includes("algebra")) items.push({ href: "#/lab/algebra", title: "Algebra Lab", desc: "20 interactive algebra skill areas" });
      if (window.ROADMAP) items.push({ href: "#/roadmap", title: "Data Science Roadmap", desc: "Big-picture map across all topics" });
      if (window.EXTCOURSES) items.push({ href: "#/courses", title: "More courses", desc: "Focused study tracks by goal" });
      items.push({ href: "#/stats/math", title: "My analysis", desc: "Strengths, weak spots & review" });
    } else if (track === "python") {
      if (window.PYCOURSE) items.push({ href: "#/pycourse", title: "Python Course", desc: `${window.PYCOURSE.count()} short steps in ${window.PYCOURSE.modules.length} modules, in any order` });
      if (window.PLAYGROUND) items.push({ href: "#/playground/python", title: "Playground", desc: "Python exercises and a free editor" });
      if (window.MYTASKS) items.push({ href: "#/tasks", title: "Tasks for me", desc: `${window.MYTASKS.count()} mixed tasks, weakest topics first` });
      if (window.EXTCOURSES) items.push({ href: "#/courses/python", title: "More courses", desc: `${window.EXTCOURSES.count()} tracks built from these topics` });
      items.push({ href: "#/stats/python", title: "My analysis", desc: "Strengths, weak spots & review" });
    } else if (track === "sql") {
      if (window.SQLCOURSE) items.push({ href: "#/sqlcourse", title: "SQL Course", desc: `${window.SQLCOURSE.count()} short steps with a live editor` });
      if (window.PLAYGROUND) items.push({ href: "#/playground/sql", title: "Playground", desc: "SQL exercises and a free editor" });
      if (window.EXTCOURSES) items.push({ href: "#/courses", title: "More courses", desc: "See how SQL fits into data tracks" });
      items.push({ href: "#/stats/sql", title: "My analysis", desc: "Strengths, weak spots & review" });
    }
    return items;
  }

  function studyOptionsHtml() {
    const items = studyOptionLinks();
    if (!items.length) return "";
    return `<section class="study-hub" aria-labelledby="studyHubTitle">
      <h2 class="study-hub-title" id="studyHubTitle">Study options</h2>
      <div class="study-grid">
        ${items.map(it => `<a class="study-card" href="${it.href}"><b>${esc(it.title)}</b><span>${esc(it.desc)}</span></a>`).join("")}
      </div>
    </section>`;
  }

  const SIDE_OPEN_KEY = "m4ds-side-open-v1";
  function readSideOpen() {
    try { return JSON.parse(localStorage.getItem(SIDE_OPEN_KEY) || "{}"); } catch (e) { return {}; }
  }
  function writeSideOpen(map) {
    try { localStorage.setItem(SIDE_OPEN_KEY, JSON.stringify(map)); } catch (e) { /* ignore */ }
  }

  function renderSidebar(activeId) {
    const toolLinks = [];
    if (track === "math") {
      if (window.ROADMAP) toolLinks.push({ href: "#/roadmap", label: "Data Science Roadmap", on: location.hash === "#/roadmap" });
      if (window.LAB) toolLinks.push({ href: "#/lab/statistics", label: "Statistics Lab", on: location.hash.startsWith("#/lab/statistics") });
      if (window.LAB && window.LAB.topics.includes("algebra")) toolLinks.push({ href: "#/lab/algebra", label: "Algebra Lab", on: location.hash.startsWith("#/lab/algebra") });
      if (window.EXTCOURSES) toolLinks.push({ href: "#/courses", label: "More courses", on: location.hash.startsWith("#/courses") });
    } else if (track === "python") {
      if (window.PYCOURSE) toolLinks.push({ href: "#/pycourse", label: "Python Course", on: location.hash.startsWith("#/pycourse") });
      if (window.PLAYGROUND) toolLinks.push({ href: "#/playground/python", label: "Playground", on: location.hash.startsWith("#/playground") });
      if (window.MYTASKS) toolLinks.push({ href: "#/tasks", label: "Tasks for me", on: location.hash.startsWith("#/tasks") });
      if (window.EXTCOURSES) toolLinks.push({ href: "#/courses/python", label: "More courses", on: location.hash.startsWith("#/courses") });
    } else if (track === "sql") {
      if (window.SQLCOURSE) toolLinks.push({ href: "#/sqlcourse", label: "SQL Course", on: location.hash.startsWith("#/sqlcourse") });
      if (window.PLAYGROUND) toolLinks.push({ href: "#/playground/sql", label: "Playground", on: location.hash.startsWith("#/playground") });
      if (window.EXTCOURSES) toolLinks.push({ href: "#/courses", label: "More courses", on: location.hash.startsWith("#/courses") });
    }
    toolLinks.push({ href: "#/stats/" + track, label: "My analysis", on: location.hash.startsWith("#/stats/" + track) });

    const openMap = readSideOpen();
    const activeLesson = activeId ? byId(activeId) : null;
    const hashMod = (location.hash.match(/^#\/m\/([^/]+)/) || [])[1];
    const hashNb = (location.hash.match(/^#\/nb\/([^/]+)/) || [])[1];
    const forceOpenId = (activeLesson && activeLesson.module.id) || hashMod || hashNb || null;

    sideList.innerHTML = `<a href="${TRACKS[track].home}" class="${location.hash === TRACKS[track].home || (track === "math" && (location.hash === "" || location.hash === "#/")) ? "active" : ""}">Home</a>` +
      (toolLinks.length ? `<h4 class="side-section">Practice &amp; tools</h4>` + toolLinks.map(x => `<a href="${x.href}" class="${x.on ? "active" : ""}">${esc(x.label)}</a>`).join("") : "") +
      `<h4 class="side-section">Topics</h4>` +
      tModules().map(m => {
        const onLesson = !!(activeLesson && activeLesson.module.id === m.id);
        const onMod = location.hash === "#/m/" + m.id || hashNb === m.id;
        const expanded = forceOpenId === m.id || !!openMap[m.id];
        return `<div class="side-mod${expanded ? " open" : ""}${onLesson || onMod ? " current" : ""}" data-mid="${m.id}">
          <button type="button" class="side-mod-btn" aria-expanded="${expanded ? "true" : "false"}" data-toggle-mod="${m.id}">
            <span class="side-mod-label">${icon(m.icon)} ${esc(m.title)}</span>
            <span class="side-mod-meta"><span class="side-mod-pct">${pct(m.lessons)}%</span><span class="side-mod-chev" aria-hidden="true"></span></span>
          </button>
          <div class="side-mod-body"${expanded ? "" : " hidden"}>
            <a href="#/m/${m.id}" class="side-overview${onMod && !onLesson ? " active" : ""}">Overview</a>
            ${m.lessons.map(l => `
              <a href="#/l/${l.id}" data-title="${esc(l.title.toLowerCase())}" class="${l.id === activeId ? "active" : ""}">
                <span class="chk ${isDone(l.id) ? "done" : ""}">${isDone(l.id) ? "&#10003;" : ""}</span>${esc(l.title)}
              </a>`).join("")}
            ${NOTEBOOKS[m.id] ? `<a href="#/nb/${m.id}" class="nb-side${location.hash === "#/nb/" + m.id ? " active" : ""}"><span class="chk">&gt;_</span>Python notebook</a>` : ""}
            ${window.PLAYGROUND ? `<a href="${pgFor(m)}" class="nb-side"><span class="chk">&lt;/&gt;</span>Playground</a>` : ""}
          </div>
        </div>`;
      }).join("");

    sideList.querySelectorAll("[data-toggle-mod]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-mod");
        const wrap = btn.closest(".side-mod");
        const body = wrap.querySelector(".side-mod-body");
        const willOpen = body.hasAttribute("hidden");
        // Accordion: one topic open at a time (clearer browse, like a chapter list).
        sideList.querySelectorAll(".side-mod").forEach(other => {
          const otherId = other.getAttribute("data-mid");
          const otherBody = other.querySelector(".side-mod-body");
          const otherBtn = other.querySelector(".side-mod-btn");
          if (otherId === id) return;
          other.classList.remove("open");
          otherBody.setAttribute("hidden", "");
          otherBtn.setAttribute("aria-expanded", "false");
          openMap[otherId] = false;
        });
        wrap.classList.toggle("open", willOpen);
        if (willOpen) body.removeAttribute("hidden"); else body.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        openMap[id] = willOpen;
        writeSideOpen(openMap);
      });
    });

    const p = pct(tAll());
    document.getElementById("overallBar").style.width = p + "%";
    document.getElementById("overallTxt").textContent = p + "%";
    document.getElementById("overall").setAttribute("aria-valuenow", p);
    applySearch();
    renderMiniStats();
    const act = sidebar.querySelector("a.active");
    if (act) act.scrollIntoView({ block: "nearest" });
  }

  function applySearch() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    sidebar.querySelectorAll(".side-mod").forEach(mod => {
      let any = false;
      mod.querySelectorAll("a[data-title]").forEach(a => {
        const lesson = byId(a.getAttribute("href").slice(4));
        const hay = a.dataset.title + " " + (lesson && lesson.summary || "").toLowerCase() + " " + ((lesson && lesson.tags) || []).join(" ");
        const hide = !!(q && !hay.includes(q));
        a.classList.toggle("hidden", hide);
        if (!hide) any = true;
      });
      if (q) {
        // While searching, open modules that still have a visible lesson.
        const body = mod.querySelector(".side-mod-body");
        const btn = mod.querySelector(".side-mod-btn");
        if (any) {
          mod.classList.add("open");
          body.removeAttribute("hidden");
          btn.setAttribute("aria-expanded", "true");
          mod.classList.remove("hidden");
        } else {
          mod.classList.add("hidden");
        }
      } else {
        mod.classList.remove("hidden");
      }
    });
  }

  // ---------- views ----------
  // "Review first": reopens the latest guided question the learner missed, before a new lesson.
  function reviewHtml() {
    const rv = window.STATS && window.STATS.reviewTarget ? window.STATS.reviewTarget(tModules()) : null;
    const l = rv && byId(rv.lesson);
    if (!l) return "";
    return `<section class="resume review">
        <div><h2>Review first</h2><p>You missed a question in ${esc(l.title)}. Fix it before the next lesson.</p></div>
        <a class="btn" href="#/l/${l.id}/${rv.step}">Review question ${rv.step + 1}</a>
      </section>`;
  }

  // Home pages: progress lives only in this browser, so offer a one-click backup and restore.
  function addBackupNote() {
    if (!window.STATS || !window.STATS.exportData) return;
    main.insertAdjacentHTML("beforeend", `<p class="backup-note">Your progress is saved only in this browser. <button class="inline-link" type="button" data-backup="export">Back up my progress</button> or <button class="inline-link" type="button" data-backup="import">restore it from a backup file</button>. A restore does not reopen the page you were on.<input type="file" accept="application/json,.json" data-backup-file hidden></p>`);
    const f = main.querySelector("[data-backup-file]");
    main.querySelector('[data-backup="export"]').onclick = () => window.STATS.exportData();
    main.querySelector('[data-backup="import"]').onclick = () => f.click();
    f.onchange = () => { if (f.files[0]) window.STATS.importData(f.files[0]); };
  }

  function resumeTarget() {
    return tAll().find(l => !isDone(l.id) && (gpos[l.id] || 0) > 0)
      || tAll().find(l => !isDone(l.id))
      || null;
  }

  function home() {
    if (track === "python" && window.PY_PATHS) { pythonHome(); return; }
    const l = resumeTarget();
    const steps = l && window.GUIDED && window.GUIDED[l.id];
    const askIdx = steps ? steps.map((s, k) => s.ask ? k : -1).filter(k => k >= 0).slice(0, 24) : [];
    const at = l ? Math.min(gpos[l.id] || 0, askIdx.length ? askIdx.length - 1 : 0) : 0;
    const resumed = !!(l && (gpos[l.id] || 0) > 0);
    // One clear next step (big card); everything else waits behind "All topics".
    const doneN = tAll().filter(x => isDone(x.id)).length, totalN = tAll().length;
    const stepsDone = l ? (gdone[l.id] || []).length : 0;
    const next = l ? `
      <section class="next-step" aria-labelledby="nextTitle">
        <p class="next-kicker">${resumed ? "Continue where you stopped" : doneN ? "Your next lesson" : "Start here"}</p>
        <h2 id="nextTitle">${esc(l.title)}</h2>
        <p class="next-meta">${esc(l.module.title)} · lesson ${l.index + 1} of ${l.module.lessons.length}${askIdx.length ? ` · ${askIdx.length} questions, in a mixed order` : ""}</p>
        ${askIdx.length ? `<div class="next-steps" aria-label="${stepsDone} of ${askIdx.length} questions done">${askIdx.map(k => `<span class="${(gdone[l.id] || []).includes(k) ? "on" : ""}"></span>`).join("")}</div>` : ""}
        <a class="btn big" href="#/l/${l.id}">${resumed ? "Continue" : "Start"} <span aria-hidden="true">→</span></a>
      </section>` : `
      <section class="next-step">
        <p class="next-kicker">All done</p>
        <h2>Course complete</h2>
        <p class="next-meta">Every lesson is marked done in this browser.</p>
        <a class="btn big" href="#/stats/${track}">See what to practise</a>
      </section>`;
    main.innerHTML = `
      <h1 class="home-title">${esc(siteTitle())}</h1>
      <p class="home-progress">${doneN} of ${totalN} lessons done</p>
      ${reviewHtml()}
      ${next}
      ${studyOptionsHtml()}
      ${tModules().length === 1 ? singleModule(tModules()[0]) : `<details class="all-topics" open>
      <summary>All topics (${tModules().length})</summary>
      <ol class="path">
        ${tModules().map((m, idx) => {
          const done = m.lessons.filter(x => isDone(x.id)).length;
          const p = pct(m.lessons);
          return `<li class="path-stop${p === 100 ? " done" : ""}">
            <div class="path-rail"><span class="path-num">${p === 100 ? "&#10003;" : idx + 1}</span>${idx < tModules().length - 1 ? `<span class="path-line"></span>` : ""}</div>
            <a class="path-body" href="#/m/${m.id}">
              <div class="path-head"><h3>${esc(m.title)}</h3><span>${done} / ${m.lessons.length}</span></div>
              <p>${esc(m.desc)}</p>
              <div class="meter" style="--p:${p / 100}"><span></span></div>
            </a>
          </li>`;
        }).join("")}
      </ol></details>`}
      <p class="footer-note">Original lessons. ${track === "math" ? "Topic outline inspired by common data-science math curricula. " : ""}Progress stays in this browser.</p>`;
    requestAnimationFrame(() => main.querySelectorAll(".meter").forEach(el => el.classList.add("on")));
    const det = main.querySelector(".all-topics");
    if (det) det.addEventListener("toggle", () => det.querySelectorAll(".meter").forEach(el => el.classList.add("on")));
    renderSidebar(null);
    document.title = siteTitle();
  }

  function pathFilter() { return localStorage.getItem("m4ds-path-filter") || "all"; }

  // One level per topic. A path sits in that column only when every topic on it is that level.
  const TOPIC_LEVEL = {
    python: "beginner", "py-text": "beginner", "py-collections": "beginner", "py-funcs": "beginner",
    "py-oop": "beginner", "py-io": "beginner", "py-charts": "beginner",
    numpy: "intermediate", pandas: "intermediate", "py-algo": "intermediate", "py-product": "intermediate",
    "py-ml": "intermediate", "py-nn": "intermediate", "py-rl": "intermediate"
  };
  const topicLevel = id => TOPIC_LEVEL[id] || "beginner";
  const levelWord = name => name.charAt(0).toUpperCase() + name.slice(1);
  function pathLevelName(p) {
    const names = [...new Set((p.modules || []).map(topicLevel))];
    return names.length === 1 ? names[0] : (p.level || "beginner");
  }

  function pathCardHtml(p) {
    const s = pathProgress(p);
    const level = pathLevelName(p);
    const practices = s.tasks.length;
    const notebooks = (p.modules || []).filter(id => NOTEBOOKS[id]).length;
    const bits = [];
    if (p.modules.length) bits.push(`${p.modules.length} topic${p.modules.length === 1 ? "" : "s"} · ${s.lessons.length} lessons`);
    if (practices) bits.push(`${practices} practice${practices === 1 ? "" : "s"}`);
    if (notebooks) bits.push(`${notebooks} notebook${notebooks === 1 ? "" : "s"}`);
    const topicLinks = (p.modules || []).map(id => {
      const m = modById(id);
      return m ? `<a class="lvl lvl-${topicLevel(id)}" href="#/m/${m.id}">${esc(m.title)}</a>` : "";
    }).filter(Boolean).join("");
    return `<li class="path-card lvl-${level}${s.pct === 100 ? " done" : ""}">
      <div class="path-card-top"><span class="lvl lvl-${level}">${esc(levelWord(level))}</span><span class="path-card-count">${s.pct === 100 ? "Complete" : `${s.done} / ${s.total} done`}</span></div>
      <h2><a href="#/path/${p.id}">${esc(p.title)}</a></h2>
      <p>${esc(p.blurb)}</p>
      ${topicLinks ? `<p class="path-topic-line">${topicLinks}</p>` : ""}
      <p class="path-meta">${bits.map(x => `<span>${esc(x)}</span>`).join("")}</p>
      <div class="meter" role="progressbar" aria-label="${esc(p.title)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.pct}" style="--p:${s.pct / 100}"><span></span></div>
      <p class="path-actions"><a class="btn" href="#/path/${p.id}">${s.done ? "Continue learning" : "Explore path"}<span aria-hidden="true"> →</span></a></p>
    </li>`;
  }

  // Intermediate in its own column; every other level shares the columns beside it.
  function pathLevelCols(paths) {
    const groups = new Map();
    for (const p of paths) {
      const name = pathLevelName(p);
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(p);
    }
    const names = [...groups.keys()].sort((a, b) => {
      if (a === "beginner") return -1;
      if (b === "beginner") return 1;
      return a.localeCompare(b);
    });
    return names.map(name => {
      const list = groups.get(name);
      const topics = modules.filter(m => m.track === "python" && topicLevel(m.id) === name);
      return `<section class="path-level-col lvl-${name}" data-level="${esc(name)}" aria-labelledby="lvl-${esc(name)}">
        <h3 id="lvl-${esc(name)}"><span class="lvl lvl-${name}">${esc(levelWord(name))}</span> <span>${topics.length} topics</span></h3>
        <ul class="level-topics">${topics.map(m => `<li><a class="lvl lvl-${name}" href="#/m/${m.id}">${esc(m.title)}</a></li>`).join("")}</ul>
        <ol class="path-cards">${list.map(pathCardHtml).join("")}</ol>
      </section>`;
    }).join("");
  }

  function pythonHome() {
    const filter = pathFilter();
    // SQL has its own top-level category now, so keep its legacy practice
    // path out of the Python home. The lessons and notebook remain available
    // from the SQL category.
    const allPaths = (window.PY_PATHS || []).filter(p => p.id !== "sql");
    const totals = allPaths.reduce((sum, p) => {
      const s = pathProgress(p);
      sum.done += s.done;
      sum.total += s.total;
      sum.lessons += s.lessons.length;
      sum.practices += s.tasks.length;
      return sum;
    }, { done: 0, total: 0, lessons: 0, practices: 0 });
    const overallPct = totals.total ? Math.round(100 * totals.done / totals.total) : 0;
    const paths = allPaths.filter(p => {
      if (filter !== "progress") return true;
      const s = pathProgress(p);
      return s.done > 0 && s.pct < 100;
    });
    const l = resumeTarget();
    const resumed = !!(l && (gpos[l.id] || 0) > 0);
    const doneN = tAll().filter(x => isDone(x.id)).length;
    const courseHref = window.PYCOURSE ? "#/pycourse" : (l ? `#/l/${l.id}` : "#/path/start-python");
    // One big next step: resume a lesson if started; otherwise send beginners to the Python Course.
    const startCard = l && (resumed || doneN)
      ? `<section class="py-start next-step" aria-labelledby="pyNextTitle">
          <p class="next-kicker">${resumed ? "Continue where you stopped" : "Your next lesson"}</p>
          <h2 id="pyNextTitle">${esc(l.title)}</h2>
          <p class="next-meta">${esc(l.module.title)} · lesson ${l.index + 1} of ${l.module.lessons.length}</p>
          <a class="btn big" href="#/l/${l.id}">${resumed ? "Continue" : "Start"} <span aria-hidden="true">→</span></a>
        </section>`
      : `<section class="py-start next-step" aria-labelledby="pyNextTitle">
          <p class="next-kicker">Start here</p>
          <h2 id="pyNextTitle">Python Course</h2>
          <p class="next-meta">Short steps with a live editor. One clear path from the first print to a mini project.${window.PYCOURSE ? ` ${window.PYCOURSE.count()} steps in ${window.PYCOURSE.modules.length} modules.` : ""}</p>
          <a class="btn big" href="${courseHref}">Begin <span aria-hidden="true">→</span></a>
        </section>`;
    const doors = [
      window.PYCOURSE && { href: "#/pycourse", tag: "1 · Guided", title: "Python Course", desc: "Step-by-step lessons and checks in the browser." },
      { href: "#/path/start-python", tag: "2 · Topics", title: "Start Programming path", desc: "Basics, text, collections and functions." },
      window.PLAYGROUND && { href: "#/playground/python", tag: "3 · Free practice", title: "Playground", desc: "Write any Python; no grading." },
    ].filter(Boolean);
    main.innerHTML = `<div class="python-home">
      <section class="py-home-hero" aria-labelledby="pyHomeTitle">
        <div class="py-home-copy"><p class="py-eyebrow">Python</p>
          <h1 id="pyHomeTitle">My learning</h1>
          <p>One next step above. Three doors below. All learning paths are listed underneath.</p>
        </div>
        <div class="py-home-progress">
          <div class="py-home-progress-head"><span>Your progress</span><strong>${totals.done} / ${totals.total}</strong></div>
          <div class="meter on" role="progressbar" aria-label="Python learning progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${overallPct}" style="--p:${overallPct / 100}"><span></span></div>
          <span class="py-home-pct">${overallPct}% complete</span>
        </div>
      </section>
      ${reviewHtml()}
      ${startCard}
      <div class="py-doors" aria-label="How to learn">
        ${doors.map(d => `<a class="py-door" href="${d.href}"><span class="py-door-tag">${esc(d.tag)}</span><b>${esc(d.title)}</b><span>${esc(d.desc)}</span></a>`).join("")}
      </div>
      <details class="py-paths-wrap" open>
        <summary>All learning paths (${allPaths.length})</summary>
        <div class="path-filters" role="tablist" aria-label="Which paths">
          <button data-pfilter="progress" class="${filter === "progress" ? "on" : ""}" aria-pressed="${filter === "progress"}">In progress</button>
          <button data-pfilter="all" class="${filter === "all" ? "on" : ""}" aria-pressed="${filter === "all"}">All paths</button>
        </div>
        ${paths.length ? "" : `<p class="lead">Nothing is in progress yet. Switch to All paths and start one.</p>`}
        <div class="path-level-cols">
          ${pathLevelCols(paths)}
        </div>
      </details>
      <p class="footer-note">Original lessons and practices for this site. Progress stays in this browser.</p>
    </div>`;
    main.querySelectorAll("[data-pfilter]").forEach(b => b.onclick = () => {
      localStorage.setItem("m4ds-path-filter", b.dataset.pfilter);
      pythonHome();
    });
    requestAnimationFrame(() => main.querySelectorAll(".meter").forEach(el => el.classList.add("on")));
    renderSidebar(null);
    document.title = "My learning · " + siteTitle();
  }

  function pathView(p) {
    const s = pathProgress(p);
    const lessons = pathLessons(p);
    main.innerHTML = `
      <div class="crumbs"><a href="#/python">My learning</a> / ${esc(p.title)}</div>
      <p class="lvl lvl-${pathLevelName(p)}">${esc(levelWord(pathLevelName(p)))}</p>
      <h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.blurb)}</p>
      <p class="path-meta">${s.done} of ${s.total} done</p>
      <div class="meter on" style="--p:${s.pct / 100}"><span></span></div>
      ${(p.modules || []).length ? `<h2>Topics</h2>
      <ul class="lesson-list">
        ${(p.modules || []).map(id => {
          const m = modById(id);
          if (!m) return "";
          const done = m.lessons.filter(l => isDone(l.id)).length;
          return `<li class="${done === m.lessons.length ? "done" : ""}"><a href="#/m/${m.id}"><div><b>${esc(m.title)}</b><span>${done} / ${m.lessons.length} lessons${NOTEBOOKS[m.id] ? " · notebook" : ""}</span></div></a></li>`;
        }).join("")}
      </ul>` : ""}
      ${lessons.length ? "" : ""}`;
    requestAnimationFrame(() => main.querySelectorAll(".meter").forEach(el => el.classList.add("on")));
    renderSidebar(null);
    document.title = p.title + " · " + siteTitle();
  }

  function practiceView(found) {
    const { path: p, course: c, task: t, index } = found;
    const prev = index > 0 ? c.tasks[index - 1] : null;
    const next = c.tasks[index + 1] || null;
    const code = prcode[t.id] != null ? prcode[t.id] : t.starter;
    const tm = modById(c.module);
    main.innerHTML = `
      <div class="crumbs"><a href="#/python">My learning</a> / <a href="#/path/${p.id}">${esc(p.title)}</a> / ${esc(c.title)}</div>
      <h1>${esc(t.title)}</h1>
      <p class="lead">${esc(t.prompt)}</p>
      <p class="path-meta">Practice ${index + 1} of ${c.tasks.length}${practiceDone(t.id) ? " · solved" : ""}</p>
      ${tm && tm.img ? `<figure class="topic-img topic-img-lesson"><figcaption class="topic-img-cap"><a href="#/m/${tm.id}">${esc(tm.title)}</a></figcaption><a class="topic-img-link" href="#/m/${tm.id}"><img src="${tm.img}" alt="${esc(tm.title)} explained in one picture" loading="lazy"></a></figure>` : ""}
      <div class="practice">
        <textarea id="prCode" spellcheck="false" aria-label="Your Python function">${esc(code)}</textarea>
        <div class="practice-bar">
          <button class="btn" id="prRun">Run checks</button>
          <button class="btn ghost" id="prReset">Reset code</button>
          <span id="prStatus" class="path-meta"></span>
        </div>
        <pre id="prOut" class="pr-out" hidden></pre>
      </div>
      <p class="path-actions">
        ${prev ? `<a class="btn ghost" href="#/pr/${prev.id}">Previous</a>` : ""}
        ${next ? `<a class="btn ghost" href="#/pr/${next.id}">Next</a>` : `<a class="btn ghost" href="#/path/${p.id}">Back to path</a>`}
      </p>`;
    const ta = document.getElementById("prCode");
    const out = document.getElementById("prOut");
    const status = document.getElementById("prStatus");
    ta.addEventListener("input", () => savePrCode(t.id, ta.value));
    document.getElementById("prReset").onclick = () => {
      ta.value = t.starter;
      savePrCode(t.id, t.starter);
      out.hidden = true;
      status.textContent = "";
      failed = false;
      attempt = String(Date.now());
    };
    let attempt = String(Date.now());
    let failed = false;
    document.getElementById("prRun").onclick = async () => {
      const btn = document.getElementById("prRun");
      btn.disabled = true;
      status.textContent = "Loading Python…";
      out.hidden = true;
      try {
        if (!window.NOTEBOOK) throw new Error("The Python runner is not on this page.");
        const py = await window.NOTEBOOK.loadPython();
        const ns = py.globals.get("dict")();
        const buf = [];
        py.setStdout({ batched: s => buf.push(s) });
        py.setStderr({ batched: s => buf.push(s) });
        const src = ta.value + "\n" + t.check;
        await py.loadPackagesFromImports(src, { messageCallback: () => {}, errorCallback: m => buf.push(m) });
        await py.runPythonAsync(src, { globals: ns });
        if (ns.destroy) ns.destroy();
        out.hidden = false;
        out.className = "pr-out ok";
        out.textContent = "All checks passed.";
        status.textContent = "Solved";
        const meta = main.querySelector(".path-meta");
        if (meta) meta.textContent = `Practice ${index + 1} of ${c.tasks.length} · solved`;
        const score = failed ? 0.5 : 1;
        savePractice(t.id);
        if (window.STATS) window.STATS.record({
          key: "pr:" + t.id, module: c.module, lesson: null, src: "nb", type: "code", score, attempt
        });
      } catch (e) {
        failed = true;
        out.hidden = false;
        out.className = "pr-out err";
        const msg = String(e && e.message || e);
        const i = msg.split("\n").findIndex(line => line.includes('File "<exec>"'));
        out.textContent = (i >= 0 ? msg.split("\n").slice(i).join("\n") : msg).trim();
        status.textContent = "Not yet";
        if (window.STATS) window.STATS.record({
          key: "pr:" + t.id, module: c.module, lesson: null, src: "nb", type: "code", score: 0, attempt
        });
      }
      btn.disabled = false;
    };
    renderSidebar(null);
    document.title = t.title + " · " + siteTitle();
  }

  // A category with one module lists its lessons right on the home page.
  function singleModule(m) {
    const next = m.lessons.find(x => !isDone(x.id));
    return `<div class="path-head home-head"><h2>The lessons</h2><span>${m.lessons.filter(x => isDone(x.id)).length} / ${m.lessons.length} done</span></div>
      ${NOTEBOOKS[m.id] ? `<p class="notebook-link"><a class="btn ghost" href="#/nb/${m.id}">Practice notebook</a> <span>Exercises that check your answers, at Beginner or Full level.</span></p>` : ""}
      <ol class="lesson-list numbered">
        ${m.lessons.map(l => `<li class="${isDone(l.id) ? "done" : ""}${next && l.id === next.id ? " up-next" : ""}"><a href="#/l/${l.id}"><div><b>${esc(l.title)}</b><span>${esc(l.summary)}</span></div></a></li>`).join("")}
      </ol>`;
  }

  const pgFor = m => m.track === "python" ? "#/playground/python" : m.track === "sql" ? "#/playground/sql" : "#/playground";
  function moduleView(m) {
    main.innerHTML = `
      <div class="crumbs"><a href="${TRACKS[track].home}">Home</a> / ${esc(m.title)}</div>
      <h1>${icon(m.icon)} ${esc(m.title)}</h1>
      <p class="lead">${esc(m.desc)}</p>
      ${m.img ? `<figure class="topic-img"><img src="${m.img}" alt="${esc(m.title)} explained in one picture" loading="lazy"></figure>` : ""}
      ${window.LAB && window.LAB.forModule(m.id) ? `<a class="lab-promo" href="#/lab/${window.LAB.forModule(m.id)}"><b>Interactive lab</b><span>Visual challenges, real Python with instant checks, and problems from easy to hard.</span><span class="lab-go" aria-hidden="true">→</span></a>` : ""}
      ${NOTEBOOKS[m.id] ? `<p class="notebook-link"><a class="btn" href="#/nb/${m.id}">Python exercises</a> <a class="btn ghost" href="notebooks/${NOTEBOOKS[m.id]}" download>Download .ipynb</a> <span>Run the code here in the browser, or open the notebook in Jupyter or Colab.</span></p>` : ""}
      ${window.PLAYGROUND ? `<p class="notebook-link"><a class="btn ghost" href="${pgFor(m)}">Playground</a> <span>${m.track === "python" || m.track === "sql" ? "Practice exercises and your own code, with no grading." : "A free editor for Python or SQL, with no grading."}</span></p>` : ""}
      <div class="bar" style="width:100%;max-width:400px"><div style="width:${pct(m.lessons)}%"></div></div>
      <ul class="lesson-list" style="margin-top:22px">
        ${m.lessons.map(l => {
          const up = !isDone(l.id) && l.id === (m.lessons.find(x => !isDone(x.id)) || {}).id;
          return `<li class="${isDone(l.id) ? "done" : ""}${up ? " up-next" : ""}"><a href="#/l/${l.id}"><div><b>${esc(l.title)}</b><span>${esc(l.summary)}</span></div></a></li>`;
        }).join("")}
      </ul>`;
    renderSidebar(null);
    document.title = m.title + " · " + siteTitle();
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
    el.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12.2 2.2c.4 2.8-.6 4.6-1.8 6.1-1.5 1.8-3.2 3.5-3.2 6.3 0 3.4 2.7 6.2 6.3 6.2s6.2-2.6 6.2-6.4c0-2.4-1.1-4.1-2.2-5.5-.3 1.8-1.2 2.9-2.1 3.5.7-2.6-.2-4.8-1.4-6.6-.9-1.4-1.7-2.6-1.8-3.6z"/></svg><span>${n}</span>`;
    el.title = n + "-day learning streak";
    el.setAttribute("aria-label", n + "-day learning streak");
  }

  // ---------- guided mode ----------
  const level = () => localStorage.getItem("m4ds-level") || "beginner";
  // Which guided steps are finished, per lesson: { lessonId: [0, 2, ...] }
  const DKEY = "m4ds-gdone-v1";
  let gdone = {}; try { gdone = JSON.parse(localStorage.getItem(DKEY)) || {}; } catch (e) { gdone = {}; }
  const markDone = (id, k) => { const s = new Set(gdone[id] || []); s.add(k); gdone[id] = [...s]; localStorage.setItem(DKEY, JSON.stringify(gdone)); };
  const isStepDone = (id, k) => (gdone[id] || []).includes(k);
  // Square color: green = solved, amber mid = tried but not solved, empty = not touched. Uses saved checks so colors return after leaving the page.
  const squareClass = (id, srcK) => {
    const key = "g:" + id + ":" + srcK;
    const st = window.STATS && window.STATS.squareStatus ? window.STATS.squareStatus(key) : "";
    if (st === "ok" || isStepDone(id, srcK)) return "ok";
    if (st === "mid") return "mid";
    return "";
  };
  const GKEY = "m4ds-guided-v1";
  let gpos = {}; try { gpos = JSON.parse(localStorage.getItem(GKEY)) || {}; } catch (e) { gpos = {}; }
  // Last five source indices per lesson — so green/amber/level colors come back on enter (not only after Shuffle).
  const SKEY = "m4ds-gshown-v1";
  let gshown = {}; try { gshown = JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { gshown = {}; }

  function parseNum(s) {
    s = String(s).trim().replace(/,/g, "").replace(/\s+/g, "");
    if (!s) return NaN;
    if (s.endsWith("%")) return parseFloat(s) / 100;
    if (/^-?[\d.]+\/[\d.]+$/.test(s)) { const [a, b] = s.split("/"); return +a / +b; }
    return Number(s);
  }

  function guidedView(l, box, onFinish, focusSrc) {
    const steps = window.GUIDED[l.id];
    const bank = [];
    steps.forEach((st, idx) => { if (st.ask) bank.push(idx); });
    bank.splice(24);
    const mix = a => {
      const b = a.slice();
      for (let k = b.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        const t = b[k]; b[k] = b[j]; b[j] = t;
      }
      return b;
    };
    const hasProgress = srcK => {
      const st = squareClass(l.id, srcK);
      return st === "ok" || st === "mid";
    };
    // Five exercises. Prefer questions with saved progress on a fresh visit so colors show on enter.
    // After Shuffle, keep overlapping questions on the same number so a green mark does not look like it jumped.
    const drawFive = (current, must) => {
      const n = Math.min(20, bank.length);
      const cur = new Set(current || []);
      const force = must != null && bank.indexOf(must) >= 0 ? must : null;
      const need = n - (force == null ? 0 : 1);
      const restBank = bank.filter(x => x !== force);
      // First draw with no current set: lead with tried/done questions, then fill with the rest.
      if (!current || !current.length) {
        const done = mix(restBank.filter(hasProgress));
        const fresh = mix(restBank.filter(x => !hasProgress(x)));
        const take = done.concat(fresh).slice(0, need);
        const picked = force == null ? take : take.concat(force);
        return mix(picked);
      }
      const fresh = mix(restBank.filter(x => !cur.has(x)));
      const old = mix(restBank.filter(x => cur.has(x)));
      const take = fresh.concat(old).slice(0, need);
      const picked = force == null ? take : take.concat(force);
      const next = Array(n).fill(null);
      const pool = new Set(picked);
      for (let k = 0; k < n; k++) {
        const prev = current[k];
        if (prev != null && pool.has(prev)) { next[k] = prev; pool.delete(prev); }
      }
      const rest = mix([...pool]);
      let r = 0;
      for (let k = 0; k < n; k++) {
        if (next[k] == null) next[k] = rest[r++];
      }
      return next;
    };
    const saved = Array.isArray(gshown[l.id]) ? gshown[l.id].filter(x => bank.indexOf(x) >= 0) : [];
    let shown = focusSrc != null
      ? drawFive(saved.length ? saved : null, focusSrc)
      : (saved.length >= Math.min(20, bank.length) ? saved.slice(0, Math.min(20, bank.length)) : drawFive(null, null));
    if (focusSrc != null && shown.indexOf(focusSrc) < 0) shown = drawFive(shown, focusSrc);
    let i = 0;
    if (focusSrc != null) { const at = shown.indexOf(focusSrc); if (at >= 0) i = at; }
    else if (typeof gpos[l.id] === "number" && gpos[l.id] < shown.length) i = gpos[l.id];
    const keepScroll = () => { const y = window.scrollY; render(); window.scrollTo(0, y); requestAnimationFrame(() => window.scrollTo(0, y)); };
    let dir = 0, moved = false;   // moved: the learner just changed question, so put the cursor in the answer box
    const api = {};
    function onKey(e) {
      if (!box.isConnected) { window.removeEventListener("keydown", onKey); return; }
      if (api.onKey) api.onKey(e);
    }
    window.addEventListener("keydown", onKey);

    function render() {
      const src = shown[i], s = steps[src], a = s.ask;
      const solSteps = a && (t => t[window.solKey(s)] || t[a.q])((window.SOLUTION_STEPS || {})[l.id] || {});
      const routeWord = solSteps ? "Steps" : "the way";
      const motion = dir > 0 ? "slide-next" : dir < 0 ? "slide-prev" : "enter";
      gpos[l.id] = i; localStorage.setItem(GKEY, JSON.stringify(gpos));
      gshown[l.id] = shown.slice(); localStorage.setItem(SKEY, JSON.stringify(gshown));
      box.innerHTML = `
        <div class="g-top">
        <nav class="ex-squares g-squares" aria-label="Choose an exercise">${shown.map((srcK, k) => {
          const sc = squareClass(l.id, srcK);
          const label = sc === "ok" ? ", done" : sc === "mid" ? ", tried" : "";
          return `<button class="ex-sq${sc ? " " + sc : ""}${k === i ? " cur" : ""}" data-sq="${k}" ${k === i ? 'aria-current="step"' : ""}
            title="Exercise ${k + 1}${sc === "ok" ? " (done)" : sc === "mid" ? " (tried)" : ""}" aria-label="Exercise ${k + 1}${label}">${k + 1}</button>`;
        }).join("")}</nav>
        ${bank.length >= 20 ? `<button type="button" class="btn ghost small g-shuffle" data-shuffle>Shuffle</button>` : ""}
        </div>
        <div class="g-card ${motion}">
          ${a && window.STATS ? `<p class="dc-tally g-tally corner" aria-live="polite">${window.STATS.tallyHtml("g:" + l.id + ":" + src)}</p>` : ""}
          <p class="g-step">Exercise ${i + 1} of ${shown.length}</p>
          <div class="g-text">${s.t}${(a && ((window.STEP_CTX || {})[l.id] || {})[a.q]) || ""}</div>
          ${s.demo ? `<div data-demo="${s.demo}"></div>` : ""}
          ${a ? `<div class="g-ask"><p class="g-q">${a.q}</p>${level() === "beginner" && (a.hint || (a.route && a.route.length > 1)) ? `<p class="g-tip"><b>${a.hint ? "Tip" : "Start here"}:</b> ${a.hint || (solSteps ? solSteps[0][0] : a.route[0])}</p>` : ""}${a.type === "build"
            ? `<div class="g-build"><pre class="g-code"><code>${(() => { let n = 0; return esc(a.template).replace(/___/g, () => `<button type="button" class="g-slot" data-slot="${n++}" aria-label="Gap ${n}"></button>`); })()}</code></pre>
              
              <div class="g-bank">${a.tokens.map((t, k) => `<button type="button" class="g-chip" data-t="${k}">${esc(t)}</button>`).join("")}</div><div class="g-build-bar"><button type="button" class="g-tool" data-undo>Undo</button><button type="button" class="g-tool" data-reset>Reset</button></div></div>`
            : a.type === "choice"
            ? `<div class="g-opts">${a.options.map((o, k) => `<button class="g-opt" data-o="${k}"><span class="g-key">${k + 1}</span><span>${o}</span></button>`).join("")}</div>`
            : `<input class="g-input" type="text" inputmode="decimal" placeholder="Your answer (e.g. 0.25, 1/4, 25%)" autocomplete="off">`}</div>` : ""}
          <div class="g-feedback" aria-live="polite"></div>
          ${!solSteps && a && a.route ? `<div class="g-route" hidden><div class="g-route-title">The way to the answer</div><ol>${a.route.map(r => `<li>${r}</li>`).join("")}</ol></div>` : ""}
          ${a && a.example ? `<div class="g-example" hidden><div class="g-route-title">Worked example</div>${a.example}</div>` : ""}
          <div class="g-nav">
            <button class="btn ghost" data-back ${i === 0 ? "disabled" : ""}>&larr; Back</button>
            <span class="spacer"></span>
            ${a && a.example ? `<button class="btn ghost" data-example>Worked example</button>` : ""}
            ${a && a.route ? `<button class="btn ghost" data-route>Show ${routeWord}</button>` : ""}
            ${a ? `<button class="btn ghost" data-reveal hidden>Show answer</button><button class="btn" data-check disabled>Check</button>` : ""}
            <button class="btn" data-next ${a ? "hidden" : ""}>${i === shown.length - 1 ? "Finish lesson" : "Continue &rarr;"}</button>
          </div>
          ${solSteps ? `<div class="g-route g-steps" hidden>${solSteps.map(([text, math], n) => `<details class="g-sol"${n === 0 ? " open" : ""}><summary>Step ${n + 1}</summary><p>${text}</p>${math ? `<div>$$${math}$$</div>` : ""}</details>`).join("")}</div>` : ""}
        </div>`;
      const $ = sel => box.querySelector(sel);
      const fb = $(".g-feedback"), check = $("[data-check]"), next = $("[data-next]"), reveal = $("[data-reveal]");
      const routePanel = $("[data-route]") ? $(".g-route") : null;
      const examplePanel = $("[data-example]") ? $(".g-example") : null;
      let chosen = null, tries = 0, solved = false, solvedAt = 0;
      // Learning analysis: one record per visit to this question (wrong tries, then the result).
      const attempt = Date.now() + "-" + src;
      const qtype = /<pre>/.test(s.t) || (a && a.type === "build") ? "code" : a && a.type === "number" ? "number" : "concept";
      const already = isStepDone(l.id, src);
      // A finished question is recorded again only while it still needs review (last score below 1),
      // so "Practise again" can raise the score without re-counting questions already mastered.
      const review = already && window.STATS && window.STATS.last && window.STATS.last("g:" + l.id + ":" + src) < 1;
      const rec = score => { if (a && (!already || review) && window.STATS)window.STATS.record({ key: "g:" + l.id + ":" + src, module: l.module.id, lesson: l.id, src: "g", type: qtype, score, attempt }); };
      // Checks, right / wrong and the 1-10 level for this question (shown above it and on its number).
      const tkey = "g:" + l.id + ":" + src;
      const paintTally = () => {
        if (!window.STATS) return;
        const el = $(".g-tally"); if (el) el.innerHTML = window.STATS.tallyHtml(tkey);
        const sq = box.querySelector(`[data-sq="${i}"]`); if (sq) window.STATS.paintLevel(sq, tkey);
      };
      const countCheck = ok => { if (window.STATS && window.STATS.tally) { window.STATS.tally(tkey, ok); paintTally(); } };

      function showRoute() {
        if (!routePanel) return;
        routePanel.hidden = false;
        typeset(routePanel);
        $("[data-route]").textContent = "Hide " + routeWord;
        $("[data-route]").onclick = hideRoute;
      }
      function hideRoute() {
        if (!routePanel) return;
        routePanel.hidden = true;
        $("[data-route]").textContent = "Show " + routeWord;
        $("[data-route]").onclick = showRoute;
      }
      if (routePanel) {
        $("[data-route]").onclick = () => routePanel.hidden ? showRoute() : hideRoute();
      }
      if (examplePanel) {
        $("[data-example]").onclick = () => {
          examplePanel.hidden = !examplePanel.hidden;
          $("[data-example]").textContent = examplePanel.hidden ? "Worked example" : "Hide example";
          if (!examplePanel.hidden) { typeset(examplePanel); examplePanel.scrollIntoView({ block: "nearest" }); }
        };
      }

      function succeed(msg, revealed) {
        solved = true; solvedAt = Date.now();
        if (!revealed) {
          markDone(l.id, src);
          const sq = box.querySelector(`[data-sq="${i}"]`);
          if (sq) { sq.classList.remove("mid"); sq.classList.add("ok"); }
        } else {
          const sq = box.querySelector(`[data-sq="${i}"]`);
          if (sq && !sq.classList.contains("ok")) sq.classList.add("mid");
        }
        fb.className = "g-feedback " + (revealed ? "shown" : "ok");
        fb.innerHTML = `<b>${msg}</b> ${a.explain || ""}`;
        check.hidden = true; reveal.hidden = true; next.hidden = false;
        box.querySelectorAll(".g-opt").forEach(b => { b.disabled = true; if (+b.dataset.o === a.answer) b.classList.add("right"); });
        const inp = $(".g-input"); if (inp) inp.disabled = true;
        box.querySelectorAll(".g-chip, .g-tool").forEach(b => { b.disabled = true; });
        box.querySelectorAll(".g-slot").forEach(b => { b.classList.remove("wrong", "next"); b.disabled = true; });
        typeset(fb);
        if (routePanel) showRoute();
        logActivity();   // stay on this question: the learner moves on with "Continue" when ready
      }
      if (a) {
        if (a.type === "build") {
          const slots = [...box.querySelectorAll(".g-slot")], chips = [...box.querySelectorAll(".g-chip")];
          const fill = [];   // chip numbers placed in the gaps, in order
          const paint = () => {
            slots.forEach((sl, k) => { const t = fill[k]; sl.textContent = t == null ? "" : a.tokens[t]; sl.classList.toggle("full", t != null); sl.classList.toggle("next", t == null && k === fill.length && !solved); });
            chips.forEach((c, k) => { c.disabled = solved || fill.includes(k); c.classList.toggle("used", fill.includes(k)); });
            check.disabled = fill.length < slots.length;
            slots.forEach(sl => sl.classList.remove("wrong"));
          };
          chips.forEach((c, k) => c.addEventListener("click", () => { if (solved || fill.length >= slots.length) return; fill.push(k); paint(); }));
          slots.forEach((sl, k) => sl.addEventListener("click", () => { if (solved || k >= fill.length) return; fill.splice(k); paint(); }));
          $("[data-undo]").addEventListener("click", () => { if (!solved) { fill.pop(); paint(); } });
          $("[data-reset]").addEventListener("click", () => { if (!solved) { fill.length = 0; paint(); } });
          a._get = () => fill.map(t => a.tokens[t]);
          a._show = () => { fill.length = 0; a.answer.forEach(t => fill.push(a.tokens.findIndex((x, k) => x === t && !fill.includes(k)))); paint(); };
          a._mark = () => slots.forEach(sl => sl.classList.add("wrong"));
          paint();
        } else if (a.type === "choice") {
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
          if (a.type === "build") ok = a._get().join("\u0001") === a.answer.join("\u0001");
          else if (a.type === "choice") ok = chosen === a.answer;
          else { const v = parseNum($(".g-input").value); const tol = a.tol != null ? a.tol : Math.max(1e-9, Math.abs(a.answer) * 0.01); ok = Math.abs(v - a.answer) <= tol;
            // "20%" for an answer of 20: the question wants the plain percent number.
            const raw = $(".g-input").value.trim();
            if (!ok && raw.endsWith("%") && Math.abs(a.answer) > 1) ok = Math.abs(parseFloat(raw) - a.answer) <= tol; }
          countCheck(ok);
          if (ok) { rec(tries === 0 ? 1 : tries === 1 ? 0.5 : 0.25); return succeed(tries === 0 ? "Correct!" : "Got it!"); }
          tries++;
          if (tries === 1) rec(0);
          const sqMid = box.querySelector(`[data-sq="${i}"]`);
          if (sqMid && !sqMid.classList.contains("ok")) sqMid.classList.add("mid");
          if (a.type === "build") a._mark();
          else if (a.type === "choice") box.querySelector(`.g-opt[data-o="${chosen}"]`).classList.add("wrong");
          fb.className = "g-feedback bad";
          const tipShown = level() === "beginner";
          const why = a.explain ? ` <span class="g-why"><b>Why:</b> ${a.explain}</span>` : "";
          fb.innerHTML = `<b>Not quite, try again.</b> ${a.hint && tries === 1 && !tipShown ? "Hint: " + a.hint : ""}${why}${routePanel ? ` <button class="inline-link" data-help-route>See the way to solve it</button>` : ""}`;
          if (tries >= (tipShown ? 1 : 2)) reveal.hidden = false;
          typeset(fb);
          const help = $("[data-help-route]");
          if (help) help.addEventListener("click", showRoute);
        });
        reveal.addEventListener("click", () => {
          rec(0);
          if (window.STATS && window.STATS.tallyShown) { window.STATS.tallyShown(tkey); paintTally(); }
          if (a.type === "number") $(".g-input").value = a.answer;
          if (a.type === "build") a._show();
          succeed("Shown, not solved yet. Answer: " + (a.type === "choice" ? a.options[a.answer] : a.type === "build" ? a.answer.join(" ") : a.answer) + ". Come back to it later.", true);
        });
      }
      if (window.STATS && window.STATS.paintLevel) box.querySelectorAll("[data-sq]").forEach(b => window.STATS.paintLevel(b, "g:" + l.id + ":" + shown[+b.dataset.sq]));
      $("[data-back]").addEventListener("click", () => { dir = -1; i--; moved = true; keepScroll(); });
      box.querySelectorAll("[data-sq]").forEach(b => b.addEventListener("click", () => {
        const k = +b.dataset.sq;
        if (k === i) return;
        dir = k > i ? 1 : -1; i = k; moved = true; keepScroll();
      }));
      const shuf = $("[data-shuffle]");
      if (shuf) shuf.addEventListener("click", () => {
        // Shuffle only moves the blue selection to a different cube.
        // The five questions and their colors stay fixed — nothing is re-drawn.
        const pool = shown.map((_, k) => k).filter(k => k !== i);
        if (pool.length) i = pool[Math.floor(Math.random() * pool.length)];
        dir = 0; moved = true; render();
      });
      next.addEventListener("click", e => {
        // Ignore the same Enter key that checked the answer (keyboard click right after solving).
        if (a && e.detail === 0 && Date.now() - solvedAt < 800) return;
        if (!a) markDone(l.id, src);
        if (i < shown.length - 1) { dir = 1; i++; moved = true; render(); box.scrollIntoView({ block: "start", behavior: "smooth" }); }
        else { gpos[l.id] = 0; localStorage.setItem(GKEY, JSON.stringify(gpos)); onFinish(); }
      });
      api.onKey = e => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        // Focused links and other controls keep their own Enter behaviour.
        const typing = e.target.matches("input, textarea, select, button, a[href], summary") || !!e.target.closest(".lesson-side");
        if (!typing && a && a.type === "choice" && !solved && /^[1-9]$/.test(e.key)) {
          const b = box.querySelector(`.g-opt[data-o="${+e.key - 1}"]`);
          if (b) { b.click(); e.preventDefault(); }
        } else if (e.key === "Enter" && !typing) {
          if (a && check && !check.hidden && !check.disabled && !solved) { check.click(); e.preventDefault(); }
          else if (next && !next.hidden) { next.click(); e.preventDefault(); }
        }
      };
      runDemos(box);
      typeset(box);
      // Color Python in guided lesson <pre> like the notebooks / playground.
      if (window.NOTEBOOK && window.NOTEBOOK.highlight) {
        box.querySelectorAll(".g-text pre code").forEach(el => {
          if (el.dataset.hl) return;
          el.innerHTML = window.NOTEBOOK.highlight(el.textContent);
          el.dataset.hl = "1";
        });
      }
      // Color the code block in "About this topic" with the same notebook highlighter.
      if (window.NOTEBOOK && window.NOTEBOOK.highlight) {
        main.querySelectorAll(".topic-box pre.hl code").forEach(el => {
          if (el.dataset.hl) return;
          el.innerHTML = window.NOTEBOOK.highlight(el.textContent);
          el.dataset.hl = "1";
        });
      }
      if (moved) { moved = false; const gi = box.querySelector(".g-input"); if (gi && !gi.disabled) gi.focus({ preventScroll: true }); }
    }
    render();
  }

  function lessonView(l, forceMode, focusStep) {
    const list = tAll(), i = list.indexOf(l);
    const prev = list[i - 1], next = list[i + 1];
    const quiz = l.quiz || [];
    const hasDemo = !!(window.TRYDEMOS && window.TRYDEMOS[l.id]);
    const hasGuided = !!(window.GUIDED && window.GUIDED[l.id]);
    const hasLevels = hasGuided && !!(window.LEVELS && window.LEVELS[l.id]);
    let mode = hasGuided ? (forceMode || localStorage.getItem("m4ds-mode") || "guided") : "notes";
    if (mode === "levels" && !hasLevels) mode = "guided";
    main.innerHTML = `
      <div class="crumbs"><a href="${TRACKS[track].home}">Home</a> / <a href="#/m/${l.module.id}">${esc(l.module.title)}</a> / Lesson ${l.index + 1}</div>
      <h1>${esc(l.title)}</h1>
      <p class="lead">${l.summary}</p>
      ${lessonTopicPicture(l)}
      ${essayPromoFor(l)}
      ${level() === "beginner" && window.PLAIN && window.PLAIN[l.id] ? (() => {
        const p = window.PLAIN[l.id], pre = p.pre && byId(p.pre);
        return `<aside class="plain"><h2>In plain words</h2><p>${p.idea}</p>
          <p class="plain-eg"><b>Everyday example:</b> ${p.eg}</p>
          ${pre && !isDone(pre.id) ? `<p class="plain-pre">New to this? Start with the basics lesson <a href="#/l/${pre.id}">${esc(pre.title)}</a>.</p>` : ""}</aside>`;
      })() : ""}
      <div class="lesson-split${hasDemo ? " has-demo" : ""}"><div class="lesson-col">
      ${hasGuided ? `<div class="tabs"><button data-mode="guided" class="${mode === "guided" ? "on" : ""}">Guided lesson</button>${hasLevels ? `<button data-mode="levels" class="${mode === "levels" ? "on" : ""}">Beginner &rarr; Expert</button>` : ""}<button data-mode="notes" class="${mode === "notes" ? "on" : ""}">Full notes, code &amp; quiz</button></div>` : ""}
      ${NOTEBOOKS[l.module.id] && mode !== "guided" ? `<p class="py-bar"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/></svg>
        <span>Practice in Python: ${mode === "guided" && hasGuided ? `the code in the <button class="inline-link" data-goto-notes>full notes</button> runs right on the page, and` : "press ▶ on any code below to run it here, or"} the ${esc(l.module.title)} notebook has exercises with answer checks.</span>
        <a class="btn ghost small" href="#/nb/${l.module.id}">Open the notebook</a></p>` : ""}
      ${mode === "guided" && window.PY_EXPLAIN && window.PY_EXPLAIN[l.id] ? (() => {
        const x = window.PY_EXPLAIN[l.id];
        return `<aside class="topic-box topic-box-open" aria-label="About this topic">
          <h2 class="topic-box-h">About this topic</h2>
          <p>${x.what}</p>
          ${x.code ? `<pre class="hl"><code>${x.code}</code></pre>` : ""}
          ${x.points ? `<ul>${x.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
          <p class="topic-why"><b>Why it matters:</b> ${x.why}</p></aside>`;
      })() : ""}
      ${mode === "notes" && window.LESSON_VIZ && window.LESSON_VIZ[l.id] ? `<section class="viz" aria-label="Interactive visualizer"></section>` : ""}
      ${mode === "levels" ? `<section class="levels"></section>` : mode === "guided" ? `<section class="guided"></section>` : `
      <article class="content">${l.body}</article>
      ${quiz.length ? `<section class="quiz"><h2>Check yourself</h2>
        ${quiz.map((q, qi) => `
          <div class="q" data-q="${qi}">
            <p>${qi + 1}. ${q.q}</p>
            ${window.STATS ? `<p class="dc-tally q-tally corner" aria-live="polite">${window.STATS.tallyHtml("q:" + l.id + ":" + qi)}</p>` : ""}
            ${q.options.map((o, oi) => `<button class="opt" data-o="${oi}">${o}</button>`).join("")}
            <div class="explain">${q.explain || ""}</div>
          </div>`).join("")}
      </section>` : ""}`}
      <div class="complete-row">${completeBtn(l)}</div>
      <nav class="pager">
        ${prev ? `<a href="#/l/${prev.id}"><small>&larr; Previous</small>${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="next" href="#/l/${next.id}"><small>Next &rarr;</small>${esc(next.title)}</a>` : `<a class="next" href="${TRACKS[track].home}"><small>Finished!</small>Back to home</a>`}
      </nav></div>${hasDemo ? `<aside class="lesson-side"><details class="lesson-demo" open><summary>Try it yourself</summary><p class="dm-lead">Edit the numbers: the solution updates at once.</p><div class="demo-host"></div></details></aside>` : ""}</div>`;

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
        if (o === q.answer) { correct++; box.classList.add("ok"); } else { btn.classList.add("wrong"); box.classList.add("bad"); }
        const ex = box.querySelector(".explain");
        if (ex) {
          const why = q.explain || "";
          ex.innerHTML = (o === q.answer ? "<b>Correct.</b> " : "<b>Not quite.</b> ") + why;
          ex.style.display = "block";
        }
        if (window.STATS && window.STATS.tally) { window.STATS.tally("q:" + l.id + ":" + box.dataset.q, o === q.answer); const tl = box.querySelector(".q-tally"); if (tl) tl.innerHTML = window.STATS.tallyHtml("q:" + l.id + ":" + box.dataset.q); }
        if (window.STATS) window.STATS.record({ key: "q:" + l.id + ":" + box.dataset.q, module: l.module.id, lesson: l.id, src: "q", type: /<pre>/.test(q.q) ? "code" : "concept", score: o === q.answer ? 1 : 0 });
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
    { const dh = main.querySelector(".demo-host"); if (dh && window.TRYDEMOS && window.TRYDEMOS[l.id]) window.TRYDEMOS[l.id](dh); }
    { const vz = main.querySelector(".viz"); if (vz) window.LESSON_VIZ[l.id](vz); }
    bindComplete(l);

    main.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => {
      localStorage.setItem("m4ds-mode", b.dataset.mode);
      lessonView(l, b.dataset.mode);
    }));

    if (mode === "levels") {
      typeset(main.querySelector(".lead"));
      window.renderLevels(main.querySelector(".levels"), l, typeset, parseNum);
    }
    if (mode === "guided") {
      typeset(main.querySelector(".lead"));
      const box = main.querySelector(".guided");
      guidedView(l, box, () => {
        setDone(l, true); logActivity();
        box.innerHTML = `<div class="g-card g-finish enter">
          <div class="g-seal" aria-hidden="true"><svg viewBox="0 0 48 48" width="64" height="64"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="2.5"/><path class="g-tick" d="M15 25 l6 6 12-14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
          <h2>Lesson complete</h2>
          <p>You finished <b>${esc(l.title)}</b>. The formulas and runnable Python code are in the full notes.</p>
          <div class="g-nav" style="justify-content:center">
            <button class="btn ghost" data-notes>Full notes &amp; quiz</button>
            <button class="btn ghost" data-again>↺ Restart</button>
            ${next ? `<a class="btn" href="#/l/${next.id}">Next: ${esc(next.title)} &rarr;</a>` : `<a class="btn" href="${TRACKS[track].home}">Back to home</a>`}
          </div></div>`;
        box.querySelector("[data-notes]").onclick = () => { localStorage.setItem("m4ds-mode", "notes"); lessonView(l, "notes"); };
        box.querySelector("[data-again]").onclick = () => lessonView(l, "guided");
      }, focusStep);
    } else {
      runDemos(main);
      typeset(main);
      if (window.NOTEBOOK) window.NOTEBOOK.enhanceCodeBlocks(main.querySelector(".content"), { notebook: NOTEBOOKS[l.module.id] ? `#/nb/${l.module.id}` : null });
      if (window.CODE_LAB) window.CODE_LAB.attach(l.id, main.querySelector(".content"));
    }
    const goNotes = main.querySelector("[data-goto-notes]");
    if (goNotes) goNotes.onclick = () => { localStorage.setItem("m4ds-mode", "notes"); lessonView(l, "notes"); };
    renderSidebar(l.id);
    document.title = l.title + " · " + siteTitle();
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

  // ---------- roadmap (an outside roadmap mapped onto this site's lessons) ----------
  function roadmapView() {
    const RM = window.ROADMAP;
    const lessonLinks = ids => ids.map(byId).filter(Boolean).map(l =>
      `<a class="rm-lesson${isDone(l.id) ? " done" : ""}" href="#/l/${l.id}">${isDone(l.id) ? "&#10003; " : ""}${esc(l.title)}</a>`).join("");
    const linkHtml = k => k.href ? `<a class="rm-lesson" href="${k.href}">${esc(k.label)}</a>`
      : k.module && modById(k.module) ? `<a class="rm-lesson" href="#/m/${k.module}">${esc(modById(k.module).title)}</a>`
      : k.lessons ? lessonLinks(k.lessons) : "";
    const skillRow = (s, i) => {
      const ls = s.lessons.map(byId).filter(Boolean);
      const done = ls.length && ls.every(l => isDone(l.id));
      return `<li class="rm-skill${done ? " done" : ""}">
        <span class="rm-check" aria-label="${done ? "Done" : "Not done yet"}">${done ? "&#10003;" : i + 1}</span>
        <div><p class="rm-skill-text">${esc(s.text)}</p>
          <div class="rm-links">${lessonLinks(s.lessons)}${s.notebook && NOTEBOOKS[s.notebook] ? `<a class="rm-lesson nb" href="#/nb/${s.notebook}">&gt;_ Notebook exercises</a>` : ""}</div></div>
      </li>`;
    };
    const unitHtml = u => {
      if (u.skills) {
        const n = u.skills.filter(s => s.lessons.every(id => isDone(id))).length;
        return `<div class="rm-unit focus"><div class="rm-unit-head"><h3>${esc(u.title)}</h3><span>${n} / ${u.skills.length} skills</span></div>
          <p class="rm-note">What to learn, from the <a href="${u.source}" target="_blank" rel="noopener">source roadmap</a>. A skill gets a check when all its lessons are done.</p>
          <ol class="rm-skills">${u.skills.map(skillRow).join("")}</ol>
          ${window.LAB && u.title === "Statistics" ? `<p class="rm-note"><a href="#/lab/statistics">Practise all five in the interactive Statistics Lab →</a></p>` : ""}</div>`;
      }
      const links = (u.links || []).map(linkHtml).join("");
      return `<div class="rm-unit"><div class="rm-unit-head"><h3>${esc(u.title)}</h3></div>
        <div class="rm-links">${links || `<span class="rm-none">Not covered on this site yet</span>`}</div></div>`;
    };
    const view = sessionStorage.getItem("rmView") || "flow";
    let sel = null; // { si, ui }
    const unitDetail = u => {
      if (u.skills) return `<ol class="rm-skills">${u.skills.map(skillRow).join("")}</ol>` +
        (window.LAB ? `<p class="rm-note"><a href="#/lab/statistics">Practise all five in the interactive Statistics Lab →</a></p>` : "");
      const links = (u.links || []).map(linkHtml).join("");
      return `<div class="rm-links">${links || `<span class="rm-none">Not covered on this site yet</span>`}</div>`;
    };
    const total = RM.stages.reduce((n, st) => n + st.units.length, 0);
    const covered = RM.stages.reduce((n, st) => n + st.units.filter(u => (u.skills && u.skills.length) || (u.links && u.links.length)).length, 0);
    const panelHtml = () => {
      const st = RM.stages[sel.si], u = st.units[sel.ui];
      return `<h3><span class="rm-dot"></span>${esc(u.title)}</h3><p class="rm-note">${esc(st.title)} · ${esc(st.tagline)}</p>${unitDetail(u)}
        <button class="rm-btn" data-clear="1">Close</button>`;
    };
    const flowHtml = () => `<div class="rm-flow">${RM.stages.map((st, si) => {
      const card = `<div class="rm-card"><h2>${esc(st.title)}</h2><p>${esc(st.tagline)}</p></div>`;
      const units = `<div class="rm-pills">${st.units.map((u, ui) => `<button class="rm-pill${sel && sel.si === si && sel.ui === ui ? " on" : ""}" data-si="${si}" data-ui="${ui}">${esc(u.title)}<span>&rarr;</span></button>`).join("")}</div>`;
      return `<div class="rm-row ${si % 2 ? "flip" : ""}">${si % 2 ? units + card : card + units}</div>`;
    }).join("")}</div>`;
    const treeHtml = () => `<ul class="rm-tree">${RM.stages.map(st => `<li><strong>${esc(st.title)}</strong><ul>${st.units.map(u => `<li>${esc(u.title)}${u.skills || (u.links && u.links.length) ? "" : ` <span class="rm-none">not covered yet</span>`}</li>`).join("")}</ul></li>`).join("")}</ul>`;
    const listHtml = () => `<ol class="rm-stages">${RM.stages.map((st, i) => `
        <li class="rm-stage"><div class="rm-stage-head"><span class="path-num">${i + 1}</span><div><h2>${esc(st.title)}</h2><p>${esc(st.tagline)}</p></div></div>
          ${st.units.map(unitHtml).join("")}</li>`).join("")}</ol>`;
    const draw = () => {
      const v = sessionStorage.getItem("rmView") || "flow";
      const body = v === "list" ? listHtml() : v === "tree" ? treeHtml() : flowHtml();
      main.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> / Roadmap</div>
      <div class="rm-top"><div><h1>Step-by-step ${esc(RM.title)}</h1>
      <p class="lead">Follow the stages in order. Select any topic to see what to learn and which lessons teach it.</p></div>
      <div class="rm-toggle" role="group" aria-label="View">${[["flow", "Flow view"], ["list", "List view"], ["tree", "Tree map"]].map(([k, t]) => `<button data-view="${k}" class="${v === k ? "on" : ""}">${t}</button>`).join("")}</div></div>
      <div class="rm-layout${v === "flow" && sel ? " with-panel" : ""}"><div>${body}</div>${v === "flow" && sel ? `<aside class="rm-panel">${panelHtml()}</aside>` : ""}</div>
      <p class="rm-source">Source: <a href="${RM.source.url}" target="_blank" rel="noopener">${esc(RM.source.label)}</a>. The stages and skill list come from that roadmap; the lessons are this site's own.</p>`;
    };
    draw();
    main.onclick = e => {
      const t = e.target.closest("[data-view],[data-si],[data-clear]");
      if (!t || !main.querySelector(".rm-layout")) return;
      if (t.dataset.view) sessionStorage.setItem("rmView", t.dataset.view);
      else if (t.dataset.clear) sel = null;
      else sel = { si: +t.dataset.si, ui: +t.dataset.ui };
      draw();
    };
    renderSidebar(null);
    document.title = "Roadmap · " + siteTitle();
  }

  // ---------- the "Topics" drawer (closed unless the learner opens it) ----------
  function setMenu(open) {
    sidebar.classList.toggle("open", open);
    document.getElementById("menuBtn").setAttribute("aria-expanded", open);
    document.getElementById("sideBackdrop").hidden = !open;
    if (open) { const act = sidebar.querySelector("a.active") || sidebar.querySelector("#search"); if (act) act.scrollIntoView({ block: "nearest" }); }
  }

  // ---------- router ----------
  // The last page before My analysis, so the analysis page can send the learner back there
  // (same page, same scroll position). Kept for this browser tab only.
  const LASTKEY = "m4ds-last-place";
  const readLast = () => { try { return JSON.parse(sessionStorage.getItem(LASTKEY)) || null; } catch (e) { return null; } };
  const writeLast = v => { try { sessionStorage.setItem(LASTKEY, JSON.stringify(v)); } catch (e) { } };
  let shownHash = null;
  // Where each page was left, so coming back to it does not jump to the top.
  const spots = new Map();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const statsLinkEl = document.getElementById("statsLink");
  if (statsLinkEl) statsLinkEl.addEventListener("click", () => {
    if (!/^#\/stats/.test(location.hash)) return;
    const p = readLast(); if (p) { p.restore = 1; writeLast(p); }
  });
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [kind, id, extra] = h.split("/");
    // Leaving a page: remember how far down it was scrolled.
    if (shownHash) spots.set(shownHash, window.scrollY);
    const lastPlace = readLast();
    if (lastPlace && shownHash && shownHash === lastPlace.h) { lastPlace.y = window.scrollY; writeLast(lastPlace); }
    setMenu(false);
    // The page decides the category: a lesson or module belongs to one; "#/python" is the Python home.
    const pageModule = kind === "l" && byId(id) ? byId(id).module : (kind === "m" || kind === "nb") && modById(id) ? modById(id) : null;
    const pythonPage = kind === "python" || kind === "pycourse" || kind === "path" || kind === "pr" || kind === "tasks" || (kind === "explain" && id === "precision-recall") || (kind === "stats" && id === "python") || (kind === "courses" && id === "python") || (kind === "playground" && id === "python");
    const sqlPage = kind === "sql" || kind === "sqlcourse" || (kind === "stats" && id === "sql") || (kind === "playground" && id === "sql");
    setTrack(pageModule ? pageModule.track : pythonPage ? "python" : sqlPage ? "sql" : "math");
    if (kind === "l" && byId(id) && extra != null) {
      // From "My analysis": open a lesson at a given guided question, or at the quiz.
      history.replaceState(null, "", "#/l/" + id);
      if (extra === "notes") lessonView(byId(id), "notes");
      else {
        const n = parseInt(extra, 10);
        lessonView(byId(id), "guided", Number.isInteger(n) ? n : null);
      }
    }
    else if (kind === "stats" && window.STATS) {
      renderSidebar(null);
      document.title = "My analysis · " + siteTitle();
      window.STATS.render(main, { modules: tModules(), title: siteTitle(), home: TRACKS[track].home, esc, notebooks: NOTEBOOKS, back: readLast(),
        onBack: () => { const p = readLast(); if (p) { p.restore = 1; writeLast(p); } } });
    }
    else if (kind === "roadmap" && window.ROADMAP) roadmapView();
    else if (kind === "explain" && id === "precision-recall" && window.EXPLAIN_PR) {
      setTrack("python");
      renderSidebar(null);
      document.title = "Precision & Recall · " + siteTitle();
      window.EXPLAIN_PR.render(main, { home: TRACKS.python.home, esc });
    }
    else if (kind === "explain" && id === "train-test-validation" && window.EXPLAIN_TTV) {
      setTrack("python");
      renderSidebar(null);
      document.title = "Train, Test & Validation · " + siteTitle();
      window.EXPLAIN_TTV.render(main, { home: TRACKS.python.home, esc });
    }
    else if (kind === "explain" && id === "decision-trees" && window.EXPLAIN_TREES) {
      setTrack("python");
      renderSidebar(null);
      document.title = "Decision Trees · " + siteTitle();
      window.EXPLAIN_TREES.render(main, { home: TRACKS.python.home, esc });
    }
    else if (kind === "explain" && id === "roc-auc" && window.EXPLAIN_ROC) {
      setTrack("python");
      renderSidebar(null);
      document.title = "ROC & AUC · " + siteTitle();
      window.EXPLAIN_ROC.render(main, { home: TRACKS.python.home, esc });
    }
    else if (kind === "explain" && id === "bias-variance" && window.EXPLAIN_BV) {
      setTrack("python");
      renderSidebar(null);
      document.title = "Bias & Variance · " + siteTitle();
      window.EXPLAIN_BV.render(main, { home: TRACKS.python.home, esc });
    }
    else if (kind === "changelog" && window.CHANGELOG) {
      renderSidebar(null);
      document.title = "Changelog · " + siteTitle();
      window.CHANGELOG.render(main, { home: TRACKS[track].home, esc });
    }
    else if (kind === "courses" && window.EXTCOURSES) {
      renderSidebar(null);
      document.title = "More courses · " + siteTitle();
      window.EXTCOURSES.render(main, { module: modById, home: TRACKS[track].home, esc });
    }
    else if (kind === "lab" && window.LAB && window.LAB.topics.includes(id)) {
      renderSidebar(null);
      document.title = window.LAB.title(id) + " · " + siteTitle();
      window.LAB.render(main, { topic: id, tab: extra, esc, typeset });
    }
    else if (kind === "tasks" && window.MYTASKS && window.LAB) {
      renderSidebar(null);
      document.title = "Tasks for me · " + siteTitle();
      window.MYTASKS.render(main, { modules: tModules(), isDone, esc, typeset });
    }
    else if (kind === "pycourse" && window.PYCOURSE) {
      renderSidebar(null);
      document.title = "Python Course · " + siteTitle();
      window.PYCOURSE.render(main, { home: TRACKS[track].home });
    }
    else if (kind === "sqlcourse" && window.SQLCOURSE) {
      renderSidebar(null);
      document.title = "SQL Course · " + siteTitle();
      window.SQLCOURSE.render(main, { home: TRACKS[track].home });
    }
    else if (kind === "playground" && window.PLAYGROUND) {
      renderSidebar(null);
      document.title = "Playground · " + siteTitle();
      window.PLAYGROUND.render(main, { kind: id === "sql" ? "sql" : id === "python" ? "python" : "", home: TRACKS[track].home });
    }
    else if (kind === "l" && byId(id)) lessonView(byId(id));
    else if (kind === "path" && pathById(id)) pathView(pathById(id));
    else if (kind === "pr" && findTask(id)) practiceView(findTask(id));
    else if (kind === "m" && modById(id)) moduleView(modById(id));
    else if (kind === "nb" && NOTEBOOKS[id] && window.NOTEBOOK) {
      const m = modById(id);
      renderSidebar(null);
      document.title = m.title + " notebook · " + siteTitle();
      const base = NOTEBOOKS[id].replace(/\.ipynb$/, "");
      window.NOTEBOOK.render(main, { slug: level() === "beginner" ? base + "-beginner" : base, title: m.title, moduleId: m.id, home: TRACKS[track].home, onLevel: () => { drawLevel(); route(); } });
    }
    else { home(); addBackupNote(); }
    // Start loading Python early on pages that run code, so the first Run does not wait.
    if ((kind === "nb" || kind === "lab" || kind === "tasks" || kind === "pr" || kind === "path" || kind === "playground" || kind === "sqlcourse" || kind === "pycourse") && window.NOTEBOOK) window.NOTEBOOK.loadPython().catch(() => { });
    // Corner "Analysis" button: on the analysis page it becomes "Back" to the last place.
    const pgl = document.getElementById("pgLink");
    if (pgl) pgl.classList.toggle("on", kind === "playground");
    const cl = document.getElementById("clLink"); if (cl) cl.classList.toggle("on", kind === "changelog");
    const sl = document.getElementById("statsLink"), slText = sl && sl.querySelector("span");
    if (sl) {
      const last = kind === "stats" ? readLast() : null;
      if (last && last.h) {
        sl.href = last.h; sl.classList.add("on");
        const tip = "Back to " + (last.t || "the last page");
        sl.title = tip; sl.setAttribute("aria-label", tip);
        if (slText) slText.textContent = "← Back";
      } else {
        sl.classList.toggle("on", kind === "stats");
        sl.title = "My analysis: strengths and weak spots"; sl.setAttribute("aria-label", sl.title);
        if (slText) slText.textContent = "Analysis";
      }
    }
    const here = location.hash || "#/";
    const prev = readLast();
    if (kind !== "stats") {
      const back = prev && prev.restore && prev.h === here;
      writeLast({ h: here, t: document.title.split(" · ")[0], y: back ? prev.y : 0 });
      if (back) { main.focus({ preventScroll: true }); requestAnimationFrame(() => window.scrollTo(0, prev.y || 0)); shownHash = here; return; }
    }
    shownHash = here;
    const y = extra == null && spots.get(here) || 0;
    window.scrollTo(0, y);
    // Pictures and formulas can still grow the page: apply the place once more.
    if (y) requestAnimationFrame(() => window.scrollTo(0, y));
    main.focus({ preventScroll: true });
  }

  // ---------- level switch (Beginner / Full) in the top bar ----------
  function drawLevel() {
    document.querySelectorAll("#level [data-level]").forEach(b => {
      const on = b.dataset.level === level();
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
  }
  document.querySelectorAll("#level [data-level]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.level === level()) return;
    localStorage.setItem("m4ds-level", b.dataset.level);
    drawLevel();
    route();
  }));
  drawLevel();

  renderStreak();
  document.getElementById("search").addEventListener("input", applySearch);
  document.getElementById("menuBtn").addEventListener("click", () => setMenu(!sidebar.classList.contains("open")));
  document.getElementById("sideBackdrop").addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && sidebar.classList.contains("open")) { setMenu(false); document.getElementById("menuBtn").focus(); } });

  // Sun / moon: toggle light and dark, remember in this browser.
  const themeBtn = document.getElementById("themeBtn");
  const themeNow = () => document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const paintThemeBtn = () => {
    if (!themeBtn) return;
    const dark = themeNow() === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    themeBtn.title = dark ? "Light theme" : "Dark theme";
  };
  paintThemeBtn();
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const next = themeNow() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("m4ds-theme", next); } catch (e) { /* ignore */ }
    paintThemeBtn();
  });

  window.addEventListener("hashchange", route);
  // KaTeX loads with "defer"; wait for it so the first render is typeset.
  if (window.renderMathInElement) route();
  else window.addEventListener("load", route);
})();
