// Extra data-science lessons, placed inside their modules after the lesson named in "after".
[
 {
  "module": "foundations",
  "after": "graphing-functions",
  "lesson": {
   "id": "logarithms",
   "title": "Exponentials & Logarithms",
   "summary": "Repeated multiplication, and the question that undoes it.",
   "tags": [
    "exponential",
    "logarithm",
    "log",
    "growth"
   ],
   "body": "\n<p>An <b>exponential</b> $b^x$ multiplies $b$ by itself $x$ times. A <b>logarithm</b> asks the opposite question: which power gives this number?</p>\n$$\\log_b y = x \\quad\\text{means}\\quad b^x = y$$\n<h2>The rules</h2><ul><li>$\\log(ab) = \\log a + \\log b$</li><li>$\\log(a/b) = \\log a - \\log b$</li><li>$\\log(a^n) = n \\log a$</li><li>$\\log_b 1 = 0$ and $\\log_b b = 1$</li></ul>\n<h2>Why data science needs them</h2><p>Logs turn products into sums, squeeze very large values (income, views) into a readable range, and sit inside loss functions such as log-loss. $\\ln$ is the log with base $e \\approx 2.718$.</p>\n<h2>Try it in Python</h2><pre><code>import math\nprint(2**10)            # 1024\nprint(math.log2(1024))  # 10.0\nprint(math.log10(1000)) # 3.0\nprint(math.log(math.e)) # 1.0</code></pre>",
   "quiz": [
    {
     "q": "What does log₂ 8 = 3 mean?",
     "options": [
      "$3^2 = 8$",
      "$2^3 = 8$",
      "$8^2 = 3$",
      "$2 \\cdot 3 = 8$"
     ],
     "answer": 1,
     "explain": "The log is the power."
    },
    {
     "q": "$\\log(ab)$ equals...",
     "options": [
      "$\\log a \\cdot \\log b$",
      "$\\log a - \\log b$",
      "$\\log a + \\log b$",
      "$\\log(a+b)$"
     ],
     "answer": 2,
     "explain": "Products become sums."
    },
    {
     "q": "What is $7^0$?",
     "options": [
      "0",
      "7",
      "undefined",
      "1"
     ],
     "answer": 3,
     "explain": "A power of zero gives 1."
    },
    {
     "q": "The base of $\\ln$ is...",
     "options": [
      "$e$",
      "10",
      "2",
      "1"
     ],
     "answer": 0,
     "explain": "ln is the natural log."
    },
    {
     "q": "What is $\\log_{10} 100$?",
     "options": [
      "10",
      "2",
      "100",
      "1"
     ],
     "answer": 1,
     "explain": "$10^2 = 100$."
    },
    {
     "q": "Which grows fastest for large x?",
     "options": [
      "$x^2$",
      "$10x$",
      "$2^x$",
      "$\\log x$"
     ],
     "answer": 2,
     "explain": "Exponentials beat powers."
    },
    {
     "q": "What is $2^{-1}$?",
     "options": [
      "−2",
      "−0.5",
      "2",
      "0.5"
     ],
     "answer": 3,
     "explain": "One over 2."
    },
    {
     "q": "Why take the log of incomes?",
     "options": [
      "to squeeze very large values together",
      "to make them negative",
      "to delete outliers",
      "to make them whole numbers"
     ],
     "answer": 0,
     "explain": "Logs compress big values."
    },
    {
     "q": "What is $\\log_4 4$?",
     "options": [
      "4",
      "1",
      "0",
      "16"
     ],
     "answer": 1,
     "explain": "The log of the base is 1."
    },
    {
     "q": "$\\log(x^3)$ equals...",
     "options": [
      "$(\\log x)^3$",
      "$\\log 3x$",
      "$3\\log x$",
      "$\\log x + 3$"
     ],
     "answer": 2,
     "explain": "The power comes down."
    }
   ]
  }
 },
 {
  "module": "probability",
  "after": "distributions",
  "lesson": {
   "id": "expected-value",
   "title": "Expected Value & Variance",
   "summary": "The long-run average of a random number, and how far it spreads.",
   "tags": [
    "expected value",
    "variance",
    "random variable",
    "standard deviation"
   ],
   "body": "\n<p>A <b>random variable</b> is a number decided by chance. Its <b>expected value</b> is the average you get in the long run: each value times its probability, added up.</p>\n$$E[X] = \\sum x \\, P(x)$$\n<h2>Variance</h2><p>The <b>variance</b> is the expected squared distance from the mean. Its square root is the standard deviation.</p>\n$$\\mathrm{Var}(X) = E[X^2] - (E[X])^2$$\n<h2>Rules</h2><ul><li>$E[aX+b] = aE[X]+b$</li><li>$\\mathrm{Var}(aX+b) = a^2\\,\\mathrm{Var}(X)$</li><li>$E[X+Y] = E[X]+E[Y]$, always</li><li>For independent X and Y: $\\mathrm{Var}(X+Y) = \\mathrm{Var}(X)+\\mathrm{Var}(Y)$</li></ul>\n<h2>Try it in Python</h2><pre><code>values = [0, 10]\nprobs = [0.8, 0.2]\nev = sum(v * p for v, p in zip(values, probs))\nvar = sum((v - ev) ** 2 * p for v, p in zip(values, probs))\nprint(ev, var)   # 2.0 16.0</code></pre>",
   "quiz": [
    {
     "q": "Expected value is...",
     "options": [
      "the most likely value",
      "the long-run average",
      "the largest value",
      "the middle value"
     ],
     "answer": 1,
     "explain": "It is a probability-weighted average."
    },
    {
     "q": "Variance can be...",
     "options": [
      "any number",
      "only negative",
      "zero or positive",
      "only above 1"
     ],
     "answer": 2,
     "explain": "It is an average of squares."
    },
    {
     "q": "The standard deviation is...",
     "options": [
      "the variance squared",
      "the mean",
      "half the variance",
      "the square root of the variance"
     ],
     "answer": 3,
     "explain": "Same units as the data."
    },
    {
     "q": "$E[X+5]$ equals...",
     "options": [
      "$E[X]+5$",
      "$E[X]$",
      "$5E[X]$",
      "$E[X]+25$"
     ],
     "answer": 0,
     "explain": "A shift moves the mean."
    },
    {
     "q": "$\\mathrm{Var}(3X)$ equals...",
     "options": [
      "$3\\,\\mathrm{Var}(X)$",
      "$9\\,\\mathrm{Var}(X)$",
      "$\\mathrm{Var}(X)+3$",
      "$\\mathrm{Var}(X)$"
     ],
     "answer": 1,
     "explain": "The factor is squared."
    },
    {
     "q": "A fair coin: heads = 1, tails = 0. $E[X]$ is...",
     "options": [
      "0",
      "1",
      "0.5",
      "2"
     ],
     "answer": 2,
     "explain": "Half the time 1."
    },
    {
     "q": "A game has expected gain −1. Over many plays you...",
     "options": [
      "win about 1 per play",
      "break even",
      "always lose exactly 1",
      "lose about 1 per play"
     ],
     "answer": 3,
     "explain": "It is an average."
    },
    {
     "q": "If X never changes, its variance is...",
     "options": [
      "0",
      "1",
      "the value itself",
      "undefined"
     ],
     "answer": 0,
     "explain": "No spread."
    },
    {
     "q": "When do variances add?",
     "options": [
      "always",
      "when the variables are independent",
      "never",
      "only when the means are equal"
     ],
     "answer": 1,
     "explain": "Independence removes the cross term."
    },
    {
     "q": "$\\mathrm{Var}(X)$ equals...",
     "options": [
      "$E[X]^2$",
      "$E[X^2]$",
      "$E[X^2]-(E[X])^2$",
      "$E[X]-E[X^2]$"
     ],
     "answer": 2,
     "explain": "The shortcut formula."
    }
   ]
  }
 },
 {
  "module": "probability",
  "after": "sample-space",
  "lesson": {
   "id": "combinatorics",
   "title": "Counting: Permutations & Combinations",
   "summary": "Count the possibilities without listing them.",
   "tags": [
    "combinatorics",
    "permutations",
    "combinations",
    "factorial"
   ],
   "body": "\n<p>Many probabilities are <b>favourable ways ÷ all ways</b>. Combinatorics counts the ways.</p>\n<h2>Three tools</h2><ul><li><b>Product rule:</b> independent choices multiply.</li><li><b>Factorial:</b> $n! = n(n-1)\\cdots1$ orders $n$ different items.</li><li><b>Permutations</b> (order matters): $\\frac{n!}{(n-k)!}$</li><li><b>Combinations</b> (order does not matter): $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$</li></ul>\n<h2>Where it shows up</h2><p>The binomial distribution, how many feature pairs a model could use, and how many hyperparameter settings a grid search tries.</p>\n<h2>Try it in Python</h2><pre><code>import math\nprint(math.factorial(4))  # 24\nprint(math.perm(5, 2))    # 20\nprint(math.comb(5, 2))    # 10</code></pre>",
   "quiz": [
    {
     "q": "$5!$ equals...",
     "options": [
      "25",
      "120",
      "15",
      "60"
     ],
     "answer": 1,
     "explain": "5·4·3·2·1."
    },
    {
     "q": "Order matters in...",
     "options": [
      "combinations",
      "neither",
      "permutations",
      "both"
     ],
     "answer": 2,
     "explain": "Permutations count orders."
    },
    {
     "q": "$\\binom{n}{0}$ equals...",
     "options": [
      "0",
      "$n$",
      "$n!$",
      "1"
     ],
     "answer": 3,
     "explain": "One way to choose nothing."
    },
    {
     "q": "$\\binom{n}{n}$ equals...",
     "options": [
      "1",
      "$n$",
      "0",
      "$n!$"
     ],
     "answer": 0,
     "explain": "One way to take all."
    },
    {
     "q": "$\\binom{5}{1}$ equals...",
     "options": [
      "1",
      "5",
      "10",
      "120"
     ],
     "answer": 1,
     "explain": "Any one of five."
    },
    {
     "q": "$\\binom{10}{3}$ equals $\\binom{10}{?}$",
     "options": [
      "13",
      "30",
      "7",
      "4"
     ],
     "answer": 2,
     "explain": "Choosing 3 is leaving 7."
    },
    {
     "q": "2 starters and 5 mains give how many meals?",
     "options": [
      "7",
      "25",
      "32",
      "10"
     ],
     "answer": 3,
     "explain": "Multiply."
    },
    {
     "q": "The number of on/off settings of 3 switches is...",
     "options": [
      "8",
      "6",
      "9",
      "3"
     ],
     "answer": 0,
     "explain": "$2^3$."
    },
    {
     "q": "Permutations of 4 items taken 2:",
     "options": [
      "6",
      "12",
      "8",
      "16"
     ],
     "answer": 1,
     "explain": "4·3."
    },
    {
     "q": "Combinations of 4 items taken 2:",
     "options": [
      "12",
      "8",
      "6",
      "16"
     ],
     "answer": 2,
     "explain": "12 ÷ 2."
    }
   ]
  }
 },
 {
  "module": "probability",
  "after": "distributions",
  "lesson": {
   "id": "markov-chains",
   "title": "Markov Chains",
   "summary": "Random steps where only the current state matters.",
   "tags": [
    "markov",
    "transition matrix",
    "steady state"
   ],
   "body": "\n<p>A <b>Markov chain</b> jumps between states. The next state depends only on the <b>current</b> one, not on the history.</p>\n<h2>Transition matrix</h2><p>Row = where you are, column = where you go. Every row adds to 1.</p>\n$$P = \\begin{pmatrix} 0.9 & 0.1 \\\\ 0.5 & 0.5 \\end{pmatrix} \\quad \\text{(sunny, rainy)}$$\n<h2>Steady state</h2><p>After many steps the probabilities often stop changing. The steady state $\\pi$ solves $\\pi P = \\pi$. For two states with $a = P(A \\to B)$ and $b = P(B \\to A)$: $\\pi_A = \\frac{b}{a+b}$.</p>\n<h2>Where it shows up</h2><p>PageRank, text generation by word pairs, customer churn, and reinforcement learning.</p>\n<h2>Try it in Python</h2><pre><code>import numpy as np\nP = np.array([[0.9, 0.1], [0.5, 0.5]])\nstate = np.array([1.0, 0.0])\nfor _ in range(50):\n    state = state @ P\nprint(state.round(3))   # [0.833 0.167]</code></pre>",
   "quiz": [
    {
     "q": "Each row of a transition matrix adds to...",
     "options": [
      "0",
      "1",
      "the number of states",
      "anything"
     ],
     "answer": 1,
     "explain": "Something must happen next."
    },
    {
     "q": "The Markov property says the future depends on...",
     "options": [
      "the whole past",
      "the start only",
      "the present only",
      "nothing"
     ],
     "answer": 2,
     "explain": "Only the current state."
    },
    {
     "q": "$\\pi P = \\pi$ describes...",
     "options": [
      "an absorbing row",
      "a single step from start",
      "the identity",
      "a steady state"
     ],
     "answer": 3,
     "explain": "It does not change."
    },
    {
     "q": "Entry $P_{AB}$ is...",
     "options": [
      "the chance to go from A to B",
      "from B to A",
      "the chance to be in A",
      "always 0.5"
     ],
     "answer": 0,
     "explain": "Row to column."
    },
    {
     "q": "An absorbing state...",
     "options": [
      "is never reached",
      "cannot be left",
      "has no probability",
      "changes every step"
     ],
     "answer": 1,
     "explain": "It stays."
    },
    {
     "q": "Two-step probabilities come from...",
     "options": [
      "$2P$",
      "$P+P$",
      "$P^2$",
      "$P/2$"
     ],
     "answer": 2,
     "explain": "Matrix multiplication."
    },
    {
     "q": "Which can be a row?",
     "options": [
      "(0.5, 0.7)",
      "(−0.1, 1.1)",
      "(0.2, 0.2)",
      "(0.3, 0.7)"
     ],
     "answer": 3,
     "explain": "Non-negative and adds to 1."
    },
    {
     "q": "PageRank models a surfer as...",
     "options": [
      "a Markov chain",
      "a linear regression",
      "a decision tree",
      "a single average"
     ],
     "answer": 0,
     "explain": "Random jumps between pages."
    },
    {
     "q": "If $a=b$ in a two-state chain, the steady shares are...",
     "options": [
      "all in A",
      "half and half",
      "all in B",
      "undefined"
     ],
     "answer": 1,
     "explain": "Symmetry."
    },
    {
     "q": "States in a chain are...",
     "options": [
      "the probabilities",
      "the time steps",
      "the situations you can be in",
      "the rows added up"
     ],
     "answer": 2,
     "explain": "The chain moves between them."
    }
   ]
  }
 },
 {
  "module": "statistics",
  "after": "linear-regression",
  "lesson": {
   "id": "logistic-regression",
   "title": "Multiple & Logistic Regression",
   "summary": "Predict with several inputs, and predict a yes or no.",
   "tags": [
    "multiple regression",
    "logistic regression",
    "sigmoid",
    "odds"
   ],
   "body": "\n<p><b>Multiple regression</b> uses several inputs: $\\hat y = b_0 + b_1x_1 + b_2x_2$. Each $b_j$ is the change in $\\hat y$ when $x_j$ goes up by 1 and the others stay fixed.</p>\n<h2>Logistic regression</h2><p>For a yes/no answer we turn the score $z = b_0 + b_1x_1 + \\dots$ into a probability with the <b>sigmoid</b>:</p>\n$$p = \\frac{1}{1+e^{-z}}$$\n<h2>Odds</h2><p>Odds are $\\frac{p}{1-p}$. In logistic regression $\\ln(\\text{odds}) = z$, so raising $x_j$ by 1 multiplies the odds by $e^{b_j}$.</p>\n<h2>Try it in Python</h2><pre><code>import math\nz = -4 + 0.8 * 5\np = 1 / (1 + math.exp(-z))\nprint(z, p)   # 0.0 0.5</code></pre>",
   "quiz": [
    {
     "q": "The sigmoid output is always...",
     "options": [
      "between −1 and 1",
      "between 0 and 1",
      "positive and unlimited",
      "a whole number"
     ],
     "answer": 1,
     "explain": "It is a probability."
    },
    {
     "q": "$p=0.5$ means odds of...",
     "options": [
      "0.5",
      "2",
      "1",
      "0"
     ],
     "answer": 2,
     "explain": "0.5 ÷ 0.5."
    },
    {
     "q": "In logistic regression $z$ equals...",
     "options": [
      "the probability",
      "the odds",
      "the residual",
      "the log of the odds"
     ],
     "answer": 3,
     "explain": "ln(p/(1−p)) = z."
    },
    {
     "q": "Multiple regression has...",
     "options": [
      "several inputs and one output",
      "one input and several outputs",
      "no intercept",
      "only yes/no outputs"
     ],
     "answer": 0,
     "explain": "Several predictors."
    },
    {
     "q": "A coefficient is read while...",
     "options": [
      "all inputs change",
      "the other inputs stay fixed",
      "the intercept is zero",
      "y is fixed"
     ],
     "answer": 1,
     "explain": "One change at a time."
    },
    {
     "q": "A residual is...",
     "options": [
      "predicted times true",
      "the slope",
      "true minus predicted",
      "the intercept"
     ],
     "answer": 2,
     "explain": "The error of one point."
    },
    {
     "q": "Raising the threshold usually gives...",
     "options": [
      "more yes predictions",
      "the same count always",
      "no predictions",
      "fewer yes predictions"
     ],
     "answer": 3,
     "explain": "It is harder to pass."
    },
    {
     "q": "$e^{b}=1$ means the input...",
     "options": [
      "does not change the odds",
      "doubles the odds",
      "halves the odds",
      "removes the odds"
     ],
     "answer": 0,
     "explain": "Multiplying by 1."
    },
    {
     "q": "Logistic regression is used for...",
     "options": [
      "sorting",
      "classification",
      "clustering without labels",
      "compressing images"
     ],
     "answer": 1,
     "explain": "Yes/no outcomes."
    },
    {
     "q": "Adding a useless input to plain regression makes training $R^2$...",
     "options": [
      "always fall",
      "become negative",
      "stay or rise",
      "become 1"
     ],
     "answer": 2,
     "explain": "Use adjusted R² or test data."
    }
   ]
  }
 },
 {
  "module": "statistics",
  "after": "logistic-regression",
  "lesson": {
   "id": "likelihood-cross-entropy",
   "title": "Maximum Likelihood & Cross-Entropy",
   "summary": "Choose the model that makes the data most believable.",
   "tags": [
    "likelihood",
    "cross entropy",
    "log loss"
   ],
   "body": "\n<p>The <b>likelihood</b> is the probability of the observed data under a chosen parameter. <b>Maximum likelihood</b> picks the parameter that makes it largest.</p>\n<p>For a coin with heads chance $p$, seeing $h$ heads and $t$ tails:</p>\n$$L(p) = p^h(1-p)^t, \\qquad \\hat p = \\frac{h}{h+t}$$\n<h2>Cross-entropy (log-loss)</h2><p>Taking $-\\ln$ turns the product into a sum, and maximising becomes minimising. For one example with true label $y$ and predicted $p$:</p>\n$$\\text{loss} = -[y\\ln p + (1-y)\\ln(1-p)]$$\n<h2>Try it in Python</h2><pre><code>import math\nfor p in (0.9, 0.5, 0.1):\n    print(p, round(-math.log(p), 3))\n# 0.9 0.105\n# 0.5 0.693\n# 0.1 2.303</code></pre>",
   "quiz": [
    {
     "q": "Likelihood is...",
     "options": [
      "the probability a parameter is true",
      "the probability of the data under a parameter",
      "the loss",
      "the number of samples"
     ],
     "answer": 1,
     "explain": "Data given parameter."
    },
    {
     "q": "The MLE for a coin with 4 heads in 8 flips is...",
     "options": [
      "4",
      "0.25",
      "0.5",
      "8"
     ],
     "answer": 2,
     "explain": "Share of heads."
    },
    {
     "q": "Log-loss is...",
     "options": [
      "the likelihood squared",
      "the accuracy",
      "the variance",
      "the negative log-likelihood"
     ],
     "answer": 3,
     "explain": "A sum of −ln terms."
    },
    {
     "q": "A perfect prediction has log-loss...",
     "options": [
      "0",
      "1",
      "0.5",
      "infinity"
     ],
     "answer": 0,
     "explain": "ln 1 = 0."
    },
    {
     "q": "Predicting 0 for something that happened gives loss...",
     "options": [
      "0",
      "infinitely large",
      "1",
      "0.5"
     ],
     "answer": 1,
     "explain": "ln 0 diverges."
    },
    {
     "q": "The log is useful because it...",
     "options": [
      "changes the best parameter",
      "makes all values positive",
      "turns products into sums",
      "removes noise"
     ],
     "answer": 2,
     "explain": "Log rules."
    },
    {
     "q": "Cross-entropy is the usual loss for...",
     "options": [
      "sorting",
      "clustering",
      "compression only",
      "classification"
     ],
     "answer": 3,
     "explain": "Probabilities for classes."
    },
    {
     "q": "Lower log-loss means...",
     "options": [
      "better probability estimates",
      "worse estimates",
      "more classes",
      "less data"
     ],
     "answer": 0,
     "explain": "Less surprise."
    },
    {
     "q": "For normal errors, maximum likelihood leads to...",
     "options": [
      "least absolute value",
      "least squares",
      "majority vote",
      "median only"
     ],
     "answer": 1,
     "explain": "The exponent holds squared errors."
    },
    {
     "q": "$-\\ln 1$ equals...",
     "options": [
      "1",
      "−1",
      "0",
      "undefined"
     ],
     "answer": 2,
     "explain": "ln 1 = 0."
    }
   ]
  }
 },
 {
  "module": "statistics",
  "after": "nonparametric",
  "lesson": {
   "id": "time-series",
   "title": "Time Series Basics",
   "summary": "Data that arrives in order: trend, season, smoothing and forecasts.",
   "tags": [
    "time series",
    "trend",
    "seasonality",
    "moving average",
    "forecast"
   ],
   "body": "\n<p>A <b>time series</b> is a list of values in time order. The order matters, so we never shuffle it.</p>\n<h2>Parts of a series</h2><ul><li><b>Trend:</b> the long-run direction.</li><li><b>Seasonality:</b> a pattern that repeats on a fixed cycle.</li><li><b>Noise:</b> what is left.</li></ul>\n<h2>Smoothing and forecasting</h2><p>A <b>moving average</b> averages the last $k$ values. <b>Exponential smoothing</b> gives more weight to recent ones: $s_t = \\alpha y_t + (1-\\alpha)s_{t-1}$.</p>\n<p>Always compare a model with the <b>naive forecast</b> (next = last), and test on the <b>latest</b> data.</p>\n<h2>Try it in Python</h2><pre><code>sales = [10, 12, 14, 13, 15]\nk = 3\nprint([sum(sales[i-k+1:i+1]) / k for i in range(k-1, len(sales))])\n# [12.0, 13.0, 14.0]</code></pre>",
   "quiz": [
    {
     "q": "A time series is...",
     "options": [
      "a random sample",
      "values in time order",
      "a table without dates",
      "a sorted list by size"
     ],
     "answer": 1,
     "explain": "Order matters."
    },
    {
     "q": "A repeating yearly pattern is...",
     "options": [
      "trend",
      "noise",
      "seasonality",
      "a lag"
     ],
     "answer": 2,
     "explain": "Fixed cycle."
    },
    {
     "q": "Differencing is used to...",
     "options": [
      "add noise",
      "sort the data",
      "fill gaps",
      "remove a trend"
     ],
     "answer": 3,
     "explain": "It looks at changes."
    },
    {
     "q": "The naive forecast is...",
     "options": [
      "the last value",
      "the overall maximum",
      "zero",
      "the first value"
     ],
     "answer": 0,
     "explain": "A simple baseline."
    },
    {
     "q": "A moving average...",
     "options": [
      "adds seasonality",
      "smooths noise",
      "predicts exactly",
      "reorders data"
     ],
     "answer": 1,
     "explain": "It averages neighbours."
    },
    {
     "q": "A larger α in exponential smoothing...",
     "options": [
      "remembers more",
      "ignores new data",
      "reacts faster",
      "removes the trend"
     ],
     "answer": 2,
     "explain": "More weight on new data."
    },
    {
     "q": "Why not shuffle before splitting?",
     "options": [
      "it is slow",
      "it changes the units",
      "it removes rows",
      "the future would leak into training"
     ],
     "answer": 3,
     "explain": "Order carries information."
    },
    {
     "q": "Autocorrelation is...",
     "options": [
      "correlation of a series with its own past",
      "between two tables",
      "the trend slope",
      "the mean"
     ],
     "answer": 0,
     "explain": "Compare with lags."
    },
    {
     "q": "MAE is...",
     "options": [
      "the largest error",
      "the average size of the errors",
      "the sum of values",
      "the variance"
     ],
     "answer": 1,
     "explain": "Mean absolute error."
    },
    {
     "q": "A stationary series has...",
     "options": [
      "a strong trend",
      "no values",
      "a stable mean and spread over time",
      "only zeros"
     ],
     "answer": 2,
     "explain": "Its behaviour does not drift."
    }
   ]
  }
 },
 {
  "module": "calculus",
  "after": "jacobian-hessian",
  "lesson": {
   "id": "lagrange",
   "title": "Constrained Optimization & Lagrange Multipliers",
   "summary": "Find the best value when you must follow a rule.",
   "tags": [
    "lagrange",
    "constraint",
    "optimization"
   ],
   "body": "\n<p>Often we optimise $f(x,y)$ only on points that obey a rule $g(x,y)=c$. At the best point the gradients are parallel:</p>\n$$\\nabla f = \\lambda \\nabla g, \\qquad g(x,y) = c$$\n<p>$\\lambda$, the <b>Lagrange multiplier</b>, says roughly how much the best value changes if $c$ grows by 1.</p>\n<h2>Example</h2><p>Maximise $xy$ with $x+y=10$. Then $(y, x) = \\lambda(1,1)$, so $x=y=5$, the value is 25 and $\\lambda = 5$.</p>\n<h2>Where it shows up</h2><p>PCA (best direction of length 1), SVMs, and regularisation as a budget on the weights.</p>\n<h2>Try it in Python</h2><pre><code>best = max((x * (10 - x), x) for x in [i / 10 for i in range(101)])\nprint(best)   # (25.0, 5.0)</code></pre>",
   "quiz": [
    {
     "q": "Lagrange multipliers solve...",
     "options": [
      "sorting",
      "optimisation with constraints",
      "counting",
      "sampling"
     ],
     "answer": 1,
     "explain": "A rule must hold."
    },
    {
     "q": "The key condition is...",
     "options": [
      "$\\nabla f = 0$ only",
      "$f = g$",
      "$\\nabla f = \\lambda\\nabla g$",
      "$\\lambda = 0$"
     ],
     "answer": 2,
     "explain": "Parallel gradients."
    },
    {
     "q": "$\\lambda$ measures...",
     "options": [
      "the step size",
      "the error",
      "the sample size",
      "how much the optimum changes with the limit"
     ],
     "answer": 3,
     "explain": "Shadow price."
    },
    {
     "q": "For a rectangle of fixed perimeter the largest area is...",
     "options": [
      "a square",
      "a very thin strip",
      "any shape",
      "a triangle"
     ],
     "answer": 0,
     "explain": "Equal sides."
    },
    {
     "q": "$\\nabla(x+y)$ is...",
     "options": [
      "$(x,y)$",
      "$(1,1)$",
      "$(0,0)$",
      "$2$"
     ],
     "answer": 1,
     "explain": "Both derivatives are 1."
    },
    {
     "q": "You must also keep...",
     "options": [
      "$\\lambda$ positive always",
      "$x=0$",
      "the constraint $g=c$",
      "$f=0$"
     ],
     "answer": 2,
     "explain": "The point must be allowed."
    },
    {
     "q": "Which method uses a unit-length constraint?",
     "options": [
      "moving average",
      "k-nearest neighbours",
      "counting sort",
      "PCA"
     ],
     "answer": 3,
     "explain": "Directions have length 1."
    },
    {
     "q": "Without any constraint, an optimum inside has...",
     "options": [
      "$\\nabla f = 0$",
      "$\\nabla f = 1$",
      "$f = 0$",
      "$\\lambda = f$"
     ],
     "answer": 0,
     "explain": "A flat point."
    },
    {
     "q": "If $x+y=c$ and we maximise $xy$, then $x$ equals...",
     "options": [
      "$c$",
      "$c/2$",
      "$2c$",
      "0"
     ],
     "answer": 1,
     "explain": "Split evenly."
    },
    {
     "q": "SVMs maximise...",
     "options": [
      "the number of errors",
      "the variance",
      "the margin, under correct-side constraints",
      "the entropy"
     ],
     "answer": 2,
     "explain": "A constrained problem."
    }
   ]
  }
 }
].forEach(function (x) {
  const list = window.COURSE.modules.find(m => m.id === x.module).lessons;
  list.splice(list.findIndex(l => l.id === x.after) + 1, 0, x.lesson);
});
