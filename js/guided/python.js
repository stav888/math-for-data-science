(function () {
const R = String.raw, C = G.choice, N = G.num;
const Q = (q, answer, explain, hint, route, example, tol) => N(q, answer, explain, hint, tol, route, example);
const CQ = (q, options, answer, explain, hint, route, example) => C(q, options, answer, explain, hint, route, example);

Object.assign(GUIDED, {

"py-strings": [
  { t: R`<p>Text in Python is a <b>string</b>, written inside quotes.</p><pre><code>name = "Dana"</code></pre><p><code>len(name)</code> counts the characters.</p>`,
    ask: Q('What is len("Dana")?', 4, "D, a, n, a: 4 characters.", "Count the letters.",
      ["Count each character: D, a, n, a.", "That is 4."], R`<code>len("Python")</code> is 6.`) },
  { t: R`<p><code>+</code> joins strings together.</p><pre><code>print("data" + "set")</code></pre>`,
    ask: CQ('What does print("data" + "set") show?', ["data set", "dataset", "data+set", "an error"], 1, "+ glues the two strings with nothing in between.", "No space is added.",
      ["+ on strings joins them.", "\"data\" + \"set\" = \"dataset\"."], R`<code>"ice" + "cream"</code> is <code>"icecream"</code>.`) },
  { t: R`<p>Watch out: <code>"5"</code> in quotes is text, not a number.</p><pre><code>print("5" + "5")</code></pre>`,
    ask: CQ('What does print("5" + "5") show?', ["10", "55", "5 5", "an error"], 1, "Both are text, so + joins them: 55.", "Are they numbers or text?",
      ["The quotes make them text.", "Text + text joins: \"55\".", "To add them as numbers: int(\"5\") + int(\"5\") = 10."], R`<code>"1" + "2"</code> is <code>"12"</code>, but <code>1 + 2</code> is 3.`) },
  { t: R`<p>An <b>f-string</b> puts values into a sentence. Anything inside <code>{ }</code> is calculated.</p><pre><code>qty = 3
price = 20
print(f"Total: {qty * price}")</code></pre>`,
    ask: Q("What number appears after “Total:”?", 60, "Inside the braces: 3 × 20 = 60.", "Calculate what is inside { }.",
      ["Look inside the braces: qty * price.", "3 * 20 = 60.", "It prints: Total: 60."], R`<code>f"{2 + 2} cats"</code> prints <code>4 cats</code>.`) }
],

"py-if": [
  { t: R`<p>A comparison gives <code>True</code> or <code>False</code>. <code>==</code> asks "equal?", <code>></code> asks "bigger?".</p>`,
    ask: CQ("What does print(7 > 5) show?", ["True", "False", "7", "2"], 0, "7 is bigger than 5, so the answer is True.", null,
      ["Ask the question: is 7 bigger than 5?", "Yes → True."], R`<code>3 == 4</code> is False.`) },
  { t: R`<p><code>if</code> runs its indented block only when the condition is True.</p><pre><code>score = 72
if score >= 70:
    print("pass")
else:
    print("fail")</code></pre>`,
    ask: CQ("What is printed?", ["pass", "fail", "both", "nothing"], 0, "72 ≥ 70 is True, so the if block runs.", "Is 72 at least 70?",
      ["Check the condition: 72 >= 70.", "It is True.", "So the if block prints pass."], R`With score = 55, the else block runs: fail.`) },
  { t: R`<p><code>elif</code> means "else, if". Python stops at the first true condition.</p><pre><code>x = 15
if x > 20:
    grade = 1
elif x > 10:
    grade = 2
else:
    grade = 3</code></pre>`,
    ask: Q("What is grade?", 2, "15 > 20 is False; 15 > 10 is True, so grade = 2.", "Check the conditions from the top.",
      ["15 > 20? No.", "15 > 10? Yes → grade = 2.", "The else is skipped."], R`With x = 25 the first condition is true: grade = 1.`) },
  { t: R`<p><code>and</code> needs both conditions true. <code>or</code> needs at least one.</p><pre><code>age = 16
print(age >= 18 and age < 65)</code></pre>`,
    ask: CQ("What is printed?", ["True", "False"], 1, "16 >= 18 is False, so the whole 'and' is False.", "Both sides must be True for and.",
      ["First part: 16 >= 18 → False.", "With and, one False makes it all False."], R`<code>age < 12 or age > 65</code> with age 70 is True.`) }
],

"py-loops": [
  { t: R`<p><code>range(5)</code> gives the numbers 0, 1, 2, 3, 4. It starts at 0 and stops <b>before</b> 5.</p>`,
    ask: Q("How many numbers does range(5) give?", 5, "0, 1, 2, 3, 4: five numbers.", "List them, starting from 0.",
      ["range(5) → 0, 1, 2, 3, 4.", "Count them: 5."], R`<code>range(3)</code> → 0, 1, 2.`) },
  { t: R`<p><code>range(1, 4)</code> starts at 1 and stops before 4.</p>`,
    ask: Q("What is the last number in range(1, 4)?", 3, "1, 2, 3. It stops before 4.", "It never reaches the second number.",
      ["Start at 1.", "Go up to, but not including, 4.", "So: 1, 2, 3. The last is 3."], R`<code>range(2, 6)</code> → 2, 3, 4, 5.`) },
  { t: R`<p>Adding up with a loop:</p><pre><code>total = 0
for i in range(1, 5):
    total = total + i</code></pre>`,
    ask: Q("What is total at the end?", 10, "1 + 2 + 3 + 4 = 10.", "Which numbers does range(1, 5) give?",
      ["range(1, 5) → 1, 2, 3, 4.", "Add them one by one: 1, 3, 6, 10.", "total = 10."], R`<code>range(1, 4)</code> would give 1 + 2 + 3 = 6.`) },
  { t: R`<p>A loop with an <code>if</code> inside: count the items that pass a test.</p><pre><code>count = 0
for p in [12, 45, 8, 30]:
    if p > 20:
        count = count + 1</code></pre>`,
    ask: Q("What is count?", 2, "45 and 30 are above 20.", "Which prices are bigger than 20?",
      ["Check each: 12 no, 45 yes, 8 no, 30 yes.", "Two yes → count = 2."], R`Values above 10 in [5, 15, 25]: 2.`) }
],

"py-functions": [
  { t: R`<p><code>def</code> creates a function. <code>return</code> sends the result back.</p><pre><code>def area(w, h):
    return w * h</code></pre>`,
    ask: Q("What does area(3, 4) return?", 12, "w = 3, h = 4, so 3 × 4 = 12.", "Put 3 in w and 4 in h.",
      ["w gets 3, h gets 4.", "return w * h → 3 * 4 = 12."], R`<code>area(5, 2)</code> returns 10.`) },
  { t: R`<p>A parameter can have a <b>default value</b>, used when you don't pass one.</p><pre><code>def add_tax(price, tax=0.17):
    return price * (1 + tax)</code></pre>`,
    ask: Q("What does add_tax(100) return?", 117, "tax uses its default 0.17: 100 × 1.17 = 117.", "Which tax is used when you give only the price?",
      ["Only price is given, so tax = 0.17.", "100 × (1 + 0.17) = 100 × 1.17 = 117."], R`<code>add_tax(100, 0.1)</code> returns 110.`) },
  { t: R`<p>The value from <code>return</code> can be used in more calculations.</p><pre><code>def double(x):
    return 2 * x

y = double(5) + 1</code></pre>`,
    ask: Q("What is y?", 11, "double(5) = 10, then + 1 = 11.", "First work out double(5).",
      ["double(5) returns 10.", "10 + 1 = 11."], R`<code>double(double(3))</code> = double(6) = 12.`) },
  { t: R`<p>Functions make data code reusable.</p><pre><code>def mean(values):
    return sum(values) / len(values)</code></pre>`,
    ask: Q("What does mean([2, 4, 9]) return?", 5, "sum = 15, len = 3, 15 / 3 = 5.", "Add, then divide by the count.",
      ["sum([2, 4, 9]) = 15.", "len(...) = 3.", "15 / 3 = 5."], R`<code>mean([1, 3])</code> = 2.`) }
],

"py-dicts": [
  { t: R`<p>A dictionary stores <b>key: value</b> pairs. You look a value up by its key.</p><pre><code>person = {"name": "Noa", "age": 31}</code></pre>`,
    ask: Q('What is person["age"]?', 31, 'The key "age" holds 31.', "Find the key age.",
      ['Look for the key "age".', "Its value is 31."], R`<code>{"x": 5}["x"]</code> is 5.`) },
  { t: R`<p>You can change a value by assigning to its key.</p><pre><code>stock = {"apples": 10, "pears": 4}
stock["pears"] = stock["pears"] + 3</code></pre>`,
    ask: Q('What is stock["pears"] now?', 7, "4 + 3 = 7.", "Start from the old value 4.",
      ['Old value of "pears": 4.', "4 + 3 = 7, stored back."], R`Adding 5 apples: 10 + 5 = 15.`) },
  { t: R`<p><code>.values()</code> gives all the values, so <code>sum(stock.values())</code> adds them.</p><pre><code>stock = {"apples": 10, "pears": 4, "figs": 6}</code></pre>`,
    ask: Q("What is sum(stock.values())?", 20, "10 + 4 + 6 = 20.", "Add the numbers, not the names.",
      ["The values are 10, 4 and 6.", "10 + 4 + 6 = 20."], R`<code>sum({"a": 1, "b": 2}.values())</code> is 3.`) },
  { t: R`<p>Counting with a dictionary:</p><pre><code>counts = {}
for c in ["red", "blue", "red", "red"]:
    counts[c] = counts.get(c, 0) + 1</code></pre>`,
    ask: Q('What is counts["red"]?', 3, '"red" appears 3 times.', "How many times is red in the list?",
      ["Each time a color appears, its count goes up by 1.", "red appears 3 times.", 'counts["red"] = 3.'], R`<code>counts["blue"]</code> is 1.`) }
],

"py-comprehensions": [
  { t: R`<p>A list comprehension builds a new list in one line.</p><pre><code>[n * 2 for n in [1, 2, 3]]</code></pre><p>Read it: "n × 2, for each n in the list".</p>`,
    ask: CQ("What is the result?", ["[1, 2, 3]", "[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "12"], 1, "Each item is doubled.", null,
      ["Take each n: 1, 2, 3.", "Double it: 2, 4, 6."], R`<code>[n + 10 for n in [1, 2]]</code> → [11, 12].`) },
  { t: R`<p>Add <code>if</code> at the end to keep only some items.</p><pre><code>[p for p in [12, 45, 8, 30] if p < 20]</code></pre>`,
    ask: CQ("What is the result?", ["[12, 8]", "[45, 30]", "[12, 45, 8, 30]", "[]"], 0, "Only 12 and 8 are below 20.", null,
      ["Check each item: is it below 20?", "12 yes, 45 no, 8 yes, 30 no.", "Keep [12, 8]."], R`<code>[x for x in [1, 5, 9] if x > 4]</code> → [5, 9].`) },
  { t: R`<p><code>len</code> of a comprehension counts how many items passed the test.</p><pre><code>scores = [55, 72, 90, 64, 81]
passed = [s for s in scores if s >= 70]</code></pre>`,
    ask: Q("What is len(passed)?", 3, "72, 90 and 81 are at least 70.", "Count the scores that are 70 or more.",
      ["Check each: 55 no, 72 yes, 90 yes, 64 no, 81 yes.", "3 passed."], R`Scores at least 60 in [50, 60, 70]: 2.`) },
  { t: R`<p>You can combine a calculation and a filter.</p><pre><code>sum([x ** 2 for x in [1, 2, 3, 4] if x % 2 == 0])</code></pre><p><code>x % 2 == 0</code> means "x is even".</p>`,
    ask: Q("What is the result?", 20, "Even numbers 2 and 4; squares 4 and 16; sum 20.", "Keep the even numbers, square them, add.",
      ["Even numbers: 2 and 4.", "Squares: 4 and 16.", "Sum: 20."], R`Odd squares of [1, 2, 3]: 1 + 9 = 10.`) }
],

"py-numpy": [
  { t: R`<p>NumPy arrays do math on every element at once.</p><pre><code>import numpy as np
a = np.array([10, 20, 30])
print(a * 2)</code></pre>`,
    ask: CQ("What is printed?", ["[20 40 60]", "[10, 20, 30, 10, 20, 30]", "120", "[12 22 32]"], 0, "Each element is doubled.", null,
      ["NumPy multiplies each element by 2.", "[20 40 60]."], R`<code>np.array([1, 2]) + 1</code> → [2 3].`) },
  { t: R`<p>Arrays have built-in summaries: <code>.sum()</code>, <code>.mean()</code>, <code>.max()</code>.</p><pre><code>a = np.array([10, 20, 30])</code></pre>`,
    ask: Q("What is a.mean()?", 20, "(10 + 20 + 30) / 3 = 20.", "Add and divide by 3.",
      ["Sum: 60.", "Count: 3.", "60 / 3 = 20."], R`<code>np.array([2, 4]).mean()</code> is 3.`) },
  { t: R`<p>Multiplying two arrays works item by item.</p><pre><code>prices = np.array([10, 20, 30])
qty    = np.array([1, 3, 2])
bill = (prices * qty).sum()</code></pre>`,
    ask: Q("What is bill?", 130, "10×1 + 20×3 + 30×2 = 10 + 60 + 60 = 130.", "Multiply each pair, then add.",
      ["Pairs: 10×1 = 10, 20×3 = 60, 30×2 = 60.", "Add: 130."], R`<code>(np.array([1, 2]) * np.array([3, 4])).sum()</code> = 3 + 8 = 11.`) },
  { t: R`<p>A condition makes a True/False array. Adding it up counts the True values.</p><pre><code>temps = np.array([18, 25, 31, 22, 35])
hot = (temps > 30).sum()</code></pre>`,
    ask: Q("What is hot?", 2, "31 and 35 are above 30.", "How many temperatures are above 30?",
      ["temps > 30 → [False, False, True, False, True].", "True counts as 1: 2 in total."], R`Days below 20: just 18, so 1.`) }
],

"py-pandas": [
  { t: R`<p>A pandas <b>DataFrame</b> is a table with named columns.</p><pre><code>import pandas as pd
df = pd.DataFrame({
    "city":  ["Haifa", "Eilat", "Haifa", "Eilat"],
    "sales": [120, 80, 150, 90],
})</code></pre><p><code>df.shape</code> gives (rows, columns).</p>`,
    ask: Q("How many rows does df have?", 4, "Each column has 4 values, so 4 rows.", "Count the values in one column.",
      ["The sales column has 4 values.", "So df.shape is (4, 2): 4 rows."], R`A table with 10 people and 3 columns has shape (10, 3).`) },
  { t: R`<p><code>df["sales"]</code> picks one column. <code>.mean()</code> averages it.</p>`,
    ask: Q('What is df["sales"].mean()?', 110, "(120 + 80 + 150 + 90) / 4 = 440 / 4 = 110.", "Add the four sales, divide by 4.",
      ["Sum: 120 + 80 + 150 + 90 = 440.", "440 / 4 = 110."], R`<code>df["sales"].max()</code> is 150.`) },
  { t: R`<p>Filter rows with a condition in square brackets.</p><pre><code>big = df[df["sales"] > 100]</code></pre>`,
    ask: Q("How many rows are in big?", 2, "120 and 150 are above 100.", "Which sales are above 100?",
      ["Check each: 120 yes, 80 no, 150 yes, 90 no.", "2 rows."], R`<code>df[df["city"] == "Eilat"]</code> also keeps 2 rows.`) },
  { t: R`<p><code>groupby</code> splits the table by a column and summarizes each group.</p><pre><code>df.groupby("city")["sales"].sum()</code></pre>`,
    ask: Q("What is the total for Haifa?", 270, "Haifa rows: 120 + 150 = 270.", "Add the sales of the Haifa rows only.",
      ["Haifa rows have sales 120 and 150.", "120 + 150 = 270.", "(Eilat: 80 + 90 = 170.)"], R`The Eilat total is 170.`) }
]

});
})();
