(function () {
const R = String.raw;
COURSE.modules.push({
  id: "python",
  track: "python",
  title: "Python, Step by Step",
  icon: "code",
  desc: "From your first line of code to NumPy and pandas. Every code box runs right on the page.",
  lessons: [
{
  id: "python-basics",
  title: "Python First Steps",
  summary: "print, arithmetic and variables: Python as a calculator.",
  tags: ["python", "print", "variables", "basics"],
  body: R`
<p>Python is the language most data scientists use. You can start by using it as a calculator. Every code box on this site runs right here: press ▶.</p>

<h2>print shows a result</h2>
<pre><code>print(7 + 3)
print("Hello")</code></pre>

<h2>Arithmetic</h2>
<ul>
  <li><code>+ - * /</code> work as usual. <code>/</code> always gives a decimal: <code>7 / 2</code> is <code>3.5</code>.</li>
  <li><code>**</code> is a power: <code>2 ** 3</code> is <code>8</code>.</li>
  <li><code>//</code> divides and drops the remainder: <code>7 // 2</code> is <code>3</code>.</li>
  <li><code>%</code> gives the remainder: <code>7 % 2</code> is <code>1</code>.</li>
</ul>
<pre><code>print(7 / 2)    # 3.5
print(7 // 2)   # 3
print(7 % 2)    # 1
print(2 ** 3)   # 8</code></pre>

<h2>Variables keep a value</h2>
<p><code>=</code> stores a value under a name. It does not mean "equals" like in math: it means "put this value in this box".</p>
<pre><code>price = 20
quantity = 3
total = price * quantity
print(total)    # 60

count = 5
count = count + 1   # take the old value, add 1, store it again
print(count)        # 6</code></pre>
<p>Lines starting with <code>#</code> are comments. Python ignores them; they are notes for people.</p>`,
  quiz: [
    { q: "What does <code>print(9 // 4)</code> show?", options: ["2.25", "2", "1", "36"], answer: 1, explain: "// divides and drops the remainder: 9 ÷ 4 = 2.25 → 2." },
    { q: "After <code>x = 3</code> then <code>x = x * 2</code>, what is x?", options: ["3", "5", "6", "x * 2"], answer: 2, explain: "Take the old 3, multiply by 2, store 6." }
  ]
},
{
  id: "python-lists",
  title: "Python Lists & Loops",
  summary: "Store many values together, and repeat an action for each one.",
  tags: ["python", "list", "loop", "for", "basics"],
  body: R`
<p>A <b>list</b> holds many values in order, inside square brackets.</p>
<pre><code>scores = [4, 8, 6]
print(len(scores))   # 3 values
print(sum(scores))   # 18
print(scores[0])     # 4, the first value (counting starts at 0)</code></pre>

<h2>Counting starts at 0</h2>
<p><code>scores[0]</code> is the first item, <code>scores[1]</code> the second, <code>scores[2]</code> the third. <code>scores[-1]</code> is the last one.</p>

<h2>A loop repeats</h2>
<p><code>for</code> runs the indented lines once for each item:</p>
<pre><code>scores = [4, 8, 6]
for s in scores:
    print(s * 10)    # 40, then 80, then 60</code></pre>
<p>The four spaces of indentation matter: they show which lines belong to the loop.</p>

<h2>Adding up with a loop</h2>
<pre><code>scores = [4, 8, 6]
total = 0
for s in scores:
    total = total + s
print(total)                 # 18
print(total / len(scores))   # 6.0, the average</code></pre>
<p>This is exactly the Σ from the averages lesson, written as code.</p>`,
  quiz: [
    { q: "For <code>a = [5, 7, 9]</code>, what is <code>a[1]</code>?", options: ["5", "7", "9", "1"], answer: 1, explain: "Counting starts at 0, so a[1] is the second item: 7." },
    { q: "How many times does <code>for s in [1, 2, 3, 4]:</code> run?", options: ["3", "4", "1", "10"], answer: 1, explain: "Once for each of the 4 items." }
  ]
},
{
  id: "py-strings",
  title: "Text & Printing",
  summary: "Strings, joining text, and putting numbers inside sentences.",
  tags: ["python", "string", "print", "f-string"],
  body: R`
<p>Text in Python is called a <b>string</b>. You write it inside quotes: <code>"hello"</code> or <code>'hello'</code>.</p>
<pre><code>name = "Dana"
print("Hello, " + name)     # + joins strings
print(len(name))            # 4 letters
print(name.upper())         # DANA</code></pre>

<h2>Putting numbers in a sentence: f-strings</h2>
<p>Put an <code>f</code> before the quotes, and anything inside <code>{ }</code> is calculated and inserted.</p>
<pre><code>price = 20
qty = 3
print(f"{qty} items cost {price * qty}")   # 3 items cost 60
avg = 7.3333
print(f"Average: {avg:.2f}")               # Average: 7.33</code></pre>
<p><code>:.2f</code> means "show 2 digits after the point".</p>

<h2>Text and numbers are different</h2>
<p><code>"5" + "5"</code> is <code>"55"</code> (joined text), but <code>5 + 5</code> is <code>10</code>. Data read from files often arrives as text; <code>int("5")</code> or <code>float("2.5")</code> turns it into a number.</p>
<pre><code>print("5" + "5")        # 55
print(int("5") + 5)     # 10</code></pre>`,
  quiz: [
    { q: "What does <code>len(\"data\")</code> give?", options: ["1", "4", "data", "5"], answer: 1, explain: "4 letters: d, a, t, a." },
    { q: "What does <code>print(\"3\" + \"4\")</code> show?", options: ["7", "34", "3 4", "an error"], answer: 1, explain: "Both are text, so + joins them: \"34\"." }
  ]
},
{
  id: "py-if",
  title: "Decisions: if / else",
  summary: "Run code only when a condition is true.",
  tags: ["python", "if", "else", "condition", "boolean"],
  body: R`
<p>A <b>condition</b> is a question with a yes/no answer. Python writes yes as <code>True</code> and no as <code>False</code>.</p>
<pre><code>print(7 > 5)     # True
print(3 == 4)    # False  (== asks "is it equal?")
print(3 != 4)    # True   (!= asks "is it different?")</code></pre>
<p>Careful: <code>=</code> stores a value, <code>==</code> compares two values.</p>

<h2>if, elif, else</h2>
<pre><code>score = 72
if score >= 90:
    print("A")
elif score >= 70:
    print("B")
else:
    print("C")       # prints B</code></pre>
<p>Python checks the conditions from top to bottom and runs only the first block that is true. The indented lines (4 spaces) belong to that block.</p>

<h2>Combining conditions</h2>
<pre><code>age = 25
member = True
if age >= 18 and member:
    print("discount")      # both must be true
if age < 12 or age > 65:
    print("free entry")    # at least one must be true</code></pre>`,
  quiz: [
    { q: "What does <code>print(10 == 10.0)</code> show?", options: ["True", "False", "10", "an error"], answer: 0, explain: "The values are equal, so == gives True." },
    { q: "With <code>x = 5</code>, which block runs in <code>if x > 10: … elif x > 3: … else: …</code>?", options: ["the if block", "the elif block", "the else block", "none"], answer: 1, explain: "5 > 10 is false, 5 > 3 is true, so the elif block runs." }
  ]
},
{
  id: "py-loops",
  title: "Loops & range",
  summary: "Repeat work: for each item, or a set number of times.",
  tags: ["python", "for", "loop", "range", "while"],
  body: R`
<p>A <code>for</code> loop runs its indented lines once for each item.</p>
<pre><code>for fruit in ["apple", "pear", "fig"]:
    print(fruit)</code></pre>

<h2>range: counting</h2>
<p><code>range(5)</code> gives 0, 1, 2, 3, 4: five numbers, starting at 0 and stopping <b>before</b> 5.</p>
<pre><code>for i in range(5):
    print(i)           # 0 1 2 3 4

for i in range(1, 4):
    print(i * 10)      # 10 20 30</code></pre>

<h2>Building a result</h2>
<p>A common pattern: start with an empty or zero value, then update it inside the loop.</p>
<pre><code>total = 0
for i in range(1, 6):
    total = total + i
print(total)            # 1+2+3+4+5 = 15

squares = []
for i in range(4):
    squares.append(i ** 2)
print(squares)          # [0, 1, 4, 9]</code></pre>

<h2>A loop with a condition inside</h2>
<pre><code>prices = [12, 45, 8, 30]
for p in prices:
    if p > 20:
        print("expensive:", p)</code></pre>`,
  quiz: [
    { q: "Which numbers does <code>range(3)</code> give?", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"], answer: 1, explain: "range starts at 0 and stops before 3." },
    { q: "After <code>t = 0</code> and <code>for i in range(4): t = t + 2</code>, what is t?", options: ["2", "6", "8", "4"], answer: 2, explain: "The loop runs 4 times, adding 2 each time: 8." }
  ]
},
{
  id: "py-functions",
  title: "Writing Functions",
  summary: "Package a piece of code under a name, and reuse it.",
  tags: ["python", "def", "function", "return"],
  body: R`
<p>A <b>function</b> is a named recipe. You write it once with <code>def</code>, then use it as often as you like.</p>
<pre><code>def area(width, height):
    return width * height

print(area(3, 4))     # 12
print(area(10, 2))    # 20</code></pre>
<ul>
  <li><code>width</code> and <code>height</code> are the <b>inputs</b> (parameters).</li>
  <li><code>return</code> sends the result back to whoever called the function.</li>
</ul>

<h2>Default values</h2>
<pre><code>def price_with_tax(price, tax=0.17):
    return price * (1 + tax)

print(price_with_tax(100))        # uses tax = 0.17 → 117.0
print(price_with_tax(100, 0.1))   # 110.0</code></pre>

<h2>return vs print</h2>
<p><code>print</code> only shows a value on the screen. <code>return</code> hands the value back so you can keep calculating with it.</p>
<pre><code>def double(x):
    return 2 * x

y = double(5) + 1
print(y)     # 11</code></pre>

<h2>A data-science example</h2>
<pre><code>def mean(values):
    return sum(values) / len(values)

print(mean([4, 8, 6]))   # 6.0</code></pre>`,
  quiz: [
    { q: "What does <code>area(2, 5)</code> return for the function above?", options: ["7", "10", "25", "2"], answer: 1, explain: "2 × 5 = 10." },
    { q: "Which keyword sends a value back from a function?", options: ["print", "def", "return", "send"], answer: 2, explain: "return hands the value back to the caller." }
  ]
},
{
  id: "py-dicts",
  title: "Dictionaries",
  summary: "Look up values by name instead of by position.",
  tags: ["python", "dictionary", "dict", "key", "value"],
  body: R`
<p>A <b>dictionary</b> stores pairs: a <b>key</b> (a name) and its <b>value</b>. You write it with curly braces.</p>
<pre><code>person = {"name": "Noa", "age": 31, "city": "Haifa"}
print(person["age"])      # 31
person["age"] = 32        # change a value
person["job"] = "analyst" # add a new pair
print(person)</code></pre>

<h2>Looping over a dictionary</h2>
<pre><code>stock = {"apples": 10, "pears": 4, "figs": 0}
for item, count in stock.items():
    print(item, count)

print(sum(stock.values()))   # 14 items in total</code></pre>

<h2>Counting with a dictionary</h2>
<p>A very common data task: how many times does each value appear?</p>
<pre><code>colors = ["red", "blue", "red", "green", "red"]
counts = {}
for c in colors:
    counts[c] = counts.get(c, 0) + 1
print(counts)    # {'red': 3, 'blue': 1, 'green': 1}</code></pre>
<p><code>counts.get(c, 0)</code> means "the current count, or 0 if we haven't seen it yet".</p>`,
  quiz: [
    { q: "For <code>d = {\"a\": 5, \"b\": 7}</code>, what is <code>d[\"b\"]</code>?", options: ["5", "7", "b", "1"], answer: 1, explain: "The key \"b\" holds the value 7." },
    { q: "What does <code>len({\"x\": 1, \"y\": 2, \"z\": 3})</code> give?", options: ["3", "6", "1", "2"], answer: 0, explain: "There are 3 key–value pairs." }
  ]
},
{
  id: "py-comprehensions",
  title: "List Comprehensions",
  summary: "Build a new list from an old one in a single line.",
  tags: ["python", "list comprehension", "filter", "map"],
  body: R`
<p>Making a new list from an old one is so common that Python has a short form for it.</p>
<pre><code>nums = [1, 2, 3, 4]

# the long way
doubled = []
for n in nums:
    doubled.append(n * 2)

# the short way: a list comprehension
doubled = [n * 2 for n in nums]
print(doubled)     # [2, 4, 6, 8]</code></pre>
<p>Read it as: "<b>n × 2</b>, for each <b>n</b> in <b>nums</b>".</p>

<h2>Keeping only some items</h2>
<p>Add an <code>if</code> at the end to filter:</p>
<pre><code>prices = [12, 45, 8, 30]
cheap = [p for p in prices if p < 20]
print(cheap)       # [12, 8]

words = ["data", "AI", "python", "ML"]
short = [w.lower() for w in words if len(w) <= 2]
print(short)       # ['ai', 'ml']</code></pre>`,
  quiz: [
    { q: "What is <code>[x + 1 for x in [1, 2, 3]]</code>?", options: ["[1, 2, 3]", "[2, 3, 4]", "[2, 4, 6]", "6"], answer: 1, explain: "Add 1 to each item." },
    { q: "What is <code>[x for x in [5, 10, 15] if x > 7]</code>?", options: ["[5]", "[10, 15]", "[5, 10, 15]", "[]"], answer: 1, explain: "Only 10 and 15 are greater than 7." }
  ]
},
{
  id: "py-numpy",
  title: "NumPy Arrays",
  summary: "Fast math on whole lists of numbers at once.",
  tags: ["python", "numpy", "array", "vectorized"],
  body: R`
<p><b>NumPy</b> is the library for numbers in Python. Its <b>array</b> is like a list, but math works on every element at once, with no loop.</p>
<pre><code>import numpy as np

prices = np.array([10, 20, 30])
print(prices * 2)        # [20 40 60]
print(prices + 5)        # [15 25 35]
print(prices.mean())     # 20.0
print(prices.max())      # 30</code></pre>
<p>With a plain list, <code>[10, 20, 30] * 2</code> would repeat the list instead: <code>[10, 20, 30, 10, 20, 30]</code>.</p>

<h2>Two arrays together</h2>
<pre><code>qty = np.array([1, 3, 2])
print(prices * qty)            # [10 60 60] item by item
print((prices * qty).sum())    # 130, the total bill</code></pre>

<h2>Picking values with a condition</h2>
<pre><code>temps = np.array([18, 25, 31, 22, 35])
print(temps > 30)          # [False False  True False  True]
print(temps[temps > 30])   # [31 35]
print((temps > 30).sum())  # 2 hot days</code></pre>

<h2>Tables (2-D arrays)</h2>
<pre><code>table = np.array([[1, 2, 3],
                  [4, 5, 6]])
print(table.shape)          # (2, 3): 2 rows, 3 columns
print(table.sum(axis=0))    # column sums: [5 7 9]</code></pre>`,
  quiz: [
    { q: "What is <code>np.array([1, 2, 3]) * 3</code>?", options: ["[1, 2, 3, 1, 2, 3, 1, 2, 3]", "[3 6 9]", "18", "[4 5 6]"], answer: 1, explain: "NumPy multiplies every element: [3 6 9]." },
    { q: "For <code>a = np.array([4, 9, 2])</code>, what is <code>a[a > 3]</code>?", options: ["[4 9]", "[True True False]", "[2]", "2"], answer: 0, explain: "Keep the elements where the condition is True: 4 and 9." }
  ]
},
{
  id: "py-pandas",
  title: "pandas DataFrames",
  summary: "Work with tables of data: select, filter, group and summarize.",
  tags: ["python", "pandas", "dataframe", "groupby"],
  body: R`
<p><b>pandas</b> is the main Python library for tables. A table is called a <b>DataFrame</b>: rows are records, columns have names.</p>
<pre><code>import pandas as pd

df = pd.DataFrame({
    "name":  ["Dana", "Avi", "Noa", "Tom"],
    "city":  ["Haifa", "Eilat", "Haifa", "Eilat"],
    "sales": [120, 80, 150, 90],
})
print(df)
print(df.shape)      # (4, 3): 4 rows, 3 columns</code></pre>

<h2>Columns and summaries</h2>
<pre><code>print(df["sales"])           # one column
print(df["sales"].mean())    # 110.0
print(df.describe())         # count, mean, min, max and more</code></pre>

<h2>Filtering rows</h2>
<pre><code>big = df[df["sales"] > 100]
print(big)                   # Dana and Noa</code></pre>

<h2>Grouping</h2>
<p>"For each city, what are the total sales?"</p>
<pre><code>print(df.groupby("city")["sales"].sum())
# Eilat    170
# Haifa    270</code></pre>

<h2>Adding a column</h2>
<pre><code>df["bonus"] = df["sales"] * 0.1
print(df)</code></pre>`,
  quiz: [
    { q: "In the table above, how many rows does <code>df[df[\"sales\"] > 100]</code> keep?", options: ["1", "2", "3", "4"], answer: 1, explain: "Only Dana (120) and Noa (150) are above 100." },
    { q: "What does <code>df.groupby(\"city\")[\"sales\"].sum()</code> calculate?", options: ["the total of all sales", "total sales for each city", "the number of cities", "the average sale"], answer: 1, explain: "It splits the rows by city and adds up the sales in each group." }
  ]
}
  ]
});
})();
