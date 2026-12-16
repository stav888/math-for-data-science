// Learning analysis: records every answer (guided questions, quizzes, notebook
// exercises), scores each topic, and draws the "My analysis" page: a circular
// chart with one slice per module, strengths, weaknesses, patterns, and what to
// practise again. Everything stays in this browser (localStorage).
(function () {
  "use strict";
  const KEY = "m4ds-stats-v1";
  let db = {};
  try { db = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { db = {}; }
  db.q = db.q || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { } };

  // key: unique question id. score: 1 right first time, 0.5 right on the 2nd try,
  // 0.25 later, 0 wrong or answer shown. attempt: answers with the same attempt id
  // replace each other (a wrong try followed by the right one is one answer).
  function record({ key, module, lesson, src, type, score, attempt }) {
    try { db = JSON.parse(localStorage.getItem(KEY)) || db; } catch (e) { }
    db.q = db.q || {};
    const q = db.q[key] || (db.q[key] = { h: [] });
    Object.assign(q, { m: module, l: lesson || null, s: src, t: type || "" });
    const last = q.h[q.h.length - 1];
    if (attempt && last && last[2] === attempt) { last[0] = Date.now(); last[1] = score; }
    else q.h.push([Date.now(), score, attempt || 0]);
    if (q.f == null) q.f = q.h[0][1];
    if (q.h.length > 8) q.h = q.h.slice(-8);
    save();
    window.dispatchEvent(new Event("m4ds-stats"));
  }
  // Recent answers count more: weights 1, 2, 3 ... from oldest to newest.
  function mastery(q) {
    let w = 0, s = 0;
    q.h.forEach((e, i) => { w += i + 1; s += (i + 1) * e[1]; });
    return w ? s / w : 0;
  }
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const pct = x => x == null ? null : Math.round(x * 100);

  function analyze(modules) {
    try { db = JSON.parse(localStorage.getItem(KEY)) || db; } catch (e) { }
    db.q = db.q || {};
    const all = Object.entries(db.q).map(([key, q]) => ({ key, ...q, mastery: mastery(q), first: q.f != null ? q.f : q.h[0] ? q.h[0][1] : 0, last: q.h.length ? q.h[q.h.length - 1][1] : 0 }));
    const mods = modules.map(m => {
      const items = all.filter(x => x.m === m.id);
      const lessons = m.lessons.map(l => {
        const li = items.filter(x => x.l === l.id);
        return { l, n: li.length, score: pct(avg(li.map(x => x.mastery))), missed: li.filter(x => x.last < 1) };
      });
      const nb = items.filter(x => x.s === "nb");
      return { m, items, n: items.length, score: pct(avg(items.map(x => x.mastery))), lessons, nbMissed: nb.filter(x => x.last < 1).length };
    });
    const mine = all.filter(x => modules.some(m => m.id === x.m));
    const by = f => { const g = mine.filter(f); return { n: g.length, score: pct(avg(g.map(x => x.mastery))) }; };
    return {
      mods, total: mine.length,
      score: pct(avg(mine.map(x => x.mastery))),
      firstTry: mine.filter(x => x.first === 1).length,
      slips: mine.filter(x => x.h.some(e => e[1] === 0.5)).length,
      missed: mine.filter(x => x.first === 0).length,
      improved: mine.filter(x => x.h.length > 1 && x.last > x.first).length,
      src: { g: by(x => x.s === "g"), q: by(x => x.s === "q"), nb: by(x => x.s === "nb") },
      type: { code: by(x => x.t === "code"), concept: by(x => x.t === "concept" || x.t === "number") }
    };
  }

  const SHORT = {
    "Lists, Tuples, Sets & Dictionaries": "Collections", "Algorithms & Data Structures": "Algorithms",
    "Files, CSV & JSON": "Files & JSON", "Start Here: The Basics": "Basics", "Classes & Errors": "Classes & Errors"
  };
  const short = t => SHORT[t] || (t.length > 16 ? t.split(/[,:&]/)[0].trim() : t);
  const level = s => s == null ? "none" : s >= 80 ? "strong" : s >= 60 ? "ok" : "weak";
  const COLORS = { strong: "var(--good)", ok: "var(--warn)", weak: "var(--weak)", none: "var(--ink-soft)" };

  // A round chart like a clock face: one spoke per module, starting at 12 o'clock.
  function radar(mods, small) {
    const W = small ? 300 : 560, H = small ? 250 : 440, cx = W / 2, cy = H / 2, R = small ? 72 : 150, N = mods.length;
    const LP = small ? 14 : 26, VS = small ? 11 : 15;
    const ang = i => -Math.PI / 2 + 2 * Math.PI * i / N;
    const pt = (i, r) => [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))];
    let s = `<svg class="radar${small ? " radar-sm" : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Strength by topic: ${mods.map(x => short(x.m.title) + " " + (x.score == null ? "no data" : x.score + "%")).join(", ").replace(/&/g, "and").replace(/"/g, "")}">`;
    [25, 50, 75, 100].forEach(v => {
      s += `<circle cx="${cx}" cy="${cy}" r="${R * v / 100}" class="radar-ring"/>`;
      if (!small) s += `<text x="${cx + 4}" y="${cy - R * v / 100 + 12}" class="radar-tick">${v}</text>`;
    });
    // coloured slices behind the polygon, like the sectors of a clock
    mods.forEach((x, i) => {
      const a0 = ang(i - 0.5), a1 = ang(i + 0.5), r = R * (x.score || 0) / 100;
      if (!r) return;
      const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
      s += `<path d="M${cx},${cy} L${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} Z" fill="${COLORS[level(x.score)]}" class="radar-slice"/>`;
    });
    mods.forEach((x, i) => { const [x2, y2] = pt(i, R); s += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="radar-axis"/>`; });
    // no outline: the coloured slices and the dots show the scores
    mods.forEach((x, i) => {
      const [px, py] = pt(i, R * (x.score || 0) / 100);
      s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${small ? 3.5 : 5}" fill="${COLORS[level(x.score)]}" class="radar-dot"/>`;
      const [lx, ly] = pt(i, R + LP), c = Math.cos(ang(i));
      const anchor = Math.abs(c) < 0.2 ? "middle" : c > 0 ? "start" : "end";
      s += `<a href="#/m/${x.m.id}"><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" class="radar-label">${short(x.m.title).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + VS).toFixed(1)}" text-anchor="${anchor}" class="radar-val" fill="${COLORS[level(x.score)]}">${x.score == null ? (small ? "–" : "no data") : x.score + "%"}</text></a>`;
    });
    return s + `</svg>`;
  }

  function insights(a) {
    const out = [];
    if (!a.total) return out;
    if (a.slips >= 3 && a.slips / a.total >= 0.15)
      out.push(`<b>Second-try answers.</b> ${a.slips} answers were right only on the second try. That often means a misclick or reading too fast: read the whole question, and look at your choice once more before pressing Check.`);
    const { code, concept } = a.type;
    if (code.n >= 5 && concept.n >= 5 && Math.abs(code.score - concept.score) >= 15)
      out.push(code.score < concept.score
        ? `<b>Reading code is harder than the ideas</b> (${code.score}% vs ${concept.score}%). When a question shows code, follow it line by line and write each variable's value down, like a small table.`
        : `<b>Code is easier for you than the ideas</b> (${code.score}% vs ${concept.score}%). Read the "About this topic" boxes and the full notes before the questions.`);
    const { g, q, nb } = a.src;
    if (g.n >= 5 && q.n >= 5 && g.score - q.score >= 15)
      out.push(`<b>Better with guidance than alone</b> (guided ${g.score}%, quiz ${q.score}%). The quiz has no hints: take it right after each guided lesson, while the steps are fresh.`);
    if (nb.n >= 3 && (g.n + q.n) >= 5 && avg([g.score, q.score].filter(x => x != null)) - nb.score >= 15)
      out.push(`<b>Writing code is weaker than recognising it</b> (notebook ${nb.score}%). Start with the Beginner notebooks: one small step per exercise, with a hint above each answer line.`);
    if (a.improved >= 2)
      out.push(`<b>Repetition works for you.</b> You improved on ${a.improved} questions you missed before.`);
    if (a.missed >= 3 && a.missed / a.total >= 0.3)
      out.push(`<b>Many first answers miss.</b> When a topic is new, read the Tip, and use "Show the way" or "Worked example" when the question has one, before you answer.`);
    return out;
  }

  function render(main, opts) {
    const { modules, title, esc, notebooks } = opts;
    const a = analyze(modules);
    const tried = a.mods.filter(x => x.n >= 3);
    const strong = tried.filter(x => x.score >= 80).sort((x, y) => y.score - x.score);
    const weak = a.mods.filter(x => x.n > 0 && x.score < 80).sort((x, y) => x.score - y.score);
    const untouched = a.mods.filter(x => !x.n);
    const ins = insights(a);
    if (!ins.length && weak.length) {
      const w = weak[0], wl = w.lessons.filter(y => y.n && y.score < 80).sort((p, q) => p.score - q.score)[0];
      ins.push(`<b>Next step:</b> your weakest topic so far is ${esc(w.m.title)} (${w.score}%)${wl ? `, mostly in "${esc(wl.l.title)}"` : ""}. Use the buttons under "Practise again" below; a right answer there raises the score.`);
    }
    // Practice suggestions: weakest modules first, their weakest lessons, and the missed questions.
    const recs = weak.slice(0, 4).map(x => {
      const ls = x.lessons.filter(y => y.n && y.score < 80).sort((p, q) => p.score - q.score).slice(0, 3);
      return { x, ls };
    });
    // One clear next action, so the user knows what to do now.
    let nextStep = null;
    if (recs.length) {
      const r = recs[0], y = r.ls[0];
      if (y) {
        const g = y.missed.find(k => k.s === "g"), q = y.missed.find(k => k.s === "q");
        const step = g ? +g.key.split(":").pop() : null;
        const href = step != null ? `#/l/${y.l.id}/${step}` : q ? `#/l/${y.l.id}/notes` : notebooks[r.x.m.id] && r.x.nbMissed ? `#/nb/${r.x.m.id}` : `#/l/${y.l.id}`;
        const label = step != null ? `Go to question ${step + 1}` : q ? "Go to quiz" : notebooks[r.x.m.id] && r.x.nbMissed ? "Open notebook" : "Open lesson";
        nextStep = { title: y.l.title, mod: r.x.m.title, score: r.x.score, why: `${r.x.m.title} is your weakest topic right now (${r.x.score}%).`, href, label };
      } else {
        nextStep = { title: r.x.m.title, mod: r.x.m.title, score: r.x.score, why: `${r.x.m.title} needs more practice (${r.x.score}%).`, href: `#/m/${r.x.m.id}`, label: "Open topic" };
      }
    } else if (untouched.length) {
      const m = untouched[0];
      nextStep = { title: m.m.title, mod: m.m.title, score: null, why: "You have not started this topic yet.", href: `#/m/${m.m.id}`, label: "Start topic" };
    } else if (a.total) {
      nextStep = { title: "Keep practicing", mod: "", score: a.score, why: "No weak topics right now. Pick any lesson to stay sharp.", href: opts.home, label: "Go to lessons" };
    }
    main.innerHTML = `
      <div class="crumbs stats-crumbs"><span><a href="${opts.home}">Home</a> / My analysis</span>${opts.back && opts.back.h ? `<a class="btn ghost small stats-back" href="${esc(opts.back.h)}" data-back-last>&larr; Back to ${esc(opts.back.t || "where I was")}</a>` : ""}</div>
      <h1>My analysis</h1>
      <p class="lead">${esc(title)}: how strong you are in each topic, based on every answer you give in guided lessons, quizzes, notebooks and labs. Recent answers count more, so practising a topic again raises its score.</p>
      ${!a.total ? `<section class="stats-empty"><p>No answers yet. Answer some questions in a lesson or a notebook, and your strengths and weak spots will appear here.</p><p><a class="btn" href="${opts.home}">Start learning</a></p><p class="footer-note stats-backup"><button class="inline-link" id="statsExport">Export progress</button> <span aria-hidden="true"> · </span> <button class="inline-link" id="statsImport">Import progress</button><input type="file" id="statsImportFile" accept="application/json,.json" hidden> <span class="muted">(move your progress to another browser)</span></p></section>` : `
      <div class="stats-sum">
        <div><b>${a.total}</b><span>questions answered</span></div>
        <div><b>${a.score}%</b><span>overall strength</span></div>
        <div><b>${a.firstTry}</b><span>right on the first try</span></div>
        <div><b>${a.slips}</b><span>needed a second try</span></div>
      </div>
      <div class="stats-chart">${radar(a.mods)}
        <p class="stats-legend"><span style="--c:var(--good)">80%+ strong</span><span style="--c:var(--warn)">60-79% fair</span><span style="--c:var(--weak)">under 60% needs work</span></p></div>
      ${nextStep ? `<section class="stats-next"><div><p class="stats-next-kicker">What to learn now</p><h2>${esc(nextStep.title)}</h2><p class="muted">${esc(nextStep.why)}</p></div><a class="btn" href="${nextStep.href}">${esc(nextStep.label)}</a></section>` : ""}
      <div class="stats-cols">
        <section><h2>Strengths</h2>${strong.length ? `<ul class="stats-list">${strong.map(x => `<li><a href="#/m/${x.m.id}">${esc(x.m.title)}</a><b class="strong">${x.score}%</b></li>`).join("")}</ul>` : `<p class="muted">Keep going: a topic shows here at 80% or more, after at least 3 answers.</p>`}</section>
        <section><h2>Needs work</h2>${weak.length ? `<ul class="stats-list">${weak.map(x => `<li><a href="#/m/${x.m.id}">${esc(x.m.title)}</a><b class="${level(x.score)}">${x.score}%</b></li>`).join("")}</ul>` : `<p class="muted">Nothing below 80% right now.</p>`}</section>
      </div>
      ${ins.length ? `<section class="stats-ins"><h2>What your answers show</h2><ul>${ins.map(t => `<li>${t}</li>`).join("")}</ul></section>` : ""}
      <section class="stats-recs"><h2>Practise again</h2>
        ${recs.length ? `<p class="muted">Choose a section to go back to. Each button opens the lesson at the first question you missed.</p>
        ${recs.map(({ x, ls }) => `<div class="rec">
          <div class="rec-head"><a href="#/m/${x.m.id}">${esc(x.m.title)}</a><b class="${level(x.score)}">${x.score}%</b></div>
          ${ls.map(y => {
            const g = y.missed.find(k => k.s === "g"), q = y.missed.find(k => k.s === "q");
            const step = g ? +g.key.split(":").pop() : null;
            return `<div class="rec-row"><span>${esc(y.l.title)} <small>${y.score}% · ${y.missed.length} to review</small></span>
              <span class="rec-btns">${step != null ? `<a class="btn small" href="#/l/${y.l.id}/${step}">Question ${step + 1}</a>` : ""}${q ? `<a class="btn ghost small" href="#/l/${y.l.id}/notes">Quiz</a>` : ""}${step == null && !q ? `<a class="btn small" href="#/l/${y.l.id}">Open lesson</a>` : ""}</span></div>`;
          }).join("")}
          ${notebooks[x.m.id] && x.nbMissed ? `<div class="rec-row"><span>Notebook <small>${x.nbMissed} exercise${x.nbMissed > 1 ? "s" : ""} not solved yet</small></span><span class="rec-btns"><a class="btn ghost small" href="#/nb/${x.m.id}">Open the notebook</a></span></div>` : ""}
        </div>`).join("")}` : `<p class="muted">Nothing to repeat right now.</p>`}
        ${untouched.length ? `<p class="muted">Not tried yet: ${untouched.map(x => `<a href="#/m/${x.m.id}">${esc(x.m.title)}</a>`).join(", ")}.</p>` : ""}
      </section>
      <p class="footer-note stats-backup">
        <button class="inline-link" id="statsExport">Export progress</button>
        <span aria-hidden="true"> · </span>
        <button class="inline-link" id="statsImport">Import progress</button>
        <input type="file" id="statsImportFile" accept="application/json,.json" hidden>
        <span aria-hidden="true"> · </span>
        <button class="inline-link" id="statsReset">Clear my answer history</button>
        <span class="muted"> (lessons marked complete stay; export includes all progress in this browser)</span>
      </p>`}`;
    const bk = main.querySelector("[data-back-last]");
    if (bk && opts.onBack) bk.addEventListener("click", opts.onBack);
    const reset = main.querySelector("#statsReset");
    if (reset) reset.onclick = () => {
      if (!confirm("Clear the answer history used for this analysis?")) return;
      db = { q: {} }; save(); window.dispatchEvent(new Event("m4ds-stats")); render(main, opts);
    };
    const ex = main.querySelector("#statsExport");
    if (ex) ex.onclick = exportData;
    const imp = main.querySelector("#statsImport"), impFile = main.querySelector("#statsImportFile");
    if (imp && impFile) {
      imp.onclick = () => impFile.click();
      impFile.onchange = () => { if (impFile.files[0]) importData(impFile.files[0], () => location.reload()); };
    }
  }

  // Small always-visible version: chart, the weakest topics, and a link to the full page.
  function mini(modules, statsHref, esc) {
    const a = analyze(modules);
    const weak = a.mods.filter(x => x.n > 0 && x.score < 80).sort((x, y) => x.score - y.score).slice(0, 2);
    const recs = weak.map(x => {
      const y = x.lessons.filter(z => z.n && z.score < 80).sort((p, q) => p.score - q.score)[0];
      const g = y && y.missed.find(k => k.s === "g");
      const href = y ? (g ? `#/l/${y.l.id}/${g.key.split(":").pop()}` : `#/l/${y.l.id}`) : `#/m/${x.m.id}`;
      return `<li><a href="${href}">${esc(x.m.title)}</a><b class="${level(x.score)}">${x.score}%</b></li>`;
    });
    return `<div class="mini-head"><span>My strengths</span>${a.total ? `<b>${a.score}%</b>` : ""}</div>
      ${radar(a.mods, true)}
      ${!a.total ? `<p class="mini-note">Answer questions and your strong and weak topics appear here.</p>`
        : recs.length ? `<p class="mini-note">Practise again:</p><ul class="mini-recs">${recs.join("")}</ul>`
        : `<p class="mini-note">No weak topics right now.</p>`}
      <a class="mini-more" href="${statsHref}">Full analysis &rarr;</a>`;
  }

  // The most recent guided question that is still not answered right (within 14 days), for the "Review first" card.
  function reviewTarget(modules) {
    try { db = JSON.parse(localStorage.getItem(KEY)) || db; } catch (e) { }
    const ids = new Set(modules.map(m => m.id)), cutoff = Date.now() - 14 * 86400000;
    let best = null;
    Object.entries(db.q || {}).forEach(([key, q]) => {
      if (q.s !== "g" || !q.l || !ids.has(q.m) || !q.h || !q.h.length) return;
      const e = q.h[q.h.length - 1];
      if (e[1] >= 1 || e[0] < cutoff) return;
      const step = parseInt(key.split(":").pop(), 10);
      if (!Number.isInteger(step)) return;
      if (!best || e[0] > best.ts) best = { lesson: q.l, step, ts: e[0] };
    });
    return best;
  }

  // Last score of one question (or -1 if never answered).
  function last(key) {
    try { db = JSON.parse(localStorage.getItem(KEY)) || db; } catch (e) { }
    const q = db.q && db.q[key];
    return q && q.h.length ? q.h[q.h.length - 1][1] : -1;
  }

  // Export/import all m4ds-* progress so the user can back it up or move it to another browser.
  function exportData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("m4ds-")) data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify({ type: "m4ds-backup", version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "m4ds-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function importData(file, onDone) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        const data = obj && obj.type === "m4ds-backup" && obj.data && typeof obj.data === "object" ? obj.data : obj;
        const keys = Object.keys(data).filter(k => k.startsWith("m4ds-"));
        if (!keys.length) { alert("This file does not contain m4ds progress data."); return; }
        if (!confirm("Import " + keys.length + " saved items from this backup? Your current progress in this browser will be replaced.")) return;
        Object.keys(localStorage).filter(k => k.startsWith("m4ds-")).forEach(k => localStorage.removeItem(k));
        keys.forEach(k => { const v = data[k]; if (typeof v === "string") localStorage.setItem(k, v); });
        if (onDone) onDone();
        else location.reload();
      } catch (e) { alert("Could not read this backup file."); }
    };
    reader.readAsText(file);
  }

  // ---------- per-question tally and knowledge level (1-10) for check questions ----------
  // t[key] = { s: checks, ok: passed checks, fb: failed checks before the first pass, p: passed once, sol: answer shown before passing }
  const T = () => { try { db = JSON.parse(localStorage.getItem(KEY)) || db; } catch (e) { } db.q = db.q || {}; db.t = db.t || {}; return db.t; };
  function tally(key, passed) {
    const all = T(), t = all[key] || (all[key] = { s: 0, ok: 0, fb: 0 });
    t.s++;
    // Already answered right: a later wrong answer lowers the level by 1, a later right one wins 1 back.
    if (t.p) t.a = Math.min(0, (t.a || 0) + (passed ? 1 : -1));
    if (passed) { t.ok++; t.p = 1; } else if (!t.p) t.fb++;
    save();
  }
  function tallyShown(key) {
    const all = T(), t = all[key] || (all[key] = { s: 0, ok: 0, fb: 0 });
    if (!t.p) t.sol = 1;
    save();
  }
  // First try = 10; each wrong check before the first pass = -3; answer shown first = at most 2; not passed yet = 1-3.
  function qlevel(key) {
    const t = T()[key];
    if (!t || (!t.s && !t.sol)) return null;
    if (!t.p) return t.sol ? 1 : Math.max(1, 4 - t.fb);
    let lv = 10 - 3 * t.fb;
    if (t.sol) lv = Math.min(lv, 2);
    lv += t.a || 0;
    return Math.max(1, Math.min(10, Math.round(lv)));
  }
  const levelColor = lv => lv >= 8 ? "hsl(140 55% 50%)" : `hsl(${Math.round((lv - 1) / 6 * 52)} ${80 + (7 - lv) * 2}% ${Math.round(46 + (lv - 1) * 2.3)}%)`;
  const levelText = lv => lv >= 9 ? "Strong" : lv >= 8 ? "Good" : lv >= 6 ? "Fair" : lv >= 4 ? "Weak" : "Needs work";
  function levelBadge(lv) {
    return `<span class="dc-lvl" style="--lc:${levelColor(lv)}" title="${levelText(lv)}">Level <b>${lv}</b>/10<i aria-hidden="true">${Array.from({ length: 10 }, (_, n) => `<u class="${n < lv ? "on" : ""}"></u>`).join("")}</i><em>${levelText(lv)}</em></span>`;
  }
  // The line shown above a question: level, checks, passed, failed.
  function tallyHtml(key) {
    const t = T()[key], lv = qlevel(key);
    const badge = lv == null ? "" : levelBadge(lv);
    if (!t || !t.s) return badge + `<span class="dc-tally-none">Not answered yet</span>`;
    return badge + `<span>Checked <b>${t.s}</b></span><span class="ok">Right <b>${t.ok}</b></span><span class="bad">Wrong <b>${t.s - t.ok}</b></span>`;
  }
  // Colors a question-number cube by saved level 1–10 (fill amount). Persists in this browser.
  function paintLevel(btn, key) {
    const lv = qlevel(key);
    const t = T()[key];
    const passed = !!(t && t.p);
    btn.classList.toggle("lv", lv != null);
    btn.classList.toggle("ok", passed);
    if (!passed && t && (t.s || t.sol)) btn.classList.add("mid");
    else btn.classList.remove("mid");
    if (lv != null) {
      btn.style.setProperty("--lc", levelColor(lv));
      btn.style.setProperty("--lv-pct", String(Math.max(0.08, lv / 10)));
      const base = (btn.title || "").replace(/ · level.*$/, "").replace(/ \(done\)| \(tried\)/g, "");
      btn.title = base + " · level " + lv + "/10";
    } else {
      btn.style.removeProperty("--lc");
      btn.style.removeProperty("--lv-pct");
      if (btn.title) btn.title = btn.title.replace(/ · level.*$/, "");
    }
  }
  // Guidedsquare status from saved checks: "ok" | "mid" | "" (persists in this browser).
  function squareStatus(key) {
    const t = T()[key];
    if (!t) return "";
    if (t.p) return "ok";
    if (t.s || t.sol) return "mid";
    return "";
  }

  window.STATS = { record, reviewTarget, analyze, render, mini, last, exportData, importData, tally, tallyShown, qlevel, levelColor, levelText, levelBadge, tallyHtml, paintLevel, squareStatus };
})();
