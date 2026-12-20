(function () {
const R = String.raw;
COURSE.modules.push({
  id: "foundations",
  title: "Start Here: The Basics",
  icon: "start",
  desc: "Zero experience needed. Arithmetic, fractions, factors, irrational numbers, powers, equations, graphs, functions and averages.",
  lessons: [
{
  id: "arithmetic",
  title: "Numbers & Order of Operations",
  summary: "Which calculation comes first, and how negative numbers behave.",
  tags: ["arithmetic", "order of operations", "negative numbers", "basics"],
  body: R`
<p>Every formula in data science is built from four operations: <b>+</b>, <b>−</b>, <b>×</b> and <b>÷</b>. The only trick is the <b>order</b> in which you do them. One line must have one answer, so everyone climbs the same ladder.</p>

<h2>The order of operations</h2>
<ol>
  <li><b>Brackets</b> first, innermost first: $(2 + 3) \times 4 = 5 \times 4 = \mathbf{20}$.</li>
  <li>Then <b>powers</b> (and roots): $3 + 4^2 = 3 + 16 = 19$.</li>
  <li>A <b>minus sign</b> stuck to a number (unary minus) sits with powers: $-3^2 = -(3^2) = -9$ in ordinary math and in Python.</li>
  <li>Then <b>× and ÷</b>, left to right. Neither beats the other.</li>
  <li>Last, <b>+ and −</b>, left to right.</li>
</ol>
<p>So $2 + 3 \times 4 = 2 + 12 = \mathbf{14}$, not 20. And $10 - 4 + 2 = 6 + 2 = \mathbf{8}$, not $10 - 6 = 4$: same rung means left to right.</p>

<h2>Why × goes before +</h2>
<p>The order matches real totals. Three drinks at <b>4</b> dollars each plus a delivery fee of <b>2</b> is $2 + 3 \times 4$, not $(2 + 3) \times 4$. You price the items first, then add the fee.</p>

<h2>Negative numbers</h2>
<p>Think of a number line: zero in the middle, positives right, negatives left. Adding walks right; subtracting walks left.</p>
<ul>
  <li>Adding a negative is subtracting: $5 + (-3) = \mathbf{2}$.</li>
  <li>Subtracting a negative walks right: $5 - (-3) = 5 + 3 = \mathbf{8}$.</li>
  <li>For multiply and divide, work out the size first, then the sign: an <b>even</b> number of minus signs gives plus, an <b>odd</b> number gives minus.</li>
  <li>Minus times minus is plus: $(-2) \times (-3) = \mathbf{6}$.</li>
  <li>Minus times plus is minus: $(-2) \times 3 = \mathbf{-6}$.</li>
</ul>
<p>Pattern check: $2\times(-2)=-4$, $1\times(-2)=-2$, $0\times(-2)=0$, so $(-1)\times(-2)$ must be $+2$.</p>

<h2>Four traps</h2>
<ul>
  <li>$2 + 3 \times 4$: multiply first → <b>14</b>, not 20.</li>
  <li>$-3^2$: the power binds tighter → <b>−9</b>, while $(-3)^2 = 9$.</li>
  <li>$8 \div 2 \times 4$: left to right → <b>16</b>, not 1.</li>
  <li>$10 - 4 + 2$: left to right → <b>8</b>.</li>
</ul>

<h2>Where you meet this</h2>
<p>A fraction bar hides brackets: finish the top, finish the bottom, then divide. An average $(4+8+9)\div 3 = 7$ works that way. So does a z-score. On paper the bar groups for you; in code you must type the brackets.</p>

<h2>Try it in Python</h2>
<p>Python follows the same order. Press ▶ to run, then change the numbers.</p>
<pre><code>print(2 + 3 * 4)     # 14
print((2 + 3) * 4)   # 20
print(-2 * -3)       # 6
print(-3 ** 2)       # -9
print(10 - 4 + 2)    # 8</code></pre>`,
  quiz: [
    { q: "What is $10 - 2 \\times 3$?", options: ["24", "4", "16", "6"], answer: 1, explain: "Multiply first: 2 × 3 = 6. Then 10 − 6 = 4." },
    { q: "What is $(-4) \\times (-5)$?", options: ["-20", "20", "-9", "9"], answer: 1, explain: "Minus times minus is plus: 20." },
    { q: "What is $5 + 3 \\times 4$?", options: ["32", "17", "23", "12"], answer: 1, explain: "Multiply first: 3 x 4 = 12. Then 5 + 12 = 17." },
    { q: "What is $(8 - 2) \\times 3$?", options: ["18", "2", "22", "24"], answer: 0, explain: "Parentheses first: 8 - 2 = 6. Then 6 x 3 = 18." },
    { q: "What is $-7 + 3$?", options: ["-10", "4", "-4", "10"], answer: 2, explain: "Starting at -7 and moving 3 to the right gives -4." },
    { q: "What is $(-6) \\div 2$?", options: ["3", "-3", "-12", "12"], answer: 1, explain: "A negative divided by a positive is negative: -6 / 2 = -3." },
    { q: "What is $20 \\div 5 + 1$?", options: ["3", "4", "5", "6"], answer: 2, explain: "Division first: 20 / 5 = 4. Then 4 + 1 = 5." },
    { q: "Which operation do you do first in $3 + 4^2$?", options: ["Addition", "The exponent", "Multiply 4 by 2", "Left to right"], answer: 1, explain: "In order of operations, exponents come before addition: 4^2 = 16, then 3 + 16 = 19." },
    { q: "What is $2 \\times (3 + 5) - 4$?", options: ["12", "10", "14", "16"], answer: 0, explain: "Parentheses: 3 + 5 = 8. Multiply: 2 x 8 = 16. Subtract: 16 - 4 = 12." },
    { q: "What is $15 - 3 \\times 2 + 1$?", options: ["25", "10", "7", "13"], answer: 1, explain: "Multiply first: 3 x 2 = 6. Then go left to right: 15 - 6 = 9, 9 + 1 = 10." }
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
  <li>a <b>fraction</b>: $\frac{1}{4}$ (parts of a whole)</li>
  <li>a <b>decimal</b>: $\mathbf{0.25}$ (1 divided by 4)</li>
  <li>a <b>percentage</b>: $\mathbf{25\%}$ (the decimal × 100)</li>
</ul>
<p>Percent literally means "per hundred": $25\%$ is 25 out of every 100.</p>

<h2>Converting</h2>
<ul>
  <li><b>Fraction → decimal:</b> divide the top by the bottom. $\frac{3}{5} = 3 \div 5 = \mathbf{0.6}$.</li>
  <li><b>Decimal → percent:</b> multiply by 100. $0.6 = \mathbf{60\%}$.</li>
  <li><b>Percent → decimal:</b> divide by 100. $15\% = 0.15$.</li>
  <li><b>Percent of a number:</b> $20\%$ of 50 is $0.2 \times 50 = \mathbf{10}$.</li>
</ul>

<h2>Adding and multiplying fractions</h2>
<ul>
  <li><b>Same bottom:</b> add the tops. $\frac{1}{4} + \frac{1}{4} = \frac{2}{4} = \frac{1}{2}$.</li>
  <li><b>Different bottoms:</b> rewrite over a common bottom (the LCM), then add.</li>
  <li><b>Multiply:</b> tops together, bottoms together. $\frac{2}{3} \times \frac{3}{4} = \frac{6}{12} = \frac{1}{2}$.</li>
  <li><b>Simplify:</b> divide top and bottom by their HCF.</li>
</ul>

<h2>Discounts and percentage points</h2>
<p>A price of <b>80</b> discounted by <b>20%</b>: take off $0.2 \times 80 = 16$, so the new price is $\mathbf{64}$. Going from 10% to 12% is a rise of <b>2 percentage points</b>, which is not the same as a 2% relative increase (that would be $10\% \times 1.02 = 10.2\%$).</p>

<h2>Comparing fractions</h2>
<p>With the same numerator, the smaller bottom is larger: $\frac{1}{2} > \frac{1}{3} > \frac{1}{4}$. Or convert to decimals: $0.5 > 0.333\ldots > 0.25$.</p>
<p>Quick checks: $\frac{3}{5} = \mathbf{0.6}$; $0.75 = \mathbf{75\%}$; 25% of 200 = $\mathbf{50}$; 30 out of 50 passed = $\mathbf{60\%}$.</p>

<h2>Why it matters</h2>
<p>Probabilities are numbers from 0 (impossible) to 1 (certain). "12 of 48 users clicked" is $\frac{12}{48} = 0.25 = \mathbf{25\%}$, the click rate. Rates, accuracy, and conversion metrics are all the same idea.</p>

<h2>Try it in Python</h2>
<pre><code>print(3 / 5)          # 0.6
print(0.2 * 50)       # 10.0
print(12 / 48 * 100)  # 25.0 percent
print(80 * (1 - 0.20))  # 64.0 after a 20% discount
print(30 / 50 * 100)  # 60.0</code></pre>`,
  quiz: [
    { q: "Which equals $\\frac{1}{2}$?", options: ["0.2", "0.5", "2%", "12%"], answer: 1, explain: "1 ÷ 2 = 0.5, which is 50%." },
    { q: "What is 10% of 80?", options: ["8", "0.8", "10", "800"], answer: 0, explain: "0.1 × 80 = 8." },
    { q: "What is $\\frac{1}{4} + \\frac{1}{4}$?", options: ["$\\frac{2}{8}$", "$\\frac{1}{2}$", "$\\frac{1}{8}$", "$\\frac{2}{4}$ but not simplified"], answer: 1, explain: "Same denominator: 1+1 = 2, so 2/4 = 1/2." },
    { q: "What is 0.75 as a percentage?", options: ["7.5%", "0.75%", "75%", "750%"], answer: 2, explain: "Multiply by 100: 0.75 x 100 = 75%." },
    { q: "What is $\\frac{3}{5}$ as a decimal?", options: ["0.35", "0.6", "0.53", "3.5"], answer: 1, explain: "3 divided by 5 is 0.6." },
    { q: "What is 25% of 200?", options: ["25", "50", "75", "100"], answer: 1, explain: "25% means 0.25, and 0.25 x 200 = 50." },
    { q: "Which fraction is largest?", options: ["$\\frac{1}{3}$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{5}$"], answer: 2, explain: "With the same numerator, the smallest denominator gives the largest fraction: 1/2 = 0.5." },
    { q: "A price of $80 is discounted by 20%. What is the new price?", options: ["$60", "$64", "$16", "$76"], answer: 1, explain: "20% of 80 is 16, so the new price is 80 - 16 = 64." },
    { q: "What is $\\frac{2}{3} \\times \\frac{3}{4}$?", options: ["$\\frac{6}{12}$", "$\\frac{5}{7}$", "$\\frac{1}{2}$", "$\\frac{2}{4}$"], answer: 2, explain: "Multiply numerators and denominators: (2x3)/(3x4) = 6/12 = 1/2." },
    { q: "If 30 out of 50 students passed, what percentage passed?", options: ["30%", "50%", "60%", "80%"], answer: 2, explain: "30/50 = 0.6, which is 60%." }
  ]
},
{
  id: "powers-roots",
  title: "Powers & Square Roots",
  summary: "Repeated multiplication, and how to undo a square.",
  tags: ["powers", "exponents", "square root", "basics"],
  body: R`
<p>A <b>power</b> is a short way to write repeated multiplication: $2^3 = 2 \times 2 \times 2 = \mathbf{8}$. The small number (the <b>exponent</b>) says how many times the base appears.</p>
<ul>
  <li>$x^2$ is "x squared": $5^2 = \mathbf{25}$.</li>
  <li>$x^3$ is "x cubed": $2^3 = 8$.</li>
  <li>$10^3 = \mathbf{1000}$. Positive powers of 10 just add zeros.</li>
  <li>Any non-zero number to the power 0 is 1: $7^0 = \mathbf{1}$.</li>
  <li>A negative exponent is a reciprocal: $2^{-3} = 1 / 2^3 = 1/8$.</li>
</ul>

<h2>Square roots undo squares</h2>
<p>$\sqrt{49} = \mathbf{7}$ because $7^2 = 49$. The square root asks: which non-negative number, times itself, gives this?</p>
<ul>
  <li>Perfect squares: $\sqrt{1}=1$, $\sqrt{4}=2$, $\sqrt{9}=3$, $\sqrt{16}=4$, $\sqrt{25}=5$, $\sqrt{36}=6$, $\sqrt{49}=7$, $\sqrt{64}=8$, $\sqrt{81}=9$, $\sqrt{100}=10$.</li>
  <li>A root is also a power: $\sqrt{x} = x^{1/2}$.</li>
  <li>Negative numbers have no real square root: $\sqrt{-9}$ is not a real number.</li>
</ul>

<h2>Combining powers</h2>
<ul>
  <li>Same base, multiply: $2^3 \times 2^4 = 2^{7}$.</li>
  <li>Same base, divide: $2^5 / 2^2 = 2^{3}$.</li>
  <li>Power of a power: $(2^3)^2 = 2^{6}$.</li>
</ul>

<h2>Signs and even powers</h2>
<p>$(-2)^4 = \mathbf{16}$ (even power). $(-2)^3 = -8$ (odd power). Without brackets, $-3^2 = -9$ because the power binds first.</p>
<p>Mixed example: $5^2 + 2^3 = 25 + 8 = \mathbf{33}$. And $\sqrt{100} - \sqrt{36} = 10 - 6 = \mathbf{4}$.</p>

<h2>Why it matters</h2>
<p>Distances use both. The distance from $(0, 0)$ to $(3, 4)$ is $\sqrt{3^2 + 4^2} = \sqrt{25} = \mathbf{5}$. Statistics uses both too: the variance averages squared errors, and the standard deviation is its square root. Growth rates and compound interest are powers.</p>

<h2>Try it in Python</h2>
<p>In Python, <code>**</code> means "to the power of".</p>
<pre><code>print(2 ** 3)          # 8
print(49 ** 0.5)       # 7.0, a square root
print((3**2 + 4**2) ** 0.5)   # 5.0
print(2 ** -3)         # 0.125
print((-2) ** 4)      # 16
print(5 ** 2 + 2 ** 3) # 33</code></pre>`,
  quiz: [
    { q: "What is $3^3$?", options: ["9", "6", "27", "33"], answer: 2, explain: "3 × 3 × 3 = 27." },
    { q: "What is $\\sqrt{81}$?", options: ["9", "40.5", "8", "18"], answer: 0, explain: "9 × 9 = 81." },
    { q: "What is $2^5$?", options: ["10", "25", "32", "64"], answer: 2, explain: "2 x 2 x 2 x 2 x 2 = 32." },
    { q: "What is $\\sqrt{49}$?", options: ["6", "7", "8", "24.5"], answer: 1, explain: "7 x 7 = 49, so the square root is 7." },
    { q: "What is $10^0$?", options: ["0", "1", "10", "undefined"], answer: 1, explain: "Any non-zero number to the power 0 is 1." },
    { q: "What is $5^2 + 2^3$?", options: ["33", "18", "21", "41"], answer: 0, explain: "5^2 = 25 and 2^3 = 8, so 25 + 8 = 33." },
    { q: "Which is equal to $4^3$?", options: ["$4 \\times 3$", "$4 + 4 + 4$", "$4 \\times 4 \\times 4$", "$3^4$"], answer: 2, explain: "An exponent of 3 means multiply the base by itself 3 times: 4 x 4 x 4 = 64." },
    { q: "What is $\\sqrt{100} - \\sqrt{36}$?", options: ["4", "8", "64", "2"], answer: 0, explain: "sqrt(100) = 10 and sqrt(36) = 6, so 10 - 6 = 4." },
    { q: "What is $(-2)^4$?", options: ["-16", "16", "-8", "8"], answer: 1, explain: "Multiply -2 four times: (-2)(-2)(-2)(-2) = 16. An even power makes a negative base positive." },
    { q: "If $x^2 = 25$, what are the possible values of $x$?", options: ["Only 5", "Only -5", "5 and -5", "12.5"], answer: 2, explain: "Both 5 x 5 = 25 and (-5) x (-5) = 25, so x can be 5 or -5." }
  ]
},
{
  id: "factorization",
  title: "Factors, Primes & Divisibility",
  summary: "Break a number into primes, then read off HCF, LCM and divisibility.",
  tags: ["factors", "primes", "hcf", "lcm", "divisibility", "basics"],
  body: R`
<p>A <b>factor</b> divides a number exactly, with no remainder. The factors of <b>12</b> are <b>1, 2, 3, 4, 6</b> and <b>12</b>. They come in pairs: $1\times12$, $2\times6$, $3\times4$.</p>
<p>A <b>multiple</b> of 12 is what you get when you multiply 12 by a whole number: 12, 24, 36, 48…</p>
<p>A <b>prime</b> number has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13… A number with more factors is <b>composite</b>. The number 1 is neither prime nor composite.</p>

<h2>Break a number into primes</h2>
<p>A <b>factor tree</b> splits a number into any two factors, then keeps splitting until every leaf is prime. For <b>48</b>:</p>
<ul>
  <li>$48 = 6 \times 8$</li>
  <li>$6 = 2 \times 3$ and $8 = 2 \times 2 \times 2$</li>
  <li>So $48 = 2 \times 2 \times 2 \times 2 \times 3 = \mathbf{2^4 \times 3}$</li>
</ul>
<p>Every whole number above 1 has <b>exactly one</b> prime factorization (apart from order). That is why two different trees for the same number always end at the same primes.</p>

<h2>Divisibility shortcuts</h2>
<p>You often only need to know whether a number divides another, not the full quotient. These rules save the long division:</p>
<ul>
  <li><b>2:</b> the last digit is even (0, 2, 4, 6 or 8).</li>
  <li><b>3:</b> the digits add to a multiple of 3. Example: <b>132</b> → $1+3+2 = 6$, so yes.</li>
  <li><b>4:</b> the last two digits form a number divisible by 4.</li>
  <li><b>5:</b> the last digit is 0 or 5.</li>
  <li><b>6:</b> divisible by both 2 and 3.</li>
  <li><b>9:</b> the digits add to a multiple of 9.</li>
  <li><b>10:</b> the last digit is 0.</li>
</ul>
<p>The rule for 3 works because 10 leaves remainder 1 when divided by 3, so a number and the sum of its digits share the same remainder.</p>

<h2>HCF and LCM from prime factors</h2>
<p>Write both numbers as products of primes, then read the answers off:</p>
<ul>
  <li>$24 = 2^3 \times 3$</li>
  <li>$36 = 2^2 \times 3^2$</li>
</ul>
<ul>
  <li>The <b>HCF</b> (highest common factor, also called GCD) takes the <b>smaller</b> power of each shared prime: $2^2 \times 3 = \mathbf{12}$.</li>
  <li>The <b>LCM</b> (lowest common multiple) takes the <b>larger</b> power of each prime that appears: $2^3 \times 3^2 = \mathbf{72}$.</li>
</ul>
<p>A useful check: $\mathrm{HCF}(a,b) \times \mathrm{LCM}(a,b) = a \times b$. For 24 and 36: $12 \times 72 = 864$ and $24 \times 36 = 864$.</p>

<h2>Where you use this</h2>
<ul>
  <li><b>Simplifying a fraction:</b> divide top and bottom by their HCF. $\frac{18}{24}$: HCF is 6, so it becomes $\frac{3}{4}$.</li>
  <li><b>Adding fractions:</b> rewrite over the LCM of the bottoms. $\frac{1}{6} + \frac{1}{8}$: LCM of 6 and 8 is 24, so $\frac{4}{24} + \frac{3}{24} = \frac{7}{24}$.</li>
  <li><b>Equal groups:</b> factors tell you how to split a set of rows or items into equal piles with nothing left over.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>import math
print(math.gcd(24, 36))              # 12, the HCF
print(24 * 36 // math.gcd(24, 36))   # 72, the LCM
print(math.gcd(18, 24))              # 6, used to simplify 18/24</code></pre>`,
  quiz: [
    { q: "How many factors does 12 have?", options: ["4", "5", "6", "12"], answer: 2, explain: "1, 2, 3, 4, 6 and 12, so six." },
    { q: "Which of these is prime?", options: ["9", "15", "17", "21"], answer: 2, explain: "17 has only the factors 1 and 17." },
    { q: "What is 48 as a product of primes?", options: ["$2^4 \\times 3$", "$2^3 \\times 6$", "$4 \\times 12$", "$2^2 \\times 3^2$"], answer: 0, explain: "48 = 2 × 2 × 2 × 2 × 3 = 2^4 × 3." },
    { q: "Is 132 divisible by 3?", options: ["No, it is odd", "Yes, because 1+3+2 = 6", "No, because it ends in 2", "Only if it ends in 0"], answer: 1, explain: "The digits add to 6, a multiple of 3." },
    { q: "What is the HCF of 24 and 36?", options: ["6", "12", "18", "72"], answer: 1, explain: "The largest number dividing both is 12." },
    { q: "What is the LCM of 24 and 36?", options: ["12", "48", "72", "864"], answer: 2, explain: "The smallest common multiple is 72." },
    { q: "Simplify 18/24 to lowest terms.", options: ["9/12", "3/4", "6/8", "2/3"], answer: 1, explain: "Divide both by their HCF, 6." },
    { q: "Is 145 divisible by 5?", options: ["No, it is odd", "Yes, it ends in 5", "Only if it ends in 0", "No, the digits do not add to 5"], answer: 1, explain: "A number is divisible by 5 when its last digit is 0 or 5." },
    { q: "What is 1/6 + 1/8 as a fraction over 24?", options: ["5/24", "6/24", "7/24", "8/24"], answer: 2, explain: "LCM of 6 and 8 is 24: 4/24 + 3/24 = 7/24." },
    { q: "What is the smallest prime factor of 91?", options: ["3", "5", "7", "13"], answer: 2, explain: "91 = 7 × 13, so the smallest prime factor is 7." }
  ]
},
{
  id: "irrational-numbers",
  title: "Rational & Irrational Numbers",
  summary: "Decimals that stop or repeat, and numbers that never do.",
  tags: ["rational", "irrational", "decimals", "square roots", "basics"],
  body: R`
<p>A <b>rational</b> number can be written as a fraction $\frac{a}{b}$ of two whole numbers (bottom not zero). The same value can appear as a decimal or a percent: $\frac{1}{2} = 0.5 = 50\%$.</p>
<p>When you divide the top by the bottom, the decimal either:</p>
<ul>
  <li><b>stops</b> (terminates): $\frac{1}{4} = \mathbf{0.25}$, $\frac{3}{8} = \mathbf{0.375}$</li>
  <li><b>repeats</b> forever in a block: $\frac{1}{3} = \mathbf{0.333\ldots}$, $\frac{2}{7} = 0.285714285714\ldots$</li>
</ul>
<p>Both kinds are still rational, because both came from a fraction.</p>

<h2>Which fractions stop?</h2>
<p>After reducing the fraction, the decimal <b>stops</b> exactly when the bottom has no prime factors except <b>2</b> and <b>5</b> (because we write decimals in base 10). So $\frac{3}{8}$ stops ($8 = 2^3$), but $\frac{1}{6}$ repeats (6 has a factor 3).</p>

<h2>Irrational numbers</h2>
<p>An <b>irrational</b> number cannot be written as a fraction of two whole numbers. Its decimal goes on forever with <b>no repeating block</b>.</p>
<ul>
  <li>$\sqrt{2} = 1.41421356\ldots$</li>
  <li>$\sqrt{3} = 1.7320508\ldots$</li>
  <li>$\pi = 3.14159265\ldots$</li>
</ul>
<p>Famous fact: for a whole number $n$, $\sqrt{n}$ is either a whole number (when $n$ is a perfect square) or irrational. There is no neat fraction in between. So $\sqrt{49} = 7$ is rational, but $\sqrt{20}$ is irrational.</p>

<h2>Placing a square root</h2>
<p>To locate $\sqrt{20}$ without a calculator, compare perfect squares:</p>
<ul>
  <li>$4^2 = 16$ and $5^2 = 25$</li>
  <li>$16 < 20 < 25$, so $\sqrt{20}$ lies between <b>4</b> and <b>5</b></li>
</ul>
<p>Same idea for $\sqrt{50}$: $7^2 = 49$ and $8^2 = 64$, so it sits just above 7.</p>

<h2>A long decimal is not proof</h2>
<p>Seeing many decimal places with no obvious pattern does <b>not</b> prove a number is irrational. $\frac{1}{17}$ has a repeating block of 16 digits; if you only look at the first 10 you might think there is no pattern. To call a number irrational you must prove no fraction exists, as the classic proof does for $\sqrt{2}$.</p>

<h2>Why it matters in data work</h2>
<ul>
  <li>Computers store only finitely many digits, so even a simple rational like <b>0.1</b> is stored approximately in binary. That is why $0.1 + 0.2$ can show as $0.30000000000000004$.</li>
  <li>Distances and norms often involve square roots. Knowing $\sqrt{2}$ cannot be a tidy decimal explains leftover rounding error.</li>
  <li>Between any two rationals there is another rational (take their average), and also irrationals filling the gaps. The real line is made of both.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>print(1 / 4)      # 0.25, stops
print(2 / 3)      # 0.666..., repeats (still rational)
print(20 ** 0.5)  # ~4.472..., irrational approximation
print(0.1 + 0.2)  # often 0.30000000000000004</code></pre>`,
  quiz: [
    { q: "Which of these is a rational number?", options: ["$\\sqrt{2}$", "$\\pi$", "$\\frac{3}{7}$", "A decimal that never repeats"], answer: 2, explain: "3/7 is a fraction, so it is rational." },
    { q: "The decimal 0.121212… is…", options: ["irrational", "rational", "a whole number", "not a real number"], answer: 1, explain: "It repeats the block 12, so it is a fraction (4/33)." },
    { q: "Which fraction has a terminating decimal?", options: ["$\\frac{1}{6}$", "$\\frac{1}{7}$", "$\\frac{3}{8}$", "$\\frac{2}{9}$"], answer: 2, explain: "8 = 2³, so 3/8 = 0.375 stops." },
    { q: "Which of these is irrational?", options: ["$\\sqrt{36}$", "$\\sqrt{49}$", "$\\sqrt{20}$", "$\\sqrt{100}$"], answer: 2, explain: "20 is not a perfect square, so √20 is irrational." },
    { q: "Between which two whole numbers does √50 lie?", options: ["5 and 6", "6 and 7", "7 and 8", "8 and 9"], answer: 2, explain: "7² = 49 and 8² = 64, so √50 is between 7 and 8." },
    { q: "A decimal shows 50 digits with no pattern. Is it certainly irrational?", options: ["Yes, long means irrational", "No, the repeating block may be longer", "Yes, unless it is π", "Only if it is negative"], answer: 1, explain: "A rational can have a very long repeating block." },
    { q: "What is the smallest whole number greater than √120?", options: ["10", "11", "12", "13"], answer: 1, explain: "11² = 121, so √120 is just under 11." },
    { q: "Why can a computer not store √2 exactly?", options: ["It is negative", "It needs infinitely many non-repeating digits", "Computers only store integers", "Because it is a fraction"], answer: 1, explain: "An infinite non-repeating decimal cannot fit in finite digits." },
    { q: "Which number lies between 1/3 and 1/2?", options: ["$\\frac{5}{12}$", "$\\frac{2}{5}$", "$\\frac{3}{5}$", "$\\frac{1}{4}$"], answer: 0, explain: "Their average is 5/12." },
    { q: "What is 1/4 as a decimal?", options: ["0.14", "0.25", "0.4", "2.5"], answer: 1, explain: "1 divided by 4 is 0.25." }
  ]
},
{
  id: "variables-equations",
  title: "Variables & Simple Equations",
  summary: "A letter that stands for a number, and how to find it.",
  tags: ["variables", "equations", "algebra", "basics"],
  body: R`
<p>A <b>variable</b> is a letter that stands for a number: $x$, $y$, a price, a temperature. If $x = 3$, then $2x + 1 = 2 \times 3 + 1 = \mathbf{7}$. ($2x$ means $2 \times x$.)</p>
<p>An <b>expression</b> is a recipe with no "equals" sign ($2x + 1$). An <b>equation</b> says two expressions are equal ($2x + 1 = 7$).</p>

<h2>Solving an equation</h2>
<p>To find the unknown, do the <b>same thing to both sides</b> until $x$ is alone. The balance stays true.</p>
<ul>
  <li>$x + 5 = 12$ → subtract 5 from both sides → $x = \mathbf{7}$.</li>
  <li>$3x = 21$ → divide both sides by 3 → $x = \mathbf{7}$.</li>
  <li>$x / 4 = 3$ → multiply both sides by 4 → $x = \mathbf{12}$.</li>
  <li>$2x + 4 = 10$ → subtract 4: $2x = 6$ → divide by 2: $x = \mathbf{3}$.</li>
</ul>
<p>Undo operations in reverse order: peel off + or − first, then × or ÷. Check by putting the answer back: $2 \times 3 + 4 = 10$. ✓</p>

<h2>Two variables</h2>
<p>If $a = 3$ and $b = 2$, then $a^2 - b = 9 - 2 = \mathbf{7}$. Plug in every letter before you simplify. More: if $y = 2$, then $y^2 + 1 = \mathbf{5}$; if $x = 4$, then $3x - 2 = \mathbf{10}$.</p>

<h2>Translating words into equations</h2>
<ul>
  <li>"A number plus 5 equals 12" → $x + 5 = 12$.</li>
  <li>"Three times a number is 12" → $3x = 12$.</li>
  <li>"Twice a number, plus 1, equals 9" → $2x + 1 = 9$.</li>
</ul>
<p>Write the equation first, then solve. Skipping straight to a guess makes it hard to check.</p>

<h2>Common mistakes</h2>
<ul>
  <li>Doing different things to each side (adds 5 on the left, subtracts on the right).</li>
  <li>Forgetting to undo the last operation: from $2x = 8$ you must divide, not subtract 2.</li>
  <li>Mixing up $x/4 = 3$ (multiply by 4 → 12) with $4/x = 3$ (a different equation).</li>
</ul>

<h2>Why it matters</h2>
<p>Models are equations with variables. "Price $= 3000 \times \text{size} + 50000$" lets you plug in a size and get a price. Solving for size given a budget is the same skill run backwards. Every formula you rearrange in statistics is this idea.</p>

<h2>Try it in Python</h2>
<pre><code>size = 80
price = 3000 * size + 50000
print(price)   # 290000
x = 3
print(2 * x + 1)  # 7
print(2 * 3 + 4)  # check: 10</code></pre>`,
  quiz: [
    { q: "If $x = 4$, what is $3x - 2$?", options: ["10", "12", "14", "30"], answer: 0, explain: "3 × 4 − 2 = 12 − 2 = 10." },
    { q: "Solve $x - 6 = 9$.", options: ["3", "15", "-3", "54"], answer: 1, explain: "Add 6 to both sides: x = 15." },
    { q: "If $x = 5$, what is $2x + 3$?", options: ["10", "13", "28", "11"], answer: 1, explain: "2 x 5 + 3 = 10 + 3 = 13." },
    { q: "Solve $3x = 12$.", options: ["36", "9", "4", "15"], answer: 2, explain: "Divide both sides by 3: x = 12 / 3 = 4." },
    { q: "Solve $x + 7 = 10$.", options: ["17", "3", "-3", "70"], answer: 1, explain: "Subtract 7 from both sides: x = 10 - 7 = 3." },
    { q: "If $y = 2$, what is $y^2 + 1$?", options: ["3", "5", "4", "6"], answer: 1, explain: "2^2 + 1 = 4 + 1 = 5." },
    { q: "Solve $2x + 1 = 9$.", options: ["5", "4", "8", "3"], answer: 1, explain: "Subtract 1: 2x = 8. Divide by 2: x = 4." },
    { q: "Which equation means 'a number plus 5 equals 12'?", options: ["$5x = 12$", "$x - 5 = 12$", "$x + 5 = 12$", "$x + 12 = 5$"], answer: 2, explain: "A number (x) plus 5 equals 12 is written as x + 5 = 12." },
    { q: "Solve $x / 4 = 3$.", options: ["7", "1", "12", "0.75"], answer: 2, explain: "Multiply both sides by 4: x = 3 x 4 = 12." },
    { q: "If $a = 3$ and $b = 2$, what is $a^2 - b$?", options: ["4", "7", "1", "8"], answer: 1, explain: "a^2 - b = 3^2 - 2 = 9 - 2 = 7." }
  ]
},
{
  id: "graphs-coordinates",
  title: "Graphs, Points & Slope",
  summary: "Reading a point on a grid, and measuring how steep a line is.",
  tags: ["graphs", "coordinates", "slope", "line", "basics"],
  body: R`
<p>A point $(3, 2)$ means: go <b>3 right</b> along the x-axis, then <b>2 up</b> along the y-axis. The first number is always <b>x</b>, the second is <b>y</b>. The origin $(0, 0)$ is where the axes cross.</p>
<ul>
  <li>Right of the origin: positive x. Left: negative x.</li>
  <li>Above the origin: positive y. Below: negative y.</li>
</ul>

<h2>Slope: how steep is a line?</h2>
<p>Slope = how much y changes when x goes up by 1.</p>
$$\text{slope} = \frac{\text{change in } y}{\text{change in } x} = \frac{y_2 - y_1}{x_2 - x_1}$$
<p>From $(0, 1)$ to $(2, 5)$: y changes by 4, x changes by 2, so slope $= 4 / 2 = \mathbf{2}$.</p>
<ul>
  <li><b>Positive</b> slope: the line goes up to the right.</li>
  <li><b>Negative</b> slope: it goes down to the right.</li>
  <li>Slope <b>0</b>: flat (horizontal).</li>
  <li>A vertical line has no slope (you would divide by zero).</li>
</ul>

<h2>The equation of a line</h2>
<p>$y = mx + b$: <b>m</b> is the slope, <b>b</b> is the y-intercept (where the line crosses the y-axis).</p>
<p>Example: $y = 2x + 1$. Slope 2, intercept 1. At $x = 3$, $y = 2\times 3 + 1 = \mathbf{7}$. The point $(3, 7)$ sits on the line.</p>
<p>To find the intercept of $y = -3x + 2$, set $x = 0$: $y = \mathbf{2}$. The slope −3 means the line falls as you move right.</p>

<h2>Points on a line</h2>
<p>A point sits on $y = mx + b$ when plugging its x gives its y. Is $(2, 3)$ on $y = x + 1$? Check: $2 + 1 = 3$, yes. Is $(2, 2)$ on that line? $2 + 1 = 3 \ne 2$, no.</p>
<p>Slope through $(0,0)$ and $(2,6)$: $(6-0)/(2-0) = \mathbf{3}$. Slope of $y=4x-1$ is simply <b>4</b>.</p>

<h2>Why it matters</h2>
<p>Linear regression, the first model in data science, finds the best slope and intercept for a cloud of points. Every scatter plot you read uses this coordinate language. Feature axes in a plot are just x and y with nicer names.</p>

<h2>Try it in Python</h2>
<pre><code>x1, y1 = 0, 1
x2, y2 = 2, 5
slope = (y2 - y1) / (x2 - x1)
print(slope)          # 2.0
print(2 * 3 + 1)      # y at x = 3 → 7
print(-3 * 0 + 2)     # y-intercept of y = -3x + 2
print((6 - 0) / (2 - 0))  # 3.0</code></pre>`,
  quiz: [
    { q: "Which point is 4 right and 1 up?", options: ["(1, 4)", "(4, 1)", "(4, 4)", "(-4, 1)"], answer: 1, explain: "x comes first: (4, 1)." },
    { q: "The line $y = -3x + 2$ goes…", options: ["up to the right", "down to the right", "flat", "straight up"], answer: 1, explain: "The slope is −3, which is negative." },
    { q: "What are the coordinates of the origin?", options: ["(1, 1)", "(0, 1)", "(0, 0)", "(1, 0)"], answer: 2, explain: "The origin is where the x and y axes cross, at (0, 0)." },
    { q: "In the point (2, 5), which number is the x-coordinate?", options: ["5", "2", "7", "Both"], answer: 1, explain: "Coordinates are written as (x, y), so x is 2." },
    { q: "A line with slope 0 is...", options: ["vertical", "going up", "going down", "horizontal"], answer: 3, explain: "Slope 0 means no rise as you move right, so the line is flat/horizontal." },
    { q: "In $y = 2x + 5$, what is the y-intercept?", options: ["2", "5", "7", "-5"], answer: 1, explain: "In y = mx + b, b is the y-intercept. Here b = 5." },
    { q: "What is the slope of the line through (0, 0) and (2, 6)?", options: ["2", "6", "3", "1/3"], answer: 2, explain: "Slope = rise/run = (6-0)/(2-0) = 3." },
    { q: "Which point is on the line $y = x + 1$?", options: ["(2, 2)", "(2, 3)", "(3, 2)", "(0, 0)"], answer: 1, explain: "Plug in x = 2: y = 2 + 1 = 3, so (2, 3) is on the line." },
    { q: "A positive slope means the line goes...", options: ["down to the right", "up to the right", "straight up", "flat"], answer: 1, explain: "A positive slope means y increases as x increases, so the line rises to the right." },
    { q: "What is the slope of $y = 4x - 1$?", options: ["-1", "1", "4", "-4"], answer: 2, explain: "In y = mx + b, the slope m is the number multiplying x, here 4." }
  ]
},
{
  id: "functions-basics",
  title: "Functions: Input → Output",
  summary: "A rule that turns each input into one output.",
  tags: ["functions", "input", "output", "basics"],
  body: R`
<p>A <b>function</b> is a machine: you put a number in, it follows a rule, and <b>exactly one</b> number comes out. We write $f(x) = x + 3$: "f of x is x plus 3".</p>
<ul>
  <li>$f(2) = 2 + 3 = \mathbf{5}$</li>
  <li>$f(10) = \mathbf{13}$</li>
  <li>$f(0) = 3$</li>
</ul>
<p>The letter inside the brackets is the <b>input</b> (or argument). The value that comes out is the <b>output</b>.</p>

<h2>A few common functions</h2>
<ul>
  <li>$g(x) = 2x - 1$: double, then subtract 1. $g(5) = 10 - 1 = \mathbf{9}$.</li>
  <li>$h(x) = x^2$: square it. $h(-3) = \mathbf{9}$, because $(-3) \times (-3) = 9$.</li>
  <li>$k(x) = 10 - x$: $k(4) = \mathbf{6}$.</li>
</ul>
<p>Two different inputs can share an output ($h(3) = h(-3) = 9$), but one input never produces two outputs. That one-output rule is what makes it a function.</p>

<h2>Reading a graph of a function</h2>
<p>Each x on the horizontal axis meets the curve at most once. The height of that point is $f(x)$. Vertical-line test: if a vertical line hits the graph twice, it is not a function.</p>

<h2>Domain and range (in plain words)</h2>
<ul>
  <li><b>Domain:</b> which inputs are allowed. For $f(x)=\sqrt{x}$ you need $x \ge 0$.</li>
  <li><b>Range:</b> which outputs can appear. For $h(x)=x^2$ the range is $y \ge 0$.</li>
</ul>

<h2>Composing functions</h2>
<p>Sometimes one machine feeds another. If $f(x)=x+3$ and $g(x)=2x$, then $g(f(2)) = g(5) = \mathbf{10}$. Order matters: $f(g(2)) = f(4) = 7$.</p>

<h2>Why it matters</h2>
<p>A trained model is a function: house size in, predicted price out; an email in, "spam" or "not spam" out. A neural net is many functions stacked. Calculus studies how a function's output changes when the input changes — that is the derivative.</p>

<h2>Try it in Python</h2>
<pre><code>def f(x):
    return x + 3

print(f(2))    # 5
print(f(10))   # 13

def h(x):
    return x ** 2
print(h(-3))   # 9
print(h(5))    # 25</code></pre>`,
  quiz: [
    { q: "If $f(x) = 4x$, what is $f(3)$?", options: ["7", "12", "43", "1"], answer: 1, explain: "4 × 3 = 12." },
    { q: "If $h(x) = x^2$, what is $h(-4)$?", options: ["-16", "16", "-8", "8"], answer: 1, explain: "(−4) × (−4) = 16." },
    { q: "If $f(x) = x + 5$, what is $f(2)$?", options: ["3", "7", "10", "52"], answer: 1, explain: "Replace x with 2: f(2) = 2 + 5 = 7." },
    { q: "If $g(x) = 3x$, what is $g(10)$?", options: ["13", "7", "30", "310"], answer: 2, explain: "3 x 10 = 30." },
    { q: "If $f(x) = x - 1$, what is $f(0)$?", options: ["1", "0", "-1", "10"], answer: 2, explain: "f(0) = 0 - 1 = -1." },
    { q: "A function takes an input and gives...", options: ["two outputs", "exactly one output", "no output", "only positive numbers"], answer: 1, explain: "A function assigns exactly one output to each input." },
    { q: "If $h(x) = 2x + 1$, what is $h(3)$?", options: ["5", "7", "6", "9"], answer: 1, explain: "2 x 3 + 1 = 6 + 1 = 7." },
    { q: "If $f(x) = x^2$, what is $f(5)$?", options: ["10", "7", "25", "52"], answer: 2, explain: "5^2 = 25." },
    { q: "If $f(x) = 10 - x$, what is $f(4)$?", options: ["14", "6", "-6", "40"], answer: 1, explain: "10 - 4 = 6." },
    { q: "In $f(x) = x + 2$, what is the input variable?", options: ["f", "2", "x", "+"], answer: 2, explain: "x is the input variable; the function uses it to compute the output." }
  ]
},
{
  id: "graphing-functions",
  title: "Graphing Lines & Parabolas",
  summary: "Find where a graph crosses the axes, and its highest or lowest point.",
  tags: ["graphs", "linear", "quadratic", "parabola", "vertex", "intercepts", "basics"],
  body: R`
<p>Two shapes appear again and again: a <b>straight line</b> $y = mx + b$ and a <b>parabola</b> $y = ax^2 + bx + c$, a U-shaped curve. A few special points are enough to draw either one.</p>
<figure style="margin:14px 0"><svg viewBox="0 0 340 300" role="img" aria-label="The line y = x + 2 and the parabola y = x squared minus 2x minus 8 with intercepts, lowest point and axis of symmetry" style="width:100%;max-width:460px;height:auto"><path d="M20 150H320M140 24V290" stroke="currentColor" stroke-opacity=".4" fill="none"/><path d="M170 24V290" stroke="#f5a524" stroke-dasharray="5 4" fill="none"/><path d="M20 178L25 175.7L30 173.3L35 171L40 168.7L45 166.3L50 164L55 161.7L60 159.3L65 157L70 154.7L75 152.3L80 150L85 147.7L90 145.3L95 143L100 140.7L105 138.3L110 136L115 133.7L120 131.3L125 129L130 126.7L135 124.3L140 122L145 119.7L150 117.3L155 115L160 112.7L165 110.3L170 108L175 105.7L180 103.3L185 101L190 98.7L195 96.3L200 94L205 91.7L210 89.3L215 87L220 84.7L225 82.3L230 80L235 77.7L240 75.3L245 73L250 70.7L255 68.3L260 66L265 63.7L270 61.3L275 59L280 56.7L285 54.3L290 52L295 49.7L300 47.3L305 45L310 42.7L315 40.3L320 38" stroke="#22b8a6" stroke-width="2.5" fill="none"/><path d="M50 52L54 66.7L58 80.9L62 94.6L66 107.8L70 120.4L74 132.6L78 144.3L82 155.5L86 166.2L90 176.4L94 186.2L98 195.4L102 204.1L106 212.3L110 220L114 227.2L118 233.9L122 240.2L126 245.9L130 251.1L134 255.8L138 260.1L142 263.8L146 267L150 269.8L154 272L158 273.8L162 275L166 275.8L170 276L174 275.8L178 275L182 273.8L186 272L190 269.8L194 267L198 263.8L202 260.1L206 255.8L210 251.1L214 245.9L218 240.2L222 233.9L226 227.2L230 220L234 212.3L238 204.1L242 195.4L246 186.2L250 176.4L254 166.2L258 155.5L262 144.3L266 132.6L270 120.4L274 107.8L278 94.6L282 80.9L286 66.7L290 52" stroke="#4a90ff" stroke-width="2.5" fill="none"/><circle cx="80" cy="150" r="4" fill="currentColor"/><text x="72" y="142" text-anchor="end" font-size="12" fill="currentColor">(−2, 0)</text><circle cx="260" cy="150" r="4" fill="currentColor"/><text x="268" y="164" text-anchor="start" font-size="12" fill="currentColor">(4, 0)</text><circle cx="140" cy="262" r="4" fill="currentColor"/><text x="132" y="266" text-anchor="end" font-size="12" fill="currentColor">(0, −8)</text><circle cx="170" cy="276" r="4" fill="currentColor"/><text x="178" y="290" text-anchor="start" font-size="12" fill="currentColor">lowest (1, −9)</text><circle cx="140" cy="122" r="4" fill="currentColor"/><text x="132" y="116" text-anchor="end" font-size="12" fill="currentColor">(0, 2)</text><text x="176" y="34" font-size="12" fill="#f5a524">x = 1</text><text x="260" y="43.6" font-size="12" fill="#22b8a6">y = x + 2</text></svg><figcaption>A line (green) and a parabola, y = x² − 2x − 8 (blue). The dashed line is the axis of symmetry.</figcaption></figure>
<h2>Intercepts: where the graph crosses the axes</h2>
<ul>
  <li><b>y-intercept:</b> put $x = 0$. For a line it is $b$, for a parabola it is $c$.</li>
  <li><b>x-intercept:</b> put $y = 0$ and solve for $x$.</li>
</ul>

<h2>The vertex: lowest or highest point</h2>
<p>The turning point of a parabola is its <b>vertex</b>.</p>
$$x = -\frac{b}{2a}$$
<p>Put that $x$ back into the equation to get $y$. If $a > 0$ the parabola opens up and the vertex is a <b>minimum</b>. If $a < 0$ it opens down and the vertex is a <b>maximum</b>. The vertical line through the vertex is the <b>axis of symmetry</b>: the two halves are mirror images.</p>

<h2>How many x-intercepts?</h2>
<p>Look at $b^2 - 4ac$, called the <b>discriminant</b>: positive means two, zero means one, negative means none.</p>

<h2>Line or parabola?</h2>
<table>
  <tr><th>Feature</th><th>Line</th><th>Parabola</th></tr>
  <tr><td>Shape</td><td>straight</td><td>U or upside-down U</td></tr>
  <tr><td>y-intercept</td><td>one, at $b$</td><td>one, at $c$</td></tr>
  <tr><td>x-intercepts</td><td>one, if the slope is not 0</td><td>0, 1 or 2</td></tr>
  <tr><td>Highest or lowest point</td><td>none</td><td>the vertex</td></tr>
</table>

<h2>Worked example: $y = x^2 - 2x - 8$</h2>
<ol>
  <li><b>y-intercept:</b> at $x = 0$, $y = -8$.</li>
  <li><b>Vertex:</b> $x = -(-2) / 2 = 1$, then $y = 1 - 2 - 8 = -9$. Since $a = 1 > 0$, it is a minimum.</li>
  <li><b>x-intercepts:</b> $x^2 - 2x - 8 = (x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$.</li>
  <li><b>Sketch:</b> mark the points, then draw a smooth U that is symmetric around $x = 1$.</li>
</ol>

<h2>Why it matters</h2>
<p>Training a model often means finding the lowest point of an error curve. For one number and squared error, that curve is a parabola.</p>

<h2>Try it in Python</h2>
<pre><code>a, b, c = 1, -2, -8
x = -b / (2 * a)
print(x, a * x**2 + b * x + c)   # 1.0 -9.0
d = b**2 - 4 * a * c
print((-b - d**0.5) / (2 * a), (-b + d**0.5) / (2 * a))   # -2.0 4.0</code></pre>`,
  quiz: [
    { q: "What is the y-intercept of $y = 5x + 3$?", options: ["5", "3", "8", "−3"], answer: 1, explain: "At x = 0, y = 3." },
    { q: "Where does $y = x - 4$ cross the x-axis?", options: ["x = −4", "x = 0", "x = 4", "x = 1"], answer: 2, explain: "Set y = 0: x − 4 = 0, so x = 4." },
    { q: "The graph of $y = x^2$ is a...", options: ["line", "parabola", "circle", "single point"], answer: 1, explain: "A squared term gives a parabola." },
    { q: "Which parabola opens downward?", options: ["$y = x^2 - 9$", "$y = 2x^2$", "$y = -x^2 + 4$", "$y = x^2 + x$"], answer: 2, explain: "The number in front of x² is negative." },
    { q: "What is the y-intercept of $y = 2x^2 - 3x + 7$?", options: ["2", "−3", "7", "0"], answer: 2, explain: "At x = 0 only the 7 is left." },
    { q: "What is the axis of symmetry of $y = x^2 - 4x$?", options: ["x = −2", "x = 2", "x = 4", "y = 2"], answer: 1, explain: "x = −b / (2a) = 4 / 2 = 2." },
    { q: "If $a > 0$, the vertex is a...", options: ["maximum", "minimum", "y-intercept", "x-intercept"], answer: 1, explain: "The parabola opens up, so the vertex is the lowest point." },
    { q: "The discriminant is negative. How many x-intercepts are there?", options: ["0", "1", "2", "3"], answer: 0, explain: "The parabola never reaches the x-axis." },
    { q: "What are the x-intercepts of $y = (x - 1)(x - 5)$?", options: ["−1 and −5", "1 and 5", "0 and 5", "1 and −5"], answer: 1, explain: "Each bracket is zero at one of them: x = 1 or x = 5." },
    { q: "Which graph has no highest and no lowest point?", options: ["$y = x^2$", "$y = -x^2$", "$y = 3x + 1$", "$y = x^2 - 1$"], answer: 2, explain: "A line with a slope keeps rising or falling forever." }
  ]
},
{
  id: "sums-averages",
  title: "Sums & Averages",
  summary: "Adding up a list, and the Σ symbol you will see everywhere.",
  tags: ["sum", "sigma", "average", "mean", "basics"],
  body: R`
<p>The <b>average</b> (or <b>mean</b>) of a list: add everything up, then divide by how many there are.</p>
<p>Scores <b>4, 8, 6</b>: sum = 18, count = 3, average = $18 / 3 = \mathbf{6}$.</p>
<p>If every value is the same, the average is that value. The average of 5, 5, 5, 5 is <b>5</b>.</p>

<h2>The Σ symbol</h2>
<p>Σ (the Greek letter sigma) just means <b>add them all up</b>. If $x_1 = 4$, $x_2 = 8$, $x_3 = 6$:</p>
$$\sum_{i=1}^{3} x_i = x_1 + x_2 + x_3 = \mathbf{18}$$
<p>The small $i$ counts from 1 to 3. Useful variants:</p>
<ul>
  <li>$\sum_{i=1}^{3} i = 1 + 2 + 3 = 6$</li>
  <li>$\sum_{i=1}^{4} 1 = 1+1+1+1 = 4$ (add 1 four times)</li>
  <li>$\sum_{i=1}^{3} 2i = 2 + 4 + 6 = 12$</li>
</ul>
<p>The mean formula</p>
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$
<p>says exactly what you already do: add up the $n$ values and divide by $n$. $\bar{x}$ ("x bar") is the usual name for the mean. Rearranged: if the average of 3 numbers is 10, their sum is $10 \times 3 = \mathbf{30}$.</p>

<h2>Weighted averages</h2>
<p>Sometimes some items count more. A course where the exam is 70% and homework 30%: if exam = 80 and homework = 90, the weighted mean is $0.7\times 80 + 0.3\times 90 = \mathbf{83}$.</p>

<h2>Sum vs average</h2>
<ul>
  <li>Sum of 3, 5, 7 = <b>15</b>.</li>
  <li>Average of 2, 4, 9 = <b>5</b>.</li>
  <li>Average of 10 and 20 = <b>15</b>.</li>
  <li>$\sum_{i=1}^{3} 2i = 2+4+6 = \mathbf{12}$.</li>
</ul>

<h2>Why it matters</h2>
<p>Almost every statistic starts with a sum: means, totals, totals of squared errors. Learning to read Σ once unlocks the formulas that follow in probability and machine learning. Batch losses in training are averages of many per-example losses.</p>

<h2>Try it in Python</h2>
<pre><code>scores = [4, 8, 6]
total = sum(scores)
print(total)                 # 18
print(total / len(scores))   # 6.0, the average
print(sum(range(1, 4)))      # 1+2+3 = 6
print(0.7 * 80 + 0.3 * 90)   # 83.0 weighted</code></pre>`,
  quiz: [
    { q: "What is the average of 2, 4 and 9?", options: ["5", "15", "4", "3"], answer: 0, explain: "2 + 4 + 9 = 15, and 15 ÷ 3 = 5." },
    { q: "$\\sum_{i=1}^{3} i$ means…", options: ["1 × 2 × 3", "1 + 2 + 3", "3", "i + i + i"], answer: 1, explain: "Add i for i = 1, 2, 3: 1 + 2 + 3 = 6." },
    { q: "What is the average of 10 and 20?", options: ["10", "15", "20", "30"], answer: 1, explain: "(10 + 20) / 2 = 15." },
    { q: "What is $\\sum_{i=1}^{4} 1$?", options: ["1", "4", "10", "0"], answer: 1, explain: "You add 1 four times: 1 + 1 + 1 + 1 = 4." },
    { q: "What is the sum of 3, 5, and 7?", options: ["5", "15", "105", "8"], answer: 1, explain: "3 + 5 + 7 = 15." },
    { q: "The average of 2, 3, 4, 5, 6 is...", options: ["3", "4", "5", "20"], answer: 1, explain: "Sum is 20, count is 5, average is 20 / 5 = 4." },
    { q: "What does $\\sum$ mean?", options: ["Multiply", "Subtract", "Add up", "Divide"], answer: 2, explain: "Sigma (Σ) is the symbol for summation, meaning add up." },
    { q: "What is $\\sum_{i=1}^{3} 2i$?", options: ["6", "12", "8", "10"], answer: 1, explain: "Plug in i=1,2,3: 2 + 4 + 6 = 12." },
    { q: "If the average of 3 numbers is 10, what is their sum?", options: ["10", "13", "30", "3.33"], answer: 2, explain: "Average = sum / count, so sum = average x count = 10 x 3 = 30." },
    { q: "What is the average of 5, 5, 5, 5?", options: ["4", "5", "20", "0"], answer: 1, explain: "All values are 5, so the average is 5." }
  ]
}
  ]
});
})();
