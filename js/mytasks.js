// "Tasks for me": small Python tasks picked from the topics the learner has already studied
// (lessons marked done, or answers in My analysis). Weak topics come first. Some tasks mix two topics.
// Runs on the Lab Code engine (js/lab.js, LAB.renderCode). All tasks are original.
(function () {
  "use strict";
  const R = String.raw;
  const PREFIX = "mt.";
  const FKEY = "m4ds-mytasks-v1";

  // id, mods (module ids), title, context, steps [html], stepHints [[html]], starter, solution, checks [python], done, checkSetup
  const T = (id, mods, title, context, steps, stepHints, starter, solution, checks, done, checkSetup = "") =>
    ({ id, mods, title, context, steps, stepHints, starter, solution, checks, done, checkSetup });

  const TASKS = [
    // ---------------- Python Basics ----------------
    T("pb-temp", ["python"], "Hot or cold?", "Today's temperature is 31 °C.",
      ["Store <code>\"hot\"</code> in <code>label</code> when <code>temp</code> is above 25, otherwise <code>\"cold\"</code>.", "Convert <code>temp</code> to Fahrenheit (°C × 9/5 + 32) and store it in <code>fahrenheit</code>."],
      [["Use an <code>if</code> / <code>else</code> that compares <code>temp &gt; 25</code>.", "A one-line version: <code>\"hot\" if temp &gt; 25 else \"cold\"</code>.", "<code>label = \"hot\" if temp &gt; 25 else \"cold\"</code>"],
       ["Multiply by 9/5, then add 32.", "Python follows the usual order of operations, so no extra brackets are needed.", "<code>fahrenheit = temp * 9 / 5 + 32</code>"]],
      R`temp = 31

# Step 1: "hot" above 25, otherwise "cold"
label = None
# Step 2: the temperature in Fahrenheit
fahrenheit = None

print(label, fahrenheit)`,
      R`temp = 31

# Step 1: "hot" above 25, otherwise "cold"
label = "hot" if temp > 25 else "cold"
# Step 2: the temperature in Fahrenheit
fahrenheit = temp * 9 / 5 + 32

print(label, fahrenheit)`,
      [R`assert label is not None, "label is still None."
assert label == "hot", "31 is above 25, so label should be \"hot\" (lower case, in quotes)."`,
       R`assert fahrenheit is not None, "fahrenheit is still None."
assert abs(fahrenheit - 87.8) < 1e-9, "31 * 9 / 5 + 32 = 87.8."`],
      "An if / else picks one of two values. Try temp = 12 and run again: the label changes on its own."),

    T("pb-loop", ["python"], "Add up with a loop", "Loops repeat work so you do not have to.",
      ["Use a <code>for</code> loop over <code>range</code> to add the numbers 1 to 100. Store the sum in <code>total</code>.", "Count how many numbers from 1 to 50 are even. Store the count in <code>evens</code>."],
      [["Start with <code>total = 0</code>, then add each number inside the loop.", "<code>range(1, 101)</code> gives 1 … 100 (it stops before 101).", "<code>total = 0</code><br><code>for n in range(1, 101):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;total += n</code>"],
       ["A number is even when <code>n % 2 == 0</code>.", "Start at 0 and add 1 for each even number.", "<code>evens = 0</code><br><code>for n in range(1, 51):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;if n % 2 == 0:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;evens += 1</code>"]],
      R`# Step 1: the sum of 1 ... 100 with a for loop
total = None

# Step 2: how many even numbers from 1 to 50
evens = None

print(total, evens)`,
      R`# Step 1: the sum of 1 ... 100 with a for loop
total = 0
for n in range(1, 101):
    total += n

# Step 2: how many even numbers from 1 to 50
evens = 0
for n in range(1, 51):
    if n % 2 == 0:
        evens += 1

print(total, evens)`,
      [R`assert total is not None, "total is still None."
assert total == 5050, "1 + 2 + ... + 100 = 5050. Check that the range goes up to 101."`,
       R`assert evens is not None, "evens is still None."
assert evens == 25, "There are 25 even numbers from 1 to 50."`],
      "The sum is 5050. A loop with a counter is a pattern you will use all the time."),

    T("pb-money", ["python"], "Rounding money", "A price in shekels and a quantity.",
      ["Multiply <code>price</code> by <code>qty</code> and round to 2 decimals. Store it in <code>total</code>.", "Store <code>True</code> in <code>is_big</code> when the total is more than 50, otherwise <code>False</code>."],
      [["<code>round(x, 2)</code> rounds to 2 decimals.", "Float math can add tiny errors (0.1 + 0.2 gives 0.30000000000000004), so money is usually rounded.", "<code>total = round(price * qty, 2)</code>"],
       ["A comparison already gives True or False.", "You do not need an <code>if</code>.", "<code>is_big = total &gt; 50</code>"]],
      R`price = 19.99
qty = 3

# Step 1: price times quantity, rounded to 2 decimals
total = None
# Step 2: True when the total is more than 50
is_big = None

print(total, is_big)`,
      R`price = 19.99
qty = 3

# Step 1: price times quantity, rounded to 2 decimals
total = round(price * qty, 2)
# Step 2: True when the total is more than 50
is_big = total > 50

print(total, is_big)`,
      [R`assert total is not None, "total is still None."
assert total == 59.97, "round(19.99 * 3, 2) should be 59.97."`,
       R`assert is_big is not None, "is_big is still None."
assert is_big is True, "59.97 is more than 50, so is_big should be True (a bool, not a string)."`],
      "round() keeps money at 2 decimals and hides tiny float errors. A comparison is itself a True / False value."),

    // ---------------- Strings & Regex ----------------
    T("tx-name", ["py-text"], "Tidy a name", "A name typed with extra spaces and mixed case.",
      ["Remove the spaces at both ends and make each word start with a capital letter. Store it in <code>name</code>.", "Store the initials (first letter of each word) in <code>initials</code>, for example <code>\"AL\"</code>."],
      [["Two string methods: <code>.strip()</code> and <code>.title()</code>.", "Methods can be chained: <code>raw.strip().title()</code>.", "<code>name = raw.strip().title()</code>"],
       ["<code>name.split()</code> gives the list of words.", "Take <code>w[0]</code> of each word and join them with <code>\"\".join(...)</code>.", "<code>initials = \"\".join(w[0] for w in name.split())</code>"]],
      R`raw = "   ada LOVELACE  "

# Step 1: no spaces at the ends, each word capitalised
name = None
# Step 2: the initials
initials = None

print(name, initials)`,
      R`raw = "   ada LOVELACE  "

# Step 1: no spaces at the ends, each word capitalised
name = raw.strip().title()
# Step 2: the initials
initials = "".join(w[0] for w in name.split())

print(name, initials)`,
      [R`assert name is not None, "name is still None."
assert name == "Ada Lovelace", "name should be 'Ada Lovelace': strip() the spaces, then title()."`,
       R`assert initials is not None, "initials is still None."
assert initials == "AL", "initials should be 'AL'."`],
      "Cleaning text is mostly chaining small methods: strip, lower / title, split, join."),

    T("tx-fstr", ["py-text"], "Format a receipt line", "An item and its price.",
      ["Build the text <code>\"tea: 3.50 ILS\"</code> with an f-string and store it in <code>line</code>. Show the price with 2 decimals.", "Store the length of <code>line</code> in <code>width</code>."],
      [["An f-string starts with <code>f\"</code> and puts values in <code>{ }</code>.", "<code>{price:.2f}</code> shows 2 decimals.", "<code>line = f\"{item}: {price:.2f} ILS\"</code>"],
       ["<code>len()</code> works on strings too.", "<code>width = len(line)</code>"]],
      R`item = "tea"
price = 3.5

# Step 1: "tea: 3.50 ILS" with an f-string
line = None
# Step 2: the number of characters in line
width = None

print(line, width)`,
      R`item = "tea"
price = 3.5

# Step 1: "tea: 3.50 ILS" with an f-string
line = f"{item}: {price:.2f} ILS"
# Step 2: the number of characters in line
width = len(line)

print(line, width)`,
      [R`assert line is not None, "line is still None."
assert line == "tea: 3.50 ILS", "line should be exactly 'tea: 3.50 ILS'. Use {price:.2f} for 2 decimals."`,
       R`assert width is not None, "width is still None."
assert width == 13, "len('tea: 3.50 ILS') is 13."`],
      "Format codes such as :.2f control how numbers look, without changing the number itself."),

    T("tx-regex", ["py-text"], "Find the numbers in a sentence", "Text with numbers inside it.",
      ["Use <code>re.findall</code> to find every whole number in <code>text</code>, turn them into ints, and store the list in <code>nums</code>.", "Store their sum in <code>total</code>."],
      [["The pattern <code>[0-9]+</code> means one or more digits.", "<code>re.findall(pattern, text)</code> returns a list of strings, such as <code>['12', '3', '45']</code>.", "<code>nums = [int(x) for x in re.findall(\"[0-9]+\", text)]</code>"],
       ["<code>sum()</code> adds a list of numbers.", "<code>total = sum(nums)</code>"]],
      R`import re
text = "Order 12 shipped 3 boxes on day 45"

# Step 1: all the numbers, as ints
nums = None
# Step 2: their sum
total = None

print(nums, total)`,
      R`import re
text = "Order 12 shipped 3 boxes on day 45"

# Step 1: all the numbers, as ints
nums = [int(x) for x in re.findall("[0-9]+", text)]
# Step 2: their sum
total = sum(nums)

print(nums, total)`,
      [R`assert nums is not None, "nums is still None."
assert list(nums) == [12, 3, 45], "nums should be [12, 3, 45], as ints (not strings)."`,
       R`assert total is not None, "total is still None."
assert total == 60, "12 + 3 + 45 = 60."`],
      "findall returns text; convert with int() before you do math."),

    // ---------------- Collections ----------------
    T("co-scores", ["py-collections"], "Best score and who passed", "A list of test scores.",
      ["Store the highest score in <code>best</code>.", "Store the list of scores that are 70 or more, in their original order, in <code>passed</code>."],
      [["There is a built-in for the largest item.", "<code>best = max(scores)</code>"],
       ["A list comprehension with a condition: <code>[s for s in scores if ...]</code>.", "The condition is <code>s &gt;= 70</code>.", "<code>passed = [s for s in scores if s &gt;= 70]</code>"]],
      R`scores = [72, 88, 95, 61, 70]

# Step 1: the highest score
best = None
# Step 2: the scores of 70 or more
passed = None

print(best, passed)`,
      R`scores = [72, 88, 95, 61, 70]

# Step 1: the highest score
best = max(scores)
# Step 2: the scores of 70 or more
passed = [s for s in scores if s >= 70]

print(best, passed)`,
      [R`assert best is not None, "best is still None."
assert best == 95, "best should be 95."`,
       R`assert passed is not None, "passed is still None."
assert list(passed) == [72, 88, 95, 70], "passed should be [72, 88, 95, 70]. Is 70 included (>= not >)?"`],
      "max() and a filtered list comprehension cover a large share of everyday list work."),

    T("co-count", ["py-collections"], "Count with a dictionary", "A list of words with repeats.",
      ["Build a dictionary <code>counts</code> that maps each word to how many times it appears.", "Store the word that appears most often in <code>top</code>."],
      [["Start with an empty dict: <code>counts = {}</code>.", "<code>counts.get(w, 0)</code> gives 0 for a word you have not seen yet.", "<code>for w in words:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;counts[w] = counts.get(w, 0) + 1</code>"],
       ["<code>max</code> can take a <code>key</code>: the dict's own <code>get</code> gives each word's count.", "<code>top = max(counts, key=counts.get)</code>"]],
      R`words = ["red", "blue", "red", "green", "red", "blue"]

# Step 1: word -> how many times
counts = None
# Step 2: the most common word
top = None

print(counts, top)`,
      R`words = ["red", "blue", "red", "green", "red", "blue"]

# Step 1: word -> how many times
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
# Step 2: the most common word
top = max(counts, key=counts.get)

print(counts, top)`,
      [R`assert counts is not None, "counts is still None."
assert dict(counts) == {"red": 3, "blue": 2, "green": 1}, "counts should be {'red': 3, 'blue': 2, 'green': 1}."`,
       R`assert top is not None, "top is still None."
assert top == "red", "top should be 'red'."`],
      "Counting with a dict is one of the most common patterns in data work. collections.Counter does the same in one line."),

    T("co-unique", ["py-collections"], "Unique tags", "Tags with duplicates.",
      ["Store the unique tags, sorted A to Z, as a list in <code>unique</code>.", "Store how many unique tags there are in <code>n_unique</code>."],
      [["A <code>set</code> keeps one copy of each value.", "<code>sorted()</code> turns any collection into a sorted list.", "<code>unique = sorted(set(tags))</code>"],
       ["<code>len()</code> counts items.", "<code>n_unique = len(unique)</code>"]],
      R`tags = ["py", "data", "py", "ml", "data", "sql"]

# Step 1: unique tags, sorted
unique = None
# Step 2: how many
n_unique = None

print(unique, n_unique)`,
      R`tags = ["py", "data", "py", "ml", "data", "sql"]

# Step 1: unique tags, sorted
unique = sorted(set(tags))
# Step 2: how many
n_unique = len(unique)

print(unique, n_unique)`,
      [R`assert unique is not None, "unique is still None."
assert list(unique) == ["data", "ml", "py", "sql"], "unique should be ['data', 'ml', 'py', 'sql']: set() then sorted()."`,
       R`assert n_unique is not None, "n_unique is still None."
assert n_unique == 4, "There are 4 unique tags."`],
      "set() removes duplicates but has no order; sorted() gives it one."),

    // ---------------- Functions ----------------
    T("fn-area", ["py-funcs"], "A function with a default value", "Functions can have arguments with default values.",
      ["Write <code>area(w, h=1)</code> that returns <code>w * h</code>. When <code>h</code> is not given, it is 1."],
      [["The default goes in the definition: <code>def area(w, h=1):</code>.", "Use <code>return</code>, not <code>print</code>.", "<code>def area(w, h=1):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;return w * h</code>"]],
      R`# Step 1: area(w, h=1) returns w * h
def area(w, h=1):
    return None

print(area(3, 4), area(5))`,
      R`# Step 1: area(w, h=1) returns w * h
def area(w, h=1):
    return w * h

print(area(3, 4), area(5))`,
      [R`assert area(3, 4) == 12, "area(3, 4) should return 12. Do you return the value (not print it)?"
assert area(5) == 5, "area(5) should return 5: h defaults to 1."
assert area(2.5, 2) == 5.0, "area(2.5, 2) should return 5.0."`],
      "Default values make the common case short: area(5) instead of area(5, 1)."),

    T("fn-sort", ["py-funcs"], "Sort with a key", "Pairs of (name, age).",
      ["Sort <code>people</code> by age, youngest first, with <code>sorted</code> and a <code>lambda</code>. Store it in <code>by_age</code>.", "Store just the names, in that order, in <code>names</code>."],
      [["<code>sorted(items, key=...)</code> sorts by whatever the key function returns.", "Each item is a tuple; the age is at index 1.", "<code>by_age = sorted(people, key=lambda p: p[1])</code>"],
       ["Take index 0 of each pair.", "<code>names = [p[0] for p in by_age]</code>"]],
      R`people = [("Dana", 31), ("Avi", 25), ("Noa", 28)]

# Step 1: sorted by age
by_age = None
# Step 2: the names in that order
names = None

print(names)`,
      R`people = [("Dana", 31), ("Avi", 25), ("Noa", 28)]

# Step 1: sorted by age
by_age = sorted(people, key=lambda p: p[1])
# Step 2: the names in that order
names = [p[0] for p in by_age]

print(names)`,
      [R`assert by_age is not None, "by_age is still None."
assert list(by_age) == [("Avi", 25), ("Noa", 28), ("Dana", 31)], "by_age should be sorted by the age (index 1)."`,
       R`assert names is not None, "names is still None."
assert list(names) == ["Avi", "Noa", "Dana"], "names should be ['Avi', 'Noa', 'Dana']."`],
      "key= tells sorted what to compare. The same idea works for max, min and pandas sort_values."),

    T("fn-gen", ["py-funcs"], "A small generator", "A generator produces values one at a time with yield.",
      ["Write <code>evens(n)</code> that <b>yields</b> 0, 2, 4, … for every even number below <code>n</code>."],
      [["Use <code>yield</code> inside a loop instead of building a list.", "<code>range(0, n, 2)</code> steps by 2.", "<code>def evens(n):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;for k in range(0, n, 2):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;yield k</code>"]],
      R`# Step 1: yield the even numbers below n
def evens(n):
    return None

print(list(evens(7)) if evens(7) is not None else None)`,
      R`# Step 1: yield the even numbers below n
def evens(n):
    for k in range(0, n, 2):
        yield k

print(list(evens(7)) if evens(7) is not None else None)`,
      [R`import inspect
assert inspect.isgeneratorfunction(evens), "evens should use yield (a generator), not return a list."
assert list(evens(7)) == [0, 2, 4, 6], "list(evens(7)) should be [0, 2, 4, 6]."
assert list(evens(0)) == [], "evens(0) should yield nothing."`],
      "A generator does not build the whole list in memory; it hands out the next value only when asked."),

    // ---------------- Classes & Errors ----------------
    T("oo-counter", ["py-oop"], "A counter class", "A tiny class that remembers a number.",
      ["In <code>__init__</code>, set <code>self.count</code> to 0.", "Write the method <code>add(self)</code> that adds 1 to <code>self.count</code>."],
      [["Attributes are set on <code>self</code>.", "<code>self.count = 0</code> inside <code>__init__</code>."],
       ["Methods change the object through <code>self</code>.", "<code>self.count += 1</code>"]],
      R`class Counter:
    def __init__(self):
        # Step 1: start the count at 0
        pass

    # Step 2: add one to the count
    def add(self):
        pass

c = Counter()
c.add(); c.add()
print(getattr(c, "count", None))`,
      R`class Counter:
    def __init__(self):
        # Step 1: start the count at 0
        self.count = 0

    # Step 2: add one to the count
    def add(self):
        self.count += 1

c = Counter()
c.add(); c.add()
print(getattr(c, "count", None))`,
      [R`assert getattr(Counter(), "count", None) == 0, "A new Counter should have count 0: set self.count = 0 in __init__."`,
       R`_c = Counter()
assert hasattr(_c, "count"), "Set self.count = 0 in __init__ first (step 1)."
_c.add(); _c.add(); _c.add()
assert _c.count == 3, "After add() three times, count should be 3."
_d = Counter()
assert _d.count == 0, "Each Counter needs its own count."`],
      "Each object keeps its own state in self. Two counters never share a count."),

    T("oo-safe", ["py-oop"], "Divide without crashing", "Dividing by zero raises ZeroDivisionError.",
      ["Write <code>safe_div(a, b)</code> that returns <code>a / b</code>, or the text <code>\"undefined\"</code> when <code>b</code> is 0. Use <code>try</code> / <code>except</code>."],
      [["Put the division in a <code>try:</code> block.", "Catch the specific error: <code>except ZeroDivisionError:</code>.", "<code>try:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;return a / b</code><br><code>except ZeroDivisionError:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;return \"undefined\"</code>"]],
      R`# Step 1: a / b, or "undefined" when b is 0
def safe_div(a, b):
    return None

print(safe_div(6, 3), safe_div(1, 0))`,
      R`# Step 1: a / b, or "undefined" when b is 0
def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "undefined"

print(safe_div(6, 3), safe_div(1, 0))`,
      [R`assert safe_div(6, 3) == 2, "safe_div(6, 3) should return 2.0."
assert safe_div(1, 0) == "undefined", "safe_div(1, 0) should return 'undefined' instead of crashing."`],
      "Catch only the error you expect. A bare except would also hide real bugs."),

    T("oo-parse", ["py-oop", "python"], "Keep the values that are numbers", "Text values from a form; some are not numbers.",
      ["Loop over <code>values</code> and try <code>int(v)</code>. Keep the ones that work in the list <code>nums</code>; skip the others with <code>except ValueError</code>."],
      [["Start with <code>nums = []</code>.", "<code>int(\"x\")</code> raises ValueError, so put it inside <code>try</code>.", "<code>for v in values:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;try:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nums.append(int(v))</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;except ValueError:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;pass</code>"]],
      R`values = ["4", "x", "10", "", "-3"]

# Step 1: the values that are whole numbers, as ints
nums = None

print(nums)`,
      R`values = ["4", "x", "10", "", "-3"]

# Step 1: the values that are whole numbers, as ints
nums = []
for v in values:
    try:
        nums.append(int(v))
    except ValueError:
        pass

print(nums)`,
      [R`assert nums is not None, "nums is still None."
assert list(nums) == [4, 10, -3], "nums should be [4, 10, -3]: 'x' and '' are skipped."`],
      "try / except turns messy input into clean data without stopping the whole program."),

    // ---------------- Files, CSV & JSON ----------------
    T("io-json", ["py-io"], "Read JSON text", "JSON is text that looks like Python dicts and lists.",
      ["Parse <code>text</code> with <code>json.loads</code> and store the result in <code>data</code>.", "Store the number of languages in <code>n_langs</code>."],
      [["<code>json.loads</code> turns JSON text into Python objects.", "<code>data = json.loads(text)</code>"],
       ["<code>data[\"langs\"]</code> is a list.", "<code>n_langs = len(data[\"langs\"])</code>"]],
      R`import json
text = '{"name": "Dana", "langs": ["python", "sql", "r"]}'

# Step 1: parse the JSON text
data = None
# Step 2: how many languages
n_langs = None

print(data, n_langs)`,
      R`import json
text = '{"name": "Dana", "langs": ["python", "sql", "r"]}'

# Step 1: parse the JSON text
data = json.loads(text)
# Step 2: how many languages
n_langs = len(data["langs"])

print(data, n_langs)`,
      [R`assert data is not None, "data is still None."
assert isinstance(data, dict) and data.get("name") == "Dana", "data should be the dict from json.loads(text)."`,
       R`assert n_langs is not None, "n_langs is still None."
assert n_langs == 3, "There are 3 languages."`],
      "json.loads reads text; json.load (no s) reads from an open file."),

    T("io-csv", ["py-io"], "Read CSV text", "A small CSV file, here as a text string.",
      ["Read <code>text</code> with <code>csv.DictReader</code> and store the rows as a list in <code>rows</code>.", "Store the average score (as a float) in <code>avg</code>."],
      [["DictReader needs a file-like object: <code>io.StringIO(text)</code>.", "Wrap it in <code>list(...)</code> to keep all the rows.", "<code>rows = list(csv.DictReader(io.StringIO(text)))</code>"],
       ["Each row is a dict of strings: <code>int(r[\"score\"])</code>.", "Add them up and divide by <code>len(rows)</code>.", "<code>avg = sum(int(r[\"score\"]) for r in rows) / len(rows)</code>"]],
      R`import csv, io
text = """name,score
Dana,90
Avi,75
Noa,84"""

# Step 1: the rows as a list of dicts
rows = None
# Step 2: the average score
avg = None

print(rows, avg)`,
      R`import csv, io
text = """name,score
Dana,90
Avi,75
Noa,84"""

# Step 1: the rows as a list of dicts
rows = list(csv.DictReader(io.StringIO(text)))
# Step 2: the average score
avg = sum(int(r["score"]) for r in rows) / len(rows)

print(rows, avg)`,
      [R`assert rows is not None, "rows is still None."
assert len(rows) == 3 and rows[0]["name"] == "Dana", "rows should hold 3 dicts; the first is Dana's."`,
       R`assert avg is not None, "avg is still None."
assert abs(avg - 83) < 1e-9, "The average of 90, 75 and 84 is 83. Convert the scores with int()."`],
      "CSV values are always text. Convert them before doing math."),

    T("io-file", ["py-io"], "Write a file and read it back", "Files are opened with open() inside a with block.",
      ["Write the two lines <code>first</code> and <code>second</code> to <code>notes.txt</code>.", "Read the file back and store its lines, without the newline characters, in <code>lines</code>."],
      [["<code>with open(\"notes.txt\", \"w\") as f:</code> opens the file for writing.", "Write a newline after each line: <code>f.write(\"first\\n\")</code>.", "Or both at once: <code>f.write(\"first\\nsecond\\n\")</code>."],
       ["Open with <code>\"r\"</code> to read.", "<code>f.read().splitlines()</code> splits on newlines and drops them.", "<code>with open(\"notes.txt\") as f:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;lines = f.read().splitlines()</code>"]],
      R`# Step 1: write "first" and "second" to notes.txt


# Step 2: read the lines back
lines = None

print(lines)`,
      R`# Step 1: write "first" and "second" to notes.txt
with open("notes.txt", "w") as f:
    f.write("first\nsecond\n")

# Step 2: read the lines back
lines = None
with open("notes.txt") as f:
    lines = f.read().splitlines()

print(lines)`,
      [R`with open("notes.txt") as _f:
    _txt = _f.read()
assert _txt.split() == ["first", "second"], "notes.txt should contain the lines first and second."`,
       R`assert lines is not None, "lines is still None."
assert list(lines) == ["first", "second"], "lines should be ['first', 'second'], without newline characters."`],
      "with closes the file for you, even if an error happens inside."),

    // ---------------- NumPy ----------------
    T("np-arr", ["numpy"], "Math on a whole array", "NumPy applies an operation to every element at once.",
      ["Multiply every value in <code>a</code> by 2 (no loop) and store it in <code>doubled</code>.", "Store the mean of <code>a</code> in <code>mean</code>."],
      [["Arithmetic on an array works element by element.", "<code>doubled = a * 2</code>"],
       ["Arrays have a <code>.mean()</code> method.", "<code>mean = a.mean()</code>"]],
      R`import numpy as np
a = np.array([2, 4, 6, 8])

# Step 1: every value times 2
doubled = None
# Step 2: the mean
mean = None

print(doubled, mean)`,
      R`import numpy as np
a = np.array([2, 4, 6, 8])

# Step 1: every value times 2
doubled = a * 2
# Step 2: the mean
mean = a.mean()

print(doubled, mean)`,
      [R`assert doubled is not None, "doubled is still None."
assert list(np.asarray(doubled)) == [4, 8, 12, 16], "doubled should be [4, 8, 12, 16]."`,
       R`assert mean is not None, "mean is still None."
assert abs(float(mean) - 5) < 1e-9, "The mean of 2, 4, 6, 8 is 5."`],
      "No loop needed: this is called vectorised code, and it is much faster on big data."),

    T("np-mask", ["numpy"], "Filter with a mask", "Daily temperatures.",
      ["Keep only the temperatures above 24 with a boolean mask. Store them in <code>hot</code>.", "Store how many days were above 24 in <code>n_hot</code>."],
      [["<code>temps &gt; 24</code> gives an array of True / False.", "Put it in square brackets to filter: <code>temps[...]</code>.", "<code>hot = temps[temps &gt; 24]</code>"],
       ["<code>len(hot)</code> or <code>hot.size</code>.", "Or count the Trues: <code>(temps &gt; 24).sum()</code>."]],
      R`import numpy as np
temps = np.array([18, 25, 31, 22, 35, 24])

# Step 1: the temperatures above 24
hot = None
# Step 2: how many
n_hot = None

print(hot, n_hot)`,
      R`import numpy as np
temps = np.array([18, 25, 31, 22, 35, 24])

# Step 1: the temperatures above 24
hot = temps[temps > 24]
# Step 2: how many
n_hot = hot.size

print(hot, n_hot)`,
      [R`assert hot is not None, "hot is still None."
assert list(np.asarray(hot)) == [25, 31, 35], "hot should be [25, 31, 35]. 24 itself is not above 24."`,
       R`assert n_hot is not None, "n_hot is still None."
assert int(n_hot) == 3, "There are 3 hot days."`],
      "A mask is the NumPy (and pandas) way to filter: build True / False, then index with it."),

    T("np-shape", ["numpy"], "Rows and columns", "A 2-D array is a table of numbers.",
      ["Make the numbers 0 to 5 in 2 rows and 3 columns. Store it in <code>m</code>.", "Store the sum of each column in <code>col_sums</code>."],
      [["<code>np.arange(6)</code> gives 0 … 5.", "<code>.reshape(2, 3)</code> makes 2 rows, 3 columns.", "<code>m = np.arange(6).reshape(2, 3)</code>"],
       ["<code>axis=0</code> goes down the rows, giving one result per column.", "<code>col_sums = m.sum(axis=0)</code>"]],
      R`import numpy as np

# Step 1: 0 ... 5 as 2 rows x 3 columns
m = None
# Step 2: the sum of each column
col_sums = None

print(m)
print(col_sums)`,
      R`import numpy as np

# Step 1: 0 ... 5 as 2 rows x 3 columns
m = np.arange(6).reshape(2, 3)
# Step 2: the sum of each column
col_sums = m.sum(axis=0)

print(m)
print(col_sums)`,
      [R`assert m is not None, "m is still None."
assert np.asarray(m).shape == (2, 3) and np.asarray(m).tolist() == [[0, 1, 2], [3, 4, 5]], "m should be [[0, 1, 2], [3, 4, 5]]."`,
       R`assert col_sums is not None, "col_sums is still None."
assert list(np.asarray(col_sums)) == [3, 5, 7], "col_sums should be [3, 5, 7]: use axis=0."`],
      "axis=0 collapses the rows (one answer per column); axis=1 collapses the columns (one per row)."),

    // ---------------- pandas ----------------
    T("pd-filter", ["pandas"], "Filter rows", "A small table of people.",
      ["Keep the rows where <code>age</code> is 18 or more. Store the result in <code>adults</code>.", "Store the adults' names as a list in <code>names</code>."],
      [["<code>df[\"age\"] &gt;= 18</code> gives a True / False column.", "Use it inside <code>df[...]</code>.", "<code>adults = df[df[\"age\"] &gt;= 18]</code>"],
       ["Pick the column, then <code>.tolist()</code>.", "<code>names = adults[\"name\"].tolist()</code>"]],
      R`import pandas as pd
df = pd.DataFrame({"name": ["Dana", "Avi", "Noa", "Tom"], "age": [31, 16, 18, 12]})

# Step 1: rows with age 18 or more
adults = None
# Step 2: their names as a list
names = None

print(adults)
print(names)`,
      R`import pandas as pd
df = pd.DataFrame({"name": ["Dana", "Avi", "Noa", "Tom"], "age": [31, 16, 18, 12]})

# Step 1: rows with age 18 or more
adults = df[df["age"] >= 18]
# Step 2: their names as a list
names = adults["name"].tolist()

print(adults)
print(names)`,
      [R`assert adults is not None, "adults is still None."
assert len(adults) == 2 and set(adults["name"]) == {"Dana", "Noa"}, "adults should hold Dana and Noa (18 counts)."`,
       R`assert names is not None, "names is still None."
assert list(names) == ["Dana", "Noa"], "names should be ['Dana', 'Noa']."`],
      "Filtering a DataFrame is the same mask idea as in NumPy."),

    T("pd-group", ["pandas"], "Total per group", "Sales by city.",
      ["Group by <code>city</code> and add up <code>amount</code>. Store the result in <code>by_city</code>.", "Store the name of the city with the largest total in <code>best_city</code>."],
      [["<code>df.groupby(\"city\")</code> splits the table by city.", "Pick the column and sum: <code>[\"amount\"].sum()</code>.", "<code>by_city = df.groupby(\"city\")[\"amount\"].sum()</code>"],
       ["<code>.idxmax()</code> gives the label of the largest value.", "<code>best_city = by_city.idxmax()</code>"]],
      R`import pandas as pd
df = pd.DataFrame({"city": ["Haifa", "Eilat", "Haifa", "Acre", "Eilat"],
                   "amount": [120, 80, 50, 200, 40]})

# Step 1: total amount per city
by_city = None
# Step 2: the city with the largest total
best_city = None

print(by_city)
print(best_city)`,
      R`import pandas as pd
df = pd.DataFrame({"city": ["Haifa", "Eilat", "Haifa", "Acre", "Eilat"],
                   "amount": [120, 80, 50, 200, 40]})

# Step 1: total amount per city
by_city = df.groupby("city")["amount"].sum()
# Step 2: the city with the largest total
best_city = by_city.idxmax()

print(by_city)
print(best_city)`,
      [R`assert by_city is not None, "by_city is still None."
assert dict(by_city) == {"Acre": 200, "Eilat": 120, "Haifa": 170}, "by_city should be Acre 200, Eilat 120, Haifa 170."`,
       R`assert best_city is not None, "best_city is still None."
assert best_city == "Acre", "best_city should be 'Acre' (200)."`],
      "groupby + sum is the pandas version of a pivot table total."),

    T("pd-missing", ["pandas"], "Missing values", "Some scores are missing (NaN).",
      ["Count the missing scores and store the number in <code>n_missing</code>.", "Fill the missing scores with the mean of the others. Store the new column in <code>filled</code>."],
      [["<code>.isna()</code> marks missing values with True.", "<code>.sum()</code> counts the Trues.", "<code>n_missing = df[\"score\"].isna().sum()</code>"],
       ["The mean skips missing values automatically.", "<code>.fillna(value)</code> replaces them.", "<code>filled = df[\"score\"].fillna(df[\"score\"].mean())</code>"]],
      R`import pandas as pd
df = pd.DataFrame({"score": [80, None, 90, None, 70]})

# Step 1: how many scores are missing
n_missing = None
# Step 2: missing scores filled with the mean
filled = None

print(n_missing)
print(filled)`,
      R`import pandas as pd
df = pd.DataFrame({"score": [80, None, 90, None, 70]})

# Step 1: how many scores are missing
n_missing = df["score"].isna().sum()
# Step 2: missing scores filled with the mean
filled = df["score"].fillna(df["score"].mean())

print(n_missing)
print(filled)`,
      [R`assert n_missing is not None, "n_missing is still None."
assert int(n_missing) == 2, "Two scores are missing."`,
       R`assert filled is not None, "filled is still None."
assert list(filled) == [80, 80, 90, 80, 70], "filled should be [80, 80, 90, 80, 70]: the mean of 80, 90, 70 is 80."`],
      "Count missing values first, then decide: drop them, or fill them with something sensible."),

    // ---------------- Algorithms ----------------
    T("al-bsearch", ["py-algo"], "Binary search", "Search a sorted list by halving it each time.",
      ["Write <code>binary_search(items, target)</code> that returns the index of <code>target</code> in the sorted list, or -1 when it is not there. Do not use <code>.index</code> or <code>in</code>."],
      [["Keep two ends: <code>lo = 0</code> and <code>hi = len(items) - 1</code>.", "While <code>lo &lt;= hi</code>, look at the middle: <code>mid = (lo + hi) // 2</code>.", "If <code>items[mid]</code> is too small, move <code>lo = mid + 1</code>; if too big, <code>hi = mid - 1</code>.", "When the loop ends without finding it, <code>return -1</code>."]],
      R`# Step 1: index of target in the sorted list, or -1
def binary_search(items, target):
    return None

print(binary_search([2, 5, 8, 12, 20], 12))`,
      R`# Step 1: index of target in the sorted list, or -1
def binary_search(items, target):
    lo, hi = 0, len(items) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 20], 12))`,
      [R`_a = [2, 5, 8, 12, 20, 33, 41]
assert binary_search(_a, 12) == 3, "binary_search([2, 5, 8, 12, 20, 33, 41], 12) should return 3."
assert binary_search(_a, 2) == 0 and binary_search(_a, 41) == 6, "Check the first and last items too."
assert binary_search(_a, 7) == -1, "A missing value should return -1."
assert binary_search([], 5) == -1, "An empty list should return -1."`],
      "Each step halves the list, so a million items take about 20 steps: O(log n)."),

    T("al-stack", ["py-algo"], "Balanced brackets", "A stack remembers the brackets that are still open.",
      ["Write <code>balanced(s)</code> that returns True when every <code>(</code> and <code>[</code> is closed in the right order, otherwise False."],
      [["Use a list as a stack: <code>append</code> to push, <code>pop</code> to take the last one.", "Push every opening bracket.", "For a closing bracket, the stack must not be empty and its top must be the matching opener.", "At the end, the stack must be empty: <code>return not stack</code>."]],
      R`# Step 1: True when the brackets are balanced
def balanced(s):
    return None

print(balanced("([])"), balanced("(]"))`,
      R`# Step 1: True when the brackets are balanced
def balanced(s):
    pairs = {")": "(", "]": "["}
    stack = []
    for ch in s:
        if ch in "([":
            stack.append(ch)
        elif ch in ")]":
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("([])"), balanced("(]"))`,
      [R`assert balanced("([])") is True and balanced("()[]") is True, "'([])' and '()[]' are balanced."
assert balanced("(]") is False and balanced("([)]") is False, "'(]' and '([)]' are not balanced."
assert balanced("((") is False and balanced(")(") is False, "'((' and ')(' are not balanced."
assert balanced("a(b)c") is True, "Other characters are ignored."`],
      "Last opened, first closed: that is exactly what a stack does."),

    T("al-memo", ["py-algo"], "Fibonacci with memory", "Recursion repeats work; a dict can remember answers.",
      ["Write <code>fib(n)</code> (fib(0) = 0, fib(1) = 1, fib(n) = fib(n−1) + fib(n−2)) that stores results in the dict <code>memo</code> so fib(80) is fast."],
      [["Base case: <code>if n &lt; 2: return n</code>.", "Before computing, check <code>if n in memo: return memo[n]</code>.", "Compute, save in <code>memo[n]</code>, then return it."]],
      R`memo = {}

# Step 1: Fibonacci with memoization
def fib(n):
    return None

print(fib(10))`,
      R`memo = {}

# Step 1: Fibonacci with memoization
def fib(n):
    if n < 2:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(10))`,
      [R`assert fib(0) == 0 and fib(1) == 1 and fib(10) == 55, "fib(10) should be 55."
assert fib(80) == 23416728348467685, "fib(80) should be 23416728348467685 (and fast, thanks to memo)."`],
      "Without memo, fib(80) would take years; with it, about 80 steps."),

    // ---------------- Mixed topics ----------------
    T("mx-letters", ["python", "py-collections"], "Scores to letter grades", "Mix: if / elif and lists.",
      ["Build the list <code>letters</code> with one grade per score: A for 90+, B for 80+, C for 70+, otherwise D.", "Store how many A grades there are in <code>n_a</code>."],
      [["Loop over the scores and <code>append</code> a letter to a new list.", "Check from the top: <code>if s &gt;= 90</code>, then <code>elif s &gt;= 80</code>, …", "The last case is <code>else: letters.append(\"D\")</code>."],
       ["Lists have a <code>.count()</code> method.", "<code>n_a = letters.count(\"A\")</code>"]],
      R`scores = [95, 72, 88, 64, 90]

# Step 1: one letter per score
letters = None
# Step 2: how many A grades
n_a = None

print(letters, n_a)`,
      R`scores = [95, 72, 88, 64, 90]

# Step 1: one letter per score
letters = []
for s in scores:
    if s >= 90:
        letters.append("A")
    elif s >= 80:
        letters.append("B")
    elif s >= 70:
        letters.append("C")
    else:
        letters.append("D")
# Step 2: how many A grades
n_a = letters.count("A")

print(letters, n_a)`,
      [R`assert letters is not None, "letters is still None."
assert list(letters) == ["A", "C", "B", "D", "A"], "letters should be ['A', 'C', 'B', 'D', 'A']. Is 90 an A (>=)?"`,
       R`assert n_a is not None, "n_a is still None."
assert n_a == 2, "There are 2 A grades."`],
      "Order matters in if / elif: check the highest grade first."),

    T("mx-wordfreq", ["py-text", "py-collections"], "Word frequency in a sentence", "Mix: string methods and a dictionary.",
      ["Lower-case <code>text</code>, remove the commas and full stops, and split it into the list <code>words</code>.", "Count the words in the dict <code>freq</code>, and store the most common word in <code>most</code>."],
      [["<code>.lower()</code>, then <code>.replace(\",\", \"\")</code> and <code>.replace(\".\", \"\")</code>.", "Finish with <code>.split()</code>.", "<code>words = text.lower().replace(\",\", \"\").replace(\".\", \"\").split()</code>"],
       ["Same pattern as counting: <code>freq[w] = freq.get(w, 0) + 1</code>.", "<code>most = max(freq, key=freq.get)</code>"]],
      R`text = "The cat sat. The dog sat, the end."

# Step 1: clean list of words
words = None
# Step 2: word counts and the most common word
freq = None
most = None

print(words)
print(freq, most)`,
      R`text = "The cat sat. The dog sat, the end."

# Step 1: clean list of words
words = text.lower().replace(",", "").replace(".", "").split()
# Step 2: word counts and the most common word
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
most = max(freq, key=freq.get)

print(words)
print(freq, most)`,
      [R`assert words is not None, "words is still None."
assert list(words) == ["the", "cat", "sat", "the", "dog", "sat", "the", "end"], "words should be lower case, without commas or full stops."`,
       R`assert freq is not None and most is not None, "freq or most is still None."
assert freq.get("the") == 3 and freq.get("sat") == 2, "freq should count 'the' 3 times and 'sat' twice."
assert most == "the", "most should be 'the'."`],
      "Clean first, then count: 'The' and 'the' only match after lower()."),

    T("mx-topn", ["py-collections", "py-funcs"], "Top N function", "Mix: a function that works on lists.",
      ["Write <code>top_n(nums, n)</code> that returns the <code>n</code> largest numbers, largest first. It must not change the original list."],
      [["<code>sorted(nums, reverse=True)</code> returns a new list, largest first.", "Slice the first n: <code>[:n]</code>.", "<code>return sorted(nums, reverse=True)[:n]</code>"]],
      R`# Step 1: the n largest numbers, largest first
def top_n(nums, n):
    return None

data = [4, 19, 7, 25, 3]
print(top_n(data, 3), data)`,
      R`# Step 1: the n largest numbers, largest first
def top_n(nums, n):
    return sorted(nums, reverse=True)[:n]

data = [4, 19, 7, 25, 3]
print(top_n(data, 3), data)`,
      [R`_d = [4, 19, 7, 25, 3]
assert top_n(_d, 3) == [25, 19, 7], "top_n([4, 19, 7, 25, 3], 3) should be [25, 19, 7]."
assert _d == [4, 19, 7, 25, 3], "top_n must not change the original list: use sorted(), not .sort()."
assert top_n([5, 1], 5) == [5, 1], "When n is bigger than the list, return the whole list sorted."`],
      "sorted() returns a new list; .sort() changes the list in place. Functions should usually not change their inputs."),

    T("mx-clean", ["py-funcs", "py-text"], "A name-cleaning function", "Mix: a function that cleans strings.",
      ["Write <code>clean_names(names)</code> that strips spaces, title-cases each name, and drops empty names."],
      [["Build a new list with a comprehension.", "Clean with <code>n.strip().title()</code>.", "Drop empty ones with <code>if n.strip()</code>.", "<code>return [n.strip().title() for n in names if n.strip()]</code>"]],
      R`# Step 1: stripped, title-cased, no empty names
def clean_names(names):
    return None

print(clean_names(["  dana ", "AVI", "   ", "noa levi"]))`,
      R`# Step 1: stripped, title-cased, no empty names
def clean_names(names):
    return [n.strip().title() for n in names if n.strip()]

print(clean_names(["  dana ", "AVI", "   ", "noa levi"]))`,
      [R`assert clean_names(["  dana ", "AVI", "   ", "noa levi"]) == ["Dana", "Avi", "Noa Levi"], "Expected ['Dana', 'Avi', 'Noa Levi']."
assert clean_names([]) == [], "An empty list should give an empty list."`],
      "A small reusable cleaning function is worth more than the same three lines copied everywhere."),

    T("mx-cart", ["py-oop", "py-collections"], "A shopping cart class", "Mix: a class that keeps a dictionary.",
      ["In <code>__init__</code>, start <code>self.items</code> as an empty dict.", "Write <code>add(self, name, price)</code> that stores the price under the name, and <code>total(self)</code> that returns the sum of all prices."],
      [["<code>self.items = {}</code>"],
       ["Store with <code>self.items[name] = price</code>.", "The prices are <code>self.items.values()</code>.", "<code>return sum(self.items.values())</code>"]],
      R`class Cart:
    def __init__(self):
        # Step 1: an empty dict of items
        pass

    # Step 2: add an item, and the total price
    def add(self, name, price):
        pass

    def total(self):
        return None

c = Cart()
c.add("pen", 4.5); c.add("book", 40)
print(c.total())`,
      R`class Cart:
    def __init__(self):
        # Step 1: an empty dict of items
        self.items = {}

    # Step 2: add an item, and the total price
    def add(self, name, price):
        self.items[name] = price

    def total(self):
        return sum(self.items.values())

c = Cart()
c.add("pen", 4.5); c.add("book", 40)
print(c.total())`,
      [R`assert getattr(Cart(), "items", None) == {}, "A new Cart should have items = {}."`,
       R`_c = Cart()
assert hasattr(_c, "items"), "Set self.items = {} in __init__ first (step 1)."
_c.add("pen", 4.5); _c.add("book", 40)
assert _c.items == {"pen": 4.5, "book": 40}, "add should store name -> price in self.items."
assert _c.total() == 44.5, "total() should return 44.5."
assert Cart().total() == 0, "An empty cart's total should be 0."`],
      "The class bundles the data (items) with the actions that use it (add, total)."),

    T("mx-orders", ["py-io", "py-collections"], "Totals from JSON orders", "Mix: JSON text and a dictionary.",
      ["Parse <code>text</code> with <code>json.loads</code> into <code>orders</code> (a list of dicts).", "Build <code>totals</code>: customer name → the sum of their order amounts."],
      [["<code>orders = json.loads(text)</code>"],
       ["Start with <code>totals = {}</code> and loop over the orders.", "Each order is a dict: <code>o[\"customer\"]</code> and <code>o[\"amount\"]</code>.", "<code>totals[o[\"customer\"]] = totals.get(o[\"customer\"], 0) + o[\"amount\"]</code>"]],
      R`import json
text = '[{"customer": "Dana", "amount": 30}, {"customer": "Avi", "amount": 12}, {"customer": "Dana", "amount": 8}]'

# Step 1: parse the orders
orders = None
# Step 2: total per customer
totals = None

print(totals)`,
      R`import json
text = '[{"customer": "Dana", "amount": 30}, {"customer": "Avi", "amount": 12}, {"customer": "Dana", "amount": 8}]'

# Step 1: parse the orders
orders = json.loads(text)
# Step 2: total per customer
totals = {}
for o in orders:
    totals[o["customer"]] = totals.get(o["customer"], 0) + o["amount"]

print(totals)`,
      [R`assert orders is not None, "orders is still None."
assert isinstance(orders, list) and len(orders) == 3, "orders should be a list of 3 dicts."`,
       R`assert totals is not None, "totals is still None."
assert totals == {"Dana": 38, "Avi": 12}, "totals should be {'Dana': 38, 'Avi': 12}."`],
      "This is groupby-and-sum by hand. pandas does the same with df.groupby('customer')['amount'].sum()."),

    T("mx-age", ["py-funcs", "py-oop"], "Validate an age", "Mix: a function that raises its own error.",
      ["Write <code>to_age(text)</code> that returns the text as an int. If the number is negative, <code>raise ValueError(\"age cannot be negative\")</code>. Text that is not a number already raises ValueError from <code>int()</code>."],
      [["Convert first: <code>n = int(text)</code>.", "Then check: <code>if n &lt; 0: raise ValueError(\"age cannot be negative\")</code>.", "Finally <code>return n</code>."]],
      R`# Step 1: text -> int, and no negative ages
def to_age(text):
    return None

print(to_age("42"))`,
      R`# Step 1: text -> int, and no negative ages
def to_age(text):
    n = int(text)
    if n < 0:
        raise ValueError("age cannot be negative")
    return n

print(to_age("42"))`,
      [R`assert to_age("42") == 42 and to_age(" 7 ") == 7, "to_age('42') should return the int 42."
try:
    to_age("-3")
    raise AssertionError("to_age('-3') should raise ValueError.")
except ValueError:
    pass
try:
    to_age("abc")
    raise AssertionError("to_age('abc') should raise ValueError.")
except ValueError:
    pass`],
      "Raising a clear error early is better than letting a bad value travel through the program."),

    T("mx-rowmeans", ["numpy", "py-collections"], "From nested lists to an array", "Mix: lists of lists and NumPy.",
      ["Turn <code>data</code> into a NumPy array <code>arr</code>.", "Store the mean of each row, rounded to 1 decimal, as a plain Python list in <code>row_means</code>."],
      [["<code>arr = np.array(data)</code>"],
       ["<code>axis=1</code> gives one result per row.", "<code>np.round(x, 1)</code> rounds; <code>.tolist()</code> makes a list.", "<code>row_means = np.round(arr.mean(axis=1), 1).tolist()</code>"]],
      R`import numpy as np
data = [[70, 80, 90], [60, 65, 71], [100, 95, 98]]

# Step 1: the array
arr = None
# Step 2: the mean of each row, 1 decimal, as a list
row_means = None

print(row_means)`,
      R`import numpy as np
data = [[70, 80, 90], [60, 65, 71], [100, 95, 98]]

# Step 1: the array
arr = np.array(data)
# Step 2: the mean of each row, 1 decimal, as a list
row_means = np.round(arr.mean(axis=1), 1).tolist()

print(row_means)`,
      [R`assert arr is not None, "arr is still None."
assert isinstance(arr, np.ndarray) and arr.shape == (3, 3), "arr should be a 3 x 3 NumPy array."`,
       R`assert row_means is not None, "row_means is still None."
assert isinstance(row_means, list), "row_means should be a plain list: use .tolist()."
assert row_means == [80.0, 65.3, 97.7], "row_means should be [80.0, 65.3, 97.7]."`],
      "axis=1 goes across each row. .tolist() turns NumPy results back into ordinary Python."),

    T("mx-csvtable", ["pandas", "py-io"], "CSV text into a table", "Mix: CSV and pandas.",
      ["Read <code>text</code> into the DataFrame <code>df</code> with <code>pd.read_csv</code>.", "Store the name of the person with the highest score in <code>top</code>."],
      [["read_csv accepts a file-like object: <code>io.StringIO(text)</code>.", "<code>df = pd.read_csv(io.StringIO(text))</code>"],
       ["<code>df[\"score\"].idxmax()</code> gives the row label of the highest score.", "<code>top = df.loc[df[\"score\"].idxmax(), \"name\"]</code>"]],
      R`import io
import pandas as pd
text = """name,score
Dana,90
Avi,97
Noa,84"""

# Step 1: the table
df = None
# Step 2: who has the highest score
top = None

print(df)
print(top)`,
      R`import io
import pandas as pd
text = """name,score
Dana,90
Avi,97
Noa,84"""

# Step 1: the table
df = pd.read_csv(io.StringIO(text))
# Step 2: who has the highest score
top = df.loc[df["score"].idxmax(), "name"]

print(df)
print(top)`,
      [R`assert df is not None, "df is still None."
assert list(df.columns) == ["name", "score"] and len(df) == 3, "df should have the columns name and score, and 3 rows."`,
       R`assert top is not None, "top is still None."
assert top == "Avi", "top should be 'Avi' (97)."`],
      "pandas reads the CSV and converts the numbers for you, unlike the csv module."),

    T("mx-apply", ["pandas", "py-funcs"], "Apply your own function to a column", "Mix: a function and pandas.",
      ["Write <code>grade(score)</code>: \"pass\" for 60 or more, otherwise \"fail\".", "Add the column <code>df[\"result\"]</code> by applying <code>grade</code> to <code>df[\"score\"]</code>."],
      [["A normal function with if / else.", "<code>return \"pass\" if score &gt;= 60 else \"fail\"</code>"],
       ["<code>.apply(func)</code> calls the function on every value.", "Pass the function itself, without brackets: <code>.apply(grade)</code>.", "<code>df[\"result\"] = df[\"score\"].apply(grade)</code>"]],
      R`import pandas as pd
df = pd.DataFrame({"name": ["Dana", "Avi", "Noa"], "score": [72, 55, 60]})

# Step 1: "pass" or "fail"
def grade(score):
    return None

# Step 2: the new column


print(df)`,
      R`import pandas as pd
df = pd.DataFrame({"name": ["Dana", "Avi", "Noa"], "score": [72, 55, 60]})

# Step 1: "pass" or "fail"
def grade(score):
    return "pass" if score >= 60 else "fail"

# Step 2: the new column
df["result"] = df["score"].apply(grade)

print(df)`,
      [R`assert grade(60) == "pass" and grade(59) == "fail" and grade(100) == "pass", "grade(60) should be 'pass' and grade(59) 'fail'."`,
       R`assert "result" in df.columns, "df has no 'result' column yet."
assert list(df["result"]) == ["pass", "fail", "pass"], "df['result'] should be ['pass', 'fail', 'pass']."`],
      "apply lets any Python function work on a whole column."),

    T("mx-twosum", ["py-algo", "py-collections"], "Two numbers that add up", "Mix: an algorithm with a dictionary.",
      ["Write <code>two_sum(nums, target)</code> that returns the indices <code>(i, j)</code>, i &lt; j, of two numbers that add up to <code>target</code>, in one pass with a dict. Return <code>None</code> when there is no pair."],
      [["Remember each number's index in a dict: <code>seen[value] = index</code>.", "For each number x, the partner you need is <code>target - x</code>.", "If the partner is already in <code>seen</code>, return <code>(seen[partner], i)</code>.", "Loop with <code>for i, x in enumerate(nums):</code>; after the loop, <code>return None</code>."]],
      R`# Step 1: indices of two numbers that add up to target
def two_sum(nums, target):
    return None

print(two_sum([3, 8, 11, 5], 16))`,
      R`# Step 1: indices of two numbers that add up to target
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return (seen[target - x], i)
        seen[x] = i
    return None

print(two_sum([3, 8, 11, 5], 16))`,
      [R`assert tuple(two_sum([3, 8, 11, 5], 16) or ()) == (2, 3), "two_sum([3, 8, 11, 5], 16) should return (2, 3): 11 + 5."
assert tuple(two_sum([4, 4], 8) or ()) == (0, 1), "two_sum([4, 4], 8) should return (0, 1)."
assert two_sum([1, 2], 10) is None, "With no pair, return None."`],
      "A dict lookup is O(1), so one pass is enough: O(n) instead of trying every pair, O(n²)."),

    T("mx-fizz", ["python", "py-text"], "Fizz, Buzz and numbers", "Mix: loops, if / elif, and text.",
      ["Build the list <code>out</code> for 1 to 15: \"FizzBuzz\" for multiples of 15, \"Fizz\" for multiples of 3, \"Buzz\" for multiples of 5, otherwise the number as text.", "Join <code>out</code> with commas into one string <code>line</code>."],
      [["Check 15 first, then 3, then 5.", "Multiple of 3: <code>n % 3 == 0</code>.", "Otherwise <code>str(n)</code>."],
       ["<code>\",\".join(list_of_strings)</code>", "<code>line = \",\".join(out)</code>"]],
      R`# Step 1: FizzBuzz for 1 ... 15
out = None
# Step 2: one comma-separated string
line = None

print(line)`,
      R`# Step 1: FizzBuzz for 1 ... 15
out = []
for n in range(1, 16):
    if n % 15 == 0:
        out.append("FizzBuzz")
    elif n % 3 == 0:
        out.append("Fizz")
    elif n % 5 == 0:
        out.append("Buzz")
    else:
        out.append(str(n))
# Step 2: one comma-separated string
line = ",".join(out)

print(line)`,
      [R`assert out is not None, "out is still None."
assert len(out) == 15 and out[2] == "Fizz" and out[4] == "Buzz" and out[14] == "FizzBuzz" and out[0] == "1", "Check 3 -> Fizz, 5 -> Buzz, 15 -> FizzBuzz, 1 -> '1' (text)."`,
       R`assert line is not None, "line is still None."
assert line.startswith("1,2,Fizz,4,Buzz") and line.endswith("14,FizzBuzz"), "line should start '1,2,Fizz,4,Buzz' and end '14,FizzBuzz'."`],
      "join only works on strings, which is why the numbers become str(n)."),

    T("mx-normalize", ["numpy", "py-funcs"], "A scaling function", "Mix: a function that works on arrays.",
      ["Write <code>normalize(a)</code> that rescales an array to the range 0 … 1: (a − min) / (max − min)."],
      [["<code>a.min()</code> and <code>a.max()</code> work on arrays.", "The whole formula works on every element at once.", "<code>return (a - a.min()) / (a.max() - a.min())</code>"]],
      R`import numpy as np

# Step 1: rescale to 0 ... 1
def normalize(a):
    return None

print(normalize(np.array([10, 15, 20, 30])))`,
      R`import numpy as np

# Step 1: rescale to 0 ... 1
def normalize(a):
    return (a - a.min()) / (a.max() - a.min())

print(normalize(np.array([10, 15, 20, 30])))`,
      [R`_r = normalize(np.array([10, 15, 20, 30]))
assert _r is not None, "normalize returned None."
assert np.allclose(_r, [0, 0.25, 0.5, 1]), "normalize([10, 15, 20, 30]) should be [0, 0.25, 0.5, 1]."`],
      "This is min-max scaling, a common step before machine learning."),

    T("mx-digits", ["py-algo", "py-funcs"], "Digit sum with recursion", "Mix: a recursive function.",
      ["Write <code>digit_sum(n)</code> that adds the digits of a non-negative int <b>recursively</b>: the last digit plus the digit sum of the rest."],
      [["The last digit is <code>n % 10</code>; the rest is <code>n // 10</code>.", "Base case: <code>if n &lt; 10: return n</code>.", "<code>return n % 10 + digit_sum(n // 10)</code>"]],
      R`# Step 1: the sum of the digits, recursively
def digit_sum(n):
    return None

print(digit_sum(4096))`,
      R`# Step 1: the sum of the digits, recursively
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(4096))`,
      [R`assert digit_sum(4096) == 19, "digit_sum(4096) should be 4 + 0 + 9 + 6 = 19."
assert digit_sum(7) == 7 and digit_sum(0) == 0, "One digit: the sum is the digit itself."
assert digit_sum(999999) == 54, "digit_sum(999999) should be 54."`]
      , "Each call handles one digit and passes the rest on, until a single digit is left.")
  ];

  // ---------------------------------------------------------------- page
  let F = { topic: "all", kind: "all", untried: false };
  try { F = Object.assign(F, JSON.parse(localStorage.getItem(FKEY)) || {}); } catch (e) { }
  const saveF = () => { try { localStorage.setItem(FKEY, JSON.stringify(F)); } catch (e) { } };

  function render(main, opts) {
    const { modules, isDone, esc, typeset } = opts;
    const pyMods = modules;
    const a = window.STATS ? window.STATS.analyze(pyMods) : { mods: pyMods.map(m => ({ m, n: 0, score: null })) };
    const info = {};
    a.mods.forEach(x => {
      const lessons = x.m.lessons.filter(l => isDone(l.id)).length;
      info[x.m.id] = { m: x.m, score: x.score, n: x.n, lessons, learned: lessons > 0 || x.n > 0 };
    });
    const learned = pyMods.filter(m => info[m.id].learned);
    const ok = id => F.untried || (info[id] && info[id].learned);
    const solved = t => window.LAB.solved(PREFIX, t.id);
    const weak = t => Math.min(...t.mods.map(id => info[id] && info[id].score != null ? info[id].score : 101));
    if (F.topic !== "all" && !ok(F.topic)) F.topic = "all";
    let list = TASKS.filter(t => t.mods.every(ok))
      .filter(t => F.topic === "all" || t.mods.includes(F.topic))
      .filter(t => F.kind === "all" || (F.kind === "mix" ? t.mods.length > 1 : t.mods.length === 1));
    list = list.map((t, k) => ({ t, k })).sort((x, y) => weak(x.t) - weak(y.t) || x.k - y.k).map(x => x.t);
    const shown = pyMods.filter(m => ok(m.id));
    const cls = s => s == null ? "" : s >= 80 ? "strong" : s >= 60 ? "ok" : "weak";
    const title = m => (window.STATS && m.title.length > 18 ? m.title.split(/[,:&]/)[0].trim() : m.title);
    const count = () => {
      const tl = list.map(t => window.LAB.tally(PREFIX, t.id));
      const answered = tl.filter(x => x && x.s).length, passed = list.filter(solved).length, failed = list.filter((t, k) => tl[k] && tl[k].s && !solved(t)).length;
      const subs = tl.reduce((n, x) => n + (x ? x.s : 0), 0), subsOk = tl.reduce((n, x) => n + (x ? x.ok : 0), 0);
      const lvs = list.map(t => window.LAB.level(PREFIX, t)).filter(x => x != null);
      const avgLv = lvs.length ? Math.round(lvs.reduce((n, x) => n + x, 0) / lvs.length * 10) / 10 : null;
      return `${avgLv != null ? `<span class="dc-lvl" style="--lc:${window.LAB.levelColor(Math.round(avgLv))}">Average level <b>${avgLv}</b>/10</span>` : ""}<span>Answered <b>${answered}</b> of ${list.length}</span><span class="ok">Passed <b>${passed}</b></span><span class="bad">Not passed yet <b>${failed}</b></span><span class="mt-subs">${subs} submissions: ${subsOk} passed, ${subs - subsOk} failed</span>`;
    };
    main.innerHTML = `
      <div class="crumbs"><a href="#/python">My learning</a> / Tasks for me</div>
      <h1>Tasks for me</h1>
      <p class="lead">Small coding tasks from the topics you have already studied. Your weakest topics (from My analysis) come first, and some tasks mix two topics.</p>
      <div class="mt-bar">
        <div class="mt-row" role="group" aria-label="Topic">
          <button class="mt-chip${F.topic === "all" ? " on" : ""}" data-topic="all">All my topics</button>
          ${shown.map(m => { const i = info[m.id]; return `<button class="mt-chip${F.topic === m.id ? " on" : ""}" data-topic="${m.id}">${esc(title(m))}${i.score != null ? ` <b class="${cls(i.score)}">${i.score}%</b>` : ""}</button>`; }).join("")}
        </div>
        <div class="mt-row mt-sub">
          <span class="mt-seg" role="group" aria-label="Kind of task">
            ${[["all", "All tasks"], ["one", "One topic"], ["mix", "Mixed topics"]].map(([k, l]) => `<button class="${F.kind === k ? "on" : ""}" data-kind="${k}" aria-pressed="${F.kind === k}">${l}</button>`).join("")}
          </span>
          <label class="mt-untried"><input type="checkbox" data-untried ${F.untried ? "checked" : ""}> Include topics I have not studied yet</label>
          <span class="mt-count">${count()}</span>
        </div>
      </div>
      ${!learned.length && !F.untried ? `<section class="stats-empty"><p>You have not studied a Python topic yet, so there are no tasks for you yet. Finish a lesson (or answer a few questions) and its tasks appear here.</p><p><a class="btn" href="#/m/python">Start with Python Basics</a></p></section>` : ""}
      ${learned.length || F.untried ? (list.length ? `<section class="mt-body"></section>` : `<p class="lead">No tasks match this choice. Try "All tasks" or another topic.</p>`) : ""}`;
    main.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => { F.topic = b.dataset.topic; saveF(); render(main, opts); });
    main.querySelectorAll("[data-kind]").forEach(b => b.onclick = () => { F.kind = b.dataset.kind; saveF(); render(main, opts); });
    const u = main.querySelector("[data-untried]"); if (u) u.onchange = () => { F.untried = u.checked; saveF(); render(main, opts); };
    const body = main.querySelector(".mt-body");
    if (!body) return;
    // Topic tags on each task, so the learner sees which topics it trains.
    const CODE = list.map(t => Object.assign({}, t, { context: `<span class="mt-tags">${t.mods.map(id => `<span class="mt-tag">${esc(title(info[id].m))}</span>`).join("")}</span> ${t.context}` }));
    const first = Math.max(0, list.findIndex(t => !solved(t)));
    window.LAB.renderCode(body, {
      CODE, prefix: PREFIX, module: "python", topic: "mytasks", esc, typeset, startAt: first,
      endLabel: "Back to the first task",
      onEnd: () => { window.scrollTo(0, 0); render(main, opts); },
      onChange: () => { const c = main.querySelector(".mt-count"); if (c) c.innerHTML = count(); }
    });
  }

  window.MYTASKS = { render, tasks: TASKS, count: () => TASKS.length };
})();
