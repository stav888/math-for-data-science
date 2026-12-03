(function () {
const R = String.raw;
// Core Python lessons. Grouped into modules by js/content/python-modules.js.
window.PY_POOL = (window.PY_POOL || []).concat([
{
  id: "py-types",
  title: "Numbers, Text & Types",
  summary: "int, float, str and bool, and how to turn one into another.",
  tags: ["python", "types", "int", "float", "str", "bool", "conversion"],
  body: R`
<p>Every value in Python has a <b>type</b>. The type decides what you can do with it. <code>type()</code> tells you which one it is.</p>
<pre><code>print(type(7))        # int: a whole number
print(type(7.5))      # float: a number with a decimal point
print(type("7"))      # str: text
print(type(True))     # bool: True or False</code></pre>

<h2>Dividing numbers</h2>
<pre><code>print(7 / 2)     # 3.5   normal division always gives a float
print(7 // 2)    # 3     whole-number division (drops the rest)
print(7 % 2)     # 1     the remainder
print(2 ** 10)   # 1024  power</code></pre>
<p><code>%</code> is handy for "is it even?": <code>n % 2 == 0</code>.</p>

<h2>Converting between types</h2>
<pre><code>age_text = "31"
age = int(age_text)       # text to a whole number
print(age + 1)            # 32

price = float("9.90")     # text to a decimal number
print(price * 2)          # 19.8

print(str(42) + "!")      # number to text: 42!
print(round(3.14159, 2))  # 3.14</code></pre>
<p>Text that comes from a file or a form is always a <code>str</code>, even when it looks like a number. Convert it before doing math.</p>

<h2>Truthy and falsy</h2>
<p><code>bool()</code> turns anything into True or False. Zero, empty text and empty lists are False; almost everything else is True.</p>
<pre><code>print(bool(0), bool(""), bool([]))     # False False False
print(bool(5), bool("hi"), bool([1]))  # True True True</code></pre>`,
  quiz: [
    { q: "What is <code>17 // 5</code>?", options: ["3.4", "3", "2", "85"], answer: 1, explain: "// keeps only the whole part: 17 ÷ 5 = 3.4, so 3." },
    { q: "What does <code>int(\"8\") + 2</code> give?", options: ["\"82\"", "10", "an error", "8.2"], answer: 1, explain: "int(\"8\") is the number 8, and 8 + 2 = 10." },
    { q: "Which of these is False?", options: ["bool(\"0\")", "bool(0)", "bool([0])", "bool(-1)"], answer: 1, explain: "Only the number zero is falsy here. \"0\" is non-empty text, and [0] is a non-empty list." }
  ]
},
{
  id: "py-while",
  title: "While Loops, break & continue",
  summary: "Repeat until a condition changes, and steer a loop from the inside.",
  tags: ["python", "while", "break", "continue", "loops"],
  body: R`
<p>A <code>for</code> loop runs a known number of times. A <code>while</code> loop keeps going <b>as long as</b> its condition is True. Use it when you don't know in advance how many rounds you need.</p>
<pre><code>savings = 100
months = 0
while savings &lt; 200:
    savings = savings * 1.1     # grow by 10% a month
    months = months + 1
print(months)                   # 8 months to double</code></pre>
<p>Make sure something inside the loop changes the condition. Otherwise it never stops.</p>

<h2>break: stop now</h2>
<pre><code>numbers = [4, 7, 12, 3, 20]
for n in numbers:
    if n > 10:
        print("first big number:", n)    # 12
        break</code></pre>

<h2>continue: skip to the next round</h2>
<pre><code>for n in range(1, 8):
    if n % 2 == 0:
        continue          # skip even numbers
    print(n)              # 1 3 5 7</code></pre>

<h2>A shorter way to update</h2>
<p><code>x += 1</code> means <code>x = x + 1</code>. Also <code>-=</code>, <code>*=</code> and <code>/=</code>.</p>
<pre><code>count = 10
while count > 0:
    count -= 3
print(count)    # -2</code></pre>`,
  quiz: [
    { q: "How many times does the body run?<pre><code>i = 0\nwhile i &lt; 3:\n    i += 1</code></pre>", options: ["2", "3", "4", "forever"], answer: 1, explain: "i goes 0 → 1 → 2 → 3. After the third round, i < 3 is False." },
    { q: "What does <code>break</code> do?", options: ["skips one round", "ends the loop at once", "restarts the loop", "stops the whole program"], answer: 1, explain: "break leaves the loop right away; the code after the loop continues." }
  ]
},
{
  id: "py-tuples-sets",
  title: "Tuples & Sets",
  summary: "Fixed groups of values, and collections with no duplicates.",
  tags: ["python", "tuple", "set", "unpacking", "union", "intersection"],
  body: R`
<h2>Tuples: a list you can't change</h2>
<p>A <b>tuple</b> uses round brackets. Once made, it cannot change. Use it for values that belong together, like a point.</p>
<pre><code>point = (3, 4)
print(point[0])       # 3
x, y = point          # unpacking: x = 3, y = 4
print(x + y)          # 7</code></pre>
<p>Unpacking also swaps two values in one line: <code>a, b = b, a</code>.</p>
<pre><code>def min_max(values):
    return min(values), max(values)   # returns a tuple

low, high = min_max([5, 2, 9])
print(low, high)      # 2 9</code></pre>

<h2>Sets: no duplicates</h2>
<p>A <b>set</b> keeps each value once, in no particular order. It is the quickest way to remove duplicates or test "is it in there?". A set forgets the order: to drop duplicates and keep the order, use <code>list(dict.fromkeys(x))</code>.</p>
<pre><code>cities = ["Haifa", "Eilat", "Haifa", "Acre"]
unique = set(cities)
print(len(unique))           # 3
print("Eilat" in unique)     # True</code></pre>

<h2>Set math</h2>
<pre><code>a = {"python", "sql", "excel"}
b = {"python", "r"}
print(a & b)    # in both: {'python'}
print(a | b)    # in either: all four
print(a - b)    # in a but not in b: {'sql', 'excel'}</code></pre>`,
  quiz: [
    { q: "What is <code>len(set([1, 1, 2, 3, 3, 3]))</code>?", options: ["6", "3", "2", "1"], answer: 1, explain: "The set keeps 1, 2 and 3 once each." },
    { q: "After <code>x, y = (5, 8)</code>, what is <code>y</code>?", options: ["5", "8", "(5, 8)", "13"], answer: 1, explain: "Unpacking gives the second value to y." }
  ]
},
{
  id: "py-loop-patterns",
  title: "Loop Patterns",
  summary: "Count, total, find the best, build a new list, and loop inside a loop.",
  tags: ["python", "loops", "patterns", "accumulate", "nested loops", "enumerate", "zip"],
  body: R`
<p>Most loops follow one of a few patterns. Learn these and you can solve most "go through the data" problems.</p>

<h2>Accumulate: a running total</h2>
<pre><code>sales = [120, 80, 150, 90]
total = 0
for s in sales:
    total += s
print(total)              # 440</code></pre>

<h2>Count what matches</h2>
<pre><code>big = 0
for s in sales:
    if s > 100:
        big += 1
print(big)                # 2</code></pre>

<h2>Find the best so far</h2>
<pre><code>best = sales[0]
for s in sales:
    if s > best:
        best = s
print(best)               # 150 (same as max(sales))</code></pre>

<h2>Build a new list</h2>
<pre><code>with_tax = []
for s in sales:
    with_tax.append(s * 1.17)
print(with_tax)</code></pre>

<h2>enumerate and zip</h2>
<p><code>enumerate</code> gives the position with each item. <code>zip</code> walks two lists side by side.</p>
<pre><code>names = ["Dana", "Avi", "Noa", "Tom"]
for i, name in enumerate(names):
    print(i, name)

for name, s in zip(names, sales):
    print(name, "sold", s)</code></pre>

<h2>A loop inside a loop</h2>
<pre><code>for row in range(1, 4):
    line = ""
    for col in range(1, 4):
        line += str(row * col) + " "
    print(line)        # a small times table</code></pre>`,
  quiz: [
    { q: "Which pattern finds the largest value?", options: ["start at 0 and add each value", "keep the best so far and replace it when you see a bigger one", "count the values", "append each value"], answer: 1, explain: "Keep a 'best so far' and update it whenever a value beats it." },
    { q: "How many times does the inner line run?<pre><code>for a in range(3):\n    for b in range(4):\n        print(a, b)</code></pre>", options: ["7", "12", "3", "4"], answer: 1, explain: "4 inner rounds for each of the 3 outer rounds: 3 × 4 = 12." }
  ]
},
{
  id: "py-func-args",
  title: "Function Arguments & Scope",
  summary: "Defaults, keyword arguments, *args, docstrings, and where variables live.",
  tags: ["python", "functions", "arguments", "default", "keyword", "scope", "docstring"],
  body: R`
<h2>Default values</h2>
<p>A parameter can have a default. The caller may leave it out.</p>
<pre><code>def price_with_tax(price, tax=0.17):
    return round(price * (1 + tax), 2)

print(price_with_tax(100))         # 117.0, uses the default
print(price_with_tax(100, 0.05))   # 105.0</code></pre>

<h2>Keyword arguments</h2>
<p>Name the arguments when you call, and the order no longer matters. It also makes the call easier to read.</p>
<pre><code>print(price_with_tax(tax=0.1, price=50))   # 55.0</code></pre>

<h2>Any number of arguments</h2>
<p><code>*args</code> collects extra positional values into a tuple.</p>
<pre><code>def average(*args):
    return sum(args) / len(args)

print(average(4, 8, 6))      # 6.0
print(average(10, 20))       # 15.0</code></pre>

<h2>Docstrings</h2>
<p>A string right under <code>def</code> explains what the function does. <code>help()</code> shows it.</p>
<pre><code>def bmi(weight, height):
    """Body-mass index: weight in kg, height in metres."""
    return weight / height ** 2

print(round(bmi(70, 1.75), 1))   # 22.9
help(bmi)</code></pre>

<h2>Scope: where a variable lives</h2>
<p>A variable made inside a function is <b>local</b>: it exists only while the function runs.</p>
<pre><code>def f():
    inside = 5
    return inside * 2

print(f())          # 10
# print(inside)     # would fail: inside only exists in f</code></pre>
<p>Pass values in as arguments and send results out with <code>return</code>. That keeps functions easy to test.</p>`,
  quiz: [
    { q: "With <code>def f(a, b=2): return a * b</code>, what is <code>f(5)</code>?", options: ["5", "7", "10", "an error"], answer: 2, explain: "b uses its default 2, so 5 × 2 = 10." },
    { q: "What is <code>args</code> inside <code>def g(*args)</code> after <code>g(1, 2, 3)</code>?", options: ["1", "[1, 2, 3]", "(1, 2, 3)", "6"], answer: 2, explain: "*args collects the values into a tuple." }
  ]
},
{
  id: "py-lambda",
  title: "Lambda, sorted, map & filter",
  summary: "Small one-line functions, and passing functions to other functions.",
  tags: ["python", "lambda", "sorted", "key", "map", "filter", "any", "all", "functional"],
  body: R`
<p>In Python a function is a value: you can store it in a variable or pass it to another function.</p>

<h2>lambda: a function in one line</h2>
<pre><code>double = lambda x: x * 2
print(double(7))       # 14
# the same as:  def double(x): return x * 2</code></pre>

<h2>sorted with a key</h2>
<p>The <code>key</code> function says what to sort by.</p>
<pre><code>words = ["banana", "fig", "apple"]
print(sorted(words))                 # alphabetical
print(sorted(words, key=len))        # by length: fig, apple, banana

people = [("Dana", 31), ("Avi", 25), ("Noa", 40)]
print(sorted(people, key=lambda p: p[1]))                 # youngest first
print(sorted(people, key=lambda p: p[1], reverse=True))   # oldest first</code></pre>

<h2>map and filter</h2>
<pre><code>nums = [1, 2, 3, 4, 5, 6]
print(list(map(lambda n: n * n, nums)))         # [1, 4, 9, 16, 25, 36]
print(list(filter(lambda n: n % 2 == 0, nums))) # [2, 4, 6]</code></pre>
<p>A list comprehension does the same and is often easier to read: <code>[n * n for n in nums if n % 2 == 0]</code>.</p>

<h2>any, all, min and max with a key</h2>
<pre><code>scores = [72, 95, 58]
print(any(s >= 90 for s in scores))   # True: at least one
print(all(s >= 60 for s in scores))   # False: not every one
print(max(people, key=lambda p: p[1]))  # ('Noa', 40)</code></pre>`,
  quiz: [
    { q: "What is <code>sorted([\"ccc\", \"a\", \"bb\"], key=len)</code>?", options: ["['a', 'bb', 'ccc']", "['ccc', 'bb', 'a']", "['a', 'ccc', 'bb']", "[1, 2, 3]"], answer: 0, explain: "Sorted by length: 1, 2, then 3 letters." },
    { q: "What does <code>list(filter(lambda n: n > 2, [1, 2, 3, 4]))</code> give?", options: ["[1, 2]", "[3, 4]", "[False, False, True, True]", "2"], answer: 1, explain: "filter keeps the values where the function returns True: 3 and 4." }
  ]
},
{
  id: "py-errors",
  title: "Errors & try / except",
  summary: "Read an error message, catch errors, and raise your own.",
  tags: ["python", "errors", "exceptions", "try", "except", "raise", "debugging"],
  body: R`
<p>When something goes wrong, Python stops and shows an <b>error</b> (an <i>exception</i>). The last line says what kind of error it is and why. Read it from the bottom.</p>
<ul>
  <li><code>NameError</code>: a name that doesn't exist (often a typo).</li>
  <li><code>TypeError</code>: the wrong type, like <code>"5" + 5</code>.</li>
  <li><code>ValueError</code>: right type, bad value, like <code>int("abc")</code>.</li>
  <li><code>IndexError</code> / <code>KeyError</code>: a position or key that isn't there.</li>
  <li><code>ZeroDivisionError</code>: dividing by zero.</li>
</ul>

<h2>try / except: handle it</h2>
<pre><code>def to_number(text):
    try:
        return float(text)
    except ValueError:
        return None          # bad input: no crash

print(to_number("3.5"))      # 3.5
print(to_number("n/a"))      # None</code></pre>

<h2>Cleaning a messy column</h2>
<pre><code>raw = ["12", "7", "", "abc", "30"]
clean = []
for r in raw:
    try:
        clean.append(int(r))
    except ValueError:
        pass                  # skip what can't be read
print(clean)                  # [12, 7, 30]</code></pre>

<h2>else and finally</h2>
<pre><code>try:
    result = 10 / 2
except ZeroDivisionError:
    print("can't divide by zero")
else:
    print("worked:", result)    # runs only if there was no error
finally:
    print("done")               # always runs</code></pre>

<h2>raise: your own error</h2>
<pre><code>def set_age(age):
    if age &lt; 0:
        raise ValueError("age can't be negative")
    return age

try:
    set_age(-3)
except ValueError as e:
    print("Problem:", e)</code></pre>`,
  quiz: [
    { q: "Which error does <code>int(\"hello\")</code> raise?", options: ["TypeError", "ValueError", "NameError", "KeyError"], answer: 1, explain: "The type (text) is allowed, but this value can't become a number: ValueError." },
    { q: "When does the <code>finally</code> block run?", options: ["only after an error", "only without an error", "always", "never"], answer: 2, explain: "finally always runs, error or not. It is used for clean-up." }
  ]
},
{
  id: "py-classes",
  title: "Classes & Objects",
  summary: "Bundle data and the functions that use it into your own type.",
  tags: ["python", "class", "object", "oop", "init", "method", "inheritance", "dataclass"],
  body: R`
<p>A <b>class</b> is a blueprint. An <b>object</b> is one thing made from it. A class holds data (attributes) together with functions that work on that data (methods).</p>
<pre><code>class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner          # attributes
        self.balance = balance

    def deposit(self, amount):      # a method
        self.balance += amount

    def __repr__(self):
        return f"Account({self.owner}, {self.balance})"

acc = Account("Dana", 100)
acc.deposit(50)
print(acc.balance)    # 150
print(acc)            # Account(Dana, 150)</code></pre>
<ul>
  <li><code>__init__</code> runs when the object is created. It sets the starting values.</li>
  <li><code>self</code> is the object itself. <code>self.balance</code> is "this account's balance".</li>
  <li><code>__repr__</code> decides how the object looks when printed.</li>
</ul>

<h2>Inheritance</h2>
<p>A class can build on another one and change only what is different.</p>
<pre><code>class Savings(Account):
    def add_interest(self, rate):
        self.balance *= 1 + rate

s = Savings("Avi", 1000)
s.deposit(100)          # inherited from Account
s.add_interest(0.05)
print(round(s.balance, 2))    # 1155.0</code></pre>

<h2>dataclass: less typing</h2>
<p>For classes that mostly hold data, <code>@dataclass</code> writes <code>__init__</code> and <code>__repr__</code> for you.</p>
<pre><code>from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

    def dist(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

p = Point(3, 4)
print(p, p.dist())     # Point(x=3, y=4) 5.0</code></pre>`,
  quiz: [
    { q: "What does <code>__init__</code> do?", options: ["prints the object", "sets up a new object's starting values", "deletes the object", "compares two objects"], answer: 1, explain: "It runs once, when the object is created, and fills in its attributes." },
    { q: "In a method, what is <code>self</code>?", options: ["the class", "the object the method was called on", "a keyword for loops", "the first argument the caller types"], answer: 1, explain: "acc.deposit(50) passes acc as self, so self.balance is acc's balance." }
  ]
},
{
  id: "py-files",
  title: "Reading & Writing Files",
  summary: "Save text to a file, read it back line by line, and parse it.",
  tags: ["python", "files", "open", "read", "write", "with"],
  body: R`
<p><code>open()</code> opens a file. Use it with <code>with</code>: the file is closed for you when the block ends. The mode says what you want: <code>"w"</code> write (replaces the file), <code>"a"</code> add to the end, <code>"r"</code> read.</p>
<pre><code>with open("notes.txt", "w") as f:
    f.write("apples 3\n")
    f.write("pears 5\n")
    f.write("plums 2\n")

with open("notes.txt") as f:      # "r" is the default
    print(f.read())</code></pre>
<p>On this site the file lives in the browser's memory, so you can try it safely.</p>

<h2>Line by line</h2>
<p>Looping over a file gives one line at a time. <code>strip()</code> removes the newline at the end, and <code>split()</code> cuts a line into words.</p>
<pre><code>total = 0
with open("notes.txt") as f:
    for line in f:
        name, qty = line.strip().split()
        total += int(qty)
print(total)        # 10</code></pre>

<h2>Useful string tools for parsing</h2>
<pre><code>line = "  Dana, 31 , Haifa \n"
parts = [p.strip() for p in line.split(",")]
print(parts)                  # ['Dana', '31', 'Haifa']
print("-".join(parts))        # Dana-31-Haifa
print("data.csv".endswith(".csv"))   # True</code></pre>`,
  quiz: [
    { q: "What does the mode <code>\"a\"</code> do?", options: ["read", "replace the file", "add to the end of the file", "delete the file"], answer: 2, explain: "\"a\" (append) keeps what is there and writes after it." },
    { q: "What is <code>\"x,y,z\".split(\",\")</code>?", options: ["'xyz'", "['x', 'y', 'z']", "('x', 'y', 'z')", "3"], answer: 1, explain: "split cuts the string at each comma and returns a list." }
  ]
},
{
  id: "py-json-csv",
  title: "CSV & JSON Data",
  summary: "The two most common data formats, read and written with Python's own tools.",
  tags: ["python", "csv", "json", "data formats", "parsing"],
  body: R`
<h2>CSV: a table as text</h2>
<p>CSV means comma-separated values: one row per line, a comma between fields, the first line usually holds the column names. The <code>csv</code> module handles quotes and commas inside fields for you.</p>
<pre><code>import csv, io

text = """name,city,sales
Dana,Haifa,120
Avi,Eilat,80
Noa,Haifa,150"""

rows = list(csv.DictReader(io.StringIO(text)))
print(rows[0])                       # {'name': 'Dana', 'city': 'Haifa', 'sales': '120'}
print(sum(int(r["sales"]) for r in rows))   # 350</code></pre>
<p><code>io.StringIO</code> makes a string act like a file. With a real file you would write <code>open("sales.csv")</code> instead. Every field comes back as text, so convert numbers yourself (or use pandas, which does it for you).</p>

<h2>Writing CSV</h2>
<pre><code>with open("out.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["name", "score"])
    w.writerow(["Dana", 91])
print(open("out.csv").read())</code></pre>

<h2>JSON: nested data</h2>
<p>JSON is how web APIs send data. It maps straight onto Python dictionaries and lists.</p>
<pre><code>import json

text = '{"user": "dana", "tags": ["ml", "sql"], "active": true}'
data = json.loads(text)          # JSON text to Python
print(data["tags"][0])           # ml

data["tags"].append("python")
print(json.dumps(data, indent=2))   # Python back to JSON text</code></pre>
<p>Note the small differences: JSON writes <code>true</code>, <code>false</code>, <code>null</code>; Python uses <code>True</code>, <code>False</code>, <code>None</code>.</p>`,
  quiz: [
    { q: "What type is every field that <code>csv.DictReader</code> returns?", options: ["int", "float", "str", "it depends on the value"], answer: 2, explain: "The csv module reads text; you convert numbers yourself." },
    { q: "What does <code>json.loads</code> do?", options: ["turns Python data into JSON text", "turns JSON text into Python data", "loads a CSV file", "downloads a file"], answer: 1, explain: "loads = load from a string: JSON text in, dictionaries and lists out." }
  ]
},
{
  id: "py-regex",
  title: "Regular Expressions",
  summary: "Find, extract and clean patterns in text with the re module.",
  tags: ["python", "regex", "regular expressions", "re", "text", "patterns"],
  body: R`
<p>A <b>regular expression</b> (regex) describes a pattern in text: "digits", "an email address", "a date". Python's <code>re</code> module searches with it. Write patterns as raw strings, <code>r"..."</code>, so the backslashes stay as they are.</p>

<h2>The building blocks</h2>
<ul>
  <li><code>\d</code> a digit, <code>\w</code> a letter, digit or _, <code>\s</code> any whitespace (space, tab or newline).</li>
  <li><code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>{3}</code> exactly 3.</li>
  <li><code>[abc]</code> any one of a, b, c. <code>.</code> any character.</li>
  <li><code>^</code> start of the text, <code>$</code> end.</li>
</ul>

<h2>Find all matches</h2>
<pre><code>import re

text = "Order 17 shipped 3 boxes on 2024-05-01"
print(re.findall(r"\d+", text))     # ['17', '3', '2024', '05', '01']</code></pre>

<h2>search and groups</h2>
<p>Round brackets make a <b>group</b>: a part of the match you can pull out.</p>
<pre><code>m = re.search(r"(\d{4})-(\d{2})-(\d{2})", text)
if m:
    print(m.group(0))     # 2024-05-01  the whole match
    print(m.group(1))     # 2024        the first group</code></pre>

<h2>Replace with sub</h2>
<pre><code>phone = "054-123 4567"
print(re.sub(r"\D", "", phone))      # 0541234567  (\D = not a digit)

messy = "too    many   spaces"
print(re.sub(r"\s+", " ", messy))    # too many spaces</code></pre>

<h2>Checking a whole value</h2>
<pre><code>def is_zip(s):
    return re.fullmatch(r"\d{7}", s) is not None

print(is_zip("3200003"), is_zip("32a0003"))   # True False</code></pre>
<p>Add <code>flags=re.IGNORECASE</code> to ignore upper and lower case.</p>`,
  quiz: [
    { q: "What does <code>re.findall(r\"\\d+\", \"a1b22c333\")</code> give?", options: ["['1', '2', '2', '3', '3', '3']", "['1', '22', '333']", "['a', 'b', 'c']", "6"], answer: 1, explain: "\\d+ grabs each run of digits as one match." },
    { q: "In a pattern, what does <code>?</code> mean after a character?", options: ["any character", "the character is optional", "one or more", "the end of the text"], answer: 1, explain: "? means zero or one: colou?r matches color and colour." }
  ]
},
{
  id: "py-generators",
  title: "Iterators & Generators",
  summary: "Produce values one at a time with yield, without building a whole list.",
  tags: ["python", "generator", "yield", "iterator", "lazy", "itertools"],
  body: R`
<p>A <code>for</code> loop works on anything you can <b>iterate</b>: lists, strings, files, ranges. An <b>iterator</b> hands out one value each time you ask with <code>next()</code>.</p>
<pre><code>it = iter([10, 20, 30])
print(next(it))   # 10
print(next(it))   # 20</code></pre>

<h2>Generators: functions that yield</h2>
<p>A function with <code>yield</code> becomes a <b>generator</b>. Each <code>yield</code> hands out one value and pauses until the next one is asked for.</p>
<pre><code>def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)          # 3 2 1
print(list(countdown(5)))   # [5, 4, 3, 2, 1]</code></pre>

<h2>Why bother? Memory</h2>
<p>A generator never stores all its values. It can even run forever, and you take only what you need.</p>
<pre><code>def evens():
    n = 0
    while True:
        yield n
        n += 2

g = evens()
print([next(g) for _ in range(5)])    # [0, 2, 4, 6, 8]</code></pre>

<h2>Generator expressions</h2>
<p>Like a list comprehension, but with round brackets. Great inside <code>sum</code>, <code>max</code> or <code>any</code>.</p>
<pre><code>print(sum(x * x for x in range(1, 1001)))   # 333833500, no big list built</code></pre>

<h2>itertools</h2>
<pre><code>import itertools
print(list(itertools.islice(evens(), 3)))           # first 3: [0, 2, 4]
print(list(itertools.combinations("abc", 2)))      # all pairs</code></pre>`,
  quiz: [
    { q: "What makes a function a generator?", options: ["it returns a list", "it uses yield", "it uses lambda", "its name starts with gen"], answer: 1, explain: "Any function containing yield is a generator function." },
    { q: "What is <code>list(x * 2 for x in range(3))</code>?", options: ["[0, 2, 4]", "[2, 4, 6]", "(0, 2, 4)", "6"], answer: 0, explain: "range(3) is 0, 1, 2; doubled: [0, 2, 4]." }
  ]
}
]);
})();
