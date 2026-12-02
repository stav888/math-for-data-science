(function () {
const R = String.raw;
COURSE.modules.push({
  id: "foundations",
  title: "Start Here: The Basics",
  icon: "start",
  desc: "Zero experience needed. Arithmetic, fractions, powers, equations, graphs, functions, averages and your first lines of Python.",
  lessons: [
{
  id: "arithmetic",
  title: "Numbers & Order of Operations",
  summary: "Which calculation comes first, and how negative numbers behave.",
  tags: ["arithmetic", "order of operations", "negative numbers", "basics"],
  body: R`
<p>Every formula in data science is built from four operations: <b>+</b>, <b>−</b>, <b>×</b> and <b>÷</b>. The only trick is the <b>order</b> in which you do them.</p>

<h2>The order of operations</h2>
<ol>
  <li><b>Brackets</b> first: $(2 + 3) \times 4 = 5 \times 4 = 20$.</li>
  <li>Then <b>powers</b> (like $3^2$).</li>
  <li>Then <b>× and ÷</b>, left to right.</li>
  <li>Last, <b>+ and −</b>, left to right.</li>
</ol>
<p>So $2 + 3 \times 4 = 2 + 12 = 14$, not 20. Multiplication goes before addition.</p>

<h2>Negative numbers</h2>
<ul>
  <li>Adding a negative is subtracting: $5 + (-3) = 2$.</li>
  <li>Minus times minus is plus: $(-2) \times (-3) = 6$.</li>
  <li>Minus times plus is minus: $(-2) \times 3 = -6$.</li>
</ul>

<h2>Try it in Python</h2>
<p>Python follows the same order. Press ▶ to run, then change the numbers.</p>
<pre><code>print(2 + 3 * 4)     # 14
print((2 + 3) * 4)   # 20
print(-2 * -3)       # 6</code></pre>`,
  quiz: [
    { q: "What is $10 - 2 \\times 3$?", options: ["24", "4", "16", "6"], answer: 1, explain: "Multiply first: 2 × 3 = 6. Then 10 − 6 = 4." },
    { q: "What is $(-4) \\times (-5)$?", options: ["-20", "20", "-9", "9"], answer: 1, explain: "Minus times minus is plus: 20." }
  ]
},
{
  id: "fractions-percent",
  title: "Fractions, Decimals & Percentages",
  summary: "Three ways to write the same part of a whole.",
  tags: ["fractions", "decimals", "percent", "basics"],
  body: R`
<p>A fraction, a decimal and a percentage can all say the same thing. A quarter of a pizza is:</p>
<ul>
  <li>a <b>fraction</b>: $\frac{1}{4}$</li>
  <li>a <b>decimal</b>: $0.25$ (1 divided by 4)</li>
  <li>a <b>percentage</b>: $25\%$ (the decimal × 100)</li>
</ul>

<h2>Converting</h2>
<ul>
  <li>Fraction → decimal: divide the top by the bottom. $\frac{3}{5} = 3 \div 5 = 0.6$.</li>
  <li>Decimal → percent: multiply by 100. $0.6 = 60\%$.</li>
  <li>Percent of a number: $20\%$ of 50 is $0.2 \times 50 = 10$.</li>
</ul>

<h2>Why it matters</h2>
<p>Probabilities are fractions between 0 and 1. "12 of 48 users clicked" is $\frac{12}{48} = 0.25 = 25\%$, the click rate.</p>

<h2>Try it in Python</h2>
<pre><code>print(3 / 5)          # 0.6
print(0.2 * 50)       # 10.0
print(12 / 48 * 100)  # 25.0 percent</code></pre>`,
  quiz: [
    { q: "Which equals $\\frac{1}{2}$?", options: ["0.2", "0.5", "2%", "12%"], answer: 1, explain: "1 ÷ 2 = 0.5, which is 50%." },
    { q: "What is 10% of 80?", options: ["8", "0.8", "10", "800"], answer: 0, explain: "0.1 × 80 = 8." }
  ]
},
{
  id: "powers-roots",
  title: "Powers & Square Roots",
  summary: "Repeated multiplication, and how to undo a square.",
  tags: ["powers", "exponents", "square root", "basics"],
  body: R`
<p>A <b>power</b> is a short way to write repeated multiplication: $2^3 = 2 \times 2 \times 2 = 8$. The small number says how many times.</p>
<ul>
  <li>$x^2$ is "x squared": $5^2 = 25$.</li>
  <li>$10^3 = 1000$. Powers of 10 just add zeros.</li>
  <li>Anything to the power 0 is 1: $7^0 = 1$.</li>
</ul>

<h2>Square roots undo squares</h2>
<p>$\sqrt{49} = 7$ because $7^2 = 49$. The square root asks: which number, times itself, gives this?</p>

<h2>Why it matters</h2>
<p>Distances use both. The distance from $(0, 0)$ to $(3, 4)$ is $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$. Squared errors and standard deviations work the same way.</p>

<h2>Try it in Python</h2>
<p>In Python, <code>**</code> means "to the power of".</p>
<pre><code>print(2 ** 3)          # 8
print(49 ** 0.5)       # 7.0, a square root
print((3**2 + 4**2) ** 0.5)   # 5.0</code></pre>`,
  quiz: [
    { q: "What is $3^3$?", options: ["9", "6", "27", "33"], answer: 2, explain: "3 × 3 × 3 = 27." },
    { q: "What is $\\sqrt{81}$?", options: ["9", "40.5", "8", "18"], answer: 0, explain: "9 × 9 = 81." }
  ]
},
{
  id: "variables-equations",
  title: "Variables & Simple Equations",
  summary: "A letter that stands for a number, and how to find it.",
  tags: ["variables", "equations", "algebra", "basics"],
  body: R`
<p>A <b>variable</b> is a letter that stands for a number: $x$, $y$, a price, a temperature. If $x = 3$, then $2x + 1 = 2 \times 3 + 1 = 7$. ($2x$ means $2 \times x$.)</p>

<h2>Solving an equation</h2>
<p>An equation says two things are equal. To find the unknown, do the <b>same thing to both sides</b> until $x$ is alone.</p>
<ul>
  <li>$x + 5 = 12$ → subtract 5 from both sides → $x = 7$.</li>
  <li>$3x = 21$ → divide both sides by 3 → $x = 7$.</li>
  <li>$2x + 4 = 10$ → subtract 4: $2x = 6$ → divide by 2: $x = 3$.</li>
</ul>
<p>Check your answer by putting it back: $2 \times 3 + 4 = 10$. ✓</p>

<h2>Why it matters</h2>
<p>Models are equations with variables. "Price = 3000 × size + 50000" lets you plug in a size and get a price.</p>

<h2>Try it in Python</h2>
<pre><code>size = 80
price = 3000 * size + 50000
print(price)   # 290000</code></pre>`,
  quiz: [
    { q: "If $x = 4$, what is $3x - 2$?", options: ["10", "12", "14", "30"], answer: 0, explain: "3 × 4 − 2 = 12 − 2 = 10." },
    { q: "Solve $x - 6 = 9$.", options: ["3", "15", "-3", "54"], answer: 1, explain: "Add 6 to both sides: x = 15." }
  ]
},
{
  id: "graphs-coordinates",
  title: "Graphs, Points & Slope",
  summary: "Reading a point on a grid, and measuring how steep a line is.",
  tags: ["graphs", "coordinates", "slope", "line", "basics"],
  body: R`
<p>A point $(3, 2)$ means: go <b>3 right</b> along the x-axis, then <b>2 up</b> along the y-axis. The first number is always x.</p>

<h2>Slope: how steep is a line?</h2>
<p>Slope = how much y changes when x goes up by 1.</p>
$$\text{slope} = \frac{\text{change in } y}{\text{change in } x}$$
<p>From $(0, 1)$ to $(2, 5)$: y changes by 4, x changes by 2, so slope $= 4 / 2 = 2$.</p>
<ul>
  <li>Positive slope: the line goes up to the right.</li>
  <li>Negative slope: it goes down.</li>
  <li>Slope 0: flat.</li>
</ul>

<h2>The equation of a line</h2>
<p>$y = 2x + 1$: the slope is 2 and the line crosses the y-axis at 1 (the <b>intercept</b>). At $x = 3$, $y = 7$.</p>
<p>Linear regression, the first model in data science, is finding the best slope and intercept for a cloud of points.</p>

<h2>Try it in Python</h2>
<pre><code>x1, y1 = 0, 1
x2, y2 = 2, 5
slope = (y2 - y1) / (x2 - x1)
print(slope)          # 2.0
print(2 * 3 + 1)      # y at x = 3</code></pre>`,
  quiz: [
    { q: "Which point is 4 right and 1 up?", options: ["(1, 4)", "(4, 1)", "(4, 4)", "(-4, 1)"], answer: 1, explain: "x comes first: (4, 1)." },
    { q: "The line $y = -3x + 2$ goes…", options: ["up to the right", "down to the right", "flat", "straight up"], answer: 1, explain: "The slope is −3, which is negative." }
  ]
},
{
  id: "functions-basics",
  title: "Functions: Input → Output",
  summary: "A rule that turns each input into one output.",
  tags: ["functions", "input", "output", "basics"],
  body: R`
<p>A <b>function</b> is a machine: you put a number in, it follows a rule, and one number comes out. We write $f(x) = x + 3$: "f of x is x plus 3".</p>
<ul>
  <li>$f(2) = 2 + 3 = 5$</li>
  <li>$f(10) = 13$</li>
</ul>

<h2>A few common functions</h2>
<ul>
  <li>$g(x) = 2x - 1$: double, then subtract 1. $g(5) = 9$.</li>
  <li>$h(x) = x^2$: square it. $h(-3) = 9$, because $(-3) \times (-3) = 9$.</li>
</ul>

<h2>Why it matters</h2>
<p>A trained model is a function: house size in, predicted price out; an email in, "spam" or "not spam" out. Calculus, later on, studies how a function's output changes when the input changes.</p>

<h2>Try it in Python</h2>
<pre><code>def f(x):
    return x + 3

print(f(2))    # 5
print(f(10))   # 13</code></pre>`,
  quiz: [
    { q: "If $f(x) = 4x$, what is $f(3)$?", options: ["7", "12", "43", "1"], answer: 1, explain: "4 × 3 = 12." },
    { q: "If $h(x) = x^2$, what is $h(-4)$?", options: ["-16", "16", "-8", "8"], answer: 1, explain: "(−4) × (−4) = 16." }
  ]
},
{
  id: "sums-averages",
  title: "Sums & Averages",
  summary: "Adding up a list, and the Σ symbol you will see everywhere.",
  tags: ["sum", "sigma", "average", "mean", "basics"],
  body: R`
<p>The <b>average</b> (or <b>mean</b>) of a list: add everything up, then divide by how many there are.</p>
<p>Scores 4, 8, 6: sum = 18, count = 3, average = $18 / 3 = 6$.</p>

<h2>The Σ symbol</h2>
<p>Σ (the Greek letter sigma) just means <b>add them all up</b>. If $x_1 = 4$, $x_2 = 8$, $x_3 = 6$:</p>
$$\sum_{i=1}^{3} x_i = x_1 + x_2 + x_3 = 18$$
<p>The small $i$ counts from 1 to 3. So the mean formula</p>
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$
<p>says exactly what you already do: add up the $n$ values and divide by $n$. $\bar{x}$ ("x bar") is the usual name for the mean.</p>

<h2>Try it in Python</h2>
<pre><code>scores = [4, 8, 6]
total = sum(scores)
print(total)                 # 18
print(total / len(scores))   # 6.0, the average</code></pre>`,
  quiz: [
    { q: "What is the average of 2, 4 and 9?", options: ["5", "15", "4", "3"], answer: 0, explain: "2 + 4 + 9 = 15, and 15 ÷ 3 = 5." },
    { q: "$\\sum_{i=1}^{3} i$ means…", options: ["1 × 2 × 3", "1 + 2 + 3", "3", "i + i + i"], answer: 1, explain: "Add i for i = 1, 2, 3: 1 + 2 + 3 = 6." }
  ]
},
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
}
  ]
});
})();
