(function () {
const R = String.raw, C = G.choice, N = G.num;
const ex = (route, example) => ({ route, example });
// Shorthand: number question with its route and worked example.
const Q = (q, answer, explain, hint, route, example, tol) => N(q, answer, explain, hint, tol, route, example);
const CQ = (q, options, answer, explain, hint, route, example) => C(q, options, answer, explain, hint, route, example);

Object.assign(GUIDED, {

"arithmetic": [
  { t: R`<p>Math has a rule for <b>which calculation comes first</b>. Without it, $2 + 3 \times 4$ could mean two different things.</p><p>The rule: <b>× and ÷ come before + and −</b>.</p>`,
    ask: Q("What is 2 + 3 × 4?", 14, "Multiply first: 3 × 4 = 12. Then add: 2 + 12 = 14.", "Do the × part first.",
      ["Find the × : 3 × 4 = 12.", "Now add: 2 + 12.", "Answer: 14."], R`$5 + 2 \times 10 = 5 + 20 = 25$.`) },
  { t: R`<p><b>Brackets beat everything.</b> Whatever is inside ( ) is done first.</p>`,
    ask: Q("What is (2 + 3) × 4?", 20, "Brackets first: 2 + 3 = 5. Then 5 × 4 = 20.", "Start inside the brackets.",
      ["Inside the brackets: 2 + 3 = 5.", "Then 5 × 4.", "Answer: 20."], R`$(1 + 4) \times 3 = 5 \times 3 = 15$.`) },
  { t: R`<p><b>Negative numbers</b> are below zero, like a temperature of −3°. Adding a positive number moves you up.</p>`,
    ask: Q("What is −3 + 5?", 2, "Start at −3 and move 5 steps up: −2, −1, 0, 1, 2.", "Picture a number line and walk up 5.",
      ["Start at −3 on the number line.", "Move 5 steps to the right.", "You land on 2."], R`$-6 + 4 = -2$: start at −6, walk up 4.`) },
  { t: R`<p>When you multiply: <b>minus times minus is plus</b>. Minus times plus is minus.</p>`,
    ask: Q("What is (−2) × (−3)?", 6, "2 × 3 = 6, and two minus signs make a plus.", "First ignore the signs, then fix the sign.",
      ["Ignore the signs: 2 × 3 = 6.", "Two minus signs → the answer is positive.", "Answer: 6."], R`$(-4) \times 5 = -20$: one minus sign, so negative.`) },
  { t: R`<p>Put it together. Work left to right, but do every × before any + or −.</p>`,
    ask: Q("What is 10 − 2 × 3 + 1?", 5, "2 × 3 = 6 first. Then 10 − 6 + 1 = 5.", "Find the × and do it first.",
      ["Multiply: 2 × 3 = 6.", "The line becomes 10 − 6 + 1.", "Left to right: 4 + 1 = 5."], R`$8 + 6 \div 2 - 1 = 8 + 3 - 1 = 10$.`) }
],

"fractions-percent": [
  { t: R`<p>A <b>fraction</b> is a part of a whole. $\frac{1}{4}$ means: cut into 4 equal pieces, take 1.</p><p>To turn it into a <b>decimal</b>, divide the top by the bottom: $1 \div 4$.</p>`,
    ask: Q("What is 1/4 as a decimal?", 0.25, "1 ÷ 4 = 0.25.", "Divide 1 by 4.",
      ["Top number: 1. Bottom number: 4.", "Divide: 1 ÷ 4.", "Answer: 0.25."], R`$\frac{1}{2} = 1 \div 2 = 0.5$.`) },
  { t: R`<p>Same idea with bigger numbers.</p>`,
    ask: Q("What is 3/5 as a decimal?", 0.6, "3 ÷ 5 = 0.6.", "Divide 3 by 5.",
      ["Divide the top by the bottom: 3 ÷ 5.", "Answer: 0.6."], R`$\frac{3}{4} = 0.75$.`) },
  { t: R`<p>A <b>percentage</b> is a decimal times 100. "%" means "out of 100". So $0.2 = 20\%$.</p><p>To find 20% <b>of</b> a number, multiply: $0.2 \times$ the number.</p>`,
    ask: Q("What is 20% of 50?", 10, "0.2 × 50 = 10.", "Turn 20% into 0.2, then multiply.",
      ["20% = 0.2.", "0.2 × 50 = 10."], R`$10\%$ of $70$ is $0.1 \times 70 = 7$.`) },
  { t: R`<p>Data example: out of 48 visitors, 12 clicked a button. The click rate is the fraction $\frac{12}{48}$.</p>`,
    ask: Q("What share clicked? (type a decimal, a fraction like 12/48, or a percent like 25%)", 0.25, "12 ÷ 48 = 0.25, which is 25%.", "Divide the clicks by the visitors.",
      ["Clicks ÷ visitors = 12 ÷ 48.", "That is 0.25.", "As a percent: 25%."], R`$30$ of $120$ bought: $30/120 = 0.25 = 25\%$.`) },
  { t: R`<p>Adding fractions: half a pizza plus a quarter of a pizza. Turn both into decimals and add.</p>`,
    ask: Q("What is 1/2 + 1/4?", 0.75, "0.5 + 0.25 = 0.75 (three quarters).", "1/2 = 0.5 and 1/4 = 0.25.",
      ["1/2 = 0.5.", "1/4 = 0.25.", "0.5 + 0.25 = 0.75."], R`$\frac{1}{4} + \frac{1}{4} = 0.5$.`) }
],

"powers-roots": [
  { t: R`<p>A <b>power</b> means multiplying a number by itself. $2^3$ means $2 \times 2 \times 2$. The small 3 says how many 2s.</p>`,
    ask: Q("What is 2³ (2 × 2 × 2)?", 8, "2 × 2 = 4, then 4 × 2 = 8.", "Multiply 2 by itself 3 times.",
      ["2 × 2 = 4.", "4 × 2 = 8."], R`$3^2 = 3 \times 3 = 9$.`) },
  { t: R`<p>Powers of 10 are easy: count the zeros. $10^2 = 100$, $10^3 = 1000$.</p>`,
    ask: Q("What is 10⁴?", 10000, "A 1 with four zeros: 10,000.", "Write 1, then add 4 zeros.",
      ["The power is 4.", "Write 1 followed by 4 zeros: 10000."], R`$10^5 = 100{,}000$.`) },
  { t: R`<p>A <b>square root</b> goes backwards. $\sqrt{49}$ asks: which number times itself is 49?</p>`,
    ask: Q("What is √49?", 7, "7 × 7 = 49.", "Try 6 × 6, 7 × 7, 8 × 8…",
      ["Look for a number that times itself gives 49.", "7 × 7 = 49.", "So √49 = 7."], R`$\sqrt{25} = 5$ because $5 \times 5 = 25$.`) },
  { t: R`<p>Distances use both ideas. The distance from (0, 0) to (3, 4) is $\sqrt{3^2 + 4^2}$.</p>`,
    ask: Q("What is √(3² + 4²)?", 5, "3² = 9, 4² = 16, 9 + 16 = 25, √25 = 5.", "Square each, add, then take the root.",
      ["3² = 9 and 4² = 16.", "9 + 16 = 25.", "√25 = 5."], R`$\sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`) },
  { t: R`<p>One strange but useful rule: anything to the power 0 is 1.</p>`,
    ask: CQ("What is 7⁰?", ["0", "1", "7", "70"], 1, "Any number (except 0) to the power 0 equals 1.", null,
      ["Power 0 means: multiply no 7s at all.", "The starting value of a product is 1.", "So 7⁰ = 1."], R`$100^0 = 1$ too.`) }
],

"variables-equations": [
  { t: R`<p>A <b>variable</b> is a letter that holds a number. If $x = 3$, then $2x + 1$ means $2 \times 3 + 1$.</p>`,
    ask: Q("If x = 3, what is 2x + 1?", 7, "2 × 3 + 1 = 6 + 1 = 7.", "Replace x with 3.",
      ["Replace x with 3: 2 × 3 + 1.", "2 × 3 = 6.", "6 + 1 = 7."], R`If $x = 5$: $3x - 2 = 15 - 2 = 13$.`) },
  { t: R`<p>An <b>equation</b> is a balance: both sides are equal. To find $x$, do the <b>same thing to both sides</b>.</p><p>$x + 5 = 12$: take 5 away from both sides.</p>`,
    ask: Q("Solve x + 5 = 12. What is x?", 7, "12 − 5 = 7.", "Subtract 5 from both sides.",
      ["x + 5 = 12.", "Subtract 5 from both sides: x = 12 − 5.", "x = 7. Check: 7 + 5 = 12 ✓"], R`$x + 3 = 10 \Rightarrow x = 7$.`) },
  { t: R`<p>If $x$ is multiplied, divide both sides.</p>`,
    ask: Q("Solve 3x = 21. What is x?", 7, "21 ÷ 3 = 7.", "Divide both sides by 3.",
      ["3x means 3 × x.", "Divide both sides by 3: x = 21 ÷ 3.", "x = 7."], R`$4x = 20 \Rightarrow x = 5$.`) },
  { t: R`<p>Two steps: first undo the + or −, then undo the ×.</p>`,
    ask: Q("Solve 2x + 4 = 10. What is x?", 3, "Subtract 4: 2x = 6. Divide by 2: x = 3.", "First subtract 4 from both sides.",
      ["Subtract 4 from both sides: 2x = 6.", "Divide both sides by 2: x = 3.", "Check: 2 × 3 + 4 = 10 ✓"], R`$5x - 5 = 20 \Rightarrow 5x = 25 \Rightarrow x = 5$.`) }
],

"graphs-coordinates": [
  { t: R`<p>A point on a graph has two numbers: $(x, y)$. <b>x is how far right</b>, <b>y is how far up</b>. x always comes first.</p>`,
    ask: CQ("Where is the point (3, 2)?", ["3 right, 2 up", "2 right, 3 up", "3 up, 2 left", "5 right"], 0, "First number = right, second number = up.", null,
      ["The first number is x: 3 to the right.", "The second number is y: 2 up."], R`$(1, 5)$ is 1 right and 5 up.`) },
  { t: R`<p>The <b>slope</b> says how steep a line is: how much it goes up for each step right.</p>$$\text{slope} = \frac{\text{up}}{\text{right}}$$<p>From $(0, 1)$ to $(2, 5)$: up 4, right 2.</p>`,
    ask: Q("What is the slope from (0, 1) to (2, 5)?", 2, "Up 4, right 2: 4 ÷ 2 = 2.", "How much up? How much right? Divide.",
      ["Up: 5 − 1 = 4.", "Right: 2 − 0 = 2.", "Slope = 4 ÷ 2 = 2."], R`From $(1, 1)$ to $(4, 7)$: up 6, right 3, slope $= 2$.`) },
  { t: R`<p>A line can be written as $y = 2x + 1$. Put in an x, get the y.</p>`,
    ask: Q("On the line y = 2x + 1, what is y when x = 3?", 7, "2 × 3 + 1 = 7.", "Replace x with 3.",
      ["Replace x with 3: y = 2 × 3 + 1.", "y = 6 + 1 = 7."], R`On $y = 3x - 1$, at $x = 2$: $y = 5$.`) },
  { t: R`<p>In $y = 2x + 1$, the number alone (the 1) is where the line crosses the up-down axis. It is called the <b>intercept</b>.</p>`,
    ask: Q("Where does y = 2x + 1 cross the y-axis? (the value of y when x = 0)", 1, "At x = 0: y = 0 + 1 = 1.", "Put x = 0.",
      ["The y-axis is where x = 0.", "y = 2 × 0 + 1 = 1."], R`$y = 4x + 7$ crosses the y-axis at 7.`) },
  { t: R`<p>The sign of the slope tells the direction.</p>`,
    ask: CQ("A line with slope −2 goes…", ["up to the right", "down to the right", "flat", "nowhere"], 1, "Negative slope: each step right goes down 2.", null,
      ["Slope −2 means: 1 step right, 2 steps down.", "So the line goes down to the right."], R`Price falls as age rises: negative slope.`) }
],

"functions-basics": [
  { t: R`<p>A <b>function</b> is a machine: a number goes in, a rule is applied, a number comes out.</p><p>$f(x) = x + 3$ means "add 3". So $f(2)$ means "put 2 in".</p>`,
    ask: Q("If f(x) = x + 3, what is f(2)?", 5, "2 + 3 = 5.", "Replace x with 2.",
      ["f(2): put 2 where x is.", "2 + 3 = 5."], R`$f(10) = 10 + 3 = 13$.`) },
  { t: R`<p>Another rule: $g(x) = 2x - 1$. Double it, then subtract 1.</p>`,
    ask: Q("If g(x) = 2x − 1, what is g(5)?", 9, "2 × 5 − 1 = 9.", "Double 5, then subtract 1.",
      ["Replace x with 5: 2 × 5 − 1.", "10 − 1 = 9."], R`$g(3) = 2 \times 3 - 1 = 5$.`) },
  { t: R`<p>$h(x) = x^2$ squares the input. Watch the minus sign!</p>`,
    ask: Q("If h(x) = x², what is h(−3)?", 9, "(−3) × (−3) = 9. Minus times minus is plus.", "Multiply −3 by itself.",
      ["h(−3) = (−3) × (−3).", "Minus times minus is plus.", "Answer: 9."], R`$h(-5) = 25$.`) },
  { t: R`<p>Models are functions too: data goes in, a prediction comes out.</p>`,
    ask: CQ("A spam filter takes an email and outputs “spam” or “not spam”. What is the input?", ["the word spam", "the email", "the filter", "the answer"], 1, "The email goes in; the label comes out.", null,
      ["Ask: what do we give the machine?", "We give it an email.", "The output is the label."], R`A price model: input = house size, output = price.`) }
],

"sums-averages": [
  { t: R`<p>The <b>average</b> (also called the <b>mean</b>): add everything up, then divide by how many there are.</p><p>Scores: 4, 8, 6.</p>`,
    ask: Q("What is the average of 4, 8 and 6?", 6, "4 + 8 + 6 = 18, and 18 ÷ 3 = 6.", "Add them, then divide by 3.",
      ["Add: 4 + 8 + 6 = 18.", "Count: 3 numbers.", "18 ÷ 3 = 6."], R`Average of 10 and 20: $30 / 2 = 15$.`) },
  { t: R`<p>The symbol <b>Σ</b> (sigma) just means <b>add them all</b>.</p>$$\sum_{i=1}^{4} i = 1 + 2 + 3 + 4$$<p>The $i$ counts from the bottom number (1) to the top number (4).</p>`,
    ask: Q("What is Σ i for i = 1 to 4?", 10, "1 + 2 + 3 + 4 = 10.", "Add 1, 2, 3 and 4.",
      ["i takes the values 1, 2, 3, 4.", "Add them: 1 + 2 + 3 + 4 = 10."], R`$\sum_{i=1}^{3} 2i = 2 + 4 + 6 = 12$.`) },
  { t: R`<p>The mean formula looks scary but is the same as before:</p>$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$<p>"Add up all n values, then divide by n."</p>`,
    ask: Q("Values 2, 4, 9. What is x̄ (the mean)?", 5, "2 + 4 + 9 = 15, n = 3, 15 ÷ 3 = 5.", "Σ is the sum; n is how many.",
      ["Σ x = 2 + 4 + 9 = 15.", "n = 3.", "x̄ = 15 ÷ 3 = 5."], R`Values 1, 1, 4: $\bar{x} = 6/3 = 2$.`) },
  { t: R`<p>One big value can pull the average a lot. Ages 20, 22 and 60.</p>`,
    ask: Q("What is the average of 20, 22 and 60?", 34, "102 ÷ 3 = 34. The 60 pulls it far above the two young people.", "Add the three ages, divide by 3.",
      ["20 + 22 + 60 = 102.", "102 ÷ 3 = 34.", "Notice: two of the three are about 21."], R`That's why statistics also uses the median (the middle value): here 22.`) }
],

"python-basics": [
  { t: R`<p>In Python, <code>print(...)</code> shows a result on the screen. Python calculates first, then prints.</p><pre><code>print(7 + 3)</code></pre>`,
    ask: Q("What does print(7 + 3) show?", 10, "Python adds 7 + 3 and prints 10.", "Just do the math inside the brackets.",
      ["Inside the brackets: 7 + 3.", "That is 10, so it prints 10."], R`<code>print(2 * 5)</code> shows 10.`) },
  { t: R`<p><code>**</code> means "to the power of" in Python.</p><pre><code>print(2 ** 3)</code></pre>`,
    ask: Q("What does print(2 ** 3) show?", 8, "2 ** 3 = 2 × 2 × 2 = 8.", "** is a power.",
      ["2 ** 3 means 2³.", "2 × 2 × 2 = 8."], R`<code>3 ** 2</code> is 9.`) },
  { t: R`<p><code>//</code> divides and rounds down to a whole number (for positive numbers, it throws away the remainder). <code>%</code> gives only the remainder.</p><p>7 ÷ 2 = 3 with remainder 1.</p>`,
    ask: CQ("What does print(7 // 2) show?", ["3.5", "3", "1", "14"], 1, "7 // 2 keeps only the whole part: 3.", null,
      ["7 ÷ 2 = 3.5.", "// drops the part after the point.", "Answer: 3."], R`<code>9 // 4</code> is 2 and <code>9 % 4</code> is 1.`) },
  { t: R`<p>A <b>variable</b> is a named box. <code>=</code> puts a value in the box.</p><pre><code>price = 20
quantity = 3
total = price * quantity</code></pre>`,
    ask: Q("What is total?", 60, "20 × 3 = 60.", "Replace the names with their values.",
      ["price is 20, quantity is 3.", "total = 20 * 3 = 60."], R`<code>a = 4</code>, <code>b = a + 1</code> → b is 5.`) },
  { t: R`<p>You can update a box using its old value:</p><pre><code>count = 5
count = count + 1</code></pre><p>Read the second line as: "take count, add 1, put it back in count".</p>`,
    ask: Q("What is count now?", 6, "Old value 5, plus 1 = 6.", "Start with 5.",
      ["count starts as 5.", "count + 1 = 6.", "6 is stored back in count."], R`<code>x = 10</code>, then <code>x = x * 2</code> → x is 20.`) }
],

"python-lists": [
  { t: R`<p>A <b>list</b> holds several values in square brackets.</p><pre><code>scores = [4, 8, 6]</code></pre><p><code>len(scores)</code> counts the items.</p>`,
    ask: Q("What is len(scores)?", 3, "There are 3 numbers in the list.", "Count the items.",
      ["The list has 4, 8 and 6.", "That is 3 items."], R`<code>len([1, 1, 1, 1])</code> is 4.`) },
  { t: R`<p><code>sum(scores)</code> adds all the items.</p>`,
    ask: Q("For scores = [4, 8, 6], what is sum(scores)?", 18, "4 + 8 + 6 = 18.", "Add them up.",
      ["4 + 8 = 12.", "12 + 6 = 18."], R`<code>sum([10, 5])</code> is 15.`) },
  { t: R`<p>Python counts positions from <b>0</b>, not 1. <code>scores[0]</code> is the first item.</p>`,
    ask: CQ("For scores = [4, 8, 6], what is scores[1]?", ["4", "8", "6", "1"], 1, "Position 0 is 4, position 1 is 8.", "Start counting at 0.",
      ["Position 0 → 4.", "Position 1 → 8.", "So scores[1] is 8."], R`For <code>a = [7, 3, 9]</code>, <code>a[2]</code> is 9.`) },
  { t: R`<p>A <b>for loop</b> repeats the indented lines once for each item.</p><pre><code>for s in [4, 8, 6]:
    print(s)</code></pre>`,
    ask: Q("How many lines does this print?", 3, "One print for each of the 3 items.", "Count the items in the list.",
      ["The loop runs once per item.", "There are 3 items.", "So 3 lines are printed: 4, 8, 6."], R`<code>for s in [1, 2]:</code> runs twice.`) },
  { t: R`<p>The average of a list in Python: <code>sum(scores) / len(scores)</code>.</p>`,
    ask: Q("For scores = [4, 8, 6], what is sum(scores) / len(scores)?", 6, "18 / 3 = 6.", "Use the two answers you already found.",
      ["sum(scores) = 18.", "len(scores) = 3.", "18 / 3 = 6."], R`<code>[2, 4]</code>: $6 / 2 = 3$.`) }
]

});
})();
