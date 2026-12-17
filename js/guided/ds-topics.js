// Twenty guided exercises for each lesson in content/ds-topics.js.
Object.assign(window.GUIDED, {
 "logarithms": [
  {
   "t": "<p>An <b>exponential</b> $b^x$ means: multiply $b$ by itself $x$ times.</p>",
   "ask": {
    "q": "What is 2^5?",
    "explain": "So: $2^5 = 32$",
    "hint": "Multiply 2 five times.",
    "route": [
     "Write it out: $2^5 = 2\\cdot2\\cdot2\\cdot2\\cdot2$",
     "Multiply step by step: $2, 4, 8, 16, 32$",
     "So: $2^5 = 32$"
    ],
    "example": "$2^3 = 8$",
    "type": "number",
    "answer": 32
   }
  },
  {
   "t": "<p>An <b>exponential</b> $b^x$ means: multiply $b$ by itself $x$ times.</p>",
   "ask": {
    "q": "What is 10^3?",
    "explain": "So: $1000$",
    "hint": "Three tens.",
    "route": [
     "Write it out: $10^3 = 10\\cdot10\\cdot10$",
     "Multiply: $100\\cdot10$",
     "So: $1000$"
    ],
    "example": "$2^3 = 8$",
    "type": "number",
    "answer": 1000
   }
  },
  {
   "t": "<p>An <b>exponential</b> $b^x$ means: multiply $b$ by itself $x$ times.</p>",
   "ask": {
    "q": "What is 5^0?",
    "explain": "So: $5^0 = 1$",
    "hint": "Any non-zero number to the power 0.",
    "route": [
     "Each step down in the power divides by 5. $5^2=25,\\ 5^1=5$",
     "Divide once more: $5 \\div 5 = 1$",
     "So: $5^0 = 1$"
    ],
    "example": "$2^3 = 8$",
    "type": "number",
    "answer": 1
   }
  },
  {
   "t": "<p>An <b>exponential</b> $b^x$ means: multiply $b$ by itself $x$ times.</p>",
   "ask": {
    "q": "What is 2^{-2} as a decimal?",
    "explain": "As a decimal: $0.25$",
    "hint": "A negative power means one over.",
    "route": [
     "Flip it: $2^{-2} = \\frac{1}{2^2}$",
     "Square: $\\frac14$",
     "As a decimal: $0.25$"
    ],
    "example": "$2^3 = 8$",
    "type": "number",
    "answer": 0.25,
    "tol": 0.001
   }
  },
  {
   "t": "<p>A <b>logarithm</b> asks: which power? $\\log_b y = x$ means $b^x = y$.</p>",
   "ask": {
    "q": "What is log₂ 16?",
    "explain": "Four twos, so: $\\log_2 16 = 4$",
    "hint": "Which power of 2 gives 16?",
    "route": [
     "Ask which power: $2^x = 16$",
     "Count the twos: $2,4,8,16$",
     "Four twos, so: $\\log_2 16 = 4$"
    ],
    "example": "$\\log_2 8 = 3$ because $2^3 = 8$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p>A <b>logarithm</b> asks: which power? $\\log_b y = x$ means $b^x = y$.</p>",
   "ask": {
    "q": "What is log₁₀ 1000?",
    "explain": "So: $\\log_{10} 1000 = 3$",
    "hint": "Count the zeros.",
    "route": [
     "Ask which power: $10^x = 1000$",
     "Three tens make a thousand. $10^3 = 1000$",
     "So: $\\log_{10} 1000 = 3$"
    ],
    "example": "$\\log_2 8 = 3$ because $2^3 = 8$",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>A <b>logarithm</b> asks: which power? $\\log_b y = x$ means $b^x = y$.</p>",
   "ask": {
    "q": "What is log₃ 9?",
    "explain": "So: $\\log_3 9 = 2$",
    "hint": "3 to which power is 9?",
    "route": [
     "Ask which power: $3^x = 9$",
     "Try two: $3^2 = 9$",
     "So: $\\log_3 9 = 2$"
    ],
    "example": "$\\log_2 8 = 3$ because $2^3 = 8$",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p>A <b>logarithm</b> asks: which power? $\\log_b y = x$ means $b^x = y$.</p>",
   "ask": {
    "q": "What is log₅ 1?",
    "explain": "So: $\\log_5 1 = 0$",
    "hint": "Which power gives 1?",
    "route": [
     "Ask which power: $5^x = 1$",
     "Power zero gives one. $5^0 = 1$",
     "So: $\\log_5 1 = 0$"
    ],
    "example": "$\\log_2 8 = 3$ because $2^3 = 8$",
    "type": "number",
    "answer": 0
   }
  },
  {
   "t": "<p>The log of a product is the <b>sum</b> of the logs: $\\log(ab) = \\log a + \\log b$.</p>",
   "ask": {
    "q": "What is log₂ (8 · 4)?",
    "explain": "Add: $5$",
    "hint": "Add the two logs.",
    "route": [
     "Split the product: $\\log_2 8 + \\log_2 4$",
     "Find each: $3 + 2$",
     "Add: $5$"
    ],
    "example": "$\\log_2(4\\cdot8) = 2+3 = 5$",
    "type": "number",
    "answer": 5
   }
  },
  {
   "t": "<p>The log of a product is the <b>sum</b> of the logs: $\\log(ab) = \\log a + \\log b$.</p>",
   "ask": {
    "q": "What is log₁₀ (100 · 1000)?",
    "explain": "Add: $5$",
    "hint": "Add the zeros.",
    "route": [
     "Split: $\\log_{10}100 + \\log_{10}1000$",
     "Find each: $2 + 3$",
     "Add: $5$"
    ],
    "example": "$\\log_2(4\\cdot8) = 2+3 = 5$",
    "type": "number",
    "answer": 5
   }
  },
  {
   "t": "<p>The log of a product is the <b>sum</b> of the logs: $\\log(ab) = \\log a + \\log b$.</p>",
   "ask": {
    "q": "What is log₂ (32 / 4)?",
    "explain": "Subtract: $3$",
    "hint": "Subtract the logs.",
    "route": [
     "Use the quotient rule: $\\log_2 32 - \\log_2 4$",
     "Find each: $5 - 2$",
     "Subtract: $3$"
    ],
    "example": "$\\log_2(4\\cdot8) = 2+3 = 5$",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>The log of a product is the <b>sum</b> of the logs: $\\log(ab) = \\log a + \\log b$.</p>",
   "ask": {
    "q": "What is log₃ (3⁴)?",
    "explain": "So: $4$",
    "hint": "The log undoes the power.",
    "route": [
     "Bring the power down: $4\\log_3 3$",
     "The log of the base is one: $\\log_3 3 = 1$",
     "So: $4$"
    ],
    "example": "$\\log_2(4\\cdot8) = 2+3 = 5$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p><b>ln</b> is the logarithm with base $e \\approx 2.718$. It undoes $e^x$.</p>",
   "ask": {
    "q": "What is ln(e)?",
    "explain": "So: $\\ln e = 1$",
    "hint": "Which power of e gives e?",
    "route": [
     "Ask which power: $e^x = e$",
     "The power is one. $e^1 = e$",
     "So: $\\ln e = 1$"
    ],
    "example": "$\\ln(e^2) = 2$",
    "type": "number",
    "answer": 1
   }
  },
  {
   "t": "<p><b>ln</b> is the logarithm with base $e \\approx 2.718$. It undoes $e^x$.</p>",
   "ask": {
    "q": "What is ln(1)?",
    "explain": "So: $\\ln 1 = 0$",
    "hint": "Any base to the power 0 is 1.",
    "route": [
     "Ask which power: $e^x = 1$",
     "Power zero: $e^0 = 1$",
     "So: $\\ln 1 = 0$"
    ],
    "example": "$\\ln(e^2) = 2$",
    "type": "number",
    "answer": 0
   }
  },
  {
   "t": "<p><b>ln</b> is the logarithm with base $e \\approx 2.718$. It undoes $e^x$.</p>",
   "ask": {
    "q": "What is ln(e⁵)?",
    "explain": "So: $5$",
    "hint": "ln undoes e to the power.",
    "route": [
     "Use the power rule: $5\\ln e$",
     "ln e is one. $\\ln e = 1$",
     "So: $5$"
    ],
    "example": "$\\ln(e^2) = 2$",
    "type": "number",
    "answer": 5
   }
  },
  {
   "t": "<p><b>ln</b> is the logarithm with base $e \\approx 2.718$. It undoes $e^x$.</p>",
   "ask": {
    "q": "Which values can you take the log of?",
    "explain": "So the log needs a positive number.",
    "hint": "A positive base to any power stays positive.",
    "route": [
     "Look at the powers of a positive base. $b^x > 0$",
     "They are never zero or negative.",
     "So the log needs a positive number."
    ],
    "example": "$\\ln(e^2) = 2$",
    "type": "choice",
    "options": [
     "any number",
     "only whole numbers",
     "only numbers above 1",
     "only positive numbers"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p><b>Exponential growth</b> multiplies by the same factor each step: $y = a \\cdot b^t$.</p>",
   "ask": {
    "q": "A value of 100 doubles every day. What is it after 3 days?",
    "explain": "So: $800$",
    "hint": "Multiply by 2 three times.",
    "route": [
     "Write the rule: $y = 100 \\cdot 2^t$",
     "Put t = 3: $100 \\cdot 8$",
     "So: $800$"
    ],
    "example": "$100 \\cdot 2^3 = 800$",
    "type": "number",
    "answer": 800
   }
  },
  {
   "t": "<p><b>Exponential growth</b> multiplies by the same factor each step: $y = a \\cdot b^t$.</p>",
   "ask": {
    "q": "A value of 1 doubles every step. After how many steps is it 64?",
    "explain": "So: $t = 6$",
    "hint": "Solve 2 to the t equals 64.",
    "route": [
     "Write the equation: $2^t = 64$",
     "Take the log: $t = \\log_2 64$",
     "So: $t = 6$"
    ],
    "example": "$100 \\cdot 2^3 = 800$",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p><b>Exponential growth</b> multiplies by the same factor each step: $y = a \\cdot b^t$.</p>",
   "ask": {
    "q": "Solve 10^x = 10000. What is x?",
    "explain": "So: $x = 4$",
    "hint": "Count the zeros.",
    "route": [
     "Take log base 10: $x = \\log_{10} 10000$",
     "Count the zeros. $10^4 = 10000$",
     "So: $x = 4$"
    ],
    "example": "$100 \\cdot 2^3 = 800$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p><b>Exponential growth</b> multiplies by the same factor each step: $y = a \\cdot b^t$.</p>",
   "ask": {
    "q": "A car worth 1000 keeps half its value each year. What is it worth after 2 years?",
    "explain": "So: $250$",
    "hint": "Multiply by 0.5 twice.",
    "route": [
     "Write the rule: $y = 1000 \\cdot 0.5^t$",
     "Put t = 2: $1000 \\cdot 0.25$",
     "So: $250$"
    ],
    "example": "$100 \\cdot 2^3 = 800$",
    "type": "number",
    "answer": 250
   }
  }
 ],
 "expected-value": [
  {
   "t": "<p><b>Expected value</b>: multiply each value by its probability and add.</p>",
   "ask": {
    "q": "X is 10 with probability 0.2 and 0 otherwise. What is E[X]?",
    "explain": "So: $E[X] = 2$",
    "hint": "Value times probability.",
    "route": [
     "Multiply each value: $10\\cdot0.2 + 0\\cdot0.8$",
     "Compute: $2 + 0$",
     "So: $E[X] = 2$"
    ],
    "example": "Win 10 with chance 0.2: $E = 2$",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p><b>Expected value</b>: multiply each value by its probability and add.</p>",
   "ask": {
    "q": "A fair die is rolled. What is E[X]?",
    "explain": "So: $3.5$",
    "hint": "All six faces are equally likely.",
    "route": [
     "Add the faces: $1+2+3+4+5+6 = 21$",
     "Each has chance one sixth: $21 \\div 6$",
     "So: $3.5$"
    ],
    "example": "Win 10 with chance 0.2: $E = 2$",
    "type": "number",
    "answer": 3.5,
    "tol": 0.001
   }
  },
  {
   "t": "<p><b>Expected value</b>: multiply each value by its probability and add.</p>",
   "ask": {
    "q": "You win 6 with probability 0.5 and lose 4 with probability 0.5. What is the expected gain?",
    "explain": "So: $1$",
    "hint": "A loss is a negative value.",
    "route": [
     "Write both outcomes: $6\\cdot0.5 + (-4)\\cdot0.5$",
     "Compute: $3 - 2$",
     "So: $1$"
    ],
    "example": "Win 10 with chance 0.2: $E = 2$",
    "type": "number",
    "answer": 1
   }
  },
  {
   "t": "<p><b>Expected value</b>: multiply each value by its probability and add.</p>",
   "ask": {
    "q": "X is 1, 2 or 3 with probabilities 0.5, 0.3, 0.2. What is E[X]?",
    "explain": "So: $1.7$",
    "hint": "Three products, then add.",
    "route": [
     "Multiply: $1\\cdot0.5 + 2\\cdot0.3 + 3\\cdot0.2$",
     "Compute: $0.5 + 0.6 + 0.6$",
     "So: $1.7$"
    ],
    "example": "Win 10 with chance 0.2: $E = 2$",
    "type": "number",
    "answer": 1.7,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The expected value keeps <b>sums and scaling</b>: $E[aX+b] = aE[X]+b$.</p>",
   "ask": {
    "q": "E[X] = 4. What is E[3X]?",
    "explain": "So: $12$",
    "hint": "Scale the mean.",
    "route": [
     "Use the rule: $E[aX] = aE[X]$",
     "Put the numbers in: $3\\cdot4$",
     "So: $12$"
    ],
    "example": "$E[2X] = 2E[X]$",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p>The expected value keeps <b>sums and scaling</b>: $E[aX+b] = aE[X]+b$.</p>",
   "ask": {
    "q": "E[X] = 4. What is E[2X + 1]?",
    "explain": "So: $9$",
    "hint": "Scale, then shift.",
    "route": [
     "Use the rule: $E[aX+b] = aE[X]+b$",
     "Put the numbers in: $2\\cdot4+1$",
     "So: $9$"
    ],
    "example": "$E[2X] = 2E[X]$",
    "type": "number",
    "answer": 9
   }
  },
  {
   "t": "<p>The expected value keeps <b>sums and scaling</b>: $E[aX+b] = aE[X]+b$.</p>",
   "ask": {
    "q": "E[X] = 2 and E[Y] = 5. What is E[X + Y]?",
    "explain": "So: $7$",
    "hint": "Means add.",
    "route": [
     "Means of a sum add: $E[X+Y]=E[X]+E[Y]$",
     "Put them in: $2+5$",
     "So: $7$"
    ],
    "example": "$E[2X] = 2E[X]$",
    "type": "number",
    "answer": 7
   }
  },
  {
   "t": "<p>The expected value keeps <b>sums and scaling</b>: $E[aX+b] = aE[X]+b$.</p>",
   "ask": {
    "q": "One die averages 3.5. What is the expected total of 4 dice?",
    "explain": "So: $14$",
    "hint": "Add four means.",
    "route": [
     "Add the means: $3.5+3.5+3.5+3.5$",
     "Same as: $4\\cdot3.5$",
     "So: $14$"
    ],
    "example": "$E[2X] = 2E[X]$",
    "type": "number",
    "answer": 14
   }
  },
  {
   "t": "<p><b>Variance</b> is the average squared distance from the mean: $\\sum (x-\\mu)^2 P(x)$.</p>",
   "ask": {
    "q": "X is 0 or 2, each with probability 0.5. What is Var(X)?",
    "explain": "Average them: $0.5\\cdot1+0.5\\cdot1 = 1$",
    "hint": "The mean is 1.",
    "route": [
     "Find the mean: $\\mu = 1$",
     "Square the distances: $(0-1)^2 = 1,\\ (2-1)^2 = 1$",
     "Average them: $0.5\\cdot1+0.5\\cdot1 = 1$"
    ],
    "example": "0 or 2, equally likely: $\\mathrm{Var}=1$",
    "type": "number",
    "answer": 1
   }
  },
  {
   "t": "<p><b>Variance</b> is the average squared distance from the mean: $\\sum (x-\\mu)^2 P(x)$.</p>",
   "ask": {
    "q": "X is 2 or 8, each with probability 0.5. What is Var(X)?",
    "explain": "Average them: $9$",
    "hint": "The mean is 5.",
    "route": [
     "Find the mean: $\\mu = 5$",
     "Square the distances: $(2-5)^2 = 9,\\ (8-5)^2 = 9$",
     "Average them: $9$"
    ],
    "example": "0 or 2, equally likely: $\\mathrm{Var}=1$",
    "type": "number",
    "answer": 9
   }
  },
  {
   "t": "<p><b>Variance</b> is the average squared distance from the mean: $\\sum (x-\\mu)^2 P(x)$.</p>",
   "ask": {
    "q": "X is always 7. What is Var(X)?",
    "explain": "So: $\\mathrm{Var}=0$",
    "hint": "No spread at all.",
    "route": [
     "The mean is the only value: $\\mu = 7$",
     "The distance is zero: $7-7=0$",
     "So: $\\mathrm{Var}=0$"
    ],
    "example": "0 or 2, equally likely: $\\mathrm{Var}=1$",
    "type": "number",
    "answer": 0
   }
  },
  {
   "t": "<p><b>Variance</b> is the average squared distance from the mean: $\\sum (x-\\mu)^2 P(x)$.</p>",
   "ask": {
    "q": "E[X²] = 13 and E[X] = 3. What is Var(X)?",
    "explain": "So: $4$",
    "hint": "Subtract the squared mean.",
    "route": [
     "Use the shortcut: $E[X^2]-(E[X])^2$",
     "Put them in: $13 - 9$",
     "So: $4$"
    ],
    "example": "0 or 2, equally likely: $\\mathrm{Var}=1$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p>Scaling changes variance by the <b>square</b>: $\\mathrm{Var}(aX+b) = a^2\\mathrm{Var}(X)$.</p>",
   "ask": {
    "q": "Var(X) = 3. What is Var(2X)?",
    "explain": "So: $12$",
    "hint": "Square the factor.",
    "route": [
     "Use the rule: $a^2\\,\\mathrm{Var}(X)$",
     "Put them in: $4\\cdot3$",
     "So: $12$"
    ],
    "example": "$\\mathrm{Var}(2X) = 4\\,\\mathrm{Var}(X)$",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p>Scaling changes variance by the <b>square</b>: $\\mathrm{Var}(aX+b) = a^2\\mathrm{Var}(X)$.</p>",
   "ask": {
    "q": "Var(X) = 3. What is Var(X + 10)?",
    "explain": "So: $\\mathrm{Var} = 3$",
    "hint": "A shift does not spread anything.",
    "route": [
     "Every value moves the same way.",
     "Distances from the mean stay.",
     "So: $\\mathrm{Var} = 3$"
    ],
    "example": "$\\mathrm{Var}(2X) = 4\\,\\mathrm{Var}(X)$",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>Scaling changes variance by the <b>square</b>: $\\mathrm{Var}(aX+b) = a^2\\mathrm{Var}(X)$.</p>",
   "ask": {
    "q": "Var(X) = 16. What is the standard deviation?",
    "explain": "So: $4$",
    "hint": "Take the square root.",
    "route": [
     "Use the definition: $\\sigma=\\sqrt{\\mathrm{Var}}$",
     "Put it in: $\\sqrt{16}$",
     "So: $4$"
    ],
    "example": "$\\mathrm{Var}(2X) = 4\\,\\mathrm{Var}(X)$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p>Scaling changes variance by the <b>square</b>: $\\mathrm{Var}(aX+b) = a^2\\mathrm{Var}(X)$.</p>",
   "ask": {
    "q": "X and Y are independent with variances 2 and 5. What is Var(X + Y)?",
    "explain": "So: $7$",
    "hint": "Variances add when independent.",
    "route": [
     "They are independent.",
     "Add the variances: $2+5$",
     "So: $7$"
    ],
    "example": "$\\mathrm{Var}(2X) = 4\\,\\mathrm{Var}(X)$",
    "type": "number",
    "answer": 7
   }
  },
  {
   "t": "<p>A coin-like event (1 with probability $p$, else 0) has mean $p$ and variance $p(1-p)$.</p>",
   "ask": {
    "q": "X is 1 with probability 0.3, else 0. What is E[X]?",
    "explain": "So the mean equals p.",
    "hint": "The mean equals p.",
    "route": [
     "Multiply: $1\\cdot0.3+0\\cdot0.7$",
     "Compute: $0.3$",
     "So the mean equals p."
    ],
    "example": "$p=0.5$: variance 0.25",
    "type": "number",
    "answer": 0.3,
    "tol": 0.001
   }
  },
  {
   "t": "<p>A coin-like event (1 with probability $p$, else 0) has mean $p$ and variance $p(1-p)$.</p>",
   "ask": {
    "q": "X is 1 with probability 0.3, else 0. What is Var(X)?",
    "explain": "So: $0.21$",
    "hint": "p times (1 − p).",
    "route": [
     "Use the formula: $p(1-p)$",
     "Put it in: $0.3\\cdot0.7$",
     "So: $0.21$"
    ],
    "example": "$p=0.5$: variance 0.25",
    "type": "number",
    "answer": 0.21,
    "tol": 0.001
   }
  },
  {
   "t": "<p>A coin-like event (1 with probability $p$, else 0) has mean $p$ and variance $p(1-p)$.</p>",
   "ask": {
    "q": "A click happens with probability 0.1. How many clicks do you expect from 200 views?",
    "explain": "So: $20$",
    "hint": "n times p.",
    "route": [
     "Each view adds p on average.",
     "Multiply: $200\\cdot0.1$",
     "So: $20$"
    ],
    "example": "$p=0.5$: variance 0.25",
    "type": "number",
    "answer": 20
   }
  },
  {
   "t": "<p>A coin-like event (1 with probability $p$, else 0) has mean $p$ and variance $p(1-p)$.</p>",
   "ask": {
    "q": "For which p is the variance p(1 − p) largest?",
    "explain": "Compare: $0.9\\cdot0.1=0.09$",
    "hint": "Try the options.",
    "route": [
     "Try the ends: $0\\cdot1 = 0$",
     "Try the middle: $0.5\\cdot0.5 = 0.25$",
     "Compare: $0.9\\cdot0.1=0.09$"
    ],
    "example": "$p=0.5$: variance 0.25",
    "type": "choice",
    "options": [
     "0",
     "1",
     "0.9",
     "0.5"
    ],
    "answer": 3
   }
  }
 ],
 "combinatorics": [
  {
   "t": "<p><b>Product rule:</b> if one choice has $m$ options and the next has $n$, there are $m \\cdot n$ results.</p>",
   "ask": {
    "q": "3 shirts and 4 trousers: how many outfits?",
    "explain": "Multiply: $3\\cdot4=12$",
    "hint": "Multiply.",
    "route": [
     "Choose a shirt: $3$",
     "Then trousers: $4$",
     "Multiply: $3\\cdot4=12$"
    ],
    "example": "3 shirts, 2 trousers: 6",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p><b>Product rule:</b> if one choice has $m$ options and the next has $n$, there are $m \\cdot n$ results.</p>",
   "ask": {
    "q": "A code has 2 digits (0 to 9), repeats allowed. How many codes?",
    "explain": "Multiply: $100$",
    "hint": "10 choices each time.",
    "route": [
     "First digit: $10$",
     "Second digit: $10$",
     "Multiply: $100$"
    ],
    "example": "3 shirts, 2 trousers: 6",
    "type": "number",
    "answer": 100
   }
  },
  {
   "t": "<p><b>Product rule:</b> if one choice has $m$ options and the next has $n$, there are $m \\cdot n$ results.</p>",
   "ask": {
    "q": "You flip a coin 5 times. How many different sequences?",
    "explain": "So: $32$",
    "hint": "2 choices each flip.",
    "route": [
     "Each flip has two results.",
     "Five flips: $2^5$",
     "So: $32$"
    ],
    "example": "3 shirts, 2 trousers: 6",
    "type": "number",
    "answer": 32
   }
  },
  {
   "t": "<p><b>Product rule:</b> if one choice has $m$ options and the next has $n$, there are $m \\cdot n$ results.</p>",
   "ask": {
    "q": "A grid search tries 3 depths and 5 learning rates. How many models?",
    "explain": "Multiply: $15$",
    "hint": "Every depth with every rate.",
    "route": [
     "Depths: $3$",
     "Rates: $5$",
     "Multiply: $15$"
    ],
    "example": "3 shirts, 2 trousers: 6",
    "type": "number",
    "answer": 15
   }
  },
  {
   "t": "<p><b>Factorial</b> $n!$ counts the orders of $n$ different items.</p>",
   "ask": {
    "q": "What is 4!?",
    "explain": "So: $24$",
    "hint": "Multiply 4 down to 1.",
    "route": [
     "Write it out: $4\\cdot3\\cdot2\\cdot1$",
     "Multiply: $12\\cdot2$",
     "So: $24$"
    ],
    "example": "$3! = 3\\cdot2\\cdot1 = 6$",
    "type": "number",
    "answer": 24
   }
  },
  {
   "t": "<p><b>Factorial</b> $n!$ counts the orders of $n$ different items.</p>",
   "ask": {
    "q": "In how many orders can 5 people stand in a line?",
    "explain": "So: $120$",
    "hint": "5 factorial.",
    "route": [
     "First place has 5 choices, then 4, and so on. $5!$",
     "Multiply: $5\\cdot4\\cdot3\\cdot2\\cdot1$",
     "So: $120$"
    ],
    "example": "$3! = 3\\cdot2\\cdot1 = 6$",
    "type": "number",
    "answer": 120
   }
  },
  {
   "t": "<p><b>Factorial</b> $n!$ counts the orders of $n$ different items.</p>",
   "ask": {
    "q": "What is 0!?",
    "explain": "So: $0! = 1$",
    "hint": "There is one way to arrange nothing.",
    "route": [
     "Count the orders of an empty list.",
     "There is exactly one: do nothing.",
     "So: $0! = 1$"
    ],
    "example": "$3! = 3\\cdot2\\cdot1 = 6$",
    "type": "number",
    "answer": 1
   }
  },
  {
   "t": "<p><b>Factorial</b> $n!$ counts the orders of $n$ different items.</p>",
   "ask": {
    "q": "What is 6! / 5!?",
    "explain": "So: $6$",
    "hint": "Almost everything cancels.",
    "route": [
     "Write the top: $6! = 6\\cdot5!$",
     "Cancel: $\\frac{6\\cdot5!}{5!}$",
     "So: $6$"
    ],
    "example": "$3! = 3\\cdot2\\cdot1 = 6$",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p><b>Permutations</b>: pick $k$ of $n$ when order matters. Multiply $k$ falling numbers.</p>",
   "ask": {
    "q": "Gold and silver among 6 runners: how many results?",
    "explain": "Multiply: $30$",
    "hint": "Order matters.",
    "route": [
     "Gold has 6 choices: $6$",
     "Silver has the rest: $5$",
     "Multiply: $30$"
    ],
    "example": "Gold and silver from 5: $5\\cdot4=20$",
    "type": "number",
    "answer": 30
   }
  },
  {
   "t": "<p><b>Permutations</b>: pick $k$ of $n$ when order matters. Multiply $k$ falling numbers.</p>",
   "ask": {
    "q": "President and secretary from 10 people: how many ways?",
    "explain": "Multiply: $90$",
    "hint": "The roles differ.",
    "route": [
     "President: $10$",
     "Secretary: $9$",
     "Multiply: $90$"
    ],
    "example": "Gold and silver from 5: $5\\cdot4=20$",
    "type": "number",
    "answer": 90
   }
  },
  {
   "t": "<p><b>Permutations</b>: pick $k$ of $n$ when order matters. Multiply $k$ falling numbers.</p>",
   "ask": {
    "q": "A 3-letter word from A, B, C, D without repeats: how many?",
    "explain": "Multiply: $24$",
    "hint": "4, then 3, then 2.",
    "route": [
     "First letter: $4$",
     "Next two: $3, 2$",
     "Multiply: $24$"
    ],
    "example": "Gold and silver from 5: $5\\cdot4=20$",
    "type": "number",
    "answer": 24
   }
  },
  {
   "t": "<p><b>Permutations</b>: pick $k$ of $n$ when order matters. Multiply $k$ falling numbers.</p>",
   "ask": {
    "q": "When does order matter?",
    "explain": "In the other cases the set is the same.",
    "hint": "Ask if swapping changes the result.",
    "route": [
     "Swap two chosen items.",
     "Prizes: swapping changes who won.",
     "In the other cases the set is the same."
    ],
    "example": "Gold and silver from 5: $5\\cdot4=20$",
    "type": "choice",
    "options": [
     "choosing a team of 3",
     "picking 2 toppings",
     "drawing a hand of cards",
     "assigning first and second prize"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p><b>Combinations</b>: pick $k$ of $n$ when order does not matter: $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.</p>",
   "ask": {
    "q": "How many ways to choose 2 people from 5?",
    "explain": "So: $10$",
    "hint": "Order does not matter.",
    "route": [
     "Ordered picks: $5\\cdot4=20$",
     "Each pair counted twice: $20\\div2$",
     "So: $10$"
    ],
    "example": "$\\binom{4}{2} = 6$",
    "type": "number",
    "answer": 10
   }
  },
  {
   "t": "<p><b>Combinations</b>: pick $k$ of $n$ when order does not matter: $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.</p>",
   "ask": {
    "q": "What is C(6, 2)?",
    "explain": "So: $15$",
    "hint": "6 times 5, halved.",
    "route": [
     "Use the formula: $\\frac{6\\cdot5}{2\\cdot1}$",
     "Compute: $\\frac{30}{2}$",
     "So: $15$"
    ],
    "example": "$\\binom{4}{2} = 6$",
    "type": "number",
    "answer": 15
   }
  },
  {
   "t": "<p><b>Combinations</b>: pick $k$ of $n$ when order does not matter: $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.</p>",
   "ask": {
    "q": "How many teams of 3 from 5 players?",
    "explain": "So: $10$",
    "hint": "Divide by 3!.",
    "route": [
     "Ordered picks: $5\\cdot4\\cdot3=60$",
     "Divide by the orders: $60\\div6$",
     "So: $10$"
    ],
    "example": "$\\binom{4}{2} = 6$",
    "type": "number",
    "answer": 10
   }
  },
  {
   "t": "<p><b>Combinations</b>: pick $k$ of $n$ when order does not matter: $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.</p>",
   "ask": {
    "q": "A model has 8 features. How many different pairs of features?",
    "explain": "So: $28$",
    "hint": "C(8, 2).",
    "route": [
     "Ordered pairs: $8\\cdot7=56$",
     "Halve: $56\\div2$",
     "So: $28$"
    ],
    "example": "$\\binom{4}{2} = 6$",
    "type": "number",
    "answer": 28
   }
  },
  {
   "t": "<p><b>Probability by counting:</b> favourable ways ÷ all ways.</p>",
   "ask": {
    "q": "3 coin flips: what is the probability of exactly 2 heads?",
    "explain": "Divide: $3\\div8=0.375$",
    "hint": "C(3, 2) out of 8.",
    "route": [
     "All sequences: $2^3=8$",
     "With two heads: $\\binom32=3$",
     "Divide: $3\\div8=0.375$"
    ],
    "example": "Two heads in 2 flips: $\\frac14$",
    "type": "number",
    "answer": 0.375,
    "tol": 0.001
   }
  },
  {
   "t": "<p><b>Probability by counting:</b> favourable ways ÷ all ways.</p>",
   "ask": {
    "q": "4 coin flips: how many sequences have exactly 2 heads?",
    "explain": "So: $6$",
    "hint": "Choose which flips are heads.",
    "route": [
     "Choose 2 of 4 positions: $\\binom42$",
     "Compute: $\\frac{4\\cdot3}{2}$",
     "So: $6$"
    ],
    "example": "Two heads in 2 flips: $\\frac14$",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p><b>Probability by counting:</b> favourable ways ÷ all ways.</p>",
   "ask": {
    "q": "Choose 2 of 4 cards, one of them is the ace. What is the probability you get the ace?",
    "explain": "Divide: $3\\div6=0.5$",
    "hint": "Count pairs with the ace.",
    "route": [
     "All pairs: $\\binom42=6$",
     "Pairs with the ace: $3$",
     "Divide: $3\\div6=0.5$"
    ],
    "example": "Two heads in 2 flips: $\\frac14$",
    "type": "number",
    "answer": 0.5,
    "tol": 0.001
   }
  },
  {
   "t": "<p><b>Probability by counting:</b> favourable ways ÷ all ways.</p>",
   "ask": {
    "q": "Two dice: what is the probability of a double?",
    "explain": "Divide: $6\\div36 \\approx 0.17$",
    "hint": "6 doubles out of 36. Round to 2 decimals.",
    "route": [
     "All results: $6\\cdot6=36$",
     "Doubles: $6$",
     "Divide: $6\\div36 \\approx 0.17$"
    ],
    "example": "Two heads in 2 flips: $\\frac14$",
    "type": "number",
    "answer": 0.17,
    "tol": 0.006
   }
  }
 ],
 "markov-chains": [
  {
   "t": "<p>In a <b>Markov chain</b> the next state depends only on the current state.</p>",
   "ask": {
    "q": "From sunny, P(sunny) = 0.9. What is P(rainy)?",
    "explain": "So: $0.1$",
    "hint": "The row adds to 1.",
    "route": [
     "The two options cover everything.",
     "Subtract: $1-0.9$",
     "So: $0.1$"
    ],
    "example": "Weather: sunny → sunny 0.9",
    "type": "number",
    "answer": 0.1,
    "tol": 0.001
   }
  },
  {
   "t": "<p>In a <b>Markov chain</b> the next state depends only on the current state.</p>",
   "ask": {
    "q": "A row of a transition matrix is 0.2, 0.5, ?. What is the missing number?",
    "explain": "So: $0.3$",
    "hint": "The row adds to 1.",
    "route": [
     "Add the known ones: $0.2+0.5=0.7$",
     "Subtract from one: $1-0.7$",
     "So: $0.3$"
    ],
    "example": "Weather: sunny → sunny 0.9",
    "type": "number",
    "answer": 0.3,
    "tol": 0.001
   }
  },
  {
   "t": "<p>In a <b>Markov chain</b> the next state depends only on the current state.</p>",
   "ask": {
    "q": "What does the next state depend on?",
    "explain": "History adds nothing more.",
    "hint": "That is the Markov property.",
    "route": [
     "Recall the definition.",
     "The past is summed up in the current state.",
     "History adds nothing more."
    ],
    "example": "Weather: sunny → sunny 0.9",
    "type": "choice",
    "options": [
     "the whole history",
     "the first state",
     "only the current state",
     "nothing"
    ],
    "answer": 2
   }
  },
  {
   "t": "<p>In a <b>Markov chain</b> the next state depends only on the current state.</p>",
   "ask": {
    "q": "A chain has 3 states. How many entries are in its transition matrix?",
    "explain": "Multiply: $9$",
    "hint": "From each state to each state.",
    "route": [
     "Rows: $3$",
     "Columns: $3$",
     "Multiply: $9$"
    ],
    "example": "Weather: sunny → sunny 0.9",
    "type": "number",
    "answer": 9
   }
  },
  {
   "t": "<p>Two steps: <b>multiply along each path</b>, then add the paths.</p>",
   "ask": {
    "q": "With P(S→S)=0.9, what is the probability of two sunny days in a row from sunny?",
    "explain": "Multiply: $0.81$",
    "hint": "Multiply along the path.",
    "route": [
     "First step: $0.9$",
     "Second step: $0.9$",
     "Multiply: $0.81$"
    ],
    "example": "sunny → sunny → sunny: $0.9\\cdot0.9$",
    "type": "number",
    "answer": 0.81,
    "tol": 0.001
   }
  },
  {
   "t": "<p>Two steps: <b>multiply along each path</b>, then add the paths.</p>",
   "ask": {
    "q": "P(S→S)=0.9, P(S→R)=0.1, P(R→S)=0.5. Starting sunny, what is P(sunny in 2 days)?",
    "explain": "Add: $0.86$",
    "hint": "Two paths.",
    "route": [
     "Through sunny: $0.9\\cdot0.9=0.81$",
     "Through rainy: $0.1\\cdot0.5=0.05$",
     "Add: $0.86$"
    ],
    "example": "sunny → sunny → sunny: $0.9\\cdot0.9$",
    "type": "number",
    "answer": 0.86,
    "tol": 0.001
   }
  },
  {
   "t": "<p>Two steps: <b>multiply along each path</b>, then add the paths.</p>",
   "ask": {
    "q": "Same chain: starting sunny, what is P(rainy in 2 days)?",
    "explain": "So: $1-0.86=0.14$",
    "hint": "It is 1 minus sunny.",
    "route": [
     "Sunny in two days: $0.86$",
     "Everything adds to one.",
     "So: $1-0.86=0.14$"
    ],
    "example": "sunny → sunny → sunny: $0.9\\cdot0.9$",
    "type": "number",
    "answer": 0.14,
    "tol": 0.001
   }
  },
  {
   "t": "<p>Two steps: <b>multiply along each path</b>, then add the paths.</p>",
   "ask": {
    "q": "Same chain: starting rainy, P(R→R)=0.5. What is P(rainy, rainy) for the next two days?",
    "explain": "Multiply: $0.25$",
    "hint": "Multiply along the path.",
    "route": [
     "First step: $0.5$",
     "Second step: $0.5$",
     "Multiply: $0.25$"
    ],
    "example": "sunny → sunny → sunny: $0.9\\cdot0.9$",
    "type": "number",
    "answer": 0.25,
    "tol": 0.001
   }
  },
  {
   "t": "<p>A whole <b>distribution</b> moves one step by $\\pi_{new} = \\pi P$.</p>",
   "ask": {
    "q": "Now 0.5 sunny, 0.5 rainy. P(S→S)=0.9, P(R→S)=0.5. What is P(sunny) next?",
    "explain": "Add: $0.7$",
    "hint": "Weight each row.",
    "route": [
     "From sunny: $0.5\\cdot0.9=0.45$",
     "From rainy: $0.5\\cdot0.5=0.25$",
     "Add: $0.7$"
    ],
    "example": "Half and half: average the two rows",
    "type": "number",
    "answer": 0.7,
    "tol": 0.001
   }
  },
  {
   "t": "<p>A whole <b>distribution</b> moves one step by $\\pi_{new} = \\pi P$.</p>",
   "ask": {
    "q": "Now 1.0 rainy, P(R→S)=0.5. What is P(sunny) next?",
    "explain": "So: $0.5$",
    "hint": "Only one row counts.",
    "route": [
     "From sunny nothing comes.",
     "From rainy: $1\\cdot0.5$",
     "So: $0.5$"
    ],
    "example": "Half and half: average the two rows",
    "type": "number",
    "answer": 0.5,
    "tol": 0.001
   }
  },
  {
   "t": "<p>A whole <b>distribution</b> moves one step by $\\pi_{new} = \\pi P$.</p>",
   "ask": {
    "q": "100 users: active stays active 0.8, inactive returns 0.1. With 50 and 50, how many are active next month?",
    "explain": "Add: $45$",
    "hint": "Count from both groups.",
    "route": [
     "Stay active: $50\\cdot0.8=40$",
     "Return: $50\\cdot0.1=5$",
     "Add: $45$"
    ],
    "example": "Half and half: average the two rows",
    "type": "number",
    "answer": 45
   }
  },
  {
   "t": "<p>A whole <b>distribution</b> moves one step by $\\pi_{new} = \\pi P$.</p>",
   "ask": {
    "q": "Same users: how many are inactive next month?",
    "explain": "So: $100-45=55$",
    "hint": "The total stays 100.",
    "route": [
     "Active next month: $45$",
     "The total is 100.",
     "So: $100-45=55$"
    ],
    "example": "Half and half: average the two rows",
    "type": "number",
    "answer": 55
   }
  },
  {
   "t": "<p>The <b>steady state</b> stays the same after a step. For two states: $\\pi_A = \\frac{b}{a+b}$.</p>",
   "ask": {
    "q": "a = P(A→B) = 0.2 and b = P(B→A) = 0.6. What is the steady share of A?",
    "explain": "So: $0.75$",
    "hint": "b divided by a + b.",
    "route": [
     "Use the formula: $\\frac{b}{a+b}$",
     "Put them in: $\\frac{0.6}{0.8}$",
     "So: $0.75$"
    ],
    "example": "$a=0.1$, $b=0.5$: $\\pi_S = \\frac{5}{6}$",
    "type": "number",
    "answer": 0.75,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>steady state</b> stays the same after a step. For two states: $\\pi_A = \\frac{b}{a+b}$.</p>",
   "ask": {
    "q": "Same chain: what is the steady share of B?",
    "explain": "So: $0.25$",
    "hint": "Shares add to 1.",
    "route": [
     "Share of A: $0.75$",
     "Shares add to one.",
     "So: $0.25$"
    ],
    "example": "$a=0.1$, $b=0.5$: $\\pi_S = \\frac{5}{6}$",
    "type": "number",
    "answer": 0.25,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>steady state</b> stays the same after a step. For two states: $\\pi_A = \\frac{b}{a+b}$.</p>",
   "ask": {
    "q": "a = 0.3 and b = 0.3. What is the steady share of A?",
    "explain": "Symmetry gives half each.",
    "hint": "Both directions are equal.",
    "route": [
     "Use the formula: $\\frac{0.3}{0.6}$",
     "Divide: $0.5$",
     "Symmetry gives half each."
    ],
    "example": "$a=0.1$, $b=0.5$: $\\pi_S = \\frac{5}{6}$",
    "type": "number",
    "answer": 0.5,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>steady state</b> stays the same after a step. For two states: $\\pi_A = \\frac{b}{a+b}$.</p>",
   "ask": {
    "q": "In the steady state, another step...",
    "explain": "So nothing changes.",
    "hint": "That is what steady means.",
    "route": [
     "The equation is: $\\pi P = \\pi$",
     "One step gives the same vector.",
     "So nothing changes."
    ],
    "example": "$a=0.1$, $b=0.5$: $\\pi_S = \\frac{5}{6}$",
    "type": "choice",
    "options": [
     "resets to the start",
     "doubles the values",
     "empties one state",
     "leaves the distribution unchanged"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>An <b>absorbing state</b> keeps you forever: it goes to itself with probability 1.</p>",
   "ask": {
    "q": "Which row belongs to an absorbing state?",
    "explain": "The other entry is zero.",
    "hint": "Look for probability 1 of staying.",
    "route": [
     "Absorbing means never leaving.",
     "The chance to stay is one.",
     "The other entry is zero."
    ],
    "example": "Churned customers who never return",
    "type": "choice",
    "options": [
     "0 and 1 to itself",
     "0.5 and 0.5",
     "0.9 and 0.1",
     "0.1 and 0.9"
    ],
    "answer": 0
   }
  },
  {
   "t": "<p>An <b>absorbing state</b> keeps you forever: it goes to itself with probability 1.</p>",
   "ask": {
    "q": "From state A you stay with 0.5 and are absorbed with 0.5. What is P(still in A after 3 steps)?",
    "explain": "So: $0.125$",
    "hint": "Stay three times.",
    "route": [
     "Stay once: $0.5$",
     "Three times: $0.5^3$",
     "So: $0.125$"
    ],
    "example": "Churned customers who never return",
    "type": "number",
    "answer": 0.125,
    "tol": 0.001
   }
  },
  {
   "t": "<p>An <b>absorbing state</b> keeps you forever: it goes to itself with probability 1.</p>",
   "ask": {
    "q": "Same chain: what is P(absorbed within 3 steps)?",
    "explain": "So: $1-0.125=0.875$",
    "hint": "1 minus still there.",
    "route": [
     "Still in A: $0.125$",
     "The rest were absorbed.",
     "So: $1-0.125=0.875$"
    ],
    "example": "Churned customers who never return",
    "type": "number",
    "answer": 0.875,
    "tol": 0.001
   }
  },
  {
   "t": "<p>An <b>absorbing state</b> keeps you forever: it goes to itself with probability 1.</p>",
   "ask": {
    "q": "Same chain: what is the expected number of steps until absorption?",
    "explain": "So: $2$",
    "hint": "1 divided by the chance to leave.",
    "route": [
     "Chance to leave each step: $0.5$",
     "Expected wait: $1\\div0.5$",
     "So: $2$"
    ],
    "example": "Churned customers who never return",
    "type": "number",
    "answer": 2
   }
  }
 ],
 "logistic-regression": [
  {
   "t": "<p>In <b>multiple regression</b> add each input times its coefficient, plus the intercept.</p>",
   "ask": {
    "q": "y = 5 + 2x₁ + 3x₂. What is y for x₁ = 4, x₂ = 1?",
    "explain": "Add: $16$",
    "hint": "Plug both in.",
    "route": [
     "Put the values in: $5+2\\cdot4+3\\cdot1$",
     "Multiply: $5+8+3$",
     "Add: $16$"
    ],
    "example": "$10 + 2\\cdot3 + 1\\cdot4 = 20$",
    "type": "number",
    "answer": 16
   }
  },
  {
   "t": "<p>In <b>multiple regression</b> add each input times its coefficient, plus the intercept.</p>",
   "ask": {
    "q": "y = 100 + 10·rooms − 2·age. What is y for 3 rooms, age 5?",
    "explain": "So: $120$",
    "hint": "The age term lowers it.",
    "route": [
     "Put them in: $100+10\\cdot3-2\\cdot5$",
     "Multiply: $100+30-10$",
     "So: $120$"
    ],
    "example": "$10 + 2\\cdot3 + 1\\cdot4 = 20$",
    "type": "number",
    "answer": 120
   }
  },
  {
   "t": "<p>In <b>multiple regression</b> add each input times its coefficient, plus the intercept.</p>",
   "ask": {
    "q": "y = 1 + 0.5x₁ + 0x₂. What is y for x₁ = 10, x₂ = 99?",
    "explain": "So: $6$",
    "hint": "A zero coefficient has no effect.",
    "route": [
     "Put them in: $1+0.5\\cdot10+0\\cdot99$",
     "Compute: $1+5+0$",
     "So: $6$"
    ],
    "example": "$10 + 2\\cdot3 + 1\\cdot4 = 20$",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p>In <b>multiple regression</b> add each input times its coefficient, plus the intercept.</p>",
   "ask": {
    "q": "The model predicts 20 and the true value is 23. What is the residual (true − predicted)?",
    "explain": "So: $3$",
    "hint": "Subtract the prediction.",
    "route": [
     "Write it: $e = y - \\hat y$",
     "Put them in: $23-20$",
     "So: $3$"
    ],
    "example": "$10 + 2\\cdot3 + 1\\cdot4 = 20$",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>A <b>coefficient</b> is the effect of one input while the others stay fixed.</p>",
   "ask": {
    "q": "y = 5 + 2x₁ + 3x₂. x₂ stays fixed and x₁ grows by 4. How much does y change?",
    "explain": "So: $8$",
    "hint": "Only the x₁ term changes.",
    "route": [
     "The coefficient is: $b_1=2$",
     "Multiply by the change: $2\\cdot4$",
     "So: $8$"
    ],
    "example": "$b_1 = 2$: one more unit of $x_1$ adds 2",
    "type": "number",
    "answer": 8
   }
  },
  {
   "t": "<p>A <b>coefficient</b> is the effect of one input while the others stay fixed.</p>",
   "ask": {
    "q": "price = 50 + 3·size. Size grows by 10. How much does price change?",
    "explain": "So: $30$",
    "hint": "Coefficient times change.",
    "route": [
     "The coefficient is: $3$",
     "Times the change: $3\\cdot10$",
     "So: $30$"
    ],
    "example": "$b_1 = 2$: one more unit of $x_1$ adds 2",
    "type": "number",
    "answer": 30
   }
  },
  {
   "t": "<p>A <b>coefficient</b> is the effect of one input while the others stay fixed.</p>",
   "ask": {
    "q": "A coefficient of −2 for age means...",
    "explain": "The prediction moves by the coefficient.",
    "hint": "Think of one more year.",
    "route": [
     "Raise age by one.",
     "The other inputs stay the same.",
     "The prediction moves by the coefficient."
    ],
    "example": "$b_1 = 2$: one more unit of $x_1$ adds 2",
    "type": "choice",
    "options": [
     "age is 2 percent of the price",
     "older always means exactly 2",
     "each extra year lowers the prediction by 2, other inputs fixed",
     "the model is wrong"
    ],
    "answer": 2
   }
  },
  {
   "t": "<p>A <b>coefficient</b> is the effect of one input while the others stay fixed.</p>",
   "ask": {
    "q": "Two inputs that almost copy each other cause...",
    "explain": "So the coefficients swing.",
    "hint": "The model cannot split the credit.",
    "route": [
     "Both carry the same information.",
     "Many splits of the credit fit equally well.",
     "So the coefficients swing."
    ],
    "example": "$b_1 = 2$: one more unit of $x_1$ adds 2",
    "type": "choice",
    "options": [
     "a perfect model",
     "no intercept",
     "negative predictions only",
     "unstable coefficients (multicollinearity)"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>The <b>sigmoid</b> $p = \\frac{1}{1+e^{-z}}$ turns any score into a number between 0 and 1.</p>",
   "ask": {
    "q": "What is the sigmoid of z = 0?",
    "explain": "So: $0.5$",
    "hint": "e to the 0 is 1.",
    "route": [
     "Put it in: $\\frac{1}{1+e^0}$",
     "Simplify: $\\frac{1}{2}$",
     "So: $0.5$"
    ],
    "example": "$z = 0$ gives 0.5",
    "type": "number",
    "answer": 0.5,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>sigmoid</b> $p = \\frac{1}{1+e^{-z}}$ turns any score into a number between 0 and 1.</p>",
   "ask": {
    "q": "z = b0 + b1·x with b0 = −6, b1 = 2. What is z for x = 4?",
    "explain": "So: $2$",
    "hint": "Linear part first.",
    "route": [
     "Put it in: $-6+2\\cdot4$",
     "Compute: $-6+8$",
     "So: $2$"
    ],
    "example": "$z = 0$ gives 0.5",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p>The <b>sigmoid</b> $p = \\frac{1}{1+e^{-z}}$ turns any score into a number between 0 and 1.</p>",
   "ask": {
    "q": "b0 = −6, b1 = 2. At which x is the probability exactly 0.5?",
    "explain": "So: $x=3$",
    "hint": "That is where z = 0.",
    "route": [
     "Set the score to zero: $-6+2x=0$",
     "Move the constant: $2x=6$",
     "So: $x=3$"
    ],
    "example": "$z = 0$ gives 0.5",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>The <b>sigmoid</b> $p = \\frac{1}{1+e^{-z}}$ turns any score into a number between 0 and 1.</p>",
   "ask": {
    "q": "A very large positive z gives a probability near...",
    "explain": "So the probability nears one.",
    "hint": "The exponential term vanishes.",
    "route": [
     "Look at: $e^{-z} \\to 0$",
     "The bottom becomes one.",
     "So the probability nears one."
    ],
    "example": "$z = 0$ gives 0.5",
    "type": "choice",
    "options": [
     "0",
     "0.5",
     "−1",
     "1"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p><b>Odds</b> are $\\frac{p}{1-p}$. A probability of 0.8 gives odds 4.</p>",
   "ask": {
    "q": "p = 0.8. What are the odds?",
    "explain": "So: $4$",
    "hint": "p over 1 − p.",
    "route": [
     "Write it: $\\frac{p}{1-p}$",
     "Put it in: $\\frac{0.8}{0.2}$",
     "So: $4$"
    ],
    "example": "$p=0.5$ → odds 1",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p><b>Odds</b> are $\\frac{p}{1-p}$. A probability of 0.8 gives odds 4.</p>",
   "ask": {
    "q": "p = 0.2. What are the odds?",
    "explain": "So: $0.25$",
    "hint": "p over 1 − p.",
    "route": [
     "Write it: $\\frac{0.2}{0.8}$",
     "Divide.",
     "So: $0.25$"
    ],
    "example": "$p=0.5$ → odds 1",
    "type": "number",
    "answer": 0.25,
    "tol": 0.001
   }
  },
  {
   "t": "<p><b>Odds</b> are $\\frac{p}{1-p}$. A probability of 0.8 gives odds 4.</p>",
   "ask": {
    "q": "The odds are 3. What is the probability?",
    "explain": "So: $0.75$",
    "hint": "odds ÷ (1 + odds).",
    "route": [
     "Use: $p=\\frac{o}{1+o}$",
     "Put it in: $\\frac{3}{4}$",
     "So: $0.75$"
    ],
    "example": "$p=0.5$ → odds 1",
    "type": "number",
    "answer": 0.75,
    "tol": 0.001
   }
  },
  {
   "t": "<p><b>Odds</b> are $\\frac{p}{1-p}$. A probability of 0.8 gives odds 4.</p>",
   "ask": {
    "q": "The odds are 2 and e^b = 3. What are the odds after x goes up by 1?",
    "explain": "So: $6$",
    "hint": "Multiply the odds.",
    "route": [
     "One unit multiplies the odds.",
     "Multiply: $2\\cdot3$",
     "So: $6$"
    ],
    "example": "$p=0.5$ → odds 1",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p>To <b>classify</b>, compare $p$ with a threshold, often 0.5.</p>",
   "ask": {
    "q": "p = 0.7 with threshold 0.5. The prediction is...",
    "explain": "So the class is yes.",
    "hint": "Compare with the threshold.",
    "route": [
     "Compare: $0.7 > 0.5$",
     "Above the threshold means yes.",
     "So the class is yes."
    ],
    "example": "$p = 0.7$ → yes",
    "type": "choice",
    "options": [
     "yes",
     "no",
     "unknown",
     "both"
    ],
    "answer": 0
   }
  },
  {
   "t": "<p>To <b>classify</b>, compare $p$ with a threshold, often 0.5.</p>",
   "ask": {
    "q": "p = 0.7 with threshold 0.9. The prediction is...",
    "explain": "So the class is no.",
    "hint": "A stricter threshold.",
    "route": [
     "Compare: $0.7 < 0.9$",
     "Below the threshold means no.",
     "So the class is no."
    ],
    "example": "$p = 0.7$ → yes",
    "type": "choice",
    "options": [
     "yes",
     "no",
     "unknown",
     "both"
    ],
    "answer": 1
   }
  },
  {
   "t": "<p>To <b>classify</b>, compare $p$ with a threshold, often 0.5.</p>",
   "ask": {
    "q": "Probabilities 0.2, 0.6, 0.9, 0.4 with threshold 0.5: how many are predicted yes?",
    "explain": "So: $2$",
    "hint": "Count the ones above 0.5.",
    "route": [
     "Check each against the threshold.",
     "Above are: $0.6,\\ 0.9$",
     "So: $2$"
    ],
    "example": "$p = 0.7$ → yes",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p>To <b>classify</b>, compare $p$ with a threshold, often 0.5.</p>",
   "ask": {
    "q": "Why not use a straight line for yes/no?",
    "explain": "So it leaves the range.",
    "hint": "A line never stops.",
    "route": [
     "A probability lives between zero and one.",
     "A line goes on forever.",
     "So it leaves the range."
    ],
    "example": "$p = 0.7$ → yes",
    "type": "choice",
    "options": [
     "it cannot use numbers",
     "it has no intercept",
     "it is too slow",
     "it can give values below 0 or above 1"
    ],
    "answer": 3
   }
  }
 ],
 "likelihood-cross-entropy": [
  {
   "t": "<p>The <b>likelihood</b> of independent results is the product of their probabilities.</p>",
   "ask": {
    "q": "p = 0.6. What is the likelihood of two heads?",
    "explain": "So: $0.36$",
    "hint": "Multiply.",
    "route": [
     "Each head has: $0.6$",
     "Independent flips multiply: $0.6\\cdot0.6$",
     "So: $0.36$"
    ],
    "example": "$p=0.5$, two heads: 0.25",
    "type": "number",
    "answer": 0.36,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>likelihood</b> of independent results is the product of their probabilities.</p>",
   "ask": {
    "q": "p = 0.6. What is the likelihood of one head then one tail?",
    "explain": "Multiply: $0.24$",
    "hint": "Tail has 0.4.",
    "route": [
     "Head: $0.6$",
     "Tail: $0.4$",
     "Multiply: $0.24$"
    ],
    "example": "$p=0.5$, two heads: 0.25",
    "type": "number",
    "answer": 0.24,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>likelihood</b> of independent results is the product of their probabilities.</p>",
   "ask": {
    "q": "p = 0.5. What is the likelihood of 3 heads?",
    "explain": "So: $0.125$",
    "hint": "0.5 three times.",
    "route": [
     "Each head: $0.5$",
     "Multiply three: $0.5^3$",
     "So: $0.125$"
    ],
    "example": "$p=0.5$, two heads: 0.25",
    "type": "number",
    "answer": 0.125,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>likelihood</b> of independent results is the product of their probabilities.</p>",
   "ask": {
    "q": "You saw heads, heads, heads. Which p gives the higher likelihood?",
    "explain": "So the largest p wins.",
    "hint": "Cube each option.",
    "route": [
     "The likelihood is: $p^3$",
     "It grows with p.",
     "So the largest p wins."
    ],
    "example": "$p=0.5$, two heads: 0.25",
    "type": "choice",
    "options": [
     "0.5",
     "0.2",
     "0.1",
     "0.9"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>The <b>maximum likelihood</b> estimate of a coin's chance is the share of heads.</p>",
   "ask": {
    "q": "7 heads in 10 flips. What is the estimate of p?",
    "explain": "Divide: $0.7$",
    "hint": "Share of heads.",
    "route": [
     "Count heads: $7$",
     "Count flips: $10$",
     "Divide: $0.7$"
    ],
    "example": "7 of 10 → 0.7",
    "type": "number",
    "answer": 0.7,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>maximum likelihood</b> estimate of a coin's chance is the share of heads.</p>",
   "ask": {
    "q": "30 clicks in 200 views. What is the estimated click probability?",
    "explain": "Divide: $0.15$",
    "hint": "Share of clicks.",
    "route": [
     "Clicks: $30$",
     "Views: $200$",
     "Divide: $0.15$"
    ],
    "example": "7 of 10 → 0.7",
    "type": "number",
    "answer": 0.15,
    "tol": 0.001
   }
  },
  {
   "t": "<p>The <b>maximum likelihood</b> estimate of a coin's chance is the share of heads.</p>",
   "ask": {
    "q": "0 heads in 5 flips. What is the estimate of p?",
    "explain": "Divide: $0$",
    "hint": "The share is zero.",
    "route": [
     "Heads: $0$",
     "Flips: $5$",
     "Divide: $0$"
    ],
    "example": "7 of 10 → 0.7",
    "type": "number",
    "answer": 0
   }
  },
  {
   "t": "<p>The <b>maximum likelihood</b> estimate of a coin's chance is the share of heads.</p>",
   "ask": {
    "q": "Values 2, 4, 9 from a normal distribution. What is the estimate of the mean?",
    "explain": "Divide: $15\\div3=5$",
    "hint": "The average.",
    "route": [
     "The estimate is the sample mean.",
     "Add: $2+4+9=15$",
     "Divide: $15\\div3=5$"
    ],
    "example": "7 of 10 → 0.7",
    "type": "number",
    "answer": 5
   }
  },
  {
   "t": "<p>We use <b>log-likelihood</b>: the log turns a product into a sum and keeps the maximum in place.</p>",
   "ask": {
    "q": "Why take the log of the likelihood?",
    "explain": "Sums are easier and safer to compute.",
    "hint": "Remember the log rules.",
    "route": [
     "A likelihood is a product of many terms.",
     "The log of a product is a sum.",
     "Sums are easier and safer to compute."
    ],
    "example": "$\\ln(ab) = \\ln a + \\ln b$",
    "type": "choice",
    "options": [
     "it turns products into sums",
     "it changes which p is best",
     "it makes values positive",
     "it removes the data"
    ],
    "answer": 0
   }
  },
  {
   "t": "<p>We use <b>log-likelihood</b>: the log turns a product into a sum and keeps the maximum in place.</p>",
   "ask": {
    "q": "Does taking the log change which p is best?",
    "explain": "So the best p stays.",
    "hint": "Bigger stays bigger.",
    "route": [
     "The log is an increasing function.",
     "Order is kept.",
     "So the best p stays."
    ],
    "example": "$\\ln(ab) = \\ln a + \\ln b$",
    "type": "choice",
    "options": [
     "yes, always",
     "no, the log is increasing",
     "only for coins",
     "only if p is above 0.5"
    ],
    "answer": 1
   }
  },
  {
   "t": "<p>We use <b>log-likelihood</b>: the log turns a product into a sum and keeps the maximum in place.</p>",
   "ask": {
    "q": "The log of a probability is...",
    "explain": "So it is never positive.",
    "hint": "Probabilities are at most 1.",
    "route": [
     "A probability is at most one. $\\ln 1 = 0$",
     "Smaller numbers have negative logs.",
     "So it is never positive."
    ],
    "example": "$\\ln(ab) = \\ln a + \\ln b$",
    "type": "choice",
    "options": [
     "always positive",
     "always above 1",
     "zero or negative",
     "always 0"
    ],
    "answer": 2
   }
  },
  {
   "t": "<p>We use <b>log-likelihood</b>: the log turns a product into a sum and keeps the maximum in place.</p>",
   "ask": {
    "q": "Many small probabilities multiplied on a computer can...",
    "explain": "It can round to zero, so we add logs.",
    "hint": "The product gets tiny.",
    "route": [
     "Each factor is below one.",
     "The product shrinks fast.",
     "It can round to zero, so we add logs."
    ],
    "example": "$\\ln(ab) = \\ln a + \\ln b$",
    "type": "choice",
    "options": [
     "overflow to infinity",
     "become negative",
     "round to one",
     "underflow to zero"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p><b>Log-loss</b> for one example: $-\\ln p$ if the truth is yes, $-\\ln(1-p)$ if it is no.</p>",
   "ask": {
    "q": "The truth is yes and the model gave p = 1. What is the loss?",
    "explain": "So: $0$",
    "hint": "ln 1 is 0.",
    "route": [
     "Use the yes term: $-\\ln p$",
     "Put it in: $-\\ln 1$",
     "So: $0$"
    ],
    "example": "Truth yes, $p=1$: loss 0",
    "type": "number",
    "answer": 0
   }
  },
  {
   "t": "<p><b>Log-loss</b> for one example: $-\\ln p$ if the truth is yes, $-\\ln(1-p)$ if it is no.</p>",
   "ask": {
    "q": "The truth is yes and p = 0.5. What is the loss? (2 decimals)",
    "explain": "So: $0.69$",
    "hint": "That is ln 2.",
    "route": [
     "Use the yes term: $-\\ln 0.5$",
     "Rewrite: $\\ln 2$",
     "So: $0.69$"
    ],
    "example": "Truth yes, $p=1$: loss 0",
    "type": "number",
    "answer": 0.69,
    "tol": 0.006
   }
  },
  {
   "t": "<p><b>Log-loss</b> for one example: $-\\ln p$ if the truth is yes, $-\\ln(1-p)$ if it is no.</p>",
   "ask": {
    "q": "The truth is no and p = 0.9. What is the loss? (2 decimals)",
    "explain": "So: $2.30$",
    "hint": "Use 1 − p.",
    "route": [
     "Use the no term: $-\\ln(1-p)$",
     "Put it in: $-\\ln 0.1$",
     "So: $2.30$"
    ],
    "example": "Truth yes, $p=1$: loss 0",
    "type": "number",
    "answer": 2.3,
    "tol": 0.006
   }
  },
  {
   "t": "<p><b>Log-loss</b> for one example: $-\\ln p$ if the truth is yes, $-\\ln(1-p)$ if it is no.</p>",
   "ask": {
    "q": "The truth is yes. Which prediction has the largest loss?",
    "explain": "So the smallest p costs most.",
    "hint": "Confident and wrong costs most.",
    "route": [
     "The loss is: $-\\ln p$",
     "It grows as p falls.",
     "So the smallest p costs most."
    ],
    "example": "Truth yes, $p=1$: loss 0",
    "type": "choice",
    "options": [
     "0.5",
     "0.9",
     "0.99",
     "0.01"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p><b>Cross-entropy</b> of a model is the average log-loss. Lower is better.</p>",
   "ask": {
    "q": "Losses are 0.1, 0.5 and 0.3. What is the average loss?",
    "explain": "Divide: $0.3$",
    "hint": "Add and divide.",
    "route": [
     "Add: $0.1+0.5+0.3=0.9$",
     "Count: $3$",
     "Divide: $0.3$"
    ],
    "example": "Losses 0.2 and 0.4: average 0.3",
    "type": "number",
    "answer": 0.3,
    "tol": 0.001
   }
  },
  {
   "t": "<p><b>Cross-entropy</b> of a model is the average log-loss. Lower is better.</p>",
   "ask": {
    "q": "Model A has log-loss 0.2 and model B has 0.6. Which is better?",
    "explain": "So A fits better.",
    "hint": "Lower is better.",
    "route": [
     "Loss measures surprise.",
     "Compare: $0.2 < 0.6$",
     "So A fits better."
    ],
    "example": "Losses 0.2 and 0.4: average 0.3",
    "type": "choice",
    "options": [
     "B",
     "A",
     "they are equal",
     "cannot compare on the same data"
    ],
    "answer": 1
   }
  },
  {
   "t": "<p><b>Cross-entropy</b> of a model is the average log-loss. Lower is better.</p>",
   "ask": {
    "q": "Minimising cross-entropy is the same as...",
    "explain": "So small loss means high likelihood.",
    "hint": "Note the minus sign.",
    "route": [
     "Loss is the negative log-likelihood.",
     "A minus flips the direction.",
     "So small loss means high likelihood."
    ],
    "example": "Losses 0.2 and 0.4: average 0.3",
    "type": "choice",
    "options": [
     "minimising the likelihood",
     "maximising the loss",
     "maximising the likelihood",
     "ignoring the labels"
    ],
    "answer": 2
   }
  },
  {
   "t": "<p><b>Cross-entropy</b> of a model is the average log-loss. Lower is better.</p>",
   "ask": {
    "q": "With several classes, the loss of one example is...",
    "explain": "Only the true class term stays.",
    "hint": "Only the true class counts.",
    "route": [
     "The labels are one for the true class, zero elsewhere.",
     "All other terms vanish.",
     "Only the true class term stays."
    ],
    "example": "Losses 0.2 and 0.4: average 0.3",
    "type": "choice",
    "options": [
     "the number of classes",
     "the largest probability",
     "the sum of all probabilities",
     "minus ln of the probability given to the true class"
    ],
    "answer": 3
   }
  }
 ],
 "time-series": [
  {
   "t": "<p>A series has <b>trend</b>, <b>seasonality</b> and <b>noise</b>.</p>",
   "ask": {
    "q": "Sales peak every December. That is...",
    "explain": "So it is seasonality.",
    "hint": "It repeats.",
    "route": [
     "The peak comes back on a fixed cycle.",
     "A fixed cycle is a season.",
     "So it is seasonality."
    ],
    "example": "Sales grow yearly and peak each December",
    "type": "choice",
    "options": [
     "seasonality",
     "trend",
     "noise",
     "an outlier once"
    ],
    "answer": 0
   }
  },
  {
   "t": "<p>A series has <b>trend</b>, <b>seasonality</b> and <b>noise</b>.</p>",
   "ask": {
    "q": "Users grow slowly for five years. That is...",
    "explain": "That is a trend.",
    "hint": "A long-run direction.",
    "route": [
     "Look at the long run.",
     "The values keep rising.",
     "That is a trend."
    ],
    "example": "Sales grow yearly and peak each December",
    "type": "choice",
    "options": [
     "seasonality",
     "trend",
     "noise",
     "a cycle of one week"
    ],
    "answer": 1
   }
  },
  {
   "t": "<p>A series has <b>trend</b>, <b>seasonality</b> and <b>noise</b>.</p>",
   "ask": {
    "q": "Monthly data with a yearly season: what is the season length in months?",
    "explain": "So: $12$",
    "hint": "One year.",
    "route": [
     "The pattern repeats each year.",
     "A year has twelve months.",
     "So: $12$"
    ],
    "example": "Sales grow yearly and peak each December",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p>A series has <b>trend</b>, <b>seasonality</b> and <b>noise</b>.</p>",
   "ask": {
    "q": "Daily data with a weekly pattern: what is the season length?",
    "explain": "So: $7$",
    "hint": "One week.",
    "route": [
     "The pattern repeats each week.",
     "A week has seven days.",
     "So: $7$"
    ],
    "example": "Sales grow yearly and peak each December",
    "type": "number",
    "answer": 7
   }
  },
  {
   "t": "<p>A <b>moving average</b> of window $k$ is the mean of the last $k$ values.</p>",
   "ask": {
    "q": "Values 10, 12, 14. What is the 3-point moving average?",
    "explain": "So: $12$",
    "hint": "Average them.",
    "route": [
     "Add: $10+12+14=36$",
     "Divide by three.",
     "So: $12$"
    ],
    "example": "2, 4, 6 with k=3: 4",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p>A <b>moving average</b> of window $k$ is the mean of the last $k$ values.</p>",
   "ask": {
    "q": "Values 5, 9, 4, 8. What is the 2-point average of the last two?",
    "explain": "Divide: $6$",
    "hint": "Only 4 and 8.",
    "route": [
     "Take the last two: $4, 8$",
     "Add: $12$",
     "Divide: $6$"
    ],
    "example": "2, 4, 6 with k=3: 4",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p>A <b>moving average</b> of window $k$ is the mean of the last $k$ values.</p>",
   "ask": {
    "q": "Values 3, 6, 9, 12, 15. What is the last 3-point moving average?",
    "explain": "Divide: $12$",
    "hint": "Use 9, 12, 15.",
    "route": [
     "Take the last three.",
     "Add: $36$",
     "Divide: $12$"
    ],
    "example": "2, 4, 6 with k=3: 4",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p>A <b>moving average</b> of window $k$ is the mean of the last $k$ values.</p>",
   "ask": {
    "q": "A larger window makes the line...",
    "explain": "Real changes also show later.",
    "hint": "More values are averaged.",
    "route": [
     "Each point averages more values.",
     "Single spikes matter less.",
     "Real changes also show later."
    ],
    "example": "2, 4, 6 with k=3: 4",
    "type": "choice",
    "options": [
     "noisier",
     "faster to react",
     "unchanged",
     "smoother and slower to react"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>The <b>difference</b> $y_t - y_{t-1}$ removes a steady trend. A <b>lag</b> is an earlier value.</p>",
   "ask": {
    "q": "Values 20 then 26. What is the first difference?",
    "explain": "So: $6$",
    "hint": "New minus old.",
    "route": [
     "Write it: $y_t-y_{t-1}$",
     "Put them in: $26-20$",
     "So: $6$"
    ],
    "example": "5, 8, 11 → differences 3, 3",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p>The <b>difference</b> $y_t - y_{t-1}$ removes a steady trend. A <b>lag</b> is an earlier value.</p>",
   "ask": {
    "q": "Values 4, 7, 10, 13. What is each difference?",
    "explain": "All equal three.",
    "hint": "Constant step.",
    "route": [
     "First: $7-4=3$",
     "Next: $10-7=3$",
     "All equal three."
    ],
    "example": "5, 8, 11 → differences 3, 3",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>The <b>difference</b> $y_t - y_{t-1}$ removes a steady trend. A <b>lag</b> is an earlier value.</p>",
   "ask": {
    "q": "Series 8, 9, 11, 15. What is the lag-1 value of 15?",
    "explain": "So: $11$",
    "hint": "The value just before.",
    "route": [
     "Lag one means one step back.",
     "Before fifteen comes: $11$",
     "So: $11$"
    ],
    "example": "5, 8, 11 → differences 3, 3",
    "type": "number",
    "answer": 11
   }
  },
  {
   "t": "<p>The <b>difference</b> $y_t - y_{t-1}$ removes a steady trend. A <b>lag</b> is an earlier value.</p>",
   "ask": {
    "q": "Sales were 100 and are now 110. What is the growth in percent?",
    "explain": "In percent: $10$",
    "hint": "Change over old value.",
    "route": [
     "Change: $110-100=10$",
     "Divide by the old: $10\\div100$",
     "In percent: $10$"
    ],
    "example": "5, 8, 11 → differences 3, 3",
    "type": "number",
    "answer": 10
   }
  },
  {
   "t": "<p><b>Exponential smoothing</b>: $s_t = \\alpha y_t + (1-\\alpha)s_{t-1}$.</p>",
   "ask": {
    "q": "α = 0.5, previous smooth 10, new value 14. What is the new smooth?",
    "explain": "So: $12$",
    "hint": "The midpoint.",
    "route": [
     "Use: $0.5\\cdot14+0.5\\cdot10$",
     "Compute: $7+5$",
     "So: $12$"
    ],
    "example": "$\\alpha=0.5$: the midpoint",
    "type": "number",
    "answer": 12
   }
  },
  {
   "t": "<p><b>Exponential smoothing</b>: $s_t = \\alpha y_t + (1-\\alpha)s_{t-1}$.</p>",
   "ask": {
    "q": "α = 0.2, previous smooth 100, new value 150. What is the new smooth?",
    "explain": "So: $110$",
    "hint": "20 percent of the new one.",
    "route": [
     "Use: $0.2\\cdot150+0.8\\cdot100$",
     "Compute: $30+80$",
     "So: $110$"
    ],
    "example": "$\\alpha=0.5$: the midpoint",
    "type": "number",
    "answer": 110
   }
  },
  {
   "t": "<p><b>Exponential smoothing</b>: $s_t = \\alpha y_t + (1-\\alpha)s_{t-1}$.</p>",
   "ask": {
    "q": "α = 1, previous smooth 40, new value 55. What is the new smooth?",
    "explain": "So: $55$",
    "hint": "Only the new value counts.",
    "route": [
     "Use: $1\\cdot55+0\\cdot40$",
     "The old part vanishes.",
     "So: $55$"
    ],
    "example": "$\\alpha=0.5$: the midpoint",
    "type": "number",
    "answer": 55
   }
  },
  {
   "t": "<p><b>Exponential smoothing</b>: $s_t = \\alpha y_t + (1-\\alpha)s_{t-1}$.</p>",
   "ask": {
    "q": "A small α means...",
    "explain": "So the line remembers more.",
    "hint": "Look at the weight on the past.",
    "route": [
     "The past has weight one minus alpha.",
     "Small alpha makes it large.",
     "So the line remembers more."
    ],
    "example": "$\\alpha=0.5$: the midpoint",
    "type": "choice",
    "options": [
     "less smoothing",
     "only the latest value counts",
     "no memory",
     "more smoothing, more memory"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>Judge forecasts with <b>MAE</b>, the average absolute error, against a <b>naive</b> forecast.</p>",
   "ask": {
    "q": "The last value is 80. What is the naive forecast for tomorrow?",
    "explain": "So: $80$",
    "hint": "Next equals last.",
    "route": [
     "The naive rule repeats the last value.",
     "The last value is: $80$",
     "So: $80$"
    ],
    "example": "Errors 2 and 4: MAE 3",
    "type": "number",
    "answer": 80
   }
  },
  {
   "t": "<p>Judge forecasts with <b>MAE</b>, the average absolute error, against a <b>naive</b> forecast.</p>",
   "ask": {
    "q": "Forecasts 10, 12 and true values 13, 11. What is the MAE?",
    "explain": "Divide: $2$",
    "hint": "Absolute errors.",
    "route": [
     "Errors: $3,\\ 1$",
     "Add: $4$",
     "Divide: $2$"
    ],
    "example": "Errors 2 and 4: MAE 3",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p>Judge forecasts with <b>MAE</b>, the average absolute error, against a <b>naive</b> forecast.</p>",
   "ask": {
    "q": "A weekly seasonal naive forecast for next Monday uses the value from how many days earlier?",
    "explain": "So: $7$",
    "hint": "Same weekday.",
    "route": [
     "Use the same day last season.",
     "The season is a week.",
     "So: $7$"
    ],
    "example": "Errors 2 and 4: MAE 3",
    "type": "number",
    "answer": 7
   }
  },
  {
   "t": "<p>Judge forecasts with <b>MAE</b>, the average absolute error, against a <b>naive</b> forecast.</p>",
   "ask": {
    "q": "How should you split train and test?",
    "explain": "So hold out the latest part.",
    "hint": "No peeking into the future.",
    "route": [
     "A real forecast only knows the past.",
     "The test must come after the training.",
     "So hold out the latest part."
    ],
    "example": "Errors 2 and 4: MAE 3",
    "type": "choice",
    "options": [
     "at random",
     "train on the newest, test on the oldest",
     "use all data for both",
     "train on the past, test on the latest part"
    ],
    "answer": 3
   }
  }
 ],
 "lagrange": [
  {
   "t": "<p>A <b>constraint</b> limits which points are allowed. With one you can substitute and solve.</p>",
   "ask": {
    "q": "x + y = 10 and x = 3. What is y?",
    "explain": "So: $7$",
    "hint": "Subtract.",
    "route": [
     "Use the rule: $y=10-x$",
     "Put x in: $10-3$",
     "So: $7$"
    ],
    "example": "$x+y=10$ gives $y = 10-x$",
    "type": "number",
    "answer": 7
   }
  },
  {
   "t": "<p>A <b>constraint</b> limits which points are allowed. With one you can substitute and solve.</p>",
   "ask": {
    "q": "x + y = 10. What is the largest possible value of x·y?",
    "explain": "So: $25$",
    "hint": "Both equal.",
    "route": [
     "Substitute: $x(10-x)$",
     "The top is in the middle: $x=5$",
     "So: $25$"
    ],
    "example": "$x+y=10$ gives $y = 10-x$",
    "type": "number",
    "answer": 25
   }
  },
  {
   "t": "<p>A <b>constraint</b> limits which points are allowed. With one you can substitute and solve.</p>",
   "ask": {
    "q": "x + y = 8. What x maximises x·y?",
    "explain": "So: $x=4$",
    "hint": "Split evenly.",
    "route": [
     "Substitute: $x(8-x)$",
     "Differentiate: $8-2x=0$",
     "So: $x=4$"
    ],
    "example": "$x+y=10$ gives $y = 10-x$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p>A <b>constraint</b> limits which points are allowed. With one you can substitute and solve.</p>",
   "ask": {
    "q": "20 metres of fence around a rectangle. What is the largest area?",
    "explain": "Area: $25$",
    "hint": "Half the fence is x + y.",
    "route": [
     "The rule is: $x+y=10$",
     "Best is a square: $x=y=5$",
     "Area: $25$"
    ],
    "example": "$x+y=10$ gives $y = 10-x$",
    "type": "number",
    "answer": 25
   }
  },
  {
   "t": "<p>The <b>gradient</b> of $f$ and of $g$ are the vectors of partial derivatives.</p>",
   "ask": {
    "q": "f = x·y. What is the first component of ∇f at (2, 5)?",
    "explain": "So: $5$",
    "hint": "Derivative by x is y.",
    "route": [
     "Differentiate by x: $\\partial f/\\partial x=y$",
     "At the point: $y=5$",
     "So: $5$"
    ],
    "example": "$f=xy$: $\\nabla f=(y,x)$",
    "type": "number",
    "answer": 5
   }
  },
  {
   "t": "<p>The <b>gradient</b> of $f$ and of $g$ are the vectors of partial derivatives.</p>",
   "ask": {
    "q": "f = x² + y². What is the first component of ∇f at (3, 1)?",
    "explain": "So: $6$",
    "hint": "2x.",
    "route": [
     "Differentiate: $2x$",
     "Put x in: $2\\cdot3$",
     "So: $6$"
    ],
    "example": "$f=xy$: $\\nabla f=(y,x)$",
    "type": "number",
    "answer": 6
   }
  },
  {
   "t": "<p>The <b>gradient</b> of $f$ and of $g$ are the vectors of partial derivatives.</p>",
   "ask": {
    "q": "g = 2x + 3y. What is the second component of ∇g?",
    "explain": "So: $3$",
    "hint": "Coefficient of y.",
    "route": [
     "Differentiate by y.",
     "Only the y term stays.",
     "So: $3$"
    ],
    "example": "$f=xy$: $\\nabla f=(y,x)$",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>The <b>gradient</b> of $f$ and of $g$ are the vectors of partial derivatives.</p>",
   "ask": {
    "q": "At the constrained best point, ∇f and ∇g are...",
    "explain": "So they are parallel.",
    "hint": "One is a multiple of the other.",
    "route": [
     "The condition is: $\\nabla f=\\lambda\\nabla g$",
     "A multiple points along the same line.",
     "So they are parallel."
    ],
    "example": "$f=xy$: $\\nabla f=(y,x)$",
    "type": "choice",
    "options": [
     "perpendicular",
     "both zero always",
     "unrelated",
     "parallel"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>Solve $\\nabla f = \\lambda \\nabla g$ together with the rule.</p>",
   "ask": {
    "q": "Maximise xy with x + y = 6. What is λ?",
    "explain": "Then: $\\lambda=3$",
    "hint": "y = λ and x = λ.",
    "route": [
     "Gradients: $(y,x)=\\lambda(1,1)$",
     "So x equals y: $x=y=3$",
     "Then: $\\lambda=3$"
    ],
    "example": "$xy$, $x+y=10$: $\\lambda=5$",
    "type": "number",
    "answer": 3
   }
  },
  {
   "t": "<p>Solve $\\nabla f = \\lambda \\nabla g$ together with the rule.</p>",
   "ask": {
    "q": "Minimise x² + y² with x + y = 4. What is x?",
    "explain": "With the rule: $x=2$",
    "hint": "2x = λ = 2y.",
    "route": [
     "Gradients: $(2x,2y)=\\lambda(1,1)$",
     "So: $x=y$",
     "With the rule: $x=2$"
    ],
    "example": "$xy$, $x+y=10$: $\\lambda=5$",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p>Solve $\\nabla f = \\lambda \\nabla g$ together with the rule.</p>",
   "ask": {
    "q": "Minimise x² + y² with x + y = 4. What is the smallest value?",
    "explain": "So: $8$",
    "hint": "Use x = y = 2.",
    "route": [
     "The best point: $(2,2)$",
     "Put it in: $4+4$",
     "So: $8$"
    ],
    "example": "$xy$, $x+y=10$: $\\lambda=5$",
    "type": "number",
    "answer": 8
   }
  },
  {
   "t": "<p>Solve $\\nabla f = \\lambda \\nabla g$ together with the rule.</p>",
   "ask": {
    "q": "Minimise x² + y² with x + y = 4. What is λ?",
    "explain": "So: $4$",
    "hint": "λ = 2x.",
    "route": [
     "From the gradient: $2x=\\lambda$",
     "Put x in: $2\\cdot2$",
     "So: $4$"
    ],
    "example": "$xy$, $x+y=10$: $\\lambda=5$",
    "type": "number",
    "answer": 4
   }
  },
  {
   "t": "<p>The multiplier $\\lambda$ estimates the change in the best value when the limit $c$ grows by 1.</p>",
   "ask": {
    "q": "The best value is 25 and λ = 5. Estimate the best value when c grows by 1.",
    "explain": "So: $30$",
    "hint": "Add λ.",
    "route": [
     "One more unit adds about lambda.",
     "Add: $25+5$",
     "So: $30$"
    ],
    "example": "$\\lambda=5$: one more unit, about 5 more",
    "type": "number",
    "answer": 30
   }
  },
  {
   "t": "<p>The multiplier $\\lambda$ estimates the change in the best value when the limit $c$ grows by 1.</p>",
   "ask": {
    "q": "λ = 4 and c grows by 0.5. About how much does the best value change?",
    "explain": "So: $2$",
    "hint": "λ times the change.",
    "route": [
     "Use: $\\Delta f\\approx\\lambda\\,\\Delta c$",
     "Put them in: $4\\cdot0.5$",
     "So: $2$"
    ],
    "example": "$\\lambda=5$: one more unit, about 5 more",
    "type": "number",
    "answer": 2
   }
  },
  {
   "t": "<p>The multiplier $\\lambda$ estimates the change in the best value when the limit $c$ grows by 1.</p>",
   "ask": {
    "q": "λ = 0 at the best point means...",
    "explain": "So the limit is not binding the value.",
    "hint": "Relaxing it changes nothing.",
    "route": [
     "Lambda is the gain from relaxing.",
     "The gain is zero.",
     "So the limit is not binding the value."
    ],
    "example": "$\\lambda=5$: one more unit, about 5 more",
    "type": "choice",
    "options": [
     "the problem has no solution",
     "f is zero",
     "the limit does not hold the value back",
     "x is zero"
    ],
    "answer": 2
   }
  },
  {
   "t": "<p>The multiplier $\\lambda$ estimates the change in the best value when the limit $c$ grows by 1.</p>",
   "ask": {
    "q": "λ is often called...",
    "explain": "Economists call that the shadow price.",
    "hint": "It is the value of one more unit.",
    "route": [
     "It prices the limit.",
     "One more unit of budget is worth lambda.",
     "Economists call that the shadow price."
    ],
    "example": "$\\lambda=5$: one more unit, about 5 more",
    "type": "choice",
    "options": [
     "the learning rate",
     "the residual",
     "the variance",
     "the shadow price"
    ],
    "answer": 3
   }
  },
  {
   "t": "<p>Many data problems are constrained: PCA keeps the direction at length 1, ridge limits the weight size.</p>",
   "ask": {
    "q": "w = (0.6, 0.8). What is w₁² + w₂²?",
    "explain": "So: $1$",
    "hint": "Square and add.",
    "route": [
     "Squares: $0.36,\\ 0.64$",
     "Add them.",
     "So: $1$"
    ],
    "example": "$\\|w\\| = 1$",
    "type": "number",
    "answer": 1
   }
  },
  {
   "t": "<p>Many data problems are constrained: PCA keeps the direction at length 1, ridge limits the weight size.</p>",
   "ask": {
    "q": "PCA looks for a unit direction with...",
    "explain": "So maximise the variance.",
    "hint": "Keep the most information.",
    "route": [
     "The data is projected on the direction.",
     "We want the spread to be kept.",
     "So maximise the variance."
    ],
    "example": "$\\|w\\| = 1$",
    "type": "choice",
    "options": [
     "the smallest variance",
     "the largest variance",
     "zero mean only",
     "the most outliers"
    ],
    "answer": 1
   }
  },
  {
   "t": "<p>Many data problems are constrained: PCA keeps the direction at length 1, ridge limits the weight size.</p>",
   "ask": {
    "q": "In PCA the Lagrange condition becomes...",
    "explain": "That is the eigenvalue equation.",
    "hint": "Sw = λw.",
    "route": [
     "Maximise variance with length one.",
     "The gradients give: $Sw=\\lambda w$",
     "That is the eigenvalue equation."
    ],
    "example": "$\\|w\\| = 1$",
    "type": "choice",
    "options": [
     "a logarithm",
     "a probability",
     "an eigenvalue equation",
     "a factorial"
    ],
    "answer": 2
   }
  },
  {
   "t": "<p>Many data problems are constrained: PCA keeps the direction at length 1, ridge limits the weight size.</p>",
   "ask": {
    "q": "Ridge regression can be seen as...",
    "explain": "So it is a budget on weights.",
    "hint": "The penalty limits weights.",
    "route": [
     "Large weights are restricted.",
     "A penalty is the multiplier form of a limit.",
     "So it is a budget on weights."
    ],
    "example": "$\\|w\\| = 1$",
    "type": "choice",
    "options": [
     "least squares with no limit",
     "a classification tree",
     "a moving average",
     "least squares with a budget on the weight size"
    ],
    "answer": 3
   }
  }
 ]
});
