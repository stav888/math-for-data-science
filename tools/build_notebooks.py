"""Build the exercise notebooks in notebooks/.

Every exercise has starter code that runs without errors (answers start as
None), a check() call that says whether the answer is right, and a hidden
solution cell. Run:  python tools/build_notebooks.py
Test:                python tools/build_notebooks.py --test
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "notebooks"
REPO = "stav888/math-for-data-science"

SETUP = '''import numpy as np
import math

def check(name, value, expected, tol=1e-2):
    """Print whether your answer matches. It never stops the notebook."""
    if value is None:
        print(f"[ ] {name}: not answered yet - replace None with your code")
        return
    if np.iscomplexobj(value) and np.allclose(np.imag(value), 0):
        value = np.real(value)   # newer NumPy returns eigenvalues as complex numbers
    if isinstance(value, str) != isinstance(expected, str):
        # "42" (text) is not the number 42, and the other way round
        print(f"[X ] {name} = {value!r}   (expected {expected!r}: {'text' if isinstance(expected, str) else 'a number, not text'})")
        return
    try:
        a = np.asarray(value, dtype=float)
        b = np.asarray(expected, dtype=float)
        ok = a.shape == b.shape and bool(np.allclose(a, b, atol=tol))
    except (TypeError, ValueError):
        ok = value == expected
        ok = ok if isinstance(ok, bool) else False
    shown = np.round(value, 4) if isinstance(value, (float, np.ndarray)) else value
    print(f"[{'OK' if ok else 'X '}] {name} = {shown}" + ("" if ok else f"   (expected {expected})"))

# Plain-English help under every error (Jupyter, VS Code and Colab)
_HELP = {
    "SyntaxError": ("Python cannot read this line, so none of the code ran.", "Look for a missing colon (:), a bracket or quote that is not closed, or = where you meant ==. The real mistake is often on the line above."),
    "IndentationError": ("The spaces at the start of this line do not match the block around it.", "After a line ending in a colon, indent the next lines. Lines in the same block start at the same place."),
    "NameError": ("Python does not know this name.", "Check the spelling, that the variable is created in a cell you already ran (run the cells above first), that text is in quotes, and that you imported the library."),
    "TypeError": ("This operation does not work on this type of value, or the function got the wrong number of arguments.", "Are you adding text to a number? Is one of the values still None?"),
    "AttributeError": ("This value has no method or attribute with that name.", "Check the spelling and the type of the value with print(type(x)). NoneType means it is still None."),
    "KeyError": ("There is no key or column with this name.", "Check the exact spelling. Print df.columns or d.keys() to see what exists."),
    "IndexError": ("You asked for a position that does not exist.", "Positions start at 0 and the last one is len(x) - 1."),
    "ValueError": ("The type is right, but this value cannot be used here.", "Read the message, for example int('3.5') fails, or two arrays have different lengths."),
    "ZeroDivisionError": ("You divided by zero.", "Which variable is 0 on this line, and why?"),
    "ModuleNotFoundError": ("This library is not installed here, or its name is misspelled.", "Use only the libraries the exercise imports."),
}

def _explain(shell, etype, value, tb, tb_offset=None):
    shell.showtraceback((etype, value, tb), tb_offset=tb_offset)
    what, fix = _HELP.get(etype.__name__, ("The code stopped because of an error.", "Read the last line of the message above and the line it points to."))
    print()
    print("What it means:", what)
    print("What to check:", fix)
    print("Still stuck? Open the Solution under the exercise, or ask an AI chat to explain the error without giving the full answer.")

try:
    get_ipython().set_custom_exc((Exception,), _explain)
except NameError:
    pass   # not running in Jupyter or Colab

print("Ready. NumPy", np.__version__)'''


def intro(title, slug):
    return f"""# {title} - Python exercises

**How to use this notebook**

1. On the course site the setup runs by itself. In Jupyter or Colab, run the first code cell once: it loads NumPy and a small `check()` helper.
2. In each exercise, replace `None` with your code, then run the cell.
3. The cell prints `[OK]` when your answer is right, `[X ]` when it is not, and `[ ]` while it is still `None`.
4. Stuck? Open **Solution** under the exercise.

Cells marked **Worked example** are already complete: run them and read the output.

Run it in the browser on the course site, in Jupyter, VS Code, or
[Google Colab](https://colab.research.google.com/github/{REPO}/blob/main/notebooks/{slug}.ipynb)."""


# Each item: ("ex", heading, prompt, starter, solution) or ("demo", heading, prompt, code)
NOTEBOOKS = {
    "linear-algebra": ("Linear Algebra", [
        ("ex", "1. Vectors",
         "An apartment is stored as `[rooms, m², age]`. Make a NumPy vector for 2 rooms, 55 m² and 30 years.",
         'apartment = None   # np.array([...])\ncheck("apartment", apartment, [2, 55, 30])',
         'apartment = np.array([2, 55, 30])\ncheck("apartment", apartment, [2, 55, 30])'),
        ("demo", "Worked example: adding vectors",
         "Vectors add entry by entry. Two apartments together:",
         'first = np.array([3, 80, 12])\nsecond = np.array([2, 55, 30])\nprint(first + second)   # [ 5 135  42]'),
        ("ex", "2. Linear combinations",
         "Let `a = [1, 0]` (one step east) and `b = [0, 1]` (one step north). Compute `3a - 2b`.",
         'a = np.array([1, 0])\nb = np.array([0, 1])\npoint = None\ncheck("3a - 2b", point, [3, -2])',
         'a = np.array([1, 0])\nb = np.array([0, 1])\npoint = 3 * a - 2 * b\ncheck("3a - 2b", point, [3, -2])'),
        ("ex", "3. Dot product",
         "Compute the dot product of `x = [3, 4]` and `y = [1, 2]` twice: with `np.dot`, and by hand (multiply matching entries, then add).",
         'x = np.array([3, 4])\ny = np.array([1, 2])\nd1 = None   # with np.dot\nd2 = None   # by hand\ncheck("np.dot", d1, 11)\ncheck("by hand", d2, 11)',
         'x = np.array([3, 4])\ny = np.array([1, 2])\nd1 = np.dot(x, y)\nd2 = x[0] * y[0] + x[1] * y[1]\ncheck("np.dot", d1, 11)\ncheck("by hand", d2, 11)'),
        ("demo", "Worked example: cosine similarity",
         "`cos = (x·y) / (‖x‖ ‖y‖)`. A value near 1 means the vectors point the same way.",
         'x = np.array([3, 4])\ny = np.array([1, 2])\ncos = np.dot(x, y) / (np.linalg.norm(x) * np.linalg.norm(y))\nprint(round(cos, 4))   # 0.9839'),
        ("ex", "4. Matrix times vector",
         "Multiply `A = [[1, 2], [3, 4]]` by `v = [5, 6]`. Use the `@` operator.",
         'A = np.array([[1, 2], [3, 4]])\nv = np.array([5, 6])\nresult = None\ncheck("A @ v", result, [17, 39])',
         'A = np.array([[1, 2], [3, 4]])\nv = np.array([5, 6])\nresult = A @ v\ncheck("A @ v", result, [17, 39])'),
        ("ex", "5. Determinant",
         "Compute the determinant of `A` with `np.linalg.det`. A determinant of 0 would mean the matrix squashes the plane flat.",
         'A = np.array([[1, 2], [3, 4]])\ndet = None\ncheck("det(A)", det, -2)',
         'A = np.array([[1, 2], [3, 4]])\ndet = np.linalg.det(A)\ncheck("det(A)", det, -2)'),
        ("ex", "6. Solving a linear system",
         "Solve `A x = b` with `np.linalg.solve`, where `A = [[2, 1], [1, -1]]` and `b = [4, 1]`.",
         'A2 = np.array([[2, 1], [1, -1]], dtype=float)\nb = np.array([4, 1], dtype=float)\nx = None\ncheck("x", x, [5/3, 2/3])\nif x is not None:\n    print("A2 @ x =", A2 @ x, "(should equal b)")',
         'A2 = np.array([[2, 1], [1, -1]], dtype=float)\nb = np.array([4, 1], dtype=float)\nx = np.linalg.solve(A2, b)\ncheck("x", x, [5/3, 2/3])\nif x is not None:\n    print("A2 @ x =", A2 @ x, "(should equal b)")'),
        ("demo", "Worked example: least squares",
         "Fit a line through three points. The column of ones in `X` gives the intercept.",
         'X = np.array([[1, 1], [1, 2], [1, 3]], dtype=float)\ny = np.array([2, 4, 5], dtype=float)\ncoef, *_ = np.linalg.lstsq(X, y, rcond=None)\nprint("intercept, slope =", np.round(coef, 3))   # [0.667 1.5]'),
        ("ex", "7. Eigenvalues",
         "Find the eigenvalues of `M = [[2, 0], [0, 3]]` with `np.linalg.eig`. It returns two things: the values and the vectors.",
         'M = np.array([[2, 0], [0, 3]], dtype=float)\nvalues, vectors = None, None\ncheck("eigenvalues", None if values is None else np.sort(values), [2, 3])',
         'M = np.array([[2, 0], [0, 3]], dtype=float)\nvalues, vectors = np.linalg.eig(M)\ncheck("eigenvalues", None if values is None else np.sort(values), [2, 3])\nprint(vectors)'),
        ("ex", "8. SVD",
         "Compute the singular values of `A = [[1, 2], [3, 4]]` with `np.linalg.svd`. It returns `U, s, Vt`; you need `s`.",
         'A = np.array([[1, 2], [3, 4]], dtype=float)\ns = None\ncheck("singular values", s, [5.465, 0.366])',
         'A = np.array([[1, 2], [3, 4]], dtype=float)\nU, s, Vt = np.linalg.svd(A)\ncheck("singular values", s, [5.465, 0.366])'),
        ("ex", "9. Norms",
         "For `v = [3, -4]`: the L1 norm adds absolute values, the L2 norm is the length `sqrt(3² + 4²)`.",
         'v = np.array([3, -4])\nl1 = None\nl2 = None\ncheck("L1", l1, 7)\ncheck("L2", l2, 5)',
         'v = np.array([3, -4])\nl1 = np.sum(np.abs(v))          # or np.linalg.norm(v, 1)\nl2 = np.sqrt(np.sum(v ** 2))     # or np.linalg.norm(v)\ncheck("L1", l1, 7)\ncheck("L2", l2, 5)'),
        ("ex", "10. Distances",
         "Distance from `p = [0, 0]` to `q = [3, 4]`: Euclidean (straight line) and Manhattan (along the grid).",
         'p = np.array([0, 0])\nq = np.array([3, 4])\neuclid = None\nmanhattan = None\ncheck("Euclidean", euclid, 5)\ncheck("Manhattan", manhattan, 7)',
         'p = np.array([0, 0])\nq = np.array([3, 4])\neuclid = np.linalg.norm(q - p)\nmanhattan = np.sum(np.abs(q - p))\ncheck("Euclidean", euclid, 5)\ncheck("Manhattan", manhattan, 7)'),
    ]),
    "probability": ("Probability", [
        ("ex", "1. Sample space",
         "List every outcome of flipping a coin 3 times, like `('H', 'T', 'H')`. Hint: `itertools.product('HT', repeat=3)`.",
         'import itertools\noutcomes = None\ncheck("number of outcomes", None if outcomes is None else len(outcomes), 8)',
         'import itertools\noutcomes = list(itertools.product("HT", repeat=3))\ncheck("number of outcomes", None if outcomes is None else len(outcomes), 8)\nprint(outcomes)'),
        ("ex", "2. Events",
         "Draw one card from 52. There are 13 hearts and 13 spades. Compute P(heart), P(spade), and P(heart or spade).",
         'p_heart = None\np_spade = None\np_union = None\ncheck("P(heart)", p_heart, 0.25)\ncheck("P(spade)", p_spade, 0.25)\ncheck("P(heart or spade)", p_union, 0.5)',
         'p_heart = 13 / 52\np_spade = 13 / 52\np_union = p_heart + p_spade   # they cannot both happen\ncheck("P(heart)", p_heart, 0.25)\ncheck("P(spade)", p_spade, 0.25)\ncheck("P(heart or spade)", p_union, 0.5)'),
        ("demo", "Worked example: simulate it",
         "Draw 100,000 cards at random. The share of hearts should be close to 0.25.",
         'import random\ncards = ["H", "S", "D", "C"] * 13\ndraws = [random.choice(cards) for _ in range(100_000)]\nprint(sum(c == "H" for c in draws) / len(draws))'),
        ("ex", "3. The addition rule",
         "P(A) = 0.6, P(B) = 0.4, P(A and B) = 0.25. Compute P(A or B) = P(A) + P(B) - P(A and B).",
         'union = None\ncheck("P(A or B)", union, 0.75)',
         'union = 0.6 + 0.4 - 0.25\ncheck("P(A or B)", union, 0.75)'),
        ("ex", "4. Conditional probability",
         "300 visitors saw an ad and 60 of them bought. Compute P(buy | saw ad).",
         'p = None\ncheck("P(buy | ad)", p, 0.2)',
         'p = 60 / 300\ncheck("P(buy | ad)", p, 0.2)'),
        ("ex", "5. Bayes' theorem",
         "1,000 people. 1% are sick. The test catches 90% of sick people and wrongly flags 9% of healthy people. Count true positives and false positives, then compute P(sick | positive).",
         'prev, sens, fpr, N = 0.01, 0.9, 0.09, 1000\ntp = None          # sick people who test positive\nfp = None          # healthy people who test positive\nposterior = None   # tp / (tp + fp)\ncheck("true positives", tp, 9)\ncheck("false positives", fp, 89.1)\ncheck("P(sick | positive)", posterior, 0.0918)',
         'prev, sens, fpr, N = 0.01, 0.9, 0.09, 1000\ntp = prev * sens * N\nfp = (1 - prev) * fpr * N\nposterior = tp / (tp + fp)\ncheck("true positives", tp, 9)\ncheck("false positives", fp, 89.1)\ncheck("P(sick | positive)", posterior, 0.0918)'),
        ("demo", "Worked example: a more common disease",
         "Raise the prevalence to 30%. The same test is now much more convincing.",
         'prev, sens, fpr, N = 0.30, 0.9, 0.09, 1000\ntp = prev * sens * N\nfp = (1 - prev) * fpr * N\nprint(round(tp / (tp + fp), 4))   # 0.8108'),
        ("ex", "6. Binomial distribution",
         "Flip a fair coin 3 times. P(exactly two heads) = (ways to choose 2 of 3) × 0.5³. Use `math.comb(3, 2)`.",
         'p = None\ncheck("P(exactly 2 heads)", p, 0.375)',
         'p = math.comb(3, 2) * 0.5 ** 3\ncheck("P(exactly 2 heads)", p, 0.375)'),
        ("demo", "Worked example: expected value",
         "A ticket pays $10 with probability 0.2, otherwise $0. The average payout is the sum of value × probability.",
         'print(10 * 0.2 + 0 * 0.8)   # 2.0'),
    ]),
    "statistics": ("Statistics", [
        ("ex", "1. Mean and median",
         "For `data = [1, 2, 9]`, compute the mean with `data.mean()` and the median with `np.median(data)`. Notice how the 9 pulls the mean up but not the median.",
         'data = np.array([1, 2, 9])\nmean = None\nmedian = None\ncheck("mean", mean, 4.0)\ncheck("median", median, 2.0)',
         'data = np.array([1, 2, 9])\nmean = data.mean()\nmedian = np.median(data)\ncheck("mean", mean, 4.0)\ncheck("median", median, 2.0)'),
        ("demo", "Worked example: standard deviation",
         "How far values sit from the mean, on average.",
         'data = np.array([1, 2, 9])\nprint(round(data.std(ddof=0), 4))   # 3.559'),
        ("demo", "Worked example: the central limit theorem",
         "Take 1,000 samples of 30 values from a skewed distribution and average each one. The averages cluster tightly around the true mean (1).",
         'rng = np.random.default_rng(0)\nsample_means = rng.exponential(size=(1000, 30)).mean(axis=1)\nprint("mean of means:", round(sample_means.mean(), 3))\nprint("spread of means:", round(sample_means.std(), 3))'),
        ("ex", "2. Standard error",
         "The spread of the sample means above should be close to σ / √n. Here σ = 1 and n = 30.",
         'se = None\ncheck("standard error", se, 0.1826)',
         'se = 1 / math.sqrt(30)\ncheck("standard error", se, 0.1826)'),
        ("ex", "3. Confidence interval",
         "Mean 50, σ = 10, n = 100. The standard error is σ / √n. A 95% interval is mean ± 1.96 × standard error.",
         'mean, sigma, n = 50, 10, 100\nse = None\nlo = None\nhi = None\ncheck("standard error", se, 1.0)\ncheck("lower bound", lo, 48.04)\ncheck("upper bound", hi, 51.96)',
         'mean, sigma, n = 50, 10, 100\nse = sigma / math.sqrt(n)\nlo = mean - 1.96 * se\nhi = mean + 1.96 * se\ncheck("standard error", se, 1.0)\ncheck("lower bound", lo, 48.04)\ncheck("upper bound", hi, 51.96)'),
        ("demo", "Worked example: skewness and kurtosis",
         "SciPy measures shape. Positive skew means a long tail to the right.",
         'from scipy import stats\nprint("skew:", round(stats.skew([1, 2, 9]), 4))\nprint("kurtosis:", round(stats.kurtosis([1, 2, 9]), 4))'),
        ("ex", "4. One-sample t statistic",
         "Sample `[52, 55, 48, 51, 50]`, claimed mean 50. Compute t = (sample mean - 50) / (s / √n), where s is the sample standard deviation `x.std(ddof=1)`.",
         'x = np.array([52, 55, 48, 51, 50])\nt = None\ncheck("t", t, 1.0366)',
         'x = np.array([52, 55, 48, 51, 50])\nt = (x.mean() - 50) / (x.std(ddof=1) / math.sqrt(len(x)))\ncheck("t", t, 1.0366)'),
        ("demo", "Worked example: the same test in SciPy",
         "SciPy gives the same t, plus a p-value. A large p-value means the data fit the claim of 50.",
         'from scipy import stats\nres = stats.ttest_1samp([52, 55, 48, 51, 50], 50)\nprint("t =", round(res.statistic, 4), " p =", round(res.pvalue, 4))'),
        ("ex", "5. Chi-square statistic",
         "Observed counts `[30, 20]`; with a fair split we expect `[25, 25]`. Compute chi² = Σ (observed - expected)² / expected.",
         'observed = np.array([30, 20])\nexpected = np.array([25, 25])\nchi2 = None\ncheck("chi-square", chi2, 2.0)',
         'observed = np.array([30, 20])\nexpected = np.array([25, 25])\nchi2 = np.sum((observed - expected) ** 2 / expected)\ncheck("chi-square", chi2, 2.0)'),
        ("ex", "6. Correlation",
         "For `x = [1, 2, 3, 4]` and `y = [2, 4, 6, 8]`, compute the Pearson correlation with `np.corrcoef(x, y)[0, 1]`.",
         'x = np.array([1, 2, 3, 4])\ny = np.array([2, 4, 6, 8])\nr = None\ncheck("Pearson r", r, 1.0)',
         'x = np.array([1, 2, 3, 4])\ny = np.array([2, 4, 6, 8])\nr = np.corrcoef(x, y)[0, 1]\ncheck("Pearson r", r, 1.0)'),
        ("ex", "7. Stratified sampling",
         "Two groups of 100 people. Take 5 at random from each group with `rng.choice(group, 5, replace=False)` and join them.",
         'rng = np.random.default_rng(1)\ng1 = np.arange(100)\ng2 = np.arange(100, 200)\nsample = None\ncheck("sample size", None if sample is None else len(sample), 10)\ncheck("from group 2", None if sample is None else int(np.sum(np.asarray(sample) >= 100)), 5)',
         'rng = np.random.default_rng(1)\ng1 = np.arange(100)\ng2 = np.arange(100, 200)\nsample = np.concatenate([rng.choice(g1, 5, replace=False), rng.choice(g2, 5, replace=False)])\ncheck("sample size", None if sample is None else len(sample), 10)\ncheck("from group 2", None if sample is None else int(np.sum(np.asarray(sample) >= 100)), 5)\nprint(sample)'),
        ("demo", "Worked example: Mann-Whitney U test",
         "A test that compares two groups by rank, with no normal-distribution assumption.",
         'from scipy import stats\nres = stats.mannwhitneyu([1, 2, 3], [4, 5, 6])\nprint("U =", res.statistic, " p =", round(res.pvalue, 4))'),
        ("ex", "8. Fit a regression line",
         "Hours studied `x` and test scores `y`. `np.polyfit(x, y, 1)` returns the slope and the intercept of the least-squares line, in that order.",
         'x = np.array([1, 2, 3, 4, 5])\ny = np.array([52, 60, 71, 80, 88])\nslope = None\nintercept = None\ncheck("slope", slope, 9.2)\ncheck("intercept", intercept, 42.6)',
         'x = np.array([1, 2, 3, 4, 5])\ny = np.array([52, 60, 71, 80, 88])\nslope, intercept = np.polyfit(x, y, 1)\ncheck("slope", slope, 9.2)\ncheck("intercept", intercept, 42.6)'),
        ("ex", "9. Residuals and R-squared",
         "Predictions are `42.6 + 9.2 * x`. Residuals are `y - pred`. Then R² = 1 - (sum of squared residuals) / (sum of squared distances from the mean of y).",
         'x = np.array([1, 2, 3, 4, 5])\ny = np.array([52, 60, 71, 80, 88])\npred = 42.6 + 9.2 * x\nresiduals = None\nr2 = None\ncheck("residuals", residuals, [0.2, -1.0, 0.8, 0.6, -0.6])\ncheck("R squared", r2, 0.9972, tol=1e-3)',
         'x = np.array([1, 2, 3, 4, 5])\ny = np.array([52, 60, 71, 80, 88])\npred = 42.6 + 9.2 * x\nresiduals = y - pred\nr2 = 1 - np.sum(residuals ** 2) / np.sum((y - y.mean()) ** 2)\ncheck("residuals", residuals, [0.2, -1.0, 0.8, 0.6, -0.6])\ncheck("R squared", r2, 0.9972, tol=1e-3)'),
        ("demo", "Worked example: a residual pattern",
         "Fit a straight line to curved data (y = x²). The residuals go +, -, -, -, + : a U-shape, so a straight line is the wrong model even though R² looks high.",
         'from scipy import stats\nx = np.arange(1, 8)\ny = x ** 2\nfit = stats.linregress(x, y)\nresiduals = y - (fit.intercept + fit.slope * x)\nprint("R^2:", round(fit.rvalue ** 2, 3))\nprint("residuals:", np.round(residuals, 2))'),
        ("ex", "10. Welch's t-test",
         "Group `b` is far more spread out than group `a`. Check it with Levene's test, then run Welch's t-test, which does not assume equal variances: `stats.ttest_ind(a, b, equal_var=False).pvalue`.",
         'from scipy import stats\na = np.array([10.2, 9.8, 10.5, 10.1, 9.9, 10.4, 10.0, 10.3])\nb = np.array([11.5, 8.2, 13.9, 9.0, 12.7, 7.8])\nprint("Levene p:", round(stats.levene(a, b).pvalue, 5))   # small: spreads differ\np_welch = None\ncheck("Welch p-value", p_welch, 0.7386)',
         'from scipy import stats\na = np.array([10.2, 9.8, 10.5, 10.1, 9.9, 10.4, 10.0, 10.3])\nb = np.array([11.5, 8.2, 13.9, 9.0, 12.7, 7.8])\nprint("Levene p:", round(stats.levene(a, b).pvalue, 5))   # small: spreads differ\np_welch = stats.ttest_ind(a, b, equal_var=False).pvalue\ncheck("Welch p-value", p_welch, 0.7386)'),
        ("ex", "11. Chi-square expected count",
         "A chi-square test needs an expected count of about 5 or more in each cell. Expected = row total × column total / grand total.",
         'row_total, col_total, n = 20, 30, 200\nexpected = None\ncheck("expected count", expected, 3.0)\nif expected is not None:\n    print("OK for chi-square" if expected >= 5 else "Too small: use Fisher\'s exact test")',
         'row_total, col_total, n = 20, 30, 200\nexpected = row_total * col_total / n\ncheck("expected count", expected, 3.0)\nif expected is not None:\n    print("OK for chi-square" if expected >= 5 else "Too small: use Fisher\'s exact test")'),
    ]),
    "calculus": ("Calculus", [
        ("ex", "1. Derivative",
         "Estimate the slope of f(x) = x² at x = 3: `(f(x + h) - f(x - h)) / (2h)` with a tiny `h`.",
         'h = 1e-6\nf = lambda x: x ** 2\nd = None\ncheck("f\'(3)", d, 6.0)',
         'h = 1e-6\nf = lambda x: x ** 2\nd = (f(3 + h) - f(3 - h)) / (2 * h)\ncheck("f\'(3)", d, 6.0)'),
        ("ex", "2. Partial derivative",
         "For f(x, y) = x²y, estimate ∂f/∂x at (2, 3). Nudge only x and keep y fixed.",
         'h = 1e-6\nf = lambda x, y: x ** 2 * y\ndx = None\ncheck("df/dx at (2, 3)", dx, 12.0)',
         'h = 1e-6\nf = lambda x, y: x ** 2 * y\ndx = (f(2 + h, 3) - f(2 - h, 3)) / (2 * h)\ncheck("df/dx at (2, 3)", dx, 12.0)'),
        ("ex", "3. Gradient",
         "For f(x, y) = x² + y², the gradient is `[2x, 2y]`. Compute it at p = (1, 2).",
         'p = np.array([1.0, 2.0])\ngrad = None\ncheck("gradient", grad, [2, 4])',
         'p = np.array([1.0, 2.0])\ngrad = 2 * p\ncheck("gradient", grad, [2, 4])'),
        ("ex", "4. Gradient descent",
         "Minimize f(x) = x², starting at x = 4. Each step moves against the slope: `x = x - learning_rate * slope`, where the slope is `2 * x`. Fix the update line.",
         '# Given\nx = 4.0\nlearning_rate = 0.1\n\n# Your turn: replace 0 with the slope\nfor _ in range(50):\n    x = x - learning_rate * 0\n\n# Check\ncheck("x after 50 steps", x, 0.0)',
         '# Given\nx = 4.0\nlearning_rate = 0.1\n\n# Answer\nfor _ in range(50):\n    x = x - learning_rate * (2 * x)\n\n# Check\ncheck("x after 50 steps", x, 0.0)'),
        ("ex", "5. Chain rule",
         "The derivative of sin(x²) is cos(x²) · 2x. Compute it exactly at x = 1 and compare with the numerical estimate.",
         'h = 1e-6\nf = lambda x: math.sin(x ** 2)\nnumeric = (f(1 + h) - f(1 - h)) / (2 * h)\nexact = None\ncheck("exact", exact, numeric)\nprint("numeric estimate:", round(numeric, 4))',
         'h = 1e-6\nf = lambda x: math.sin(x ** 2)\nnumeric = (f(1 + h) - f(1 - h)) / (2 * h)\nexact = math.cos(1 ** 2) * 2 * 1\ncheck("exact", exact, numeric)\nprint("numeric estimate:", round(numeric, 4))'),
        ("ex", "6. Hessian",
         "For f(x, y) = x² + y², the second derivatives are ∂²f/∂x² = 2, ∂²f/∂y² = 2, and the mixed ones are 0. Write the Hessian as a 2×2 array.",
         'H = None\ncheck("Hessian", H, [[2, 0], [0, 2]])\nif H is not None:\n    print("eigenvalues:", np.linalg.eigvalsh(H), "(all positive, so this is a minimum)")',
         'H = np.array([[2, 0], [0, 2]])\ncheck("Hessian", H, [[2, 0], [0, 2]])\nif H is not None:\n    print("eigenvalues:", np.linalg.eigvalsh(H), "(all positive, so this is a minimum)")'),
        ("ex", "7. Integral as a sum",
         "Approximate the area under 2x from 0 to 1 with thin rectangles: the sum of `2 * x * dx` over many x values.",
         'n = 100_000\ndx = 1 / n\nxs = np.arange(n) * dx\ntotal = None\ncheck("area", total, 1.0)',
         'n = 100_000\ndx = 1 / n\nxs = np.arange(n) * dx\ntotal = np.sum(2 * xs * dx)\ncheck("area", total, 1.0)'),
        ("demo", "Worked example: AUC from scores",
         "AUC is the share of (positive, negative) pairs where the positive gets the higher score.",
         'scores = np.array([0.9, 0.8, 0.4, 0.2])\nlabels = np.array([1, 1, 0, 0])\npos = scores[labels == 1]\nneg = scores[labels == 0]\nprint(sum(p > n for p in pos for n in neg) / (len(pos) * len(neg)))   # 1.0'),
    ]),
}


def lines(text):
    parts = text.split("\n")
    return [p + "\n" for p in parts[:-1]] + [parts[-1]]


def md(text, **meta):
    return {"cell_type": "markdown", "id": None, "metadata": meta, "source": lines(text)}


def code(text, **meta):
    return {"cell_type": "code", "id": None, "metadata": meta, "execution_count": None,
            "outputs": [], "source": lines(text)}


import re

ANSWER_VARS = re.compile(r"^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*=\s*None\b")


def layout(src, starter, is_solution):
    """Split exercise code into three blocks with a blank line and a short
    comment before each: the given data, your answer, and the check."""
    if "\n\n" in src:            # already laid out by hand
        return src
    names = set()
    for line in starter.split("\n"):
        m = ANSWER_VARS.match(line)
        if m:
            names.update(n.strip() for n in m.group(1).split(","))
    rows = src.split("\n")
    def assigns(line):
        m = re.match(r"^([\w\s,*]+?)\s*=(?!=)", line)
        return bool(m) and bool(names & {n.strip(" *") for n in m.group(1).split(",")})
    first_answer = next((i for i, l in enumerate(rows) if assigns(l)), None)
    first_check = next((i for i, l in enumerate(rows) if l.startswith("check(")), len(rows))
    out = []
    given = rows[:first_answer if first_answer is not None else first_check]
    if given:
        out += ["# Given"] + given + [""]
    if first_answer is not None:
        out += ["# Answer" if is_solution else "# Your turn: replace each None"] + rows[first_answer:first_check] + [""]
    out += ["# Check"] + rows[first_check:]
    if not is_solution:
        # Move a comment after "= None" to its own line above it, so nothing follows None.
        # Otherwise a double-click on None can also select the spaces before the comment.
        moved = []
        for line in out:
            m = re.match(r"^(\s*)(.*=\s*None(?:\s*,\s*None)*)\s+#\s*(.*)$", line)
            if m:
                moved += [f"{m.group(1)}# {m.group(3)}", m.group(1) + m.group(2)]
            else:
                moved.append(line)
        out = moved
    return "\n".join(out)


def layout_demo(src):
    """Put a blank line before the closing print lines of a worked example."""
    if "\n\n" in src:
        return src
    rows = src.split("\n")
    i = len(rows)
    while i > 0 and rows[i - 1].startswith("print("):
        i -= 1
    if 0 < i < len(rows):
        rows = rows[:i] + [""] + rows[i:]
    return "\n".join(rows)


def intro_beginner(title, slug):
    return f"""# {title} - first steps in Python

Small exercises, one idea each. No experience needed.

1. On the course site the tools load by themselves. In Jupyter or Colab, run the first code cell once.
2. In each exercise, find the line that says `None` and replace `None` with the answer. The comment just above it gives a hint.
3. Run the cell. `[OK]` means right, `[X ]` means try again, `[ ]` means not answered yet.
4. Stuck? Open **Solution** under the exercise.

Open it in [Google Colab](https://colab.research.google.com/github/{REPO}/blob/main/notebooks/{slug}.ipynb), Jupyter, or on the course site."""


# Beginner level: one small idea per exercise, a hint on the answer line.
BEGINNER = {
    "linear-algebra": ("Linear Algebra", [
        ("ex", "1. A list of numbers",
         "A vector is just a list of numbers. Store the prices 10, 20 and 30 in a NumPy array.",
         'prices = None   # hint: np.array([10, 20, 30])\ncheck("prices", prices, [10, 20, 30])',
         'prices = np.array([10, 20, 30])\ncheck("prices", prices, [10, 20, 30])'),
        ("ex", "2. Adding two vectors",
         "Vectors add place by place: first + first, second + second.",
         'a = np.array([1, 2])\nb = np.array([3, 4])\ntotal = None   # hint: a + b\ncheck("a + b", total, [4, 6])',
         'a = np.array([1, 2])\nb = np.array([3, 4])\ntotal = a + b\ncheck("a + b", total, [4, 6])'),
        ("ex", "3. Multiplying by a number",
         "Multiplying a vector by 2 doubles every number in it.",
         'v = np.array([1, 2, 3])\ndoubled = None   # hint: 2 * v\ncheck("2 * v", doubled, [2, 4, 6])',
         'v = np.array([1, 2, 3])\ndoubled = 2 * v\ncheck("2 * v", doubled, [2, 4, 6])'),
        ("ex", "4. Adding up a vector",
         "Add all the numbers in `v` together.",
         'v = np.array([3, 4, 5])\ntotal = None   # hint: v.sum()\ncheck("sum", total, 12)',
         'v = np.array([3, 4, 5])\ntotal = v.sum()\ncheck("sum", total, 12)'),
        ("ex", "5. Dot product, step by step",
         "First multiply place by place, then add the results. That is the dot product.",
         'a = np.array([1, 2])\nb = np.array([3, 4])\nproducts = None   # hint: a * b\ndot = None        # hint: products.sum()\ncheck("a * b", products, [3, 8])\ncheck("dot product", dot, 11)',
         'a = np.array([1, 2])\nb = np.array([3, 4])\nproducts = a * b\ndot = products.sum()\ncheck("a * b", products, [3, 8])\ncheck("dot product", dot, 11)'),
        ("ex", "6. Length of a vector",
         "The arrow from (0, 0) to (3, 4) has length √(3² + 4²).",
         'v = np.array([3, 4])\nlength = None   # hint: np.sqrt(3**2 + 4**2)\ncheck("length", length, 5)',
         'v = np.array([3, 4])\nlength = np.sqrt(3**2 + 4**2)   # or np.linalg.norm(v)\ncheck("length", length, 5)'),
        ("ex", "7. Shape of a table",
         "A matrix is a table. `M.shape` tells you how many rows and columns it has.",
         'M = np.array([[1, 2, 3],\n              [4, 5, 6]])\nrows, cols = None, None   # hint: M.shape\ncheck("rows", rows, 2)\ncheck("columns", cols, 3)',
         'M = np.array([[1, 2, 3],\n              [4, 5, 6]])\nrows, cols = M.shape\ncheck("rows", rows, 2)\ncheck("columns", cols, 3)'),
    ]),
    "probability": ("Probability", [
        ("ex", "1. Flipping a coin",
         "A coin has 2 sides and 1 of them is heads. Probability = good outcomes ÷ all outcomes.",
         'p_heads = None   # hint: 1 / 2\ncheck("P(heads)", p_heads, 0.5)',
         'p_heads = 1 / 2\ncheck("P(heads)", p_heads, 0.5)'),
        ("ex", "2. Rolling a six",
         "A die has 6 sides. What is the chance of rolling a 6?",
         'p_six = None   # hint: 1 / 6\ncheck("P(six)", p_six, 0.1667)',
         'p_six = 1 / 6\ncheck("P(six)", p_six, 0.1667)'),
        ("ex", "3. Rolling an even number",
         "The even sides are 2, 4 and 6. Count them and divide by all 6 sides.",
         'p_even = None   # hint: 3 / 6\ncheck("P(even)", p_even, 0.5)',
         'p_even = 3 / 6\ncheck("P(even)", p_even, 0.5)'),
        ("ex", "4. The opposite event",
         "The chance of rain is 0.3. The chance of no rain is everything else: 1 minus the chance of rain.",
         'p_rain = 0.3\np_no_rain = None   # hint: 1 - p_rain\ncheck("P(no rain)", p_no_rain, 0.7)',
         'p_rain = 0.3\np_no_rain = 1 - p_rain\ncheck("P(no rain)", p_no_rain, 0.7)'),
        ("ex", "5. Two coins",
         "Two coins land heads together with chance ½ × ½: multiply the chances.",
         'p_both = None   # hint: 0.5 * 0.5\ncheck("P(two heads)", p_both, 0.25)',
         'p_both = 0.5 * 0.5\ncheck("P(two heads)", p_both, 0.25)'),
        ("ex", "6. Counting outcomes",
         "Two dice: each has 6 sides. How many different pairs can come up?",
         'pairs = None   # hint: 6 * 6\ncheck("number of pairs", pairs, 36)',
         'pairs = 6 * 6\ncheck("number of pairs", pairs, 36)'),
        ("demo", "Worked example: flip a coin 10,000 times",
         "The share of heads gets close to 0.5.",
         'import random\nflips = [random.choice(["H", "T"]) for _ in range(10_000)]\nprint(flips.count("H") / len(flips))'),
    ]),
    "statistics": ("Statistics", [
        ("ex", "1. The average",
         "Add up the scores and divide by how many there are.",
         'scores = [70, 80, 90]\nmean = None   # hint: sum(scores) / len(scores)\ncheck("mean", mean, 80)',
         'scores = [70, 80, 90]\nmean = sum(scores) / len(scores)\ncheck("mean", mean, 80)'),
        ("ex", "2. The middle value",
         "The median is the middle number after sorting. Here one age is very large; see how the median ignores it.",
         'ages = np.array([20, 22, 60])\nmedian = None   # hint: np.median(ages)\ncheck("median", median, 22)',
         'ages = np.array([20, 22, 60])\nmedian = np.median(ages)\ncheck("median", median, 22)'),
        ("ex", "3. The range",
         "The range is the biggest value minus the smallest one.",
         'data = [3, 9, 4]\nspread = None   # hint: max(data) - min(data)\ncheck("range", spread, 6)',
         'data = [3, 9, 4]\nspread = max(data) - min(data)\ncheck("range", spread, 6)'),
        ("ex", "4. Counting values above 50",
         "`data > 50` gives True or False for each value. Adding them counts the True ones.",
         'data = np.array([30, 60, 80, 40])\ncount = None   # hint: np.sum(data > 50)\ncheck("values above 50", count, 2)',
         'data = np.array([30, 60, 80, 40])\ncount = np.sum(data > 50)\ncheck("values above 50", count, 2)'),
        ("ex", "5. Percentages",
         "15 of 60 students passed. What percent is that?",
         'percent = None   # hint: 15 / 60 * 100\ncheck("percent", percent, 25)',
         'percent = 15 / 60 * 100\ncheck("percent", percent, 25)'),
        ("ex", "6. How spread out?",
         "The standard deviation says how far values usually are from the average.",
         'data = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nsd = None   # hint: np.std(data)\ncheck("standard deviation", sd, 2.0)',
         'data = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nsd = np.std(data)\ncheck("standard deviation", sd, 2.0)'),
        ("demo", "Worked example: do two things move together?",
         "Hours studied and test score. A correlation near 1 means they rise together.",
         'hours = np.array([1, 2, 3, 4, 5])\nscore = np.array([52, 60, 71, 80, 88])\nprint(round(np.corrcoef(hours, score)[0, 1], 3))'),
        ("ex", "7. Predict with a line",
         "A line says price = 50 + 3 × size. Use it to predict the price of a 100 m² flat.",
         'size = 100\nprice = None   # hint: 50 + 3 * size\ncheck("predicted price", price, 350)',
         'size = 100\nprice = 50 + 3 * size\ncheck("predicted price", price, 350)'),
        ("ex", "8. The residual",
         "The flat really sold for 340. The residual is actual minus predicted.",
         'actual = 340\npredicted = 350\nresidual = None   # hint: actual - predicted\ncheck("residual", residual, -10)',
         'actual = 340\npredicted = 350\nresidual = actual - predicted\ncheck("residual", residual, -10)'),
        ("ex", "9. Let NumPy find the line",
         "`np.polyfit(x, y, 1)` finds the best straight line and gives back the slope first, then the intercept.",
         'hours = np.array([1, 2, 3, 4, 5])\nscore = np.array([52, 60, 71, 80, 88])\nslope = None   # hint: np.polyfit(hours, score, 1)[0]\ncheck("slope", slope, 9.2)',
         'hours = np.array([1, 2, 3, 4, 5])\nscore = np.array([52, 60, 71, 80, 88])\nslope = np.polyfit(hours, score, 1)[0]\ncheck("slope", slope, 9.2)'),
        ("ex", "10. How much does the line explain?",
         "R² = 1 - (leftover error) / (total spread). Here the leftover error is 20 and the total spread is 100.",
         'leftover, total = 20, 100\nr2 = None   # hint: 1 - leftover / total\ncheck("R squared", r2, 0.8)',
         'leftover, total = 20, 100\nr2 = 1 - leftover / total\ncheck("R squared", r2, 0.8)'),
        ("ex", "11. Are the spreads similar?",
         "Many tests assume groups have similar spreads. Divide the bigger standard deviation by the smaller one; a ratio above about 2 is a warning sign.",
         'a = np.array([10, 11, 9, 10])\nb = np.array([4, 16, 2, 18])\nratio = None   # hint: np.std(b) / np.std(a)\ncheck("spread ratio", ratio, 10.0)',
         'a = np.array([10, 11, 9, 10])\nb = np.array([4, 16, 2, 18])\nratio = np.std(b) / np.std(a)\ncheck("spread ratio", ratio, 10.0)'),
    ]),
    "calculus": ("Calculus", [
        ("ex", "1. Using a function",
         "`f` squares a number. What is f(3)?",
         'f = lambda x: x ** 2\nvalue = None   # hint: f(3)\ncheck("f(3)", value, 9)',
         'f = lambda x: x ** 2\nvalue = f(3)\ncheck("f(3)", value, 9)'),
        ("ex", "2. Slope of a line",
         "The line goes through (1, 2) and (3, 6). Slope = change in y ÷ change in x.",
         'slope = None   # hint: (6 - 2) / (3 - 1)\ncheck("slope", slope, 2)',
         'slope = (6 - 2) / (3 - 1)\ncheck("slope", slope, 2)'),
        ("ex", "3. Slope of a curve",
         "To find the slope of x² at x = 3, take a tiny step of 0.001 and see how much f changes.",
         'f = lambda x: x ** 2\nslope = None   # hint: (f(3.001) - f(3)) / 0.001\ncheck("slope at 3", slope, 6)',
         'f = lambda x: x ** 2\nslope = (f(3.001) - f(3)) / 0.001\ncheck("slope at 3", slope, 6)'),
        ("ex", "4. The derivative rule",
         "The slope of x² is always 2x. Use it at x = 5.",
         'x = 5\nslope = None   # hint: 2 * x\ncheck("slope at 5", slope, 10)',
         'x = 5\nslope = 2 * x\ncheck("slope at 5", slope, 10)'),
        ("ex", "5. One step downhill",
         "Gradient descent moves against the slope: new x = x - learning rate × slope.",
         'x = 4\nlearning_rate = 0.1\nslope = 2 * x\nnew_x = None   # hint: x - learning_rate * slope\ncheck("new x", new_x, 3.2)',
         'x = 4\nlearning_rate = 0.1\nslope = 2 * x\nnew_x = x - learning_rate * slope\ncheck("new x", new_x, 3.2)'),
        ("ex", "6. Area under a flat line",
         "Under the line y = 2, from x = 0 to x = 3, the area is a rectangle: height × width.",
         'area = None   # hint: 2 * 3\ncheck("area", area, 6)',
         'area = 2 * 3\ncheck("area", area, 6)'),
        ("demo", "Worked example: many steps downhill",
         "Repeat the step from exercise 5. x walks down to the bottom of x², which is 0.",
         'x = 4.0\nfor step in range(5):\n    x = x - 0.1 * (2 * x)\n    print("step", step + 1, "x =", round(x, 3))'),
    ]),
}

NOTEBOOKS["foundations"] = ("The Basics", [
    ("ex", "1. Order of operations",
     "Python follows the math rule: brackets first, then `**`, then `*` and `/`, then `+` and `-`. Compute (2 + 3) × 4 − 6 ÷ 2.",
     'result = None\ncheck("result", result, 17)',
     'result = (2 + 3) * 4 - 6 / 2\ncheck("result", result, 17)'),
    ("ex", "2. Percent change",
     "A price went from 80 to 100. The change in percent is (new − old) ÷ old × 100.",
     'old, new = 80, 100\nchange = None\ncheck("percent change", change, 25)',
     'old, new = 80, 100\nchange = (new - old) / old * 100\ncheck("percent change", change, 25)'),
    ("ex", "3. Distance with a square root",
     "The distance between (1, 2) and (4, 6) is √((4 − 1)² + (6 − 2)²). In Python a square root is `** 0.5`.",
     'dx = 4 - 1\ndy = 6 - 2\ndistance = None\ncheck("distance", distance, 5)',
     'dx = 4 - 1\ndy = 6 - 2\ndistance = (dx ** 2 + dy ** 2) ** 0.5\ncheck("distance", distance, 5)'),
    ("ex", "4. Solve for x",
     "Solve 4x − 7 = 13 by undoing each step: add 7, then divide by 4.",
     'x = None\ncheck("x", x, 5)',
     'x = (13 + 7) / 4\ncheck("x", x, 5)'),
    ("ex", "5. Your own function",
     "Write a function `line(x)` that returns 2x + 1, then use it at x = 3.",
     '# Your turn: replace 0 with the rule 2 * x + 1\ndef line(x):\n    return 0\n\n# Your turn: replace None with line(3)\ny = None\n\n# Check\ncheck("line(3)", y, 7)',
     '# Answer\ndef line(x):\n    return 2 * x + 1\n\ny = line(3)\n\n# Check\ncheck("line(3)", y, 7)'),
    ("ex", "6. Slope between two points",
     "Slope = (y2 − y1) ÷ (x2 − x1). Use the points (1, 3) and (5, 11).",
     'x1, y1 = 1, 3\nx2, y2 = 5, 11\nslope = None\ncheck("slope", slope, 2)',
     'x1, y1 = 1, 3\nx2, y2 = 5, 11\nslope = (y2 - y1) / (x2 - x1)\ncheck("slope", slope, 2)'),
    ("ex", "7. Average with a loop",
     "Add up the list with a `for` loop (no `sum`), then divide by the number of items.",
     '# Given\nscores = [72, 85, 90, 65]\n\n# Your turn: replace 0 with s, then replace None\ntotal = 0\nfor s in scores:\n    total = total + 0\n\naverage = None\n\n# Check\ncheck("total", total, 312)\ncheck("average", average, 78)',
     '# Given\nscores = [72, 85, 90, 65]\n\n# Answer\ntotal = 0\nfor s in scores:\n    total = total + s\n\naverage = total / len(scores)\n\n# Check\ncheck("total", total, 312)\ncheck("average", average, 78)'),
])

BEGINNER["foundations"] = ("The Basics", [
    ("ex", "1. Python as a calculator",
     "Type the calculation 2 + 3 × 4 in Python. In Python, × is written `*`.",
     'answer = None   # hint: 2 + 3 * 4\ncheck("2 + 3 × 4", answer, 14)',
     'answer = 2 + 3 * 4\ncheck("2 + 3 × 4", answer, 14)'),
    ("ex", "2. Brackets first",
     "Now (2 + 3) × 4. The brackets change the answer.",
     'answer = None   # hint: (2 + 3) * 4\ncheck("(2 + 3) × 4", answer, 20)',
     'answer = (2 + 3) * 4\ncheck("(2 + 3) × 4", answer, 20)'),
    ("ex", "3. A percentage",
     "What is 20% of 50? 20% is 0.2.",
     'answer = None   # hint: 0.2 * 50\ncheck("20% of 50", answer, 10)',
     'answer = 0.2 * 50\ncheck("20% of 50", answer, 10)'),
    ("ex", "4. A power",
     "2 to the power 3 (2 × 2 × 2). In Python a power is written `**`.",
     'answer = None   # hint: 2 ** 3\ncheck("2 ** 3", answer, 8)',
     'answer = 2 ** 3\ncheck("2 ** 3", answer, 8)'),
    ("ex", "5. A variable",
     "A shirt costs 20 and you buy 3. Multiply the two variables.",
     'price = 20\nquantity = 3\ntotal = None   # hint: price * quantity\ncheck("total", total, 60)',
     'price = 20\nquantity = 3\ntotal = price * quantity\ncheck("total", total, 60)'),
    ("ex", "6. Solve an equation",
     "x + 5 = 12. Take 5 away from 12 to find x.",
     'x = None   # hint: 12 - 5\ncheck("x", x, 7)',
     'x = 12 - 5\ncheck("x", x, 7)'),
    ("ex", "7. The average of a list",
     "Add up the list with `sum`, then divide by how many items there are (`len`).",
     'scores = [4, 8, 6]\naverage = None   # hint: sum(scores) / len(scores)\ncheck("average", average, 6)',
     'scores = [4, 8, 6]\naverage = sum(scores) / len(scores)\ncheck("average", average, 6)'),
])

# The Python category: one notebook per topic, at least 10 exercises per level (tools/py_topics.py).
from py_topics import PY_FULL, PY_BEGINNER  # noqa: E402
NOTEBOOKS.update(PY_FULL)
BEGINNER.update(PY_BEGINNER)
from py_extra import EXTRA_FULL, EXTRA_BEGINNER  # noqa: E402
NOTEBOOKS.update(EXTRA_FULL)
BEGINNER.update(EXTRA_BEGINNER)
from py_rl import RL_FULL, RL_BEGINNER  # noqa: E402
NOTEBOOKS.update(RL_FULL)
BEGINNER.update(RL_BEGINNER)

ALL = dict(NOTEBOOKS)
ALL.update({f"{k}-beginner": v for k, v in BEGINNER.items()})


def build(slug, use_solutions=False):
    title, items = ALL[slug]
    head = intro_beginner(title, slug) if slug.endswith("-beginner") else intro(title, slug)
    cells = [md(head), code(SETUP, setup=True)]
    for item in items:
        if item[0] == "ex":
            _, head, prompt, starter, solution = item
            starter_l = layout(starter, starter, False)
            solution_l = layout(solution, starter, True)
            cells.append(md(f"## {head}\n\n{prompt}"))
            cells.append(code(solution_l if use_solutions else starter_l, exercise=True))
            cells.append(md("<details>\n<summary>Solution</summary>\n\n```python\n" + solution_l + "\n```\n\n</details>",
                            solution=True))
        else:
            _, head, prompt, src = item
            cells.append(md(f"### {head}\n\n{prompt}"))
            cells.append(code(layout_demo(src)))
    for i, c in enumerate(cells):
        c["id"] = f"{slug[:4]}-{i:02d}"
    return {
        "cells": cells,
        "metadata": {
            "kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
            "language_info": {"name": "python"},
            "colab": {"provenance": []},
        },
        "nbformat": 4,
        "nbformat_minor": 5,
    }


def run_cells(nb):
    """Run the notebook's code cells in one namespace; return the printed text."""
    import contextlib
    import io
    import os
    import tempfile
    ns, buf = {}, io.StringIO()
    here = os.getcwd()
    os.chdir(tempfile.mkdtemp())      # exercises that write files do it in a scratch folder
    with contextlib.redirect_stdout(buf):
        for c in nb["cells"]:
            if c["cell_type"] == "code":
                exec("".join(c["source"]), ns)
    os.chdir(here)
    return buf.getvalue()


def main():
    OUT.mkdir(exist_ok=True)
    test = "--test" in sys.argv
    failed = False
    for slug in ALL:
        nb = build(slug)
        (OUT / f"{slug}.ipynb").write_text(json.dumps(nb, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        if test:
            starter_out = run_cells(nb)
            solved_out = run_cells(build(slug, use_solutions=True))
            bad = [l for l in solved_out.splitlines() if l.startswith(("[X", "[ ]"))]
            wrong_start = [l for l in starter_out.splitlines() if l.startswith("[OK]")]
            print(f"{slug}: starter ran, {starter_out.count('[ ]')} unanswered, "
                  f"{starter_out.count('[X')} not right yet; solved: {solved_out.count('[OK]')} OK, {len(bad)} failing")
            for l in bad + wrong_start:
                print("   problem:", l)
                failed = True
    # The same notebooks as a script, so the site's notebook page also works when
    # index.html is opened from disk (browsers block fetch() on file:// pages).
    data = {slug: build(slug) for slug in ALL}
    (ROOT / "js" / "notebooks-data.js").write_text(
        "// Generated by tools/build_notebooks.py - do not edit by hand.\n"
        "window.NOTEBOOK_DATA = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
