/* SQL Course: short lessons on the left, a SQL editor on the right.
   Each exercise is checked by running the learner's query and a reference query on the same fresh database.
   Progress and code stay only in this browser. All text, tables and exercises are this site's own. */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "m4ds-sqlc";
  const MARK = "__SC__";

  // A small library database. It is rebuilt before every run, so a mistake can never break it.
  const SCHEMA = `
CREATE TABLE author (id INTEGER, name TEXT, country TEXT);
INSERT INTO author VALUES (1,'George Orwell','UK'), (2,'Frank Herbert','USA'), (3,'Ursula Le Guin','USA'),
  (4,'Jane Austen','UK'), (5,'Italo Calvino','Italy'), (6,'Leo Tolstoy','Russia');
CREATE TABLE book (id INTEGER, title TEXT, author_id INTEGER, genre TEXT, year INTEGER, price REAL, pages INTEGER);
INSERT INTO book VALUES
 (1,'1984',1,'dystopia',1949,40,328), (2,'Animal Farm',1,'satire',1945,30,112),
 (3,'Dune',2,'scifi',1965,60,612), (4,'The Dispossessed',3,'scifi',1974,50,387),
 (5,'Earthsea',3,'fantasy',1968,45,183), (6,'Emma',4,'classic',1815,35,474),
 (7,'Persuasion',4,'classic',1817,32,249), (8,'Invisible Cities',5,'fiction',1972,42,165),
 (9,'War and Peace',6,'classic',1869,70,1225), (10,'Untitled draft',NULL,'fiction',2023,NULL,90);
CREATE TABLE member (id INTEGER, name TEXT, city TEXT);
INSERT INTO member VALUES (1,'Noa','Haifa'), (2,'Avi','Eilat'), (3,'Dana','Haifa'), (4,'Lior','Tel Aviv');
CREATE TABLE loan (id INTEGER, book_id INTEGER, member_id INTEGER, day INTEGER);
INSERT INTO loan VALUES (1,1,1,1), (2,3,1,2), (3,3,2,2), (4,6,3,3), (5,9,2,4), (6,1,3,5), (7,5,1,6);
`;

  const SETUP = `
import sqlite3, json
SCHEMA = ${JSON.stringify(SCHEMA)}
db = None
def _fresh():
    global db
    db = sqlite3.connect(":memory:")
    db.executescript(SCHEMA)
def _cell(v):
    return v if v is None or isinstance(v, (int, float)) else str(v)
def _pack(cur, n=500):
    rows = [[_cell(v) for v in r] for r in cur.fetchmany(n)]
    cols = [c[0] for c in cur.description]
    def kind(i):
        for r in rows:
            if r[i] is None: continue
            return "int" if isinstance(r[i], int) else "real" if isinstance(r[i], float) else "text"
        return "null"
    return {"cols": cols, "types": [kind(i) for i in range(len(cols))], "rows": rows}
def _sc_run(q):
    _fresh()
    try:
        cur = db.execute(q)
    except Exception as e:
        msg = str(e)
        if "one statement" in msg: msg += ". Run one statement at a time."
        return json.dumps({"error": msg})
    if cur.description:
        return json.dumps(_pack(cur))
    db.commit()
    return json.dumps({"done": max(cur.rowcount, 0)})
def _sc_dump():
    out = []
    for (name,) in db.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY rowid").fetchall():
        out.append(dict(_pack(db.execute('SELECT * FROM "%s"' % name), 200), name=name))
    return json.dumps(out)
def _sc_check(user, sol, ordered, verify):
    def get(q):
        d = sqlite3.connect(":memory:"); d.executescript(SCHEMA)
        cur = d.execute(q)
        if cur.description:
            return "select", [c[0] for c in cur.description], cur.fetchall()
        d.commit()
        if not verify: return "change", [], []
        c2 = d.execute(verify)
        return "change", [c[0] for c in c2.description], c2.fetchall()
    def norm(rows):
        r = [tuple(round(v, 6) if isinstance(v, float) else v for v in row) for row in rows]
        return r if ordered else sorted(r, key=repr)
    try:
        ku, cu, ru = get(user)
    except Exception as e:
        return json.dumps({"ok": False, "msg": "The query gave an error: " + str(e)})
    ks, cs, rs = get(sol)
    if ku != ks:
        return json.dumps({"ok": False, "msg": "This exercise needs a query that returns rows." if ks == "select" else "This exercise needs a statement that changes the data, not a SELECT."})
    if len(cu) != len(cs):
        return json.dumps({"ok": False, "msg": "Your result has %d column(s), the task asks for %d." % (len(cu), len(cs))})
    if len(ru) != len(rs):
        return json.dumps({"ok": False, "msg": "Your result has %d row(s), but %d are expected." % (len(ru), len(rs))})
    if norm(ru) != norm(rs):
        return json.dumps({"ok": False, "msg": ("The rows are right but the order is not. Check ORDER BY." if sorted(norm(ru), key=repr) == sorted(norm(rs), key=repr) and ordered else "The number of rows is right, but some values differ. Look at the Query results tab and compare with the task.")})
    return json.dumps({"ok": True})
`;

  // ---- The course: sections, each with read steps and exercises.
  const S = (id, title, intro, steps) => ({ id, title, intro, steps });
  const read = (id, title, body) => ({ id, title, body, kind: "read" });
  const ex = (id, title, body, task, start, sol, hint, o) => Object.assign({ id, title, body, task, start, sol, hint, kind: "ex" }, o || {});

  const COURSE = [
    S("tables", "Tables and columns", "What a database is and how to look at a table.", [
      read("what", "What is a database?", `<p>A <b>database</b> keeps information in <b>tables</b>. A table is a grid: each <b>column</b> is one kind of fact (a title, a price) and each <b>row</b> is one thing (one book).</p>
        <p><b>SQL</b> is the language you use to ask a database questions. This course uses a small library with four tables. Open the <b>Database</b> tab on the right to look at them: <code>author</code>, <code>book</code>, <code>member</code> and <code>loan</code>.</p>
        <p>Click <b>Next</b> when you are ready for the first query.</p>`),
      ex("all", "Read a whole table", `<p>The word <code>SELECT</code> says what to show, <code>FROM</code> says which table. The star <code>*</code> means "every column".</p><pre><code>SELECT *\nFROM author;</code></pre><p>Run it with the <b>Run</b> button, then look at the result.</p>`,
        `Show every column and every row of the <code>book</code> table.`, "", "SELECT * FROM book", `Use SELECT * FROM and the table name.`),
      ex("cols", "Choose columns", `<p>Instead of <code>*</code> you can list the columns you want, separated by commas.</p><pre><code>SELECT name, country\nFROM author;</code></pre>`,
        `Show only the <code>title</code> and the <code>price</code> of every book.`, "", "SELECT title, price FROM book", `SELECT title, price FROM ...`)
    ]),
    S("filter", "Filtering and sorting", "Keep only the rows you need, and put them in order.", [
      ex("where", "WHERE", `<p><code>WHERE</code> keeps only the rows that pass a test. Text goes in single quotes, numbers do not.</p><pre><code>SELECT name FROM author\nWHERE country = 'UK';</code></pre><p>You can compare with <code>=</code>, <code>&lt;&gt;</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> and <code>&gt;=</code>.</p>`,
        `Show the <code>title</code> of books that cost less than 40.`, "", "SELECT title FROM book WHERE price < 40", `WHERE price < 40`),
      ex("andor", "AND, OR, NOT", `<p>Join tests with <code>AND</code> (both true), <code>OR</code> (at least one true) and <code>NOT</code> (reverse).</p><pre><code>SELECT title FROM book\nWHERE genre = 'classic' AND year &lt; 1816;</code></pre>`,
        `Show the <code>title</code> of books whose genre is <code>'scifi'</code> and whose price is below 55.`, "", "SELECT title FROM book WHERE genre = 'scifi' AND price < 55", `Two tests joined by AND.`),
      ex("range", "BETWEEN and IN", `<p><code>BETWEEN a AND b</code> includes both ends. <code>IN (...)</code> checks a list.</p><pre><code>SELECT title FROM book\nWHERE genre IN ('scifi', 'fantasy');</code></pre>`,
        `Show the <code>title</code> and <code>year</code> of books published from 1900 to 1970, both years included.`, "", "SELECT title, year FROM book WHERE year BETWEEN 1900 AND 1970", `year BETWEEN 1900 AND 1970`),
      ex("like", "LIKE", `<p><code>LIKE</code> matches a pattern. <code>%</code> stands for any number of characters and <code>_</code> for exactly one.</p><pre><code>SELECT name FROM member\nWHERE name LIKE 'D%';</code></pre>`,
        `Show the <code>title</code> of books whose title starts with <code>The</code> followed by a space.`, "", "SELECT title FROM book WHERE title LIKE 'The %'", `LIKE 'The %'`),
      ex("null", "Empty values: NULL", `<p>A missing value is <code>NULL</code>. It is not zero and not an empty text. You cannot test it with <code>=</code>. Use <code>IS NULL</code> or <code>IS NOT NULL</code>.</p><pre><code>SELECT title FROM book\nWHERE author_id IS NULL;</code></pre>`,
        `Show the <code>title</code> of books that have no <code>price</code> yet.`, "", "SELECT title FROM book WHERE price IS NULL", `price IS NULL`),
      ex("order", "ORDER BY and LIMIT", `<p><code>ORDER BY</code> sorts, <code>ASC</code> is smallest first (the default) and <code>DESC</code> is largest first. <code>LIMIT n</code> keeps only the first n rows.</p><pre><code>SELECT name FROM author\nORDER BY name\nLIMIT 2;</code></pre>`,
        `Show the <code>title</code> and <code>price</code> of the 3 most expensive books, the most expensive first.`, "", "SELECT title, price FROM book ORDER BY price DESC LIMIT 3", `ORDER BY price DESC, then LIMIT 3.`, { ordered: true })
    ]),
    S("join", "Several tables: JOIN", "Information is split between tables. A join puts it back together.", [
      read("why", "Why more than one table?", `<p>The book table stores only <code>author_id</code>, a number. The author's name lives once in the <code>author</code> table. This avoids typing the same name on many rows.</p>
        <p>A column that points to a row in another table is a <b>foreign key</b>. <code>book.author_id</code> points to <code>author.id</code>. A <b>JOIN</b> follows that pointer:</p>
        <pre><code>SELECT book.title, author.name\nFROM book\nJOIN author ON book.author_id = author.id;</code></pre>
        <p><code>ON</code> says which rows belong together. Try it in the editor on the right, then continue.</p>`),
      ex("join1", "INNER JOIN", `<p>When a column name exists in two tables, put the table name before it: <code>book.id</code>, <code>author.id</code>.</p>`,
        `Show every book <code>title</code> together with its author's <code>name</code>.`, "SELECT \nFROM book\nJOIN author ON ", "SELECT book.title, author.name FROM book JOIN author ON book.author_id = author.id", `Join book and author with ON book.author_id = author.id.`),
      ex("alias", "Short names (aliases)", `<p>Give a table a short name after it, and use it everywhere in the query.</p><pre><code>SELECT b.title, a.name\nFROM book AS b\nJOIN author AS a ON a.id = b.author_id;</code></pre>`,
        `Show the <code>title</code> of books written by authors from <code>'UK'</code>.`, "", "SELECT b.title FROM book b JOIN author a ON a.id = b.author_id WHERE a.country = 'UK'", `After the join, add WHERE a.country = 'UK'.`),
      ex("left", "LEFT JOIN", `<p>An inner join drops rows without a match. A <b>LEFT JOIN</b> keeps every row of the left table and fills the missing side with <code>NULL</code>.</p>`,
        `Show every book <code>title</code> with its author <code>name</code>, including books that have no author.`, "", "SELECT b.title, a.name FROM book b LEFT JOIN author a ON a.id = b.author_id", `Use LEFT JOIN with book on the left.`),
      ex("three", "Three tables", `<p>Add one more JOIN for every extra table. The <code>loan</code> table links members to books.</p>`,
        `Show the member <code>name</code> and the book <code>title</code> for every loan.`, "", "SELECT m.name, b.title FROM loan l JOIN member m ON m.id = l.member_id JOIN book b ON b.id = l.book_id", `loan joins member on member_id, and book on book_id.`)
    ]),
    S("group", "Counting and grouping", "Turn many rows into one number, or one number per group.", [
      ex("agg", "COUNT, SUM, AVG", `<p>Aggregate functions turn many rows into one value: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>. They ignore <code>NULL</code> values, except <code>COUNT(*)</code> which counts rows.</p><pre><code>SELECT COUNT(*), AVG(price)\nFROM book;</code></pre>`,
        `Show the average <code>price</code> of all books, and nothing else.`, "", "SELECT AVG(price) FROM book", `SELECT AVG(price) FROM book`),
      ex("group1", "GROUP BY", `<p><code>GROUP BY</code> makes one result row for each different value. You may select the grouped column and aggregates.</p><pre><code>SELECT country, COUNT(*) AS authors\nFROM author\nGROUP BY country;</code></pre>`,
        `For each <code>genre</code>, show the genre and how many books it has.`, "", "SELECT genre, COUNT(*) FROM book GROUP BY genre", `SELECT genre, COUNT(*) ... GROUP BY genre`),
      ex("having", "HAVING", `<p><code>WHERE</code> filters rows <i>before</i> grouping. <code>HAVING</code> filters the groups <i>after</i>.</p><pre><code>SELECT country, COUNT(*)\nFROM author\nGROUP BY country\nHAVING COUNT(*) &gt; 1;</code></pre>`,
        `Show the genres that have more than one book, with the number of books.`, "", "SELECT genre, COUNT(*) FROM book GROUP BY genre HAVING COUNT(*) > 1", `Add HAVING COUNT(*) > 1 after GROUP BY.`),
      ex("joingroup", "Join, then group", `<p>You can group the result of a join, for example to count related rows.</p>`,
        `Show each member <code>name</code> and how many loans they made. Members with no loans can be left out.`, "", "SELECT m.name, COUNT(*) FROM loan l JOIN member m ON m.id = l.member_id GROUP BY m.id, m.name", `Join loan and member, then GROUP BY the member.`)
    ]),
    S("sub", "Subqueries", "A query inside another query.", [
      ex("sub1", "A subquery gives a value", `<p>Put a query in parentheses and use its answer like a number.</p><pre><code>SELECT name FROM author\nWHERE id = (SELECT MAX(id) FROM author);</code></pre>`,
        `Show the <code>title</code> of books that cost more than the average price of all books.`, "", "SELECT title FROM book WHERE price > (SELECT AVG(price) FROM book)", `WHERE price > (SELECT AVG(price) FROM book)`),
      ex("sub2", "A subquery gives a list", `<p>A subquery can return a column of values to use with <code>IN</code> or <code>NOT IN</code>.</p><pre><code>SELECT name FROM member\nWHERE id IN (SELECT member_id FROM loan);</code></pre>`,
        `Show the <code>title</code> of books that were never borrowed (their id is not in <code>loan.book_id</code>).`, "", "SELECT title FROM book WHERE id NOT IN (SELECT book_id FROM loan)", `WHERE id NOT IN (SELECT book_id FROM loan)`)
    ]),
    S("sets", "Combining results", "Put the rows of two queries together.", [
      ex("union", "UNION", `<p><code>UNION</code> stacks the rows of two queries and removes duplicates. Both queries need the same number of columns. <code>UNION ALL</code> keeps duplicates.</p><pre><code>SELECT name FROM author\nUNION\nSELECT name FROM member;</code></pre>`,
        `Show one list of all different places: the <code>country</code> of authors together with the <code>city</code> of members.`, "", "SELECT country FROM author UNION SELECT city FROM member", `SELECT country FROM author UNION SELECT city FROM member`),
      ex("except", "EXCEPT and INTERSECT", `<p><code>EXCEPT</code> keeps rows of the first query that are missing from the second. <code>INTERSECT</code> keeps rows that appear in both.</p>`,
        `Show the <code>id</code> of books that were never loaned, using <code>EXCEPT</code>: all book ids except the ones in <code>loan.book_id</code>.`, "", "SELECT id FROM book EXCEPT SELECT book_id FROM loan", `SELECT id FROM book EXCEPT SELECT book_id FROM loan`)
    ]),
    S("change", "Changing data", "Add, change and remove rows, and create tables.", [
      read("safe", "Safe to experiment", `<p>Until now you only read data. Now you will change it. The database is rebuilt every time you press Run, so you can never break the lesson. The <b>Database</b> tab shows the tables after your change.</p>`),
      ex("insert", "INSERT", `<p><code>INSERT INTO</code> adds a row. List the values in the order of the columns.</p><pre><code>INSERT INTO author VALUES (7, 'Jorge Borges', 'Argentina');</code></pre>`,
        `Add a new member with id <code>5</code>, name <code>'Maya'</code> and city <code>'Haifa'</code>.`, "", "INSERT INTO member VALUES (5, 'Maya', 'Haifa')", `INSERT INTO member VALUES (5, 'Maya', 'Haifa')`, { verify: "SELECT * FROM member" }),
      ex("update", "UPDATE", `<p><code>UPDATE</code> changes existing rows. Always add <code>WHERE</code>, or every row changes.</p><pre><code>UPDATE member SET city = 'Haifa'\nWHERE id = 4;</code></pre>`,
        `Raise the <code>price</code> of every <code>'scifi'</code> book by 10.`, "", "UPDATE book SET price = price + 10 WHERE genre = 'scifi'", `UPDATE book SET price = price + 10 WHERE ...`, { verify: "SELECT id, price FROM book" }),
      ex("delete", "DELETE", `<p><code>DELETE FROM</code> removes rows. Again, without <code>WHERE</code> it removes all of them.</p>`,
        `Delete the loans made on or before day <code>2</code>.`, "", "DELETE FROM loan WHERE day <= 2", `DELETE FROM loan WHERE day <= 2`, { verify: "SELECT * FROM loan" }),
      ex("create", "CREATE TABLE", `<p><code>CREATE TABLE</code> makes a new table. Name each column and give it a type: <code>INTEGER</code>, <code>REAL</code> (decimal numbers) or <code>TEXT</code>.</p><pre><code>CREATE TABLE shelf (id INTEGER, room TEXT);</code></pre>`,
        `Create a table <code>review</code> with the columns <code>id</code> (INTEGER), <code>book_id</code> (INTEGER) and <code>stars</code> (INTEGER), in this order.`, "", "CREATE TABLE review (id INTEGER, book_id INTEGER, stars INTEGER)", `CREATE TABLE review (id INTEGER, ...)`, { verify: "SELECT name, type FROM pragma_table_info('review') ORDER BY cid" })
    ])
  ];
  const STEPS = [];
  COURSE.forEach(sec => sec.steps.forEach(st => { st.sec = sec; STEPS.push(st); }));

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function store(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private mode */ } }

  function sqlColor(code) {
    const re = new RegExp("(--[^\\n]*)|('[^']*')|(\\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|LIKE|BETWEEN|IS|NULL|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|GROUP|BY|ORDER|ASC|DESC|HAVING|LIMIT|OFFSET|DISTINCT|CASE|WHEN|THEN|ELSE|END|UNION|ALL|INTERSECT|EXCEPT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|WITH)\\b)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*(?=\\())", "gi");
    let html = "", last = 0;
    code.replace(re, (m, com, str, kw, num, fn, at) => {
      html += esc(code.slice(last, at));
      html += `<span class="${com ? "hl-com" : str ? "hl-str" : kw ? "hl-kw" : num ? "hl-num" : "hl-fn"}">${esc(m)}</span>`;
      last = at + m.length;
      return m;
    });
    return html + esc(code.slice(last)) + "\n";
  }

  function render(main, opts) {
    const home = opts.home || "#/sql";
    const state = load();
    state.done = state.done || {};
    state.code = state.code || {};
    let pos = Math.min(Math.max(+state.pos || 0, 0), STEPS.length - 1);
    const start = (location.hash.split("/")[2] || "");
    if (start) { const i = STEPS.findIndex(s => s.id === start); if (i >= 0) pos = i; }
    let lastResult = null, hintOn = false, py = null, ns = null, busy = false, lastOk = false, tab = "results", dbData = null, dbTable = 0, aiOn = state.ac !== 0;

    main.innerHTML = `
      <div class="crumbs"><a href="${home}">Home</a> / SQL Course</div>
      <div class="sqc">
        <nav class="sqc-side" aria-label="Course contents">
          <p class="sqc-side-title">Course contents</p>
          <div class="sqc-bar"><span data-bar></span></div>
          <p class="sqc-count" data-count></p>
          <div class="sqc-toc-list" data-toclist></div>
        </nav>
        <section class="sqc-left" aria-label="Lesson">
          <div class="sqc-nav">
            <button class="sqc-ic" data-prev aria-label="Previous">&larr; Previous</button>
            <button class="sqc-ic" data-next aria-label="Next">Next &rarr;</button>
          </div>
          <div class="sqc-text" data-text></div>
        </section>
        <section class="sqc-right" aria-label="Editor">
          <div class="sqc-ed-head">
            <span class="sqc-tab on">Code editor</span>
            <label class="sqc-switch"><input type="checkbox" data-ac ${aiOn ? "checked" : ""}><span class="sqc-slider"></span> code auto-completion</label>
          </div>
          <div class="pg-code sqc-code"></div>
          <div class="dc-bar sqc-actions">
            <button class="btn" data-run>Run</button>
            <button class="btn ghost" data-submit>Submit</button>
            <button class="btn ghost" data-reset title="Back to the starting code">Reset</button>
            <span data-status>Shift+Enter runs the query</span>
          </div>
          <div class="sqc-tabs"><button class="sqc-tab on" data-tab="results">Query results</button><button class="sqc-tab" data-tab="db">Database</button></div>
          <div class="sqc-pane" data-pane></div>
        </section>
      </div>`;

    const $ = s => main.querySelector(s);
    const text = $("[data-text]"), pane = $("[data-pane]"), status = $("[data-status]");
    const ta = document.createElement("textarea");
    ta.className = "dc-editor"; ta.spellcheck = false; ta.autocapitalize = "off"; ta.autocomplete = "off";
    ta.setAttribute("aria-label", "SQL code");
    $(".sqc-code").appendChild(ta);
    if (window.NOTEBOOK && window.NOTEBOOK.attachHighlight) window.NOTEBOOK.attachHighlight(ta, { lines: true });
    const pre = ta.parentNode.querySelector(".hl"), ln = ta.parentNode.querySelector(".ln");
    ta._hl = () => { if (pre) pre.innerHTML = sqlColor(ta.value); if (ln) ln.textContent = ta.value.split("\n").map((_, i) => i + 1).join("\n"); };
    ta._acWords = ["author", "book", "member", "loan", "id", "name", "country", "title", "author_id", "genre", "year", "price", "pages", "city", "book_id", "member_id", "day"]
      .concat("SELECT FROM WHERE GROUP BY ORDER HAVING LIMIT JOIN LEFT INNER ON AS AND OR NOT IN IS NULL LIKE BETWEEN DISTINCT COUNT SUM AVG MIN MAX CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE UNION INTERSECT EXCEPT ASC DESC INTEGER TEXT REAL".split(" "));
    if (window.AUTOCOMPLETE) window.AUTOCOMPLETE.attach(ta, { isSql: () => true, enabled: () => aiOn });
    $("[data-ac]").onchange = e => { aiOn = e.target.checked; state.ac = aiOn ? 1 : 0; store(state); };

    const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(150, ta.scrollHeight + 2) + "px"; };
    const step = () => STEPS[pos];
    const saveCode = () => { state.code[step().id] = ta.value; store(state); };
    ta.addEventListener("input", () => { ta._hl(); fit(); saveCode(); });
    ta.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); return; }
      if (e.key === "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.defaultPrevented) {
        e.preventDefault();
        ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end");
        ta.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });

    function progress() {
      const n = STEPS.filter(s => state.done[s.id]).length;
      $("[data-bar]").style.width = (100 * n / STEPS.length) + "%";
      $("[data-count]").textContent = n + " of " + STEPS.length + " steps done";
    }
    function tocList() {
      $("[data-toclist]").innerHTML = COURSE.map(sec => `<h4>${esc(sec.title)}</h4>` + sec.steps.map(st => {
        const i = STEPS.indexOf(st);
        return `<button class="sqc-toc-item${i === pos ? " on" : ""}" data-go="${i}"><span class="${state.done[st.id] ? "ok" : ""}">${state.done[st.id] ? "&#10003;" : "&#9675;"}</span>${esc(st.title)}</button>`;
      }).join("")).join("");
      main.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { go(+b.dataset.go); });
      const on = main.querySelector(".sqc-toc-item.on"), box = $("[data-toclist]").closest(".sqc-side");
      if (on && box && (on.offsetTop < box.scrollTop || on.offsetTop + on.offsetHeight > box.scrollTop + box.clientHeight - 20)) box.scrollTop = Math.max(0, on.offsetTop - 120);
    }

    function showStep(msg) {
      const st = step();
      let h = `<p class="sqc-sec">${esc(st.sec.title)}</p><h2>${esc(st.title)}</h2>${st.body}`;
      if (st.kind === "ex") {
        h += `<h3>Exercise</h3><p class="sqc-task">${st.task}</p>
          <p><button class="btn ghost small" data-hint>Hint</button> <button class="btn ghost small" data-sol hidden>Show the answer</button></p>
          <div class="sqc-hint" data-hintbox hidden></div>`;
      }
      h += `<div class="sqc-msg" data-msg ${msg ? "" : "hidden"}>${msg || ""}</div>`;
      if (st.kind === "read") h += `<p><button class="btn" data-continue>Next</button></p>`;
      else if (state.done[st.id]) h += `<p><button class="btn" data-continue>Next exercise</button></p>`;
      if (pos === STEPS.length - 1 && state.done[st.id]) h += `<p class="sqc-end"><b>Course complete.</b> Try your own queries in the <a href="#/playground/sql">Playground</a>.</p>`;
      text.innerHTML = h;
      text.scrollTop = 0;
      if (st.kind === "ex" && hintOn) {
        const box = text.querySelector("[data-hintbox]"); box.hidden = false; box.innerHTML = esc(st.hint);
        text.querySelector("[data-sol]").hidden = false; text.querySelector("[data-hint]").hidden = true;
      }
      const c = text.querySelector("[data-continue]"); if (c) c.onclick = () => { if (st.kind === "read") { state.done[st.id] = 1; store(state); } go(Math.min(pos + 1, STEPS.length - 1)); };
      const hb = text.querySelector("[data-hint]");
      if (hb) hb.onclick = () => {
        hintOn = true; const box = text.querySelector("[data-hintbox]"); box.hidden = false; box.innerHTML = esc(st.hint);
        text.querySelector("[data-sol]").hidden = false; hb.hidden = true;
      };
      const sb = text.querySelector("[data-sol]");
      if (sb) sb.onclick = () => { const box = text.querySelector("[data-hintbox]"); box.innerHTML = `<pre><code>${esc(st.sol)}</code></pre>`; sb.hidden = true; };
      progress(); tocList();
      $(".sqc-actions").hidden = st.kind !== "ex";
      $("[data-submit]").hidden = st.kind !== "ex";
    }

    function go(i) {
      pos = i; state.pos = i; store(state);
      history.replaceState(null, "", "#/sqlcourse/" + step().id);
      const st = step();
      ta.value = state.code[st.id] != null ? state.code[st.id] : (st.start || "");
      ta._hl(); fit();
      pane.innerHTML = ""; lastResult = null; hintOn = false; tab = "results"; setTab();
      status.textContent = "Shift+Enter runs the query";
      showStep();
      ensure().then(async () => {
        if (!busy) await py.runPythonAsync("_fresh()", { globals: ns });
        dumpDb(); showEmpty();
      }).catch(e => { status.textContent = "Could not start SQL. Reload the page and try again."; });
    }
    function showEmpty() { if (tab === "results" && !pane.childElementCount) pane.innerHTML = `<p class="sqc-empty">Press <b>Run</b> to see the result here.</p>`; }

    async function ensure() {
      py = await window.NOTEBOOK.loadPython();
      if (!ns) { ns = py.globals.get("dict")(); await py.runPythonAsync(SETUP, { globals: ns }); await py.runPythonAsync("_fresh()", { globals: ns }); }
    }
    async function call(expr) { const r = await py.runPythonAsync(expr, { globals: ns }); return JSON.parse(r); }
    async function dumpDb() { dbData = await call("_sc_dump()"); if (tab === "db") paintDb(); }

    function setTab() {
      main.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
    }
    main.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
      tab = b.dataset.tab; setTab();
      if (tab === "db") paintDb(); else paintResult();
    });
        function paintResult() {
      pane.innerHTML = "";
      if (!lastResult) return showEmpty();
      if (lastResult.error) { pane.innerHTML = `<div class="sqc-err"><b>SQL error</b><pre>${esc(lastResult.error)}</pre></div>`; return; }
      if (lastResult.done != null) { pane.innerHTML = `<p class="sqc-ok">Done. ${lastResult.done} row(s) changed. Open the <b>Database</b> tab to see the tables.</p>`; return; }
      window.NOTEBOOK.renderQueryTable(pane, lastResult);
    }
    function paintDb() {
      pane.innerHTML = "";
      if (!dbData) { pane.innerHTML = `<p class="sqc-empty">Loading the tables...</p>`; return; }
      if (dbTable >= dbData.length) dbTable = 0;
      const tabs = document.createElement("div"); tabs.className = "sqc-dbtabs";
      dbData.forEach((t, i) => {
        const b = document.createElement("button"); b.className = "sqc-dbtab" + (i === dbTable ? " on" : ""); b.textContent = t.name;
        b.onclick = () => { dbTable = i; paintDb(); };
        tabs.appendChild(b);
      });
      pane.appendChild(tabs);
      const box = document.createElement("div"); pane.appendChild(box);
      window.NOTEBOOK.renderQueryTable(box, dbData[dbTable]);
    }

    async function run() {
      if (busy) return null;
      busy = true;
      $("[data-run]").disabled = true; $("[data-submit]").disabled = true;
      status.textContent = py ? "Running..." : "Starting SQL in your browser (a few seconds the first time)...";
      try {
        await ensure();
        lastResult = await call("_sc_run(" + JSON.stringify(ta.value) + ")");
        status.textContent = lastResult.error ? "Error" : "Done";
        await dumpDb();
        if (tab === "db" && !lastResult.error && lastResult.done != null) paintDb();
        else if (tab === "results") paintResult();
        else if (lastResult.error) { tab = "results"; setTab(); paintResult(); }
        return lastResult;
      } catch (e) {
        status.textContent = "Error";
        pane.innerHTML = `<div class="sqc-err"><b>Could not run</b><pre>${esc(e && e.message || e)}</pre></div>`;
        return null;
      } finally {
        busy = false; $("[data-run]").disabled = false; $("[data-submit]").disabled = false;
      }
    }
    async function submit() {
      const st = step();
      if (!ta.value.trim()) { status.textContent = "Write a query first"; return; }
      const r = await run();
      if (!r) return;
      if (r.error) { showStep(`<span class="bad">Not yet.</span> The query has an error. Read the message under the editor and try again.`); return; }
      busy = true;
      try {
        const res = await call(`_sc_check(${JSON.stringify(ta.value)}, ${JSON.stringify(st.sol)}, ${st.ordered ? "True" : "False"}, ${JSON.stringify(st.verify || "")})`);
        if (res.ok) {
          state.done[st.id] = 1; store(state);
          showStep(`<span class="good">Correct!</span> Your query gives the expected result.`);
          const c = text.querySelector("[data-continue]"); if (c) c.focus();
        } else showStep(`<span class="bad">Not yet.</span> ${esc(res.msg)}`);
      } catch (e) {
        showStep(`<span class="bad">Could not check:</span> ${esc(e && e.message || e)}`);
      } finally { busy = false; }
    }
    $("[data-run]").onclick = run;
    $("[data-submit]").onclick = submit;
    $("[data-reset]").onclick = () => { ta.value = step().start || ""; ta._hl(); fit(); saveCode(); ta.focus(); };
    $("[data-prev]").onclick = () => go(Math.max(0, pos - 1));
    $("[data-next]").onclick = () => go(Math.min(STEPS.length - 1, pos + 1));
    go(pos);
  }

  window.SQLCOURSE = { render, count: () => STEPS.length, steps: STEPS.map(s => ({ id: s.id, kind: s.kind, sol: s.sol })) };
})();
