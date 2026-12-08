// "About this topic": a short explanation shown at the top of each Python guided lesson.
// { what, code?, points?, why }
(function () {
const R = String.raw;
window.PY_EXPLAIN = {

// ---------- Python Basics ----------
"python-basics": { what: R`Python reads your code line by line, top to bottom. <code>print()</code> shows a value on the screen, and <code>=</code> stores a value under a name (a <b>variable</b>) so you can use it later.`,
  code: R`price = 20
qty = 3
print(price * qty)    # 60`,
  points: [R`<code>+ - * /</code> work like a calculator; <code>**</code> is a power.`, R`A variable can be changed: <code>qty = qty + 1</code>.`, R`Text after <code>#</code> is a comment: Python ignores it.`],
  why: "Every program, from a small script to a machine-learning model, is built from these steps: store values and calculate with them." },
"py-types": { what: R`Every value has a <b>type</b>: <code>int</code> (whole number), <code>float</code> (decimal), <code>str</code> (text) or <code>bool</code> (True/False). The type decides what an operation does, and <code>int()</code>, <code>float()</code>, <code>str()</code> convert between them.`,
  code: R`print(7 / 2, 7 // 2, 7 % 2)   # 3.5 3 1
print(int("12") + 1)           # 13`,
  points: [R`<code>/</code> always gives a float; <code>//</code> drops the remainder; <code>%</code> gives the remainder.`, R`Data from files and forms arrives as text: convert it before doing math.`],
  why: "Wrong types are one of the most common bugs in data work: a number read as text adds up as \"1\" + \"2\" = \"12\"." },
"py-floats": { what: R`Float numbers are stored in binary, so some decimal values cannot be represented exactly. That is why <code>0.1 + 0.2</code> is not exactly <code>0.3</code>. Use <code>round()</code> for display and <code>math.isclose()</code> for safe comparisons.`,
  code: R`print(0.1 + 0.2)                # 0.30000000000000004
import math
print(math.isclose(0.1 + 0.2, 0.3))  # True`,
  points: [R`<code>round(x, n)</code> rounds for display; it does not make every comparison safe.`, R`<code>math.isclose(a, b)</code> checks whether values are close enough.`, R`For exact decimal math like money, use <code>Decimal</code> from the <code>decimal</code> module.`],
  why: "Float surprises cause real bugs in comparisons, thresholds and financial calculations." },
"py-imports": { what: R`A <b>module</b> is reusable Python code. <code>import</code> loads it so you can use its functions and values. You can import a whole module, import specific names, or give a module an alias with <code>as</code>.`,
  code: R`import math
from math import sqrt
import math as m
print(math.pi, sqrt(16), m.ceil(2.1))`,
  points: [R`The standard library comes with Python (<code>math</code>, <code>random</code>, <code>json</code>).`, R`Packages like <code>numpy</code> and <code>pandas</code> are installed separately in normal setups; in this site they run in the browser.`, R`Common aliases: <code>import numpy as np</code>, <code>import pandas as pd</code>.`],
  why: "Imports let you use tested tools instead of rewriting everything yourself." },
"py-if": { what: R`<code>if</code> runs a block of code only when a condition is True. <code>elif</code> adds more conditions, and <code>else</code> catches everything left. The block is the indented lines under the colon.`,
  code: R`score = 82
if score >= 90:
    print("A")
elif score >= 70:
    print("B")     # this one runs
else:
    print("C")`,
  points: [R`Comparisons: <code>==  !=  &lt;  &gt;  &lt;=  &gt;=</code>.`, R`Combine with <code>and</code>, <code>or</code>, <code>not</code>.`, R`Python checks from the top and stops at the first True condition.`],
  why: "Decisions turn a calculator into a program: label a customer, flag an outlier, choose what to do with a missing value." },
"py-loops": { what: R`A <code>for</code> loop repeats a block once for each item. <code>range(n)</code> gives the numbers 0 to n − 1, so <code>for i in range(5)</code> runs 5 times.`,
  code: R`total = 0
for i in range(1, 5):   # 1, 2, 3, 4
    total += i
print(total)            # 10`,
  points: [R`<code>range(a, b)</code> starts at a and stops <b>before</b> b.`, R`<code>range(a, b, step)</code> jumps by step.`, R`You can loop over a list or a string directly: <code>for ch in "abc"</code>.`],
  why: "Loops let one short piece of code handle a thousand rows of data the same way it handles one." },
"py-while": { what: R`A <code>while</code> loop repeats as long as its condition stays True, so it fits when you don't know the number of rounds in advance. <code>break</code> leaves a loop at once; <code>continue</code> skips to the next round.`,
  code: R`n = 1
while n &lt; 100:
    n *= 2
print(n)       # 128`,
  points: [R`Something inside the loop must change the condition, or it never ends.`, R`<code>x += 1</code> is short for <code>x = x + 1</code>.`],
  why: "Repeat-until logic is everywhere: keep training until the error is small, keep asking until the input is valid." },

// ---------- Strings & Regex ----------
"py-strings": { what: R`A <b>string</b> is text in quotes. You can join strings with <code>+</code>, measure them with <code>len()</code>, pick characters by position, and build sentences with <b>f-strings</b>, where anything inside <code>{ }</code> is calculated.`,
  code: R`name = "Dana"
print(len(name), name[0], name.upper())   # 4 D DANA
print(f"{name} has {2 + 3} points")`,
  points: [R`Positions start at 0; <code>name[-1]</code> is the last character.`, R`Useful methods: <code>strip()</code>, <code>lower()</code>, <code>replace()</code>, <code>split()</code>.`],
  why: "Names, categories, emails and file paths are all text: cleaning strings is a daily task in data science." },
"py-regex": { what: R`A <b>regular expression</b> is a small pattern language for text. <code>re.findall</code> finds every match, <code>re.search</code> finds the first, and <code>re.sub</code> replaces matches.`,
  code: R`import re
print(re.findall(r"\d+", "3 cats, 12 dogs"))   # ['3', '12']
print(re.sub(r"\s+", " ", "too   many  spaces"))`,
  points: [R`<code>\d</code> digit, <code>\w</code> word character, <code>\s</code> space, <code>.</code> any character.`, R`<code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>{3}</code> exactly 3.`, R`<code>( )</code> makes a group you can pull out with <code>m.group(1)</code>.`],
  why: "Regex pulls structure out of messy text: phone numbers, dates, IDs and prices inside free-text fields." },

// ---------- Collections ----------
"python-lists": { what: R`A <b>list</b> holds many values in order, inside square brackets. You read items by position, add with <code>append</code>, and loop over them.`,
  code: R`temps = [21, 25, 19]
temps.append(30)
print(temps[0], temps[-1], len(temps))   # 21 30 4
print(sum(temps) / len(temps))           # the average`,
  points: [R`Slices: <code>a[1:3]</code> is the items at positions 1 and 2.`, R`Lists can change; <code>sorted(a)</code> returns a sorted copy.`],
  why: "A column of data is, at heart, a list of values: most analysis starts by looping over one." },
"py-tuples-sets": { what: R`A <b>tuple</b> <code>(3, 4)</code> is a fixed group of values: you can read it but not change it, which also makes it safe to use as a dictionary key. A <b>set</b> <code>{1, 2, 3}</code> keeps each value once and forgets the order.`,
  code: R`x, y = (3, 4)                 # unpacking
print(set([1, 1, 2]))         # {1, 2}
print({1, 2, 3} & {2, 3, 4})  # {2, 3}: in both`,
  points: [R`<code>&</code> both, <code>|</code> either, <code>-</code> in the first but not the second.`, R`<code>x in a_set</code> is very fast.`],
  why: "Sets answer \"how many unique users?\" and \"which customers bought both?\" in one line." },
"py-dicts": { what: R`A <b>dictionary</b> maps <b>keys</b> to <b>values</b>, like a phone book. You look up by key instead of by position.`,
  code: R`prices = {"tea": 12, "coffee": 15}
prices["juice"] = 10          # add
print(prices["coffee"])       # 15
for item, p in prices.items():
    print(item, p)`,
  points: [R`<code>d.get(key, 0)</code> returns 0 if the key is missing, instead of an error.`, R`Keys are unique; <code>len(d)</code> counts them.`],
  why: "Counting, grouping and looking things up by name are all dictionary jobs, and JSON data is made of dictionaries." },
"py-comprehensions": { what: R`A <b>list comprehension</b> builds a new list in one line: an expression, a <code>for</code>, and an optional <code>if</code> filter.`,
  code: R`nums = [1, 2, 3, 4, 5]
print([n * n for n in nums])            # [1, 4, 9, 16, 25]
print([n for n in nums if n % 2 == 0])  # [2, 4]`,
  points: [R`Read it left to right: "n squared, for each n in nums".`, R`The same idea works for dictionaries: <code>{k: v for ...}</code>.`],
  why: "Comprehensions replace four-line loops with one readable line, which is why they appear in almost all Python data code." },
"py-loop-patterns": { what: R`Most loops follow a few patterns: <b>accumulate</b> a total, <b>count</b> what matches, keep the <b>best so far</b>, or <b>build</b> a new list. <code>enumerate</code> adds positions; <code>zip</code> walks two lists side by side.`,
  code: R`sales = [120, 80, 150]
best = sales[0]
for s in sales:
    if s > best:
        best = s
print(best)    # 150`,
  points: [R`Accumulate: start at 0, add each value.`, R`Count: start at 0, add 1 when a condition is True.`, R`Nested loops multiply: 3 outer × 4 inner = 12 rounds.`],
  why: "Recognizing the pattern is most of solving a problem: once you see \"best so far\", the code writes itself." },

// ---------- Functions ----------
"py-functions": { what: R`A <b>function</b> is a named, reusable block of code. It takes inputs (<b>parameters</b>), does its work, and sends a result back with <code>return</code>.`,
  code: R`def area(w, h):
    return w * h

print(area(3, 4))   # 12
print(area(5, 2))   # 10`,
  points: [R`Define once with <code>def</code>, call as often as you like.`, R`Without <code>return</code>, a function gives back <code>None</code>.`],
  why: "Functions keep code short, testable and reusable: the same cleaning step can run on every dataset." },
"py-func-args": { what: R`Parameters can have <b>default values</b>, callers can pass arguments <b>by name</b>, and <code>*args</code> accepts any number of values. Variables made inside a function are <b>local</b>: they disappear when it ends.`,
  code: R`def price(p, tax=0.17):
    return p * (1 + tax)

print(price(100))            # uses the default
print(price(tax=0, p=100))   # by name, any order`,
  points: [R`<code>*args</code> collects extra values into a tuple.`, R`A docstring under <code>def</code> explains what the function does.`],
  why: "Library functions like pandas' <code>read_csv</code> have dozens of optional arguments: defaults and keywords are how you use them." },
"py-lambda": { what: R`A <code>lambda</code> is a one-line function without a name. It is mostly passed to other functions, such as <code>sorted(key=...)</code>, <code>map</code>, <code>filter</code>, <code>max(key=...)</code>.`,
  code: R`people = [("Dana", 31), ("Avi", 25)]
print(sorted(people, key=lambda p: p[1]))   # by age
print(list(map(lambda x: x * 2, [1, 2])))   # [2, 4]`,
  points: [R`<code>key=</code> says what to compare, not how to sort.`, R`<code>any()</code> / <code>all()</code>: is at least one / every value True?`],
  why: "Sorting records by a field and applying a small rule to every value are everyday data tasks, and pandas' <code>.apply</code> uses the same idea." },
"py-generators": { what: R`A <b>generator</b> produces values one at a time with <code>yield</code>, instead of building a whole list in memory. A generator expression is a comprehension with round brackets.`,
  code: R`def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))             # [3, 2, 1]
print(sum(x * x for x in range(4)))   # 14`,
  points: [R`<code>next(g)</code> asks for the next value.`, R`Generators can even be endless; take only what you need.`],
  why: "Reading a huge file line by line, or streaming batches to a model, works because of generators: memory stays small." },

// ---------- Classes & Errors ----------
"py-classes": { what: R`A <b>class</b> is a blueprint for your own type of object. <code>__init__</code> sets each new object's data (<b>attributes</b>), and functions inside the class (<b>methods</b>) work on that data through <code>self</code>.`,
  code: R`class Account:
    def __init__(self, balance):
        self.balance = balance
    def deposit(self, x):
        self.balance += x

a = Account(100)
a.deposit(50)
print(a.balance)    # 150`,
  points: [R`A child class inherits methods: <code>class Savings(Account):</code>.`, R`<code>@dataclass</code> writes <code>__init__</code> for you.`],
  why: "Every library you use is built from classes: a DataFrame and a scikit-learn model are objects with attributes and methods." },
"py-errors": { what: R`When something goes wrong, Python raises an <b>exception</b> and stops. <code>try</code> / <code>except</code> catches it so the program can continue, and <code>raise</code> creates your own error.`,
  code: R`try:
    n = int("abc")
except ValueError:
    n = 0
print(n)     # 0`,
  points: [R`Read an error message from the bottom line up.`, R`Common types: <code>ValueError</code>, <code>TypeError</code>, <code>KeyError</code>, <code>IndexError</code>, <code>ZeroDivisionError</code>.`, R`<code>finally</code> always runs.`],
  why: "Real data has bad rows. Catching errors lets one broken value be skipped instead of crashing a whole job." },

// ---------- Files, CSV & JSON ----------
"py-files": { what: R`<code>open()</code> opens a file to read (<code>"r"</code>), write (<code>"w"</code>) or add to it (<code>"a"</code>). Use it with <code>with</code> so the file is closed for you. Looping over a file gives one line at a time.`,
  code: R`with open("notes.txt", "w") as f:
    f.write("apples 3\n")

with open("notes.txt") as f:
    for line in f:
        print(line.strip().split())   # ['apples', '3']`,
  points: [R`<code>strip()</code> removes the newline; <code>split()</code> cuts into words.`, R`<code>"w"</code> replaces the file; <code>"a"</code> keeps it and adds.`],
  why: "Data usually starts as a file: logs, exports and reports. Reading them is the first step of any analysis." },
"py-json-csv": { what: R`<b>CSV</b> is a table as text, one row per line with commas between fields. <b>JSON</b> is nested data made of objects and lists, the format of web APIs. Python's <code>csv</code> and <code>json</code> modules read and write both.`,
  code: R`import json
d = json.loads('{"tags": ["ml", "sql"]}')
print(d["tags"][0])        # ml
print(json.dumps(d))       # back to text`,
  points: [R`<code>csv.DictReader</code> gives each row as a dictionary, with text values.`, R`JSON <code>true/false/null</code> become Python <code>True/False/None</code>.`],
  why: "Almost every dataset you download or API you call speaks CSV or JSON." },

// ---------- NumPy ----------
"py-numpy": { what: R`<b>NumPy</b> gives Python the <b>array</b>: a grid of numbers where math applies to every element at once, with no loop. It is much faster than a list and is the base of pandas and scikit-learn.`,
  code: R`import numpy as np
a = np.array([10, 20, 30])
print(a * 2, a.mean())     # [20 40 60] 20.0
print(a[a > 15])           # [20 30]`,
  points: [R`Math on two arrays works item by item.`, R`A condition gives a True/False mask that picks values.`],
  why: "Every numeric library in data science stores its data as NumPy arrays." },
"np-arrays": { what: R`An array has a <b>shape</b>: (rows, columns). <code>reshape</code> rearranges the values, and <code>m[row, col]</code> picks values, with <code>:</code> meaning "all".`,
  code: R`m = np.arange(1, 7).reshape(2, 3)
print(m.shape)      # (2, 3)
print(m[1, 2])      # 6
print(m[:, 0])      # first column: [1 4]`,
  points: [R`<code>np.arange</code>, <code>np.linspace</code>, <code>np.zeros</code> make arrays.`, R`A slice like <code>m[0:2]</code> is a view of the same data; a mask like <code>m[m &gt; 10]</code> is a copy. Use <code>.copy()</code> for a separate array.`],
  why: "A dataset is a table: rows are examples, columns are features. Picking rows and columns is how you prepare it for a model." },
"np-broadcast": { what: R`<code>axis=0</code> summarizes down the rows (one result per column); <code>axis=1</code> across the columns (one per row). <b>Broadcasting</b> lets an array combine with a smaller one, such as a table with a row of values.`,
  code: R`X = np.array([[1, 10], [3, 30]])
print(X.mean(axis=0))          # [ 2. 20.] per column
print(X - X.mean(axis=0))      # every column centred at 0`,
  points: [R`<code>np.where(cond, a, b)</code> chooses values by condition.`, R`<code>np.random.default_rng(seed)</code> makes repeatable random numbers.`],
  why: "Standardizing features, averaging per column and simulating data are all one-line broadcasts." },

// ---------- pandas ----------
"py-pandas": { what: R`<b>pandas</b> works with tables called <b>DataFrames</b>: rows are records, columns have names and types. Each column is a <b>Series</b>.`,
  code: R`import pandas as pd
df = pd.DataFrame({"city": ["Haifa", "Eilat"], "sales": [120, 80]})
print(df["sales"].mean())        # 100.0
print(df[df["sales"] > 100])     # the Haifa row`,
  points: [R`<code>df.head()</code>, <code>df.shape</code>, <code>df.describe()</code> give a first look.`, R`<code>df["new"] = ...</code> adds a column.`],
  why: "pandas is where most data analysis in Python actually happens: loading, cleaning, exploring and summarizing." },
"pd-read-csv": { what: R`CSV files are the most common tabular data format. <code>pd.read_csv</code> loads them into a DataFrame. In browser environments without local files, <code>io.StringIO</code> lets you read CSV text as if it were a file.`,
  code: R`import io, pandas as pd
csv_text = "name,sales\nDana,120\nAvi,90\n"
df = pd.read_csv(io.StringIO(csv_text))
print(df["sales"].mean())   # 105.0`,
  points: [R`On a normal computer: <code>pd.read_csv("file.csv")</code>.`, R`<code>df.to_csv(index=False)</code> writes CSV; <code>pd.read_json</code> reads JSON.`, R`Small examples can be built inline with <code>pd.DataFrame({...})</code>.`],
  why: "Loading data is the first step of almost every analysis, so you need to know how to get it into pandas." },
"pd-select": { what: R`Pick columns with <code>df["col"]</code> or <code>df[["a", "b"]]</code>. Pick rows by position with <code>iloc</code>, by label or condition with <code>loc</code>, and sort with <code>sort_values</code>.`,
  code: R`df[(df["age"] > 30) & (df["city"] == "Haifa")]
df.loc[df["age"] > 30, ["name", "age"]]
df.sort_values("sales", ascending=False)`,
  points: [R`Use <code>&</code> (and), <code>|</code> (or), with each condition in brackets.`, R`<code>isin([...])</code> checks against a list.`],
  why: "Most questions about data start with \"show me the rows where…\"." },
"pd-clean": { what: R`Cleaning means fixing the three usual problems: <b>missing values</b> (<code>NaN</code>), <b>duplicate rows</b>, and columns with the <b>wrong type</b>.`,
  code: R`df.isna().sum()                       # gaps per column
df["age"] = df["age"].fillna(df["age"].mean())
df = df.drop_duplicates()
df["sales"] = df["sales"].astype(int)`,
  points: [R`<code>dropna()</code> removes rows with gaps; <code>fillna()</code> fills them.`, R`<code>pd.to_numeric(..., errors="coerce")</code> turns bad values into NaN.`],
  why: "Models and averages are only as good as the data: one text value or a duplicate row can quietly change the result." },
"pd-transform": { what: R`Before modelling you often reshape values: remove <b>outliers</b> (the IQR rule), put columns on one <b>scale</b> (min-max or z-score), <b>bin</b> numbers into groups, and <b>encode</b> categories as numbers.`,
  code: R`(x - x.min()) / (x.max() - x.min())    # min-max: 0 to 1
(x - x.mean()) / x.std()               # z-score
pd.get_dummies(df, columns=["city"])   # one-hot`,
  points: [R`Outlier fences: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR.`, R`<code>pd.cut</code> bins numbers; <code>.map({...})</code> encodes ordered categories.`],
  why: "This is feature engineering: it often improves a model more than choosing a fancier algorithm." },
"pd-groupby": { what: R`<code>groupby</code> splits the rows into groups, applies a summary to each, and combines the results. A <b>pivot table</b> shows the same as a grid.`,
  code: R`df.groupby("city")["sales"].sum()
df.groupby("city")["sales"].agg(["mean", "max"])
df.pivot_table(index="city", columns="product", values="sales", aggfunc="sum")`,
  points: [R`<code>value_counts()</code> counts rows per value.`, R`<code>transform("sum")</code> gives each row its group's total.`],
  why: "\"Per customer\", \"per month\", \"per city\": almost every report is a groupby." },
"pd-merge": { what: R`<code>pd.merge</code> joins two tables on a shared <b>key</b> column, like a SQL join. <code>how=</code> decides which rows survive. <code>pd.concat</code> stacks tables with the same columns.`,
  code: R`pd.merge(orders, customers, on="cust")              # inner
pd.merge(orders, customers, on="cust", how="left")   # keep all orders
pd.concat([jan, feb], ignore_index=True)`,
  points: [R`inner: keys in both; left: all of the left table; outer: everything.`, R`Unmatched rows get NaN.`],
  why: "Real data is spread over several tables, and joining them is the step before most analysis." },
"pd-text-dates": { what: R`String methods work on a whole column through <code>.str</code>. <code>pd.to_datetime</code> turns text into real dates, and <code>.dt</code> reads their parts: year, month, weekday.`,
  code: R`df["name"].str.strip().str.title()
df["date"] = pd.to_datetime(df["date"])
df.groupby(df["date"].dt.month)["sales"].sum()`,
  points: [R`Subtracting dates gives a time span (Timedelta).`, R`Compare with text dates directly: <code>df["date"] >= "2024-02-01"</code>.`],
  why: "Free-text fields and timestamps appear in almost every real dataset, and trends over time need real dates." },

// ---------- Algorithms ----------
"algo-bigo": { what: R`<b>Big-O</b> describes how the work grows as the input grows to size n: O(1) constant, O(log n) halving, O(n) one pass, O(n log n) good sorting, O(n²) a loop inside a loop.`,
  code: R`x in a_list    # O(n): checks items one by one
x in a_set     # O(1) on average: jumps straight there`,
  points: ["Count the loops: one loop over n is O(n); a nested loop is O(n²).", "Halving each step (binary search) is O(log n)."],
  why: "On a million rows, O(n²) is a trillion steps. Picking the right structure is often the biggest speed-up." },
"algo-hashing": { what: R`Dictionaries and sets use <b>hashing</b>: a key is turned into a number that says where it is stored, so finding it again takes about one step. Many problems become one pass: "store what I've seen".`,
  code: R`from collections import Counter
print(Counter("banana").most_common(1))   # [('a', 3)]`,
  points: [R`<code>Counter</code> counts; <code>defaultdict(list)</code> groups.`, R`Two-sum: for each x, check whether target − x was seen.`],
  why: "Counting, de-duplicating and joining are hash-map jobs, inside pandas as well as in interview questions." },
"algo-search": { what: R`<b>Linear search</b> checks items one by one. <b>Binary search</b> works on a <b>sorted</b> list: look at the middle and throw away the half that can't contain the target.`,
  code: R`import bisect
print(bisect.bisect_left([10, 20, 30, 40], 30))   # 2`,
  points: ["Binary search needs about log₂(n) steps: 20 for a million items.", "It also answers \"where would this value go?\"."],
  why: "Fast lookup in sorted data powers databases, lookup tables and many algorithms." },
"algo-sort": { what: R`Sorting algorithms put items in order. <b>Insertion sort</b> slides each item into place (O(n²)); <b>merge sort</b> splits, sorts the halves, and merges them (O(n log n)). In practice, use <code>sorted()</code>.`,
  code: R`print(sorted([5, 2, 9]))                  # [2, 5, 9]
print(sorted(["bb", "a"], key=len))       # ['a', 'bb']`,
  points: [R`<code>sorted(a)</code> returns a new list; <code>a.sort()</code> changes a and returns None.`, "Merging two sorted lists takes one pass."],
  why: "Ranking, finding medians and preparing data for binary search all rely on sorting." },
"algo-recursion": { what: R`A <b>recursive</b> function calls itself on a smaller problem until it reaches a <b>base case</b> with a direct answer. Caching answers (<b>memoization</b>) stops repeated work.`,
  code: R`def fact(n):
    if n &lt;= 1:            # base case
        return 1
    return n * fact(n - 1)

print(fact(5))    # 120`,
  points: [R`No base case means a <code>RecursionError</code>.`, R`<code>@lru_cache</code> remembers results.`],
  why: "Trees, nested data and divide-and-conquer algorithms are naturally recursive." },
"algo-stack-queue": { what: R`A <b>stack</b> is last-in-first-out: <code>append</code> and <code>pop</code> on a list. A <b>queue</b> is first-in-first-out: <code>append</code> and <code>popleft</code> on a <code>deque</code>.`,
  code: R`from collections import deque
q = deque([1, 2, 3])
print(q.popleft())    # 1
s = [1, 2, 3]
print(s.pop())        # 3`,
  points: ["Stacks: undo, back buttons, matching brackets.", "Queues: waiting lines, BFS, task processing."],
  why: "These two structures control the order work is done in, from browsers to graph search." },
"algo-linked-list": { what: R`A <b>linked list</b> is a chain of <b>nodes</b>; each holds a value and a link to the next one. Adding at the front is instant, but reaching item k means walking k links.`,
  code: R`class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next

head = Node(1, Node(2))
print(head.next.value)    # 2`,
  points: ["The list only knows its first node, the head.", "Reversing means turning each link around."],
  why: "Links between objects are the idea behind trees and graphs." },
"algo-trees": { what: R`A <b>tree</b> has a root and children. In a <b>binary search tree</b>, smaller values go left and bigger go right, so a search goes one way at each node. A <b>heap</b> keeps the smallest item on top.`,
  code: R`import heapq
h = [5, 1, 8]
heapq.heapify(h)
print(heapq.heappop(h))   # 1`,
  points: ["An in-order walk of a BST gives sorted values.", R`<code>heapq.nlargest(k, data)</code> finds the top k.`],
  why: "Decision trees, file systems and priority queues are all trees." },
"algo-graphs": { what: R`A <b>graph</b> is nodes joined by edges, stored as a dictionary from each node to its neighbours. <b>BFS</b> explores level by level with a queue and finds shortest paths; <b>DFS</b> follows one path deep, with a stack or recursion.`,
  code: R`graph = {"A": ["B", "C"], "B": ["A"], "C": ["A"]}
print(graph["A"])    # A's neighbours`,
  points: [R`Keep a <code>seen</code> set so cycles don't loop forever.`, "BFS distance = number of edges on the shortest path."],
  why: "Social networks, maps, recommendations and web links are graphs." }
};
})();
Object.assign(window.PY_EXPLAIN, window.PY_EXTRA_ABOUT || {});   // js/content/python-extra.js
