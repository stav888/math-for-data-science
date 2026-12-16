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
      id: "intro", title: "Introduction", goal: "What Python looks like",
      steps: [
        { id: "i1", kind: "learn", title: "A first program", body: "<p>Python is a language where you write short lines and see results right away. A <b>comment</b> starts with <code>#</code> and is ignored. <code>print()</code> shows a value.</p><pre><code># this is a note for humans\nprint(\"Ready\")</code></pre><p>You can open any module in this course in any order.</p>" },
        { id: "i2", kind: "ex", title: "Your first variable", body: "<p>Store text in a name, then you can reuse it.</p>",
          task: "Create <code>msg</code> with the text <code>Ready to learn</code>.", start: "", hint: "msg = \"Ready to learn\"",
          test: "assert msg == \"Ready to learn\", \"msg should be Ready to learn\"" },
        { id: "i3", kind: "ex", title: "Checkpoint: two values", body: "<p>Numbers and text are different types. <code>type(3)</code> is <code>int</code>.</p>",
          task: "Create <code>n</code> = <code>3</code> and <code>label</code> = <code>\"cups\"</code>.", start: "", hint: "n = 3\nlabel = \"cups\"",
          test: "assert n == 3, \"n should be 3\"\nassert label == \"cups\", \"label should be cups\"" },
      ]
    },
    {
      id: "io", title: "Input and output", goal: "print, f-strings, and typed answers",
      steps: [
        { id: "io1", kind: "learn", title: "print and f-strings", body: "<p><code>print</code> can take several values. An <b>f-string</b> puts a variable inside text: <code>f\"Hi, {name}\"</code>.</p><pre><code>name = \"Noa\"\nprint(f\"Hi, {name}!\")</code></pre><p>In the browser we store what a user would type in a variable (real <code>input()</code> waits for a keyboard).</p>" },
        { id: "io2", kind: "ex", title: "Formatted receipt line", body: "<p>Mix text and a number with an f-string.</p>",
          task: "Create <code>line</code> that equals <code>Item: tea x2</code> using <code>item</code> and <code>qty</code>.", start: "item = \"tea\"\nqty = 2\n", hint: "line = f\"Item: {item} x{qty}\"",
          test: "assert line == \"Item: tea x2\", \"line should be Item: tea x2\"" },
        { id: "io3", kind: "ex", title: "Turn text into a number", body: "<p><code>input()</code> always returns text. Use <code>int(...)</code> or <code>float(...)</code> to compute.</p>",
          task: "The text the user typed is in <code>raw</code>. Create <code>n</code> as an integer from it, then <code>double</code> = <code>n * 2</code>.", start: "raw = \"21\"\n", hint: "n = int(raw)\ndouble = n * 2",
          test: "assert n == 21, \"n should be 21\"\nassert double == 42, \"double should be 42\"" },
      ]
    },
    {
      id: "ops", title: "Operators", goal: "Arithmetic, comparison, and logic",
      steps: [
        { id: "op1", kind: "learn", title: "Math and logic signs", body: "<p><code>//</code> is whole-number division, <code>%</code> is the remainder, <code>**</code> is power. Comparisons like <code>==</code> and <code>&gt;</code> give <code>True</code> or <code>False</code>. Combine them with <code>and</code>, <code>or</code>, <code>not</code>.</p><pre><code>print(17 // 5)  # 3\nprint(17 % 5)   # 2\nprint(2 ** 3)   # 8</code></pre>" },
        { id: "op2", kind: "ex", title: "Whole division and remainder", body: "<p>Split 50 minutes into hours and leftover minutes (60 minutes per hour).</p>",
          task: "Create <code>hours</code> and <code>mins</code> from <code>total = 50</code> using <code>//</code> and <code>%</code>.", start: "total = 50\n", hint: "hours = total // 60\nmins = total % 60",
          test: "assert hours == 0, \"hours should be 0\"\nassert mins == 50, \"mins should be 50\"" },
        { id: "op3", kind: "ex", title: "Logic gate", body: "<p><code>and</code> needs both sides true. <code>or</code> needs one. <code>not</code> flips a value.</p>",
          task: "Create <code>ok</code> that is <code>True</code> when <code>age &gt;= 18</code> and <code>has_ticket</code> is true.", start: "age = 20\nhas_ticket = True\n", hint: "ok = age >= 18 and has_ticket",
          test: "assert ok is True, \"ok should be True\"" },
        { id: "op4", kind: "ex", title: "Checkpoint: power bill", body: "<p>Cost is base plus units times rate.</p>",
          task: "Create <code>bill</code> = <code>base + units * rate</code>.", start: "base = 30\nunits = 12\nrate = 2.5\n", hint: "bill = base + units * rate",
          test: "assert abs(bill - 60.0) < 1e-9, \"bill should be 60.0\"" },
      ]
    },
    {
      id: "types", title: "Data types", goal: "List, tuple, set, dictionary",
      steps: [
        { id: "ty1", kind: "learn", title: "Four containers", body: "<p>A <b>list</b> <code>[1, 2]</code> can change. A <b>tuple</b> <code>(1, 2)</code> cannot. A <b>set</b> <code>{1, 2}</code> keeps unique items with no order. A <b>dictionary</b> <code>{\"a\": 1}</code> looks up by key.</p><pre><code>tags = {\"ml\", \"data\", \"ml\"}\nprint(tags)  # {'ml', 'data'}</code></pre>" },
        { id: "ty2", kind: "ex", title: "Tuple unpack", body: "<p>Assign several names from one tuple in one line.</p>",
          task: "Unpack <code>point</code> into <code>x</code> and <code>y</code>.", start: "point = (3, 7)\n", hint: "x, y = point",
          test: "assert x == 3 and y == 7, \"x should be 3 and y should be 7\"" },
        { id: "ty3", kind: "ex", title: "Set of unique words", body: "<p><code>set(list)</code> drops duplicates. <code>.add()</code> inserts one item.</p>",
          task: "Create <code>unique</code> as a set of the words in <code>words</code>, then add <code>\"tea\"</code>.", start: "words = [\"tea\", \"milk\", \"tea\"]\n", hint: "unique = set(words)\nunique.add(\"tea\")",
          test: "assert unique == {\"tea\", \"milk\"}, \"unique should be tea and milk\"" },
        { id: "ty4", kind: "ex", title: "Checkpoint: dict get", body: "<p><code>.get(key, default)</code> returns the default when the key is missing.</p>",
          task: "Create <code>price</code> = the price of <code>\"cake\"</code> from <code>menu</code>, or <code>0</code> if missing.", start: "menu = {\"tea\": 8, \"coffee\": 12}\n", hint: "price = menu.get(\"cake\", 0)",
          test: "assert price == 0, \"price should be 0\"" },
      ]
    },
    {
      id: "decide", title: "Decisions", goal: "if, elif, and else",
      steps: [
        { id: "de1", kind: "learn", title: "Choose a branch", body: "<p><code>if</code> runs a block when a condition is true. <code>elif</code> checks the next case. <code>else</code> catches the rest. Indent with 4 spaces.</p><pre><code>if score &gt;= 90:\n    grade = \"A\"\nelif score &gt;= 70:\n    grade = \"B\"\nelse:\n    grade = \"C\"</code></pre>" },
        { id: "de2", kind: "ex", title: "Pass or retry", body: "<p>Compare with <code>&gt;=</code>.</p>",
          task: "Create <code>status</code>: <code>\"pass\"</code> if <code>score &gt;= 60</code>, else <code>\"retry\"</code>.", start: "score = 72\n", hint: "status = \"pass\" if score >= 60 else \"retry\"",
          test: "assert status == \"pass\", \"status should be pass\"" },
        { id: "de3", kind: "ex", title: "Checkpoint: ticket price", body: "<p>Children under 12 pay 20, everyone else pays 40.</p>",
          task: "Create <code>fare</code> from <code>age</code> using <code>if/else</code>.", start: "age = 10\n", hint: "if age < 12:\n    fare = 20\nelse:\n    fare = 40",
          test: "assert fare == 20, \"fare should be 20\"" },
      ]
    },
    {
      id: "loops", title: "Loops", goal: "for, while, break, continue",
      steps: [
        { id: "lp1", kind: "learn", title: "Repeat work", body: "<p>A <code>for</code> loop visits each item. A <code>while</code> loop keeps going while a condition is true. <code>break</code> leaves early; <code>continue</code> skips to the next turn.</p><pre><code>n = 0\nwhile n &lt; 3:\n    n += 1</code></pre>" },
        { id: "lp2", kind: "ex", title: "Sum with while", body: "<p>Add 1, then 2, then 3 into a running total.</p>",
          task: "Using a <code>while</code> loop, create <code>total</code> = 1+2+3.", start: "total = 0\nn = 1\n", hint: "while n <= 3:\n    total += n\n    n += 1",
          test: "assert total == 6, \"total should be 6\"" },
        { id: "lp3", kind: "ex", title: "Skip zeros", body: "<p>Use <code>continue</code> to skip an item.</p>",
          task: "Create <code>positive</code>: only the values from <code>nums</code> that are above 0, in order.", start: "nums = [3, 0, -1, 4]\n", hint: "positive = []\nfor n in nums:\n    if n <= 0:\n        continue\n    positive.append(n)",
          test: "assert positive == [3, 4], \"positive should be [3, 4]\"" },
        { id: "lp4", kind: "ex", title: "Checkpoint: squares list", body: "<p>Start empty, append in a <code>for</code> loop over <code>range</code>.</p>",
          task: "Create <code>squares</code>: the squares of 1 to 5.", start: "squares = []\n", hint: "for n in range(1, 6):\n    squares.append(n * n)",
          test: "assert squares == [1, 4, 9, 16, 25], \"squares should be [1, 4, 9, 16, 25]\"" },
      ]
    },
    {
      id: "funcs", title: "Functions", goal: "Name a step and reuse it",
      steps: [
        { id: "f1", kind: "learn", title: "def and return", body: "<p>A <b>function</b> is a reusable step. <code>def</code> names it, <code>return</code> sends a value back. A default such as <code>punctuation=\"!\"</code> is used when the caller leaves it out.</p><pre><code>def greet(name, punctuation=\"!\"):\n    return f\"Hello, {name}{punctuation}\"</code></pre>" },
        { id: "f2", kind: "ex", title: "Area", body: "<p>The area of a rectangle is width times height.</p>",
          task: "Write <code>area(width, height)</code> that returns the area.", start: "", hint: "def area(width, height):\n    return width * height",
          test: "assert area(3, 4) == 12, \"area(3, 4) should be 12\"\nassert area(2, 5) == 10, \"area(2, 5) should be 10\"" },
        { id: "f3", kind: "ex", title: "Greeting with a default", body: "<p>Give a parameter a default with <code>=</code> in the <code>def</code> line.</p>",
          task: "Write <code>greet(name, punctuation=\"!\")</code> that returns <code>Hello, Noa!</code> for <code>greet(\"Noa\")</code>.", start: "", hint: "def greet(name, punctuation=\"!\"):\n    return f\"Hello, {name}{punctuation}\"",
          test: "assert greet(\"Noa\") == \"Hello, Noa!\", \"greet('Noa') should be Hello, Noa!\"\nassert greet(\"Noa\", \"?\") == \"Hello, Noa?\", \"the second argument replaces the punctuation\"" },
        { id: "f4", kind: "ex", title: "Checkpoint: discount", body: "<p>A 10% discount on 200 leaves 90% of it.</p>",
          task: "Write <code>discount(price, percent=10)</code> that returns the price after the discount.", start: "", hint: "def discount(price, percent=10):\n    return price * (1 - percent / 100)",
          test: "assert abs(discount(200) - 180) < 1e-9, \"discount(200) should be 180\"\nassert abs(discount(80, 25) - 60) < 1e-9, \"discount(80, 25) should be 60\"" },
      ]
    },
    {
      id: "range", title: "Range", goal: "Count with range()",
      steps: [
        { id: "r1", kind: "learn", title: "start, stop, step", body: "<p><code>range(stop)</code> counts from 0 up to but not including <code>stop</code>. <code>range(start, stop)</code> sets the start. <code>range(start, stop, step)</code> can skip or go backwards.</p><pre><code>list(range(1, 5))      # [1, 2, 3, 4]\nlist(range(0, 10, 3))  # [0, 3, 6, 9]</code></pre>" },
        { id: "r2", kind: "ex", title: "Odd numbers", body: "<p>Start at 1 and step by 2.</p>",
          task: "Create <code>odds</code> = the odd numbers from 1 to 9 as a list.", start: "", hint: "odds = list(range(1, 10, 2))",
          test: "assert odds == [1, 3, 5, 7, 9], \"odds should be [1, 3, 5, 7, 9]\"" },
        { id: "r3", kind: "ex", title: "Checkpoint: countdown", body: "<p>A negative step counts down.</p>",
          task: "Create <code>down</code> = <code>[5, 4, 3, 2, 1]</code> using <code>range</code>.", start: "", hint: "down = list(range(5, 0, -1))",
          test: "assert down == [5, 4, 3, 2, 1], \"down should be 5..1\"" },
      ]
    },
    {
      id: "oop", title: "Classes and objects", goal: "Build your own types",
      steps: [
        { id: "o1", kind: "learn", title: "class, self, inheritance", body: "<p>A <b>class</b> is a blueprint. <code>__init__</code> runs when you create an object. <code>self</code> is that object. A subclass can reuse another class and override a method (polymorphism: same method name, different behaviour).</p><pre><code>class Dog:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return \"woof\"</code></pre>" },
        { id: "o2", kind: "ex", title: "A simple class", body: "<p>Store data on <code>self</code> in <code>__init__</code>.</p>",
          task: "Write class <code>Book</code> with <code>__init__(self, title, pages)</code> storing both. Create <code>b</code> = <code>Book(\"Data\", 120)</code>.", start: "", hint: "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\nb = Book(\"Data\", 120)",
          test: "assert b.title == \"Data\" and b.pages == 120, \"b should hold title Data and pages 120\"" },
        { id: "o3", kind: "ex", title: "Inheritance", body: "<p>Subclass with <code>class Child(Parent):</code>. Override a method to change behaviour.</p>",
          task: "Given <code>Animal</code>, write <code>Cat</code> that inherits and <code>speak</code> returns <code>\"meow\"</code>. Create <code>c = Cat()</code>.", start: "class Animal:\n    def speak(self):\n        return \"...\"\n", hint: "class Cat(Animal):\n    def speak(self):\n        return \"meow\"\nc = Cat()",
          test: "assert isinstance(c, Animal), \"Cat should inherit from Animal\"\nassert c.speak() == \"meow\", \"c.speak() should be meow\"" },
        { id: "o4", kind: "ex", title: "Checkpoint: same call, different result", body: "<p>Polymorphism: call <code>.speak()</code> on different objects.</p>",
          task: "Create list <code>sounds</code> = <code>[a.speak() for a in animals]</code>.", start: "class Animal:\n    def speak(self):\n        return \"...\"\nclass Dog(Animal):\n    def speak(self):\n        return \"woof\"\nclass Bird(Animal):\n    def speak(self):\n        return \"chirp\"\nanimals = [Dog(), Bird(), Animal()]\n", hint: "sounds = [a.speak() for a in animals]",
          test: "assert sounds == [\"woof\", \"chirp\", \"...\"], \"sounds should be woof, chirp, ...\"" },
      ]
    },
    {
      id: "text", title: "Strings", goal: "Operators and string methods",
      steps: [
        { id: "t1", kind: "learn", title: "Methods and slices", body: "<p>Text has <b>methods</b> such as <code>.upper()</code> and <code>.strip()</code>. A <b>slice</b> takes part of it: <code>\"Python\"[:3]</code> is <code>\"Pyt\"</code>. <code>+</code> joins, <code>*</code> repeats.</p><pre><code>city = \"  tel aviv  \"\nprint(city.strip().title())</code></pre>" },
        { id: "t2", kind: "ex", title: "Clean a city name", body: "<p>Chain methods one after another.</p>",
          task: "Create <code>clean</code> from <code>city</code> with spaces removed and each word capitalised.", start: "city = \"  tel aviv  \"\n", hint: "clean = city.strip().title()",
          test: "assert clean == \"Tel Aviv\", \"clean should be Tel Aviv\"" },
        { id: "t3", kind: "ex", title: "Cut out the year", body: "<p>Positions start at 0.</p>",
          task: "Create <code>year</code> with the four characters of the year, as text.", start: "code = \"PY-2026-07\"\n", hint: "year = code[3:7]",
          test: "assert year == \"2026\", \"year should be the text 2026\"" },
        { id: "t4", kind: "ex", title: "Checkpoint: initials", body: "<p>Join first letters with <code>\"\".join()</code>.</p>",
          task: "Create <code>initials</code> from <code>words</code>: first letter of each word, capitals, no spaces. Answer <code>TQBF</code>.", start: "words = \"the quick brown fox\".split()\n", hint: "initials = \"\".join(w[0].upper() for w in words)",
          test: "assert initials == \"TQBF\", \"initials should be TQBF\"" },
      ]
    },
    {
      id: "arrays", title: "Arrays", goal: "Typed numeric arrays",
      steps: [
        { id: "ar1", kind: "learn", title: "array vs list", body: "<p>Everyday Python uses a <b>list</b>. The standard <code>array</code> module stores many numbers of <i>one</i> type in less memory. Type code <code>\"i\"</code> means signed integers, <code>\"d\"</code> means floats. For heavy maths, people later use NumPy.</p><pre><code>from array import array\nxs = array(\"i\", [1, 2, 3])\nxs.append(4)</code></pre>" },
        { id: "ar2", kind: "ex", title: "Build an int array", body: "<p>Import <code>array</code>, then create one with a type code and a list of values.</p>",
          task: "Create <code>xs</code> as an <code>array(\"i\", ...)</code> holding 10, 20, 30.", start: "from array import array\n", hint: "xs = array(\"i\", [10, 20, 30])",
          test: "from array import array as _A\nassert isinstance(xs, _A) and xs.typecode == \"i\", \"xs should be an int array\"\nassert list(xs) == [10, 20, 30], \"xs should hold 10, 20, 30\"" },
        { id: "ar3", kind: "ex", title: "Checkpoint: remove and copy", body: "<p><code>.pop(i)</code> removes by index. <code>.tolist()</code> makes a normal list copy.</p>",
          task: "From <code>xs</code>, remove the middle value (index 1), then create <code>copy</code> as a list of what remains.", start: "from array import array\nxs = array(\"i\", [1, 2, 3])\n", hint: "xs.pop(1)\ncopy = xs.tolist()",
          test: "assert list(xs) == [1, 3], \"xs should be [1, 3]\"\nassert copy == [1, 3], \"copy should be [1, 3]\"" },
      ]
    },
    {
      id: "mathm", title: "Math module", goal: "Roots, rounding, trigonometry",
      steps: [
        { id: "m1", kind: "learn", title: "import math", body: "<p>The <code>math</code> module adds functions the built-ins do not cover: <code>sqrt</code>, <code>ceil</code>, <code>floor</code>, and trigonometry in <b>radians</b> (<code>math.radians(90)</code> converts degrees).</p><pre><code>import math\nprint(math.sqrt(144))\nprint(math.sin(math.radians(90)))</code></pre>" },
        { id: "m2", kind: "ex", title: "Root and ceiling", body: "<p><code>ceil</code> rounds up to the next whole number.</p>",
          task: "Create <code>root</code> = square root of 81, and <code>up</code> = ceil of 4.2.", start: "import math\n", hint: "root = math.sqrt(81)\nup = math.ceil(4.2)",
          test: "assert root == 9.0, \"root should be 9.0\"\nassert up == 5, \"up should be 5\"" },
        { id: "m3", kind: "ex", title: "Checkpoint: sine of 90 degrees", body: "<p>Convert degrees to radians first.</p>",
          task: "Create <code>s</code> = <code>math.sin(math.radians(90))</code>.", start: "import math\n", hint: "s = math.sin(math.radians(90))",
          test: "assert abs(s - 1.0) < 1e-9, \"sin(90 degrees) should be 1\"" },
      ]
    },
    {
      id: "files", title: "Files", goal: "Read and write text",
      steps: [
        { id: "fi1", kind: "learn", title: "File-like objects", body: "<p>Real programs use <code>open(path, mode)</code> with modes <code>\"r\"</code> (read), <code>\"w\"</code> (write), <code>\"a\"</code> (append). Prefer <code>with open(...) as f:</code> so the file closes itself. Here we use <code>io.StringIO</code>, an in-memory file with the same methods, so the exercise works in the browser and in Jupyter.</p><pre><code>import io\nf = io.StringIO(\"one\\ntwo\\n\")\nprint(f.read())</code></pre>" },
        { id: "fi2", kind: "ex", title: "Read all text", body: "<p><code>.read()</code> returns the whole content as one string.</p>",
          task: "Create <code>text</code> by reading everything from <code>f</code>.", start: "import io\nf = io.StringIO(\"alpha\\nbeta\\n\")\n", hint: "text = f.read()",
          test: "assert text == \"alpha\\nbeta\\n\", \"text should be the full content\"" },
        { id: "fi3", kind: "ex", title: "Write lines", body: "<p><code>.write</code> adds text. <code>.getvalue()</code> on StringIO returns what was written.</p>",
          task: "Write <code>hello\\n</code> then <code>world\\n</code> to <code>f</code>, then create <code>out</code> = <code>f.getvalue()</code>.", start: "import io\nf = io.StringIO()\n", hint: "f.write(\"hello\\n\")\nf.write(\"world\\n\")\nout = f.getvalue()",
          test: "assert out == \"hello\\nworld\\n\", \"out should be hello then world\"" },
      ]
    },
    {
      id: "csvf", title: "CSV files", goal: "Rows of comma-separated values",
      steps: [
        { id: "c1", kind: "learn", title: "csv.reader and writer", body: "<p>CSV is a common table format. The <code>csv</code> module reads and writes rows. <code>csv.DictReader</code> uses the header row as keys.</p><pre><code>import csv, io\nbuf = io.StringIO(\"name,qty\\ntea,2\\n\")\nfor row in csv.DictReader(buf):\n    print(row[\"name\"], row[\"qty\"])</code></pre>" },
        { id: "c2", kind: "ex", title: "Read rows", body: "<p>Each row from <code>csv.reader</code> is a list of strings.</p>",
          task: "Create <code>rows</code> = <code>list(csv.reader(buf))</code>.", start: "import csv, io\nbuf = io.StringIO(\"a,b\\n1,2\\n\")\n", hint: "rows = list(csv.reader(buf))",
          test: "assert rows == [[\"a\", \"b\"], [\"1\", \"2\"]], \"rows should be two lists\"" },
        { id: "c3", kind: "ex", title: "Checkpoint: DictReader", body: "<p>Header names become dictionary keys.</p>",
          task: "Create <code>items</code> = <code>list(csv.DictReader(buf))</code>, then <code>first_name</code> = the name in the first row.", start: "import csv, io\nbuf = io.StringIO(\"name,qty\\ntea,2\\ncoffee,1\\n\")\n", hint: "items = list(csv.DictReader(buf))\nfirst_name = items[0][\"name\"]",
          test: "assert len(items) == 2, \"two data rows\"\nassert first_name == \"tea\", \"first_name should be tea\"" },
      ]
    },
    {
      id: "errors", title: "Exceptions", goal: "try, except, and clear failures",
      steps: [
        { id: "e1", kind: "learn", title: "try and except", body: "<p>When code might fail, wrap it in <code>try</code>. If it fails, <code>except</code> runs instead of stopping the program. You can also <code>raise</code> your own error.</p><pre><code>try:\n    n = int(\"abc\")\nexcept ValueError:\n    n = 0</code></pre>" },
        { id: "e2", kind: "ex", title: "Safe number", body: "<p><code>int(\"abc\")</code> raises <code>ValueError</code>.</p>",
          task: "Write <code>safe_int(text)</code> that returns the number, or <code>0</code> if it is not a number.", start: "", hint: "def safe_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0",
          test: "assert safe_int(\"42\") == 42, \"safe_int('42') should be 42\"\nassert safe_int(\"abc\") == 0, \"safe_int('abc') should be 0\"" },
        { id: "e3", kind: "ex", title: "Checkpoint: average of nothing", body: "<p>An empty list has no average.</p>",
          task: "Write <code>average(values)</code> that returns 0 for an empty list, and the average otherwise.", start: "", hint: "def average(values):\n    if not values:\n        return 0\n    return sum(values) / len(values)",
          test: "assert average([]) == 0, \"average of an empty list should be 0\"\nassert average([2, 4]) == 3, \"average([2, 4]) should be 3\"" },
      ]
    },
    {
      id: "project", title: "Mini project: shopping cart", goal: "Put several skills together",
      steps: [
        { id: "p1", kind: "learn", title: "Combine the pieces", body: "<p>A cart is a list of <code>(name, price, qty)</code> tuples. Each line costs <code>price * qty</code>. Totals over 100 get 10% off.</p>" },
        { id: "p2", kind: "ex", title: "Cart total", body: "<p>Round the result to 2 decimals with <code>round(x, 2)</code>.</p>",
          task: "Write <code>cart_total(items)</code> that returns the total after the discount, rounded to 2 decimals.", start: "", hint: "def cart_total(items):\n    total = sum(price * qty for _, price, qty in items)\n    if total > 100:\n        total = total * 0.9\n    return round(total, 2)",
          test: "assert cart_total([(\"pen\", 5, 2), (\"book\", 90, 1)]) == 100, \"a total of exactly 100 gets no discount\"\nassert cart_total([(\"tv\", 200, 1)]) == 180.0, \"200 gets 10 percent off\"" },
      ]
    },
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
          <div class="pg-code sqc-code"></div>
          <div class="sqc-result" data-result hidden></div>
          <div class="dc-bar sqc-actions">
            <button class="btn" data-run>Run</button>
            <button class="btn ghost" data-submit>Check</button>
            <button class="btn ghost" data-reset title="Back to the starting code">Reset</button>
            <span data-status>Shift+Enter runs · Ctrl+Enter checks</span>
          </div>
          <div class="sqc-pane" data-pane></div>
        </section>
      </div>`;

    const $ = s => main.querySelector(s);
    const text = $("[data-text]"), pane = $("[data-pane]"), status = $("[data-status]");
    const ta = document.createElement("textarea");
    ta.className = "dc-editor";
    ta.spellcheck = false;
    ta.autocapitalize = "off";
    ta.autocomplete = "off";
    ta.setAttribute("aria-label", "Python code");
    $(".sqc-code").appendChild(ta);
    // Same colored editor as the Playground: a highlight layer under a transparent textarea.
    if (window.NOTEBOOK && window.NOTEBOOK.attachHighlight) window.NOTEBOOK.attachHighlight(ta, { lines: true });
    // Fill the editor panel height; do not grow the page (one-screen course layout).
    const fit = () => {
      const wrap = ta.parentNode;
      if (!wrap) return;
      const h = Math.max(120, wrap.clientHeight);
      ta.style.height = h + "px";
      if (ta._hl) ta._hl();
    };

    const saveCode = () => { code(); store(state); };
    const code = () => { state.code[STEPS[pos].id] = ta.value; };
    ta.addEventListener("input", () => { if (ta._hl) ta._hl(); fit(); saveCode(); });
    ta.addEventListener("keydown", e => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); return; }
      if (e.key === "Enter" && e.shiftKey) { e.preventDefault(); run(); return; }
      if (e.key === "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.defaultPrevented) {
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

    function colorCode(src) {
      if (window.NOTEBOOK && window.NOTEBOOK.highlight) return window.NOTEBOOK.highlight(src);
      return esc(src);
    }
    function paintStaticCode(root) {
      root.querySelectorAll("pre > code").forEach(codeEl => {
        const pre = codeEl.parentElement;
        if (pre.classList.contains("hl")) return;
        const colored = document.createElement("pre");
        colored.className = "hl sqc-static-code";
        colored.setAttribute("aria-hidden", "false");
        colored.innerHTML = colorCode(codeEl.textContent.replace(/\n+$/, ""));
        pre.replaceWith(colored);
      });
    }
    function show() {
      const s = STEPS[pos];
      const next = pos < STEPS.length - 1;
      let body = `<p class="sqc-kind">${esc(s.moduleTitle)} &middot; ${s.kind === "learn" ? "Lesson" : "Exercise"}</p><h2>${esc(s.title)}</h2>${s.body || ""}`;
      if (s.kind === "ex") {
        body += `<div class="sqc-task"><b>Task</b><p>${s.task}</p></div><details><summary>Hint</summary><pre class="hl sqc-static-code">${colorCode(s.hint)}</pre></details><div data-feedback></div>`;
        if (state.done[s.id]) body += `<p class="good">Solved.</p>`;
      } else {
        body += `<p><button class="btn" data-continue>${state.done[s.id] ? "Continue" : "Mark as read and continue"}</button></p>`;
      }
      text.innerHTML = body;
      paintStaticCode(text);
      // Copy button on hint and lesson samples (same pattern as the SQL Course).
      text.querySelectorAll("pre").forEach(pre => {
        if (pre.closest(".sqc-pre-wrap")) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sqc-copy";
        b.textContent = "Copy";
        b.addEventListener("click", () => {
          const code = (pre.querySelector("code") || pre).textContent.replace(/\s+$/, "");
          const done = () => { b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy"; }, 1500); };
          const fb = () => {
            const t = document.createElement("textarea");
            t.value = code;
            t.style.position = "fixed";
            t.style.opacity = "0";
            document.body.appendChild(t);
            t.select();
            try { document.execCommand("copy"); } catch (e) { /* ignore */ }
            t.remove();
            done();
          };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, fb);
          else fb();
        });
        const w = document.createElement("div");
        w.className = "sqc-pre-wrap";
        pre.parentNode.insertBefore(w, pre);
        w.appendChild(pre);
        w.appendChild(b);
      });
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
      if (ta._hl) ta._hl();
      fit();
      $("[data-result]").hidden = true;
      pane.innerHTML = "";
      status.textContent = s.kind === "ex" ? "Shift+Enter runs · Ctrl+Enter checks" : "Try the example here, or read on";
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
    $("[data-reset]").onclick = () => { ta.value = STEPS[pos].start || ""; if (ta._hl) ta._hl(); fit(); saveCode(); ta.focus(); };
    $("[data-prev]").onclick = () => go(pos - 1);
    $("[data-next]").onclick = () => go(pos + 1);
    window.addEventListener("resize", fit);
    go(pos);
    requestAnimationFrame(fit);
  }

  window.PYCOURSE = { render, count: () => STEPS.length, steps: STEPS, modules: MODULES.map(m => ({ id: m.id, title: m.title, steps: m.steps.length })) };
})();
