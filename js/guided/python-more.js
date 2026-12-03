(function () {
const R = String.raw, C = G.choice, N = G.num;
const Q = (q, answer, explain, hint, route, example, tol) => N(q, answer, explain, hint, tol, route, example);
const CQ = (q, options, answer, explain, hint, route, example) => C(q, options, answer, explain, hint, route, example);

Object.assign(GUIDED, {

// ---------- Python Basics ----------
"py-types": [
  { t: R`<p>Every value has a type: <code>int</code> (whole number), <code>float</code> (decimal), <code>str</code> (text), <code>bool</code> (True/False).</p>`,
    ask: CQ("What type is 3.0?", ["int", "float", "str", "bool"], 1, "It has a decimal point, so it is a float.", "Look for a decimal point.",
      ["3 is an int.", "3.0 has a decimal point → float."], R`<code>"3"</code> in quotes is a str.`) },
  { t: R`<p><code>//</code> divides and drops the remainder. <code>%</code> gives the remainder.</p><pre><code>print(17 % 5)</code></pre>`,
    ask: Q("What is printed?", 2, "17 = 3 × 5 + 2, so the remainder is 2.", "How much is left after taking out all the 5s?",
      ["5 fits into 17 three times: 15.", "17 − 15 = 2."], R`<code>10 % 3</code> is 1, and <code>10 // 3</code> is 3.`) },
  { t: R`<p><code>int()</code> turns text into a whole number, so you can do math with it.</p><pre><code>a = "12"
print(int(a) * 2)</code></pre>`,
    ask: Q("What is printed?", 24, "int(\"12\") is 12, and 12 × 2 = 24.", "First convert, then multiply.",
      ["int(\"12\") → 12.", "12 * 2 = 24.", "Without int, \"12\" * 2 would be \"1212\"."], R`<code>float("2.5") + 1</code> is 3.5.`) },
  { t: R`<p><code>bool()</code> of zero, <code>None</code> and empty things (<code>""</code>, <code>[]</code>, <code>{}</code>, <code>()</code>) is False. Almost everything else is True.</p>`,
    ask: CQ("What is bool(\"\")?", ["True", "False"], 1, "Empty text counts as False.", "Is the text empty?",
      ["\"\" has no characters.", "Empty → False."], R`<code>bool(" ")</code> is True: a space is a character.`) }
],

"py-floats": [
  { t: R`<p>Floats are stored in binary, so some decimal numbers are not exact. That creates small surprises.</p><pre><code>print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)</code></pre>`,
    ask: CQ("What is printed on the second line?", ["True", "False", "0.3", "an error"], 1, "0.1 + 0.2 is stored as 0.30000000000000004, so it is not exactly equal to 0.3.", "Is the stored value exactly 0.3?",
      ["0.1 + 0.2 gives 0.30000000000000004.", "That is not exactly 0.3 → False."], R`This happens in most languages, not only Python.`) },
  { t: R`<p>The value is very close to 0.3, just not exact. <code>round()</code> helps when you want to display a clean number.</p><pre><code>print(round(0.1 + 0.2, 1))</code></pre>`,
    ask: Q("What is printed?", 0.3, "Rounding to 1 decimal place gives 0.3.", "Round 0.30000000000000004 to one decimal place.",
      ["The value is about 0.30000000000000004.", "Rounded to 1 decimal place: 0.3."], R`<code>round(3.14159, 2)</code> gives 3.14.`) },
  { t: R`<p>For comparisons, <code>math.isclose()</code> is safer than <code>==</code>.</p><pre><code>import math
print(math.isclose(0.1 + 0.2, 0.3))</code></pre>`,
    ask: CQ("What is printed?", ["True", "False", "0.3", "None"], 0, "isclose checks whether the values are close enough, so it returns True.", "Does isclose use exact equality or a tolerance?",
      ["0.1 + 0.2 is very close to 0.3.", "math.isclose returns True."], R`<code>math.isclose(1.0, 1.0001)</code> is False by default.`) },
  { t: R`<p>You can control how close is \"close enough\" with <code>rel_tol</code> or <code>abs_tol</code>.</p><pre><code>import math
print(math.isclose(100.0, 100.5, rel_tol=0.01))</code></pre>`,
    ask: CQ("What is printed?", ["True", "False", "0.5", "an error"], 0, "0.5 is within 1% of 100, so rel_tol=0.01 allows it.", "1% of 100 is 1.0.",
      ["Difference is 0.5.", "Allowed relative difference is 1% of 100 = 1.0.", "0.5 <= 1.0 → True."], R`Use <code>abs_tol</code> for values near zero.`) },
  { t: R`<p>Another common pattern is checking the absolute difference.</p><pre><code>a = 0.1 + 0.2
b = 0.3
print(abs(a - b) < 1e-9)</code></pre>`,
    ask: CQ("What is printed?", ["True", "False", "1e-9", "0"], 0, "The difference is tiny, much smaller than 1e-9.", "How big is the gap between a and b?",
      ["a - b is about 5.5e-17.", "That is far less than 1e-9 → True."], R`This is a simple alternative to <code>math.isclose</code>.`) },
  { t: R`<p>For exact decimal math, use <code>Decimal</code> from the <code>decimal</code> module. Pass values as strings.</p><pre><code>from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))</code></pre>`,
    ask: CQ("What is printed?", ["True", "False", "Decimal('0.3')", "an error"], 0, "Decimal keeps decimal digits exactly, so the sum is exactly 0.3.", "Decimal stores decimal digits, not binary floats.",
      ["Decimal(\"0.1\") is exactly 0.1.", "0.1 + 0.2 gives exactly 0.3 → True."], R`<code>Decimal(0.1)</code> is different because it starts from the float value.`) },
  { t: R`<p>Rule of thumb: display with <code>round()</code> or formatting, compare floats with <code>math.isclose()</code>, and use <code>Decimal</code> when exact decimal rules matter.</p>`,
    ask: CQ("You are comparing two calculated prices in floats. What is usually best?", ["Use == directly", "Use math.isclose or a small tolerance", "Convert both to int", "Turn them into strings with repr"], 1, "Float calculations can have tiny representation errors, so compare with a tolerance.", "Think about tiny float errors.",
      ["== can fail for tiny binary differences.", "isclose or abs(a-b) < tolerance is safer."], R`For currency rules that require exact decimal cents, <code>Decimal</code> is often better.`) }
],

"py-imports": [
  { t: R`<p>A <b>module</b> is reusable Python code. <code>import math</code> loads the math module.</p><pre><code>import math
print(math.sqrt(9))</code></pre>`,
    ask: Q("What is printed?", 3, "math.sqrt(9) is 3.0; the answer is 3.", "Square root of 9.",
      ["sqrt(9) = 3.0.", "Printed as 3.0."], R`You access it as <code>math.sqrt</code> because you imported the module.`) },
  { t: R`<p>You can import a specific name directly.</p><pre><code>from math import sqrt
print(sqrt(16))</code></pre>`,
    ask: Q("What is printed?", 4, "sqrt(16) is 4.0.", "Square root of 16.",
      ["sqrt(16) = 4.0."], R`After <code>from math import sqrt</code>, you don't write <code>math.</code>.`) },
  { t: R`<p><code>as</code> gives a module an alias.</p><pre><code>import math as m
print(m.floor(3.8))</code></pre>`,
    ask: Q("What is printed?", 3, "floor rounds down to 3.", "floor goes down to the whole number below.",
      ["3.8 rounded down is 3."], R`<code>ceil(3.1)</code> would go up to 4.`) },
  { t: R`<p>The <b>standard library</b> comes with Python. <code>random</code> is one example.</p><pre><code>import random
# random.randint(1, 6) gives a whole number from 1 to 6</code></pre>`,
    ask: CQ("Which module is in Python's standard library?", ["math", "pandas", "numpy", "matplotlib"], 0, "math comes with Python; pandas, numpy and matplotlib are separate packages.", "Which one ships with Python itself?",
      ["math is built in to the standard library.", "The others are installed packages."], R`<code>json</code>, <code>csv</code>, and <code>random</code> are also standard library modules.`) },
  { t: R`<p>Packages like <code>numpy</code> and <code>pandas</code> are usually installed separately. In this course site they run in the browser, so you can import them in code boxes.</p><pre><code>import numpy as np
print(np.array([1, 2, 3]).sum())</code></pre>`,
    ask: Q("What is printed?", 6, "The array values 1 + 2 + 3 add up to 6.", "Add the three numbers.",
      ["1 + 2 + 3 = 6."], R`The alias <code>np</code> is the common convention for numpy.`) },
  { t: R`<p>Use <code>from module import name</code> when you only need a few names.</p>`,
    ask: CQ("After <code>from math import pi, ceil</code>, which call is correct?", ["math.pi", "pi", "m.pi", "math.ceil(pi) only"], 1, "The names pi and ceil were imported directly.", "Were the names imported directly or through the module name?",
      ["from math import pi puts pi in your code directly.", "So you write pi, not math.pi."], R`If you used <code>import math</code>, you would write <code>math.pi</code>.`) },
  { t: R`<p>Imports usually go at the top of a file so readers can see what tools the code uses.</p>`,
    ask: CQ("What is the main benefit of imports?", ["They make Python slower", "They let you reuse existing tested code", "They remove the need for variables", "They turn all values into strings"], 1, "Imports let you use modules and packages instead of writing everything from scratch.", "Why reuse a module?",
      ["Modules contain useful, tested code.", "Importing lets you reuse it."], R`Good imports make code shorter and clearer.`) }
],

"py-while": [
  { t: R`<p>A <code>while</code> loop repeats as long as its condition is True.</p><pre><code>n = 1
while n &lt; 20:
    n = n * 2
print(n)</code></pre>`,
    ask: Q("What is printed?", 32, "n goes 1, 2, 4, 8, 16, 32. At 32, n < 20 is False and the loop stops.", "Keep doubling until n is 20 or more.",
      ["1 → 2 → 4 → 8 → 16: all below 20, keep going.", "16 × 2 = 32: now the condition is False.", "Print 32."], R`Starting at 1 and adding 5 while n < 12: 1, 6, 11, 16.`) },
  { t: R`<p><code>break</code> leaves the loop at once.</p><pre><code>for n in [3, 8, 5, 12, 7]:
    if n > 6:
        break
print(n)</code></pre>`,
    ask: Q("What is printed?", 8, "3 is not above 6; 8 is, so the loop stops with n = 8.", "Which number is the first above 6?",
      ["3 > 6? No, continue.", "8 > 6? Yes → break.", "n stays 8."], R`With <code>if n > 10</code>, the loop would stop at 12.`) },
  { t: R`<p><code>continue</code> skips the rest of this round and goes to the next one.</p><pre><code>total = 0
for n in range(1, 6):
    if n == 3:
        continue
    total += n</code></pre>`,
    ask: Q("What is total?", 12, "1 + 2 + 4 + 5 = 12. The 3 is skipped.", "Add 1 to 5, but leave out 3.",
      ["range(1, 6) is 1, 2, 3, 4, 5.", "Skip 3.", "1 + 2 + 4 + 5 = 12."], R`Skipping even numbers in 1..5 gives 1 + 3 + 5 = 9.`) }
],

// ---------- Collections & Functions ----------
"py-tuples-sets": [
  { t: R`<p>Unpacking gives each value of a tuple its own name.</p><pre><code>w, h = (4, 7)
print(w * h)</code></pre>`,
    ask: Q("What is printed?", 28, "w = 4, h = 7, and 4 × 7 = 28.", "The first value goes to w, the second to h.",
      ["w gets 4.", "h gets 7.", "4 * 7 = 28."], R`<code>a, b, c = (1, 2, 3)</code> sets a = 1, b = 2, c = 3.`) },
  { t: R`<p>A set keeps each value only once.</p><pre><code>s = set(["a", "b", "a", "c", "b"])</code></pre>`,
    ask: Q("What is len(s)?", 3, "The unique values are a, b and c.", "Remove the repeats, then count.",
      ["Values: a, b, a, c, b.", "Unique: a, b, c.", "That is 3."], R`<code>set([5, 5, 5])</code> is <code>{5}</code>, length 1.`) },
  { t: R`<p><code>&</code> keeps the values that are in <b>both</b> sets.</p><pre><code>a = {1, 2, 3, 4}
b = {3, 4, 5}
print(len(a & b))</code></pre>`,
    ask: Q("What is printed?", 2, "Both sets have 3 and 4.", "Which numbers appear in a and in b?",
      ["a: 1, 2, 3, 4. b: 3, 4, 5.", "Shared: 3 and 4.", "2 values."], R`<code>a | b</code> would be {1, 2, 3, 4, 5}, 5 values.`) }
],

"py-loop-patterns": [
  { t: R`<p>The <b>accumulate</b> pattern: start at 0 and add each value.</p><pre><code>total = 0
for x in [5, 10, 15]:
    total += x</code></pre>`,
    ask: Q("What is total?", 30, "5 + 10 + 15 = 30.", "Add the values one at a time.",
      ["Start: 0.", "0 + 5 = 5, 5 + 10 = 15, 15 + 15 = 30."], R`The same pattern with <code>*=</code> and a start of 1 multiplies.`) },
  { t: R`<p>The <b>count</b> pattern: add 1 only when a condition is true.</p><pre><code>count = 0
for t in [28, 31, 25, 33, 30]:
    if t > 29:
        count += 1</code></pre>`,
    ask: Q("What is count?", 3, "31, 33 and 30 are above 29.", "Which temperatures are above 29?",
      ["28 no, 31 yes, 25 no, 33 yes, 30 yes.", "Three yes answers."], R`<code>sum(1 for t in temps if t > 29)</code> does the same in one line.`) },
  { t: R`<p><code>zip</code> walks two lists side by side.</p><pre><code>qty = [2, 1, 3]
price = [10, 50, 4]
bill = 0
for q, p in zip(qty, price):
    bill += q * p</code></pre>`,
    ask: Q("What is bill?", 82, "2 × 10 + 1 × 50 + 3 × 4 = 20 + 50 + 12 = 82.", "Multiply each pair, then add.",
      ["Pairs: (2, 10), (1, 50), (3, 4).", "Products: 20, 50, 12.", "Sum: 82."], R`<code>enumerate(["a", "b"])</code> gives (0, "a"), (1, "b").`) },
  { t: R`<p>A loop inside a loop runs the inner part fully for every round of the outer one.</p><pre><code>n = 0
for i in range(4):
    for j in range(5):
        n += 1</code></pre>`,
    ask: Q("What is n?", 20, "5 inner rounds × 4 outer rounds = 20.", "Multiply the two loop lengths.",
      ["Outer: 4 rounds.", "Inner: 5 rounds each time.", "4 × 5 = 20."], R`A 3 × 3 grid has 9 cells: two loops of 3.`) }
],

"py-func-args": [
  { t: R`<p>A parameter with a default can be left out.</p><pre><code>def greet(name, greeting="Hi"):
    return greeting + " " + name</code></pre>`,
    ask: CQ('What does greet("Noa") return?', ['"Hi Noa"', '"Noa Hi"', '"Noa"', "an error"], 0, "greeting uses its default \"Hi\".", "Which value does greeting get?",
      ["Only name is given: \"Noa\".", "greeting falls back to \"Hi\".", "\"Hi\" + \" \" + \"Noa\"."], R`<code>greet("Noa", "Hello")</code> gives "Hello Noa".`) },
  { t: R`<p>Keyword arguments are matched by name, not by position.</p><pre><code>def box(w, h):
    return w * 10 + h

print(box(h=2, w=5))</code></pre>`,
    ask: Q("What is printed?", 52, "w = 5 and h = 2, whatever the order: 5 × 10 + 2 = 52.", "Match each name, then calculate.",
      ["w=5, h=2.", "5 * 10 + 2 = 52."], R`<code>box(2, 5)</code> would be 2 × 10 + 5 = 25.`) },
  { t: R`<p><code>*args</code> collects any number of values into a tuple.</p><pre><code>def count_args(*args):
    return len(args)

print(count_args(4, 8, 15, 16))</code></pre>`,
    ask: Q("What is printed?", 4, "Four values were passed in.", "How many values are in the call?",
      ["args = (4, 8, 15, 16).", "len(args) = 4."], R`<code>count_args()</code> returns 0.`) }
],

"py-lambda": [
  { t: R`<p><code>lambda x: x + 1</code> is a tiny function with no name.</p><pre><code>f = lambda x: x * x + 1
print(f(3))</code></pre>`,
    ask: Q("What is printed?", 10, "3 × 3 + 1 = 10.", "Put 3 in place of x.",
      ["x = 3.", "3 * 3 = 9, plus 1 = 10."], R`<code>(lambda a, b: a - b)(9, 4)</code> is 5.`) },
  { t: R`<p><code>key=</code> tells <code>sorted</code> what to compare.</p><pre><code>words = ["kiwi", "fig", "banana"]
print(sorted(words, key=len)[0])</code></pre>`,
    ask: CQ("What is printed?", ["kiwi", "fig", "banana", "apple"], 1, "Sorted by length: fig (3), kiwi (4), banana (6). The first is fig.", "Which word is shortest?",
      ["Lengths: kiwi 4, fig 3, banana 6.", "Shortest first: fig."], R`<code>key=len, reverse=True</code> puts banana first.`) },
  { t: R`<p><code>filter</code> keeps the items where the function says True.</p><pre><code>nums = [3, 8, 1, 9, 4]
big = list(filter(lambda n: n >= 4, nums))
print(len(big))</code></pre>`,
    ask: Q("What is printed?", 3, "8, 9 and 4 are at least 4.", "Which numbers pass n >= 4?",
      ["3 no, 8 yes, 1 no, 9 yes, 4 yes.", "3 values pass."], R`<code>list(map(lambda n: n * 10, [1, 2]))</code> is [10, 20].`) }
],

"py-errors": [
  { t: R`<p>Python names each kind of error. <code>int("hi")</code> has the right type (text) but a bad value.</p>`,
    ask: CQ('Which error does int("hi") raise?', ["TypeError", "ValueError", "KeyError", "NameError"], 1, "A bad value of an acceptable type is a ValueError.", "Is the problem the type or the value?",
      ["int() accepts text.", "But \"hi\" isn't a number.", "Bad value → ValueError."], R`<code>"5" + 5</code> mixes types: TypeError.`) },
  { t: R`<p>Code in <code>except</code> runs only if the <code>try</code> part fails.</p><pre><code>try:
    x = 10 / 0
except ZeroDivisionError:
    x = -1
print(x)</code></pre>`,
    ask: Q("What is printed?", -1, "Dividing by zero fails, so the except block sets x = -1.", "Does 10 / 0 work?",
      ["10 / 0 raises ZeroDivisionError.", "The except block runs: x = -1."], R`With <code>10 / 2</code>, no error: x would be 5.0.`) },
  { t: R`<p>Count how many values can be read as numbers:</p><pre><code>ok = 0
for s in ["4", "x", "7", "", "2"]:
    try:
        int(s)
        ok += 1
    except ValueError:
        pass</code></pre>`,
    ask: Q("What is ok?", 3, "\"4\", \"7\" and \"2\" work; \"x\" and \"\" fail.", "Which strings are whole numbers?",
      ["\"4\" yes, \"x\" no, \"7\" yes, \"\" no, \"2\" yes.", "3 successes."], R`<code>int(" 5 ")</code> works: spaces around a number are allowed.`) }
],

// ---------- Classes, Files & Text ----------
"py-classes": [
  { t: R`<p><code>__init__</code> sets the starting values of each new object.</p><pre><code>class Box:
    def __init__(self, w, h):
        self.w = w
        self.h = h
    def area(self):
        return self.w * self.h

b = Box(3, 5)</code></pre>`,
    ask: Q("What is b.area()?", 15, "self.w = 3, self.h = 5, so 3 × 5 = 15.", "Which values did Box(3, 5) store?",
      ["Box(3, 5) sets w = 3, h = 5.", "area returns w * h = 15."], R`<code>Box(2, 2).area()</code> is 4.`) },
  { t: R`<p>A method can change the object.</p><pre><code>class Counter:
    def __init__(self):
        self.n = 0
    def add(self):
        self.n += 1

c = Counter()
c.add(); c.add(); c.add()</code></pre>`,
    ask: Q("What is c.n?", 3, "It starts at 0 and add() runs three times.", "Count the add() calls.",
      ["c.n starts at 0.", "Three calls of add.", "0 + 1 + 1 + 1 = 3."], R`A new <code>Counter()</code> starts again at 0.`) },
  { t: R`<p>A child class inherits the parent's methods.</p><pre><code>class Animal:
    def legs(self):
        return 4

class Bird(Animal):
    def legs(self):
        return 2

class Dog(Animal):
    pass</code></pre>`,
    ask: Q("What is Dog().legs()?", 4, "Dog doesn't define legs, so it uses Animal's version: 4.", "Does Dog have its own legs method?",
      ["Dog has no legs() of its own.", "It inherits Animal.legs → 4."], R`<code>Bird().legs()</code> is 2: Bird overrides it.`) }
],

"py-files": [
  { t: R`<p>Mode <code>"w"</code> writes a new file, replacing any old one. <code>"a"</code> adds to the end.</p>`,
    ask: CQ('A file holds 3 lines. You open it with "a" and write 2 lines. How many lines now?', ["2", "3", "5", "6"], 2, "Append keeps the 3 old lines and adds 2: 5.", "Does \"a\" delete what is there?",
      ["\"a\" keeps the old content.", "3 + 2 = 5."], R`With <code>"w"</code> instead, only the 2 new lines would remain.`) },
  { t: R`<p><code>split()</code> cuts a line into words; <code>strip()</code> removes spaces and the newline at the ends.</p><pre><code>line = "pears 5\n"
name, qty = line.strip().split()</code></pre>`,
    ask: Q("What is int(qty) * 2?", 10, "qty is \"5\", so int(qty) * 2 = 10.", "Which word goes into qty?",
      ["strip → \"pears 5\".", "split → [\"pears\", \"5\"].", "qty = \"5\", int → 5, × 2 = 10."], R`<code>"a,b,c".split(",")</code> gives ['a', 'b', 'c'].`) },
  { t: R`<p><code>splitlines()</code> cuts text into lines, just like looping over a file gives one line per round.</p><pre><code>text = "3\n4\n5\n"
total = sum(int(line) for line in text.splitlines())</code></pre>`,
    ask: Q("What is total?", 12, "3 + 4 + 5 = 12.", "Add the number on each line.",
      ["Lines: \"3\", \"4\", \"5\".", "As numbers: 3 + 4 + 5 = 12."], R`<code>len("a\nb\n".splitlines())</code> is 2.`) }
],

"py-json-csv": [
  { t: R`<p>The csv module gives every field back as <b>text</b>.</p><pre><code>row = {"name": "Dana", "sales": "120"}
print(row["sales"] * 2)</code></pre>`,
    ask: CQ("What is printed?", ["240", "120120", "an error", "None"], 1, "\"120\" is text, and text * 2 repeats it: 120120.", "Is \"120\" a number or text?",
      ["The value is in quotes: text.", "Text * 2 repeats it.", "Use int(row[\"sales\"]) * 2 to get 240."], R`<code>int("120") * 2</code> is 240.`) },
  { t: R`<p><code>json.loads</code> turns JSON text into Python dictionaries and lists.</p><pre><code>import json
d = json.loads('{"scores": [7, 9, 4]}')
print(max(d["scores"]))</code></pre>`,
    ask: Q("What is printed?", 9, "d[\"scores\"] is the list [7, 9, 4]; its max is 9.", "Get the list first, then its maximum.",
      ["d is a dictionary.", "d[\"scores\"] → [7, 9, 4].", "max → 9."], R`<code>json.dumps({"a": True})</code> writes <code>{"a": true}</code>.`) },
  { t: R`<p>JSON and Python write some values differently.</p>`,
    ask: CQ("What does JSON's null become in Python?", ["0", "None", "False", "\"null\""], 1, "null ↔ None, true ↔ True, false ↔ False.", "Python's word for 'no value'.",
      ["JSON null means 'no value'.", "Python's 'no value' is None."], R`JSON <code>true</code> becomes Python <code>True</code>.`) }
],

"py-regex": [
  { t: R`<p><code>\d</code> matches one digit, and <code>+</code> means "one or more".</p><pre><code>import re
nums = re.findall(r"\d+", "3 cats, 12 dogs, 100 fish")</code></pre>`,
    ask: Q("What is len(nums)?", 3, "Three runs of digits: 3, 12, 100.", "How many separate numbers are in the text?",
      ["\\d+ grabs a whole run of digits.", "Runs: \"3\", \"12\", \"100\".", "3 matches."], R`With <code>r"\d"</code> (no +) you get each digit alone: 6 matches.`) },
  { t: R`<p><code>re.sub(pattern, new, text)</code> replaces every match.</p><pre><code>re.sub(r"\D", "", "050-12 34")</code></pre>`,
    ask: CQ("What is the result?", ["\"0501234\"", "\"050-12 34\"", "\"-  \"", "\"05012 34\""], 0, "\\D means 'not a digit'. Every non-digit is replaced by nothing.", "What does \\D match?",
      ["\\D = any character that is not a digit.", "The - and the space are removed.", "Left: 0501234."], R`<code>re.sub(r"\s+", " ", "a   b")</code> gives "a b".`) },
  { t: R`<p>Round brackets make a group you can pull out.</p><pre><code>m = re.search(r"(\d+) kg", "weight: 72 kg")
w = int(m.group(1))</code></pre>`,
    ask: Q("What is w?", 72, "Group 1 is the digits before \" kg\": 72.", "What is inside the brackets?",
      ["The pattern matches \"72 kg\".", "Group 1 is (\\d+) → \"72\".", "int → 72."], R`<code>m.group(0)</code> is the whole match, "72 kg".`) }
],

"py-generators": [
  { t: R`<p>Each <code>yield</code> hands out one value.</p><pre><code>def gen():
    yield 5
    yield 10
    yield 20

print(sum(gen()))</code></pre>`,
    ask: Q("What is printed?", 35, "The generator gives 5, 10 and 20: 35.", "Add all yielded values.",
      ["Values: 5, 10, 20.", "5 + 10 + 20 = 35."], R`<code>list(gen())</code> is [5, 10, 20].`) },
  { t: R`<p><code>next()</code> asks a generator for its next value.</p><pre><code>def squares():
    n = 1
    while True:
        yield n * n
        n += 1

g = squares()
next(g); next(g)
print(next(g))</code></pre>`,
    ask: Q("What is printed?", 9, "The values go 1, 4, 9 … The third next() gives 9.", "Which value comes third?",
      ["1st: 1 × 1 = 1.", "2nd: 2 × 2 = 4.", "3rd: 3 × 3 = 9."], R`A fresh <code>squares()</code> starts again at 1.`) },
  { t: R`<p>A generator expression is like a list comprehension with round brackets.</p><pre><code>print(sum(n for n in range(5)))</code></pre>`,
    ask: Q("What is printed?", 10, "0 + 1 + 2 + 3 + 4 = 10.", "range(5) is 0 to 4.",
      ["Values: 0, 1, 2, 3, 4.", "Sum: 10."], R`<code>max(len(w) for w in ["hi", "hello"])</code> is 5.`) }
],

// ---------- NumPy & pandas ----------
"np-arrays": [
  { t: R`<p><code>reshape(rows, cols)</code> arranges the values into a table.</p><pre><code>m = np.arange(12).reshape(3, 4)</code></pre>`,
    ask: Q("How many columns does m have?", 4, "reshape(3, 4) → 3 rows, 4 columns.", "The second number is the columns.",
      ["12 values.", "3 rows × 4 columns = 12."], R`<code>np.arange(6).reshape(2, 3).shape</code> is (2, 3).`) },
  { t: R`<p><code>m[row, col]</code> picks one value; counting starts at 0.</p><pre><code>m = np.array([[1, 2, 3],
              [4, 5, 6]])
print(m[1, 2])</code></pre>`,
    ask: Q("What is printed?", 6, "Row 1 is the second row [4, 5, 6]; column 2 is its third value: 6.", "Row 1 = the second row.",
      ["Row 1 → [4, 5, 6].", "Column 2 → the third value.", "6."], R`<code>m[0, 0]</code> is 1, the top-left value.`) },
  { t: R`<p><code>m[:, j]</code> is a whole column.</p><pre><code>print(m[:, 1].sum())</code></pre>`,
    ask: Q("Using the same m, what is printed?", 7, "Column 1 is [2, 5]; 2 + 5 = 7.", "Take the second value of each row.",
      [": = every row.", "Column 1 → 2 and 5.", "Sum: 7."], R`<code>m[0].sum()</code> adds the first row: 6.`) }
],

"np-broadcast": [
  { t: R`<p><code>axis=0</code> works down each column; <code>axis=1</code> across each row.</p><pre><code>m = np.array([[1, 2],
              [3, 4],
              [5, 6]])
print(m.sum(axis=0))</code></pre>`,
    ask: CQ("What is printed?", ["[3 7 11]", "[9 12]", "21", "[1 2]"], 1, "Column sums: 1+3+5 = 9 and 2+4+6 = 12.", "axis=0 → one result per column.",
      ["Column 1: 1 + 3 + 5 = 9.", "Column 2: 2 + 4 + 6 = 12."], R`<code>m.sum(axis=1)</code> gives [3 7 11], one per row.`) },
  { t: R`<p>Broadcasting: a row of values is applied to every row of the table.</p><pre><code>m = np.array([[1, 2],
              [3, 4]])
r = m + np.array([10, 100])
print(r[1, 1])</code></pre>`,
    ask: Q("What is printed?", 104, "Column 2 gets + 100: 4 + 100 = 104.", "Which number is added to the second column?",
      ["[10, 100] is added to each row.", "Bottom-right: 4 + 100 = 104."], R`<code>r[0, 0]</code> is 1 + 10 = 11.`) },
  { t: R`<p><code>np.where(cond, a, b)</code> picks a where the condition is True, else b.</p><pre><code>x = np.array([-2, 5, -1, 3])
y = np.where(x > 0, x, 0)
print(y.sum())</code></pre>`,
    ask: Q("What is printed?", 8, "Negatives become 0: [0, 5, 0, 3], sum 8.", "Replace the negatives with 0, then add.",
      ["x > 0: False, True, False, True.", "y = [0, 5, 0, 3].", "Sum = 8."], R`<code>np.clip(x, 0, None)</code> does the same here.`) }
],

"pd-select": [
  { t: R`<p><code>iloc</code> picks by position: <code>df.iloc[0]</code> is the first row.</p>`,
    ask: CQ("Which row is df.iloc[2]?", ["the second", "the third", "the first", "the last"], 1, "Positions count from 0: 0, 1, 2 → the third row.", "Counting starts at 0.",
      ["iloc[0] = first row.", "iloc[2] = third row."], R`<code>df.iloc[-1]</code> is the last row.`) },
  { t: R`<p>Combine conditions with <code>&</code> (and) or <code>|</code> (or), each in brackets.</p><pre><code>ages  = [22, 35, 41, 29, 50]
city  = ["TA", "TA", "Haifa", "TA", "Haifa"]
# rows with (age > 30) & (city == "TA")</code></pre>`,
    ask: Q("How many rows match?", 1, "Only the 35-year-old in TA. 41 and 50 are in Haifa.", "Check both conditions for each row.",
      ["22 TA: age fails.", "35 TA: both true ✓.", "41, 50: city fails. 29: age fails."], R`With <code>|</code> (or) instead, all 5 rows match: each one is in TA or older than 30.`) },
  { t: R`<p><code>sort_values("col", ascending=False)</code> puts the biggest first.</p><pre><code>sales = [120, 80, 150, 90]
# df.sort_values("sales", ascending=False).iloc[0]["sales"]</code></pre>`,
    ask: Q("What is the result?", 150, "Sorted from biggest: 150, 120, 90, 80. The first is 150.", "Which value is the largest?",
      ["Descending order: 150, 120, 90, 80.", "iloc[0] → 150."], R`<code>df.nsmallest(1, "sales")</code> gives the 80 row.`) }
],

"pd-clean": [
  { t: R`<p><code>isna().sum()</code> counts the missing values.</p><pre><code>s = pd.Series([4, None, 7, None, None, 2])
print(s.isna().sum())</code></pre>`,
    ask: Q("What is printed?", 3, "Three values are missing.", "Count the None values.",
      ["None, None, None → 3 gaps."], R`<code>s.notna().sum()</code> is 3: the values that are there.`) },
  { t: R`<p><code>fillna(value)</code> fills the gaps.</p><pre><code>s = pd.Series([4, None, 8])
print(s.fillna(s.mean()).sum())</code></pre>`,
    ask: Q("What is printed?", 18, "The mean of 4 and 8 is 6, so the series becomes 4, 6, 8: sum 18.", "mean() skips the gap.",
      ["mean of 4 and 8 = 6.", "Filled: [4, 6, 8].", "Sum 18."], R`<code>s.dropna().sum()</code> would be 12.`) },
  { t: R`<p><code>drop_duplicates()</code> removes rows that repeat an earlier row.</p><pre><code>names = ["Dana", "Avi", "Dana", "Noa", "Avi"]</code></pre>`,
    ask: Q("How many rows remain after drop_duplicates?", 3, "Dana, Avi, Noa: three unique rows.", "Keep the first of each name.",
      ["Unique names: Dana, Avi, Noa.", "3 rows."], R`<code>duplicated().sum()</code> here is 2.`) }
],

"pd-transform": [
  { t: R`<p>IQR = Q3 − Q1. The upper fence is Q3 + 1.5 × IQR.</p>`,
    ask: Q("Q1 = 40, Q3 = 60. What is the upper fence?", 90, "IQR = 20, so 60 + 1.5 × 20 = 90.", "First IQR, then Q3 + 1.5 × IQR.",
      ["IQR = 60 − 40 = 20.", "1.5 × 20 = 30.", "60 + 30 = 90."], R`The lower fence is 40 − 30 = 10.`) },
  { t: R`<p>Min-max scaling: (x − min) / (max − min). The result is between 0 and 1.</p>`,
    ask: Q("Values 10, 30, 50. What does 30 become?", 0.5, "(30 − 10) / (50 − 10) = 20 / 40 = 0.5.", "Plug in min = 10 and max = 50.",
      ["x − min = 20.", "max − min = 40.", "20 / 40 = 0.5."], R`10 becomes 0 and 50 becomes 1.`) },
  { t: R`<p>One-hot encoding makes one 0/1 column per category.</p>`,
    ask: Q("A column has the colours red, green, blue, green. How many columns does get_dummies make?", 3, "One per distinct colour: red, green, blue.", "Count the different categories.",
      ["Distinct values: red, green, blue.", "3 new columns."], R`A yes/no column gives 2 dummy columns.`) }
],

"pd-groupby": [
  { t: R`<p><code>groupby</code> splits rows into groups, summarizes each, and combines the results.</p><pre><code>city  = ["A", "B", "A", "B", "A"]
sales = [10, 20, 30, 40, 50]
# df.groupby("city")["sales"].sum()["A"]</code></pre>`,
    ask: Q("What is the total for A?", 90, "A's rows: 10, 30, 50 → 90.", "Add the sales where city is A.",
      ["A rows: 1st, 3rd, 5th.", "10 + 30 + 50 = 90."], R`B's total is 20 + 40 = 60.`) },
  { t: R`<p><code>mean()</code> per group works the same way.</p>`,
    ask: Q("Using the same data, what is the mean for B?", 30, "B: 20 and 40, mean 30.", "Average of B's rows.",
      ["B rows: 20, 40.", "(20 + 40) / 2 = 30."], R`A's mean is 90 / 3 = 30 too.`) },
  { t: R`<p><code>value_counts()</code> counts rows per value.</p>`,
    ask: Q("How many rows does A have?", 3, "A appears 3 times.", "Count the A's.",
      ["A, B, A, B, A → 3 A's."], R`<code>df["city"].nunique()</code> is 2: two different cities.`) }
],

"pd-read-csv": [
  { t: R`<p>CSV is a common table format: one row per line, commas between columns. In pandas, <code>read_csv</code> loads it into a DataFrame.</p><pre><code>import pandas as pd
# df = pd.read_csv("sales.csv")  # normal file on your computer</code></pre>`,
    ask: CQ("What does pd.read_csv return?", ["A string", "A DataFrame", "A list of lists only", "A module"], 1, "read_csv loads tabular data into a pandas DataFrame.", "What is pandas' main table type?",
      ["read_csv reads the file.", "It gives you a DataFrame."], R`After loading, you can use <code>df.head()</code>, <code>df["col"]</code>, and other DataFrame tools.`) },
  { t: R`<p>In the browser there is no local file, so we use <code>io.StringIO</code> to make a string act like a file.</p><pre><code>import io, pandas as pd
csv_text = "name,score\nDana,91\nAvi,78\n"
df = pd.read_csv(io.StringIO(csv_text))
print(df.shape[0])</code></pre>`,
    ask: Q("What is printed?", 2, "There are two data rows: Dana and Avi.", "Count the rows, not counting the header.",
      ["Header: name,score.", "Rows: Dana,91 and Avi,78.", "2 rows."], R`<code>df.shape</code> is (2, 2): 2 rows and 2 columns.`) },
  { t: R`<p>After loading, columns work like normal pandas columns.</p><pre><code>import io, pandas as pd
df = pd.read_csv(io.StringIO("city,sales\nHaifa,120\nEilat,80\nHaifa,100\n"))
print(df["sales"].mean())</code></pre>`,
    ask: Q("What is printed?", 100, "(120 + 80 + 100) / 3 = 100.", "Average the sales column.",
      ["Sales: 120, 80, 100.", "Total 300, divided by 3 = 100."], R`You can filter, group and clean the loaded DataFrame like any other.`) },
  { t: R`<p>For small examples, you can also create a DataFrame directly from a dictionary.</p><pre><code>import pandas as pd
df = pd.DataFrame({"name": ["Dana", "Avi"], "age": [31, 25]})
print(df.loc[1, "name"])</code></pre>`,
    ask: CQ("What is printed?", ["Dana", "Avi", "31", "25"], 1, "Row 1, name column is Avi.", "loc[row, column] picks by label/index.",
      ["Row 0 is Dana, row 1 is Avi.", "The name at row 1 is Avi."], R`Inline DataFrames are handy for tests and small browser examples.`) },
  { t: R`<p><code>to_csv</code> writes a DataFrame out. Use <code>index=False</code> to avoid saving the row index as an extra column.</p><pre><code>import pandas as pd
df = pd.DataFrame({"x": [1, 2]})
print(df.to_csv(index=False).strip())</code></pre>`,
    ask: CQ("What does the output start with?", ["x", "0,x", "index,x", "1,2"], 0, "With index=False, the CSV starts with the column name x, not an index column.", "index=False means no extra row-number column.",
      ["Columns: x.", "No index column → first line is x."], R`Without <code>index=False</code>, pandas would include 0,1,2... as an index column.`) },
  { t: R`<p>Pandas can read other formats too. <code>read_json</code> reads JSON text or files.</p><pre><code>import io, pandas as pd
json_text = '[{"name":"Dana","sales":120},{"name":"Avi","sales":90}]'
df = pd.read_json(io.StringIO(json_text))
print(df["name"].tolist())</code></pre>`,
    ask: CQ("What is printed?", ["['Dana', 'Avi']", "[120, 90]", "Dana Avi", "an error"], 0, "read_json creates a DataFrame; the name column is Dana and Avi.", "Read the name column as a list.",
      ["name column: Dana, Avi.", "tolist() gives ['Dana', 'Avi']."], R`CSV and JSON are two of the most common data formats you'll load.`) },
  { t: R`<p>Pick the loading method by format: <code>read_csv</code> for CSV, <code>read_json</code> for JSON, and inline <code>DataFrame({...})</code> for small hand-made examples.</p>`,
    ask: CQ("You have CSV text in a browser notebook with no file. What is a good way to load it?", ["pd.read_csv(io.StringIO(csv_text))", "pd.read_csv(csv_text) always works", "open(csv_text)", "pd.file(csv_text)"], 0, "StringIO makes the string look like a file, which read_csv can read.", "read_csv expects a path or file-like object.",
      ["csv_text is a string, not a file path.", "io.StringIO(csv_text) makes it file-like."], R`On your own computer, you would usually pass the file path directly.`) }
],

"pd-merge": [
  { t: R`<p>An inner merge keeps only keys found in <b>both</b> tables.</p><pre><code>orders:    cust = [1, 2, 2, 5]
customers: cust = [1, 2, 3]
           name = ["Dana", "Avi", "Noa"]</code></pre>`,
    ask: Q("How many rows does an inner merge on cust give?", 3, "Customer 5 has no match. Orders for 1, 2, 2 stay: 3 rows.", "Which order rows find a customer?",
      ["cust 1: match.", "cust 2 (twice): match.", "cust 5: no match → dropped.", "3 rows."], R`A left merge would keep all 4 orders.`) },
  { t: R`<p>A <b>left</b> merge keeps every row of the left table; missing matches get NaN.</p>`,
    ask: Q("In the left merge above, how many rows have a missing customer name?", 1, "Only the order for customer 5.", "Which order had no match?",
      ["Customer 5 isn't in the customers table.", "That 1 row gets NaN."], R`Customer 3 has no orders, so a left merge from orders never shows it.`) },
  { t: R`<p><code>pd.concat</code> stacks tables with the same columns.</p>`,
    ask: Q("Stacking a 4-row table on a 6-row table gives how many rows?", 10, "4 + 6 = 10.", "Stacking adds the rows.",
      ["Rows add up: 4 + 6."], R`Use <code>ignore_index=True</code> to number the rows 0 to 9.`) }
],

"pd-text-dates": [
  { t: R`<p>String methods on a column go through <code>.str</code>.</p><pre><code>s = pd.Series(["  ab ", "cde", " f"])
print(s.str.strip().str.len().sum())</code></pre>`,
    ask: Q("What is printed?", 6, "After strip: \"ab\", \"cde\", \"f\" → lengths 2, 3, 1 → 6.", "Remove the spaces, then count letters.",
      ["strip → ab, cde, f.", "Lengths 2 + 3 + 1 = 6."], R`Without strip the lengths would be 5, 3, 2.`) },
  { t: R`<p>After <code>pd.to_datetime</code>, <code>.dt.month</code> gives the month number.</p><pre><code>d = pd.to_datetime(pd.Series(["2024-03-15"]))
print(d.dt.month[0])</code></pre>`,
    ask: Q("What is printed?", 3, "March is month 3.", "Which part of 2024-03-15 is the month?",
      ["Format: year-month-day.", "Month = 03 → 3."], R`<code>.dt.day</code> would give 15.`) },
  { t: R`<p>Subtracting two dates gives a time span.</p>`,
    ask: Q("How many days from 2024-01-01 to 2024-01-31?", 30, "31 − 1 = 30 days.", "Subtract the day numbers.",
      ["Same month.", "31 − 1 = 30."], R`From 2024-02-01 to 2024-03-01 is 29 days (2024 is a leap year).`) }
],

// ---------- Algorithms & Data Structures ----------
"algo-bigo": [
  { t: R`<p>One loop over n items: about n steps, O(n). A loop inside a loop: about n × n steps, O(n²).</p>`,
    ask: Q("A double loop over 100 items takes about how many steps?", 10000, "100 × 100 = 10,000.", "n × n with n = 100.",
      ["O(n²) → n × n.", "100 × 100 = 10,000."], R`A single loop over 100 items: about 100 steps.`) },
  { t: R`<p>Halving each step is O(log n). How many halvings take 1,024 down to 1?</p>`,
    ask: Q("How many?", 10, "2¹⁰ = 1024, so 10 halvings.", "1024 → 512 → 256 → …",
      ["Count: 512, 256, 128, 64, 32, 16, 8, 4, 2, 1.", "10 steps."], R`About 20 halvings handle a million items.`) },
  { t: R`<p>Lookups in a set or dictionary are about one step on average, O(1). In a list they scan, O(n).</p>`,
    ask: CQ("Which is the fastest way to test if a value is among a million user IDs?", ["x in a list of IDs", "x in a set of IDs", "sort the list each time", "a loop with =="], 1, "A set jumps to the answer by hashing.", "Which structure uses hashing?",
      ["Lists check items one by one.", "Sets use hashing: about one step."], R`Dictionaries look up keys the same fast way.`) }
],

"algo-hashing": [
  { t: R`<p><code>Counter</code> counts each item.</p><pre><code>from collections import Counter
c = Counter("mississippi")
print(c["s"])</code></pre>`,
    ask: Q("What is printed?", 4, "mississippi has four s letters.", "Count the s's.",
      ["m-i-s-s-i-s-s-i-p-p-i.", "s appears 4 times."], R`<code>c["i"]</code> is also 4, and <code>c["p"]</code> is 2.`) },
  { t: R`<p>Two-sum: for each x, ask whether <code>target − x</code> was already seen.</p><pre><code>nums = [4, 11, 7, 2]
target = 9</code></pre>`,
    ask: CQ("Which pair adds to 9?", ["4 and 11", "7 and 2", "4 and 2", "11 and 7"], 1, "7 + 2 = 9. When we reach 2, we need 7, which was seen.", "For each number, what would it need?",
      ["4 needs 5: not seen.", "11 needs −2: no.", "7 needs 2: not yet.", "2 needs 7: seen ✓."], R`With target 15: 4 + 11.`) },
  { t: R`<p>A set remembers what you've seen; the first repeat is the first item already in it.</p><pre><code>items = [5, 3, 8, 3, 5]</code></pre>`,
    ask: Q("What is the first repeated item?", 3, "5, 3, 8 are new; the next 3 is already in the set.", "Walk left to right and remember.",
      ["seen = {5}, {5, 3}, {5, 3, 8}.", "Next is 3: already seen."], R`In [1, 2, 3] nothing repeats.`) }
],

"algo-search": [
  { t: R`<p>Binary search looks at the middle of a <b>sorted</b> list.</p><pre><code>a = [2, 5, 8, 12, 16, 23, 38]
# lo = 0, hi = 6</code></pre>`,
    ask: Q("Which value does it check first?", 12, "mid = (0 + 6) // 2 = 3, and a[3] = 12.", "Find the middle position.",
      ["mid = (0 + 6) // 2 = 3.", "a[3] = 12."], R`Looking for 23: 23 > 12, so the search continues in the right half.`) },
  { t: R`<p>Searching for 23 in the same list: after 12, the right half is [16, 23, 38].</p>`,
    ask: Q("What position (index) is 23 at?", 5, "a[5] = 23 (counting from 0).", "Count from 0.",
      ["Indexes: 0:2, 1:5, 2:8, 3:12, 4:16, 5:23.", "23 is at 5."], R`The middle of positions 4–6 is 5: found on the second check.`) },
  { t: R`<p>Each check halves the list.</p>`,
    ask: Q("At most how many checks for a sorted list of 15 items?", 4, "15 → 7 → 3 → 1: four checks.", "Halve until one is left.",
      ["Check 1: 15 items.", "Check 2: 7.", "Check 3: 3.", "Check 4: 1."], R`31 items need at most 5 checks.`) }
],

"algo-sort": [
  { t: R`<p>Insertion sort takes each item and slides it left into place.</p><pre><code>[3, 1, 2]</code></pre>`,
    ask: CQ("After placing the 1, the list is…", ["[1, 3, 2]", "[3, 1, 2]", "[1, 2, 3]", "[2, 3, 1]"], 0, "1 is smaller than 3, so it slides before it: [1, 3, 2].", "Where does 1 belong compared with 3?",
      ["1 < 3, so it moves left.", "The 2 is handled in the next round."], R`Placing the 2 next gives [1, 2, 3].`) },
  { t: R`<p>Merging two sorted lists takes the smaller front item each time.</p><pre><code>left = [1, 4, 9]
right = [2, 3, 10]</code></pre>`,
    ask: Q("What is the fourth item of the merged list?", 4, "Merged: 1, 2, 3, 4, 9, 10.", "Keep taking the smaller front item.",
      ["1 (left), 2 (right), 3 (right).", "Then 4 (left)."], R`The merged list is [1, 2, 3, 4, 9, 10].`) },
  { t: R`<p><code>sorted(a)</code> returns a new list. <code>a.sort()</code> changes a and returns None.</p><pre><code>a = [3, 1, 2]
b = a.sort()</code></pre>`,
    ask: CQ("What is b?", ["[1, 2, 3]", "[3, 1, 2]", "None", "an error"], 2, ".sort() works in place and returns None.", "What does .sort() return?",
      ["a becomes [1, 2, 3].", "But the method itself returns None."], R`<code>b = sorted(a)</code> would give [1, 2, 3].`) }
],

"algo-recursion": [
  { t: R`<p>A recursive function calls itself on a smaller input until the base case.</p><pre><code>def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)

print(f(4))</code></pre>`,
    ask: Q("What is printed?", 10, "4 + 3 + 2 + 1 + 0 = 10.", "Unfold: f(4) = 4 + f(3) …",
      ["f(4) = 4 + f(3).", "f(3) = 3 + f(2), f(2) = 2 + f(1), f(1) = 1 + f(0).", "f(0) = 0 → total 10."], R`f(3) = 6.`) },
  { t: R`<p>factorial(n) = n × factorial(n − 1), and factorial(1) = 1.</p>`,
    ask: Q("What is factorial(4)?", 24, "4 × 3 × 2 × 1 = 24.", "Multiply down to 1.",
      ["4 × factorial(3).", "factorial(3) = 6.", "4 × 6 = 24."], R`factorial(5) = 120.`) },
  { t: R`<p>Fibonacci: fib(0) = 0, fib(1) = 1, fib(n) = fib(n − 1) + fib(n − 2).</p>`,
    ask: Q("What is fib(7)?", 13, "0, 1, 1, 2, 3, 5, 8, 13.", "Write the sequence up to position 7.",
      ["fib 0..7: 0, 1, 1, 2, 3, 5, 8, 13.", "fib(7) = 13."], R`fib(10) = 55.`) }
],

"algo-stack-queue": [
  { t: R`<p>A stack is last in, first out.</p><pre><code>s = []
s.append(1); s.append(2); s.append(3)
s.pop()
print(s[-1])</code></pre>`,
    ask: Q("What is printed?", 2, "pop removes 3; the top is now 2.", "Which value was removed?",
      ["Stack: [1, 2, 3].", "pop → removes 3.", "Top: 2."], R`Two pops would leave [1].`) },
  { t: R`<p>A queue is first in, first out.</p><pre><code>from collections import deque
q = deque([1, 2, 3])
q.append(4)
q.popleft()
print(q[0])</code></pre>`,
    ask: Q("What is printed?", 2, "popleft removes 1, so the front is 2.", "Which end does popleft use?",
      ["Queue: 1, 2, 3, 4.", "popleft → removes 1.", "Front: 2."], R`<code>q.pop()</code> would remove 4 from the right end.`) },
  { t: R`<p>The bracket checker pushes each opening bracket and pops when it sees a closing one.</p>`,
    ask: CQ('Is "([)]" balanced?', ["yes", "no"], 1, "After ( and [, the ) must close [ first. It doesn't match.", "Which bracket is on top when ) arrives?",
      ["Push (, push [.", ") arrives, top is [ → mismatch."], R`"([])" is balanced.`) }
],

"algo-linked-list": [
  { t: R`<p>Each node has a value and a link to the next node.</p><pre><code>head = Node(4, Node(7, Node(1)))
print(head.next.value)</code></pre>`,
    ask: Q("What is printed?", 7, "head is 4; head.next is the node with 7.", "Follow one link from the head.",
      ["head → 4.", "head.next → 7."], R`<code>head.next.next.value</code> is 1.`) },
  { t: R`<p>To add at the front, make a new node that points at the old head.</p><pre><code>head = Node(9, head)</code></pre>`,
    ask: Q("Now what is the length of the list 9 → 4 → 7 → 1?", 4, "Four nodes.", "Count the nodes.",
      ["9, 4, 7, 1 → 4 nodes."], R`Adding at the front is one step, however long the list.`) },
  { t: R`<p>Reversing turns every link around.</p>`,
    ask: CQ("What is 9 → 4 → 7 → 1 reversed?", ["1 → 7 → 4 → 9", "9 → 7 → 4 → 1", "1 → 4 → 7 → 9", "9 → 4 → 7 → 1"], 0, "The last node becomes the head.", "Read the list backwards.",
      ["Backwards: 1, 7, 4, 9."], R`A one-node list is its own reverse.`) }
],

"algo-trees": [
  { t: R`<p>In a BST, smaller values go left and bigger go right.</p><pre><code>insert 50, then 30, then 70, then 40</code></pre>`,
    ask: CQ("Where does 40 go?", ["left of 50, then right of 30", "right of 50", "left of 30", "it replaces 50"], 0, "40 < 50 → left (to 30); 40 > 30 → right of 30.", "Compare with 50, then with 30.",
      ["40 < 50: go left to 30.", "40 > 30: go right."], R`60 would go right of 50, then left of 70.`) },
  { t: R`<p>An in-order walk (left, node, right) of a BST lists values in sorted order.</p><pre><code>values 50, 30, 70, 40</code></pre>`,
    ask: Q("What is the second value in the in-order walk?", 40, "Sorted: 30, 40, 50, 70.", "In-order of a BST = sorted.",
      ["Sorted: 30, 40, 50, 70.", "The second is 40."], R`The first value is always the smallest: 30.`) },
  { t: R`<p><code>heapq</code> always pops the smallest item.</p><pre><code>import heapq
h = [7, 2, 9, 4]
heapq.heapify(h)
heapq.heappop(h)
print(heapq.heappop(h))</code></pre>`,
    ask: Q("What is printed?", 4, "The first pop takes 2, the second takes 4.", "Pop the smallest twice.",
      ["Smallest: 2.", "Next smallest: 4."], R`On the original list, <code>heapq.nsmallest(2, [7, 2, 9, 4])</code> gives [2, 4].`) }
],

"algo-graphs": [
  { t: R`<p>An adjacency list maps each node to its neighbours.</p><pre><code>g = {"A": ["B", "C", "D"], "B": ["A"], "C": ["A"], "D": ["A"]}</code></pre>`,
    ask: Q("How many neighbours does A have?", 3, "B, C and D.", "Count A's list.",
      ["g[\"A\"] = [\"B\", \"C\", \"D\"].", "3 neighbours."], R`B has one neighbour, A.`) },
  { t: R`<p>BFS visits the graph in rings: first distance 1, then distance 2 …</p><pre><code>A - B - C - D      (a chain)</code></pre>`,
    ask: Q("How many edges from A to D?", 3, "A→B→C→D: 3 edges.", "Count the steps along the chain.",
      ["A to B: 1.", "B to C: 2.", "C to D: 3."], R`In a triangle A-B-C, every node is 1 step from the others.`) },
  { t: R`<p>BFS uses a queue; DFS uses a stack (or recursion).</p>`,
    ask: CQ("Which search goes as deep as possible before backing up?", ["BFS", "DFS"], 1, "Depth-first search follows one path to its end first.", "Depth or breadth?",
      ["DFS = depth first.", "BFS = breadth first, level by level."], R`For the fewest-steps path, use BFS.`) }
]

});
})();
