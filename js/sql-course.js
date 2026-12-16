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

  const MORE = window.SQLCOURSE_MORE || { schemas: {}, sections: [] };
  const SCHEMAS = Object.assign({ library: SCHEMA }, MORE.schemas);

  const SETUP = `
import sqlite3, json
SCHEMAS = ${JSON.stringify(SCHEMAS)}
CUR = "library"
db = None
def _fresh(name=None):
    global db, CUR
    if name: CUR = name
    db = sqlite3.connect(":memory:")
    db.executescript(SCHEMAS[CUR])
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
def _sc_check(user, sol, ordered, verify, name="library"):
    def get(q):
        d = sqlite3.connect(":memory:"); d.executescript(SCHEMAS[name])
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
    S("tables", "A little bit on databases", "What a database is and how to look at a table.", [
      "Introduction",
      read("what", "What is a database?", `<p>A <b>database</b> keeps information in <b>tables</b>. A table is a grid: each <b>column</b> is one kind of fact (a title, a price) and each <b>row</b> is one thing (one book).</p>
        <p><b>SQL</b> is the language you use to ask a database questions. This course uses a small library with four tables. Open the <b>Database</b> tab on the right to look at them: <code>author</code>, <code>book</code>, <code>member</code> and <code>loan</code>.</p>
        <p>Click <b>Next</b> when you are ready for the first query.</p>`),
      read("keys", "Keys and links between tables", `<p>Every table has a column that tells rows apart, usually <code>id</code>. It is the <b>primary key</b>. A column that holds the <code>id</code> of a row in another table is a <b>foreign key</b>: <code>book.author_id</code> points to <code>author.id</code>, and <code>loan</code> links members to books.</p>
        <p>Look at the four tables in the <b>Database</b> tab and find these links. One book (<i>Untitled draft</i>) has no author: its <code>author_id</code> is <code>NULL</code>, an empty value.</p>`)
    ]),
    S("filter", "Selecting from one table", "Choose columns, keep the rows you need, and put them in order.", [
      "See the whole table",
      ex("all", "Read a whole table", `<p>The word <code>SELECT</code> says what to show, <code>FROM</code> says which table. The star <code>*</code> means "every column".</p><pre><code>SELECT *\nFROM author;</code></pre><p>Run it with the <b>Run</b> button, then look at the result.</p>`,
        `Show every column and every row of the <code>book</code> table.`, "", "SELECT * FROM book", `Use SELECT * FROM and the table name.`),
      ex("all2", "Another table", `<p>Only the table name changes. Look at the <b>Database</b> tab if you forget a name.</p>`,
        `Show everything in the <code>member</code> table.`, "", "SELECT * FROM member", `SELECT * FROM member`),
      "Select some columns",
      ex("cols", "Choose columns", `<p>Instead of <code>*</code> you can list the columns you want, separated by commas.</p><pre><code>SELECT name, country\nFROM author;</code></pre>`,
        `Show only the <code>title</code> and the <code>price</code> of every book.`, "", "SELECT title, price FROM book", `SELECT title, price FROM ...`, { more: [{ task: `Show the <code>name</code> and the <code>country</code> of every author.`, sol: "SELECT name, country FROM author", hint: `SELECT name, country FROM ...` }, { task: `Show the <code>name</code> and the <code>city</code> of every member.`, sol: "SELECT name, city FROM member", hint: `SELECT name, city FROM ...` }, { task: `Show the <code>title</code>, the <code>genre</code> and the <code>year</code> of every book, in this order.`, sol: "SELECT title, genre, year FROM book", hint: `SELECT title, genre, year FROM ...` }] }),
      ex("alias1", "Rename a column", `<p><code>AS</code> gives a column a new name in the result.</p><pre><code>SELECT name AS author_name\nFROM author;</code></pre>`,
        `Show the book <code>title</code> as <code>name</code> and the <code>pages</code> as <code>length</code>.`, "", "SELECT title AS name, pages AS length FROM book", `title AS name, pages AS length`, { more: [{ task: `Show the member <code>name</code> as <code>member_name</code> and the <code>city</code> as <code>home</code>.`, sol: "SELECT name AS member_name, city AS home FROM member", hint: `name AS member_name, city AS home` }, { task: `Show the book <code>price</code> as <code>cost</code> and the <code>year</code> as <code>published</code>.`, sol: "SELECT price AS cost, year AS published FROM book", hint: `price AS cost, year AS published` }, { task: `Show the author <code>name</code> as <code>writer</code> and the <code>country</code> as <code>origin</code>.`, sol: "SELECT name AS writer, country AS origin FROM author", hint: `name AS writer, country AS origin` }] }),
      ex("expr", "Calculate a new column", `<p>You can calculate with <code>+ - * /</code> inside <code>SELECT</code>.</p><pre><code>SELECT title, price * 2 AS double_price\nFROM book;</code></pre>`,
        `Show the <code>title</code> and the price with 17% tax, as a column named <code>with_tax</code> (<code>price * 1.17</code>).`, "", "SELECT title, price * 1.17 AS with_tax FROM book", `price * 1.17 AS with_tax`, { more: [{ task: `Show the <code>title</code> and the price with a 10% discount, as <code>discounted</code> (<code>price * 0.9</code>).`, sol: "SELECT title, price * 0.9 AS discounted FROM book", hint: `price * 0.9 AS discounted` }, { task: `Show the <code>title</code> and half of the <code>pages</code>, as <code>half_pages</code> (<code>pages / 2</code>).`, sol: "SELECT title, pages / 2 AS half_pages FROM book", hint: `pages / 2 AS half_pages` }, { task: `Show the <code>title</code> and the age of the book in 2025, as <code>age</code> (<code>2025 - year</code>).`, sol: "SELECT title, 2025 - year AS age FROM book", hint: `2025 - year AS age` }] }),
      ex("distinct", "Remove duplicates", `<p><code>DISTINCT</code> shows each different value only once.</p><pre><code>SELECT DISTINCT country\nFROM author;</code></pre>`,
        `Show every different <code>genre</code> once.`, "", "SELECT DISTINCT genre FROM book", `SELECT DISTINCT genre ...`, { more: [{ task: `Show every different <code>country</code> of the authors once.`, sol: "SELECT DISTINCT country FROM author", hint: `SELECT DISTINCT country ...` }, { task: `Show every different <code>city</code> of the members once.`, sol: "SELECT DISTINCT city FROM member", hint: `SELECT DISTINCT city ...` }, { task: `Show every different <code>year</code> in which books were published, once.`, sol: "SELECT DISTINCT year FROM book", hint: `SELECT DISTINCT year ...` }] }),
      "Filtering rows",
      ex("where", "WHERE", `<p><code>WHERE</code> keeps only the rows that pass a test. Text goes in single quotes, numbers do not.</p><pre><code>SELECT name FROM author\nWHERE country = 'UK';</code></pre><p>You can compare with <code>=</code>, <code>&lt;&gt;</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> and <code>&gt;=</code>.</p>`,
        `Show the <code>title</code> of books that cost less than 40.`, "", "SELECT title FROM book WHERE price < 40", `WHERE price < 40`),
      ex("text", "Compare text", `<p>Text must be written exactly, in single quotes.</p>`,
        `Show the <code>name</code> of authors from <code>'USA'</code>.`, "", "SELECT name FROM author WHERE country = 'USA'", `WHERE country = 'USA'`),
      ex("notequal", "Not equal", `<p>Use <code>&lt;&gt;</code> (or <code>!=</code>) for "is not".</p>`,
        `Show the <code>title</code> of books whose genre is not <code>'classic'</code>.`, "", "SELECT title FROM book WHERE genre <> 'classic'", `genre <> 'classic'`),
      ex("andor", "AND, OR, NOT", `<p>Join tests with <code>AND</code> (both true), <code>OR</code> (at least one true) and <code>NOT</code> (reverse).</p><pre><code>SELECT title FROM book\nWHERE genre = 'classic' AND year &lt; 1816;</code></pre>`,
        `Show the <code>title</code> of books whose genre is <code>'scifi'</code> and whose price is below 55.`, "", "SELECT title FROM book WHERE genre = 'scifi' AND price < 55", `Two tests joined by AND.`),
      ex("or", "OR", `<p>With <code>OR</code> a row passes when at least one test is true.</p>`,
        `Show the <code>title</code> of books that are <code>'fantasy'</code> or that have more than 600 pages.`, "", "SELECT title FROM book WHERE genre = 'fantasy' OR pages > 600", `genre = 'fantasy' OR pages > 600`),
      ex("range", "BETWEEN and IN", `<p><code>BETWEEN a AND b</code> includes both ends. <code>IN (...)</code> checks a list.</p><pre><code>SELECT title FROM book\nWHERE genre IN ('scifi', 'fantasy');</code></pre>`,
        `Show the <code>title</code> and <code>year</code> of books published from 1900 to 1970, both years included.`, "", "SELECT title, year FROM book WHERE year BETWEEN 1900 AND 1970", `year BETWEEN 1900 AND 1970`),
      ex("in", "IN a list", `<p>A list is shorter than many <code>OR</code>s.</p>`,
        `Show the <code>name</code> of members who live in <code>'Haifa'</code> or <code>'Eilat'</code>, using <code>IN</code>.`, "", "SELECT name FROM member WHERE city IN ('Haifa', 'Eilat')", `city IN ('Haifa', 'Eilat')`),
      ex("like", "LIKE", `<p><code>LIKE</code> matches a pattern. <code>%</code> stands for any number of characters and <code>_</code> for exactly one.</p><pre><code>SELECT name FROM member\nWHERE name LIKE 'D%';</code></pre>`,
        `Show the <code>title</code> of books whose title starts with <code>The</code> followed by a space.`, "", "SELECT title FROM book WHERE title LIKE 'The %'", `LIKE 'The %'`),
      ex("like2", "LIKE in the middle", `<p>Put <code>%</code> on both sides to look for a word anywhere.</p>`,
        `Show the <code>title</code> of books with the letters <code>an</code> anywhere in the title.`, "", "SELECT title FROM book WHERE title LIKE '%an%'", `LIKE '%an%'`),
      ex("null", "Empty values: NULL", `<p>A missing value is <code>NULL</code>. It is not zero and not an empty text. You cannot test it with <code>=</code>. Use <code>IS NULL</code> or <code>IS NOT NULL</code>.</p><pre><code>SELECT title FROM book\nWHERE author_id IS NULL;</code></pre>`,
        `Show the <code>title</code> of books that have no <code>price</code> yet.`, "", "SELECT title FROM book WHERE price IS NULL", `price IS NULL`),
      ex("notnull", "IS NOT NULL", `<p>Use <code>IS NOT NULL</code> to keep only rows that have a value.</p>`,
        `Show the <code>title</code> and <code>price</code> of books that do have a price.`, "", "SELECT title, price FROM book WHERE price IS NOT NULL", `price IS NOT NULL`),
      "Sorting and limiting",
      ex("order", "ORDER BY and LIMIT", `<p><code>ORDER BY</code> sorts, <code>ASC</code> is smallest first (the default) and <code>DESC</code> is largest first. <code>LIMIT n</code> keeps only the first n rows.</p><pre><code>SELECT name FROM author\nORDER BY name\nLIMIT 2;</code></pre>`,
        `Show the <code>title</code> and <code>price</code> of the 3 most expensive books, the most expensive first.`, "", "SELECT title, price FROM book ORDER BY price DESC LIMIT 3", `ORDER BY price DESC, then LIMIT 3.`, { ordered: true }),
      ex("order2", "Sort by two columns", `<p>List several columns after <code>ORDER BY</code>. The second one breaks ties of the first.</p><pre><code>ORDER BY genre, price DESC</code></pre>`,
        `Show the <code>genre</code>, <code>title</code> and <code>price</code> of all books with a price, sorted by genre (A to Z) and inside a genre by price, highest first.`, "", "SELECT genre, title, price FROM book WHERE price IS NOT NULL ORDER BY genre, price DESC", `WHERE price IS NOT NULL ORDER BY genre, price DESC`, { ordered: true }),
      ex("offset", "Skip rows with OFFSET", `<p><code>OFFSET n</code> skips the first n rows. It is used with <code>LIMIT</code> to read a table page by page.</p>`,
        `Sort the books by <code>id</code>, skip the first 3 and show the next 4 (<code>id</code> and <code>title</code>).`, "", "SELECT id, title FROM book ORDER BY id LIMIT 4 OFFSET 3", `ORDER BY id LIMIT 4 OFFSET 3`, { ordered: true }),
      "Functions and CASE",
      ex("textfn", "Text functions", `<p>Functions change a value. <code>UPPER</code>, <code>LOWER</code> and <code>LENGTH</code> work on text. Join texts with <code>||</code>.</p><pre><code>SELECT UPPER(name) FROM author;</code></pre>`,
        `Show every author <code>name</code> in capital letters and the number of letters in it (<code>LENGTH</code>).`, "", "SELECT UPPER(name), LENGTH(name) FROM author", `SELECT UPPER(name), LENGTH(name) FROM author`),
      ex("concat", "Join texts", `<p><code>||</code> glues texts together.</p><pre><code>SELECT name || ' lives in ' || city FROM member;</code></pre>`,
        `Show one column with the author name, then a space, then the country in brackets, for example <code>George Orwell (UK)</code>.`, "", "SELECT name || ' (' || country || ')' FROM author", `name || ' (' || country || ')'`),
      ex("coalesce", "Replace NULL with COALESCE", `<p><code>COALESCE(a, b)</code> gives <code>a</code>, or <code>b</code> when <code>a</code> is <code>NULL</code>.</p>`,
        `Show the <code>title</code> and the <code>price</code> of every book, with <code>0</code> instead of an empty price.`, "", "SELECT title, COALESCE(price, 0) FROM book", `COALESCE(price, 0)`),
      ex("round", "ROUND", `<p><code>ROUND(x, n)</code> rounds to n decimals.</p>`,
        `Show the <code>title</code> and the price with 17% tax, rounded to 1 decimal place (<code>ROUND(price * 1.17, 1)</code>).`, "", "SELECT title, ROUND(price * 1.17, 1) FROM book", `ROUND(price * 1.17, 1)`),
      ex("case", "CASE", `<p><code>CASE</code> is an if-else inside a query.</p><pre><code>SELECT title,\n  CASE WHEN pages &gt; 400 THEN 'long' ELSE 'short' END AS size\nFROM book;</code></pre>`,
        `Show the <code>title</code> and a column <code>level</code> that says <code>'expensive'</code> when the price is 50 or more, and <code>'cheap'</code> otherwise.`, "", "SELECT title, CASE WHEN price >= 50 THEN 'expensive' ELSE 'cheap' END AS level FROM book", `CASE WHEN price >= 50 THEN 'expensive' ELSE 'cheap' END AS level`)
    ]),
    S("join", "Querying more than one table", "Information is split between tables. A join puts it back together.", [
      "Inner joins",
      read("why", "Why more than one table?", `<p>The book table stores only <code>author_id</code>, a number. The author's name lives once in the <code>author</code> table. This avoids typing the same name on many rows.</p>
        <p>A column that points to a row in another table is a <b>foreign key</b>. <code>book.author_id</code> points to <code>author.id</code>. A <b>JOIN</b> follows that pointer:</p>
        <pre><code>SELECT book.title, author.name\nFROM book\nJOIN author ON book.author_id = author.id;</code></pre>
        <p><code>ON</code> says which rows belong together. Try it in the editor on the right, then continue.</p>`),
      ex("join1", "INNER JOIN", `<p>When a column name exists in two tables, put the table name before it: <code>book.id</code>, <code>author.id</code>.</p>`,
        `Show every book <code>title</code> together with its author's <code>name</code>.`, "SELECT \nFROM book\nJOIN author ON ", "SELECT book.title, author.name FROM book JOIN author ON book.author_id = author.id", `Join book and author with ON book.author_id = author.id.`),
      ex("alias", "Short names (aliases)", `<p>Give a table a short name after it, and use it everywhere in the query.</p><pre><code>SELECT b.title, a.name\nFROM book AS b\nJOIN author AS a ON a.id = b.author_id;</code></pre>`,
        `Show the <code>title</code> of books written by authors from <code>'UK'</code>.`, "", "SELECT b.title FROM book b JOIN author a ON a.id = b.author_id WHERE a.country = 'UK'", `After the join, add WHERE a.country = 'UK'.`),
      ex("joinorder", "Join, filter and sort", `<p>A join is just the <code>FROM</code> part. <code>WHERE</code> and <code>ORDER BY</code> work as before.</p>`,
        `Show the author <code>name</code> and book <code>title</code> of books that cost more than 40, sorted by price, highest first.`, "", "SELECT a.name, b.title FROM book b JOIN author a ON a.id = b.author_id WHERE b.price > 40 ORDER BY b.price DESC", `Join, WHERE b.price > 40, ORDER BY b.price DESC`, { ordered: true }),
      ex("three", "Three tables", `<p>Add one more JOIN for every extra table. The <code>loan</code> table links members to books.</p>`,
        `Show the member <code>name</code> and the book <code>title</code> for every loan.`, "", "SELECT m.name, b.title FROM loan l JOIN member m ON m.id = l.member_id JOIN book b ON b.id = l.book_id", `loan joins member on member_id, and book on book_id.`),
      ex("four", "Four tables", `<p>You can chain as many joins as you need.</p>`,
        `Show the member <code>name</code>, the book <code>title</code> and the author <code>name</code> for every loan.`, "", "SELECT m.name, b.title, a.name FROM loan l JOIN member m ON m.id = l.member_id JOIN book b ON b.id = l.book_id JOIN author a ON a.id = b.author_id", `loan to member, book, then book to author.`),
      "Outer joins",
      ex("left", "LEFT JOIN", `<p>An inner join drops rows without a match. A <b>LEFT JOIN</b> keeps every row of the left table and fills the missing side with <code>NULL</code>.</p>`,
        `Show every book <code>title</code> with its author <code>name</code>, including books that have no author.`, "", "SELECT b.title, a.name FROM book b LEFT JOIN author a ON a.id = b.author_id", `Use LEFT JOIN with book on the left.`),
      ex("leftnull", "Find rows without a match", `<p>After a <code>LEFT JOIN</code>, a row with <code>NULL</code> on the right had no match. Test it with <code>IS NULL</code>.</p>`,
        `Show the <code>title</code> of books that were never loaned. Use a LEFT JOIN with <code>loan</code>.`, "", "SELECT b.title FROM book b LEFT JOIN loan l ON l.book_id = b.id WHERE l.id IS NULL", `LEFT JOIN loan, then WHERE l.id IS NULL`),
      ex("leftnull2", "Members without loans", `<p>Put the table you want to keep on the left.</p>`,
        `Show the <code>name</code> of members who never borrowed a book (they have no rows in the <code>loan</code> table).`, "", "SELECT m.name FROM member m LEFT JOIN loan l ON l.member_id = m.id WHERE l.id IS NULL", `member LEFT JOIN loan, WHERE l.id IS NULL`),
      "Other joins",
      ex("cross", "CROSS JOIN: every pair", `<p><code>CROSS JOIN</code> pairs every row of one table with every row of the other. It has no <code>ON</code>.</p>`,
        `Show every combination of a member <code>name</code> and an author <code>country</code>, only for members who live in <code>'Eilat'</code> and authors whose country is <code>'Italy'</code> or <code>'Russia'</code>.`, "", "SELECT m.name, a.country FROM member m CROSS JOIN author a WHERE m.city = 'Eilat' AND a.country IN ('Italy', 'Russia')", `member CROSS JOIN author, then WHERE ...`),
      ex("selfjoin", "Join a table to itself", `<p>Use two different aliases for the same table to compare its rows.</p><pre><code>FROM member a JOIN member b ON a.city = b.city</code></pre>`,
        `Show pairs of different members who live in the same city: the two names (<code>a.name</code>, <code>b.name</code>), each pair once (<code>a.id &lt; b.id</code>).`, "", "SELECT a.name, b.name FROM member a JOIN member b ON a.city = b.city AND a.id < b.id", `JOIN member b ON a.city = b.city AND a.id < b.id`)
    ]),
    S("group", "Aggregation and grouping", "Turn many rows into one number, or one number per group.", [
      "Aggregate functions",
      ex("agg", "COUNT, SUM, AVG", `<p>Aggregate functions turn many rows into one value: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>. They ignore <code>NULL</code> values, except <code>COUNT(*)</code> which counts rows.</p><pre><code>SELECT COUNT(*), AVG(price)\nFROM book;</code></pre>`,
        `Show the average <code>price</code> of all books, and nothing else.`, "", "SELECT AVG(price) FROM book", `SELECT AVG(price) FROM book`),
      ex("minmax", "MIN and MAX", `<p><code>MIN</code> and <code>MAX</code> find the smallest and the largest value.</p>`,
        `Show the oldest and the newest <code>year</code> of the books, in this order.`, "", "SELECT MIN(year), MAX(year) FROM book", `SELECT MIN(year), MAX(year) FROM book`),
      ex("countcol", "COUNT(*) and COUNT(column)", `<p><code>COUNT(*)</code> counts rows. <code>COUNT(column)</code> counts only rows where the column is not <code>NULL</code>.</p>`,
        `Show the number of books and the number of books that have a price, in this order.`, "", "SELECT COUNT(*), COUNT(price) FROM book", `SELECT COUNT(*), COUNT(price) FROM book`),
      ex("sum", "SUM with a filter", `<p>Add <code>WHERE</code> before the aggregate is calculated.</p>`,
        `Show the total number of <code>pages</code> of all <code>'classic'</code> books.`, "", "SELECT SUM(pages) FROM book WHERE genre = 'classic'", `SUM(pages) ... WHERE genre = 'classic'`),
      "Grouping",
      ex("group1", "GROUP BY", `<p><code>GROUP BY</code> makes one result row for each different value. You may select the grouped column and aggregates.</p><pre><code>SELECT country, COUNT(*) AS authors\nFROM author\nGROUP BY country;</code></pre>`,
        `For each <code>genre</code>, show the genre and how many books it has.`, "", "SELECT genre, COUNT(*) FROM book GROUP BY genre", `SELECT genre, COUNT(*) ... GROUP BY genre`),
      ex("group2", "Several aggregates", `<p>Calculate as many aggregates per group as you need.</p>`,
        `For each <code>genre</code>, show the genre, the lowest price and the highest price.`, "", "SELECT genre, MIN(price), MAX(price) FROM book GROUP BY genre", `MIN(price), MAX(price) ... GROUP BY genre`),
      ex("group3", "Group and sort", `<p>Put <code>ORDER BY</code> after <code>GROUP BY</code>. You can sort by an aggregate.</p>`,
        `For each <code>genre</code>, show the genre and the total <code>pages</code>, with the biggest total first.`, "", "SELECT genre, SUM(pages) FROM book GROUP BY genre ORDER BY SUM(pages) DESC", `ORDER BY SUM(pages) DESC`, { ordered: true }),
      ex("group4", "Two grouping columns", `<p>List both columns in <code>GROUP BY</code>. Each different pair is one group.</p>`,
        `For each pair of <code>genre</code> and <code>author_id</code>, show the genre, the author id and the number of books. Skip books without an author.`, "", "SELECT genre, author_id, COUNT(*) FROM book WHERE author_id IS NOT NULL GROUP BY genre, author_id", `WHERE author_id IS NOT NULL ... GROUP BY genre, author_id`),
      "Filtering groups",
      ex("having", "HAVING", `<p><code>WHERE</code> filters rows <i>before</i> grouping. <code>HAVING</code> filters the groups <i>after</i>.</p><pre><code>SELECT country, COUNT(*)\nFROM author\nGROUP BY country\nHAVING COUNT(*) &gt; 1;</code></pre>`,
        `Show the genres that have more than one book, with the number of books.`, "", "SELECT genre, COUNT(*) FROM book GROUP BY genre HAVING COUNT(*) > 1", `Add HAVING COUNT(*) > 1 after GROUP BY.`),
      ex("having2", "WHERE and HAVING together", `<p>Use both: first <code>WHERE</code> removes rows, then groups are made, then <code>HAVING</code> removes groups.</p>`,
        `Looking only at books published after 1900, show each <code>genre</code> whose average price is above 40, with that average.`, "", "SELECT genre, AVG(price) FROM book WHERE year > 1900 GROUP BY genre HAVING AVG(price) > 40", `WHERE year > 1900 ... HAVING AVG(price) > 40`),
      "Grouping with joins",
      ex("joingroup", "Join, then group", `<p>You can group the result of a join, for example to count related rows.</p>`,
        `Show each member <code>name</code> and how many loans they made. Members with no loans can be left out.`, "", "SELECT m.name, COUNT(*) FROM loan l JOIN member m ON m.id = l.member_id GROUP BY m.id, m.name", `Join loan and member, then GROUP BY the member.`),
      ex("joingroup2", "Count with zero", `<p>To keep groups with no rows, use a <code>LEFT JOIN</code> and count a column of the right table: <code>COUNT(l.id)</code> gives 0 when there is no match.</p>`,
        `Show every member <code>name</code> with the number of loans, including members with 0 loans.`, "", "SELECT m.name, COUNT(l.id) FROM member m LEFT JOIN loan l ON l.member_id = m.id GROUP BY m.id, m.name", `member LEFT JOIN loan, COUNT(l.id)`),
      ex("joingroup3", "Total per author", `<p>Join first, then group by the author.</p>`,
        `Show each author <code>name</code> with the number of books they wrote, but only authors with at least 2 books.`, "", "SELECT a.name, COUNT(*) FROM author a JOIN book b ON b.author_id = a.id GROUP BY a.id, a.name HAVING COUNT(*) >= 2", `GROUP BY a.id, a.name HAVING COUNT(*) >= 2`)
    ]),
    S("sub", "Subqueries", "A query inside another query.", [
      "Very simple subqueries",
      ex("sub1", "A subquery gives a value", `<p>Put a query in parentheses and use its answer like a number.</p><pre><code>SELECT name FROM author\nWHERE id = (SELECT MAX(id) FROM author);</code></pre>`,
        `Show the <code>title</code> of books that cost more than the average price of all books.`, "", "SELECT title FROM book WHERE price > (SELECT AVG(price) FROM book)", `WHERE price > (SELECT AVG(price) FROM book)`),
      ex("sub1b", "Subquery with MAX", `<p>The inner query runs first and gives one value.</p>`,
        `Show the <code>title</code> of the book with the most <code>pages</code>.`, "", "SELECT title FROM book WHERE pages = (SELECT MAX(pages) FROM book)", `WHERE pages = (SELECT MAX(pages) FROM book)`),
      ex("sub1c", "Subquery for a name", `<p>The inner query can use another table.</p>`,
        `Show the <code>title</code> of books written by <code>'Frank Herbert'</code>, using a subquery to find his id.`, "", "SELECT title FROM book WHERE author_id = (SELECT id FROM author WHERE name = 'Frank Herbert')", `author_id = (SELECT id FROM author WHERE name = ...)`),
      "Subqueries with several results",
      ex("sub2", "NOT IN with a subquery", `<p>A subquery can return a column of values to use with <code>IN</code> or <code>NOT IN</code>.</p><pre><code>SELECT name FROM member\nWHERE id IN (SELECT member_id FROM loan);</code></pre>`,
        `Show the <code>title</code> of books that were never borrowed (their id is not in <code>loan.book_id</code>).`, "", "SELECT title FROM book WHERE id NOT IN (SELECT book_id FROM loan)", `WHERE id NOT IN (SELECT book_id FROM loan)`),
      ex("subin", "IN with a subquery", `<p>The list in <code>IN</code> can come from a query.</p>`,
        `Show the <code>name</code> of authors who wrote a book with more than 500 pages.`, "", "SELECT name FROM author WHERE id IN (SELECT author_id FROM book WHERE pages > 500)", `id IN (SELECT author_id FROM book WHERE pages > 500)`),
      ex("suball", "Bigger than all (ALL)", `<p>Some databases have <code>&gt; ALL (...)</code>. SQLite does not, but you get the same result by comparing with <code>MAX</code>: bigger than all values means bigger than the largest one.</p>`,
        `Show the <code>title</code> of books that cost more than every <code>'fantasy'</code> book.`, "", "SELECT title FROM book WHERE price > (SELECT MAX(price) FROM book WHERE genre = 'fantasy')", `price > (SELECT MAX(price) ... WHERE genre = 'fantasy')`),
      ex("subany", "Bigger than any (ANY)", `<p><code>&gt; ANY (...)</code> means bigger than at least one value, which is the same as bigger than the smallest one: compare with <code>MIN</code>.</p>`,
        `Show the <code>title</code> of books that are longer (<code>pages</code>) than at least one <code>'scifi'</code> book.`, "", "SELECT title FROM book WHERE pages > (SELECT MIN(pages) FROM book WHERE genre = 'scifi')", `pages > (SELECT MIN(pages) ... WHERE genre = 'scifi')`),
      "Correlated subqueries",
      ex("corr", "A subquery that uses the outer row", `<p>A <b>correlated</b> subquery refers to the row of the outer query, so it runs again for every row.</p><pre><code>SELECT title FROM book b\nWHERE price &gt; (SELECT AVG(price) FROM book WHERE genre = b.genre);</code></pre>`,
        `Show the <code>title</code> of books that cost more than the average price of their own genre.`, "SELECT title\nFROM book b\nWHERE ", "SELECT title FROM book b WHERE price > (SELECT AVG(price) FROM book WHERE genre = b.genre)", `Inside the subquery compare genre = b.genre.`),
      ex("exists", "EXISTS", `<p><code>EXISTS (subquery)</code> is true when the subquery returns at least one row.</p><pre><code>SELECT name FROM member m\nWHERE EXISTS (SELECT 1 FROM loan WHERE member_id = m.id);</code></pre>`,
        `Show the <code>name</code> of members who made at least one loan, using <code>EXISTS</code>.`, "", "SELECT name FROM member m WHERE EXISTS (SELECT 1 FROM loan WHERE member_id = m.id)", `WHERE EXISTS (SELECT 1 FROM loan WHERE member_id = m.id)`),
      ex("notexists", "NOT EXISTS", `<p><code>NOT EXISTS</code> finds rows with nothing related. It is safe even with <code>NULL</code> values.</p>`,
        `Show the <code>name</code> of members who never made a loan, using <code>NOT EXISTS</code>.`, "", "SELECT name FROM member m WHERE NOT EXISTS (SELECT 1 FROM loan WHERE member_id = m.id)", `WHERE NOT EXISTS (SELECT 1 FROM loan WHERE member_id = m.id)`),
      "Other subqueries",
      ex("subfrom", "A subquery in FROM", `<p>A subquery can act as a table. Give it a name.</p><pre><code>SELECT * FROM (SELECT genre, COUNT(*) AS n FROM book GROUP BY genre) AS t\nWHERE n &gt; 1;</code></pre>`,
        `First calculate the average price per <code>genre</code> (call it <code>avg_price</code>) in a subquery. Then show the genre and <code>avg_price</code> only for genres where it is above 40.`, "", "SELECT genre, avg_price FROM (SELECT genre, AVG(price) AS avg_price FROM book GROUP BY genre) AS t WHERE avg_price > 40", `SELECT genre, avg_price FROM (SELECT ...) AS t WHERE ...`),
      ex("subselect", "A subquery in SELECT", `<p>A subquery that gives one value can also be a column.</p>`,
        `Show each member <code>name</code> and the number of their loans as a column <code>loans</code>, using a subquery in <code>SELECT</code>.`, "", "SELECT name, (SELECT COUNT(*) FROM loan WHERE member_id = m.id) AS loans FROM member m", `(SELECT COUNT(*) FROM loan WHERE member_id = m.id) AS loans`)
    ]),
    S("sets", "Set operations", "Put the rows of two queries together, or compare them.", [
      "Combining queries",
      ex("union", "UNION", `<p><code>UNION</code> stacks the rows of two queries and removes duplicates. Both queries need the same number of columns. <code>UNION ALL</code> keeps duplicates.</p><pre><code>SELECT name FROM author\nUNION\nSELECT name FROM member;</code></pre>`,
        `Show one list of all different places: the <code>country</code> of authors together with the <code>city</code> of members.`, "", "SELECT country FROM author UNION SELECT city FROM member", `SELECT country FROM author UNION SELECT city FROM member`),
      ex("unionall", "UNION ALL", `<p><code>UNION ALL</code> is faster and keeps every row, also duplicates.</p>`,
        `Show the <code>country</code> of every author followed by the <code>city</code> of every member, keeping duplicates.`, "", "SELECT country FROM author UNION ALL SELECT city FROM member", `UNION ALL`),
      "Comparing queries",
      ex("except", "EXCEPT", `<p><code>EXCEPT</code> keeps rows of the first query that are missing from the second.</p>`,
        `Show the <code>id</code> of books that were never loaned, using <code>EXCEPT</code>: all book ids except the ones in <code>loan.book_id</code>.`, "", "SELECT id FROM book EXCEPT SELECT book_id FROM loan", `SELECT id FROM book EXCEPT SELECT book_id FROM loan`),
      ex("intersect", "INTERSECT", `<p><code>INTERSECT</code> keeps rows that appear in both queries.</p>`,
        `Show the <code>genre</code> values that have a book costing 50 or more <b>and</b> a book published before 1970 (they may be different books). Use <code>INTERSECT</code>.`, "", "SELECT genre FROM book WHERE price >= 50 INTERSECT SELECT genre FROM book WHERE year < 1970", `Two SELECTs joined by INTERSECT.`)
    ]),
    S("change", "Changing data", "Add, change and remove rows.", [
      "Introduction",
      read("safe", "Safe to experiment", `<p>Until now you only read data. Now you will change it. The database is rebuilt every time you press Run, so you can never break the lesson. The <b>Database</b> tab shows the tables after your change.</p>`),
      "INSERT",
      ex("insert", "INSERT", `<p><code>INSERT INTO</code> adds a row. List the values in the order of the columns.</p><pre><code>INSERT INTO author VALUES (7, 'Jorge Borges', 'Argentina');</code></pre>`,
        `Add a new member with id <code>5</code>, name <code>'Maya'</code> and city <code>'Haifa'</code>.`, "", "INSERT INTO member VALUES (5, 'Maya', 'Haifa')", `INSERT INTO member VALUES (5, 'Maya', 'Haifa')`, { verify: "SELECT * FROM member" }),
      ex("insert2", "Name the columns", `<p>You can name the columns, in any order. Columns you leave out become <code>NULL</code>.</p><pre><code>INSERT INTO author (name, id) VALUES ('X', 8);</code></pre>`,
        `Add a book with only these values: <code>id</code> 11, <code>title</code> <code>'Short stories'</code> and <code>genre</code> <code>'fiction'</code>. Name the columns.`, "", "INSERT INTO book (id, title, genre) VALUES (11, 'Short stories', 'fiction')", `INSERT INTO book (id, title, genre) VALUES (...)`, { verify: "SELECT * FROM book" }),
      ex("insert3", "Several rows at once", `<p>Put many value lists after <code>VALUES</code>, separated by commas.</p>`,
        `Add two authors in one statement: <code>(7, 'Jorge Borges', 'Argentina')</code> and <code>(8, 'Toni Morrison', 'USA')</code>.`, "", "INSERT INTO author VALUES (7, 'Jorge Borges', 'Argentina'), (8, 'Toni Morrison', 'USA')", `INSERT INTO author VALUES (...), (...)`, { verify: "SELECT * FROM author" }),
      ex("insert4", "INSERT from a query", `<p>Instead of <code>VALUES</code> you can use a <code>SELECT</code>. Its rows are inserted.</p>`,
        `Add every author from <code>'UK'</code> as a member: use <code>id + 10</code> as the member id, the author <code>name</code>, and the <code>country</code> as the city. Name the columns of <code>member</code>.`, "", "INSERT INTO member (id, name, city) SELECT id + 10, name, country FROM author WHERE country = 'UK'", `INSERT INTO member (id, name, city) SELECT ...`, { verify: "SELECT * FROM member" }),
      "UPDATE",
      ex("update", "UPDATE", `<p><code>UPDATE</code> changes existing rows. Always add <code>WHERE</code>, or every row changes.</p><pre><code>UPDATE member SET city = 'Haifa'\nWHERE id = 4;</code></pre>`,
        `Raise the <code>price</code> of every <code>'scifi'</code> book by 10.`, "", "UPDATE book SET price = price + 10 WHERE genre = 'scifi'", `UPDATE book SET price = price + 10 WHERE ...`, { verify: "SELECT id, price FROM book" }),
      ex("update2", "Change several columns", `<p>Separate the changes with commas.</p>`,
        `For the book with id <code>10</code>, set the <code>price</code> to 25 and the <code>author_id</code> to 5.`, "", "UPDATE book SET price = 25, author_id = 5 WHERE id = 10", `SET price = 25, author_id = 5 WHERE id = 10`, { verify: "SELECT * FROM book" }),
      ex("update3", "UPDATE with a subquery", `<p>The new value can come from a subquery.</p>`,
        `Set the <code>price</code> of all books that have no price to the average price of all books.`, "", "UPDATE book SET price = (SELECT AVG(price) FROM book) WHERE price IS NULL", `SET price = (SELECT AVG(price) FROM book) WHERE price IS NULL`, { verify: "SELECT id, price FROM book" }),
      "DELETE",
      ex("delete", "DELETE", `<p><code>DELETE FROM</code> removes rows. Again, without <code>WHERE</code> it removes all of them.</p>`,
        `Delete the loans made on or before day <code>2</code>.`, "", "DELETE FROM loan WHERE day <= 2", `DELETE FROM loan WHERE day <= 2`, { verify: "SELECT * FROM loan" }),
      ex("delete2", "DELETE with a subquery", `<p>A subquery in <code>WHERE</code> can decide which rows go.</p>`,
        `Delete the books that were never loaned (their <code>id</code> is not in <code>loan.book_id</code>).`, "", "DELETE FROM book WHERE id NOT IN (SELECT book_id FROM loan)", `DELETE FROM book WHERE id NOT IN (SELECT book_id FROM loan)`, { verify: "SELECT * FROM book" })
    ]),
    S("create", "Creating tables", "Design your own tables, change them and remove them.", [
      "CREATE TABLE",
      ex("create", "CREATE TABLE", `<p><code>CREATE TABLE</code> makes a new table. Name each column and give it a type: <code>INTEGER</code>, <code>REAL</code> (decimal numbers) or <code>TEXT</code>.</p><pre><code>CREATE TABLE shelf (id INTEGER, room TEXT);</code></pre>`,
        `Create a table <code>review</code> with the columns <code>id</code> (INTEGER), <code>book_id</code> (INTEGER) and <code>stars</code> (INTEGER), in this order.`, "", "CREATE TABLE review (id INTEGER, book_id INTEGER, stars INTEGER)", `CREATE TABLE review (id INTEGER, ...)`, { verify: "SELECT name, type FROM pragma_table_info('review') ORDER BY cid" }),
      ex("pk", "Primary key and NOT NULL", `<p><code>PRIMARY KEY</code> marks the column that identifies each row, and its values cannot repeat. <code>NOT NULL</code> forbids an empty value.</p><pre><code>CREATE TABLE room (id INTEGER PRIMARY KEY, name TEXT NOT NULL);</code></pre>`,
        `Create a table <code>shelf</code> with <code>id</code> (INTEGER, primary key) and <code>room</code> (TEXT, not null).`, "", "CREATE TABLE shelf (id INTEGER PRIMARY KEY, room TEXT NOT NULL)", `id INTEGER PRIMARY KEY, room TEXT NOT NULL`, { verify: "SELECT name, type, \"notnull\", pk FROM pragma_table_info('shelf') ORDER BY cid" }),
      ex("default", "DEFAULT and UNIQUE", `<p><code>DEFAULT value</code> fills a column when you do not give it. <code>UNIQUE</code> forbids two rows with the same value.</p>`,
        `Create a table <code>tag</code> with <code>id</code> (INTEGER, primary key), <code>label</code> (TEXT, unique) and <code>uses</code> (INTEGER, default <code>0</code>).`, "", "CREATE TABLE tag (id INTEGER PRIMARY KEY, label TEXT UNIQUE, uses INTEGER DEFAULT 0)", `label TEXT UNIQUE, uses INTEGER DEFAULT 0`, { verify: "SELECT name, type, dflt_value, pk FROM pragma_table_info('tag') ORDER BY cid" }),
      "Changing and removing tables",
      ex("alter", "ALTER TABLE: add a column", `<p><code>ALTER TABLE ... ADD COLUMN</code> adds a column to a table that already exists.</p><pre><code>ALTER TABLE author ADD COLUMN born INTEGER;</code></pre>`,
        `Add a column <code>email</code> of type TEXT to the <code>member</code> table.`, "", "ALTER TABLE member ADD COLUMN email TEXT", `ALTER TABLE member ADD COLUMN email TEXT`, { verify: "SELECT name, type FROM pragma_table_info('member') ORDER BY cid" }),
      ex("rename", "Rename a table", `<p><code>ALTER TABLE old RENAME TO new</code> changes the name.</p>`,
        `Rename the table <code>loan</code> to <code>borrowing</code>.`, "", "ALTER TABLE loan RENAME TO borrowing", `ALTER TABLE loan RENAME TO borrowing`, { verify: "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name" }),
      ex("drop", "DROP TABLE", `<p><code>DROP TABLE</code> deletes a whole table with its data. Be careful in a real database: there is no undo.</p>`,
        `Remove the table <code>loan</code>.`, "", "DROP TABLE loan", `DROP TABLE loan`, { verify: "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name" }),
      "Views",
      ex("view", "CREATE VIEW", `<p>A <b>view</b> is a saved query that you can read like a table. It stores no data of its own.</p><pre><code>CREATE VIEW uk_authors AS\nSELECT * FROM author WHERE country = 'UK';</code></pre>`,
        `Create a view <code>cheap_books</code> with the <code>title</code> and <code>price</code> of books that cost less than 40.`, "", "CREATE VIEW cheap_books AS SELECT title, price FROM book WHERE price < 40", `CREATE VIEW cheap_books AS SELECT ...`, { verify: "SELECT * FROM cheap_books" })
    ]),
    S("quiz", "Quiz", "Mixed questions. Use everything you learned.", [
      "Mixed questions",
      ex("q1", "Most borrowed book", `<p>Think about which tables you need and what to count.</p>`,
        `Show the <code>title</code> of the book that was loaned the most times, and the number of loans (<code>loans</code>). If two books tie, show only the one with the smaller <code>id</code>.`, "", "SELECT b.title, COUNT(*) AS loans FROM loan l JOIN book b ON b.id = l.book_id GROUP BY b.id, b.title ORDER BY loans DESC, b.id LIMIT 1", `JOIN, GROUP BY book, ORDER BY the count, LIMIT 1.`, { ordered: true }),
      ex("q2", "Members and their cities", `<p>Count first, then filter the groups.</p>`,
        `Show each <code>city</code> with the number of members who live there, but only cities with more than one member.`, "", "SELECT city, COUNT(*) FROM member GROUP BY city HAVING COUNT(*) > 1", `GROUP BY city HAVING COUNT(*) > 1`),
      ex("q3", "Authors and loans", `<p>Follow the links: loan, book, author.</p>`,
        `Show the <code>name</code> of every author whose books were loaned at least once, each name once.`, "", "SELECT DISTINCT a.name FROM loan l JOIN book b ON b.id = l.book_id JOIN author a ON a.id = b.author_id", `loan JOIN book JOIN author, and DISTINCT.`),
      ex("q4", "Cheaper than the average of the genre", `<p>This one needs a correlated subquery or a grouped subquery.</p>`,
        `Show the <code>title</code>, the <code>genre</code> and the <code>price</code> of books that cost less than the average price of their genre.`, "", "SELECT title, genre, price FROM book b WHERE price < (SELECT AVG(price) FROM book WHERE genre = b.genre)", `Correlated subquery on genre.`),
      ex("q5", "Report with CASE", `<p>Group by a <code>CASE</code> expression.</p>`,
        `Show a column <code>size</code> and the number of books in it (<code>n</code>): <code>'long'</code> when <code>pages</code> is above 400, otherwise <code>'short'</code>.`, "", "SELECT CASE WHEN pages > 400 THEN 'long' ELSE 'short' END AS size, COUNT(*) AS n FROM book GROUP BY size", `GROUP BY the CASE column.`)
    ])
  ];
  MORE.sections.forEach(m => {
    if (m.into) { const t = COURSE.find(x => x.id === m.into); if (t) t.steps.push(...m.steps); return; }
    const i = COURSE.findIndex(x => x.id === m.after);
    COURSE.splice(i < 0 ? COURSE.length : i + 1, 0, S(m.id, m.title, m.intro, m.steps));
  });
  const STEPS = [];
  COURSE.forEach(sec => { let grp = ""; const kept = []; sec.steps.forEach(st => { if (typeof st === "string") { grp = st; return; } st.sec = sec; st.group = grp; STEPS.push(st); kept.push(st); }); sec.steps = kept; });
  STEPS.forEach(st => { if (st.more) { st.subs = [{ task: st.task, sol: st.sol, hint: st.hint }].concat(st.more); } });
  // Inside each group of every chapter, exercises go from easy to hard.
  (function () {
    const hard = st => { const q = String(st.sol || "").replace(/\s+/g, " "); return q.length + 30 * ((q.match(/\bjoin\b/gi) || []).length + (q.match(/\(\s*select\b/gi) || []).length) + 12 * (q.match(/\b(group by|having|case|union|exists|over)\b/gi) || []).length; };
    COURSE.forEach((sec, si) => {
      const practice = g => si === 1 || si === 6 || /^More /.test(g || "");
      const out = []; let i = 0;
      while (i < sec.steps.length) {
        let j = i; while (j < sec.steps.length && sec.steps[j].group === sec.steps[i].group) j++;
        const part = sec.steps.slice(i, j), ex = !practice(sec.steps[i].group) ? part.filter(x => x.kind === "ex") : part.filter(x => x.kind === "ex").sort((x, y) => hard(x) - hard(y));
        let k = 0; part.forEach(x => out.push(x.kind === "ex" ? ex[k++] : x));
        i = j;
      }
      sec.steps = out;
    });
    STEPS.length = 0; COURSE.forEach(sec => sec.steps.forEach(st => STEPS.push(st)));
  })();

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
            <div class="sqc-grp" data-grp></div>
            <label class="sqc-switch"><input type="checkbox" data-ac ${aiOn ? "checked" : ""}><span class="sqc-slider"></span> code auto-completion</label>
          </div>
          <div class="pg-code sqc-code"></div>
          <div class="sqc-result" data-result hidden></div>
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

    // Fill the editor panel height; do not grow the page (one-screen course layout).
    const fit = () => {
      const wrap = ta.parentNode;
      if (!wrap) return;
      const h = Math.max(120, wrap.clientHeight);
      ta.style.height = h + "px";
      if (ta._hl) ta._hl();
    };
    let sub = 0;
    const step = () => { const b = STEPS[pos]; return b.subs ? Object.assign({}, b, b.subs[sub], { _key: sub ? b.id + "#" + sub : b.id }) : b; };
    state.sub = state.sub || {};
    const subDone = (b, k) => !!(state.sub[k ? b.id + "#" + k : b.id] || (k === 0 && state.done[b.id]));
    const saveCode = () => { const c = step(); state.code[c._key || c.id] = ta.value; store(state); };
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
    const TAB_SECS = [1];
    function secColor(si) { const n = Math.max(1, COURSE.length - 1), t = Math.min(1, si / n); return "hsl(" + Math.round(210 - 160 * t) + " " + Math.round(45 + 45 * t) + "% " + Math.round(66 - 20 * t) + "%)"; }
    function tocList() {
      let n = 0;
      $("[data-toclist]").innerHTML = COURSE.map((sec, si) => {
        const done = sec.steps.filter(st => state.done[st.id]).length;
        const sc = secColor(si);
        let last = null;
        const items = sec.steps.map(st => {
          const i = STEPS.indexOf(st);
          let head = "";
          if (st.group && st.group !== last) head = `<h5 data-go="${i}">${esc(st.group)}</h5>`;
          last = st.group;
          return head + `<button class="sqc-toc-item${i === pos ? " on" : ""}" style="--sc:${sc}" data-go="${i}"><span class="${state.done[st.id] ? "ok" : ""}">${state.done[st.id] ? "&#10003;" : "&#9675;"}</span><em>${i + 1}.</em> ${esc(st.title)}</button>`;
        }).join("");
        return `<h4 style="--sc:${sc}" data-go="${STEPS.indexOf(sec.steps[0])}">${si + 1}. ${esc(sec.title)} <small>${done}/${sec.steps.length}</small></h4>` + items;
      }).join("");
      main.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { go(+b.dataset.go); });
      const on = main.querySelector(".sqc-toc-item.on"), box = $("[data-toclist]").closest(".sqc-side");
      if (on && box && (on.offsetTop < box.scrollTop || on.offsetTop + on.offsetHeight > box.scrollTop + box.clientHeight - 20)) box.scrollTop = Math.max(0, on.offsetTop - 120);
    }

    function showStep(msg) {
      const st = step();
      let h = `<p class="sqc-sec" style="--sc:${secColor(COURSE.indexOf(st.sec))}">${esc(st.sec.title)}${st.group ? " &rsaquo; " + esc(st.group) : ""}</p><h2>${esc(st.title)}</h2>${st.body}`;
      if (st.kind === "ex") {
        const tbls = [...new Set((String(st.sol || "").match(/\b(?:from|join|into|update|table|view)\s+(?:if\s+(?:not\s+)?exists\s+)?([a-z_]\w*)/gi) || []).map(x => x.split(/\s+/).pop()))].filter(t => !/^(select|exists|if|not)$/i.test(t));
        h += `<h3>Exercise</h3><p class="sqc-task">${st.task}</p>${tbls.length ? `<p class="sqc-tbl">Table${tbls.length > 1 ? "s" : ""}: ${tbls.map(t => "<code>" + esc(t) + "</code>").join(", ")}</p>` : ""}
          <p><button class="btn ghost small" data-hint>Hint</button> <button class="btn ghost small" data-sol hidden>Show the answer</button></p>
          <div class="sqc-hint" data-hintbox hidden></div>`;
      }
      h += `<div class="sqc-msg" data-msg ${msg ? "" : "hidden"}>${msg || ""}</div>`;
      if (st.kind === "read") h += `<p><button class="btn" data-continue>Next</button></p>`;
      else if (state.done[st.id]) h += `<p><button class="btn" data-continue>Next exercise</button></p>`;
      if (pos === STEPS.length - 1 && state.done[st.id]) h += `<p class="sqc-end"><b>Course complete.</b> Try your own queries in the <a href="#/playground/sql">Playground</a>.</p>`;
      text.innerHTML = h;
      (function () {
        const g = main.querySelector("[data-grp]"); if (!g) return;
        const b = STEPS[pos];
        if (!b.subs) { g.innerHTML = ""; return; }
        g.innerHTML = `<span class="sqc-grp-n">${b.subs.length} tasks in this exercise</span>` + b.subs.map((o, k) => `<button type="button" class="sqc-grp-t${k === sub ? " on" : ""}${subDone(b, k) ? " ok" : ""}" data-gt="${k}">${k + 1}</button>`).join("");
        g.querySelectorAll("[data-gt]").forEach(x => x.onclick = () => go(pos, +x.dataset.gt));
      })();
      text.querySelectorAll('pre').forEach(function (pre) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'sqc-copy'; b.textContent = 'Copy';
        b.addEventListener('click', function () {
          var code = (pre.querySelector('code') || pre).textContent.replace(/\s+$/, '');
          var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); };
          var fb = function () {
            var t = document.createElement('textarea'); t.value = code;
            t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t);
            t.select(); try { document.execCommand('copy'); } catch (e) {} t.remove(); done();
          };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, fb); else fb();
        });
        var w = document.createElement('div'); w.className = 'sqc-pre-wrap';
        pre.parentNode.insertBefore(w, pre); w.appendChild(pre); w.appendChild(b);
      });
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

    function go(i, k) {
      sub = k || 0;
      { const rs = main.querySelector("[data-result]"); if (rs) rs.hidden = true; }
      pos = i; state.pos = i; store(state);
      history.replaceState(null, "", "#/sqlcourse/" + step().id);
      const st = step();
      { const ck = st._key || st.id; ta.value = state.code[ck] != null ? state.code[ck] : (st.start || ""); }
      ta._hl(); fit();
      pane.innerHTML = ""; lastResult = null; hintOn = false; tab = "results"; setTab();
      setStatus("Shift+Enter runs the query", "");
      showStep();
      ensure().then(async () => {
        if (!busy) await py.runPythonAsync("_fresh(" + JSON.stringify(st.db || "library") + ")", { globals: ns });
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
      window.NOTEBOOK.renderQueryTable(pane, lastResult, { key: "m4ds-sqlc-rows", def: 25 });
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
      window.NOTEBOOK.renderQueryTable(box, dbData[dbTable], { key: "m4ds-sqlc-rows", def: 25 });
    }

    async function run() {
      if (busy) return null;
      busy = true;
      $("[data-run]").disabled = true; $("[data-submit]").disabled = true;
      status.textContent = py ? "Running..." : "Starting SQL in your browser (a few seconds the first time)...";
      try {
        await ensure();
        lastResult = await call("_sc_run(" + JSON.stringify(ta.value) + ")");
        setStatus(lastResult.error ? "\u2717 Error" : "\u2713 Done", lastResult.error ? "bad" : "good");
        await dumpDb();
        if (tab === "db" && !lastResult.error && lastResult.done != null) paintDb();
        else if (tab === "results") paintResult();
        else if (lastResult.error) { tab = "results"; setTab(); paintResult(); }
        return lastResult;
      } catch (e) {
        setStatus("\u2717 Error", "bad");
        pane.innerHTML = `<div class="sqc-err"><b>Could not run</b><pre>${esc(e && e.message || e)}</pre></div>`;
        return null;
      } finally {
        busy = false; $("[data-run]").disabled = false; $("[data-submit]").disabled = false;
      }
    }
    function setStatus(t, c) { status.textContent = t; status.className = c ? "sqc-st " + c : ""; }
    function showResult(ok, msg) {
      setStatus(ok ? "\u2713 Correct" : "\u2717 Wrong answer", ok ? "good" : "bad");
      const el = main.querySelector("[data-result]"); if (!el) return;
      el.hidden = false; el.className = "sqc-result " + (ok ? "ok" : "no"); el.textContent = (ok ? "\u2713 " : "\u2717 ") + msg;
    }
    async function submit() {
      const st = step();
      if (!ta.value.trim()) { status.textContent = "Write a query first"; return; }
      const r = await run();
      if (!r) return;
      if (r.error) { showResult(false, "Not solved: the query has an error."); showStep(`<span class="bad">Not yet.</span> The query has an error. Read the message under the editor and try again.`); return; }
      busy = true;
      try {
        const res = await call(`_sc_check(${JSON.stringify(ta.value)}, ${JSON.stringify(st.sol)}, ${st.ordered ? "True" : "False"}, ${JSON.stringify(st.verify || "")}, ${JSON.stringify(st.db || "library")})`);
        if (res.ok) {
          if (st.subs) {
            state.sub[st._key || st.id] = 1;
            const bb = STEPS[pos];
            if (bb.subs.every((x, k) => subDone(bb, k))) state.done[st.id] = 1;
          } else state.done[st.id] = 1;
          store(state);
          showResult(true, st.subs && !state.done[st.id] ? "Solved! Now try the next task (tabs above the editor)." : "Solved! Your query gives the expected result.");
          showStep(`<span class="good">Correct!</span> Your query gives the expected result.`);
          const c = text.querySelector("[data-continue]"); if (c) c.focus();
        } else { showResult(false, "Not solved yet. " + res.msg); showStep(`<span class="bad">Not yet.</span> ${esc(res.msg)}`); }
      } catch (e) {
        showStep(`<span class="bad">Could not check:</span> ${esc(e && e.message || e)}`);
      } finally { busy = false; }
    }
    $("[data-run]").onclick = run;
    $("[data-submit]").onclick = submit;
    $("[data-reset]").onclick = () => { ta.value = step().start || ""; ta._hl(); fit(); saveCode(); ta.focus(); };
    $("[data-prev]").onclick = () => go(Math.max(0, pos - 1));
    $("[data-next]").onclick = () => go(Math.min(STEPS.length - 1, pos + 1));
    window.addEventListener("resize", fit);
    go(pos);
    requestAnimationFrame(fit);
  }

  window.SQLCOURSE = { render, count: () => STEPS.length, steps: STEPS.map(s => ({ id: s.id, kind: s.kind, sol: s.sol })) };
})();
