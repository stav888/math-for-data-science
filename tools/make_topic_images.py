"""Draws one explanation image per Python topic into images/topic-<module id>.png.
Pure matplotlib (no API). Run: python tools/make_topic_images.py"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Circle, FancyArrowPatch

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "images")
os.makedirs(OUT, exist_ok=True)
INK, BLUE, CORAL, TEAL, AMBER, GREY, LIGHT = "#1f2a44", "#4a90ff", "#f56565", "#22b8a6", "#f5a524", "#8a94a8", "#eef3fb"
COLORS = [BLUE, CORAL, TEAL, AMBER]


def canvas(title, sub):
    fig, ax = plt.subplots(figsize=(12, 6), dpi=100)
    ax.set_xlim(0, 12); ax.set_ylim(0, 6); ax.axis("off")
    fig.patch.set_facecolor("white")
    ax.text(0.4, 5.5, title, fontsize=26, fontweight="bold", color=INK, va="center")
    ax.text(0.4, 4.95, sub, fontsize=14, color=GREY, va="center")
    return fig, ax


def box(ax, x, y, w, h, text, fc=LIGHT, ec=BLUE, tc=INK, fs=15, bold=False, mono=False):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.02,rounding_size=0.12", fc=fc, ec=ec, lw=2))
    ax.text(x + w / 2, y + h / 2, text, ha="center", va="center", fontsize=fs, color=tc,
            fontweight="bold" if bold else "normal", family="monospace" if mono else None)


def arrow(ax, p, q, color=INK, rad=0.0, lw=2.5):
    ax.add_patch(FancyArrowPatch(p, q, arrowstyle="-|>", mutation_scale=20, color=color, lw=lw,
                                 connectionstyle=f"arc3,rad={rad}"))


def save(fig, mid, name=None):
    fig.savefig(os.path.join(OUT, name or f"topic-{mid}.png"), facecolor="white", bbox_inches="tight", pad_inches=0.2)
    plt.close(fig)


def basics():
    fig, ax = canvas("Python Basics", "Values go into named boxes, and code decides and repeats")
    for i, (n, v, c) in enumerate([("age", "30", BLUE), ("name", "'Dana'", CORAL), ("ok", "True", TEAL)]):
        x = 0.6 + i * 2.1
        box(ax, x, 3.0, 1.8, 1.0, v, ec=c, mono=True, bold=True)
        ax.text(x + 0.9, 2.65, n, ha="center", fontsize=14, color=c, fontweight="bold", family="monospace")
    ax.text(3.3, 2.0, "variables", ha="center", fontsize=14, color=GREY)
    box(ax, 7.4, 3.2, 1.7, 0.8, "age > 18 ?", ec=AMBER, fs=14, bold=True)
    box(ax, 10.0, 3.7, 1.6, 0.6, "adult", ec=TEAL, fs=13); box(ax, 10.0, 2.9, 1.6, 0.6, "minor", ec=CORAL, fs=13)
    arrow(ax, (9.1, 3.7), (10.0, 4.0)); arrow(ax, (9.1, 3.5), (10.0, 3.2))
    ax.text(8.25, 2.5, "if / else", ha="center", fontsize=14, color=GREY)
    for i in range(5):
        ax.add_patch(Circle((1.0 + i * 1.0, 1.0), 0.28, fc=BLUE if i < 4 else LIGHT, ec=BLUE, lw=2))
    arrow(ax, (5.7, 1.0), (6.2, 1.0))
    ax.text(7.5, 1.0, "for i in range(5):  repeat", fontsize=15, color=INK, va="center", family="monospace")
    save(fig, "python")


def text():
    fig, ax = canvas("Strings & Regex", "Slice text, format it, and find patterns")
    s = "data-2026"
    for i, ch in enumerate(s):
        box(ax, 0.6 + i * 0.75, 3.4, 0.68, 0.8, ch, ec=BLUE if i < 4 else CORAL, fs=18, mono=True, bold=True)
        ax.text(0.94 + i * 0.75, 3.15, str(i), ha="center", fontsize=11, color=GREY)
    ax.text(0.6, 2.7, "s[0:4]  ->  'data'", fontsize=15, color=BLUE, family="monospace")
    ax.text(0.6, 2.2, "s[5:]   ->  '2026'", fontsize=15, color=CORAL, family="monospace")
    box(ax, 7.9, 3.1, 3.6, 1.1, "f\"Hi {name}!\"", ec=TEAL, fs=17, mono=True, bold=True)
    ax.text(9.7, 2.7, "f-string", ha="center", fontsize=14, color=GREY)
    box(ax, 0.6, 0.7, 4.4, 0.9, r"\d{3}-\d{4}", ec=AMBER, fs=18, mono=True, bold=True)
    arrow(ax, (5.1, 1.15), (6.1, 1.15))
    box(ax, 6.2, 0.7, 3.0, 0.9, "555-0199", ec=TEAL, fs=18, mono=True, bold=True)
    ax.text(10.4, 1.15, "regex match", fontsize=14, color=GREY, va="center")
    save(fig, "py-text")


def collections():
    fig, ax = canvas("Lists, Tuples, Sets & Dicts", "Four ways to keep many values together")
    heads = [("list", "[ 3, 1, 3 ]", "ordered, editable", BLUE), ("tuple", "( 3, 1, 3 )", "ordered, fixed", CORAL),
             ("set", "{ 3, 1 }", "unique only", TEAL), ("dict", "{ 'a': 1 }", "key -> value", AMBER)]
    for i, (n, ex, d, c) in enumerate(heads):
        x = 0.5 + i * 2.85
        box(ax, x, 2.5, 2.6, 1.6, "", ec=c)
        ax.text(x + 1.3, 3.8, n, ha="center", fontsize=20, color=c, fontweight="bold")
        ax.text(x + 1.3, 3.2, ex, ha="center", fontsize=15, color=INK, family="monospace")
        ax.text(x + 1.3, 2.75, d, ha="center", fontsize=12, color=GREY)
    ax.text(0.5, 1.5, "[x * 2 for x in nums if x > 0]", fontsize=17, color=INK, family="monospace")
    ax.text(0.5, 0.9, "list comprehension: build a new list in one line", fontsize=13, color=GREY)
    save(fig, "py-collections")


def funcs():
    fig, ax = canvas("Functions", "Inputs go in, a result comes out")
    box(ax, 0.8, 3.0, 2.2, 1.0, "price, tax", ec=BLUE, fs=16, mono=True)
    box(ax, 4.2, 2.6, 3.6, 1.8, "", ec=CORAL)
    ax.text(6.0, 3.9, "def total(price, tax):", ha="center", fontsize=12, family="monospace", color=INK)
    ax.text(6.0, 3.3, "return price * (1 + tax)", ha="center", fontsize=12, family="monospace", color=CORAL)
    box(ax, 9.0, 3.0, 2.2, 1.0, "118.0", ec=TEAL, fs=18, mono=True, bold=True)
    arrow(ax, (3.0, 3.5), (4.2, 3.5)); arrow(ax, (7.8, 3.5), (9.0, 3.5))
    ax.text(0.8, 1.6, "lambda x: x ** 2", fontsize=17, family="monospace", color=INK)
    ax.text(0.8, 1.05, "a tiny function with no name", fontsize=13, color=GREY)
    ax.text(6.6, 1.6, "yield 1, 2, 3, ...", fontsize=17, family="monospace", color=INK)
    ax.text(6.6, 1.05, "a generator gives values one at a time", fontsize=13, color=GREY)
    save(fig, "py-funcs")


def oop():
    fig, ax = canvas("Classes & Errors", "A class is a blueprint, and try/except catches problems")
    box(ax, 0.6, 2.2, 3.6, 2.0, "", ec=BLUE)
    ax.text(2.4, 3.85, "class Dog", ha="center", fontsize=18, color=BLUE, fontweight="bold", family="monospace")
    ax.text(2.4, 3.3, "name, age", ha="center", fontsize=14, family="monospace", color=INK)
    ax.text(2.4, 2.75, "bark()", ha="center", fontsize=14, family="monospace", color=INK)
    for i, (n, c) in enumerate([("Rex", CORAL), ("Mia", TEAL)]):
        box(ax, 5.2 + i * 1.9, 3.1, 1.6, 0.9, n, ec=c, fs=16, bold=True)
        arrow(ax, (4.2, 3.4 + i * 0.3), (5.2 + i * 1.9, 3.5) if i == 0 else (6.0 + i * 1.1, 4.1), rad=0.0 if i == 0 else -0.35)
    ax.text(6.1, 2.6, "objects (instances)", fontsize=13, color=GREY)
    box(ax, 0.6, 0.5, 2.4, 0.8, "try:", ec=TEAL, fs=16, mono=True)
    arrow(ax, (3.0, 0.9), (4.0, 0.9), color=CORAL)
    box(ax, 4.1, 0.5, 3.4, 0.8, "except ValueError:", ec=CORAL, fs=16, mono=True)
    ax.text(8.0, 0.9, "handle the error calmly", fontsize=13, color=GREY, va="center")
    save(fig, "py-oop")


def io():
    fig, ax = canvas("Files, CSV & JSON", "Read data in, work on it, write it back out")
    box(ax, 0.6, 2.6, 2.4, 1.3, "data.csv", ec=BLUE, fs=18, mono=True, bold=True)
    box(ax, 0.6, 1.0, 2.4, 1.3, "data.json", ec=AMBER, fs=18, mono=True, bold=True)
    box(ax, 4.6, 1.8, 3.0, 1.6, "Python", ec=CORAL, fs=22, bold=True)
    box(ax, 9.2, 2.6, 2.4, 1.3, "result.csv", ec=TEAL, fs=18, mono=True, bold=True)
    arrow(ax, (3.0, 3.2), (4.6, 2.9)); arrow(ax, (3.0, 1.7), (4.6, 2.3)); arrow(ax, (7.6, 2.6), (9.2, 3.1))
    ax.text(3.8, 3.5, "open / read", fontsize=12, color=GREY, ha="center")
    ax.text(8.4, 3.2, "write", fontsize=12, color=GREY, ha="center")
    ax.text(5.6, 0.9, 'with open("data.csv") as f:', fontsize=15, family="monospace", color=INK)
    save(fig, "py-io")


def numpy_():
    fig, ax = canvas("NumPy", "Whole arrays at once, no loops")
    a = np.arange(1, 7).reshape(2, 3)
    for r in range(2):
        for c in range(3):
            box(ax, 0.8 + c * 0.9, 3.0 - r * 0.9, 0.8, 0.8, str(a[r, c]), ec=BLUE, fs=18, bold=True)
    ax.text(2.15, 1.4, "shape (2, 3)", ha="center", fontsize=14, color=GREY)
    ax.text(4.2, 3.3, "* 10", fontsize=24, color=CORAL, fontweight="bold")
    arrow(ax, (4.0, 3.2), (5.6, 3.2), color=CORAL)
    for r in range(2):
        for c in range(3):
            box(ax, 5.9 + c * 1.1, 3.0 - r * 0.9, 1.0, 0.8, str(a[r, c] * 10), ec=TEAL, fs=18, bold=True)
    ax.text(7.6, 1.4, "broadcast: one rule for every cell", ha="center", fontsize=14, color=GREY)
    ax.text(0.8, 0.6, "a.mean(axis=0)   a.reshape(3, 2)   a[:, 1]", fontsize=15, family="monospace", color=INK)
    save(fig, "numpy")


def pandas_():
    fig, ax = canvas("pandas", "A table you can filter, group and join")
    cols = ["city", "sales"]
    rows = [("TLV", 120), ("HFA", 80), ("TLV", 60), ("JLM", 95)]
    for j, c in enumerate(cols):
        box(ax, 0.6 + j * 1.7, 3.6, 1.6, 0.6, c, fc=BLUE, ec=BLUE, tc="white", fs=14, bold=True)
    for i, r in enumerate(rows):
        for j, v in enumerate(r):
            box(ax, 0.6 + j * 1.7, 3.0 - i * 0.6, 1.6, 0.52, str(v), ec=GREY, fs=13)
    arrow(ax, (4.2, 2.6), (5.4, 2.6), color=CORAL)
    ax.text(4.8, 3.05, "groupby", ha="center", fontsize=13, color=CORAL, fontweight="bold")
    for j, c in enumerate(["city", "sum"]):
        box(ax, 5.7 + j * 1.7, 3.6, 1.6, 0.6, c, fc=TEAL, ec=TEAL, tc="white", fs=14, bold=True)
    for i, r in enumerate([("TLV", 180), ("HFA", 80), ("JLM", 95)]):
        for j, v in enumerate(r):
            box(ax, 5.7 + j * 1.7, 3.0 - i * 0.6, 1.6, 0.52, str(v), ec=TEAL, fs=13)
    ax.text(0.6, 0.5, "df[df.sales > 90].groupby('city').sum()", fontsize=16, family="monospace", color=INK)
    save(fig, "pandas")


def algo():
    fig, ax = canvas("Algorithms & Data Structures", "Pick the structure and the method, then count the steps")
    xs = np.linspace(0.9, 4.6, 50)
    ax2 = fig.add_axes([0.07, 0.12, 0.36, 0.5])
    n = np.linspace(1, 10, 100)
    ax2.plot(n, n, color=TEAL, lw=3, label="O(n)"); ax2.plot(n, np.log2(n) + 1, color=BLUE, lw=3, label="O(log n)")
    ax2.plot(n, n ** 2 / 10, color=CORAL, lw=3, label="O(n^2)")
    ax2.legend(frameon=False, fontsize=12); ax2.set_xticks([]); ax2.set_yticks([])
    for s in ("top", "right"): ax2.spines[s].set_visible(False)
    ax2.set_xlabel("input size", color=GREY); ax2.set_ylabel("steps", color=GREY)
    node = {"8": (8.3, 3.8), "3": (7.2, 2.9), "10": (9.4, 2.9), "1": (6.6, 2.0), "6": (7.8, 2.0)}
    for a, b in [("8", "3"), ("8", "10"), ("3", "1"), ("3", "6")]:
        ax.plot([node[a][0], node[b][0]], [node[a][1], node[b][1]], color=GREY, lw=2, zorder=1)
    for k, (x, y) in node.items():
        ax.add_patch(Circle((x, y), 0.32, fc="white", ec=BLUE, lw=2.5, zorder=2))
        ax.text(x, y, k, ha="center", va="center", fontsize=15, fontweight="bold", color=INK, zorder=3)
    ax.text(8.3, 1.2, "binary search tree", ha="center", fontsize=14, color=GREY)
    save(fig, "py-algo")


def charts():
    fig, ax = canvas("Charts", "Pick the chart that answers the question")
    xs = [("line", [0.1, 0.3, 0.25, 0.6, 0.9]), ("bar", None), ("hist", None), ("scatter", None)]
    rng = np.random.default_rng(1)
    for i, (n, _) in enumerate(xs):
        a = fig.add_axes([0.04 + i * 0.235, 0.1, 0.2, 0.5])
        c = COLORS[i]
        if n == "line": a.plot(range(6), [1, 3, 2, 5, 4, 7], color=c, lw=3, marker="o")
        if n == "bar": a.bar(list("ABCD"), [4, 7, 3, 5], color=c)
        if n == "hist": a.hist(rng.normal(0, 1, 300), bins=12, color=c)
        if n == "scatter": x = rng.normal(0, 1, 40); a.scatter(x, x * 0.8 + rng.normal(0, .4, 40), color=c)
        a.set_title(n, color=c, fontsize=16, fontweight="bold")
        a.set_xticks([]); a.set_yticks([])
        for s in ("top", "right"): a.spines[s].set_visible(False)
    save(fig, "py-charts")


def sql():
    fig, ax = canvas("SQL for Data Science", "Ask a table a question")
    box(ax, 0.6, 2.4, 5.0, 1.9, "", ec=BLUE)
    ax.text(0.9, 3.9, "SELECT city, SUM(sales)", fontsize=16, family="monospace", color=BLUE, fontweight="bold")
    ax.text(0.9, 3.4, "FROM orders", fontsize=16, family="monospace", color=INK)
    ax.text(0.9, 2.9, "GROUP BY city;", fontsize=16, family="monospace", color=CORAL, fontweight="bold")
    for i, t in enumerate(["orders", "customers"]):
        box(ax, 7.0 + i * 2.5, 3.4, 2.2, 0.8, t, ec=[TEAL, AMBER][i], fs=15, bold=True)
    ax.plot([8.1, 8.1, 10.6, 10.6], [3.4, 2.9, 2.9, 3.4], color=INK, lw=2)
    ax.text(9.35, 2.5, "JOIN on id", ha="center", fontsize=14, color=GREY)
    ax.text(0.6, 1.2, "rows come back as a new table", fontsize=14, color=GREY)
    save(fig, "py-sql")


def product():
    fig, ax = canvas("Product Analytics", "Funnels, retention and A/B tests")
    ax3 = fig.add_axes([0.05, 0.1, 0.4, 0.5])
    labels = ["Visit", "Sign up", "Buy"]; vals = [100, 40, 12]
    ax3.barh(labels[::-1], vals[::-1], color=[TEAL, AMBER, BLUE])
    for i, v in enumerate(vals[::-1]): ax3.text(v + 2, i, f"{v}%", va="center", fontsize=14, color=INK)
    ax3.set_xticks([]); ax3.tick_params(labelsize=14)
    for s in ("top", "right", "bottom"): ax3.spines[s].set_visible(False)
    a4 = fig.add_axes([0.58, 0.1, 0.38, 0.5])
    w = np.arange(0, 8)
    a4.plot(w, 100 * 0.7 ** w + 12, color=CORAL, lw=3, marker="o")
    a4.set_title("retention by week", fontsize=14, color=GREY)
    a4.set_xticks([]); a4.set_yticks([])
    for s in ("top", "right"): a4.spines[s].set_visible(False)
    save(fig, "py-product")


def ml():
    fig, ax = canvas("Machine Learning", "Learn a rule from examples, then test it on new data")
    rng = np.random.default_rng(3)
    a = fig.add_axes([0.05, 0.1, 0.38, 0.5])
    x1 = rng.normal([-1, -1], 0.6, (40, 2)); x2 = rng.normal([1, 1], 0.6, (40, 2))
    a.scatter(*x1.T, color=BLUE); a.scatter(*x2.T, color=CORAL)
    t = np.linspace(-2.5, 2.5, 10); a.plot(t, -t, color=INK, lw=3, ls="--")
    a.set_xticks([]); a.set_yticks([])
    for s in ("top", "right"): a.spines[s].set_visible(False)
    for i, (n, c) in enumerate([("train 80%", TEAL), ("test 20%", AMBER)]):
        box(ax, 6.2 + i * 3.2, 2.9, [3.0, 1.6][i], 0.8, n, ec=c, fs=15, bold=True)
    ax.text(6.2, 2.2, "fit on train, score on test", fontsize=14, color=GREY)
    ax.text(6.2, 1.4, "fit()  predict()  score()", fontsize=16, family="monospace", color=INK)
    save(fig, "py-ml")


def nn():
    fig, ax = canvas("Neural Networks", "Layers of neurons that learn by gradient descent")
    layers = [3, 4, 4, 2]; xs = [0.9, 2.5, 4.1, 5.7]; pos = []
    for L, (n, x) in enumerate(zip(layers, xs)):
        ys = np.linspace(3.9, 1.1, n) if n > 1 else [2.5]
        pos.append([(x, y) for y in ys])
    for a, b in zip(pos[:-1], pos[1:]):
        for p in a:
            for q in b: ax.plot([p[0], q[0]], [p[1], q[1]], color=GREY, lw=0.8, alpha=0.5, zorder=1)
    for L, ps in enumerate(pos):
        for p in ps: ax.add_patch(Circle(p, 0.22, fc="white", ec=COLORS[L % 4], lw=2.5, zorder=2))
    ax.text(0.9, 0.55, "input", ha="center", fontsize=13, color=GREY); ax.text(5.7, 0.55, "output", ha="center", fontsize=13, color=GREY)
    a2 = fig.add_axes([0.62, 0.12, 0.3, 0.46])
    w = np.linspace(-3, 3, 100); a2.plot(w, w ** 2, color=BLUE, lw=3)
    pts = [2.4, 1.5, 0.8, 0.3]
    a2.scatter(pts, [p ** 2 for p in pts], color=CORAL, zorder=3, s=70)
    a2.set_title("loss: step down the slope", fontsize=14, color=GREY)
    a2.set_xticks([]); a2.set_yticks([])
    for s in ("top", "right"): a2.spines[s].set_visible(False)
    save(fig, "py-nn")


def rl():
    fig, ax = canvas("Reinforcement Learning", "Act, get a reward, get better: from a first try to PPO and GRPO")
    box(ax, 0.6, 2.7, 2.4, 1.0, "Agent", ec=BLUE, bold=True, fs=18)
    box(ax, 4.6, 2.7, 2.4, 1.0, "Environment", ec=TEAL, bold=True, fs=16)
    arrow(ax, (1.8, 3.75), (5.8, 3.75), color=BLUE, rad=-0.35)
    arrow(ax, (5.8, 2.65), (1.8, 2.65), color=CORAL, rad=-0.35)
    ax.text(3.8, 4.55, "action", ha="center", fontsize=15, color=BLUE)
    ax.text(3.8, 1.75, "state + reward", ha="center", fontsize=15, color=CORAL)
    steps = ["bandits", "returns", "Q-learning", "policy gradient", "PPO", "GRPO"]
    for i, name in enumerate(steps):
        y = 0.5 + i * 0.68
        box(ax, 8.2 + i * 0.22, y, 2.3, 0.52, name, ec=COLORS[i % 4], fs=14)
    save(fig, "py-rl")


def precision_recall():
    fig, ax = canvas("Precision & Recall", "Two ways to ask if a yes/no model is useful")
    # --- left: compact confusion matrix
    ax.text(1.95, 4.5, "actually +", ha="center", fontsize=11, color=GREY)
    ax.text(3.65, 4.5, "actually -", ha="center", fontsize=11, color=GREY)
    ax.text(0.3, 3.5, "predicted +", ha="left", va="center", fontsize=11, color=GREY)
    ax.text(0.3, 2.1, "predicted -", ha="left", va="center", fontsize=11, color=GREY)
    cells = [(1.2, 2.9, "TP", "caught", TEAL), (2.9, 2.9, "FP", "false alarm", CORAL),
             (1.2, 1.5, "FN", "missed", AMBER), (2.9, 1.5, "TN", "rightly ignored", BLUE)]
    for x, y, k, d, c in cells:
        box(ax, x, y, 1.5, 1.3, "", ec=c)
        ax.text(x + 0.75, y + 0.8, k, ha="center", va="center", fontsize=22, fontweight="bold", color=c)
        ax.text(x + 0.75, y + 0.35, d, ha="center", va="center", fontsize=10, color=INK)

    # --- cards
    def card(y, ec, name, formula, line):
        box(ax, 5.0, y, 6.7, 1.6, "", ec=ec)
        ax.text(7.2, y + 1.22, name, fontsize=20, fontweight="bold", color=ec, va="center")
        ax.text(7.2, y + 0.8, formula, fontsize=15, family="monospace", fontweight="bold", color=INK, va="center")
        ax.text(7.2, y + 0.38, line, fontsize=12, color=GREY, va="center")

    # Precision: rings + inward arrows + bullseye
    y0 = 3.05
    card(y0, CORAL, "Precision", "TP / (TP + FP)", "of flagged cases, how many were real?")
    cx, cy = 6.0, y0 + 0.8
    for r, c in [(0.62, LIGHT), (0.46, "white"), (0.32, LIGHT)]:
        ax.add_patch(Circle((cx, cy), r, fc=c, ec=BLUE, lw=2))
    ax.add_patch(Circle((cx, cy), 0.15, fc=CORAL, ec=CORAL))
    for ang in (90, 210, 330):
        a = np.radians(ang)
        d = np.array([np.cos(a), np.sin(a)])
        arrow(ax, tuple((cx, cy) + d * 0.76), tuple((cx, cy) + d * 0.18), color=CORAL, lw=2.2)

    # Recall: six people dots
    y1 = 1.35
    card(y1, TEAL, "Recall", "TP / (TP + FN)", "of real cases, how many did we catch?")
    cx, cy = 6.0, y1 + 0.8
    ax.add_patch(Circle((cx, cy), 0.55, fc="none", ec=LIGHT, lw=3))
    kinds = ["ok", "ok", "ok", "ok", "miss", "grey"]
    for i, k in enumerate(kinds):
        a = np.radians(90 - i * 60)
        px, py = cx + 0.55 * np.cos(a), cy + 0.55 * np.sin(a)
        col = {"ok": TEAL, "miss": AMBER, "grey": GREY}[k]
        ax.add_patch(Circle((px, py), 0.19, fc=col, ec="white", lw=1.5, zorder=3))
        if k == "ok":
            ax.plot([px - 0.08, px - 0.02, px + 0.09], [py, py - 0.07, py + 0.08], color="white", lw=2, zorder=4,
                    solid_capstyle="round", solid_joinstyle="round")
        elif k == "miss":
            ax.plot([px - 0.07, px + 0.07], [py - 0.07, py + 0.07], color="white", lw=2, zorder=4, solid_capstyle="round")
            ax.plot([px - 0.07, px + 0.07], [py + 0.07, py - 0.07], color="white", lw=2, zorder=4, solid_capstyle="round")

    # --- bottom: threshold tradeoff strip
    box(ax, 0.3, 0.15, 11.4, 0.9, "", fc=LIGHT, ec=LIGHT)
    ax.text(0.6, 0.6, "Threshold", fontsize=13, fontweight="bold", color=INK, va="center")
    ax.plot([2.6, 9.0], [0.6, 0.6], color=GREY, lw=2)
    ax.plot([5.8, 5.8], [0.4, 0.8], color=INK, lw=3)
    arrow(ax, (5.95, 0.6), (8.8, 0.6), color=TEAL)
    arrow(ax, (5.65, 0.6), (2.8, 0.6), color=CORAL)
    ax.text(8.8, 0.88, "raise: precision up", ha="right", fontsize=11, color=CORAL, fontweight="bold")
    ax.text(8.8, 0.32, "recall down", ha="right", fontsize=11, color=AMBER, fontweight="bold")
    ax.text(2.8, 0.88, "lower: recall up", ha="left", fontsize=11, color=TEAL, fontweight="bold")
    ax.text(2.8, 0.32, "precision down", ha="left", fontsize=11, color=CORAL, fontweight="bold")
    ax.text(9.3, 0.6, "Stricter = fewer false\nalarms, more misses", fontsize=10.5, color=GREY, va="center")
    save(fig, "precision-recall", "explain-precision-recall.png")


def train_test_validation():
    fig, ax = canvas("Train · Test · Validation", "Three piles, three jobs — do not peek at the last one early")
    piles = [
        (0.5, "Train", "learn patterns", BLUE, "24 pets"),
        (4.3, "Validation", "choose features", TEAL, "12 pets"),
        (8.1, "Test", "final honest score", AMBER, "12 pets"),
    ]
    for x, name, job, c, n in piles:
        box(ax, x, 2.2, 3.4, 2.4, "", ec=c)
        ax.text(x + 1.7, 4.2, name, ha="center", fontsize=20, fontweight="bold", color=c)
        ax.text(x + 1.7, 3.55, job, ha="center", fontsize=13, color=INK)
        ax.text(x + 1.7, 2.95, n, ha="center", fontsize=12, color=GREY, family="monospace")
        # tiny pet marks
        for i, (dx, col) in enumerate([(-0.7, BLUE), (-0.25, CORAL), (0.2, BLUE), (0.65, CORAL)]):
            ax.add_patch(Circle((x + 1.7 + dx, 2.55), 0.14, fc=col, ec="white", lw=1.2, zorder=3))
    # arrows
    arrow(ax, (3.9, 3.4), (4.3, 3.4), color=GREY, lw=2)
    arrow(ax, (7.7, 3.4), (8.1, 3.4), color=GREY, lw=2)
    box(ax, 0.5, 0.35, 11.0, 1.5, "", fc=LIGHT, ec=LIGHT)
    ax.text(6.0, 1.4, "Train teaches · Validation chooses · Test reports", ha="center",
            fontsize=15, fontweight="bold", color=INK)
    ax.text(6.0, 0.85, "Tuning on the test set makes the score look better than the wild will feel",
            ha="center", fontsize=12, color=GREY)
    save(fig, "train-test-validation", "explain-train-test-validation.png")


def decision_trees():
    fig, ax = canvas("Decision Trees", "Nested yes/no cuts — stop before you memorise noise")
    # simple tree sketch
    ax.add_patch(Circle((6.0, 4.6), 0.35, fc=BLUE, ec=INK, lw=1.5))
    ax.text(6.0, 4.6, "D?", ha="center", va="center", color="white", fontsize=12, fontweight="bold")
    arrow(ax, (5.7, 4.3), (3.8, 3.4), color=GREY, lw=2)
    arrow(ax, (6.3, 4.3), (8.2, 3.4), color=GREY, lw=2)
    box(ax, 2.4, 2.55, 2.8, 0.9, "Height?", ec=TEAL, fs=14, bold=True)
    box(ax, 7.0, 2.55, 2.8, 0.9, "Oak leaf", ec=AMBER, fs=14, bold=True)
    arrow(ax, (3.2, 2.55), (2.2, 1.5), color=GREY, lw=2)
    arrow(ax, (4.4, 2.55), (5.0, 1.5), color=GREY, lw=2)
    box(ax, 1.1, 0.7, 2.2, 0.75, "Apple", ec=CORAL, fs=13)
    box(ax, 4.0, 0.7, 2.2, 0.75, "Cherry", ec=TEAL, fs=13)
    ax.text(9.5, 1.6, "Deeper → more cuts\nRisk: overfitting", ha="center", fontsize=12, color=GREY)
    save(fig, "decision-trees", "explain-decision-trees.png")


def roc_auc():
    fig, ax = canvas("ROC & AUC", "Every threshold is a point; AUC is the area under the curve")
    # axes box
    box(ax, 1.0, 0.8, 5.5, 4.2, "", ec=GREY)
    ax.text(1.2, 4.7, "TPR", fontsize=12, color=GREY)
    ax.text(5.8, 0.95, "FPR", ha="right", fontsize=12, color=GREY)
    xs = np.linspace(0, 1, 40)
    ys = 1 - (1 - xs) ** 2.2
    px = 1.0 + 0.4 + xs * 4.7
    py = 0.8 + 0.4 + ys * 3.4
    ax.plot(px, py, color=BLUE, lw=3)
    ax.fill_between(px, 0.8 + 0.4, py, color=BLUE, alpha=0.15)
    ax.plot([1.4, 6.1], [1.2, 4.6], color=GREY, lw=1.5, ls="--")
    ax.plot(1.4 + 0.45 * 4.7, 1.2 + 0.72 * 3.4, "o", color=CORAL, ms=12)
    box(ax, 7.0, 2.8, 4.5, 1.8, "", ec=TEAL)
    ax.text(9.25, 4.1, "AUC ≈ area", ha="center", fontsize=18, fontweight="bold", color=TEAL)
    ax.text(9.25, 3.4, "0.5 ≈ coin flip\n→ 1.0 better ranking", ha="center", fontsize=13, color=INK)
    save(fig, "roc-auc", "explain-roc-auc.png")


def bias_variance():
    fig, ax = canvas("Bias & Variance", "Too stiff misses the curve; too wiggly chases noise")
    x = np.linspace(0.4, 3.6, 80)
    truth = 2.8 + 0.9 * np.sin(2.2 * x)
    ax.plot(x, truth, color=GREY, lw=2, ls="--")
    rng = np.random.default_rng(2)
    xs = np.linspace(0.5, 3.5, 14)
    ys = 2.8 + 0.9 * np.sin(2.2 * xs) + rng.normal(0, 0.22, len(xs))
    ax.scatter(xs, ys, s=36, c=BLUE, zorder=3, edgecolors="white", linewidths=0.8)
    # underfit
    ax.plot([0.4, 3.6], [2.5, 3.2], color=CORAL, lw=2.5)
    ax.text(0.5, 4.7, "high bias", color=CORAL, fontsize=13, fontweight="bold")
    # overfit wiggle
    x2 = np.linspace(4.2, 7.4, 80)
    wiggle = 2.8 + 0.9 * np.sin(2.2 * (x2 - 3.8)) + 0.35 * np.sin(9 * (x2 - 3.8))
    ax.plot(x2, wiggle, color=AMBER, lw=2.5)
    xs2 = xs + 3.8
    ax.scatter(xs2, ys, s=36, c=BLUE, zorder=3, edgecolors="white", linewidths=0.8)
    ax.text(4.3, 4.7, "high variance", color=AMBER, fontsize=13, fontweight="bold")
    # sweet
    x3 = np.linspace(8.0, 11.2, 80)
    good = 2.8 + 0.9 * np.sin(2.2 * (x3 - 7.6))
    ax.plot(x3, good, color=TEAL, lw=2.5)
    ax.scatter(xs + 7.6, ys, s=36, c=BLUE, zorder=3, edgecolors="white", linewidths=0.8)
    ax.text(8.1, 4.7, "sweet spot", color=TEAL, fontsize=13, fontweight="bold")
    ax.set_ylim(0.8, 5.2)
    save(fig, "bias-variance", "explain-bias-variance.png")


for f in (basics, text, collections, funcs, oop, io, numpy_, pandas_, algo, charts, sql, product, ml, nn, rl, precision_recall, train_test_validation, decision_trees, roc_auc, bias_variance):
    f()
print(sorted(os.listdir(OUT)))
