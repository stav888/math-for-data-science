/* Python Course: short lessons on the left, a Python editor on the right.
   Modules are free to visit in any order (CodeSignal style): pick a module, read a short lesson, then solve
   exercises. Each exercise runs the learner's code, then a hidden check on the same variables.
   Progress and code stay only in this browser. All text and exercises are this site's own. */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "m4ds-pyc";

  // Runs once per browser session. Plain standard-library Python, so the same code works in Jupyter.
  const SETUP = `
import io, contextlib, json
def _pc_check(user, test):
    ns = {"__name__": "__main__"}
    buf = io.StringIO()
    try:
        with contextlib.redirect_stdout(buf):
            exec(user, ns)
            if test:
                exec(test, ns)
        res = {"ok": True, "msg": ""}
    except AssertionError as e:
        res = {"ok": False, "msg": str(e) or "Not yet. Check the result against the task."}
    except Exception as e:
        res = {"ok": False, "msg": type(e).__name__ + ": " + str(e)}
    res["out"] = buf.getvalue()
    return json.dumps(res)
`;

  // Each module: a title, a one-line goal, and steps. kind "learn" = lesson, kind "ex" = exercise with a hidden test.
  const MODULES = [
    {
      id: "values", title: "Values and arithmetic", goal: "Numbers, text and variables",
      steps: [
        { id: "v1", kind: "learn", title: "Variables and print", body: `<p>A <b>variable</b> is a name that holds a value. Python uses <code>=</code> to store a value, and <code>print()</code> to show it.</p><pre><code>price = 12\nprint(price * 2)   # 24</code></pre><p>Arithmetic follows the usual order: multiplication and division before addition and subtraction.</p>` },
        { id: "v2", kind: "ex", title: "Order of operations", body: `<p>Python multiplies before it adds, so <code>2 + 3 * 4</code> is <code>14</code>, not <code>20</code>.</p>`,
          task: "Create a variable <code>total</code> that equals <code>7 + 5 * 2</code>.", start: "", hint: "total = 7 + 5 * 2",
          test: `assert total == 17, "total should be 7 + 5 * 2, which is 17"` },
        { id: "v3", kind: "ex", title: "Text with f-strings", body: `<p>An <b>f-string</b> puts variables inside text. Write <code>f"Hi, {name}!"</code> and Python fills in <code>name</code>.</p>`,
          task: "The variable <code>name</code> is already set to <code>\"Dana\"</code>. Create <code>greeting</code> = an f-string that gives <code>Hi, Dana!</code>.", start: 'name = "Dana"\n', hint: 'greeting = f"Hi, {name}!"',
          test: `assert name == "Dana", "name should be Dana"\nassert greeting == "Hi, Dana!", "greeting should be Hi, Dana!"` },
        { id: "v4", kind: "ex", title: "Checkpoint: average", body: `<p>The average is the sum divided by the count. Python has <code>sum()</code> and <code>len()</code> for both.</p>`,
          task: "Create <code>avg</code>, the average of <code>[4, 8, 15, 16, 23, 42]</code>, using <code>sum()</code> and <code>len()</code>.", start: "values = [4, 8, 15, 16, 23, 42]\n", hint: "avg = sum(values) / len(values)",
          test: `assert abs(avg - 18.0) < 1e-9, "the average of these six numbers is 18.0"` }
      ]
    },
    {
      id: "text", title: "Text toolkit", goal: "Methods and slicing for strings",
      steps: [
        { id: "t1", kind: "learn", title: "Methods and slices", body: `<p>Text has <b>methods</b>, such as <code>.upper()</code> and <code>.strip()</code>. A <b>slice</b> takes part of it: <code>"Python"[:3]</code> is <code>"Pyt"</code>. Positions start at 0.</p><pre><code>city = "  tel aviv  "\nprint(city.strip().title())   # Tel Aviv</code></pre>` },
        { id: "t2", kind: "ex", title: "Clean a city name", body: `<p>Chain methods one after another. <code>.strip()</code> removes spaces at both ends, <code>.title()</code> capitalises each word.</p>`,
          task: "Create <code>clean</code> from <code>city</code> with spaces removed and each word capitalised.", start: `city = "  tel aviv  "\n`, hint: "clean = city.strip().title()",
          test: `assert clean == "Tel Aviv", "clean should be Tel Aviv"` },
        { id: "t3", kind: "ex", title: "Cut out the year", body: `<p>Count positions from 0. In <code>"PY-2026-07"</code> the year starts at position 3 and ends before position 7.</p>`,
          task: "Create <code>year</code> with the four characters of the year, as text.", start: `code = "PY-2026-07"\n`, hint: "year = code[3:7]",
          test: `assert year == "2026", "year should be the text 2026"` },
        { id: "t4", kind: "ex", title: "Checkpoint: initials", body: `<p>Loop over the words, take the first letter of each with <code>w[0]</code>, and join them with <code>"".join()</code>.</p>`,
          task: "Create <code>initials</code> from <code>words</code>: the first letter of each word, in capitals, with no spaces. The answer is <code>TQBF</code>.", start: `words = "the quick brown fox".split()\n`, hint: 'initials = "".join(w[0].upper() for w in words)',
          test: `assert initials == "TQBF", "initials should be TQBF"` }
      ]
    },
    {
      id: "lists", title: "Lists and loops", goal: "Collect values and repeat work",
      steps: [
        { id: "l1", kind: "learn", title: "Lists and for loops", body: `<p>A <b>list</b> keeps items in order: <code>[3, 1, 2]</code>. A <code>for</code> loop visits each item. <code>range(1, 4)</code> gives 1, 2, 3.</p><pre><code>doubled = []\nfor n in range(1, 4):\n    doubled.append(n * 2)\nprint(doubled)   # [2, 4, 6]</code></pre>` },
        { id: "l2", kind: "ex", title: "Squares", body: `<p>Start with an empty list, then add one item per loop turn with <code>.append()</code>.</p>`,
          task: "Create <code>squares</code>: the squares of 1 to 5, as a list.", start: "squares = []\n", hint: "for n in range(1, 6): squares.append(n * n)",
          test: `assert squares == [1, 4, 9, 16, 25], "squares should be [1, 4, 9, 16, 25]"` },
        { id: "l3", kind: "ex", title: "Filter with a comprehension", body: `<p>A <b>list comprehension</b> builds a list in one line: <code>[n for n in items if n % 2 == 0]</code> keeps the even numbers. <code>%</code> gives the remainder.</p>`,
          task: "Create <code>evens</code>: the even numbers from 2 to 20, using a list comprehension.", start: "", hint: "evens = [n for n in range(1, 21) if n % 2 == 0]",
          test: `assert evens == list(range(2, 21, 2)), "evens should be 2, 4, ... 20"` },
        { id: "l4", kind: "ex", title: "Checkpoint: hot days", body: `<p>Use <code>max()</code> for the biggest value. Count with <code>len()</code> on a filtered list.</p>`,
          task: "From <code>temps</code>, create <code>max_temp</code> (the highest value) and <code>hot_count</code> (how many values are above 25).", start: "temps = [18, 22, 31, 27, 15]\n", hint: "max_temp = max(temps)\nhot_count = len([t for t in temps if t > 25])",
          test: `assert max_temp == 31, "max_temp should be 31"\nassert hot_count == 2, "hot_count should be 2"` }
      ]
    },
    {
      id: "dicts", title: "Dictionaries", goal: "Look things up by name",
      steps: [
        { id: "d1", kind: "learn", title: "Keys and values", body: `<p>A <b>dictionary</b> pairs a <i>key</i> with a <i>value</i>: <code>{"apple": 4}</code>. Read with <code>prices["apple"]</code>, add or change with <code>prices["milk"] = 6</code>.</p><pre><code>for name, price in prices.items():\n    print(name, price)</code></pre>` },
        { id: "d2", kind: "ex", title: "Add and total", body: `<p><code>.values()</code> gives all the values, and <code>sum()</code> adds them.</p>`,
          task: "Add <code>\"milk\"</code> with price <code>6</code> to <code>prices</code>, then create <code>total</code> with the sum of all prices.", start: `prices = {"apple": 4, "bread": 9}\n`, hint: 'prices["milk"] = 6\ntotal = sum(prices.values())',
          test: `assert prices.get("milk") == 6, "add milk with price 6"\nassert total == 19, "total should be 19"` },
        { id: "d3", kind: "ex", title: "Only what is in stock", body: `<p>Loop over the items, keep the keys whose value is more than 0, and sort them.</p>`,
          task: "Create <code>in_stock</code>: the sorted list of names in <code>stock</code> whose count is above 0.", start: `stock = {"pens": 0, "pads": 5}\n`, hint: "in_stock = sorted(k for k, v in stock.items() if v > 0)",
          test: `assert in_stock == ["pads"], "in_stock should be ['pads']"` },
        { id: "d4", kind: "ex", title: "Checkpoint: word count", body: `<p>Start from an empty dictionary. <code>counts.get(word, 0)</code> returns 0 for a word not seen yet.</p>`,
          task: "Create <code>counts</code>: how many times each word appears in <code>text</code>.", start: `text = "to be or not to be"\n`, hint: "counts = {}\nfor w in text.split():\n    counts[w] = counts.get(w, 0) + 1",
          test: `assert counts == {"to": 2, "be": 2, "or": 1, "not": 1}, "counts should count each word"` }
      ]
    },
    {
      id: "funcs", title: "Functions", goal: "Name a step and reuse it",
      steps: [
        { id: "f1", kind: "learn", title: "def and return", body: `<p>A <b>function</b> is a reusable step. <code>def</code> names it, <code>return</code> sends a value back. A default value such as <code>punctuation="!"</code> is used when the caller leaves it out.</p><pre><code>def greet(name, punctuation="!"):\n    return f"Hello, {name}{punctuation}"</code></pre>` },
        { id: "f2", kind: "ex", title: "Area", body: `<p>The area of a rectangle is width times height.</p>`,
          task: "Write <code>area(width, height)</code> that returns the area.", start: "", hint: "def area(width, height):\n    return width * height",
          test: `assert area(3, 4) == 12, "area(3, 4) should be 12"\nassert area(2, 5) == 10, "area(2, 5) should be 10"` },
        { id: "f3", kind: "ex", title: "Greeting with a default", body: `<p>Give a parameter a default with <code>=</code> in the <code>def</code> line.</p>`,
          task: "Write <code>greet(name, punctuation=\"!\")</code> that returns <code>Hello, Noa!</code> for <code>greet(\"Noa\")</code>.", start: "", hint: 'def greet(name, punctuation="!"):\n    return f"Hello, {name}{punctuation}"',
          test: `assert greet("Noa") == "Hello, Noa!", "greet('Noa') should be Hello, Noa!"\nassert greet("Noa", "?") == "Hello, Noa?", "the second argument replaces the punctuation"` },
        { id: "f4", kind: "ex", title: "Checkpoint: discount", body: `<p>A 10% discount on 200 leaves 90% of it: <code>price * (1 - percent / 100)</code>.</p>`,
          task: "Write <code>discount(price, percent=10)</code> that returns the price after the discount.", start: "", hint: "def discount(price, percent=10):\n    return price * (1 - percent / 100)",
          test: `assert abs(discount(200) - 180) < 1e-9, "discount(200) should be 180"\nassert abs(discount(80, 25) - 60) < 1e-9, "discount(80, 25) should be 60"` }
      ]
    },
    {
      id: "errors", title: "Handling errors", goal: "Expect things to go wrong",
      steps: [
        { id: "e1", kind: "learn", title: "try and except", body: `<p>When code might fail, wrap it in <code>try</code>. If it fails, <code>except</code> runs instead of the program stopping.</p><pre><code>try:\n    n = int("abc")\nexcept ValueError:\n    n = 0</code></pre>` },
        { id: "e2", kind: "ex", title: "Safe number", body: `<p><code>int("42")</code> works, but <code>int("abc")</code> raises <code>ValueError</code>.</p>`,
          task: "Write <code>safe_int(text)</code> that returns the number in <code>text</code>, or <code>0</code> if it is not a number.", start: "", hint: "def safe_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0",
          test: `assert safe_int("42") == 42, "safe_int('42') should be 42"\nassert safe_int("abc") == 0, "safe_int('abc') should be 0"` },
        { id: "e3", kind: "ex", title: "Checkpoint: average of nothing", body: `<p>An empty list has no average. Check for it first with <code>if not values:</code>.</p>`,
          task: "Write <code>average(values)</code> that returns 0 for an empty list, and the average otherwise.", start: "", hint: "def average(values):\n    if not values:\n        return 0\n    return sum(values) / len(values)",
          test: `assert average([]) == 0, "average of an empty list should be 0"\nassert average([2, 4]) == 3, "average([2, 4]) should be 3"` }
      ]
    },
    {
      id: "project", title: "Mini project: shopping cart", goal: "Put the modules together",
      steps: [
        { id: "p1", kind: "learn", title: "Combine the pieces", body: `<p>A real program mixes loops, numbers and functions. Here the cart is a list of <code>(name, price, qty)</code> tuples. Each line costs <code>price * qty</code>. Totals over 100 get 10% off.</p>` },
        { id: "p2", kind: "ex", title: "Cart total", body: `<p>Loop over the items, add up the line costs, then apply the discount if the total is over 100. Round the result to 2 decimals with <code>round(x, 2)</code>.</p>`,
          task: "Write <code>cart_total(items)</code> that returns the total after the discount, rounded to 2 decimals.", start: "", hint: "def cart_total(items):\n    total = sum(price * qty for _, price, qty in items)\n    if total > 100:\n        total = total * 0.9\n    return round(total, 2)",
          test: `assert cart_total([("pen", 5, 2), ("book", 90, 1)]) == 100, "a total of exactly 100 gets no discount"\nassert cart_total([("tv", 200, 1)]) == 180.0, "200 gets 10 percent off"` }
      ]
    }
  ];

  const STEPS = [];
  MODULES.forEach(m => m.steps.forEach((s, i) => { s.module = m.id; s.moduleTitle = m.title; s.n = i + 1; STEPS.push(s); }));

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function store(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private mode */ } }

  function render(main, opts) {
    const home = opts.home || "#/python";
    const state = load();
    state.done = state.done || {};
    state.code = state.code || {};
    const start = (location.hash.split("/")[2] || "");
    let pos = Math.max(0, STEPS.findIndex(s => s.id === start));
    if (!start) pos = Math.min(Math.max(+state.pos || 0, 0), STEPS.length - 1);
    let py = null, ns = null, busy = false;

    main.innerHTML = `
      <div class="crumbs"><a href="${home}">Home</a> / Python Course</div>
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
          <div class="sqc-ed-head"><span class="sqc-tab on">Code editor</span></div>
          <textarea class="dc-editor sqc-code" spellcheck="false" aria-label="Python code"></textarea>
          <div class="sqc-result" data-result hidden></div>
          <div class="dc-bar sqc-actions">
            <button class="btn" data-run>Run</button>
            <button class="btn ghost" data-submit>Check</button>
            <button class="btn ghost" data-reset title="Back to the starting code">Reset</button>
            <span data-status>Shift+Enter runs the code</span>
          </div>
          <div class="sqc-pane" data-pane></div>
        </section>
      </div>`;

    const $ = s => main.querySelector(s);
    const text = $("[data-text]"), pane = $("[data-pane]"), status = $("[data-status]");
    const ta = $(".sqc-code");

    const saveCode = () => { code(); store(state); };
    const code = () => { state.code[STEPS[pos].id] = ta.value; };
    ta.addEventListener("input", saveCode);
    ta.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); return; }
      if (e.key === "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end");
        ta.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });

    function progress() {
      const n = STEPS.filter(s => state.done[s.id]).length;
      $("[data-bar]").style.width = (100 * n / STEPS.length) + "%";
      $("[data-count]").textContent = n + " of " + STEPS.length + " steps done";
    }

    function tocList() {
      $("[data-toclist]").innerHTML = MODULES.map(m => {
        const done = m.steps.filter(s => state.done[s.id]).length;
        const items = m.steps.map(s => {
          const i = STEPS.indexOf(s);
          const mark = state.done[s.id] ? "✓" : s.kind === "ex" ? "○" : "•";
          return `<button class="sqc-toc-item${i === pos ? " on" : ""}" data-go="${i}"><span>${mark}</span> ${esc(s.title)}</button>`;
        }).join("");
        return `<div class="sqc-sec"><p class="sqc-sec-title">${esc(m.title)} <small>${done}/${m.steps.length}</small></p><p class="sqc-sec-goal">${esc(m.goal)}</p>${items}</div>`;
      }).join("");
      main.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(+b.dataset.go));
    }

    function show() {
      const s = STEPS[pos];
      const next = pos < STEPS.length - 1;
      let body = `<p class="sqc-kind">${esc(s.moduleTitle)} &middot; ${s.kind === "learn" ? "Lesson" : "Exercise"}</p><h2>${esc(s.title)}</h2>${s.body || ""}`;
      if (s.kind === "ex") {
        body += `<div class="sqc-task"><b>Task</b><p>${s.task}</p></div><details><summary>Hint</summary><pre><code>${esc(s.hint)}</code></pre></details><div data-feedback></div>`;
        if (state.done[s.id]) body += `<p class="good">Solved.</p>`;
      } else {
        body += `<p><button class="btn" data-continue>${state.done[s.id] ? "Continue" : "Mark as read and continue"}</button></p>`;
      }
      text.innerHTML = body;
      const c = text.querySelector("[data-continue]");
      if (c) c.onclick = () => { state.done[s.id] = 1; store(state); progress(); tocList(); go(Math.min(STEPS.length - 1, pos + 1)); };
      $("[data-next]").disabled = !next;
      $("[data-prev]").disabled = pos === 0;
    }

    function go(i) {
      pos = Math.max(0, Math.min(STEPS.length - 1, i));
      state.pos = pos; store(state);
      const s = STEPS[pos];
      const saved = state.code[s.id];
      ta.value = saved && saved.trim() ? saved : (s.start || "");
      $("[data-result]").hidden = true;
      pane.innerHTML = "";
      status.textContent = s.kind === "ex" ? "Shift+Enter runs the code" : "Try the example here, or read on";
      status.className = "";
      show(); progress(); tocList();
      history.replaceState(null, "", "#/pycourse/" + s.id);
    }

    async function ensure() {
      if (py) return;
      status.textContent = "Starting Python in your browser (a few seconds the first time)...";
      py = await window.NOTEBOOK.loadPython();
      ns = window.NOTEBOOK.newNamespace(py);
      await py.runPythonAsync(SETUP, { globals: ns });
    }

    async function call(user, test) {
      const r = await py.runPythonAsync(`_pc_check(${JSON.stringify(user)}, ${JSON.stringify(test)})`, { globals: ns });
      return JSON.parse(r);
    }

    function showOut(out, err) {
      pane.innerHTML = (out ? `<pre class="sqc-out">${esc(out)}</pre>` : "") + (err ? `<div class="sqc-err"><b>Error</b><pre>${esc(err)}</pre></div>` : "");
      if (!out && !err) pane.innerHTML = `<p class="sqc-empty">Ran without output.</p>`;
    }

    function setStatus(t, c) { status.textContent = t; status.className = c ? "sqc-st " + c : ""; }

    async function run() {
      if (busy) return;
      busy = true; $("[data-run]").disabled = true; $("[data-submit]").disabled = true;
      try {
        await ensure();
        setStatus("Running...", "");
        const r = await call(ta.value, "");
        showOut(r.out, r.ok ? "" : r.msg);
        setStatus(r.ok ? "✓ Ran" : "✗ Error", r.ok ? "good" : "bad");
      } catch (e) {
        setStatus("✗ Could not run", "bad");
        pane.innerHTML = `<div class="sqc-err"><b>Could not run</b><pre>${esc(e && e.message || e)}</pre></div>`;
      } finally {
        busy = false; $("[data-run]").disabled = false; $("[data-submit]").disabled = false;
      }
    }

    async function check() {
      const s = STEPS[pos];
      if (s.kind !== "ex" || busy) return;
      if (!ta.value.trim()) { setStatus("Write some code first", "bad"); return; }
      busy = true; $("[data-run]").disabled = true; $("[data-submit]").disabled = true;
      try {
        await ensure();
        const r = await call(ta.value, s.test);
        pane.innerHTML = r.out ? `<pre class="sqc-out">${esc(r.out)}</pre>` : "";
        const el = $("[data-result]");
        el.hidden = false;
        if (r.ok) {
          state.done[s.id] = 1; store(state);
          el.className = "sqc-result ok";
          el.textContent = "✓ Correct! Your code passes the check.";
          setStatus("✓ Correct", "good");
          progress(); tocList();
          const f = text.querySelector("[data-feedback]"); if (f) f.innerHTML = `<p class="good">Correct!</p>`;
        } else {
          el.className = "sqc-result no";
          el.textContent = "✗ Not yet. " + r.msg;
          setStatus("✗ Not yet", "bad");
        }
      } catch (e) {
        setStatus("✗ Could not check", "bad");
        pane.innerHTML = `<div class="sqc-err"><b>Could not check</b><pre>${esc(e && e.message || e)}</pre></div>`;
      } finally {
        busy = false; $("[data-run]").disabled = false; $("[data-submit]").disabled = false;
      }
    }

    $("[data-run]").onclick = run;
    $("[data-submit]").onclick = check;
    $("[data-reset]").onclick = () => { ta.value = STEPS[pos].start || ""; saveCode(); ta.focus(); };
    $("[data-prev]").onclick = () => go(pos - 1);
    $("[data-next]").onclick = () => go(pos + 1);
    go(pos);
  }

  window.PYCOURSE = { render, count: () => STEPS.length, steps: STEPS, modules: MODULES.map(m => ({ id: m.id, title: m.title, steps: m.steps.length })) };
})();
