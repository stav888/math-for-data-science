// Extra step screens, written in our own words from a broad review of public course outlines.
// Appends to existing guided lessons; loaded before topup.js so padding still works.
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, route, example, tol) => G.num(q, answer, explain, hint, tol, route, example);
function add(id, steps) { if (window.GUIDED && Array.isArray(GUIDED[id])) GUIDED[id].push.apply(GUIDED[id], steps); }

// ---------- Foundations ----------
add("arithmetic", [
  { t: R`<p><b>Divisibility shortcuts.</b> You can often tell if a number divides evenly just by looking at it: even last digit → divisible by 2; last digit 0 or 5 → by 5; digit sum divisible by 3 → by 3.</p>`,
    ask: C("Which number is divisible by 3?", ["124", "231", "506", "1,001"], 1, "2+3+1 = 6, and 6 is a multiple of 3.", "Add the digits.", ["Add the digits of each option.", "Only 231 gives a multiple of 3."], R`<code>4,500</code>: 4+5+0+0 = 9 → divisible by 3.`) },
  { t: R`<p><b>Prime factors.</b> A prime has exactly two divisors: 1 and itself. Any bigger number is a product of primes, e.g. $12 = 2 \cdot 2 \cdot 3$.</p>`,
    ask: N("How many prime factors (counting repeats) does 24 have?", 4, R`$24 = 2\cdot2\cdot2\cdot3$, so 4 factors.`, "Keep splitting until only primes remain.", [ "24 = 2 · 12.", "12 = 2 · 6, 6 = 2 · 3.", "That is 2, 2, 2, 3 → 4 factors."], R`$18 = 2\cdot3\cdot3$ has 3.`) },
  { t: R`<p><b>Common factor and common multiple.</b> The <b>greatest common factor</b> (GCF) is the biggest number dividing both; the <b>least common multiple</b> (LCM) is the smallest number both divide into.</p>`,
    ask: N("What is the GCF of 36 and 48?", 12, R`Both are divisible by 12, and nothing bigger works.`, "List the factors of each.", ["Factors of 36: 1,2,3,4,6,9,12,18,36.", "Factors of 48 include 12 and 16, 24.", "Largest shared: 12."], R`GCF(8, 12) = 4.`) },
  { t: R`<p>LCM helps when events repeat: one bus every 4 min, another every 6 min. They meet again at the LCM.</p>`,
    ask: N("Buses leave every 4 and every 6 minutes together at 0. After how many minutes do they leave together again?", 12, "LCM(4, 6) = 12.", "Find the first number in both lists of multiples.", ["Multiples of 4: 4, 8, 12.", "Multiples of 6: 6, 12.", "First shared: 12."], R`LCM(3, 5) = 15.`) },
  { t: R`<p><b>Rational vs irrational.</b> A rational number can be written as a fraction of whole numbers; its decimal stops or repeats (0.25, 0.333…). An irrational number never repeats and never ends, like $\sqrt 2$ or $\pi$.</p>`,
    ask: C("Which one is irrational?", ["0.25", "1/3", "√2", "0.2727…"], 2, "√2 cannot be written as a fraction of integers.", null, ["Decimals that stop or repeat are rational.", "√2 does neither."], R`$\sqrt 9 = 3$ is rational, $\sqrt 5$ is not.`) },
  { t: R`<p>A repeating decimal is a fraction in disguise. Example: $0.\overline{27}$. Multiply by 100, subtract the original, and you get $99x = 27$, so $x = 27/99 = 3/11$.</p>`,
    ask: N("0.2727… as a fraction equals 3/n. What is n?", 11, "27/99 simplifies to 3/11.", "Divide top and bottom by 9.", ["x = 0.2727…, 100x = 27.2727…", "99x = 27.", "x = 27/99 = 3/11."], R`$0.\overline{3} = 3/9 = 1/3$.`) },
  { t: R`<p><b>Estimating.</b> To place an irrational number, find the perfect squares around it. $1.4^2 = 1.96$ and $1.5^2 = 2.25$, so $\sqrt2$ sits between 1.4 and 1.5.</p>`,
    ask: C("√20 is between which two whole numbers?", ["3 and 4", "4 and 5", "5 and 6", "9 and 10"], 1, "16 < 20 < 25, so 4 < √20 < 5.", null, ["4² = 16.", "5² = 25.", "20 is between."], R`√50 is between 7 and 8.`) }
]);

add("powers-roots", [
  { t: R`<p><b>Exponents are repeated multiplication.</b> $2^3 = 2\cdot2\cdot2$. The small number counts how many copies of the base you multiply.</p>`,
    ask: N("What is 2⁵?", 32, "2·2·2·2·2 = 32.", "Double five times.", ["2, 4, 8, 16, 32."], R`$3^3 = 27$.`) },
  { t: R`<p><b>Product rule.</b> Same base, multiply → add exponents: $a^m \cdot a^n = a^{m+n}$. Common slip: the base does <i>not</i> get multiplied ($5^2\cdot5^3 = 5^5$, not $25^5$).</p>`,
    ask: N("Write 2³ × 2² as a power of 2: 2^k. What is k?", 5, "3 + 2 = 5.", "Add the exponents.", ["Same base 2.", "Exponents add: 3 + 2."], R`$7^4 \cdot 7^1 = 7^5$.`) },
  { t: R`<p><b>Square roots undo squares.</b> $\sqrt{25} = 5$ because $5^2 = 25$. Careful: $\sqrt{9+16} = 5$, but $\sqrt9+\sqrt{16} = 7$. Roots do not split over addition.</p>`,
    ask: N("What is √(9 + 16)?", 5, "9 + 16 = 25 and √25 = 5.", "Add inside first.", ["Inside: 25.", "√25 = 5."], R`$\sqrt{36+64} = 10$.`) },
  { t: R`<p><b>Scientific notation</b> writes very large or very small numbers as $a \times 10^n$ with $1 \le a < 10$. Positive $n$ moves the point right, negative moves it left.</p>`,
    ask: N("What is 6.2 × 10³ as an ordinary number?", 6200, "Move the point 3 places right: 6200.", "10³ = 1000.", ["6.2 × 1000 = 6200."], R`$4\times10^{-2} = 0.04$.`) },
  { t: R`<p>Going the other way: count how far the point moves. $0.0003$ needs 4 steps to reach 3, so $0.0003 = 3\times10^{-4}$.</p>`,
    ask: C("0.0003 in scientific notation is…", ["3 × 10⁴", "3 × 10⁻⁴", "3 × 10⁻³", "0.3 × 10⁻³"], 1, "Four steps to the right → exponent −4.", null, ["Move the point until you get 3.", "4 places → 10⁻⁴."], R`$0.05 = 5\times10^{-2}$.`) }
]);

add("fractions-percent", [
  { t: R`<p><b>Percent of a number.</b> "Percent" means "per hundred". To find 150% of 40, multiply by 1.5. Over 100% simply means more than the whole.</p>`,
    ask: N("What is 150% of 40?", 60, "1.5 × 40 = 60.", "150% = 1.5.", ["150/100 = 1.5.", "1.5 × 40 = 60."], R`200% of 7 = 14.`) },
  { t: R`<p><b>Discounts.</b> "20% off" means you pay 80%. Multiply by 0.8 in one step.</p>`,
    ask: N("A 50-shekel shirt is 20% off. What do you pay?", 40, "0.8 × 50 = 40.", "Pay 80%.", ["100% − 20% = 80%.", "0.8 × 50 = 40."], R`30% off 200 → pay 140.`) },
  { t: R`<p><b>Percent change</b> = (new − old) ÷ old. The base is always the <i>starting</i> value.</p>`,
    ask: N("A price goes from 40 to 50. By what percent did it rise?", 25, "(50 − 40)/40 = 0.25 = 25%.", "Change divided by the old price.", ["Change = 10.", "10 / 40 = 0.25."], R`From 50 down to 40 is −20%.`) },
  { t: R`<p><b>Choosing the base matters.</b> +10% then −10% does not bring you back: 100 → 110 → 99. The second percent applies to a bigger base.</p>`,
    ask: N("Start with 100, add 10%, then subtract 10% of the new amount. What do you get?", 99, "110 − 11 = 99.", "10% of 110 is 11.", ["After +10%: 110.", "10% of 110 = 11.", "110 − 11 = 99."], R`200 +50% → 300, then −50% → 150.`) },
  { t: R`<p><b>Percent in finance.</b> Simple interest: $I = P \cdot r \cdot t$. Principal 1000, rate 5% a year, 3 years.</p>`,
    ask: N("How much simple interest after 3 years?", 150, "1000 × 0.05 × 3 = 150.", "Multiply principal, rate and years.", ["1000 × 0.05 = 50 per year.", "× 3 years = 150."], R`500 at 10% for 2 years → 100.`) }
]);

add("graphs-coordinates", [
  { t: R`<p><b>Quadrants.</b> The axes cut the plane into four regions. I: (+,+), II: (−,+), III: (−,−), IV: (+,−). Always read the point as (x, y): across first, then up or down.</p>`,
    ask: C("In which quadrant is (−3, 4)?", ["I", "II", "III", "IV"], 1, "x negative, y positive → quadrant II.", null, ["x = −3 is left.", "y = 4 is up."], R`(5, −1) is in IV.`) },
  { t: R`<p><b>Reading a graph in context.</b> A taxi costs a start fee plus a price per km: $y = 2x + 3$. The 3 is where the line starts on the y-axis, the 2 is how steeply it climbs.</p>`,
    ask: N("Using y = 2x + 3, what does a 10 km ride cost?", 23, "2·10 + 3 = 23.", "Put x = 10.", ["2 × 10 = 20.", "Add 3."], R`x = 4 → y = 11.`) }
]);

add("functions-basics", [
  { t: R`<p><b>Spot the pattern.</b> If every step adds the same amount, the function is linear (a straight line). If the steps themselves grow, it is curved.</p>`,
    ask: N("The sequence 1, 3, 5, 7 follows a linear rule. What comes next?", 9, "It adds 2 each time.", "Look at differences.", ["3−1 = 2, 5−3 = 2.", "7 + 2 = 9."], R`10, 20, 30 → 40.`) },
  { t: R`<p>For $y = x^2$ the values 0, 1, 4, 9, 16 grow by 1, 3, 5, 7. Differences that keep growing mean a curve. When a value doubles each step (2, 4, 8…) the growth is <b>exponential</b>.</p>`,
    ask: C("Values 3, 6, 12, 24 show…", ["Linear growth", "Exponential growth", "No pattern", "A constant"], 1, "Each step multiplies by 2.", null, ["Differences: 3, 6, 12 (growing).", "Ratios are all 2."], R`2, 4, 6, 8 is linear.`) }
]);

add("descriptive-statistics", [
  { t: R`<p><b>Spread.</b> The mean tells you the centre; the <b>range</b> (max − min) tells you how spread out the data are. Two classes can share the same average and still be very different.</p>`,
    ask: N("Scores: 4, 9, 15, 22. What is the range?", 18, "22 − 4 = 18.", "Biggest minus smallest.", ["Max 22, min 4."], R`Data 3, 8 → range 5.`) },
  { t: R`<p><b>Histograms</b> group values into bins and count each bin. Wider bins smooth out detail; narrow bins show noise. <b>Box plots</b> draw the middle half of the data as a box, with a line at the median.</p>`,
    ask: C("In a box plot, the box itself covers about…", ["All the data", "The middle 50%", "The top 10%", "Only the mean"], 1, "From Q1 to Q3: the middle half.", null, ["The box runs from the 25th to the 75th percentile."], R`Long whiskers = wide spread.`) }
]);

// ---------- Probability ----------
add("sample-space", [
  { t: R`<p><b>Outcome, sample space, event.</b> One roll of a die: the sample space is {1,…,6}. The event "even" is {2, 4, 6}.</p>`,
    ask: N("Fair die: probability of rolling an even number?", 0.5, "3 of 6 outcomes → 1/2.", "Count the favourable outcomes.", ["Even: 2, 4, 6.", "3/6 = 0.5."], R`P(roll > 4) = 2/6.`) },
  { t: R`<p><b>Relative frequency.</b> If you can't count outcomes, repeat the experiment: (times it happened) ÷ (trials). The more trials, the closer to the true chance.</p>`,
    ask: N("A shot is made 46 times out of 100. Estimated probability?", 0.46, "46/100 = 0.46.", "Divide hits by tries.", ["46 hits, 100 trials."], R`7 of 20 → 0.35.`) },
  { t: R`<p><b>A valid model</b> has probabilities between 0 and 1 that add up to exactly 1.</p>`,
    ask: N("A spinner has outcomes with probabilities 0.2, 0.5, and x. What is x?", 0.3, "1 − 0.7 = 0.3.", "They must sum to 1.", ["0.2 + 0.5 = 0.7.", "1 − 0.7 = 0.3."], R`0.1, 0.1, x, 0.4 → x = 0.4.`) }
]);

add("probability-rules", [
  { t: R`<p><b>Probability in everyday risk.</b> "A 1-in-25 chance each year" ≈ 4% a year ⇒ you would expect it about once every 25 years, but not exactly on schedule.</p>`,
    ask: N("A storm hits with probability 0.04 per year. About how many years between storms on average?", 25, "1/0.04 = 25.", "Take 1 divided by the probability.", ["1 ÷ 0.04 = 25."], R`p = 0.1 → every 10 years.`) },
  { t: R`<p><b>No memory.</b> After 5 heads in a row, the next fair-coin flip is still 50/50. Streaks do not "owe" you a tail.</p>`,
    ask: N("After 5 heads in a row, P(heads on the next flip)?", 0.5, "Flips are independent.", "The coin has no memory.", ["Each flip is independent."], R`Same for roulette.`) },
  { t: R`<p><b>Single vs compound events.</b> One event: "roll a 6". Compound: "roll a 6 and then flip heads" – multiply for independent parts.</p>`,
    ask: N("P(roll a 6 AND flip heads)?", 1 / 12, "1/6 × 1/2 = 1/12.", "Multiply independent chances.", ["1/6 for the die.", "1/2 for the coin."], R`P(two heads) = 1/4.`) }
]);

// ---------- Linear algebra ----------
add("vectors", [
  { t: R`<p>A <b>vector</b> is an ordered list of numbers. Add vectors component by component.</p><pre><code>import numpy as np
a = np.array([1, 2]); b = np.array([3, 4])
print(a + b)   # [4 6]</code></pre>`,
    ask: N("Sum of all components of [1,2] + [3,4]?", 10, "[4, 6] → 4 + 6 = 10.", "Add per position first.", ["1+3 = 4, 2+4 = 6.", "4+6 = 10."], R`[1,1]+[2,2] → [3,3].`) },
  { t: R`<p><b>Scaling.</b> Multiplying a vector by a number multiplies every component.</p>`,
    ask: N("First component of 3·[2, 1]?", 6, "3 × 2 = 6.", "Multiply each entry.", ["Components: 6 and 3."], R`2·[5,0] = [10,0].`) }
]);

add("matrices", [
  { t: R`<p>A matrix is a grid of numbers: rows × columns. A 2×3 matrix has 2 rows and 3 columns.</p>`,
    ask: N("How many entries does a 2×3 matrix have?", 6, "2 × 3 = 6.", "Rows times columns.", ["2 rows, 3 columns."], R`3×3 has 9.`) }
]);

add("eigen", [
  { t: R`<p>An <b>eigenvector</b> is a direction the matrix only stretches. The stretch factor is the <b>eigenvalue</b>: $A v = \lambda v$.</p>`,
    ask: N("A = [[2,0],[0,3]], v = [1,0]. Av = λv. What is λ?", 2, "Av = [2, 0] = 2·v.", "Multiply A by v.", ["First column of A is [2, 0].", "That is 2 times v."], R`For v = [0,1], λ = 3.`) }
]);

// ---------- Calculus ----------
add("derivatives", [
  { t: R`<p><b>Second derivative.</b> The derivative says how fast a function changes; the second derivative says how fast <i>that</i> changes (curvature). Positive means the curve bends upward.</p>`,
    ask: N("What is the second derivative of f(x) = x²?", 2, "f' = 2x, f'' = 2.", "Differentiate twice.", ["First: 2x.", "Second: 2."], R`For x³ the second derivative is 6x.`) },
  { t: R`<p><b>Newton's method</b> finds where $f(x)=0$: $x_{new} = x - f(x)/f'(x)$. For $f = x^2 - 4$ from $x = 3$: $f = 5$, $f' = 6$.</p>`,
    ask: N("One Newton step from x = 3 for f(x) = x² − 4. New x (to 2 decimals)?", 2.17, "3 − 5/6 ≈ 2.17.", "Use f = 5 and f' = 6.", ["5/6 ≈ 0.83.", "3 − 0.83 = 2.17."], R`The true root is 2.`, 0.01) }
]);

add("integrals-auc", [
  { t: R`<p>An integral adds up area under a curve. For a constant height the area is a rectangle: height × width.</p>`,
    ask: N("Area under f(x) = 2 from x = 0 to x = 5?", 10, "2 × 5 = 10.", "A rectangle.", ["Height 2, width 5."], R`f = 3 on [0,4] → 12.`) }
]);

// ---------- Python ----------
add("py-loops", [
  { t: R`<p><b>Accumulate in a loop.</b> Start a total at 0 and add each item.</p><pre><code>total = 0
for n in range(1, 6):
    total += n
print(total)</code></pre>`,
    ask: N("What does this print?", 15, "1+2+3+4+5 = 15.", "range(1, 6) stops before 6.", ["n takes 1,2,3,4,5."], R`range(1, 4) sums to 6.`) }
]);
add("python-lists", [
  { t: R`<p>Lists change in place: <code>append</code> adds to the end, <code>remove</code> deletes the first match.</p><pre><code>xs = [4, 7]
xs.append(9)
xs.remove(4)
print(len(xs))</code></pre>`,
    ask: N("What does this print?", 2, "After append: 3 items; remove → 2.", "Track the list step by step.", ["[4, 7]", "[4, 7, 9]", "[7, 9]"], R`<code>len([])</code> is 0.`) }
]);
add("py-tuples-sets", [
  { t: R`<p>A tuple is like a list that can't be changed. Trying <code>t[0] = 5</code> raises a <code>TypeError</code>. A set keeps unique values only.</p>`,
    ask: C("Which one can NOT be changed after creation?", ["list", "tuple", "dict", "set"], 1, "Tuples are immutable.", null, ["Immutable means fixed."], R`<code>set([1,1,2])</code> → {1, 2}.`) }
]);
add("py-functions", [
  { t: R`<p><code>return</code> hands a value back to the caller; <code>print</code> only shows it. A function with no return gives back <code>None</code>.</p><pre><code>def double(x):
    return x * 2
print(double(4))</code></pre>`,
    ask: N("What does this print?", 8, "double(4) returns 8.", "Replace x with 4.", ["4 * 2 = 8."], R`double(0) is 0.`) },
  { t: R`<p><b>Scope.</b> A variable created inside a function lives only there.</p>`,
    ask: C("After calling a function that sets y = 5 inside it, using y outside gives…", ["5", "None", "NameError", "0"], 2, "y does not exist outside the function.", null, ["Local names disappear."], R`Use return to pass it out.`) }
]);
add("py-if", [
  { t: R`<p>Conditions use <code>if</code>, <code>elif</code>, <code>else</code>. Only the first true branch runs.</p><pre><code>x = 15
if x > 20: print("big")
elif x > 10: print("mid")
else: print("small")</code></pre>`,
    ask: C("Which word does the elif example print?", ["big", "mid", "small", "nothing"], 1, "x > 20 is false; x > 10 is true.", null, ["Check in order."], R`x = 5 → small.`) }
]);
add("py-numpy", [
  { t: R`<p>NumPy does math on a whole array at once, no loop needed.</p><pre><code>import numpy as np
a = np.array([1, 2, 3])
print((a * 2).sum())</code></pre>`,
    ask: N("What does this print?", 12, "[2,4,6] sums to 12.", "Double first, then sum.", ["a*2 = [2,4,6]."], R`np.array([5,5]).sum() = 10.`) }
]);
add("py-pandas", [
  { t: R`<p>A pandas <b>DataFrame</b> is a table; each column is a Series. <code>df["age"].mean()</code> averages one column.</p>`,
    ask: C("Which gives the average of column 'score' in df?", ["df.mean[score]", "df['score'].mean()", "mean(df.score)", "df.score.avg"], 1, "Select the column, then call .mean().", null, ["Column in brackets with quotes."], R`<code>df['score'].max()</code> is the top value.`) }
]);
})();
