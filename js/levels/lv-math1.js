// Beginner -> Advanced -> Expert explanations: math foundations (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

const LINE = `<svg class="lv-line" viewBox="0 0 440 86" role="img" aria-label="Number line from -4 to 4. From 2, five steps left land on -3.">
  <line x1="28" y1="36" x2="412" y2="36" stroke="currentColor" stroke-width="2"/>
  <polygon points="412,36 402,31 402,41" fill="currentColor"/>
  ${[-4,-3,-2,-1,0,1,2,3,4].map(n => {
    const x = 36 + (n + 4) * 46;
    const hot = n === 2 || n === -3;
    return `<line x1="${x}" y1="30" x2="${x}" y2="42" stroke="currentColor" stroke-width="${hot ? 3 : 1.5}"/>
      <text x="${x}" y="62" text-anchor="middle" fill="currentColor" font-size="13" font-weight="${hot ? 700 : 500}">${n}</text>`;
  }).join("")}
  <circle cx="${36 + 6 * 46}" cy="36" r="5" fill="#4a90ff"/>
  <circle cx="${36 + 1 * 46}" cy="36" r="5" fill="#f56565"/>
</svg>`;

LV("arithmetic", {
  page: R`
    <section class="lvp-sec lvp-hero">
      <h2>Which calculation comes first?</h2>
      <p>Every formula in data science is built from + − × ÷ and powers. The only trick is the order. Type any expression into the solver and walk through it one operation at a time.</p>
      <ol class="lvp-ladder">
        <li><b>( )</b><span><b>Brackets</b> first, innermost first</span></li>
        <li><b>x²</b><span><b>Powers</b>, like <code>3^2</code></span></li>
        <li><b>−x</b><span><b>A minus sign</b> in front of a number</span></li>
        <li><b>× ÷</b><span><b>Multiply and divide</b>, left to right</span></li>
        <li><b>+ −</b><span><b>Add and subtract</b>, left to right</span></li>
      </ol>
      <div class="lvw" data-lvw="solver"></div>
    </section>
    <section class="lvp-sec">
      <h2>Your turn: which goes first?</h2>
      <p>Choosing the first move is the whole skill; the arithmetic after it is small. Click a sign in the line. A wrong click tells you what it is waiting for.</p>
      <div class="lvw" data-lvw="pickop"></div>
    </section>
    <section class="lvp-sec">
      <h2>Why × goes before +</h2>
      <p>The order matches how real totals work. You order 3 drinks at 4 dollars each and pay a delivery fee of 2 dollars. The bill is 2 + 3 × 4: each square below is one dollar.</p>
      <div class="lvw" data-lvw="bill"></div>
    </section>
    <section class="lvp-sec">
      <h2>Adding a negative is walking left</h2>
      <p>Start somewhere on the line, then walk. A positive number walks right, a negative one walks left. Think of money: adding a debt of 4 leaves you 4 poorer, and cancelling that debt leaves you 4 richer. So subtracting a negative walks right.</p>
      <div class="lvw" data-lvw="numline"></div>
    </section>
    <section class="lvp-sec">
      <h2>Multiplying: count the minus signs</h2>
      <p>Work out the size first, then the sign. An even number of minus signs gives plus, an odd number gives minus. Division follows the same rule.</p>
      <div class="lvw" data-lvw="signs"></div>
      <p>Try <button type="button" class="lvw-chip" data-lvw-expr="(−2) × (−3) × (−1)">(−2) × (−3) × (−1)</button> in the solver: three minus signs, so the answer is negative.</p>
      <h3>Why do two minus signs make a plus?</h3>
      <p>Follow the pattern. Each line multiplies −2 by one less, and the answer goes up by 2 every time. After 0 it has to keep going up, to +2.</p>
      <ol class="lvp-pattern"><li>2 × (−2) = −4</li><li>1 × (−2) = −2</li><li>0 × (−2) = 0</li><li class="on">(−1) × (−2) = +2</li><li class="on">(−2) × (−2) = +4</li></ol>
    </section>
    <section class="lvp-sec">
      <h2>Four traps that catch almost everyone</h2>
      <div class="lvw" data-lvw="traps"></div>
      <p>Python agrees: <code>-3**2</code> is <code>-9</code>.</p>
    </section>
    <section class="lvp-sec">
      <h2>Where you will meet this: a fraction bar hides brackets</h2>
      <p>Formulas in statistics are full of fraction bars. Finish the top, finish the bottom, then divide. An average works this way: (4 + 8 + 9) ÷ 3 = 7. So does the z-score, which says how far a value is from the average, counted in typical distances (the standard deviation).</p>
      <div class="lvw" data-lvw="zscore"></div>
      <p>On paper the bar does the grouping. In code you have to type the brackets yourself.</p>
    </section>
    <section class="lvp-sec">
      <h2>Practice that never runs out</h2>
      <div class="lvw" data-lvw="practice"></div>
    </section>
    <section class="lvp-sec">
      <h2>Keep these four</h2>
      <ol class="lvp-recap">
        <li>Brackets, powers, minus sign, × ÷, then + −.</li>
        <li>Same rung means left to right. × does not beat ÷, and + does not beat −.</li>
        <li>An even number of minus signs multiplies to plus, an odd number to minus.</li>
        <li>A fraction bar hides brackets. Type them in code.</li>
      </ol>
    </section>`,
  b: { h: "Numbers, signs and the order of work", steps: [
    { h: "The four moves", t: R`
      <ul>
        <li><b>Add (+)</b> puts amounts together: $3 + 4 = 7$.</li>
        <li><b>Subtract (−)</b> takes an amount away, or finds the gap: $9 - 4 = 5$.</li>
        <li><b>Multiply (×)</b> is repeated adding: $3 \times 4$ means four threes, $3+3+3+3 = 12$.</li>
        <li><b>Divide (÷)</b> shares into equal groups: $12 \div 4 = 3$.</li>
      </ul>`,
      q: C("What does $3 \\times 4$ mean?", ["3 plus 4", "Four threes added together", "3 to the power 4", "3 divided by 4"], 1, "Multiply is repeated adding: four 3s make 12.", "Which move repeats an amount?") },
    { h: "Negative numbers on a line", t: R`
      <p>Zero sits in the middle. Numbers to the right are positive, numbers to the left are negative. Adding moves you right. Subtracting moves you left.</p>
      ${LINE}
      <p>The blue dot is $2$. The coral dot is $-3$. Start at $2$ and subtract $5$: five steps left, past zero, land on $-3$.</p>
      <div class="lvw" data-lvw="numline"></div>`,
      q: N("What is $2 - 5$?", -3, "Five steps left from 2 land on −3.", "Move left on the line.") },
    { h: "One order for every line", t: R`
      <p>$2 + 3 \times 4$ is $20$ if you go left to right, and $14$ if you multiply first. One line needs one answer, so everyone uses the same ladder. Do the highest rung that still has work:</p>
      <ol class="lv-ladder"><li><b>Brackets</b></li><li><b>Powers and roots</b></li><li><b>Multiply and divide</b>, left to right</li><li><b>Add and subtract</b>, left to right</li></ol>
      <p>Multiplication is repeated addition, so it sits on a higher rung. That is why $2 + 3 \times 4$ reads as "two plus three fours".</p>
      <h4 class="lvw-h">Try it: watch one operation at a time</h4>
      <div class="lvw" data-lvw="solver"></div>`,
      q: C("In $2 + 3 \\times 4$, which operation runs first?", ["Add $2 + 3$", "Multiply $3 \\times 4$", "Go strictly left to right", "There is no agreed order"], 1, "Multiply is above add on the ladder, so $3 \\times 4 = 12$, then $2 + 12 = 14$.", "Which rung is higher?") },
    { h: "A line with no brackets", t: R`
      <div class="lv-ex"><b>Worked: $10 - 4 \times 2 + 6 \div 3$</b>
        <ol class="lv-calc"><li>Multiply and divide first: $4 \times 2 = 8$ and $6 \div 3 = 2$.</li><li>The line is now $10 - 8 + 2$.</li><li>Add and subtract share a rung, so go left to right: $10 - 8 = 2$, then $2 + 2 = 4$.</li></ol>
        <p><b>Answer: 4.</b></p></div>
      <p>Now mark the first move on a new line. Do not compute the whole answer yet.</p>`,
      q: C("In $8 + 6 \\div 2 - 1$, which operation runs first?", ["$8 + 6$", "$6 \\div 2$", "$2 - 1$", "Left to right, so $8 + 6$"], 1, "Divide sits above add and subtract, so $6 \\div 2$ runs first. The line becomes $8 + 3 - 1 = 10$.", "Look for the highest rung.") },
    { h: "Brackets change the story", t: R`
      <div class="lv-ex"><b>Worked: $(7 + 3) \times 2 - 4$</b>
        <ol class="lv-calc"><li>Brackets first: $7 + 3 = 10$.</li><li>The line is $10 \times 2 - 4$.</li><li>Multiply: $20$. Then subtract: $16$.</li></ol>
        <p>Without the brackets, $7 + 3 \times 2 - 4$ is $9$. The brackets moved the addition above the multiply.</p></div>`,
      q: N("What is $(5 + 1) \\times 3 - 2$?", 16, "Bracket: 5 + 1 = 6. Multiply: 6 × 3 = 18. Subtract: 18 − 2 = 16.", "Brackets, then multiply, then subtract.") },
    { h: "Practice that never runs out", t: R`
      <p>Pick a level and keep going. A wrong answer gives a hint; a second miss shows every step. Filled dots are answers right the first time.</p>
      <div class="lvw" data-lvw="practice"></div>`,
      q: N("What is $15 - 3 \\times 2 + 1$?", 10, "Multiply first: 3 × 2 = 6. Then 15 − 6 + 1 = 10, left to right.", "Multiply, then go left to right.") }
  ] },
  a: { h: "Sign rules, powers and why the order exists", steps: [
    { h: "Sign rules", t: R`
      <p>Think of a minus sign as a flip. Two flips cancel.</p>
      <table class="lv-grid"><tr><th>Operation</th><th>Result</th><th>Example</th></tr>
        <tr><td>same signs</td><td>positive</td><td>$(-3)\times(-4)=12$</td></tr>
        <tr><td>different signs</td><td>negative</td><td>$(-3)\times 4=-12$</td></tr>
        <tr><td>divide</td><td>same rule</td><td>$-12\div(-3)=4$</td></tr></table>
      <div class="lvw" data-lvw="signs"></div>`,
      q: N("What is $(-3) \\times 4$?", -12, "Different signs give a negative product: −12.", "One flip, so the result is negative.") },
    { h: "A minus in front of a power", t: R`
      <p>A power binds tighter than a minus sign written in front of it. $-3^2$ means $-(3^2) = -9$. With brackets, $(-3)^2 = (-3)\times(-3) = 9$. The brackets are the whole difference.</p>`,
      q: C("What is $-3^2$, when the minus is not inside brackets?", ["$9$", "$-9$", "$6$", "$-6$"], 1, "Square first: $3^2 = 9$. The minus flips it to $-9$. The value $(-3)^2$ is the other one, $9$.", "The power runs before the sign in front.") },
    { h: "Equal rungs go left to right", t: R`
      <p>Multiply and divide share a rung, so you do not "do multiply before divide". $24 \div 4 \times 2$ is $6 \times 2 = 12$, not $24 \div 8 = 3$.</p>
      <p>Add and subtract share a rung too. $10 - 3 + 2 = 9$, not $5$.</p>`,
      q: N("What is $24 \\div 4 \\times 2$?", 12, "Same rung, left to right: 24 ÷ 4 = 6, then 6 × 2 = 12.", "Do not multiply 4 × 2 first.") },
    { h: "Nested brackets", t: R`
      <div class="lv-ex"><b>Worked: $3 + 2 \times (4 + 3^2) - 10 \div 5$</b>
        <ol class="lv-calc"><li>Inside the bracket, power first: $3^2 = 9$, then $4 + 9 = 13$.</li><li>The line is $3 + 2 \times 13 - 10 \div 5$.</li><li>Multiply and divide: $26$ and $2$. The line is $3 + 26 - 2$.</li><li>Left to right: $27$.</li></ol></div>`,
      q: N("What is $4 + (2 + 3)^2$?", 29, "Bracket: 2 + 3 = 5. Power: 5² = 25. Add: 4 + 25 = 29.", "Finish the bracket, then the power, then the add.") },
    { h: "A fraction bar is a hidden bracket", t: R`
      <p>In $\dfrac{6+2}{4-2}$ the top and the bottom are each finished first: $\dfrac{8}{2} = 4$. In a calculator or in code, write <code>(6+2)/(4-2)</code>. Without those brackets, <code>6+2/4-2</code> is a different line.</p>`,
      q: N("What is $(6 + 2) / (4 - 2)$?", 4, "Top: 8. Bottom: 2. 8 ÷ 2 = 4.", "Work out each side of the bar before you divide.") },
    { h: "Four traps that catch almost everyone", t: R`
      <p>Each card shows the common wrong answer (struck out) and the right one. Press <b>Step through it</b> to watch the line shrink.</p>
      <div class="lvw" data-lvw="traps"></div>`,
      q: N("What is $10 - 4 + 2$?", 8, "Same rung, left to right: 10 − 4 = 6, then 6 + 2 = 8.", "Do not add first.") }
  ] },
  e: { h: "Properties, integer division and floating-point reality", steps: [
    { h: "The laws, and a fast product", t: R`
      <ul>
        <li><b>Commutative:</b> $a+b=b+a$ and $ab=ba$.</li>
        <li><b>Associative:</b> $(a+b)+c=a+(b+c)$, and the same for multiplication.</li>
        <li><b>Distributive:</b> $a(b+c)=ab+ac$.</li>
      </ul>
      <p>Subtraction and division have none of these. Rewrite $a-b$ as $a+(-b)$ and $a\div b$ as $a\times\frac{1}{b}$ when you need the laws back.</p>
      <div class="lv-ex"><b>$7 \times 98$ in your head</b>
        <ol class="lv-calc"><li>$98 = 100 - 2$.</li><li>Distribute: $7(100-2) = 700 - 14$.</li><li>$686$.</li></ol></div>`,
      q: N("Using $99 = 100 - 1$, what is $6 \\times 99$?", 594, "6 × 100 − 6 × 1 = 600 − 6 = 594.", "Distribute 6 over (100 − 1).") },
    { h: "Why negative times negative is positive", t: R`
      <p>It is forced by the distributive law, not chosen as a slogan. $-1 + 1 = 0$, so $(-1)\times\big(1 + (-1)\big) = 0$. Distribute: $(-1)(1) + (-1)(-1) = -1 + (-1)(-1)$. For the total to be $0$, the missing piece is $+1$. So $(-1)(-1) = 1$.</p>`,
      q: C("Why is $(-1)\\times(-1) = 1$?", ["We agreed it as a convention", "It follows from the distributive law", "Two minus signs always look like a plus", "It is only true for whole numbers"], 1, "Distributing $(-1)$ over $1 + (-1)$ forces the product to be $+1$, or the total would not be zero.", "Which law pins the result down?") },
    { h: "Integer division in Python", t: R`
      <p>Every integer division is $\text{dividend} = \text{divisor}\times\text{quotient} + \text{remainder}$. For example $17 = 5\cdot 3 + 2$, so <code>divmod(17, 5)</code> is <code>(3, 2)</code>.</p>
      <p>Python <b>floors</b> the quotient. <code>-17 // 5</code> is $-4$, and <code>-17 % 5</code> is $3$, because $-17 = 5\cdot(-4) + 3$. Some other languages chop toward zero and give $-3$ and $-2$. Same formula, different rounding. Check the language.</p>`,
      q: N("In Python, what is $-17 // 5$?", -4, "−17 ÷ 5 = −3.4, and floor division rounds toward minus infinity, so −4.", "Round down, not toward zero.") },
    { h: "Powers in code", t: R`
      <p>In Python <code>**</code> is the power, and it groups from the right: <code>2**3**2</code> means <code>2**(3**2)</code> $= 2^9 = 512$, not $64$.</p>
      <p><code>-3**2</code> is $-9$, the same rule as on paper: the power runs before the minus in front.</p>`,
      q: N("In Python, what is $2 ** 3 ** 2$?", 512, "Right to left: 3 ** 2 = 9, then 2 ** 9 = 512.", "The right-hand power runs first.") },
    { h: "Why 0.1 + 0.2 is not 0.3", t: R`
      <p>$0.1$ has no exact binary form, so <code>0.1 + 0.2</code> prints <code>0.30000000000000004</code>. Compare floats with a tolerance, such as <code>abs(a - b) &lt; 1e-9</code>. Count money in whole cents so the error never appears.</p>`,
      q: C("Why is <code>0.1 + 0.2</code> not exactly <code>0.3</code> in Python?", ["Python cannot add", "0.1 has no exact binary form", "The + operator is broken", "Decimals are not allowed"], 1, "Most decimal fractions are infinite in binary, so the stored value is the nearest approximation.", "Think about how the computer stores the fraction.") }
  ] }
});

LV("fractions-percent", {
  b: { h: "Parts of a whole", t: R`
    <p>A fraction $\frac{a}{b}$ says: cut a whole into $b$ equal parts and take $a$ of them. A <b>decimal</b> and a <b>percent</b> are just other names for the same amount.</p>
    <table class="lv-tab"><tr><td>Fraction</td><td>Decimal</td><td>Percent</td></tr><tr><td>1/2</td><td>0.5</td><td>50%</td></tr><tr><td>1/4</td><td>0.25</td><td>25%</td></tr><tr><td>3/4</td><td>0.75</td><td>75%</td></tr></table>
    <p><b>Percent</b> means "out of 100". To find 20% of 50, work out $0.20\times 50=10$.</p>`,
    q: N("What is 20% of 50?", 10, "20% = 0.20, and 0.20 × 50 = 10.", "Turn the percent into a decimal first.") },
  a: { h: "Operations with fractions, increases and decreases", t: R`
    <ul><li><b>Add or subtract</b> only after a common denominator: $\frac13+\frac14=\frac{4}{12}+\frac{3}{12}=\frac7{12}$.</li>
    <li><b>Multiply</b> top by top and bottom by bottom: $\frac23\cdot\frac45=\frac8{15}$.</li>
    <li><b>Divide</b> by multiplying by the flipped fraction.</li></ul>
    <p><b>Percent change</b> $=\dfrac{\text{new}-\text{old}}{\text{old}}\times100\%$. Price 80 → 100 is a $25\%$ rise. Going back from 100 to 80 is only a $20\%$ fall, because the base changed. Percent changes never "undo" each other directly.</p>
    <p><b>Multiplier trick:</b> a 15% rise multiplies by $1.15$; a 15% fall multiplies by $0.85$. Two steps multiply: $1.15\times0.85=0.9775$, so a rise then a fall of 15% leaves you 2.25% lower.</p>`,
    q: N("A price rises from 80 to 100. By what percent did it rise?", 25, "(100 − 80) ÷ 80 = 0.25 = 25%.", "Divide the change by the OLD value.") },
  e: { h: "Percentage points, compounding and base-rate thinking", t: R`
    <p><b>Percent versus percentage points.</b> If a click rate goes from 4% to 5%, it rose by <i>1 percentage point</i> and by <i>25 percent</i>. Reports that mix the two mislead readers. Always say which one you mean.</p>
    <p><b>Compounding.</b> Growth by $r$ per period for $n$ periods multiplies by $(1+r)^n$. At 5% a year, money doubles in about $\ln 2/\ln 1.05\approx14.2$ years. The "rule of 72" ($72/\text{rate}$) is a quick mental version.</p>
    <p><b>Averaging percentages.</b> The mean of 10% and 30% is not automatically 20% overall. Weight each percent by the size of its group: 10% of 900 people and 30% of 100 people gives $(90+30)/1000=12\%$.</p>
    <p><b>Base rates.</b> "A test is 90% accurate" tells little until you know how common the thing is. This is the doorway to Bayes' theorem: a rare event gives mostly false alarms even from a good test.</p>`,
    q: N("10% of 900 people and 30% of 100 people have a trait. What percent of all 1000 people have it?", 12, "90 + 30 = 120 out of 1000 = 12%.", "Add the counts, then divide by the total.") }
});

LV("powers-roots", {
  b: { h: "Repeated multiplication and its undo button", t: R`
    <p>A power is repeated multiplication: $2^5=2\cdot2\cdot2\cdot2\cdot2=32$. The small number (the <b>exponent</b>) says how many times to use the big number (the <b>base</b>).</p>
    <p>A square root undoes squaring: $\sqrt{49}=7$ because $7^2=49$.</p>
    <p>Handy facts: any number to the power 1 is itself, and anything (except 0) to the power 0 is 1.</p>`,
    q: N("What is 2⁵?", 32, "2 × 2 × 2 × 2 × 2 = 32.", "Multiply five 2s.") },
  a: { h: "Exponent rules and roots as powers", t: R`
    <ul><li>Same base, multiply: $a^m\cdot a^n=a^{m+n}$.</li><li>Same base, divide: $a^m/a^n=a^{m-n}$.</li><li>Power of a power: $(a^m)^n=a^{mn}$.</li><li>Negative exponent: $a^{-n}=1/a^n$.</li></ul>
    <p>A root is a fractional power: $\sqrt{a}=a^{1/2}$, $\sqrt[3]{a}=a^{1/3}$. So $8^{2/3}=(\sqrt[3]{8})^2=4$.</p>
    <p><b>Trap:</b> $(a+b)^2\neq a^2+b^2$. It is $a^2+2ab+b^2$. And $\sqrt{a+b}\neq\sqrt a+\sqrt b$.</p>
    <p><b>Scientific notation</b> writes a number as $m\times10^k$ with $1\le m<10$. Multiplying two such numbers adds the exponents.</p>`,
    q: N("What is 8^(2/3)?", 4, "Cube root of 8 is 2, and 2² = 4.", "Take the cube root first.") },
  e: { h: "Why a⁰ = 1, irrational roots and growth rates", t: R`
    <p><b>Why $a^0=1$.</b> The rule $a^m/a^n=a^{m-n}$ with $m=n$ gives $a^n/a^n=a^0$, and anything divided by itself is 1. The definition is forced by consistency.</p>
    <p><b>Irrational roots.</b> $\sqrt2$ cannot be written as a fraction. Proof sketch: if $\sqrt2=p/q$ in lowest terms, then $p^2=2q^2$, so $p$ is even, so $q$ is even too, which contradicts "lowest terms".</p>
    <p><b>Real exponents.</b> $2^{\sqrt2}$ is defined as the limit of $2^{r}$ for rational $r$ approaching $\sqrt2$, or via $e^{x\ln2}$. This is why exponentials are smooth curves, not dotted lines.</p>
    <p><b>Why it matters in data work.</b> Exponentials grow faster than any polynomial, which is why compound growth, viral spread and overfitted models can surprise you. Taking logs turns multiplication into addition, which is the trick behind log-scales and log-likelihoods.</p>`,
    q: C("What does a⁰ equal for any non-zero a?", ["0", "1", "a", "undefined"], 1, "a^n / a^n = a^0 and anything divided by itself is 1.") }
});

LV("variables-equations", {
  b: { h: "A letter for a number you do not know yet", t: R`
    <p>A <b>variable</b> is a letter standing in for a number. An <b>equation</b> says two sides are equal. To solve it, do the same thing to both sides until the letter is alone.</p>
    <p><b>Example.</b> $x+5=12$. Subtract 5 from both sides: $x=7$.</p>
    <p><b>Example.</b> $3x=21$. Divide both sides by 3: $x=7$.</p>
    <p>Think of a balanced scale: whatever you add or remove on one side, do on the other.</p>`,
    q: N("Solve 3x = 21.", 7, "Divide both sides by 3.", "Undo the multiplication.") },
  a: { h: "Multi-step equations, formulas and inequalities", t: R`
    <p><b>Plan:</b> (1) expand brackets, (2) collect the letters on one side, (3) isolate with inverse operations.</p>
    <p>$2(x-3)+4=x+9$ → $2x-6+4=x+9$ → $2x-2=x+9$ → $x=11$.</p>
    <p><b>Rearranging formulas</b> is the same skill with more letters: from $d=vt$ get $t=d/v$.</p>
    <p><b>Inequalities</b> work the same way with one extra rule: multiplying or dividing by a <i>negative</i> flips the sign. $-2x<6$ gives $x>-3$.</p>
    <p><b>Check by substituting</b> your answer back. It takes five seconds and catches most slips.</p>`,
    q: N("Solve 2(x − 3) + 4 = x + 9.", 11, "2x − 2 = x + 9, so x = 11.", "Expand the bracket first.") },
  e: { h: "Structure of solutions: none, one or infinitely many", t: R`
    <p>A linear equation $ax=b$ has exactly one solution if $a\neq0$. If $a=0$ and $b\neq0$ it has none; if $a=0$ and $b=0$ every number works. Whenever you cancel the variable and get a true statement like $5=5$, expect infinitely many solutions; a false one like $5=7$ means none.</p>
    <p><b>Systems.</b> Two lines meet at one point, are parallel (no solution), or coincide (infinitely many). Linear algebra later generalises this to matrices and rank.</p>
    <p><b>Extraneous solutions.</b> Squaring both sides can add solutions that do not fit the original: $\sqrt{x}=x-2$ gives $x=4$ and $x=1$ after squaring, but only $x=4$ works. Always check.</p>
    <p><b>In code,</b> equations you cannot solve by hand are solved numerically (for example <code>scipy.optimize.fsolve</code>), which finds an approximate root by repeated improvement.</p>`,
    q: C("Solving a linear equation, you reach 5 = 7. What does that mean?", ["x = 0", "There is no solution", "Infinitely many solutions", "x = 2"], 1, "A false statement after cancelling means no x can satisfy the equation.") }
});

LV("graphs-coordinates", {
  b: { h: "Points, axes and slope", t: R`
    <p>A point is two numbers $(x,y)$: how far across, then how far up. The horizontal line is the <b>x-axis</b>, the vertical one the <b>y-axis</b>.</p>
    <p><b>Slope</b> tells how steep a line is: $\text{slope}=\dfrac{\text{rise}}{\text{run}}=\dfrac{y_2-y_1}{x_2-x_1}$. From $(0,1)$ to $(2,5)$ the slope is $(5-1)/(2-0)=2$: up 2 for every 1 across.</p>`,
    q: N("What is the slope of the line through (0, 1) and (2, 5)?", 2, "(5 − 1) ÷ (2 − 0) = 2.", "Rise over run.") },
  a: { h: "Line equations, intercepts and distance", t: R`
    <p>The line with slope $m$ and y-intercept $b$ is $y=mx+b$. The <b>x-intercept</b> is where $y=0$: $x=-b/m$.</p>
    <p>Parallel lines have equal slopes. Perpendicular lines have slopes multiplying to $-1$.</p>
    <p><b>Distance</b> between two points: $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ (Pythagoras). The <b>midpoint</b> averages the coordinates.</p>
    <p><b>Reading data plots:</b> a scatter plot is a list of points; a rising cloud means a positive relationship, a falling one a negative relationship.</p>`,
    q: N("What is the distance between (0, 0) and (3, 4)?", 5, "√(3² + 4²) = √25 = 5.", "Use Pythagoras.") },
  e: { h: "Vectors, dimensions and why the plane generalises", t: R`
    <p>A point in the plane is a vector in $\mathbb{R}^2$. A dataset row with ten features is a point in $\mathbb{R}^{10}$. Distance, slope as a direction, and lines as sets of points all generalise: the Pythagorean distance becomes the Euclidean norm.</p>
    <p><b>Line as a set.</b> $\{(x,y): ax+by=c\}$ works in any orientation, including vertical lines that $y=mx+b$ cannot express. In higher dimensions the same equation describes a plane or hyperplane, the boundary a linear classifier draws.</p>
    <p><b>Scaling matters.</b> If x is in metres and y in millimetres, "distance" is dominated by y. Standardise features before using distance-based methods such as k-nearest neighbours or clustering.</p>`,
    q: C("Why standardise features before computing distances between data points?", ["To make the numbers smaller", "So no single large-scale feature dominates the distance", "To remove all outliers", "Because distance only works for integers"], 1, "Large-unit features would otherwise decide almost the whole distance.") }
});

LV("functions-basics", {
  b: { h: "A machine with an input and an output", t: R`
    <p>A <b>function</b> takes an input and gives exactly one output. $f(x)=2x+1$ is a machine that doubles then adds one: $f(3)=7$.</p>
    <p>The set of allowed inputs is the <b>domain</b>; the set of outputs is the <b>range</b>.</p>
    <p>Every input must give <i>one</i> output. A table is a function if no input appears with two different outputs.</p>`,
    q: N("If f(x) = 2x + 1, what is f(3)?", 7, "2 × 3 + 1 = 7.", "Replace x by 3.") },
  a: { h: "Composition, inverses and the vertical-line test", t: R`
    <p><b>Composition</b> chains machines: $(g\circ f)(x)=g(f(x))$. With $f(x)=x+1$ and $g(x)=x^2$, $g(f(3))=16$ but $f(g(3))=10$. Order matters.</p>
    <p><b>Inverse</b> undoes a function: for $f(x)=2x+1$, $f^{-1}(y)=(y-1)/2$. Only functions that never repeat an output can be inverted.</p>
    <p><b>Vertical-line test:</b> a graph is a function if no vertical line touches it twice. A circle fails it.</p>
    <p><b>Domain limits:</b> no division by zero, no square root of a negative (in real numbers), no logarithm of zero or negatives.</p>`,
    q: N("With f(x) = x + 1 and g(x) = x², what is g(f(3))?", 16, "f(3) = 4, then g(4) = 16.", "Work from the inside out.") },
  e: { h: "Functions as the language of models", t: R`
    <p>A machine-learning model is a function from features to a prediction. Training chooses the function from a family (lines, trees, networks) by minimising an error measure.</p>
    <p><b>Properties that matter.</b> <i>Monotonic</i> (always rising or always falling), <i>convex</i> (a bowl shape, so one global minimum), <i>continuous</i> and <i>differentiable</i> (needed for gradient methods). Convex losses are easy to optimise; neural-network losses are not, which is why initialisation and learning rates matter.</p>
    <p><b>Higher-order functions.</b> Code treats functions as values: <code>map</code>, <code>sorted(key=...)</code> and callbacks. The maths view (a function is an object you can pass around) and the code view are the same idea.</p>`,
    q: C("Why do data scientists like convex loss functions?", ["They are always zero", "Any local minimum is the global minimum", "They need no data", "They are not differentiable"], 1, "A bowl shape has one lowest point, so gradient descent cannot get stuck elsewhere.") }
});

LV("graphing-functions", {
  b: { h: "Sketching with a few key points", t: R`
    <p>You can draw most simple graphs from just a few special points: where it crosses the y-axis (put $x=0$), where it crosses the x-axis (put $y=0$), and, for a parabola, its turning point.</p>
    <p><b>Line:</b> $y=2x-6$ crosses the y-axis at $-6$ and the x-axis at $3$.</p>
    <p><b>Parabola:</b> $y=x^2$ is a U shape with its lowest point at $(0,0)$.</p>`,
    q: N("Where does y = 2x − 6 cross the x-axis? (x)", 3, "Set y = 0: 2x = 6, so x = 3.", "Put y = 0.") },
  a: { h: "Vertex, discriminant and transformations", t: R`
    <p>For $y=ax^2+bx+c$ the turning point (<b>vertex</b>) is at $x=-b/(2a)$. If $a>0$ the parabola opens upward (a minimum); if $a<0$ downward (a maximum).</p>
    <p>The <b>discriminant</b> $b^2-4ac$ counts the x-intercepts: positive → two, zero → one (touching), negative → none.</p>
    <p><b>Transformations:</b> $y=f(x)+k$ moves up by $k$; $y=f(x-h)$ moves right by $h$ (it feels backwards); $y=-f(x)$ flips over the x-axis; $y=a\,f(x)$ stretches vertically.</p>`,
    q: N("For y = x² − 4x + 5, at which x is the vertex?", 2, "x = −b/(2a) = 4/2 = 2.", "Use x = −b/(2a).") },
  e: { h: "Completing the square, symmetry and fitting curves", t: R`
    <p><b>Completing the square</b> rewrites $x^2-4x+5=(x-2)^2+1$: the vertex $(2,1)$ and the minimum value $1$ can be read off directly. It is also how the quadratic formula is derived.</p>
    <p><b>Symmetry.</b> A parabola is symmetric about its axis $x=-b/(2a)$, so if you know one point you automatically know its mirror image.</p>
    <p><b>Fitting.</b> Three non-collinear points fix exactly one parabola. In data work you rarely want a perfect fit through every point; least squares finds the curve that is closest overall, and a polynomial of too high degree will chase noise (overfitting).</p>
    <p><b>Beyond parabolas.</b> The same shifting and stretching rules apply to every function family (exponential, logarithm, sine), which makes graph sketching a reusable skill.</p>`,
    q: N("Write y = x² − 4x + 5 as (x − 2)² + k. What is k?", 1, "(x − 2)² = x² − 4x + 4, so we need +1 more.", "Expand (x − 2)² and compare.") }
});

LV("sums-averages", {
  b: { h: "Total, count and the average", t: R`
    <p>The <b>sum</b> adds a list of numbers. The <b>mean</b> (average) shares the total evenly: $\text{mean}=\text{sum}/\text{count}$.</p>
    <p>Scores 6, 8, 10: sum 24, count 3, mean 8.</p>
    <p>The <b>median</b> is the middle value when sorted. It does not care about extreme values.</p>`,
    q: N("What is the mean of 6, 8 and 10?", 8, "24 ÷ 3 = 8.", "Add them, then divide by how many.") },
  a: { h: "Sigma notation, weighted means and outliers", t: R`
    <p>The sigma sign is shorthand for a sum: $\sum_{i=1}^{n} x_i=x_1+x_2+\dots+x_n$. The mean is $\bar x=\frac1n\sum x_i$.</p>
    <p><b>Weighted mean:</b> $\dfrac{\sum w_ix_i}{\sum w_i}$. A course graded 30% homework (90) and 70% exam (70) gives $0.3\cdot90+0.7\cdot70=76$.</p>
    <p><b>Outliers.</b> One huge value drags the mean but barely moves the median: for 1, 2, 3, 4, 100 the mean is 22 and the median is 3. For skewed data (income, house prices) report the median.</p>
    <p>A useful identity: the deviations from the mean always sum to zero.</p>`,
    q: N("A course is 30% homework (score 90) and 70% exam (score 70). What is the final grade?", 76, "0.3 × 90 + 0.7 × 70 = 27 + 49 = 76.", "Multiply each score by its weight, then add.") },
  e: { h: "Running means, numerical stability and vectorised sums", t: R`
    <p><b>Running mean.</b> You can update a mean without storing all data: $\bar x_{n}=\bar x_{n-1}+\frac{x_n-\bar x_{n-1}}{n}$. This is the idea behind streaming statistics and the moving average in time series.</p>
    <p><b>Numerical stability.</b> Adding a huge list of floats loses small digits. Libraries use pairwise summation (<code>numpy.sum</code>) or compensated summation (<code>math.fsum</code>) to keep the error tiny. The naive formula $\mathrm{E}[x^2]-\mathrm{E}[x]^2$ for variance can even go negative from rounding; use a stable algorithm (Welford) instead.</p>
    <p><b>Vectorised view.</b> A sum is a dot product with a vector of ones, a mean is a dot product with $\frac1n$ ones, and a weighted mean is a dot product with the weights. In NumPy these are single fast calls, not loops.</p>`,
    q: N("Mean so far of 2 values is 10. A third value 16 arrives. What is the new mean? (use the running-mean update)", 12, "10 + (16 − 10)/3 = 12.", "Add (new − old mean) divided by the new count.") }
});
})();
