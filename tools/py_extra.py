"""Exercise notebooks for the newer topics: charts, SQL, machine learning,
neural networks and product analytics. 10 exercises per level for each.
Exports EXTRA_FULL and EXTRA_BEGINNER (module id -> (title, items))."""
from py_notebooks import ex

EXTRA_FULL, EXTRA_BEGINNER = {}, {}


def _add(target, mid, title, items):
    target[mid] = (title, [(it[0], f"{k}. {it[1]}") + tuple(it[2:]) for k, it in enumerate(items, 1)])


def one(head, prompt, given, name, hint, solution, check):
    """A beginner exercise: one answer variable with a hint above it."""
    return ex(head, prompt, given, f"{name} = None   # hint: {hint}", f"{name} = {solution}", check)


# ================================================================ charts
PLT = "import matplotlib.pyplot as plt\nfig, ax = plt.subplots()"
DRINKS = PLT + '\nnames = ["tea", "latte", "mocha"]\nsold = [4, 9, 2]'
XY = PLT + "\nx = [1, 2, 3, 4]\ny = [10, 30, 20, 40]"
HEIGHTS = "ax.bar(names, sold)"


def heights(var):
    return f'check("bar heights", None if {var} is None else [b.get_height() for b in {var}], [4, 9, 2])'


_add(EXTRA_BEGINNER, "py-charts", "Charts", [
    one("A line chart", "Draw a line through the points with `ax.plot`.", XY, "lines", "ax.plot(x, y)", "ax.plot(x, y)",
        'check("y values", None if lines is None else lines[0].get_ydata(), [10, 30, 20, 40])'),
    one("A bar chart", "Draw one bar for each drink.", DRINKS, "bars", "ax.bar(names, sold)", HEIGHTS, heights("bars")),
    one("A title", "Choose the title `Sales`.", DRINKS + "\n" + HEIGHTS, "title", '"Sales"', '"Sales"\nax.set_title(title)',
        'check("title", title, "Sales")'),
    one("An axis name", "Name the vertical axis `Cups`.", DRINKS + "\n" + HEIGHTS, "label", 'ax.set_ylabel("Cups")', 'ax.set_ylabel("Cups")',
        'check("y label", None if label is None else ax.get_ylabel(), "Cups")'),
    one("The tallest bar", "Which number is the height of the tallest bar?", DRINKS, "tallest", "max(sold)", "max(sold)", 'check("tallest", tallest, 9)'),
    one("A scatter plot", "Draw one dot per point with `ax.scatter`.", XY, "dots", "ax.scatter(x, y)", "ax.scatter(x, y)",
        'check("number of dots", None if dots is None else len(dots.get_offsets()), 4)'),
    one("A histogram", "Count the values into 2 bins. `ax.hist` returns the counts first.", PLT + "\nvalues = [1, 2, 2, 3, 8, 9]",
        "result", "ax.hist(values, bins=2, range=(0, 10))", "ax.hist(values, bins=2, range=(0, 10))",
        'check("counts", None if result is None else result[0], [4, 2])'),
    one("A median", "The line inside a box plot is the median. Compute it.", "data = [7, 1, 9, 3, 5]", "middle", "np.median(data)",
        "np.median(data)", 'check("median", middle, 5)'),
    one("Two panels", "Make a figure with 1 row and 3 charts.", "import matplotlib.pyplot as plt", "made", "plt.subplots(1, 3)", "plt.subplots(1, 3)",
        'check("charts in the figure", None if made is None else len(made[0].axes), 3)'),
    one("A legend", "Two lines already have labels. Add the legend.", XY + '\nax.plot(x, y, label="A")\nax.plot(x, x, label="B")',
        "legend", "ax.legend()", "ax.legend()",
        'check("legend names", None if legend is None else [t.get_text() for t in legend.get_texts()], ["A", "B"])'),
])

SNS = 'import pandas as pd\nimport seaborn as sns\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({"city": ["Haifa", "Eilat", "Haifa", "Eilat"], "size": [50, 60, 70, 90], "price": [100, 110, 140, 190]})\nfig, ax = plt.subplots()'

_add(EXTRA_FULL, "py-charts", "Charts", [
    ex("Line with a marker", "Plot `y` against `x` with round markers, and store the line object (the first item that `plot` returns).", XY,
       "line = None", 'line = ax.plot(x, y, marker="o")[0]',
       'check("marker", None if line is None else line.get_marker(), "o")\ncheck("y values", None if line is None else line.get_ydata(), [10, 30, 20, 40])'),
    ex("Sorted bars", "Sort the drinks from most sold to least sold, then draw the bars.", DRINKS,
       "order = None\nbars = None", 'order = [n for _, n in sorted(zip(sold, names), reverse=True)]\nbars = ax.bar(order, sorted(sold, reverse=True))',
       'check("order", order, ["latte", "tea", "mocha"])\ncheck("bar heights", None if bars is None else [b.get_height() for b in bars], [9, 4, 2])'),
    ex("Axis from zero", "Draw the bars, then force the vertical axis to run from 0 to 12.", DRINKS, "limits = None",
       "ax.bar(names, sold)\nax.set_ylim(0, 12)\nlimits = ax.get_ylim()", 'check("y limits", limits, [0, 12])'),
    ex("Two lines and a legend", "Plot `a` and `b` against `month`, labelled `A` and `B`, and add a legend.",
       PLT + "\nmonth = [1, 2, 3]\na = [5, 7, 9]\nb = [6, 6, 8]", "legend = None",
       'ax.plot(month, a, label="A")\nax.plot(month, b, label="B")\nlegend = ax.legend()',
       'check("legend names", None if legend is None else [t.get_text() for t in legend.get_texts()], ["A", "B"])'),
    ex("Histogram bins", "Make a histogram of `values` with 4 bins between 0 and 20, and keep the counts.", PLT + "\nvalues = [1, 4, 6, 7, 11, 12, 13, 19]",
       "counts = None", "counts = ax.hist(values, bins=4, range=(0, 20))[0]", 'check("counts", counts, [2, 2, 3, 1])'),
    ex("Outlier rule", "A box plot marks values above Q3 + 1.5 × IQR. Compute that upper limit.", "data = np.array([10, 12, 13, 14, 15, 16, 40])",
       "limit = None", "q1, q3 = np.percentile(data, [25, 75])\nlimit = q3 + 1.5 * (q3 - q1)", 'check("upper limit", limit, 20.0)'),
    ex("Subplots", "Make 2 charts side by side. Put a histogram of `v` on the left titled `Spread`, and a line on the right titled `Order`.",
       "import matplotlib.pyplot as plt\nv = [3, 1, 4, 1, 5]", "titles = None",
       'fig, (left, right) = plt.subplots(1, 2)\nleft.hist(v)\nleft.set_title("Spread")\nright.plot(v)\nright.set_title("Order")\ntitles = [a.get_title() for a in fig.axes]',
       'check("titles", titles, ["Spread", "Order"])'),
    ex("Seaborn averages", "Draw the average price per city with `sns.barplot` (no error bars). Then compute the two averages yourself, Haifa first.", SNS,
       "averages = None", 'sns.barplot(data=df, x="city", y="price", errorbar=None, ax=ax)\naverages = [df[df.city == c].price.mean() for c in ["Haifa", "Eilat"]]',
       'check("averages", averages, [120, 150])'),
    ex("Colour by group", "Draw `price` against `size`, coloured by city, and count the colours (cities).", SNS, "n_colours = None",
       'sns.scatterplot(data=df, x="size", y="price", hue="city", ax=ax)\nn_colours = df["city"].nunique()', 'check("colours", n_colours, 2)'),
    ex("Correlation for a heatmap", "Build the correlation table of `size` and `price`, draw it as a heatmap, and read the value between them.", SNS,
       "r = None", 'table = df[["size", "price"]].corr()\nsns.heatmap(table, annot=True, ax=ax)\nr = table.loc["size", "price"]',
       'check("correlation", r, 0.99)'),
])

# ================================================================ SQL
SHOP = '''import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE products (id INTEGER, name TEXT, kind TEXT, price INTEGER);
INSERT INTO products VALUES (1,'pen','office',5), (2,'desk','office',300), (3,'mug','home',25), (4,'lamp','home',80), (5,'kite','toys',40);
CREATE TABLE orders (id INTEGER, product_id INTEGER, qty INTEGER, day INTEGER);
INSERT INTO orders VALUES (1,1,10,1), (2,3,2,1), (3,4,1,2), (4,1,5,3), (5,2,1,3);
""")
def run(query):
    return None if query is None else db.execute(query).fetchall()'''
SQLH = "The tables: products(id, name, kind, price) and orders(id, product_id, qty, day). Write the query as text in quotes. "


def sq(head, prompt, query, expected, hint=None):
    check = f'check("result", run(query), {expected!r})'
    answer = "query = None" + (f"   # hint: {hint}" if hint else "")
    return ex(head, SQLH + prompt, SHOP, answer, f'query = "{query}"', check)


_add(EXTRA_BEGINNER, "py-sql", "SQL", [
    sq("All names", "Get the name of every product.", "SELECT name FROM products", [("pen",), ("desk",), ("mug",), ("lamp",), ("kite",)], '"SELECT name FROM products"'),
    sq("Two columns", "Get name and price of every product.", "SELECT name, price FROM products",
       [("pen", 5), ("desk", 300), ("mug", 25), ("lamp", 80), ("kite", 40)], "SELECT name, price FROM ..."),
    sq("Filter by number", "Names of products that cost more than 50.", "SELECT name FROM products WHERE price > 50", [("desk",), ("lamp",)], "... WHERE price > 50"),
    sq("Filter by text", "Names of the `home` products.", "SELECT name FROM products WHERE kind = 'home'", [("mug",), ("lamp",)], "... WHERE kind = 'home'"),
    sq("Sort", "Names from the cheapest to the most expensive.", "SELECT name FROM products ORDER BY price",
       [("pen",), ("mug",), ("kite",), ("lamp",), ("desk",)], "... ORDER BY price"),
    sq("Top two", "The 2 most expensive names.", "SELECT name FROM products ORDER BY price DESC LIMIT 2", [("desk",), ("lamp",)], "ORDER BY price DESC LIMIT 2"),
    sq("Count", "How many products are there?", "SELECT COUNT(*) FROM products", [(5,)], "SELECT COUNT(*) ..."),
    sq("Sum", "The total quantity over all orders.", "SELECT SUM(qty) FROM orders", [(19,)], "SELECT SUM(qty) ..."),
    sq("Group", "For each kind, the number of products, ordered by kind.", "SELECT kind, COUNT(*) FROM products GROUP BY kind ORDER BY kind",
       [("home", 2), ("office", 2), ("toys", 1)], "SELECT kind, COUNT(*) FROM products GROUP BY kind ORDER BY kind"),
    sq("A first join", "Product name and quantity for every order, ordered by order id.",
       "SELECT p.name, o.qty FROM orders o JOIN products p ON p.id = o.product_id ORDER BY o.id",
       [("pen", 10), ("mug", 2), ("lamp", 1), ("pen", 5), ("desk", 1)], "FROM orders o JOIN products p ON p.id = o.product_id ORDER BY o.id"),
])

_add(EXTRA_FULL, "py-sql", "SQL", [
    sq("Two conditions", "Names of office products cheaper than 100.", "SELECT name FROM products WHERE kind = 'office' AND price < 100", [("pen",)]),
    sq("LIKE", "Names that contain the letter `e`, in alphabetical order.", "SELECT name FROM products WHERE name LIKE '%e%' ORDER BY name",
       [("desk",), ("kite",), ("pen",)]),
    sq("Average per group", "Each kind with its average price, ordered by kind.", "SELECT kind, AVG(price) FROM products GROUP BY kind ORDER BY kind",
       [("home", 52.5), ("office", 152.5), ("toys", 40.0)]),
    sq("HAVING", "Product ids whose total ordered quantity is above 1, with that total, ordered by id.",
       "SELECT product_id, SUM(qty) FROM orders GROUP BY product_id HAVING SUM(qty) > 1 ORDER BY product_id", [(1, 15), (3, 2)]),
    sq("Revenue per product", "Each ordered product name with its revenue (price × quantity), largest first.",
       "SELECT p.name, SUM(p.price * o.qty) AS money FROM orders o JOIN products p ON p.id = o.product_id GROUP BY p.name ORDER BY money DESC",
       [("desk", 300), ("lamp", 80), ("pen", 75), ("mug", 50)]),
    sq("Never ordered", "Names of products with no order at all (use a LEFT JOIN).",
       "SELECT p.name FROM products p LEFT JOIN orders o ON o.product_id = p.id WHERE o.id IS NULL", [("kite",)]),
    sq("Subquery", "Names of products that cost more than the average price.", "SELECT name FROM products WHERE price > (SELECT AVG(price) FROM products)", [("desk",)]),
    sq("CASE", "Each name with `cheap` (under 50) or `pricey`, ordered by id.",
       "SELECT name, CASE WHEN price < 50 THEN 'cheap' ELSE 'pricey' END FROM products ORDER BY id",
       [("pen", "cheap"), ("desk", "pricey"), ("mug", "cheap"), ("lamp", "pricey"), ("kite", "cheap")]),
    sq("CTE", "With a CTE of quantity per day, return the day with the largest quantity.",
       "WITH d AS (SELECT day, SUM(qty) AS n FROM orders GROUP BY day) SELECT day FROM d ORDER BY n DESC LIMIT 1", [(1,)]),
    sq("Running total", "Each order id with the running total of quantity, ordered by id.",
       "SELECT id, SUM(qty) OVER (ORDER BY id) FROM orders ORDER BY id", [(1, 10), (2, 12), (3, 13), (4, 18), (5, 19)]),
])

# ================================================================ machine learning
LINE = "from sklearn.linear_model import LinearRegression\nX = [[1], [2], [3], [4]]\ny = [3, 5, 7, 9]"
FRUIT = "from sklearn.neighbors import KNeighborsClassifier\nX = [[150, 6], [160, 7], [155, 6], [100, 2], [95, 1], [105, 2]]\ny = [0, 0, 0, 1, 1, 1]"

_add(EXTRA_BEGINNER, "py-ml", "Machine Learning", [
    one("Create a model", "Make a k-nearest-neighbours model that asks 3 neighbours.", FRUIT, "model", "KNeighborsClassifier(n_neighbors=3)",
        "KNeighborsClassifier(n_neighbors=3)", 'check("neighbours", None if model is None else model.n_neighbors, 3)'),
    one("fit", "Let the model learn from `X` and `y`.", FRUIT + "\nmodel = KNeighborsClassifier(n_neighbors=3)", "trained", "model.fit(X, y)", "model.fit(X, y)",
        'check("classes", None if trained is None else trained.classes_, [0, 1])'),
    one("predict", "What is a fruit of weight 152 and sweetness 6? (0 apple, 1 lemon)", FRUIT + "\nmodel = KNeighborsClassifier(n_neighbors=3).fit(X, y)",
        "guess", "model.predict([[152, 6]])[0]", "model.predict([[152, 6]])[0]", 'check("guess", guess, 0)'),
    one("score", "Measure the share of right answers on the two new fruits.", FRUIT + "\nmodel = KNeighborsClassifier(n_neighbors=3).fit(X, y)\nX_new, y_new = [[158, 7], [98, 2]], [0, 1]",
        "score", "model.score(X_new, y_new)", "model.score(X_new, y_new)", 'check("score", score, 1.0)'),
    one("Split size", "Out of 80 examples, 25% are kept for testing. How many are left for training?", "", "n_train", "80 * 0.75", "80 * 0.75",
        'check("training examples", n_train, 60)'),
    one("Learn a line", "Fit a linear regression to the points.", LINE, "model", "LinearRegression().fit(X, y)", "LinearRegression().fit(X, y)",
        'check("slope", None if model is None else model.coef_[0], 2)'),
    one("Predict a number", "What does the line predict for x = 10?", LINE + "\nmodel = LinearRegression().fit(X, y)", "value", "model.predict([[10]])[0]",
        "model.predict([[10]])[0]", 'check("prediction", value, 21)'),
    one("Average miss", "Compute the MAE: the average of the absolute misses.", "truth = np.array([10, 20, 30])\nguess = np.array([12, 19, 27])", "mae",
        "np.abs(truth - guess).mean()", "np.abs(truth - guess).mean()", 'check("MAE", mae, 2)'),
    one("Accuracy", "Share of places where guess equals truth.", "truth = np.array([1, 0, 1, 1, 0])\nguess = np.array([1, 0, 0, 1, 0])", "accuracy",
        "(truth == guess).mean()", "(truth == guess).mean()", 'check("accuracy", accuracy, 0.8)'),
    one("Find groups", "Ask k-means for 2 groups.", "from sklearn.cluster import KMeans\nX = [[1], [2], [3], [20], [21], [22]]", "km",
        "KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)", "KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)",
        'check("centres", None if km is None else sorted(km.cluster_centers_.ravel()), [2, 21])'),
])

SPLIT = "from sklearn.model_selection import train_test_split\nX = np.arange(40).reshape(20, 2)\ny = np.array([0, 1] * 10)"

_add(EXTRA_FULL, "py-ml", "Machine Learning", [
    ex("Train / test split", "Keep 25% for testing with `random_state=0`.", SPLIT, "X_train, X_test, y_train, y_test = None, None, None, None",
       "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)",
       'check("train rows", None if X_train is None else len(X_train), 15)\ncheck("test rows", None if X_test is None else len(X_test), 5)'),
    ex("Weights of a line", "Fit a linear regression and read the slope and the intercept.", LINE, "slope = None\nintercept = None",
       "model = LinearRegression().fit(X, y)\nslope = model.coef_[0]\nintercept = model.intercept_", 'check("slope", slope, 2)\ncheck("intercept", intercept, 1)'),
    ex("RMSE and R2", "Compute RMSE and R² of the guesses.", "from sklearn.metrics import mean_squared_error, r2_score\ntruth = [2, 4, 6, 8]\nguess = [3, 3, 7, 7]",
       "rmse = None\nr2 = None", "rmse = mean_squared_error(truth, guess) ** 0.5\nr2 = r2_score(truth, guess)", 'check("RMSE", rmse, 1)\ncheck("R2", r2, 0.8)'),
    ex("Precision and recall", "Compute both for these guesses.", "from sklearn.metrics import precision_score, recall_score\ntruth = [1, 1, 1, 1, 0, 0, 0, 0]\nguess = [1, 1, 0, 0, 1, 0, 0, 0]",
       "precision = None\nrecall = None", "precision = precision_score(truth, guess)\nrecall = recall_score(truth, guess)",
       'check("precision", precision, 0.667)\ncheck("recall", recall, 0.5)'),
    ex("Confusion matrix", "Build the confusion matrix (rows are the truth).", "from sklearn.metrics import confusion_matrix\ntruth = [0, 0, 0, 1, 1]\nguess = [0, 1, 0, 1, 1]",
       "matrix = None", "matrix = confusion_matrix(truth, guess)", 'check("matrix", matrix, [[2, 1], [0, 2]])'),
    ex("Logistic regression", "Train a logistic regression on hours → passed, then predict for 1 and 9 hours.",
       "from sklearn.linear_model import LogisticRegression\nX = [[1], [2], [3], [4], [6], [7], [8], [9]]\ny = [0, 0, 0, 0, 1, 1, 1, 1]", "answers = None",
       "model = LogisticRegression().fit(X, y)\nanswers = model.predict([[1], [9]])", 'check("answers", answers, [0, 1])'),
    ex("A shallow tree", "Fit a decision tree of depth 1 and read its training score.",
       "from sklearn.tree import DecisionTreeClassifier\nX = [[1], [2], [3], [4], [5], [6]]\ny = [0, 0, 0, 1, 1, 1]", "score = None",
       "tree = DecisionTreeClassifier(max_depth=1, random_state=0).fit(X, y)\nscore = tree.score(X, y)", 'check("score", score, 1.0)'),
    ex("Scaling", "Scale the column with `StandardScaler`. After scaling the mean is 0: report the mean and the standard deviation.",
       "from sklearn.preprocessing import StandardScaler\nX = [[10.0], [20.0], [30.0], [40.0]]", "mean = None\nstd = None",
       "scaled = StandardScaler().fit_transform(X)\nmean = scaled.mean()\nstd = scaled.std()", 'check("mean", mean, 0)\ncheck("std", std, 1)'),
    ex("A pipeline with cross-validation", "Build a pipeline of `StandardScaler` and 3-neighbours, and run 3-fold cross-validation on the wine data.",
       "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)",
       "scores = None", "pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(3))\nscores = cross_val_score(pipe, X, y, cv=3)",
       'check("folds", None if scores is None else len(scores), 3)\ncheck("average above 0.9", None if scores is None else bool(scores.mean() > 0.9), True)'),
    ex("PCA", "The two columns move together perfectly. How much of the variation does the first PCA component keep?",
       "from sklearn.decomposition import PCA\nX = [[1, 2], [2, 4], [3, 6], [4, 8]]", "kept = None",
       "kept = PCA(n_components=1).fit(X).explained_variance_ratio_[0]", 'check("kept", kept, 1.0)'),
])

# ================================================================ neural networks
NEURON = "x = np.array([1.0, 2.0])\nw = np.array([0.5, -1.0])\nb = 2.0"

_add(EXTRA_BEGINNER, "py-nn", "Neural Networks", [
    one("Weighted sum", "Multiply inputs by weights and add them up.", NEURON, "total", "x @ w", "x @ w", 'check("weighted sum", total, -1.5)'),
    one("Add the bias", "Now add the bias `b`.", NEURON, "z", "x @ w + b", "x @ w + b", 'check("z", z, 0.5)'),
    one("ReLU", "Turn negative numbers into 0.", "z = np.array([-2, 0, 3])", "out", "np.maximum(0, z)", "np.maximum(0, z)", 'check("relu", out, [0, 0, 3])'),
    one("Sigmoid", "Compute sigmoid(0) = 1 / (1 + e⁰).", "", "s", "1 / (1 + np.exp(-0))", "1 / (1 + np.exp(-0))", 'check("sigmoid(0)", s, 0.5)'),
    one("Squared loss", "The guess is 7 and the truth is 10. Square the miss.", "guess, truth = 7, 10", "loss", "(guess - truth) ** 2",
        "(guess - truth) ** 2", 'check("loss", loss, 9)'),
    one("Mean loss", "Average the squared misses.", "guess = np.array([1.0, 2.0, 3.0])\ntruth = np.array([1.0, 4.0, 6.0])", "mse",
        "((guess - truth) ** 2).mean()", "((guess - truth) ** 2).mean()", 'check("MSE", mse, 4.333)'),
    one("One gradient step", "Move `w` against the gradient: w − rate × grad.", "w, rate, grad = 2.0, 0.1, 5.0", "new_w", "w - rate * grad",
        "w - rate * grad", 'check("new w", new_w, 1.5)'),
    one("Layer shape", "3 examples with 2 inputs go through a layer of 4 neurons. What is the output shape?", "X = np.ones((3, 2))\nW = np.ones((2, 4))",
        "shape", "(X @ W).shape", "(X @ W).shape", 'check("shape", shape, (3, 4))'),
    one("Count the weights", "A layer connects 10 inputs to 5 neurons and each neuron has a bias. How many numbers are learned?", "", "n", "10 * 5 + 5",
        "10 * 5 + 5", 'check("parameters", n, 55)'),
    one("Pick the class", "The network gave three scores. Which position is the largest?", "scores = np.array([0.1, 0.7, 0.2])", "winner",
        "np.argmax(scores)", "np.argmax(scores)", 'check("class", winner, 1)'),
])

DATA = "x = np.array([1.0, 2.0, 3.0])\ny = np.array([2.0, 4.0, 6.0])"

_add(EXTRA_FULL, "py-nn", "Neural Networks", [
    ex("A neuron function", "Write `neuron(x, w, b)` that returns sigmoid of the weighted sum plus bias.", "x = np.array([1.0, 1.0])\nw = np.array([2.0, -2.0])",
       "def neuron(x, w, b):\n    return None", "def neuron(x, w, b):\n    return 1 / (1 + np.exp(-(x @ w + b)))", 'check("neuron", neuron(x, w, 0.0), 0.5)'),
    ex("Softmax", "Turn the scores into probabilities: exp of each, divided by their sum.", "scores = np.array([1.0, 1.0, 1.0, 1.0])", "probs = None",
       "probs = np.exp(scores) / np.exp(scores).sum()", 'check("probabilities", probs, [0.25, 0.25, 0.25, 0.25])'),
    ex("A forward pass", "Compute the output of two layers: ReLU after the first, nothing after the second.",
       "x = np.array([1.0, 2.0])\nW1 = np.array([[1.0, -1.0], [1.0, 0.0]])\nW2 = np.array([2.0, 5.0])", "hidden = None\nout = None",
       "hidden = np.maximum(0, x @ W1)\nout = hidden @ W2", 'check("hidden", hidden, [3, 0])\ncheck("output", out, 6)'),
    ex("Cross-entropy", "The truth is 1 and the model says probability 0.8. The loss is −ln(0.8).", "p = 0.8", "loss = None", "loss = -np.log(p)",
       'check("loss", loss, 0.2231)'),
    ex("A gradient", "For the loss mean((w·x − y)²), compute the gradient at w = 0.", DATA + "\nw = 0.0", "grad = None", "grad = (2 * (w * x - y) * x).mean()",
       'check("gradient", grad, -18.667)'),
    ex("Gradient descent", "Run 100 steps with rate 0.05 and find the weight.", DATA + "\nw = 0.0", "for step in range(100):\n    pass   # replace pass",
       "for step in range(100):\n    w -= 0.05 * (2 * (w * x - y) * x).mean()", 'check("w", w, 2.0)'),
    ex("Check a gradient numerically", "Estimate the slope of `f` at 3 with a tiny step on both sides.", "f = lambda w: (w - 1) ** 2\nh = 1e-5",
       "slope = None", "slope = (f(3 + h) - f(3 - h)) / (2 * h)", 'check("slope", slope, 4)'),
    ex("Chain rule", "h = w1·x and out = w2·h, with loss (out − t)². Compute the gradient for w1.", "x, w1, w2, t = 2.0, 1.0, 3.0, 10.0", "d_w1 = None",
       "out = w2 * w1 * x\nd_w1 = 2 * (out - t) * w2 * x", 'check("gradient of w1", d_w1, -48)'),
    ex("Mini-batches", "Cut 10 examples into batches of 4 and list the batch sizes.", "data = np.arange(10)\nsize = 4", "sizes = None",
       "sizes = [len(data[i:i + size]) for i in range(0, len(data), size)]", 'check("sizes", sizes, [4, 4, 2])'),
    ex("A network that learns OR", "Train `MLPClassifier` with the `lbfgs` solver on the OR table and predict the four rows.",
       "from sklearn.neural_network import MLPClassifier\nX = [[0, 0], [0, 1], [1, 0], [1, 1]]\ny = [0, 1, 1, 1]", "answers = None",
       'net = MLPClassifier(hidden_layer_sizes=(4,), solver="lbfgs", random_state=0).fit(X, y)\nanswers = net.predict(X)', 'check("OR", answers, [0, 1, 1, 1])'),
])

# ================================================================ product analytics
EV = 'import pandas as pd\nev = pd.DataFrame({"day": [1, 1, 1, 2, 2, 2, 2], "user": ["a", "b", "a", "a", "c", "c", "b"], "event": ["visit", "visit", "buy", "visit", "visit", "buy", "visit"]})'
ACT = 'import pandas as pd\nact = pd.DataFrame({"user": list("aaabbcc"), "month": [1, 2, 3, 1, 2, 2, 3]})'

_add(EXTRA_BEGINNER, "py-product", "Product Analytics", [
    one("Count users", "How many different users appear?", EV, "users", 'ev["user"].nunique()', 'ev["user"].nunique()', 'check("users", users, 3)'),
    one("Count events", "How many `visit` events are there?", EV, "visits", '(ev["event"] == "visit").sum()', '(ev["event"] == "visit").sum()',
        'check("visits", visits, 5)'),
    one("Active users on day 1", "Different users on day 1.", EV, "dau", 'ev[ev["day"] == 1]["user"].nunique()', 'ev[ev["day"] == 1]["user"].nunique()',
        'check("DAU day 1", dau, 2)'),
    one("Conversion", "25 of 500 visitors bought. What share is that?", "", "conversion", "25 / 500", "25 / 500", 'check("conversion", conversion, 0.05)'),
    one("Revenue per user", "Revenue 900, users 300.", "", "arpu", "900 / 300", "900 / 300", 'check("ARPU", arpu, 3)'),
    one("A funnel step", "1000 visited and 300 added to cart. What share moved on?", "", "share", "300 / 1000", "300 / 1000", 'check("share", share, 0.3)'),
    one("Retention", "200 joined, 80 were still active a month later.", "", "retention", "80 / 200", "80 / 200", 'check("retention", retention, 0.4)'),
    one("First month", "In which month was user `c` first seen?", ACT, "first", 'act[act["user"] == "c"]["month"].min()', 'act[act["user"] == "c"]["month"].min()',
        'check("first month", first, 2)'),
    one("Churn", "400 customers, 20 left.", "", "churn", "20 / 400", "20 / 400", 'check("churn", churn, 0.05)'),
    one("Lift", "A converts 0.05 and B converts 0.06. Relative lift = (B − A) / A.", "a, b = 0.05, 0.06", "lift", "(b - a) / a", "(b - a) / a",
        'check("lift", lift, 0.2)'),
])

_add(EXTRA_FULL, "py-product", "Product Analytics", [
    ex("Daily active users", "Give the number of different users per day, as a list in day order.", EV, "dau = None",
       'dau = ev.groupby("day")["user"].nunique().tolist()', 'check("DAU", dau, [2, 3])'),
    ex("Funnel", "Count the users who visited and the users who bought.", EV, "funnel = None",
       'funnel = [ev[ev.event == s]["user"].nunique() for s in ["visit", "buy"]]', 'check("funnel", funnel, [3, 2])'),
    ex("Events per user", "Which user has the most events?", EV, "top = None", 'top = ev["user"].value_counts().idxmax()', 'check("top user", top, "a")'),
    ex("Cohort of each row", "Add a `cohort` column: the first month of that user.", ACT, "cohorts = None",
       'act["cohort"] = act.groupby("user")["month"].transform("min")\ncohorts = act["cohort"].tolist()', 'check("cohorts", cohorts, [1, 1, 1, 1, 1, 2, 2])'),
    ex("Retention table", "Build the retention of cohort 1 for ages 0, 1 and 2.", ACT + '\nact["cohort"] = act.groupby("user")["month"].transform("min")\nact["age"] = act["month"] - act["cohort"]',
       "first_row = None", 'counts = act.pivot_table(index="cohort", columns="age", values="user", aggfunc="nunique")\nfirst_row = (counts.loc[1] / counts.loc[1, 0]).tolist()',
       'check("cohort 1", first_row, [1.0, 1.0, 0.5])'),
    ex("Stickiness", "Stickiness = average DAU ÷ monthly active users.", "dau = [40, 50, 60]\nmau = 200", "stickiness = None",
       "stickiness = sum(dau) / len(dau) / mau", 'check("stickiness", stickiness, 0.25)'),
    ex("Lifetime value", "A customer pays 30 a month and 5% leave each month. A simple estimate is monthly revenue ÷ churn.", "monthly, churn = 30, 0.05",
       "ltv = None", "ltv = monthly / churn", 'check("LTV", ltv, 600)'),
    ex("A/B conversion", "Compute both conversion rates and the lift of B over A.", "a_users, a_buys = 800, 40\nb_users, b_buys = 800, 50",
       "pa = None\npb = None\nlift = None", "pa = a_buys / a_users\npb = b_buys / b_users\nlift = (pb - pa) / pa",
       'check("A", pa, 0.05)\ncheck("B", pb, 0.0625)\ncheck("lift", lift, 0.25)'),
    ex("Simulating chance", "Two groups of 10 people with the same true rate. In what share of the 1000 simulations do they differ by 3 buyers or more?",
       "rng = np.random.default_rng(0)\na = rng.binomial(10, 0.5, 1000)\nb = rng.binomial(10, 0.5, 1000)\nreference = (np.abs(a - b) >= 3).mean()", "share = None",
       "share = (np.abs(a - b) >= 3).mean()", 'check("share", share, reference)'),
    ex("Significance decision", "Given the p-value, is the result significant at 0.05?", "p_value = 0.03", "significant = None",
       "significant = p_value < 0.05", 'check("significant", significant, True)'),
])
