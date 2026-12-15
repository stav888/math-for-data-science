/* Playground: free-form Python or SQL that runs in the browser.
   No server, no saved code. SQL examples use a small in-memory SQLite database. */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const MARK = "__PGSQL__";

  const PY = [
    { title: "Numbers and text", code: `name = "Maya"
price = 12.5
print("Hello,", name)
print("Three items:", round(price * 3, 2))` },
    { title: "Lists and loops", code: `scores = [70, 82, 91, 66]
for score in scores:
    print(score, "passed" if score >= 70 else "retry")
print("Average:", round(sum(scores) / len(scores), 1))` },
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

  function sqlProgram(query) {
    return `import sqlite3, json
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE products (id INTEGER, name TEXT, kind TEXT, price INTEGER);
INSERT INTO products VALUES (1,'pen','office',5), (2,'desk','office',300), (3,'mug','home',25), (4,'lamp','home',80), (5,'kite','toys',40);
CREATE TABLE orders (id INTEGER, product_id INTEGER, qty INTEGER, day INTEGER);
INSERT INTO orders VALUES (1,1,10,1), (2,3,2,1), (3,4,1,2), (4,1,5,3), (5,2,1,3);
""")
query = ${JSON.stringify(query)}
try:
    cur = db.execute(query)
except Exception as e:
    print("SQL error:", e)
else:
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
        print("Done. This query did not return rows.")
`;
  }

  function sqlColor(code) {
    const re = new RegExp("(--[^\\n]*)|((?:'[^']*'|\"[^\"]*\"))|(#[^\\n]*)|(\\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|LIKE|BETWEEN|IS|NULL|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|GROUP|BY|ORDER|ASC|DESC|HAVING|LIMIT|OFFSET|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|CASE|WHEN|THEN|ELSE|END|UNION|ALL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INTEGER|TEXT|REAL|WITH|OVER|PARTITION)\\b)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*(?=\\()", "g");
    let html = "", last = 0;
    code.replace(re, (m, com, str, hash, kw, num, fn, at) => {
      html += esc(code.slice(last, at));
      html += `<span class="${com || hash ? "hl-com" : str ? "hl-str" : kw ? "hl-kw" : num ? "hl-num" : "hl-fn"}">${esc(m)}</span>`;
      last = at + m.length;
      return m;
    });
    return html + esc(code.slice(last)) + "\n";
  }

  function shortError(msg) {
    const lines = String(msg).split("\n");
    const i = lines.findIndex(l => l.includes('File "<exec>"'));
    return (i >= 0 ? lines.slice(i) : lines).join("\n").trim();
  }

  function render(main, opts) {
    const isSQL = opts.kind === "sql";
    const examples = isSQL ? SQL : PY;
    const lang = isSQL ? "SQL" : "Python";
    const home = opts.home || "#/";
    main.innerHTML = `
      <div class="crumbs"><a href="${home}">Home</a> / Playground</div>
      <h1>${lang} playground</h1>
      <p class="lead">Write code, press Run, and see what happens. Your code stays in this browser.</p>
      <div class="dc pg">
        <div class="dc-left">
          <h2>Start with an idea</h2>
          <p>${isSQL ? "The products and orders tables are ready. Write a query and run it." : "Change the code, add a line of your own, then run it again."}</p>
          <div class="pg-examples">
            ${examples.map((e, i) => `<button class="btn ghost pg-ex" data-ex="${i}">${esc(e.title)}</button>`).join("")}
          </div>
          <p class="pg-tip">Shortcut: <b>Shift+Enter</b> runs the code. Nothing is graded here, so break things on purpose.</p>
          <button class="inline-link" data-reset>Reset to this example</button>
        </div>
        <div class="dc-right">
          <div class="dc-file">${isSQL ? "query.sql" : "playground.py"}</div>
          <div class="pg-code"></div>
          <div class="dc-bar">
            <button class="btn" data-run>Run</button>
            <button class="btn ghost" data-clear>Clear</button>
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
    ta.setAttribute("aria-label", isSQL ? "SQL code" : "Python code");
    main.querySelector(".pg-code").appendChild(ta);
    if (window.NOTEBOOK && window.NOTEBOOK.attachHighlight) window.NOTEBOOK.attachHighlight(ta, { lines: true });
    const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(260, ta.scrollHeight + 2) + "px"; };
    const out = main.querySelector("[data-out]");
    const status = main.querySelector("[data-status]");
    const runBtn = main.querySelector("[data-run]");
    let current = 0, py = null, ns = null, busy = false;

    if (isSQL && ta._hl) {
      const pre = ta.parentNode.querySelector(".hl"), ln = ta.parentNode.querySelector(".ln");
      ta._hl = () => {
        if (pre) pre.innerHTML = sqlColor(ta.value);
        if (ln) ln.textContent = ta.value.split("\n").map((_, i) => i + 1).join("\n");
      };
    }
    function setCode(code) {
      ta.value = code;
      if (ta._hl) ta._hl();
      fit();
      out.hidden = true;
      out.innerHTML = "";
      status.textContent = "Ready";
    }
    main.querySelectorAll("[data-ex]").forEach(b => b.onclick = () => {
      current = +b.dataset.ex;
      main.querySelectorAll("[data-ex]").forEach(x => x.classList.toggle("on", x === b));
      setCode(examples[current].code);
      ta.focus();
    });
    main.querySelector("[data-reset]").onclick = () => {
      setCode(examples[current].code);
      ta.focus();
    };
    main.querySelector("[data-clear]").onclick = () => { setCode(""); ta.focus(); };
    ta.addEventListener("input", fit);
    ta.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    });

    async function run() {
      if (busy) return;
      busy = true;
      runBtn.disabled = true;
      out.hidden = false;
      out.innerHTML = "";
      out.className = "dc-out";
      status.textContent = py ? "Running..." : "Starting Python in your browser (first run only)...";
      try {
        py = await window.NOTEBOOK.loadPython();
        if (!ns) ns = py.globals.get("dict")();
        const buf = [];
        py.setStdout({ batched: s => buf.push(s) });
        py.setStderr({ batched: s => buf.push(s) });
        const source = isSQL ? sqlProgram(ta.value) : ta.value;
        try {
          await py.loadPackagesFromImports(source, { messageCallback: () => {}, errorCallback: m => buf.push(m) });
          await py.runPythonAsync(source, { globals: ns });
          const text = buf.join("\n").replace(/\n+$/, "");
          const sqlError = isSQL && /^SQL error:/m.test(text);
          status.textContent = sqlError ? "Error" : "Done";
          if (sqlError) out.className = "dc-out err";
          if (!isSQL) {
            out.textContent = text || "(The code ran and printed nothing.)";
          } else {
            const plain = [];
            text.split("\n").forEach(line => {
              if (line.startsWith(MARK)) {
                try { window.NOTEBOOK.renderQueryTable(out, JSON.parse(line.slice(MARK.length))); return; }
                catch (e) { /* show the raw line below */ }
              }
              plain.push(line);
            });
            if (plain.length) {
              const pre = document.createElement("pre");
              pre.className = "pg-print";
              pre.textContent = plain.join("\n");
              out.appendChild(pre);
            }
            if (!out.childElementCount) out.textContent = "(The query ran and printed nothing.)";
          }
        } catch (e) {
          out.className = "dc-out err";
          out.textContent = shortError(e && e.message || e);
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
    runBtn.onclick = run;
    main.querySelectorAll("[data-ex]")[0].classList.add("on");
    setCode(examples[0].code);
  }

  window.PLAYGROUND = { render };
})();
