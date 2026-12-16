/* Playground: free-form Python or SQL that runs in the browser.
   Code is saved only in this browser. SQL examples use a small in-memory SQLite database. */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const MARK = "__PGSQL__";

  // Real code completion for Python, using Jedi (loaded only after the first time the user types code).
  const COMPLETE = `
def _pg_complete(code, line, col):
    import jedi
    try:
        comps = jedi.Interpreter(code, [globals()]).complete(line, col)
    except Exception:
        return []
    out, seen = [], set()
    for c in comps:
        if c.name.startswith("_") and not code.rstrip().endswith("._"):
            continue
        if c.name in seen:
            continue
        seen.add(c.name)
        out.append([c.name, c.type])
        if len(out) >= 60:
            break
    return out
`;

  const PY = [
    { title: "Numbers and text", code: `name = "Maya"
price = 12.5
print("Hello,", name)
print("Three items:", round(price * 3, 2))` },
    { title: "Lists and loops", code: `scores = [70, 82, 91, 66]
for score in scores:
    print(score, "passed" if score >= 70 else "retry")
print("Average:", round(sum(scores) / len(scores), 1))` },
    { title: "Python asks the database", code: `rows = db.execute("SELECT name, price FROM products ORDER BY price").fetchall()
for name, price in rows:
    print(name, price)
print("Cheapest:", rows[0][0])` },
    { title: "A small table", code: `import pandas as pd
df = pd.DataFrame({
    "city": ["Haifa", "Eilat", "Haifa"],
    "price": [100, 140, 120]
})
print(df)
print(df.groupby("city")["price"].mean())` }
  ];

  const SQL = [
    { title: "Pick some rows", code: `SELECT name, price
FROM products
WHERE price >= 50
ORDER BY price DESC;` },
    { title: "Count by group", code: `SELECT kind, COUNT(*) AS items,
       ROUND(AVG(price), 1) AS avg_price
FROM products
GROUP BY kind
ORDER BY avg_price DESC;` },
    { title: "Join two tables", code: `SELECT p.name, o.qty, o.qty * p.price AS total
FROM orders o
JOIN products p ON p.id = o.product_id
ORDER BY total DESC;` }
  ];

  // One shared in-memory database: Python code can use `db`, SQL code runs against the same tables.
  const SETUP = `import sqlite3, json
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE products (id INTEGER, name TEXT, kind TEXT, price INTEGER);
INSERT INTO products VALUES (1,'pen','office',5), (2,'desk','office',300), (3,'mug','home',25), (4,'lamp','home',80), (5,'kite','toys',40);
CREATE TABLE orders (id INTEGER, product_id INTEGER, qty INTEGER, day INTEGER);
INSERT INTO orders VALUES (1,1,10,1), (2,3,2,1), (3,4,1,2), (4,1,5,3), (5,2,1,3);
""")
def _pg_sql(query):
    try:
        cur = db.execute(query)
    except Exception as e:
        print("SQL error:", e)
        if "one statement" in str(e): print("Tip: run one query at a time. Remove the extra ; and what follows it.")
        return
    if cur.description:
        cols = [c[0] for c in cur.description]
        rows = [[v if v is None or isinstance(v, (int, float)) else str(v) for v in r] for r in cur.fetchmany(1000)]
        def kind(i):
            for r in rows:
                v = r[i]
                if v is None: continue
                return "int" if isinstance(v, bool) or isinstance(v, int) else "real" if isinstance(v, float) else "text"
            return "null"
        print("${MARK}" + json.dumps({"cols": cols, "types": [kind(i) for i in range(len(cols))], "rows": rows}))
    else:
        db.commit()
        print("Done. This query did not return rows.")

import ast, sys
def _pg_show(v):
    if v is None: return
    pd = sys.modules.get("pandas")
    if pd is not None and isinstance(v, (pd.DataFrame, pd.Series)):
        df = v.to_frame() if isinstance(v, pd.Series) else v
        df = df.head(1000)
        def cell(x):
            if hasattr(x, "item"):
                try: x = x.item()
                except Exception: pass
            if x is None or isinstance(x, (bool, int)): return x
            if isinstance(x, float): return None if x != x else x
            return str(x)
        cols = [str(c) for c in df.columns]
        types = [str(t) for t in df.dtypes]
        rows = [[cell(x) for x in r] for r in df.itertuples(index=False, name=None)]
        if not isinstance(df.index, pd.RangeIndex):
            cols.insert(0, str(df.index.name or "index")); types.insert(0, str(df.index.dtype))
            for r, i in zip(rows, df.index): r.insert(0, cell(i))
        print("${MARK}" + json.dumps({"cols": cols, "types": types, "rows": rows}))
    else:
        print(repr(v))
def _pg_run(src):
    tree = ast.parse(src, "<exec>")
    last = None
    if tree.body and isinstance(tree.body[-1], ast.Expr):
        last = ast.Expression(tree.body.pop().value)
    exec(compile(tree, "<exec>", "exec"), globals())
    if last is not None:
        _pg_show(eval(compile(last, "<exec>", "eval"), globals()))
`;

  // The language is guessed from the first statement, so there is nothing to switch.
  // `select` is SQL only when it is not a Python name: `select = 1` and `select()` stay Python.
  const SQL_START = /^(select(?!\s*[=(])|with\s+(recursive\s+)?\w+\s+as\s*\(|insert\s+into|update\s+\w+\s+set|delete\s+from|create\s+(table|view|index)|drop\s+(table|view|index)|alter\s+table|pragma|explain|values\s*\()/i;
  function isSqlCode(code) {
    const t = String(code).replace(/^(\s|--[^\n]*\n|\/\*[\s\S]*?\*\/)*/, "");
    return SQL_START.test(t);
  }

  function sqlColor(code) {
    const re = new RegExp("(--[^\\n]*)|((?:'[^']*'|\"[^\"]*\"))|(#[^\\n]*)|(\\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|LIKE|BETWEEN|IS|NULL|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|GROUP|BY|ORDER|ASC|DESC|HAVING|LIMIT|OFFSET|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|CASE|WHEN|THEN|ELSE|END|UNION|ALL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INTEGER|TEXT|REAL|WITH|OVER|PARTITION)\\b)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*(?=\\())", "g");
    let html = "", last = 0;
    code.replace(re, (m, com, str, hash, kw, num, fn, at) => {
      html += esc(code.slice(last, at));
      html += `<span class="${com || hash ? "hl-com" : str ? "hl-str" : kw ? "hl-kw" : num ? "hl-num" : "hl-fn"}">${esc(m)}</span>`;
      last = at + m.length;
      return m;
    });
    return html + esc(code.slice(last)) + "\n";
  }

  // Jupyter-style error box: a header, the error in red, then a short traceback with an arrow at the failing line.
  function showError(out, msg, source, runNo) {
    const text = String(msg || "").replace(/\s+$/, "");
    const lines = text.split("\n");
    const last = (lines.filter(l => l.trim()).pop() || "Error").trim();
    const m = last.match(/^([A-Za-z_][\w.]*(?:Error|Exception|Warning|Exit|Interrupt))\s*:?\s*(.*)$/);
    const type = m ? m[1] : "Error", detail = m ? m[2] : last;
    const frames = [...text.matchAll(/File "<exec>", line (\d+)/g)];
    const n = frames.length ? +frames[frames.length - 1][1] : 0;
    const src = String(source || "").split("\n");
    let trace = "";
    if (n && n <= src.length) {
      const from = Math.max(1, n - 2), to = Math.min(src.length, n + 2), w = String(to).length;
      const rows = [];
      for (let i = from; i <= to; i++) {
        const num = String(i).padStart(w, " ");
        rows.push(i === n ? `<span class="tb-arrow">${"-".repeat(Math.max(2, w + 2))}&gt; ${num}</span> ${esc(src[i - 1])}` : `<span class="tb-num">${" ".repeat(Math.max(2, w + 2) + 2)}${num}</span> ${esc(src[i - 1])}`);
      }
      trace = `<pre class="tb" hidden><span class="tb-rule">${"-".repeat(75)}</span>
<span class="tb-type">${esc(type)}</span>${" ".repeat(40)}Traceback (most recent call last)
<span class="tb-cell">Cell In[${runNo}], line ${n}</span>
${rows.join("\n")}

<span class="tb-type">${esc(type)}</span>: ${esc(detail)}</pre>`;
    }
    out.className = "dc-out err";
    out.innerHTML = `<div class="err-head"><span class="err-ic" aria-hidden="true">!</span>Execution error${trace ? '<button type="button" class="err-toggle" aria-expanded="false">Show details</button>' : ""}</div>
      <pre class="err-line"><span class="tb-type">${esc(type)}</span>: ${esc(detail)}</pre>${trace}`;
    const btn = out.querySelector(".err-toggle"), tb = out.querySelector(".tb");
    if (btn) btn.addEventListener("click", () => {
      const open = tb.hidden;
      tb.hidden = !open;
      btn.textContent = open ? "Hide details" : "Show details";
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  function shortError(msg) {
    const lines = String(msg).split("\n");
    const i = lines.findIndex(l => l.includes('File "<exec>"'));
    return (i >= 0 ? lines.slice(i) : lines).join("\n").trim();
  }

  function render(main, opts) {
    const examples = [];
    const home = opts.home || "#/";
    main.innerHTML = `
      <div class="crumbs"><a href="${home}">Home</a> / Playground</div>
      <h1>Playground</h1>
      <p class="lead">Write Python or SQL, press Run, and see what happens. The language is detected for you. Your code stays in this browser.</p>
      <div class="dc pg">
        <div class="dc-left">
          <h2>How it works</h2>
          <ul class="pg-how">
            <li>Write Python or SQL. The language is detected for you.</li>
            <li>The last line shows its value, like in Jupyter.</li>
            <li>Shift+Enter runs the code. Tab accepts the grey prediction. Ctrl+Right Arrow takes one word.</li>
            <li>Errors open in a box with Show details.</li>
          </ul>
          <details class="pg-libs">
            <summary>Python libraries you can run</summary>
            <p class="pg-libs-note">Just <code>import</code> them. The first import downloads the library, so it takes a few seconds. Each list goes from the best known to the least known.</p>
            <details open><summary>Data and math</summary><p>numpy, pandas, scipy, statsmodels, sympy, polars, duckdb, pyarrow</p></details>
            <details><summary>Charts</summary><p>matplotlib, seaborn (installed from PyPI on first use), altair, bokeh</p></details>
            <details><summary>Machine learning</summary><p>scikit-learn, xgboost, lightgbm</p></details>
            <details><summary>Text and the web</summary><p>nltk (its data files are downloaded on first use and need the internet), beautifulsoup4, regex, lxml</p></details>
            <details><summary>More</summary><p>pillow, networkx, opencv-python, scikit-image, sqlalchemy, shapely, joblib, pytz and the Python standard library</p></details>
            <details><summary>Not supported</summary><p>PyTorch, TensorFlow, transformers, spaCy and gensim do not run in the browser. The spaCy notebook runs in <a href="https://colab.research.google.com/github/stav888/math-for-data-science/blob/main/notebooks/spacy.ipynb" target="_blank" rel="noopener">Google Colab</a> or <a href="https://deepnote.com/launch?name=spacy%20exercises&url=https%3A%2F%2Fgithub.com%2Fstav888%2Fmath-for-data-science%2Fblob%2Fmain%2Fnotebooks%2Fspacy.ipynb" target="_blank" rel="noopener">Deepnote</a>.</p></details>
          </details>
        </div>
        <div class="dc-right">
          <div class="dc-file">playground <span class="pg-lang" data-lang>Python</span></div>
          <div class="pg-code"></div>
          <div class="dc-bar">
            <button class="btn" data-run>Run</button>
            <button class="btn ghost" data-clear>Clear</button>
            <button class="btn ghost" data-restart title="Forget all variables and reset the tables">Restart</button>
            <span data-status>Ready</span>
          </div>
          <div class="dc-out" data-out hidden></div>
        </div>
      </div>`;

    const ta = document.createElement("textarea");
    ta.className = "dc-editor";
    ta.spellcheck = false;
    ta.autocapitalize = "off";
    ta.autocomplete = "off";
    ta.setAttribute("aria-label", "Python or SQL code");
    main.querySelector(".pg-code").appendChild(ta);
    if (window.NOTEBOOK && window.NOTEBOOK.attachHighlight) window.NOTEBOOK.attachHighlight(ta, { lines: true });
    const ensureNs = async () => {
      py = await window.NOTEBOOK.loadPython();
      if (!ns) { ns = window.NOTEBOOK.newNamespace(py); await py.runPythonAsync(SETUP, { globals: ns }); }
      return py;
    };
    let acReady = null;
    const acInit = () => acReady || (acReady = (async () => {
      await ensureNs();
      await py.loadPackage("jedi", { messageCallback: () => {} });
      await py.runPythonAsync(COMPLETE, { globals: ns });
    })().catch(e => { acReady = null; throw e; }));
    if (window.AUTOCOMPLETE) window.AUTOCOMPLETE.attach(ta, {
      isSql: () => isSqlCode(ta.value),
      remote: async (code, line, col) => {
        if (busy) return [];
        await acInit();
        // Load only the libraries this code imports, so that their members can be listed.
        try { await window.NOTEBOOK.loadImports(py, code, () => {}); } catch (e) { /* ignore */ }
        const res = ns.get("_pg_complete")(code, line, col);
        const out = res.toJs(); res.destroy();
        return out.map(r => ({ n: r[0], t: r[1] }));
      }
    });
    const fit = () => {
      // Hold the box height while it is measured, so the page does not jump.
      const wrap = ta.parentNode, y = window.scrollY;
      wrap.style.minHeight = wrap.offsetHeight + "px";
      ta.style.height = "auto";
      ta.style.height = Math.max(150, ta.scrollHeight + 2) + "px";
      wrap.style.minHeight = "";
      if (window.scrollY !== y) window.scrollTo(window.scrollX, y);
    };
    const out = main.querySelector("[data-out]");
    const status = main.querySelector("[data-status]");
    const runBtn = main.querySelector("[data-run]");
    const badge = main.querySelector("[data-lang]");
    const KEY = "m4ds-pg";
    const save = () => { try { localStorage.setItem(KEY, ta.value); } catch (e) { /* private mode */ } };
    let current = 0, py = null, ns = null, busy = false, runNo = 0;

    const pyHl = ta._hl;
    const pre = ta.parentNode.querySelector(".hl"), ln = ta.parentNode.querySelector(".ln");
    ta._hl = () => {
      const sql = isSqlCode(ta.value);
      badge.textContent = sql ? "SQL" : "Python";
      badge.classList.toggle("sql", sql);
      if (sql && pre) {
        pre.innerHTML = sqlColor(ta.value);
        if (ln) ln.textContent = ta.value.split("\n").map((_, i) => i + 1).join("\n");
      } else if (pyHl) pyHl();
    };
    function setCode(code) {
      ta.value = code;
      ta._hl();
      fit();
      out.hidden = true;
      out.innerHTML = "";
      status.textContent = "Ready";
      save();
    }
    main.querySelectorAll("[data-ex]").forEach(b => b.onclick = () => {
      current = +b.dataset.ex;
      main.querySelectorAll("[data-ex]").forEach(x => x.classList.toggle("on", x === b));
      setCode(examples[current].code);
      ta.focus();
    });
    const rst = main.querySelector("[data-reset]"); if (rst) rst.onclick = () => { setCode(examples[current].code); ta.focus(); };
    main.querySelector("[data-restart]").onclick = () => { ns = null; status.textContent = "Variables and tables reset"; ta.focus(); };
    main.querySelector("[data-clear]").onclick = () => { setCode(""); ta.focus(); };
    ta.addEventListener("input", () => { ta._hl(); fit(); save(); });
    main.querySelectorAll("[data-ins]").forEach(b => b.onclick = () => {
      ta.setRangeText(b.dataset.ins, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      ta.focus();
    });
    ta.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); return; }
      if (e.key === "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end");
        ta.dispatchEvent(new Event("input", { bubbles: true }));
        return;
      }
      // Enter keeps the indentation: handled by the shared editor (attachEditing).
    });

    async function run() {
      if (busy) return;
      busy = true;
      const t0 = performance.now();
      const sql = isSqlCode(ta.value);
      runNo++;
      runBtn.disabled = true;
      out.hidden = false;
      out.innerHTML = "";
      out.className = "dc-out";
      const missing = !sql && window.NOTEBOOK.notInBrowserKey(ta.value);
      if (missing) {
        out.className = "dc-out";
        const dn = window.NOTEBOOK.deepnoteUrl(missing);
        out.innerHTML = window.NOTEBOOK.unsupportedHtml(missing)
          + `<div class="colab-row"><button class="btn" data-colab>Copy my code and open Colab</button>`
          + (dn ? `<a class="btn ghost" href="${dn}" target="_blank" rel="noopener">Open the ready notebook in Deepnote</a>` : "")
          + `</div>`
          + `<p class="colab-hint">NumPy, pandas, SciPy, scikit-learn, statsmodels, matplotlib, seaborn, SymPy and nltk all work here.</p>`;
        out.querySelector("[data-colab]").onclick = async () => {
          const copied = await window.NOTEBOOK.openInColab(missing, ta.value);
          const btn = out.querySelector("[data-colab]");
          if (btn) btn.textContent = copied ? "Copied. Now press Ctrl+V in the Colab tab" : "Copy again, then press Ctrl+C";
          out.querySelector(".colab-hint").innerHTML = window.NOTEBOOK.colabSteps(copied)
            + `<p class="colab-hint">Nothing is saved in Google Drive unless you choose to save it.</p>`;
        };
        status.textContent = "Not available in the browser";
        busy = false; runBtn.disabled = false;
        return;
      }
      status.textContent = py ? "Running..." : "Starting Python in your browser (first run after opening the page takes a few seconds)...";
      try {
        py = await window.NOTEBOOK.loadPython();
        if (!ns) { ns = window.NOTEBOOK.newNamespace(py); await py.runPythonAsync(SETUP, { globals: ns }); }
        const buf = [];
        py.setStdout({ batched: s => buf.push(s) });
        py.setStderr({ batched: s => buf.push(s) });
        const source = sql ? "_pg_sql(" + JSON.stringify(ta.value) + ")" : "_pg_run(" + JSON.stringify(ta.value) + ")";
        try {
          if (!sql) await window.NOTEBOOK.loadImports(py, ta.value, m => buf.push(m));
          await py.runPythonAsync(source, { globals: ns });
          window.NOTEBOOK.flushOut(py, buf);
          const text = buf.join("\n").replace(/\n+$/, "");
          const sqlError = sql && /^SQL error:/m.test(text);
          status.textContent = (sqlError ? "Error" : "Done") + " in " + ((performance.now() - t0) / 1000).toFixed(1) + " s";
          if (sqlError) {
            const body = text.split("\n").filter(l => !l.startsWith("Tip:")).join("\n").replace(/^SQL error:\s*/m, "");
            showError(out, "SQLError: " + body.trim(), "", runNo);
            const tip = text.split("\n").find(l => l.startsWith("Tip:"));
            if (tip) out.insertAdjacentHTML("beforeend", `<p class="err-tip">${esc(tip)}</p>`);
          } else {
            printTo(out, text);
            if (!sql) window.NOTEBOOK.addCharts(out, window.NOTEBOOK.takeCharts(py));
            if (!out.childElementCount) out.textContent = "Done.";
          }
        } catch (e) {
          if (!sql) { try { window.NOTEBOOK.takeCharts(py); } catch (x) { /* ignore */ } }
          window.NOTEBOOK.flushOut(py, buf);
          showError(out, e && e.message || e, sql ? "" : ta.value, runNo);
          // Keep what the code printed before the error, above the error box (like Jupyter).
          const printed = document.createElement("div");
          printTo(printed, buf.join("\n").replace(/\n+$/, ""));
          out.prepend(...printed.childNodes);
          status.textContent = "Error";
        }
      } catch (e) {
        out.className = "dc-out err";
        out.textContent = shortError(e && e.message || e);
        status.textContent = "Error";
      } finally {
        busy = false;
        runBtn.disabled = false;
      }
    }
    // Printed text as a <pre>; lines carrying a table marker become tables.
    function printTo(el, text) {
      const plain = [];
      (text ? text.split("\n") : []).forEach(line => {
        if (line.startsWith(MARK)) {
          try { window.NOTEBOOK.renderQueryTable(el, JSON.parse(line.slice(MARK.length))); return; }
          catch (e) { /* show the raw line below */ }
        }
        plain.push(line);
      });
      if (plain.length) {
        const pr = document.createElement("pre");
        pr.className = "pg-print";
        pr.textContent = plain.join("\n");
        el.appendChild(pr);
      }
    }
    runBtn.onclick = run;
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
    if (examples.length) main.querySelectorAll("[data-ex]")[0].classList.add("on");
    setCode(saved || "");
  }

  window.PLAYGROUND = { render };
})();
