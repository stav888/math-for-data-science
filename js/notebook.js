/* In-browser notebook runner.
   Loads a .ipynb from notebooks/, shows its cells, and runs the Python code
   in the browser with Pyodide (CPython compiled to WebAssembly). Nothing is
   sent to a server; edits are kept in this browser. */
(function () {
  "use strict";
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
  const REPO = "stav888/math-for-data-science";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Python runtime (shared by every notebook page) ----------
  let pyPromise = null;
  function loadPython() {
    if (!pyPromise) {
      pyPromise = new Promise((resolve, reject) => {
        const start = async () => {
          try {
            const py = await window.loadPyodide({ indexURL: PYODIDE });
            await py.loadPackage("numpy", { messageCallback: () => {} });
            resolve(py);
          } catch (e) { reject(e); }
        };
        if (window.loadPyodide) return start();
        const s = document.createElement("script");
        s.src = PYODIDE + "pyodide.js";
        s.onload = start;
        s.onerror = () => reject(new Error("Could not download the Python runtime. Check the internet connection and try again."));
        document.head.appendChild(s);
      });
      pyPromise.catch(() => { pyPromise = null; });
    }
    return pyPromise;
  }

  // A fresh namespace that behaves like a Jupyter kernel: __name__ is "__main__".
  function newNamespace(py) {
    const ns = py.globals.get("dict")();
    ns.set("__name__", "__main__");
    return ns;
  }
  // Text printed without a newline (print(..., end="")) waits in the line-batched output and
  // flush() does not release it. Writing a newline does; an empty line that only this produced is dropped.
  function flushOut(py, buf) {
    const sys = py.pyimport("sys");
    try {
      for (const name of ["stdout", "stderr"]) {
        const n = buf.length, stream = sys[name];
        stream.write("\n"); stream.flush(); stream.destroy();
        if (buf.length === n + 1 && buf[n] === "") buf.pop();
      }
    } finally { sys.destroy(); }
  }

  // Only one cell runs at a time, across the whole page.
  let queue = Promise.resolve();
  const enqueue = job => (queue = queue.then(job, job));

  function cleanTraceback(msg) {
    const lines = String(msg).split("\n");
    const i = lines.findIndex(l => l.includes('File "<exec>"'));
    const tb = (i >= 0 ? ["Traceback (most recent call last):"].concat(lines.slice(i)) : lines).join("\n").trim();
    // Add a plain-English explanation of the error under the traceback.
    const H = window.ERR_HELP, type = H && H.typeOf(tb);
    return type ? tb + "\n\n" + H.asText(type) : tb;
  }

  // ---------- Python syntax colors for the editable cells ----------
  // A colored <pre> sits under a transparent <textarea>, so typing still works normally.
  const TOKENS = /(#[^\n]*)|((?:[rRfFbB]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?(?:e-?\d+)?\b)|(\b(?:import|from|as|def|return|if|elif|else|for|while|in|not|is|and|or|lambda|try|except|with|pass|break|continue|class|yield|None|True|False)\b)|(\b[A-Za-z_]\w*(?=\())/g;
  const SQLKW = /\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|LIKE|BETWEEN|IS|NULL|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|GROUP|BY|ORDER|ASC|DESC|HAVING|LIMIT|OFFSET|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|CASE|WHEN|THEN|ELSE|END|UNION|ALL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INTEGER|TEXT|REAL|WITH|OVER|PARTITION)\b/g;
  function highlight(code, sql) {
    let html = "", last = 0;
    code.replace(TOKENS, (m, com, str, num, kw, fn, at) => {
      html += esc(code.slice(last, at));
      const cls = com ? (/^#\s*(Given|Your turn|Answer|Check)\b/.test(com) ? "hl-head" : "hl-com")
        : str ? "hl-str" : num ? "hl-num" : kw ? "hl-kw" : "hl-fn";
      // In SQL notebooks, color the SQL words inside Python strings too.
      const inner = sql && str ? esc(m).replace(SQLKW, '<span class="hl-sql">$1</span>') : esc(m);
      html += `<span class="${cls}">${inner}</span>`;
      last = at + m.length;
      return m;
    });
    return html + esc(code.slice(last)) + "\n";
  }
  // ---------- editor helpers: auto-close brackets and quotes, auto-indent ----------
  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  const CLOSERS = new Set([")", "]", "}", '"', "'"]);
  // Insert text through the browser so Ctrl+Z still works; fall back to setRangeText.
  function insert(ta, text) {
    ta.focus();
    if (!document.execCommand || !document.execCommand("insertText", false, text)) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input"));
    }
  }
  function attachEditing(ta) {
    // Double-click selects just the word. Windows browsers also grab the spaces after it,
    // so typing over "None   " would delete the gap before the hint comment.
    const trimSel = () => {
      const v = ta.value;
      let a = ta.selectionStart, b = ta.selectionEnd;
      while (b > a && /\s/.test(v[b - 1])) b--;
      while (a < b && /\s/.test(v[a])) a++;
      if (a !== ta.selectionStart || b !== ta.selectionEnd) ta.setSelectionRange(a, b);
    };
    // Some browsers set the final selection after the dblclick event, so trim again a moment later.
    ta.addEventListener("dblclick", () => { trimSel(); setTimeout(trimSel, 0); setTimeout(trimSel, 60); });
    ta.addEventListener("mouseup", e => { if (e.detail === 2) setTimeout(trimSel, 0); });
    ta.addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd;
      const before = v[a - 1] || "", after = v[a] || "";
      const k = e.key;
      // Typing a closer that is already there: step over it.
      if (CLOSERS.has(k) && a === b && after === k) {
        e.preventDefault();
        ta.setSelectionRange(a + 1, a + 1);
        return;
      }
      if (PAIRS[k]) {
        const isQuote = k === '"' || k === "'";
        if (a !== b) {                       // wrap the selection
          e.preventDefault();
          const sel = v.slice(a, b);
          insert(ta, k + sel + PAIRS[k]);
          ta.setSelectionRange(a + 1, a + 1 + sel.length);
          return;
        }
        // Do not pair a quote right after a letter or digit (e.g. don't) or before one.
        if (isQuote && (/\w/.test(before) || /\w/.test(after))) return;
        // Pair only before whitespace, end of line, or a closer.
        if (after && !/[\s)\]},:]/.test(after)) return;
        e.preventDefault();
        insert(ta, k + PAIRS[k]);
        ta.setSelectionRange(a + 1, a + 1);
        return;
      }
      // Backspace inside an empty pair deletes both halves.
      if (k === "Backspace" && a === b && PAIRS[before] && PAIRS[before] === after) {
        e.preventDefault();
        ta.setSelectionRange(a - 1, a + 1);
        insert(ta, "");
        return;
      }
      // Enter keeps the indentation; after ':' or an opening bracket it indents one more level.
      if (k === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const lineStart = v.lastIndexOf("\n", a - 1) + 1;
        const indent = v.slice(lineStart, a).match(/^[ \t]*/)[0];
        const opens = /[:(\[{]\s*$/.test(v.slice(lineStart, a));
        const inner = indent + (opens ? "    " : "");
        if (a === b && "([{".includes(before) && after === PAIRS[before]) {
          insert(ta, "\n" + inner + "\n" + indent);   // split the pair onto its own lines
          const pos = a + 1 + inner.length;
          ta.setSelectionRange(pos, pos);
        } else {
          insert(ta, "\n" + inner);
        }
      }
    });
  }

  function attachHighlight(ta, o) {
    o = o || {};
    attachEditing(ta);
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    const pre = document.createElement("pre");
    pre.className = "hl";
    pre.setAttribute("aria-hidden", "true");
    ta.parentNode.insertBefore(wrap, ta);
    wrap.append(pre, ta);
    let ln = null;
    if (o.lines) {
      // Line numbers in a fixed column on the left, like Jupyter.
      wrap.classList.add("ln-on");
      ln = document.createElement("div");
      ln.className = "ln";
      ln.setAttribute("aria-hidden", "true");
      wrap.appendChild(ln);
    }
    ta._hl = () => {
      pre.innerHTML = highlight(ta.value, o.sql);
      if (ln) ln.textContent = ta.value.split("\n").map((_, i) => i + 1).join("\n");
    };
    ta.addEventListener("input", ta._hl);
    ta.addEventListener("scroll", () => { pre.scrollLeft = ta.scrollLeft; });
    ta._hl();
  }

  // ---------- tiny Markdown renderer (the notebooks use a small subset) ----------
  function inline(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }
  function markdown(src) {
    return src.trim().split(/\n\s*\n/).map(block => {
      const lines = block.split("\n");
      const h = block.match(/^(#{1,4})\s+(.*)$/);
      if (h && lines.length === 1) {
        const lvl = Math.min(h[1].length + 1, 4);
        return `<h${lvl}>${inline(h[2])}</h${lvl}>`;
      }
      if (lines.every(l => /^\d+\.\s/.test(l))) return `<ol>${lines.map(l => `<li>${inline(l.replace(/^\d+\.\s/, ""))}</li>`).join("")}</ol>`;
      return `<p>${inline(lines.join(" "))}</p>`;
    }).join("");
  }
  const solutionCode = src => { const m = src.match(/```python\n([\s\S]*?)\n```/); return m ? m[1] : ""; };

  // ---------- page ----------
  async function render(main, opts) {
    const { slug, title, moduleId } = opts;
    const STORE = "m4ds-nb-" + slug;
    let edits = {};
    try { edits = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { edits = {}; }
    const saveEdits = () => localStorage.setItem(STORE, JSON.stringify(edits));

    const colab = `https://colab.research.google.com/github/${REPO}/blob/main/notebooks/${slug}.ipynb`;
    const beginner = slug.endsWith("-beginner");
    const SQL = /^py-sql/.test(slug);   // trial: Jupyter-style cells only in the SQL notebooks for now
    main.innerHTML = `
      <div class="crumbs"><a href="${opts.home || "#/"}">Home</a> / <a href="#/m/${moduleId}">${esc(title)}</a> / Python notebook</div>
      <h1>${esc(title)}: Python ${beginner ? "for beginners" : "exercises"}</h1>
      <div class="tabs level-tabs" role="group" aria-label="Exercise level">
        <button data-lv="beginner" class="${beginner ? "on" : ""}">Beginner</button>
        <button data-lv="full" class="${beginner ? "" : "on"}">Full exercises</button>
      </div>
      <div class="ex-nav" data-exnav></div>
      <div class="nb-bar">
        <button class="btn" data-run-all>Run all cells</button>
        <button class="btn ghost" data-restart>Restart</button>
        <button class="btn ghost" data-reset>Reset my code</button>
        <a class="btn ghost" href="notebooks/${slug}.ipynb" download>Download .ipynb</a>
        <a class="btn ghost" href="${colab}" target="_blank" rel="noopener">Open in Colab</a>
      </div>
      <p class="nb-status" data-status>Python runs in your browser. The first run downloads it once (about 10 MB, a few seconds).</p>
      <div class="nb" data-cells><p class="nb-status">Loading the notebook...</p></div>`;
    const $ = s => main.querySelector(s);
    const status = $("[data-status]");
    const setStatus = (t, cls) => { status.textContent = t; status.className = "nb-status" + (cls ? " " + cls : ""); };

    let nb = window.NOTEBOOK_DATA && window.NOTEBOOK_DATA[slug];
    if (!nb) try {
      const r = await fetch(`notebooks/${slug}.ipynb?v=11`, { cache: "no-cache" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      nb = await r.json();
    } catch (e) {
      $("[data-cells]").innerHTML = `<p class="nb-status bad">Could not load the notebook (${esc(e.message)}). Reload the page to try again.</p>`;
      return;
    }

    let ns = null;          // Python globals for this notebook
    let counter = 0;
    const codeCells = [];
    const box = $("[data-cells]");
    box.innerHTML = "";
    if (SQL) box.classList.add("nb-sql");
    let lastCode = null;
    let setupCell = null, setupDone = false;

    // Intro and setup go in a "head" area; every "## " heading starts a new exercise group.
    const STAT = "m4ds-nbstat-" + slug, POS = "m4ds-nbpos-" + slug;
    let stat = {};
    try { stat = JSON.parse(localStorage.getItem(STAT)) || {}; } catch (e) { stat = {}; }
    const visit = Date.now(), failed = new Set();   // for the learning analysis
    const head = document.createElement("div");
    head.className = "nb-head";
    box.appendChild(head);
    const groups = [];
    let container = head;

    nb.cells.forEach((cell, idx) => {
      const src = Array.isArray(cell.source) ? cell.source.join("") : cell.source;
      const el = document.createElement("div");
      if (cell.cell_type === "markdown" && /^##\s/.test(src)) {
        const g = document.createElement("section");
        g.className = "ex-group";
        g.dataset.n = groups.length + 1;
        box.appendChild(g);
        groups.push({ el: g, title: src.split("\n")[0].replace(/^##\s+(\d+\.\s*)?/, ""), cells: [] });
        container = g;
      }
      if (idx === 0 && cell.cell_type === "markdown") {
        el.className = "nb-md nb-intro";
        const body = src.replace(/^#\s.*\n/, "");
        el.innerHTML = `<details${Object.keys(stat).length ? "" : " open"}><summary>How this works</summary>${markdown(body)}</details>`;
        container.appendChild(el);
        return;
      }
      if (cell.cell_type === "markdown" && cell.metadata && cell.metadata.solution) {
        const target = lastCode;
        el.className = "nb-sol";
        el.innerHTML = `<details><summary>Solution</summary><pre><code>${esc(solutionCode(src))}</code></pre>
          <button class="btn ghost small" data-use>Put this in the cell above</button></details>`;
        el.querySelector("[data-use]").onclick = () => { if (target) { target.set(solutionCode(src)); target.ta.focus(); } };
      } else if (cell.cell_type === "markdown") {
        el.className = "nb-md";
        el.innerHTML = markdown(src);
      } else if (cell.cell_type === "code") {
        el.className = "nb-code" + (cell.metadata && cell.metadata.exercise ? " exercise" : "");
        el.innerHTML = `
          <div class="nb-gutter"><button class="nb-run" title="Run (Shift+Enter)" aria-label="Run cell"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg></button><span class="nb-count">[ ]</span></div>
          <div class="nb-body">
            <textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python code"></textarea>
            <pre class="nb-out" hidden></pre>
          </div>`;
        const ta = el.querySelector("textarea");
        const out = el.querySelector(".nb-out");
        const count = el.querySelector(".nb-count");
        const original = src;
        const fit = () => { if (ta._hl) ta._hl(); ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; };
        const c = {
          el, ta, out, original,
          set(v) { ta.value = v; fit(); if (v === original) delete edits[cell.id]; else edits[cell.id] = v; saveEdits(); },
          reset() { ta.value = original; out.hidden = true; out.innerHTML = ""; count.textContent = "[ ]"; fit(); },
          run: () => runCell(c)
        };
        c.count = count;
        ta.value = edits[cell.id] != null ? edits[cell.id] : src;
        attachHighlight(ta, { lines: SQL, sql: SQL });
        if (window.AUTOCOMPLETE) window.AUTOCOMPLETE.attach(ta, { isSql: () => SQL });
        ta.addEventListener("input", () => { fit(); if (ta.value === original) delete edits[cell.id]; else edits[cell.id] = ta.value; saveEdits(); });
        ta.addEventListener("keydown", e => {
          if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            c.run();
            if (e.shiftKey) { const next = codeCells[codeCells.indexOf(c) + 1]; if (next) next.ta.focus(); }
          } else if (e.key === "Tab" && !e.shiftKey) {
            e.preventDefault();
            const { selectionStart: a, selectionEnd: b } = ta;
            ta.setRangeText("    ", a, b, "end");
            ta.dispatchEvent(new Event("input"));
          }
        });
        el.querySelector(".nb-run").onclick = () => c.run();
        codeCells.push(c);
        lastCode = c;
        c.group = groups.length ? groups.length - 1 : -1;
        if (c.group >= 0) groups[c.group].cells.push(c);
        if (cell.metadata && cell.metadata.setup) {
          // The helper code is not part of any exercise: tuck it away and run it automatically.
          setupCell = c;
          c.setup = true;
          const wrap = document.createElement("details");
          wrap.className = "nb-setup";
          wrap.innerHTML = `<summary>Setup code <span>(runs on its own before your first exercise)</span></summary>`;
          wrap.appendChild(el);
          container.appendChild(wrap);
          requestAnimationFrame(fit);
          wrap.addEventListener("toggle", fit);
          return;
        }
        requestAnimationFrame(fit);
      } else return;
      container.appendChild(el);
    });

    // ---------- numbered exercise squares ----------
    const nav = $("[data-exnav]");
    let current = Math.min(Math.max(+localStorage.getItem(POS) || 1, 1), groups.length);
    let showAll = false;
    function drawNav() {
      const solved = groups.filter((g, k) => stat[k + 1] === "ok").length;
      nav.innerHTML = `
        <div class="ex-nav-head"><b>Exercises</b><span>${solved} of ${groups.length} solved</span>
          <button class="inline-link" data-all>${showAll ? "Show one at a time" : "Show all"}</button></div>
        <div class="ex-squares">${groups.map((g, k) => {
          const n = k + 1, s = stat[n];
          return `<button class="ex-sq${s === "ok" ? " ok" : s === "no" ? " no" : ""}${!showAll && n === current ? " cur" : ""}" data-sq="${n}"
            title="${esc(g.title)}${s === "ok" ? " (solved)" : s === "no" ? " (not right yet)" : ""}" aria-label="Exercise ${n}: ${esc(g.title)}"${!showAll && n === current ? ' aria-current="step"' : ""}>${n}</button>`;
        }).join("")}</div>`;
      nav.querySelectorAll("[data-sq]").forEach(b => b.onclick = () => { showAll = false; show(+b.dataset.sq, true); });
      nav.querySelector("[data-all]").onclick = () => { showAll = !showAll; show(current, false); };
    }
    function show(n, focus) {
      current = n;
      localStorage.setItem(POS, n);
      groups.forEach((g, k) => { g.el.hidden = !showAll && k + 1 !== n; });
      drawNav();
      groups.forEach(g => g.cells.forEach(c => requestAnimationFrame(() => c.ta.dispatchEvent(new Event("fit")))));
      if (focus) {
        const g = groups[n - 1];
        g.el.scrollIntoView({ block: "start", behavior: "smooth" });
        const ex = g.cells.find(c => c.el.classList.contains("exercise"));
        if (ex) setTimeout(() => ex.ta.focus({ preventScroll: true }), 300);
      }
    }
    // Previous / next buttons at the bottom of each exercise.
    groups.forEach((g, k) => {
      const pager = document.createElement("div");
      pager.className = "ex-pager";
      pager.innerHTML = `${k > 0 ? `<button class="btn ghost" data-go="${k}">&larr; Exercise ${k}</button>` : "<span></span>"}
        ${k < groups.length - 1 ? `<button class="btn" data-go="${k + 2}">Exercise ${k + 2} &rarr;</button>` : `<span class="ex-last">Last exercise</span>`}`;
      pager.querySelectorAll("[data-go]").forEach(b => b.onclick = () => show(+b.dataset.go, true));
      g.el.appendChild(pager);
    });
    codeCells.forEach(c => c.ta.addEventListener("fit", () => { c.ta.style.height = "auto"; c.ta.style.height = c.ta.scrollHeight + 2 + "px"; }));
    function grade(c, text, ok) {
      if (c.group < 0 || !c.el.classList.contains("exercise")) return;
      const n = c.group + 1;
      const v = !ok || /^\[X/m.test(text) ? "no" : /^\[OK\]/m.test(text) && !/^\[ \]/m.test(text) ? "ok" : null;
      if (v) stat[n] = v; else delete stat[n];
      localStorage.setItem(STAT, JSON.stringify(stat));
      // Learning analysis: right at once = 1, right after a failed run on this visit = 0.5, wrong = 0.
      if (v && window.STATS && opts.moduleId && (v === "ok" || c.ta.value !== c.original)) {
        if (v === "no") failed.add(n);
        window.STATS.record({ key: "nb:" + opts.moduleId + ":" + slug + ":" + n, module: opts.moduleId, lesson: null, src: "nb", type: "code",
          score: v === "ok" ? (failed.has(n) ? 0.5 : 1) : 0, attempt: visit + "-" + n });
      }
      if (v && window.STATS && window.STATS.tally && opts.moduleId && (v === "ok" || c.ta.value !== c.original)) {
        window.STATS.tally(tkey(n), v === "ok");
        paintNbTally(n);
      }
      drawNav();
    }
    // Level, checks, right and wrong above each exercise (same line as in the lessons).
    function tkey(n) { return "nb:" + opts.moduleId + ":" + slug + ":" + n; }
    function paintNbTally(n) {
      const g = groups[n - 1]; if (!g || !window.STATS || !window.STATS.tallyHtml) return;
      let p = g.el.querySelector(".nb-tally");
      if (!p) { p = document.createElement("p"); p.className = "dc-tally nb-tally corner"; p.setAttribute("aria-live", "polite"); g.el.insertBefore(p, g.el.firstChild); }
      p.innerHTML = window.STATS.tallyHtml(tkey(n));
    }
    if (opts.moduleId) groups.forEach((g, k) => paintNbTally(k + 1));
    if (groups.length) show(current, false);

    main.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => {
      if (b.classList.contains("on")) return;
      localStorage.setItem("m4ds-level", b.dataset.lv);
      if (opts.onLevel) opts.onLevel();
    });

    function showOutput(c, text, isError) {
      c.out.hidden = !text;
      c.out.className = "nb-out" + (isError ? " err" : "");
      c.out.innerHTML = text.split("\n").map(l => {
        const cls = l.startsWith("[OK]") ? "ok" : l.startsWith("[X") ? "no" : l.startsWith("[ ]") ? "todo" : "";
        return cls ? `<span class="${cls}">${esc(l)}</span>` : esc(l);
      }).join("\n");
    }

    function runCell(c) {
      c.count.textContent = "[*]";
      c.el.classList.add("running");
      return enqueue(async () => {
        if (!main.contains(c.el)) return false;   // the user left the page
        let py;
        try {
          if (!pyPromise) setStatus("Loading Python...", "busy");
          py = await loadPython();
        } catch (e) {
          setStatus(e.message, "bad");
          c.count.textContent = "[ ]";
          c.el.classList.remove("running");
          return false;
        }
        if (!ns) ns = newNamespace(py);
        if (setupCell && !setupDone && c !== setupCell) {
          // Run the hidden setup code first, so check() exists.
          const s = await execute(py, setupCell.ta.value, ns);
          setupDone = s.ok;
          counter += 1;
          setupCell.count.textContent = `[${counter}]`;
          showOutput(setupCell, s.text, !s.ok);
        }
        if (c === setupCell) setupDone = true;
        const code = c.ta.value;
        const buf = [];
        py.setStdout({ batched: s => buf.push(s) });
        py.setStderr({ batched: s => buf.push(s) });
        let ok = true;
        try {
          setStatus("Running...", "busy");
          await loadImports(py, code, m => buf.push(m));
          const r = await py.runPythonAsync(code, { globals: ns });
          flushOut(py, buf);
          if (r !== undefined && r !== null && !/matplotlib|seaborn/.test(code)) {
            if (typeof r === "object" && r.toString) { buf.push(py.globals.get("repr")(r)); if (r.destroy) r.destroy(); }
            else buf.push(typeof r === "boolean" ? (r ? "True" : "False") : String(r));
          }
          setStatus("Python ready. Shift+Enter runs a cell and moves to the next one.", "ready");
        } catch (e) {
          ok = false;
          flushOut(py, buf);
          buf.push(cleanTraceback(e.message));
          setStatus("The cell stopped with an error. Read the last line of the red output.", "bad");
        }
        counter += 1;
        c.count.textContent = `[${counter}]`;
        c.el.classList.remove("running");
        showOutput(c, buf.join("\n"), !ok);
        addCharts(c.out, takeCharts(py));
        if (SQL && ok && /\bquery\b/.test(code)) addQueryTable(py, c.out, ns);
        grade(c, buf.join("\n"), ok);
        return ok;
      });
    }

    $("[data-run-all]").onclick = async () => {
      for (const c of codeCells) {
        if (!main.contains(c.el)) return;
        const ok = await c.run();
        if (!ok) { c.el.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
      }
    };
    $("[data-restart]").onclick = () => {
      if (ns && ns.destroy) ns.destroy();
      ns = null; counter = 0; setupDone = false;
      codeCells.forEach(c => { c.out.hidden = true; c.count.textContent = "[ ]"; });
      setStatus("Restarted. All variables were cleared; your code is kept.", pyPromise ? "ready" : "");
    };
    $("[data-reset]").onclick = () => {
      if (!confirm("Put every cell back to its original code? Your changes in this notebook will be lost.")) return;
      edits = {}; saveEdits();
      stat = {}; localStorage.removeItem(STAT); drawNav();
      if (ns && ns.destroy) ns.destroy();
      ns = null; counter = 0; setupDone = false;
      codeCells.forEach(c => c.reset());
      setStatus("Every cell is back to its original code.", pyPromise ? "ready" : "");
    };
  }

  // ---------- libraries and charts ----------
  // nltk.download needs a network connection that browsers do not give Python.
  // So the data files are fetched here, unpacked where nltk looks, and download() becomes a no-op.
  const NLTK_DONE = {};
  async function prepareNltk(py, code, onError) {
    // Names can sit in a variable or a resource path, and some calls need data without naming it.
    const want = new Set([...code.matchAll(/nltk\.download\(\s*['"]([\w.\-]+)['"]/g)].map(m => m[1]));
    for (const m of code.matchAll(/['"](?:(?:tokenizers|corpora|taggers|stemmers|chunkers|sentiment)\/)?(punkt(?:_tab)?|averaged_perceptron_tagger(?:_eng)?|stopwords|wordnet|omw-1\.4|words|names|movie_reviews)(?:\/[^'"\n]*)?['"]/g)) want.add(m[1]);
    if (/\b(word_tokenize|sent_tokenize)\b/.test(code) || want.has("punkt")) want.add("punkt_tab");
    if (/\bpos_tag(_sents)?\b/.test(code) || want.has("averaged_perceptron_tagger")) want.add("averaged_perceptron_tagger_eng");
    const ids = [...want];
    for (const id of ids) {
      if (NLTK_DONE[id]) continue;
      let ok = false;
      for (const cat of ["tokenizers", "corpora", "taggers", "stemmers", "chunkers"]) {
        try {
          const r = await fetch(`https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/${cat}/${id}.zip`);
          if (!r.ok) continue;
          py.unpackArchive(await r.arrayBuffer(), "zip", { extractDir: `/home/pyodide/nltk_data/${cat}` });
          ok = true;
          break;
        } catch (e) { /* try the next folder */ }
      }
      NLTK_DONE[id] = ok;
      if (!ok && onError) onError(`Could not fetch the nltk data "${id}". Check the internet connection.`);
    }
    py.runPython("import nltk\nnltk.download = lambda *a, **k: True");
  }

  // Load what the code imports. Seaborn is not part of Pyodide, so it comes from PyPI.
  async function loadImports(py, code, onError) {
    const uses = m => new RegExp(`^\\s*(import|from)\\s+(?:[\\w.]+(?:\\s+as\\s+\\w+)?\\s*,\\s*)*${m}\\b`, "m").test(code);
    const seaborn = uses("seaborn");
    if (seaborn || uses("matplotlib") || uses("sklearn")) {
      // Draw off screen; the pictures are shown under the cell afterwards.
      py.runPython("import os, warnings\nos.environ['MPLBACKEND'] = 'Agg'\nwarnings.filterwarnings('ignore', message='.*non-interactive.*')\nwarnings.filterwarnings('ignore', message='.*as_object_map.*')");
    }
    await py.loadPackagesFromImports(code, { messageCallback: () => {}, errorCallback: onError });
    if (uses("nltk")) await prepareNltk(py, code, onError);
    if (seaborn) {
      await py.loadPackage(["micropip", "matplotlib", "pandas"], { messageCallback: () => {} });
      await py.pyimport("micropip").install("seaborn");
    }
  }

  // The charts drawn by the last run, as image addresses. Empty figures are skipped.
  const FIGURES = `
def _charts():
    import sys, io, base64
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is None:
        return ""
    out = []
    for n in plt.get_fignums():
        fig = plt.figure(n)
        if any(a.has_data() for a in fig.axes):
            buf = io.BytesIO()
            fig.savefig(buf, format="png", dpi=90, bbox_inches="tight")
            out.append("data:image/png;base64," + base64.b64encode(buf.getvalue()).decode())
    plt.close("all")
    return " ".join(out)
_charts()
`;
  function takeCharts(py) {
    const space = py.globals.get("dict")();
    try {
      const s = py.runPython(FIGURES, { globals: space });
      return s ? s.split(" ") : [];
    } catch (e) {
      return [];
    } finally {
      space.destroy();
    }
  }
  function addCharts(out, charts) {
    charts.forEach(src => {
      const img = document.createElement("img");
      img.src = src; img.alt = "Chart drawn by your code"; img.className = "nb-chart";
      out.appendChild(img);
    });
    if (charts.length) out.hidden = false;
  }

  // ---------- SQL result table (Jupyter-style) ----------
  // Runs the notebook's `query` on its `db` and shows the rows, with a size line and pages.
  const QUERY_ROWS = `
import json
def _q(ns):
    q, d = ns.get("query"), ns.get("db")
    if not isinstance(q, str) or not q.strip() or d is None:
        return ""
    try:
        cur = d.execute(q)
        cols = [c[0] for c in (cur.description or [])]
        rows = [[v if v is None or isinstance(v, (int, float)) else str(v) for v in r] for r in cur.fetchmany(1000)]
        def kind(i):
            for r in rows:
                v = r[i]
                if v is None: continue
                return "int" if isinstance(v, bool) or isinstance(v, int) else "real" if isinstance(v, float) else "text"
            return "null"
        return json.dumps({"cols": cols, "types": [kind(i) for i in range(len(cols))], "rows": rows})
    except Exception as e:
        return json.dumps({"error": str(e)})
_q(ns)
`;
  const SIZES = [5, 10, 25, 50];
  const ICON = {
    first: '<path d="M17 17l-5-5 5-5M11 17l-5-5 5-5"/>', prev: '<path d="M14 17l-5-5 5-5"/>',
    next: '<path d="M10 17l5-5-5-5"/>', last: '<path d="M7 17l5-5-5-5M13 17l5-5-5-5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    save: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'
  };
  const svg = k => `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  function addQueryTable(py, out, ns) {
    const space = py.globals.get("dict")();
    let data;
    try {
      space.set("ns", ns);
      const s = py.runPython(QUERY_ROWS, { globals: space });
      if (!s) return;
      data = JSON.parse(s);
    } catch (e) { return; } finally { space.destroy(); }
    renderQueryTable(out, data);
  }
  function renderQueryTable(out, data, opt) {
    opt = opt || {};
    const rowsKey = opt.key || "m4ds-nb-rows", rowsDef = opt.def || 10;
    const box = document.createElement("div");
    box.className = "nb-table";
    out.appendChild(box);
    out.hidden = false;
    if (data.error) {
      box.innerHTML = `<p class="nb-table-err">SQL error: ${esc(data.error)}</p>`;
      return;
    }
    const { cols, types, rows } = data;
    let size = +localStorage.getItem(rowsKey) || rowsDef;
    if (!SIZES.includes(size)) size = rowsDef;
    let page = 0;
    const csv = sep => [cols].concat(rows).map(r => r.map(v => {
      const t = v === null ? "" : String(v);
      return sep === "," && /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    }).join(sep)).join("\n");
    const cell = v => v === null ? '<td class="null">NULL</td>' : typeof v === "number" ? `<td class="num">${v}</td>` : `<td>${esc(v)}</td>`;
    let view = localStorage.getItem("m4ds-nb-view") === "code" ? "code" : "table";
    // Plain-text view of every row, with columns lined up like a terminal.
    const plain = () => {
      const fmt = v => v === null ? "None" : String(v);
      const all = [cols].concat(rows);
      const widths = cols.map((_, i) => Math.max(...all.map(r => fmt(r[i]).length)));
      return all.map((r, k) => r.map((v, i) => {
        const t = fmt(v);
        const isNum = k > 0 && (types[i] === "int" || types[i] === "real") && v !== null;
        return isNum ? t.padStart(widths[i]) : t.padEnd(widths[i]);
      }).join("  ").replace(/\s+$/, "")).join("\n");
    };
    const toggle = () => `<span class="view-toggle" role="group" aria-label="Result view">
        <button data-view="table" aria-pressed="${view === "table"}" class="${view === "table" ? "on" : ""}">Table</button>
        <button data-view="code" aria-pressed="${view === "code"}" class="${view === "code" ? "on" : ""}">Code</button>
      </span>`;
    function draw() {
      const pages = Math.max(1, Math.ceil(rows.length / size));
      page = Math.min(page, pages - 1);
      const part = rows.slice(page * size, page * size + size);
      const nav = (k, to, off, label) => `<button class="ic" data-go="${to}" ${off ? "disabled" : ""} aria-label="${label}" title="${label}">${svg(k)}</button>`;
      const pager = !rows.length ? "" : pages === 1
        ? '<span class="nb-pg all">All rows shown</span>'
        : `<span class="nb-pg">
            ${nav("first", 0, page === 0, "First page")}${nav("prev", page - 1, page === 0, "Previous page")}
            <span>Page ${page + 1} of ${pages}</span>
            ${nav("next", page + 1, page >= pages - 1, "Next page")}${nav("last", pages - 1, page >= pages - 1, "Last page")}
          </span>`;
      box.innerHTML = `
        ${view === "code"
          ? `<pre class="nb-codeview" aria-label="Query result as text">${esc(plain())}</pre>`
          : `<div class="nb-table-scroll"><table>
          <thead><tr><th class="idx" aria-label="Row"></th>${cols.map((c, i) => `<th><span class="col">${esc(c)}</span><span class="type">${types[i]}</span></th>`).join("")}<th class="fill" aria-hidden="true"></th></tr></thead>
          <tbody>${part.length ? part.map((r, i) => `<tr><th class="idx">${page * size + i}</th>${r.map(cell).join("")}<td class="fill"></td></tr>`).join("")
            : `<tr><td class="empty" colspan="${cols.length + 2}">The query returned no rows</td></tr>`}</tbody>
        </table></div>`}
        <div class="nb-table-foot">
          <span class="size">${rows.length}${rows.length >= 1000 ? "+" : ""} row${rows.length === 1 ? "" : "s"}, ${cols.length} col${cols.length === 1 ? "" : "s"}</span>
          ${toggle()}
          ${view === "table" ? `<label class="per">Rows per page: <select aria-label="Rows per page" title="Rows per page">${SIZES.map(n => `<option${n === size ? " selected" : ""}>${n}</option>`).join("")}</select></label>${pager}` : ""}
          <span class="tools">
            <button class="ic" data-copy aria-label="Copy the ${view === "code" ? "result" : "table"}" title="Copy the ${view === "code" ? "result" : "table"}">${svg("copy")}</button>
            <button class="ic" data-csv aria-label="Download as CSV" title="Download as CSV">${svg("save")}</button>
          </span>
        </div>`;
      box.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { page = +b.dataset.go; draw(); });
      const sel = box.querySelector("select");
      if (sel) sel.onchange = e => { size = +e.target.value; localStorage.setItem(rowsKey, size); page = 0; draw(); };
      box.querySelectorAll("[data-view]").forEach(b => b.onclick = () => {
        if (view === b.dataset.view) return;
        view = b.dataset.view;
        localStorage.setItem("m4ds-nb-view", view);
        draw();
      });
      box.querySelector("[data-copy]").onclick = e => {
        const b = e.currentTarget;
        const text = view === "code" ? plain() : csv("\t");
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => {
          b.classList.add("done"); b.title = "Copied"; setTimeout(() => { b.classList.remove("done"); b.title = "Copy the table"; }, 1400);
        }).catch(() => {});
      };
      box.querySelector("[data-csv]").onclick = () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([csv(",")], { type: "text/csv" }));
        a.download = "query-result.csv";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      };
    }
    draw();
  }

  // ---------- runnable code blocks inside lessons ----------
  // Run one piece of code in a namespace; returns { text, ok }.
  async function execute(py, code, ns) {
    const buf = [];
    py.setStdout({ batched: s => buf.push(s) });
    py.setStderr({ batched: s => buf.push(s) });
    try {
      await loadImports(py, code, m => buf.push(m));
      const r = await py.runPythonAsync(code, { globals: ns });
      flushOut(py, buf);
      if (r !== undefined && r !== null && !/matplotlib|seaborn/.test(code)) {
        if (typeof r === "object" && r.toString) { buf.push(py.globals.get("repr")(r)); if (r.destroy) r.destroy(); }
        else buf.push(typeof r === "boolean" ? (r ? "True" : "False") : String(r));
      }
      return { text: buf.join("\n"), ok: true, charts: takeCharts(py) };
    } catch (e) {
      flushOut(py, buf);
      buf.push(cleanTraceback(e.message));
      return { text: buf.join("\n"), ok: false, charts: takeCharts(py) };
    }
  }

  // Libraries that cannot run in the browser.
  const NOT_IN_BROWSER = { torch: "PyTorch", tensorflow: "TensorFlow", keras: "Keras", jax: "JAX", transformers: "Hugging Face Transformers", spacy: "spaCy" };
  // The libraries that have a ready notebook in this repository for Google Colab.
  const COLAB_NOTEBOOK = { spacy: "spacy" };
  const COLAB_REPO = "stav888/math-for-data-science";
  function colabUrl(key) {
    return COLAB_NOTEBOOK[key] ? `https://colab.research.google.com/github/${COLAB_REPO}/blob/main/notebooks/${COLAB_NOTEBOOK[key]}.ipynb` : "";
  }
  // Deepnote opens a notebook from a link and gives every visitor their own copy of the project.
  function deepnoteUrl(key) {
    if (!COLAB_NOTEBOOK[key]) return "";
    const file = `https://github.com/${COLAB_REPO}/blob/main/notebooks/${COLAB_NOTEBOOK[key]}.ipynb`;
    return `https://deepnote.com/launch?name=${encodeURIComponent(COLAB_NOTEBOOK[key] + " exercises")}&url=${encodeURIComponent(file)}`;
  }
  // The key ("spacy") of the first library in the code that cannot run in a browser.
  function notInBrowserKey(code) {
    return Object.keys(NOT_IN_BROWSER).find(k => new RegExp(`^\\s*(import|from)\\s+${k}\\b`, "m").test(code)) || "";
  }
  // Returns the friendly name of the first library in the code that cannot run in a browser.
  function notInBrowser(code) {
    const m = notInBrowserKey(code);
    return m ? NOT_IN_BROWSER[m] : "";
  }
  // The message, with links to a ready notebook when one exists for that library.
  function unsupportedHtml(key) {
    const name = NOT_IN_BROWSER[key] || key;
    const url = colabUrl(key);
    const dn = deepnoteUrl(key);
    if (!url) return `<b>${name}</b> cannot run inside a browser. Copy this code into Google Colab or Jupyter, where it is installed.`;
    return `<b>${name}</b> cannot run inside a browser. Copy your code to Colab or Deepnote with the buttons below, or open the ready notebook in ` +
      `<a href="${url}" target="_blank" rel="noopener">Colab</a>` +
      (dn ? `, <a href="${dn}" target="_blank" rel="noopener">Deepnote</a>` : "") +
      ` or <a href="notebooks/${COLAB_NOTEBOOK[key]}.ipynb" download>download</a> it for Jupyter.`;
  }

  // What to do after the code is copied: the steps, in order.
  function serviceSteps(copied, service) {
    const dn = service === "deepnote";
    const first = copied ? "The code is copied" : "Copy your code here with Ctrl+C";
    const middle = dn
      ? "In the Deepnote tab sign in, create a new notebook, then click its first cell and press Ctrl+V."
      : "In the Colab tab click the first empty cell and press Ctrl+V.";
    return `<ol class="colab-steps"><li>${first}.</li><li>${middle}</li><li>Press Shift+Enter to run it.</li></ol>`;
  }

  // The lines a library needs before your own code runs in Colab or Deepnote.
  const COLAB_SETUP = {
    spacy: ["!pip install -q spacy", "!python -m spacy download en_core_web_sm", ""],
  };
  function colabCode(key, code) {
    return (COLAB_SETUP[key] || []).concat(code ? [code] : []).join("\n");
  }
  const SERVICES = {
    colab: "https://colab.research.google.com/#create=true",
    deepnote: "https://deepnote.com/",
  };
  // Copy the code (with the setup lines) and open the service, so nothing is saved before you decide.
  async function copyAndOpen(service, key, code) {
    const text = colabCode(key, code);
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (e) { copied = false; }
    const win = window.open(SERVICES[service] || SERVICES.colab, "_blank");
    if (win) win.opener = null;
    return copied;
  }
  function openInColab(key, code) { return copyAndOpen("colab", key, code); }
  function openInDeepnote(key, code) { return copyAndOpen("deepnote", key, code); }

  // The buttons that carry your own code to Colab or Deepnote, and the steps after a click.
  function serviceRowHtml() {
    return `<div class="colab-row">`
      + `<button class="btn" data-service="colab">Copy my code and open Colab</button>`
      + `<button class="btn ghost" data-service="deepnote">Copy my code and open Deepnote</button>`
      + `</div>`;
  }
  function bindServiceRow(host, key, code, hintEl) {
    host.querySelectorAll("[data-service]").forEach(btn => {
      btn.onclick = async () => {
        const service = btn.dataset.service;
        const copied = await copyAndOpen(service, key, code);
        btn.textContent = copied
          ? (service === "deepnote" ? "Copied. Paste it in Deepnote" : "Copied. Now press Ctrl+V in Colab")
          : "Copy the code with Ctrl+C";
        hintEl.innerHTML = serviceSteps(copied, service)
          + (service === "colab" ? `<p class="colab-hint">Nothing is saved in Google Drive unless you choose to save it.</p>` : "");
      };
    });
  }

  // Turn every <pre><code> inside root into an editable cell with a Run button.
  function enhanceCodeBlocks(root, opts) {
    if (!root) return;
    const blocks = [...root.querySelectorAll("pre > code")].filter(c => !c.closest(".nb-code"));
    if (!blocks.length) return;
    let ns = null;
    blocks.forEach((codeEl, blockIndex) => {
      const pre = codeEl.parentElement;
      const original = codeEl.textContent.replace(/\n+$/, "");
      const el = document.createElement("div");
      el.className = "nb-code lesson-cell";
      el.innerHTML = `
        <div class="nb-gutter"><button class="nb-run" title="Run (Shift+Enter)" aria-label="Run this code"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg></button><span class="nb-count">[ ]</span></div>
        <div class="nb-body">
          <textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python code you can edit and run"></textarea>
          <div class="cell-tools"><button class="inline-link" data-run>Run</button><button class="inline-link" data-reset hidden>Reset code</button>${opts && opts.notebook ? `<a href="${opts.notebook}">More practice in the notebook</a>` : ""}</div>
          <pre class="nb-out" hidden></pre>
        </div>`;
      pre.replaceWith(el);
      const ta = el.querySelector("textarea"), out = el.querySelector(".nb-out"), count = el.querySelector(".nb-count");
      const resetBtn = el.querySelector("[data-reset]");
      const fit = () => { if (ta._hl) ta._hl(); ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; };
      ta.value = original;
      attachHighlight(ta);
      if (window.AUTOCOMPLETE) window.AUTOCOMPLETE.attach(ta, { isSql: () => false });
      requestAnimationFrame(fit);
      ta.addEventListener("input", () => { fit(); resetBtn.hidden = ta.value === original; });
      resetBtn.onclick = () => { ta.value = original; fit(); resetBtn.hidden = true; };
      const run = () => {
        const code = ta.value;
        count.textContent = "[*]";
        el.classList.add("running");
        out.hidden = false; out.className = "nb-out"; out.textContent = pyPromise ? "Running..." : "Loading Python in your browser (first time only, a few seconds)...";
        return enqueue(async () => {
          const missing = Object.keys(NOT_IN_BROWSER).find(m => new RegExp(`^\\s*(import|from)\\s+${m}\\b`, "m").test(code));
          if (missing) {
            el.classList.remove("running"); count.textContent = "[ ]";
            out.className = "nb-out note";
            out.innerHTML = unsupportedHtml(missing) + serviceRowHtml() + `<p class="colab-hint"></p>`;
            bindServiceRow(out, missing, code, out.querySelector(".colab-hint"));
            return;
          }
          let py;
          try { py = await loadPython(); } catch (e) {
            el.classList.remove("running"); count.textContent = "[ ]";
            out.className = "nb-out err"; out.textContent = e.message; return;
          }
          if (!ns) ns = newNamespace(py);
          if (!document.body.contains(el)) return;
          // Lesson helper q(): in the browser, show its rows as a table (same code still prints text in Jupyter).
          const Q_PRINT = "print(pd.read_sql(sql, db).to_string(index=False))";
          const Q_TABLE = 'import json as _j; _d = pd.read_sql(sql, db); print("__PGSQL__" + _j.dumps({"cols": [str(c) for c in _d.columns], "types": ["int" if "int" in str(t) else "real" if "float" in str(t) else "text" for t in _d.dtypes], "rows": [[None if x is None or x != x else (x.item() if hasattr(x, "item") else x) for x in r] for r in _d.itertuples(index=False, name=None)]}))';
          const r = await execute(py, code.split(Q_PRINT).join(Q_TABLE), ns);
          el.classList.remove("running");
          count.textContent = r.ok ? "[✓]" : "[!]";
          out.className = "nb-out" + (r.ok ? "" : " err");
          const tables = [];
          const textOnly = r.text.split("\n").filter(l => { if (l.startsWith("__PGSQL__")) { try { tables.push(JSON.parse(l.slice(9))); return false; } catch (e) {} } return true; }).join("\n");
          out.textContent = textOnly || (r.charts.length || tables.length ? "" : "(The code ran and printed nothing.)");
          tables.forEach(t => renderQueryTable(out, t));
          if (!r.ok && blockIndex > 0 && /NameError|no such table/.test(r.text)) out.textContent += "\n\nTip: this box uses things from the boxes above. Run them first, from the top.";
          addCharts(out, r.charts);
        });
      };
      el.querySelector(".nb-run").onclick = run;
      el.querySelector("[data-run]").onclick = run;
      ta.addEventListener("keydown", e => {
        if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
        else if (e.key === "Tab" && !e.shiftKey) {
          e.preventDefault();
          ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end");
          ta.dispatchEvent(new Event("input"));
        }
      });
    });
  }

  window.NOTEBOOK = { render, loadPython, newNamespace, flushOut, enhanceCodeBlocks, attachHighlight, highlight, renderQueryTable, loadImports, takeCharts, addCharts, notInBrowser, notInBrowserKey, unsupportedHtml, colabUrl, colabCode, serviceSteps, copyAndOpen, openInColab, openInDeepnote, serviceRowHtml, bindServiceRow, deepnoteUrl };
})();
