// Second batch of own-wording screens: SciPy ideas, web API basics, more Python and stats/linear algebra.
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, route, example, tol) => G.num(q, answer, explain, hint, tol, route, example);
function add(id, steps) { if (window.GUIDED && Array.isArray(GUIDED[id])) GUIDED[id].push.apply(GUIDED[id], steps); }

// ----- SciPy ideas -----
add("gradient-descent", [
  { t: R`<p><b>Optimisation.</b> Libraries such as SciPy's <code>minimize</code> search for the input that makes a function smallest. Under the hood many use steps like $x_{new} = x - \eta f'(x)$.</p><pre><code>from scipy.optimize import minimize
res = minimize(lambda x: (x[0]-3)**2 + 1, x0=[0])
print(res.x, res.fun)   # about [3.] 1.0</code></pre>`,
    ask: N("For f(x) = (x − 3)² + 1, what is the smallest value of f?", 1, "At x = 3 the square is 0, leaving 1.", "When is the squared part zero?", ["(x−3)² ≥ 0.", "Smallest when x = 3.", "f = 0 + 1 = 1."], R`For $(x+2)^2 + 5$ the minimum is 5.`) },
  { t: R`<p>One hand-made step: start at $x = 5$ for $f = (x-3)^2$, learning rate $\eta = 0.1$. The slope is $f' = 2(x-3) = 4$.</p>`,
    ask: N("Where is x after a single update?", 4.6, "5 − 0.1 × 4 = 4.6.", "Subtract rate × slope.", ["f'(5) = 4.", "0.1 × 4 = 0.4.", "5 − 0.4 = 4.6."], R`From x = 1 the slope is −4, so x becomes 1.4.`, 0.001) }
]);
add("integrals-auc", [
  { t: R`<p><b>Numerical integration.</b> <code>scipy.integrate.quad(f, a, b)</code> returns the area under f between a and b. You can check it by hand for simple shapes: the area under $f(x)=x$ from 0 to 2 is a triangle.</p>`,
    ask: N("Area under f(x) = x from 0 to 2?", 2, "Triangle: ½ × 2 × 2 = 2.", "Base 2, height 2.", ["Height at x=2 is 2.", "½ × base × height = 2."], R`Area under f(x) = x from 0 to 4 is 8.`) },
  { t: R`<p>For powers, $\int_0^b x^2\,dx = b^3/3$.</p>`,
    ask: N("What is ∫ from 0 to 3 of x² dx?", 9, "3³/3 = 27/3 = 9.", "Use b³/3.", ["b = 3.", "27 / 3 = 9."], R`∫₀⁶ x² dx = 72.`) }
]);
add("linear-regression", [
  { t: R`<p><b>Curve fitting.</b> <code>scipy.optimize.curve_fit</code> finds the numbers in a model that match your data best. For points (1,3), (2,5), (3,7) the line $y = ax + b$ fits perfectly with $a = 2$, $b = 1$.</p>`,
    ask: N("Using y = 2x + 1, predict y when x = 10.", 21, "2×10 + 1 = 21.", "Plug in x = 10.", ["2 × 10 = 20.", "+ 1 = 21."], R`x = 6 → 13.`) }
]);
add("linear-systems", [
  { t: R`<p><b>Solving systems.</b> <code>scipy.linalg.solve(A, b)</code> finds the unknowns. By hand: add the equations $x+y=5$ and $x-y=1$ and the $y$ cancels: $2x = 6$.</p>`,
    ask: N("Solve x + y = 5 and x − y = 1. What is x?", 3, "2x = 6, so x = 3.", "Add the two equations.", ["(x+y)+(x−y) = 6.", "2x = 6.", "x = 3."], R`x + y = 7, x − y = 3 → x = 5.`) }
]);
add("hypothesis-testing", [
  { t: R`<p><b>SciPy stats</b> functions such as <code>ttest_ind</code> return a p-value. Small p (below your chosen α) means the data would be surprising if nothing were going on.</p>`,
    ask: C("p = 0.03 and α = 0.05. What do you conclude?", ["Reject the null hypothesis", "Keep the null hypothesis", "The test is invalid", "The effect is 3%"], 0, "0.03 < 0.05, so reject.", null, ["Compare p with α.", "p is smaller."], R`p = 0.2 → keep the null.`) }
]);
add("distributions", [
  { t: R`<p>For a normal curve about 68% of values lie within 1 standard deviation of the mean, and about 95% within 2. SciPy's <code>norm.cdf</code> gives exact areas.</p>`,
    ask: C("Test scores have mean 70, SD 10. About what share scored between 60 and 80?", ["50%", "68%", "95%", "99%"], 1, "That is mean ± 1 SD.", null, ["60 and 80 are 1 SD from 70."], R`Between 50 and 90 → about 95%.`) }
]);
add("dot-product", [
  { t: R`<p>The dot product multiplies matching entries and adds them up. NumPy: <code>np.dot(a, b)</code>.</p>`,
    ask: N("What is [1, 2, 3] · [4, 5, 6]?", 32, "4 + 10 + 18 = 32.", "Multiply pairs, then add.", ["1·4 = 4, 2·5 = 10, 3·6 = 18.", "Sum 32."], R`[2,0]·[0,5] = 0.`) }
]);
add("norms", [
  { t: R`<p>The norm is a vector's length: $\sqrt{x_1^2 + x_2^2 + \dots}$. In NumPy, <code>np.linalg.norm</code>.</p>`,
    ask: N("Length of [3, 4]?", 5, "√(9+16) = 5.", "Square, add, root.", ["9 + 16 = 25.", "√25 = 5."], R`[5, 12] has length 13.`) }
]);
add("distances", [
  { t: R`<p>Distance between two points is the length of their difference vector.</p>`,
    ask: N("Distance between (1, 1) and (4, 5)?", 5, "Differences 3 and 4 → 5.", "Subtract coordinates first.", ["Δx = 3, Δy = 4.", "√(9+16) = 5."], R`(0,0) to (6,8) is 10.`) }
]);
add("correlation", [
  { t: R`<p>The correlation $r$ lies between −1 and 1. Near 1: both rise together. Near −1: one rises as the other falls. Near 0: no straight-line link.</p>`,
    ask: C("Hours of TV and exam score have r = −0.8. This means…", ["More TV tends to go with lower scores", "TV causes low scores", "No relation", "Scores rise with TV"], 0, "Strong negative link; correlation alone doesn't prove cause.", null, ["Negative r = opposite directions."], R`r = 0.9 → strong positive.`) }
]);
add("chain-rule", [
  { t: R`<p>Chain rule: differentiate the outside, then multiply by the derivative of the inside. For $(3x+1)^2$: $2(3x+1)\cdot 3$.</p>`,
    ask: N("Derivative of (3x + 1)² at x = 0?", 6, "2(1)·3 = 6.", "Outer: 2(inside). Inner: 3.", ["Inside at 0 is 1.", "2 × 1 × 3 = 6."], R`d/dx (2x)² at x=1 is 8.`) }
]);
add("confidence-intervals", [
  { t: R`<p>A rough 95% interval is mean ± 2 × standard error.</p>`,
    ask: N("Mean 50, standard error 2. Upper end of the rough 95% interval?", 54, "50 + 2×2 = 54.", "Add 2 standard errors.", ["2 × 2 = 4.", "50 + 4 = 54."], R`Mean 10, SE 1 → upper 12.`) }
]);

// ----- Web API (FastAPI-style) ideas -----
add("py-functions", [
  { t: R`<p><b>Routes are functions.</b> A web framework such as FastAPI links a URL to a function with a decorator: <code>@app.get("/hello")</code> above <code>def hello(): return {"msg": "hi"}</code>. The returned dict becomes JSON.</p>`,
    ask: C("In @app.get('/hello'), what does 'get' stand for?", ["The HTTP method used to read data", "A Python variable", "A file name", "A database"], 0, "GET asks the server for data.", null, ["It is an HTTP verb."], R`POST usually sends new data.`) }
]);
add("py-json-csv", [
  { t: R`<p><b>Path parameters.</b> In <code>/items/{item_id}</code> the part in braces is a variable: visiting <code>/items/42</code> calls the function with <code>item_id = 42</code>. Status codes tell the result: 200 OK, 404 not found.</p>`,
    ask: C("A user asks for /items/999 which does not exist. Which status code fits?", ["200", "404", "500 only", "301"], 1, "404 means not found.", null, ["4xx = the request's fault."], R`201 means created.`) }
]);
add("py-errors", [
  { t: R`<p>APIs report errors on purpose: raising an exception with a status code (e.g. <code>HTTPException(404)</code>) lets the caller know what went wrong. In plain Python use <code>try</code>/<code>except</code> for the same idea.</p><pre><code>try:
    int("abc")
except ValueError:
    print("bad number")</code></pre>`,
    ask: C("Which error does int('abc') raise?", ["TypeError", "ValueError", "KeyError", "IndexError"], 1, "Right type, wrong content → ValueError.", null, ["The value cannot be converted."], R`d['x'] on a missing key → KeyError.`) }
]);
add("py-classes", [
  { t: R`<p>In a class, <code>self</code> is the particular object the method works on. Data models (like request bodies) are often classes whose fields describe the shape of the data.</p>`,
    ask: C("Inside a method, 'self' refers to…", ["The class name", "The current object", "A module", "The parent"], 1, "It is the instance the method was called on.", null, ["a.method() → self is a."], R`<code>self.name</code> reads this object's name.`) }
]);

// ----- Core Python -----
add("py-strings", [
  { t: R`<p><b>Slicing</b> cuts text by position: <code>s[start:stop]</code> includes start, excludes stop. Counting starts at 0.</p><pre><code>s = "hello"
print(s[1:4])   # ell</code></pre>`,
    ask: C("What does 'python'[0:3] give?", ["pyt", "pyth", "yth", "pytho"], 0, "Positions 0, 1, 2.", null, ["Stop is excluded."], R`'data'[1:3] → 'at'.`) },
  { t: R`<p>Handy methods: <code>len(s)</code>, <code>s.upper()</code>, <code>s.split(",")</code> (cuts into a list).</p>`,
    ask: N("How many items does 'a,b,c'.split(',') produce?", 3, "Three pieces: a, b, c.", "Count the pieces between commas.", ["Two commas make three parts."], R`'x-y'.split('-') has 2.`) }
]);
add("py-types", [
  { t: R`<p>Every value has a type: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>. Convert with <code>int()</code>, <code>str()</code>.</p>`,
    ask: N("What does int('7') + 3 give?", 10, "'7' becomes 7, then + 3 = 10.", "Convert first.", ["int('7') = 7."], R`int('2') * 4 = 8.`) },
  { t: R`<p>In Python, 0, empty strings and empty lists count as <b>False</b>; most other values count as <b>True</b>.</p>`,
    ask: C("What is bool(0)?", ["True", "False", "0", "Error"], 1, "Zero is falsy.", null, ["Zero means 'nothing'."], R`bool('hi') is True.`) }
]);
add("py-floats", [
  { t: R`<p>Decimals are stored in binary, so tiny rounding errors appear: <code>0.1 + 0.2</code> is 0.30000000000000004. Compare floats with <code>round()</code> or <code>math.isclose</code>.</p>`,
    ask: C("Is 0.1 + 0.2 == 0.3 in Python?", ["True", "False"], 1, "Rounding makes them differ slightly.", null, ["Binary cannot store 0.1 exactly."], R`round(0.1+0.2, 2) == 0.3 → True.`) },
  { t: R`<p><code>/</code> gives a float; <code>//</code> drops the decimals; <code>%</code> gives the remainder.</p>`,
    ask: N("What is 10 % 3?", 1, "10 = 3·3 + 1.", "Remainder after dividing.", ["3 fits 3 times (9).", "10 − 9 = 1."], R`17 % 5 = 2.`) }
]);
add("py-imports", [
  { t: R`<p>Use <code>import module</code> or <code>from module import name</code> to borrow ready-made tools.</p><pre><code>from math import sqrt
print(sqrt(16))</code></pre>`,
    ask: N("What does this print (as a number)?", 4, "sqrt(16) = 4.0.", "Square root of 16.", ["4 × 4 = 16."], R`sqrt(81) = 9.`) }
]);
add("py-while", [
  { t: R`<p>A <code>while</code> loop repeats as long as its condition is true. Always change something inside, or it never stops.</p><pre><code>count = 0
while count < 3:
    count += 2
print(count)</code></pre>`,
    ask: N("What does this print?", 4, "0 → 2 → 4; then 4 < 3 is false.", "Trace each pass.", ["Pass 1: 2.", "Pass 2: 4.", "Stop."], R`n=10; while n>3: n-=4 → ends at 2.`) }
]);
add("py-dicts", [
  { t: R`<p>A dict stores key → value pairs. <code>d.get(key, default)</code> avoids an error for missing keys.</p><pre><code>d = {"a": 1}
d["b"] = 2
print(len(d), d.get("z", 0))</code></pre>`,
    ask: N("What is len(d) here?", 2, "Keys 'a' and 'b'.", "Count the keys.", ["Start with 1 key, add 1."], R`d.get('z', 0) → 0.`) }
]);
add("py-comprehensions", [
  { t: R`<p>A list comprehension builds a list in one line: <code>[x*x for x in range(4)]</code> → [0, 1, 4, 9].</p>`,
    ask: N("What is sum([x*x for x in range(4)])?", 14, "0+1+4+9 = 14.", "Square 0..3 first.", ["Squares: 0,1,4,9."], R`sum(x for x in range(3)) = 3.`) }
]);
add("py-lambda", [
  { t: R`<p>A <code>lambda</code> is a tiny unnamed function: <code>(lambda x: x + 1)(4)</code>. Often used as a sort key.</p>`,
    ask: N("What is (lambda x: x + 1)(4)?", 5, "4 + 1 = 5.", "x is 4.", ["Replace x by 4."], R`(lambda a, b: a*b)(3, 4) = 12.`) }
]);
add("py-func-args", [
  { t: R`<p>A default value makes an argument optional.</p><pre><code>def f(a, b=2):
    return a * b
print(f(3))</code></pre>`,
    ask: N("What does this print?", 6, "b defaults to 2 → 3 × 2.", "b was not given.", ["a = 3, b = 2."], R`f(3, 5) = 15.`) }
]);
add("py-files", [
  { t: R`<p>Open modes: <code>"r"</code> read, <code>"w"</code> write (erases old content!), <code>"a"</code> append. Prefer <code>with open(...) as f:</code> – it closes the file for you.</p>`,
    ask: C("Which mode adds to the end without erasing?", ["r", "w", "a", "x"], 2, "'a' = append.", null, ["w overwrites."], R`'r' only reads.`) }
]);
add("py-regex", [
  { t: R`<p>Regular expressions describe text patterns. <code>\d+</code> means one or more digits. <code>re.findall</code> returns every match.</p><pre><code>import re
print(re.findall(r"\d+", "a12b3"))  # ['12', '3']</code></pre>`,
    ask: N("How many matches does re.findall(r'\\d+', 'a12b3') return?", 2, "'12' and '3'.", "Digit groups.", ["12 is one group.", "3 is another."], R`'7-8-9' gives 3 matches.`) }
]);
add("py-generators", [
  { t: R`<p>A generator hands out values one at a time instead of building a whole list: <code>(x for x in range(5))</code>. Great for big data.</p>`,
    ask: N("What is sum(x for x in range(5))?", 10, "0+1+2+3+4 = 10.", "range(5) stops at 4.", ["0..4."], R`sum(range(4)) = 6.`) }
]);
add("python-lists", [
  { t: R`<p>Negative indexes count from the end; slices take a range.</p><pre><code>xs = [10, 20, 30, 40]
print(xs[-1], sum(xs[1:3]))</code></pre>`,
    ask: N("What is sum(xs[1:3])?", 50, "20 + 30 = 50.", "Positions 1 and 2.", ["Stop is excluded."], R`xs[-1] is 40.`) }
]);
add("np-arrays", [
  { t: R`<p><code>np.arange(0, 10, 2)</code> makes 0, 2, 4, 6, 8. <code>np.zeros((3, 4))</code> makes a table of zeros with 3 rows and 4 columns.</p>`,
    ask: N("How many numbers are in np.arange(0, 10, 2)?", 5, "0, 2, 4, 6, 8.", "Stop 10 is excluded.", ["List them."], R`np.arange(0,6,3) → 0, 3.`) }
]);
add("np-broadcast", [
  { t: R`<p>Broadcasting stretches a single number across the whole array: <code>np.array([1,2,3]) + 10</code> → [11, 12, 13].</p>`,
    ask: N("Sum of np.array([1,2,3]) + 10?", 36, "11+12+13 = 36.", "Add 10 to each first.", ["[11,12,13]."], R`np.array([2,2]) * 3 sums to 12.`) }
]);
add("pd-select", [
  { t: R`<p>Filter rows with a condition inside brackets.</p>`,
    ask: C("Which keeps rows where age is above 30?", ["df[df['age'] > 30]", "df.age > 30 only", "df['age'] = 30", "df.filter(30)"], 0, "A boolean mask inside df[...].", null, ["Condition goes in brackets."], R`df[df['city']=='Haifa']`) }
]);
add("pd-clean", [
  { t: R`<p><code>df.dropna()</code> removes rows with missing values; <code>df.fillna(0)</code> replaces them.</p>`,
    ask: N("A table has 4 rows and exactly 1 contains a missing value. How many rows remain after dropna()?", 3, "The incomplete row is dropped.", "Remove one row.", ["4 − 1 = 3."], R`10 rows, 2 incomplete → 8.`) }
]);
add("pd-transform", [
  { t: R`<p>Create a new column from old ones: <code>df['double'] = df['x'] * 2</code>.</p>`,
    ask: N("If x = 7, what is double?", 14, "7 × 2 = 14.", "Multiply by 2.", ["7 × 2."], R`x = 5 → 10.`) }
]);
add("pd-groupby", [
  { t: R`<p><code>df.groupby('team')['score'].mean()</code> averages the scores inside each team.</p>`,
    ask: N("Team A scored 2 and 4. What is team A's mean?", 3, "(2+4)/2 = 3.", "Average of the group.", ["6 / 2 = 3."], R`Scores 10, 20 → 15.`) }
]);
add("pd-merge", [
  { t: R`<p><code>pd.merge(a, b, on='id')</code> joins tables on a shared key. An inner merge keeps only keys found in both.</p>`,
    ask: N("Ids in table A: 1,2,3. Ids in table B: 2,3,4. Rows after an inner merge?", 2, "Only 2 and 3 match.", "Keep common ids.", ["Common: 2 and 3."], R`A: 1,2; B: 3,4 → 0.`) }
]);
add("pd-read-csv", [
  { t: R`<p><code>pd.read_csv("data.csv")</code> loads a file into a DataFrame; <code>df.head()</code> shows the first rows.</p>`,
    ask: C("Which loads a CSV file into pandas?", ["pd.read_csv('f.csv')", "pd.open('f.csv')", "np.load_csv('f')", "csv.pandas('f')"], 0, "read_csv is the loader.", null, ["Starts with read."], R`pd.read_json for JSON.`) }
]);
})();
