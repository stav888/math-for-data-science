// Beginner -> Expert: Python core part 1 (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("python-basics", {
  b: { h: "Variables, numbers and printing", t: R`
    <p>A <b>variable</b> is a name that points to a value. <code>print()</code> shows a value on screen.</p>
    <pre><code>price = 12
count = 3
total = price * count
print(total)   # 36</code></pre>
    <p>The sign <code>=</code> means "store this", not "is equal to". Python reads top to bottom, one line at a time.</p>`,
    q: N("price = 12, count = 3, total = price * count. What does print(total) show?", 36, "12 × 3 = 36.", "Multiply the two.") },
  a: { h: "Types, operators and clean style", t: R`
    <p>Main types: <code>int</code> (whole), <code>float</code> (decimal), <code>str</code> (text), <code>bool</code> (True/False). Check with <code>type(x)</code>.</p>
    <ul><li><code>/</code> true division (<code>7/2 = 3.5</code>), <code>//</code> floor division (<code>3</code>), <code>%</code> remainder (<code>1</code>), <code>**</code> power.</li><li>Convert with <code>int("5")</code>, <code>float("2.5")</code>, <code>str(10)</code>.</li></ul>
    <p>Choose meaningful names (<code>total_price</code>, not <code>x</code>), use <code>snake_case</code>, and add short comments that explain <i>why</i>, not what.</p>`,
    q: N("What is 17 % 5 in Python?", 2, "17 = 3·5 + 2.", "It is the remainder.") },
  e: { h: "Names, objects and mutability", t: R`
    <p>Python variables are <b>labels attached to objects</b>, not boxes holding values. <code>b = a</code> makes a second label for the same object. For immutable objects (numbers, strings, tuples) that is harmless; for mutable ones (lists, dicts) a change through one label is visible through the other.</p>
    <p><code>is</code> checks identity (same object), <code>==</code> checks equal value. Compare to <code>None</code> with <code>is</code>.</p>
    <p><b>Scope:</b> names are looked up Local → Enclosing → Global → Built-in (LEGB). Avoid shadowing built-ins such as <code>list</code> or <code>sum</code>.</p>
    <p>Use f-strings for readable output: <code>f"{total:.2f}"</code>. Small ints and strings may be cached, so never rely on <code>is</code> for numbers.</p>`,
    q: C("a = [1, 2]; b = a; b.append(3). What is a?", ["[1, 2]", "[1, 2, 3]", "[3]", "Error"], 1, "a and b are the same list object.") }
});

LV("python-lists", {
  b: { h: "An ordered collection", t: R`
    <p>A <b>list</b> holds several values in order, written with square brackets. Counting starts at 0.</p>
    <pre><code>nums = [10, 20, 30]
print(nums[0])    # 10
nums.append(40)   # add at the end
print(len(nums))  # 4</code></pre>`,
    q: N("nums = [10, 20, 30]; what is nums[1]?", 20, "Index 1 is the second item.", "Counting starts at 0.") },
  a: { h: "Slicing, methods and loops", t: R`
    <ul><li>Slice: <code>nums[1:3]</code> = items at index 1 and 2 (end is excluded). <code>nums[-1]</code> is the last.</li><li><code>append(x)</code>, <code>insert(i, x)</code>, <code>remove(x)</code>, <code>pop()</code>, <code>sort()</code>, <code>reverse()</code>.</li><li><code>sorted(nums)</code> returns a new list; <code>nums.sort()</code> changes the original and returns <code>None</code>.</li></ul>
    <pre><code>for n in nums:
    print(n * 2)</code></pre>
    <p>Handy: <code>sum(nums)</code>, <code>min</code>, <code>max</code>, <code>len</code>, and <code>x in nums</code>.</p>`,
    q: N("nums = [5, 8, 2, 9]. What is len(nums[1:3])?", 2, "The slice has items at index 1 and 2.", "End index is excluded.") },
  e: { h: "Copies, cost and the right container", t: R`
    <p><b>Shallow vs deep copy.</b> <code>b = a[:]</code> or <code>a.copy()</code> copies the outer list only; nested lists are still shared. Use <code>copy.deepcopy</code> when nesting matters. Beware <code>[[0]*3]*3</code>, which repeats the <i>same</i> inner list three times.</p>
    <p><b>Costs.</b> Index and append at the end: $O(1)$. Insert or delete in the middle, and <code>x in list</code>: $O(n)$. For many membership tests use a <code>set</code>; for queues use <code>collections.deque</code>.</p>
    <p><b>Mutating while looping</b> over the same list skips items; loop over a copy or build a new list with a comprehension.</p>
    <p>For numeric work prefer NumPy arrays (typed, vectorised, far faster).</p>`,
    q: C("Which is fastest for checking membership many times?", ["list", "set", "string", "sorted list with a loop"], 1, "Sets use hashing: about O(1) per check.") }
});

LV("py-strings", {
  b: { h: "Text in Python", t: R`
    <p>A <b>string</b> is text in quotes. Join with <code>+</code>, repeat with <code>*</code>, measure with <code>len()</code>.</p>
    <pre><code>name = "data"
print(name.upper())   # DATA
print(name[0])        # d
print(len(name))      # 4</code></pre>`,
    q: N('len("data science")?', 12, "data (4) + the space (1) + science (7) = 12.", "Count the space too.") },
  a: { h: "Methods, slicing and f-strings", t: R`
    <ul><li><code>strip()</code>, <code>lower()</code>, <code>replace(a,b)</code>, <code>split(",")</code>, <code>",".join(items)</code>, <code>startswith()</code>, <code>find()</code>.</li><li>Slicing works like lists: <code>s[0:4]</code>, <code>s[::-1]</code> reverses.</li><li><b>f-strings</b>: <code>f"{name} has {n} items, {p:.1%}"</code>.</li></ul>
    <p>Strings are <b>immutable</b>: methods return a new string, they do not change the old one. So <code>s.upper()</code> alone does nothing to <code>s</code>.</p>`,
    q: C('What does "a,b,c".split(",") return?', ['"abc"', '["a", "b", "c"]', '("a","b","c")', '"a b c"'], 1, "split cuts the text at each comma into a list.") },
  e: { h: "Unicode, encoding and efficiency", t: R`
    <p>Python 3 strings are sequences of Unicode code points. Bytes (<code>bytes</code>) are what files and networks carry; convert with <code>.encode("utf-8")</code> and <code>.decode("utf-8")</code>. Always state the encoding when reading files; a wrong one gives garbled text or errors. One visible character can be several code points (accents, emoji), so <code>len</code> may surprise you; use <code>unicodedata.normalize</code> before comparing.</p>
    <p><b>Efficiency:</b> repeated <code>s += x</code> in a loop can be slow; collect pieces in a list and <code>"".join(parts)</code>. Use <code>str.casefold()</code> for caseless comparison.</p>
    <p>For pattern matching use <code>re</code>; for large text pipelines, vectorised pandas <code>.str</code> methods.</p>`,
    q: C("Best way to build one long string from 100,000 pieces?", ["s += piece in a loop", "''.join(list_of_pieces)", "Repeated replace", "Convert to int"], 1, "join builds the result once.") }
});

LV("py-if", {
  b: { h: "Making decisions", t: R`
    <p><code>if</code> runs code only when a condition is true. Indentation (4 spaces) shows what belongs inside.</p>
    <pre><code>score = 72
if score >= 90:
    print("A")
elif score >= 70:
    print("B")
else:
    print("C")     # prints B</code></pre>`,
    q: C("score = 72 with the code above. What prints?", ["A", "B", "C", "Nothing"], 1, "72 is not ≥ 90 but is ≥ 70.") },
  a: { h: "Comparisons, and/or/not and truthiness", t: R`
    <ul><li>Compare: <code>== != &lt; &gt; &lt;= &gt;=</code>. Combine: <code>and</code>, <code>or</code>, <code>not</code>. Chain: <code>0 &lt; x &lt; 10</code>.</li><li><b>Truthiness:</b> empty things (<code>0</code>, <code>""</code>, <code>[]</code>, <code>None</code>) count as False; others as True. So <code>if items:</code> means "if the list is not empty".</li><li>One-line form: <code>label = "pass" if score &gt;= 50 else "fail"</code>.</li></ul>
    <p>Trap: <code>=</code> assigns, <code>==</code> compares.</p>`,
    q: C("Which value counts as False in an if?", ["[0]", "' '", "[]", "'0'"], 2, "An empty list is falsy; the others are non-empty.") },
  e: { h: "Short-circuiting, guards and match", t: R`
    <p><code>and</code>/<code>or</code> <b>short-circuit</b>: they stop as soon as the answer is known and return one of the operands, not strictly True/False. <code>name = user or "guest"</code> picks the default for an empty value. Put the cheap or safe test first: <code>if x and 1/x &gt; 2</code>.</p>
    <p><b>Guard clauses</b> keep code flat: return early on bad input instead of nesting many <code>if</code>s. For many branches use a dictionary lookup or <code>match</code>/<code>case</code> (Python 3.10+).</p>
    <p><b>Floating-point trap:</b> compare with <code>math.isclose(a, b)</code>, not <code>==</code>. For pandas use <code>&amp;</code>, <code>|</code> with parentheses, not <code>and</code>/<code>or</code>.</p>`,
    q: C("What does ('' or 'guest') evaluate to?", ["''", "'guest'", "True", "False"], 1, "or returns the first truthy operand.") }
});

LV("py-loops", {
  b: { h: "Repeating work", t: R`
    <p>A <code>for</code> loop repeats code for each item. <code>range(n)</code> gives 0 to n−1.</p>
    <pre><code>total = 0
for i in range(1, 5):
    total += i
print(total)   # 10</code></pre>`,
    q: N("Sum of range(1, 5), i.e. 1+2+3+4?", 10, "1 + 2 + 3 + 4 = 10.", "range(1, 5) stops before 5.") },
  a: { h: "enumerate, zip, break and continue", t: R`
    <ul><li><code>for i, x in enumerate(items)</code>: index and value together.</li><li><code>for a, b in zip(xs, ys)</code>: walk two lists in parallel (stops at the shorter).</li><li><code>break</code> exits the loop; <code>continue</code> skips to the next round.</li><li><code>for/else</code>: the else runs if no <code>break</code> happened.</li></ul>
    <p>Don't loop by index when you don't need the index. Prefer <code>for x in items</code>.</p>`,
    q: N("How many times does 'for i in range(3, 10)' run?", 7, "3, 4, 5, 6, 7, 8, 9 = 7 values.", "End minus start.") },
  e: { h: "Iteration protocol and performance", t: R`
    <p>A <code>for</code> loop asks an object for an <b>iterator</b> and calls <code>next()</code> until <code>StopIteration</code>. Anything iterable works: lists, files, dict keys, generators. Files and generators are lazy, so you can process data larger than memory.</p>
    <p><b>Performance:</b> Python loops are slow compared to NumPy/pandas vectorised operations (often 10-100×). Replace row-by-row loops with array operations, and avoid growing a DataFrame inside a loop.</p>
    <p><b>Avoid</b> changing a list while iterating over it. Use <code>itertools</code> (<code>chain</code>, <code>islice</code>, <code>groupby</code>, <code>product</code>) for clean, efficient loops. Profile before optimising.</p>`,
    q: C("Which is typically fastest for summing a million numbers?", ["A Python for loop", "np.sum on an array", "Recursion", "A while loop"], 1, "Vectorised C code is much faster than interpreted loops.") }
});

LV("py-functions", {
  b: { h: "Reusable named steps", t: R`
    <p>A <b>function</b> packages code so you can reuse it. Define with <code>def</code>, give it inputs (<b>parameters</b>), and send back a result with <code>return</code>.</p>
    <pre><code>def area(w, h):
    return w * h

print(area(3, 4))   # 12</code></pre>`,
    q: N("def area(w, h): return w * h. What is area(3, 4)?", 12, "3 × 4.", "Multiply.") },
  a: { h: "Defaults, return values and scope", t: R`
    <ul><li><b>Default values:</b> <code>def greet(name, punct="!")</code>.</li><li><b>Keyword arguments:</b> <code>area(h=4, w=3)</code>.</li><li><b>Return several values:</b> <code>return a, b</code> (a tuple).</li><li>No <code>return</code> means the function returns <code>None</code>.</li></ul>
    <p>Variables created inside a function are <b>local</b>; they vanish afterwards. Add a docstring (a string right under <code>def</code>) saying what the function does. Keep functions small and with one job.</p>`,
    q: C("A function without a return statement returns…", ["0", "''", "None", "An error"], 2, "Python returns None by default.") },
  e: { h: "Design, purity and the mutable-default trap", t: R`
    <p><b>The classic trap:</b> <code>def add(x, items=[])</code> creates the default list <i>once</i>, at definition time, so it is shared between calls. Use <code>items=None</code> and create the list inside.</p>
    <p><b>Pure functions</b> (output depends only on inputs, no side effects) are easy to test and reuse. Isolate input/output and randomness at the edges. Type hints (<code>def f(x: int) -&gt; float</code>) document intent and help tools.</p>
    <p><b>Recursion</b> needs a base case; Python limits depth (~1000). <b>Functions are objects</b>: pass them to other functions (<code>sorted(key=...)</code>), store them in dicts, return them (closures). Write tests (<code>pytest</code>) for edge cases: empty input, negatives, None.</p>`,
    q: C("Why is def f(x, items=[]) risky?", ["It is a syntax error", "The default list is shared across calls", "It is too slow", "It cannot return"], 1, "The default object is created once and mutated across calls.") }
});

LV("py-dicts", {
  b: { h: "Looking things up by name", t: R`
    <p>A <b>dictionary</b> stores key → value pairs. Look up by key instead of position.</p>
    <pre><code>ages = {"Dana": 30, "Omer": 25}
print(ages["Dana"])     # 30
ages["Noa"] = 28        # add</code></pre>`,
    q: N('ages = {"Dana": 30, "Omer": 25}; ages["Omer"] = ?', 25, "Look up the key Omer.", "Use the key, not a position.") },
  a: { h: "Safe access and iteration", t: R`
    <ul><li><code>d.get("x", 0)</code>: value or a default, no error. <code>d["x"]</code> raises <code>KeyError</code> if missing.</li><li><code>d.keys()</code>, <code>d.values()</code>, <code>d.items()</code> for loops: <code>for k, v in d.items():</code></li><li><code>"x" in d</code> checks keys.</li><li>Counting pattern: <code>counts[w] = counts.get(w, 0) + 1</code>, or use <code>collections.Counter</code>.</li></ul>
    <p>Keys must be hashable (strings, numbers, tuples); lists cannot be keys. Since Python 3.7 dicts keep insertion order.</p>`,
    q: N('counts = {"a": 2}; counts["a"] = counts.get("a", 0) + 1. What is counts["a"]?', 3, "2 + 1.", "Existing value plus one.") },
  e: { h: "Hashing, defaultdict and use in data work", t: R`
    <p>Dicts are hash tables: lookup, insert and delete take about $O(1)$ on average. That is why replacing a nested loop with a dict lookup often turns $O(n^2)$ into $O(n)$ (for example a join by key).</p>
    <p><code>defaultdict(list)</code> removes the "is the key there?" boilerplate for grouping. <code>dict(zip(keys, values))</code> builds from two lists. Merge with <code>a | b</code> (3.9+). Nested data maps to JSON directly.</p>
    <p><b>Pitfalls:</b> mutating a dict while iterating it raises an error; keys that compare equal must hash equal; floats as keys are risky. For records with a fixed shape prefer <code>dataclass</code>; for tables, pandas.</p>`,
    q: C("Which structure gives fast lookup by key?", ["list", "dict", "tuple", "string"], 1, "Dictionaries hash their keys.") }
});

LV("py-comprehensions", {
  b: { h: "Build a list in one line", t: R`
    <p>A <b>comprehension</b> creates a list by transforming items of another sequence.</p>
    <pre><code>squares = [n * n for n in range(1, 5)]
print(squares)   # [1, 4, 9, 16]</code></pre>
    <p>Read it as: "n times n, for each n in the range".</p>`,
    q: N("In [n * n for n in range(1, 5)], what is the last item?", 16, "4 × 4.", "The last n is 4.") },
  a: { h: "Filters, dict and set comprehensions", t: R`
    <ul><li>Filter: <code>[n for n in nums if n % 2 == 0]</code> keeps even numbers.</li><li>Transform + filter: <code>[n * 10 for n in nums if n &gt; 3]</code>.</li><li>Dict: <code>{w: len(w) for w in words}</code>. Set: <code>{x % 3 for x in nums}</code>.</li></ul>
    <p>Use them when they stay readable. If it needs several nested conditions, a normal loop is clearer.</p>`,
    q: N("How many items are in [n for n in range(10) if n % 3 == 0]?", 4, "0, 3, 6, 9.", "List the multiples of 3 below 10.") },
  e: { h: "Scope, generators and when not to use them", t: R`
    <p>A comprehension has its own scope; its loop variable does not leak. With <b>parentheses</b> it becomes a lazy <b>generator expression</b>: <code>sum(x*x for x in data)</code> uses almost no memory because nothing is stored.</p>
    <p><b>Nested:</b> <code>[x for row in matrix for x in row]</code> flattens: the loops read in the same order as nested <code>for</code> statements.</p>
    <p><b>Avoid</b> side effects inside comprehensions (printing, appending elsewhere) and giant one-liners. Prefer built-ins such as <code>any()</code>, <code>all()</code>, <code>map</code> only when clearer. In NumPy/pandas, vectorised expressions beat comprehensions in speed.</p>`,
    q: C("What is special about (x*x for x in data) with round brackets?", ["It builds a tuple immediately", "It is a lazy generator", "It is a syntax error", "It sorts the data"], 1, "Values are produced one at a time on demand.") }
});

LV("py-types", {
  b: { h: "Different kinds of values", t: R`
    <p>Every value has a <b>type</b>. <code>5</code> is an <code>int</code>, <code>5.0</code> a <code>float</code>, <code>"5"</code> a <code>str</code>, <code>True</code> a <code>bool</code>. They behave differently: <code>"5" + "5"</code> is <code>"55"</code> but <code>5 + 5</code> is <code>10</code>.</p>`,
    q: C('What is "5" + "5" in Python?', ["10", '"55"', "Error", "5"], 1, "Strings are joined, not added.") },
  a: { h: "Converting and checking types", t: R`
    <ul><li><code>int("42")</code>, <code>float("3.5")</code>, <code>str(7)</code>, <code>bool(0)</code> is False.</li><li><code>int(3.9)</code> is <code>3</code> (cuts off the decimals); <code>round(3.9)</code> is <code>4</code>.</li><li><code>isinstance(x, int)</code> checks a type; <code>type(x)</code> shows it.</li><li>Input from files and <code>input()</code> is always text; convert it before doing maths.</li></ul>
    <p>A failed conversion raises <code>ValueError</code>: catch it with <code>try/except</code>.</p>`,
    q: N("int(3.9) = ?", 3, "int truncates toward zero.", "It cuts, not rounds.") },
  e: { h: "Duck typing, type hints and numeric tower", t: R`
    <p>Python is <b>dynamically typed</b>: names have no fixed type; objects do. <b>Duck typing</b>: if it supports the needed operations, it works. Type hints (<code>list[int]</code>, <code>str | None</code>) add checkable documentation with tools like mypy, without changing runtime behaviour.</p>
    <p><b>bool is an int</b>: <code>True + True == 2</code>. <b>Integers are arbitrary precision</b> (no overflow), floats are 64-bit IEEE-754; NumPy has fixed-size types (<code>int32</code>, <code>float32</code>) that can overflow silently.</p>
    <p>For money use <code>decimal.Decimal</code> or integer cents; for exact fractions, <code>fractions.Fraction</code>. In pandas choose compact dtypes (<code>category</code>, <code>int32</code>) to save memory.</p>`,
    q: N("What is True + True in Python?", 2, "bool is a subclass of int.", "True counts as 1.") }
});

LV("py-floats", {
  b: { h: "Decimal numbers and rounding", t: R`
    <p>A <b>float</b> is a number with a decimal point. Use <code>round(x, 2)</code> to keep 2 decimals.</p>
    <pre><code>print(round(3.14159, 2))   # 3.14
print(10 / 4)              # 2.5</code></pre>`,
    q: N("round(3.14159, 2) = ?", 3.14, "Keep two decimals.", "Two digits after the point.", 0.001) },
  a: { h: "Why 0.1 + 0.2 is not 0.3", t: R`
    <p>Computers store floats in binary, and $0.1$ has no exact binary form (like $1/3$ in decimal). So <code>0.1 + 0.2</code> gives <code>0.30000000000000004</code>.</p>
    <ul><li>Compare with <code>math.isclose(a, b)</code> or <code>abs(a-b) &lt; 1e-9</code>.</li><li>Format for display: <code>f"{x:.2f}"</code>.</li><li><code>round()</code> uses banker's rounding: <code>round(2.5)</code> is <code>2</code>.</li></ul>`,
    q: C("Why does 0.1 + 0.2 != 0.3 in Python?", ["A Python bug", "Binary floats cannot store 0.1 exactly", "Because of rounding up", "Strings are involved"], 1, "Tiny representation errors add up.") },
  e: { h: "Error growth, special values and exact alternatives", t: R`
    <p>Floats have about 15-16 significant digits. Errors appear as: <b>rounding</b> (representation), <b>cancellation</b> (subtracting nearly equal numbers destroys precision), <b>absorption</b> (adding a tiny number to a huge one does nothing), and accumulation in long sums (<code>math.fsum</code> helps).</p>
    <p>Special values: <code>inf</code>, <code>-inf</code>, <code>nan</code> (and <code>nan != nan</code>; test with <code>math.isnan</code> or <code>np.isnan</code>). Division by zero raises in pure Python but gives <code>inf/nan</code> in NumPy with warnings.</p>
    <p>Use <code>Decimal</code> for exact decimal money, <code>Fraction</code> for exact ratios. In ML, <code>float32</code> halves memory but has only ~7 digits; mixed precision keeps stable sums in float32.</p>`,
    q: C("nan == nan evaluates to…", ["True", "False", "Error", "None"], 1, "NaN is not equal to anything, including itself.") }
});

LV("py-imports", {
  b: { h: "Borrowing ready-made tools", t: R`
    <p>A <b>module</b> is a file of ready-made code. <code>import</code> lets you use it.</p>
    <pre><code>import math
print(math.sqrt(16))   # 4.0</code></pre>
    <p>Popular libraries: <code>numpy</code>, <code>pandas</code>, <code>matplotlib</code>. Install with <code>pip install name</code>.</p>`,
    q: N("import math; math.sqrt(16) = ?", 4, "The square root of 16 is 4.", "What squared gives 16?") },
  a: { h: "Import styles and aliases", t: R`
    <ul><li><code>import numpy as np</code>: short standard alias.</li><li><code>from math import sqrt, pi</code>: bring specific names in.</li><li>Avoid <code>from x import *</code>: it hides where names come from and can overwrite yours.</li></ul>
    <p>Do not name your own file after a library (a file called <code>random.py</code> breaks <code>import random</code>). Keep imports at the top, grouped: standard library, third-party, your own.</p>`,
    q: C("Which is the standard alias for pandas?", ["pa", "pd", "pan", "p"], 1, "import pandas as pd.") },
  e: { h: "How imports work and packaging", t: R`
    <p>Python looks in <code>sys.modules</code> (cache), then along <code>sys.path</code>. A module runs once on first import; later imports reuse it. The guard <code>if __name__ == "__main__":</code> lets a file act as both a library and a script.</p>
    <p><b>Environments:</b> use a virtual environment per project (<code>python -m venv .venv</code>) and pin versions in <code>requirements.txt</code> or <code>pyproject.toml</code> so results reproduce. <b>Circular imports</b> (A imports B imports A) cause errors; restructure or import inside functions.</p>
    <p>Heavy imports slow start-up; import lazily when needed. Check licences and maintenance before adding a dependency.</p>`,
    q: C("What does if __name__ == '__main__': do?", ["Runs the block only when the file is executed directly", "Imports the file", "Deletes the file", "Runs on every import"], 0, "It separates script behaviour from import behaviour.") }
});

LV("py-while", {
  b: { h: "Repeat while something is true", t: R`
    <p><code>while</code> repeats as long as its condition stays true. Make sure something inside changes, or it never ends.</p>
    <pre><code>n = 1
while n &lt; 100:
    n = n * 2
print(n)   # 128</code></pre>`,
    q: N("Start n = 1, double while n < 100. What is n at the end?", 128, "1, 2, 4, …, 64, 128; 128 is not < 100.", "Keep doubling until it reaches 100 or more.") },
  a: { h: "Counters, sentinels and break", t: R`
    <ul><li>Use <code>for</code> when you know how many rounds; <code>while</code> when you wait for a condition (user input is valid, converged, queue empty).</li><li><code>while True:</code> with <code>break</code> inside is a common way to loop until a valid answer.</li><li>Always update the variable in the condition; otherwise you get an infinite loop (stop with Ctrl+C).</li></ul>
    <p>Typical use: an iterative algorithm that stops when the change is small: <code>while abs(new - old) &gt; 1e-6:</code>.</p>`,
    q: C("Loop with no change to its condition variable will…", ["Stop immediately", "Run forever", "Raise a syntax error", "Run once"], 1, "The condition stays true forever.") },
  e: { h: "Convergence loops and safety limits", t: R`
    <p>Numerical methods (Newton, gradient descent, bisection) are <code>while</code> loops that stop on a tolerance. Always add a <b>maximum iteration count</b> as a safety net so a bug or non-convergence cannot hang the program.</p>
    <p>Example (Newton for $\sqrt a$): <code>x = (x + a/x) / 2</code> until <code>abs(x*x - a) &lt; 1e-12</code>; it roughly doubles the correct digits each step.</p>
    <p><b>Loop invariants</b> (something that stays true each round) help you reason about correctness. Use the walrus operator <code>while (line := f.readline()):</code> for read-until-empty patterns. For event-driven code or async work consider <code>asyncio</code> rather than busy-waiting with sleeps.</p>`,
    q: C("Why add a maximum iteration count to a convergence loop?", ["To make it faster", "To avoid hanging if it never converges", "To change the answer", "It is required by Python"], 1, "It is a safety net against infinite loops.") }
});

LV("py-tuples-sets", {
  b: { h: "Fixed groups and unique items", t: R`
    <p>A <b>tuple</b> is a list that cannot change: <code>point = (3, 4)</code>. A <b>set</b> keeps only unique items and ignores order: <code>{1, 2, 2, 3}</code> becomes <code>{1, 2, 3}</code>.</p>`,
    q: N("How many items are in set([1, 2, 2, 3, 3, 3])?", 3, "Duplicates are removed.", "Count the unique values.") },
  a: { h: "Unpacking and set operations", t: R`
    <p><b>Unpacking:</b> <code>x, y = point</code>; swap with <code>a, b = b, a</code>. Functions that return several values return tuples.</p>
    <p><b>Set maths:</b> <code>a | b</code> union, <code>a &amp; b</code> intersection, <code>a - b</code> difference, <code>a ^ b</code> items in exactly one.</p>
    <p>Use a set to remove duplicates (<code>set(items)</code>) and for fast <code>in</code> checks. Tuples can be dict keys; lists cannot.</p>`,
    q: N("a = {1, 2, 3}, b = {2, 3, 4}. How many items are in a & b?", 2, "2 and 3 are shared.", "Intersection.") },
  e: { h: "Hashability, immutability and use cases", t: R`
    <p>Set members and dict keys must be <b>hashable</b>: immutable and with a stable hash. Tuples of hashables are hashable; lists and sets are not (use <code>frozenset</code>).</p>
    <p><b>Immutability</b> gives safety (no accidental change), allows caching and thread-safe sharing. A tuple containing a list is not deeply immutable: the list can still change.</p>
    <p><b>Use cases:</b> coordinates, records, multiple return values (tuples); deduplication, membership tests, finding common/different customers or tags (sets). Set operations are $O(\min(n,m))$ and replace slow nested loops. Sets are unordered; for ordered unique items use <code>dict.fromkeys(items)</code>. <code>namedtuple</code> and <code>dataclass(frozen=True)</code> give readable immutable records.</p>`,
    q: C("Which can be used as a dictionary key?", ["[1, 2]", "{1, 2}", "(1, 2)", "{'a': 1}"], 2, "Only immutable hashable objects qualify; (1, 2) is a tuple.") }
});

LV("py-loop-patterns", {
  b: { h: "Four loops you will write again and again", t: R`
    <ol><li><b>Count/sum:</b> start at 0, add inside the loop.</li><li><b>Find the largest:</b> keep the best so far.</li><li><b>Filter:</b> build a new list with items that pass.</li><li><b>Search:</b> stop with <code>break</code> when found.</li></ol>
    <pre><code>best = nums[0]
for n in nums:
    if n &gt; best:
        best = n</code></pre>`,
    q: N("nums = [4, 9, 2, 7]. What is best at the end of the loop above?", 9, "9 is the largest.", "Track the biggest seen.") },
  a: { h: "Accumulators, counters and two-pointer ideas", t: R`
    <ul><li>Accumulate into a list, dict or string; initialise <i>before</i> the loop.</li><li>Group counting: dict with <code>get</code>.</li><li>Running totals: <code>total += x; running.append(total)</code>.</li><li>Compare neighbours with <code>zip(xs, xs[1:])</code>.</li></ul>
    <p>Common bugs: initialising inside the loop (resets every round), off-by-one in ranges, and using the same name for the list and the item.</p>`,
    q: N("xs = [1, 3, 6]. Using zip(xs, xs[1:]), how many pairs are produced?", 2, "(1,3) and (3,6).", "One fewer than the length.") },
  e: { h: "From loops to vectorised thinking", t: R`
    <p>Each pattern has a standard tool: sum/min/max/any/all (built-ins), filter (comprehension or boolean mask), group (<code>Counter</code>, <code>groupby</code>), running totals (<code>itertools.accumulate</code>, <code>np.cumsum</code>), sliding windows (<code>np.lib.stride_tricks</code>, <code>rolling</code>). Recognising the pattern lets you replace a hand-written loop with a clearer, faster call.</p>
    <p><b>Complexity:</b> nested loops over the same data give $O(n^2)$; a dict or sort often brings it to $O(n)$ or $O(n\log n)$. Early exit (<code>any</code>, <code>break</code>) saves work on large inputs.</p>
    <p><b>Correctness:</b> test empty input, one item, duplicates and negative numbers.</p>`,
    q: C("Which tool gives running totals fast on an array?", ["np.cumsum", "np.sort", "np.unique", "len"], 0, "cumsum accumulates sums along the array.") }
});

LV("py-func-args", {
  b: { h: "Giving functions their inputs", t: R`
    <p>You can pass arguments by position (<code>power(2, 3)</code>) or by name (<code>power(base=2, exp=3)</code>). A <b>default</b> lets a caller skip an argument: <code>def power(base, exp=2)</code>.</p>`,
    q: N("def power(base, exp=2): return base ** exp. What is power(5)?", 25, "exp defaults to 2.", "Use the default exponent.") },
  a: { h: "*args and **kwargs", t: R`
    <ul><li><code>*args</code> collects extra positional arguments into a tuple: <code>def total(*nums): return sum(nums)</code>.</li><li><code>**kwargs</code> collects named ones into a dict.</li><li>Unpack when calling: <code>f(*list)</code>, <code>f(**dict)</code>.</li><li>Order: positional, defaults, <code>*args</code>, keyword-only, <code>**kwargs</code>.</li></ul>`,
    q: N("def total(*nums): return sum(nums). What is total(1, 2, 3)?", 6, "Sum of the tuple (1, 2, 3).", "Add all.") },
  e: { h: "Keyword-only, positional-only and API design", t: R`
    <p>A bare <code>*</code> makes later parameters <b>keyword-only</b>: <code>def f(x, *, verbose=False)</code>. A <code>/</code> makes earlier ones <b>positional-only</b>. They keep APIs clear and let you rename safely.</p>
    <p>Arguments are passed by <b>object reference</b>: a function can mutate a list you give it, which may surprise callers. Document it, or copy first.</p>
    <p>Use sensible defaults and few parameters; group related options in a dataclass. <code>functools.partial</code> pre-fills arguments; decorators often wrap <code>*args, **kwargs</code> to forward everything. Avoid mutable defaults.</p>`,
    q: C("A function receives a list and appends to it. The caller's list…", ["Is unchanged", "Is changed too", "Is deleted", "Becomes a tuple"], 1, "Both names point to the same object.") }
});

LV("py-lambda", {
  b: { h: "Tiny unnamed functions", t: R`
    <p>A <b>lambda</b> is a one-line function without a name: <code>double = lambda x: x * 2</code>. Then <code>double(4)</code> is <code>8</code>.</p>
    <p>They are mostly used inline, for example as a sorting rule.</p>`,
    q: N("double = lambda x: x * 2. What is double(4)?", 8, "4 × 2.", "Apply the rule.") },
  a: { h: "sorted, map and filter", t: R`
    <ul><li><code>sorted(words, key=lambda w: len(w))</code>: sort by length.</li><li><code>list(map(lambda x: x+1, nums))</code> and <code>list(filter(lambda x: x&gt;0, nums))</code>; comprehensions are often clearer.</li><li><code>max(people, key=lambda p: p["age"])</code>.</li></ul>
    <p>A lambda is limited to one expression. If you need statements or a good name, use <code>def</code>.</p>`,
    q: C('sorted(["ccc", "a", "bb"], key=lambda w: len(w))[0] is…', ['"ccc"', '"a"', '"bb"', "Error"], 1, "The shortest word comes first.") },
  e: { h: "Closures, late binding and pandas apply", t: R`
    <p><b>Late binding:</b> <code>fs = [lambda: i for i in range(3)]</code> all return 2, because they look up <code>i</code> when called. Fix with a default argument: <code>lambda i=i: i</code>.</p>
    <p>Named functions are easier to debug (names in tracebacks), document and test. PEP 8 discourages assigning a lambda to a name.</p>
    <p>In pandas, <code>df.apply(lambda r: ..., axis=1)</code> is a slow row loop in disguise; prefer vectorised column operations (<code>np.where</code>, <code>.str</code>, arithmetic). Use <code>operator.itemgetter</code> or <code>attrgetter</code> as faster key functions.</p>`,
    q: C("In pandas, which is usually the fastest way to compute a new column from two columns?", ["apply with axis=1", "A Python loop", "Vectorised arithmetic on columns", "iterrows"], 2, "Column operations run in optimised compiled code.") }
});
})();
