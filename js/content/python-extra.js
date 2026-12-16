(function () {
const R = String.raw;
// Charts, SQL, machine learning, neural networks and product analytics.
// Grouped into modules by js/content/python-modules.js. All text, data and code are this site's own.
const L = (id, title, summary, tags, body, quiz) => ({
  id, title, summary, tags: ["python"].concat(tags), body,
  quiz: quiz.map(([q, options, answer, explain]) => ({ q, options, answer, explain }))
});

window.PY_POOL = (window.PY_POOL || []).concat([

// ---------------------------------------------------------------- charts
L("viz-first", "Matplotlib: Line and Bar Charts", "Draw your first chart, label it, and compare groups with bars.",
["matplotlib", "chart", "plot", "bar", "line"], R`
<h2>A line chart</h2>
<p>A line chart shows how a value changes over time. Give <code>plot</code> the x values and the y values.</p>
<pre><code>import matplotlib.pyplot as plt

days = ["Sun", "Mon", "Tue", "Wed", "Thu"]
cups = [12, 18, 15, 22, 30]

plt.plot(days, cups, marker="o")
plt.title("Coffee sold per day")
plt.xlabel("Day")
plt.ylabel("Cups")
plt.show()</code></pre>

<h2>A bar chart</h2>
<p>Bars compare separate groups. <code>barh</code> draws them sideways, which helps when the names are long.</p>
<pre><code>import matplotlib.pyplot as plt

drinks = ["espresso", "latte", "tea"]
sold = [40, 65, 20]

plt.bar(drinks, sold, color=["#6b4f3a", "#c9a27e", "#7a9e7e"])
plt.title("Sales by drink")
plt.ylim(0)          # bars should start at zero
plt.show()</code></pre>

<h2>Two series and a legend</h2>
<pre><code>import matplotlib.pyplot as plt

month = [1, 2, 3, 4]
plt.plot(month, [100, 120, 140, 170], label="shop A")
plt.plot(month, [90, 95, 130, 135], label="shop B")
plt.legend()
plt.title("Monthly sales")
plt.show()</code></pre>
<p>Every chart needs a title or axis names. A chart that the reader has to guess about is not finished.</p>`, [
["Which chart fits sales over 12 months?", ["line chart", "pie chart", "scatter plot", "a table only"], 0, "A line shows change over time."],
["What does <code>plt.legend()</code> do?", ["adds a title", "shows which line is which", "saves the file", "sorts the data"], 1, "It lists the label of each series."],
["Why should bars start at zero?", ["Python requires it", "bar length is the value, so a cut axis exaggerates differences", "to save space", "it makes colours work"], 1, "The reader compares lengths."]
]),

L("viz-dist", "Histograms, Scatter Plots and Subplots", "See how values spread, how two columns move together, and put charts side by side.",
["matplotlib", "histogram", "scatter", "subplots"], R`
<h2>Histogram: how values spread</h2>
<p>A histogram cuts the range into bins and counts the values in each one.</p>
<pre><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
heights = rng.normal(170, 8, 500)     # 500 made-up heights in cm

plt.hist(heights, bins=20, edgecolor="white")
plt.title("Heights")
plt.show()</code></pre>

<h2>Scatter: do two things move together?</h2>
<pre><code>hours = rng.uniform(0, 10, 60)
grade = 50 + 4.5 * hours + rng.normal(0, 6, 60)

plt.scatter(hours, grade)
plt.xlabel("Hours studied")
plt.ylabel("Grade")
plt.show()
print(np.corrcoef(hours, grade)[0, 1].round(2))   # correlation: close to 1</code></pre>

<h2>Subplots: several charts in one figure</h2>
<pre><code>fig, (left, right) = plt.subplots(1, 2, figsize=(8, 3))
left.hist(grade, bins=10)
left.set_title("Grades")
right.boxplot(grade)
right.set_title("Same data as a box")
plt.tight_layout()
plt.show()</code></pre>
<p>In a box plot the middle line is the median, the box holds the middle half of the values, and the dots far away are possible outliers.</p>`, [
["What does a histogram count?", ["values in each range (bin)", "the number of columns", "the average of each group", "only missing values"], 0, "Each bar is one bin and its height is a count."],
["Which chart shows the relation between price and size?", ["histogram", "scatter plot", "pie chart", "box plot of price only"], 1, "One dot per item, one axis per column."],
["The line inside a box plot is the…", ["mean", "median", "maximum", "mode"], 1, "Half of the values are below it."]
]),

L("viz-seaborn", "Seaborn: Charts from a Table", "Give Seaborn a pandas table and the column names, and it groups and colours for you.",
["seaborn", "pandas", "heatmap"], R`
<h2>Work with column names</h2>
<p>Seaborn is built on Matplotlib. You pass a table and say which column goes where. (The first run in the browser downloads Seaborn, so give it a few seconds.)</p>
<pre><code>import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "city": ["Haifa", "Haifa", "Eilat", "Eilat", "Haifa", "Eilat"],
    "size": [50, 80, 55, 90, 100, 70],
    "price": [900, 1400, 800, 1300, 1700, 1000],
})

sns.scatterplot(data=df, x="size", y="price", hue="city")
plt.show()</code></pre>

<h2>Averages per group</h2>
<pre><code>sns.barplot(data=df, x="city", y="price", errorbar=None)
plt.title("Average price by city")
plt.show()</code></pre>

<h2>A correlation heatmap</h2>
<p>A heatmap colours a table of numbers. It is the quickest way to spot columns that move together.</p>
<pre><code>table = df[["size", "price"]].corr()
sns.heatmap(table, annot=True, vmin=-1, vmax=1, cmap="coolwarm")
plt.show()</code></pre>`, [
["What does <code>hue=\"city\"</code> do?", ["sorts by city", "gives each city its own colour", "removes the city column", "makes one chart per row"], 1, "hue splits by colour."],
["By default <code>sns.barplot</code> shows, for each group, the…", ["sum", "mean", "count", "maximum"], 1, "The bar height is the average."],
["A correlation of -0.9 means…", ["no relation", "when one rises the other usually falls", "both rise together", "an error"], 1, "The sign gives the direction."]
]),

// ---------------------------------------------------------------- SQL
L("sql-select", "SQL: SELECT, WHERE, ORDER BY", "Ask a database for exactly the rows and columns you need.",
["sql", "database", "select", "where"], R`
<h2>A database you can try here</h2>
<p>SQL is the language of databases. Python ships with a small database called SQLite, so the queries below really run. First build a table and a helper <code>q()</code> that shows the result of a query.</p>
<pre><code>import sqlite3
import pandas as pd

db = sqlite3.connect(":memory:")      # lives only while the page is open
db.executescript("""
CREATE TABLE books (id INTEGER, title TEXT, genre TEXT, price REAL, year INTEGER);
INSERT INTO books VALUES
 (1, 'Dune',       'scifi',   60, 1965),
 (2, 'Emma',       'classic', 35, 1815),
 (3, 'Neuromancer','scifi',   45, 1984),
 (4, 'Dracula',    'horror',  30, 1897),
 (5, 'Solaris',    'scifi',   50, 1961);
""")

def q(sql):
    print(pd.read_sql(sql, db).to_string(index=False))

q("SELECT * FROM books")</code></pre>

<h2>Choose columns and filter rows</h2>
<pre><code>q("SELECT title, price FROM books WHERE genre = 'scifi'")
q("SELECT title FROM books WHERE price &lt; 50 AND year &gt; 1800")</code></pre>
<p>Text goes in single quotes. <code>=</code> compares (not <code>==</code>), and <code>&lt;&gt;</code> means "not equal".</p>

<h2>Sort and limit</h2>
<pre><code>q("SELECT title, price FROM books ORDER BY price DESC LIMIT 3")
q("SELECT title FROM books WHERE title LIKE 'D%'")   # starts with D
q("SELECT DISTINCT genre FROM books")</code></pre>`, [
["Which clause filters rows?", ["SELECT", "WHERE", "ORDER BY", "FROM"], 1, "WHERE keeps the rows that match."],
["What does <code>ORDER BY price DESC</code> do?", ["cheapest first", "most expensive first", "removes price", "describes the table"], 1, "DESC means descending."],
["<code>LIKE 'a%'</code> matches text that…", ["contains a percent sign", "starts with a", "ends with a", "equals a"], 1, "% stands for any characters."]
]),

L("sql-group", "SQL: Aggregates and GROUP BY", "Count, sum and average, for the whole table or per group.",
["sql", "group by", "count", "having"], R`
<h2>One number for the whole table</h2>
<pre><code>import sqlite3
import pandas as pd

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE orders (id INTEGER, customer TEXT, city TEXT, total REAL);
INSERT INTO orders VALUES
 (1,'Noa','Haifa',120), (2,'Avi','Eilat',80), (3,'Noa','Haifa',60),
 (4,'Dana','Haifa',200), (5,'Avi','Eilat',40), (6,'Lior','Eilat',90);
""")
def q(sql):
    print(pd.read_sql(sql, db).to_string(index=False))

q("SELECT COUNT(*) AS orders, SUM(total) AS money, AVG(total) AS average FROM orders")</code></pre>

<h2>One number per group</h2>
<p><code>GROUP BY city</code> makes one result row for every city.</p>
<pre><code>q("SELECT city, COUNT(*) AS n, SUM(total) AS money FROM orders GROUP BY city")</code></pre>

<h2>Filter the groups with HAVING</h2>
<p><code>WHERE</code> filters rows before grouping. <code>HAVING</code> filters the groups afterwards.</p>
<pre><code>q("""
SELECT customer, SUM(total) AS money
FROM orders
WHERE total &gt; 50
GROUP BY customer
HAVING SUM(total) &gt;= 120
ORDER BY money DESC
""")</code></pre>`, [
["<code>COUNT(*)</code> returns…", ["the number of rows", "the number of columns", "the sum", "the largest id"], 0, "It counts rows."],
["Which clause filters after grouping?", ["WHERE", "HAVING", "LIMIT", "ON"], 1, "HAVING looks at each group."],
["With 3 different cities, <code>GROUP BY city</code> returns how many rows?", ["1", "3", "as many as the table", "0"], 1, "One row per group."]
]),

L("sql-join", "SQL: Joining Tables", "Combine two tables with a shared key, and keep the rows that have no match when you need them.",
["sql", "join", "left join", "key"], R`
<h2>Two tables, one key</h2>
<pre><code>import sqlite3
import pandas as pd

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE students (id INTEGER, name TEXT);
CREATE TABLE grades (student_id INTEGER, course TEXT, grade INTEGER);
INSERT INTO students VALUES (1,'Noa'), (2,'Avi'), (3,'Dana');
INSERT INTO grades VALUES (1,'math',90), (1,'python',95), (2,'math',70);
""")
def q(sql):
    print(pd.read_sql(sql, db).to_string(index=False))</code></pre>

<h2>INNER JOIN: only the matches</h2>
<pre><code>q("""
SELECT s.name, g.course, g.grade
FROM students AS s
JOIN grades AS g ON g.student_id = s.id
""")</code></pre>
<p>Dana has no grades, so Dana does not appear.</p>

<h2>LEFT JOIN: keep everyone on the left</h2>
<pre><code>q("""
SELECT s.name, COUNT(g.grade) AS courses, AVG(g.grade) AS average
FROM students AS s
LEFT JOIN grades AS g ON g.student_id = s.id
GROUP BY s.id, s.name
""")</code></pre>
<p>Dana now appears with 0 courses and an empty average. An empty value in SQL is called <code>NULL</code>, and you test it with <code>IS NULL</code>, never with <code>= NULL</code>.</p>
<pre><code>q("""
SELECT s.name FROM students s
LEFT JOIN grades g ON g.student_id = s.id
WHERE g.student_id IS NULL
""")</code></pre>`, [
["An INNER JOIN keeps…", ["all rows of both tables", "only rows with a match in both", "only unmatched rows", "only the left table"], 1, "No match, no row."],
["Which join keeps students with no grades?", ["JOIN", "LEFT JOIN from students", "GROUP BY", "ORDER BY"], 1, "LEFT JOIN keeps every row of the left table."],
["How do you find empty values?", ["= NULL", "== None", "IS NULL", "= ''"], 2, "NULL is not equal to anything, so use IS NULL."]
]),

L("sql-more", "SQL: CASE, Subqueries, CTEs and Window Functions", "Build reports: new labels, a query inside a query, and running totals.",
["sql", "case", "cte", "window"], R`
<h2>CASE: an if inside a query</h2>
<pre><code>import sqlite3
import pandas as pd

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE sales (day INTEGER, rep TEXT, amount INTEGER);
INSERT INTO sales VALUES (1,'Noa',100), (2,'Avi',300), (3,'Noa',250), (4,'Avi',50), (5,'Noa',150);
""")
def q(sql):
    print(pd.read_sql(sql, db).to_string(index=False))

q("""
SELECT day, amount,
       CASE WHEN amount &gt;= 200 THEN 'big' ELSE 'small' END AS size
FROM sales
""")</code></pre>

<h2>A subquery and a CTE</h2>
<p>A subquery is a query inside another. A CTE (<code>WITH name AS (...)</code>) gives it a name, which is easier to read.</p>
<pre><code>q("SELECT * FROM sales WHERE amount &gt; (SELECT AVG(amount) FROM sales)")

q("""
WITH per_rep AS (
    SELECT rep, SUM(amount) AS total FROM sales GROUP BY rep
)
SELECT rep, total FROM per_rep ORDER BY total DESC
""")</code></pre>

<h2>Window functions: keep every row</h2>
<p><code>GROUP BY</code> squeezes rows together. <code>OVER (...)</code> calculates across rows but keeps each one.</p>
<pre><code>q("""
SELECT day, rep, amount,
       SUM(amount) OVER (ORDER BY day) AS running_total,
       RANK() OVER (PARTITION BY rep ORDER BY amount DESC) AS rank_for_rep
FROM sales
ORDER BY day
""")</code></pre>`, [
["What does <code>CASE</code> do?", ["deletes rows", "chooses a value by a condition", "joins tables", "sorts"], 1, "It is SQL's if / else."],
["A CTE starts with which word?", ["FROM", "WITH", "OVER", "CASE"], 1, "WITH name AS (...)."],
["A window function differs from GROUP BY because it…", ["keeps every row", "is faster to type", "cannot sum", "needs two tables"], 0, "Each row stays and gets the extra value."]
]),

// ---------------------------------------------------------------- machine learning
L("ml-first", "Your First Model with scikit-learn", "Learn from examples, keep some data aside, and measure on data the model never saw.",
["machine learning", "scikit-learn", "train test split", "knn"], R`
<h2>The idea</h2>
<p>Instead of writing the rules yourself, you give the computer examples: the inputs (<code>X</code>) and the right answers (<code>y</code>). It learns a rule and you check it on new examples.</p>
<pre><code>import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

rng = np.random.default_rng(0)
# fruit described by [weight in grams, sweetness 0-10]
apples = rng.normal([150, 6], [15, 1], (60, 2))
lemons = rng.normal([100, 2], [15, 1], (60, 2))
X = np.vstack([apples, lemons])
y = np.array([0] * 60 + [1] * 60)      # 0 = apple, 1 = lemon

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
print(len(X_train), "to learn from,", len(X_test), "kept for the test")</code></pre>

<h2>fit, predict, score</h2>
<p>Almost every scikit-learn model works the same way.</p>
<pre><code>model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)                 # learn
print(model.predict([[145, 5.5]]))          # guess for a new fruit
print(model.score(X_test, y_test))          # share of right answers on unseen data</code></pre>
<p>This model (k nearest neighbours) looks at the 5 most similar fruits it knows and takes a vote.</p>
<p><b>Never measure a model only on the data it learned from.</b> That is like giving a student the exam together with the answers.</p>
<p><a class="lab-promo essay-promo" href="#/explain/train-test-validation"><b>Interactive essay · Train, Test &amp; Validation</b><span>Split the data, pick features, drag training pets, and see why peeking at the test set lies.</span><span class="lab-go" aria-hidden="true">→</span></a></p>`, [
["What is the test set for?", ["to train more", "to check the model on data it has not seen", "to hold errors", "to clean the data"], 1, "It stands in for the future."],
["Which method makes the model learn?", ["predict", "fit", "score", "split"], 1, "fit(X, y) learns from the examples."],
["In <code>X</code>, each row is usually…", ["one example", "one feature", "one answer", "one model"], 0, "Rows are examples, columns are features."]
]),

L("ml-regression", "Regression: Predicting a Number", "Fit a line, read its weights, and measure the error in units you understand.",
["regression", "linear", "mae", "r2"], R`
<h2>A line through the data</h2>
<pre><code>import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(3)
size = rng.uniform(30, 120, 100)                     # square metres
rent = 1200 + 55 * size + rng.normal(0, 300, 100)    # monthly rent
X = size.reshape(-1, 1)                              # models want a table: one column here

X_train, X_test, y_train, y_test = train_test_split(X, rent, random_state=0)
model = LinearRegression().fit(X_train, y_train)
print("per extra metre:", model.coef_[0].round(1))
print("starting point:", model.intercept_.round(0))</code></pre>

<h2>How wrong is it?</h2>
<pre><code>from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

guess = model.predict(X_test)
print("MAE :", round(mean_absolute_error(y_test, guess)))            # typical miss
print("RMSE:", round(mean_squared_error(y_test, guess) ** 0.5))      # punishes big misses
print("R2  :", round(r2_score(y_test, guess), 3))                    # 1 = perfect, 0 = no better than the average</code></pre>

<h2>Always compare with a lazy guess</h2>
<pre><code>lazy = np.full(len(y_test), y_train.mean())
print("lazy MAE:", round(mean_absolute_error(y_test, lazy)))</code></pre>
<p>A model is useful only if it beats the lazy guess clearly.</p>`, [
["Regression predicts…", ["a category", "a number", "a cluster", "a column name"], 1, "Price, time, temperature and so on."],
["MAE is…", ["the average size of the miss", "the share of right answers", "the number of features", "the slope"], 0, "Mean absolute error."],
["R2 close to 0 means the model…", ["is perfect", "is about as good as always guessing the average", "is overfitting", "cannot run"], 1, "It explains almost nothing."]
]),

L("ml-classify", "Classification and the Confusion Matrix", "Predict yes or no, and see which kind of mistake the model makes.",
["classification", "logistic regression", "precision", "recall"], R`
<h2>Logistic regression</h2>
<p>Despite its name it is a classifier: it gives the probability of "yes".</p>
<pre><code>import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(5)
hours = rng.uniform(0, 10, 200)
passed = (hours + rng.normal(0, 1.5, 200) &gt; 5).astype(int)
X = hours.reshape(-1, 1)

X_train, X_test, y_train, y_test = train_test_split(X, passed, random_state=0)
model = LogisticRegression().fit(X_train, y_train)
print(model.predict_proba([[3], [5], [8]])[:, 1].round(2))   # chance of passing</code></pre>

<h2>The confusion matrix</h2>
<pre><code>from sklearn.metrics import confusion_matrix, accuracy_score, precision_score, recall_score

guess = model.predict(X_test)
print(confusion_matrix(y_test, guess))   # rows: truth, columns: guess
print("accuracy :", accuracy_score(y_test, guess))
print("precision:", round(precision_score(y_test, guess), 2))
print("recall   :", round(recall_score(y_test, guess), 2))</code></pre>
<ul>
<li><b>Precision</b>: of everything the model called "yes", how much really was.</li>
<li><b>Recall</b>: of all the real "yes" cases, how many the model found.</li>
</ul>
<p>When one class is rare, accuracy misleads: if 1 of 100 payments is fraud, a model that always says "not fraud" is 99% accurate and completely useless.</p>
<p><a class="lab-promo essay-promo" href="#/explain/precision-recall"><b>Interactive essay · Precision &amp; Recall</b><span>Scroll the story, drag the threshold, and feel how precision and recall trade off.</span><span class="lab-go" aria-hidden="true">→</span></a></p>
<p><a class="lab-promo essay-promo" href="#/explain/roc-auc"><b>Interactive essay · ROC &amp; AUC</b><span>Sweep the threshold on a ROC curve and read AUC as ranking quality.</span><span class="lab-go" aria-hidden="true">→</span></a></p>`, [
["Recall answers:", ["how many real positives were found", "how many guesses were positive", "how fast the model is", "how many columns exist"], 0, "Found ÷ all real positives."],
["For rare fraud, which is misleading on its own?", ["recall", "precision", "accuracy", "the confusion matrix"], 2, "Always saying no already scores high."],
["<code>predict_proba</code> returns…", ["probabilities", "labels only", "errors", "weights"], 0, "One probability per class."]
]),

L("ml-trees", "Trees, Forests and Overfitting", "Models that ask yes / no questions, and how to tell when they only memorised.",
["decision tree", "random forest", "overfitting", "cross validation"], R`
<h2>A tree that is too deep memorises</h2>
<pre><code>from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

X, y = make_moons(n_samples=400, noise=0.3, random_state=0)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)

for depth in [1, 3, None]:        # None = grow until every example is right
    tree = DecisionTreeClassifier(max_depth=depth, random_state=0).fit(X_train, y_train)
    print(depth, "train", round(tree.score(X_train, y_train), 2), "test", round(tree.score(X_test, y_test), 2))</code></pre>
<p>Perfect on the training data but worse on the test data is called <b>overfitting</b>. Too simple and bad on both is <b>underfitting</b>.</p>

<h2>A forest votes</h2>
<pre><code>forest = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)
print(round(forest.score(X_test, y_test), 2))</code></pre>
<p>A random forest trains many different trees and lets them vote, which smooths out their individual mistakes.</p>

<h2>Cross-validation: more than one test</h2>
<pre><code>scores = cross_val_score(DecisionTreeClassifier(max_depth=3, random_state=0), X, y, cv=5)
print(scores.round(2), "average", scores.mean().round(2))</code></pre>
<p>The data is cut into 5 parts and each part takes a turn as the test, so one lucky split cannot fool you.</p>
<p><a class="lab-promo essay-promo" href="#/explain/decision-trees"><b>Interactive essay · Decision Trees</b><span>Nested splits, entropy, information gain, and why depth too deep overfits.</span><span class="lab-go" aria-hidden="true">→</span></a></p>
<p><a class="lab-promo essay-promo" href="#/explain/bias-variance"><b>Interactive essay · Bias &amp; Variance</b><span>Move complexity and watch underfit vs overfit.</span><span class="lab-go" aria-hidden="true">→</span></a></p>`, [
["Train score 1.00 and test score 0.75 suggests…", ["underfitting", "overfitting", "a perfect model", "no data"], 1, "It memorised the training set."],
["A random forest is…", ["one very deep tree", "many trees voting", "a straight line", "a clustering method"], 1, "An ensemble of trees."],
["In 5-fold cross-validation each part is used as the test…", ["never", "once", "5 times", "only if it is first"], 1, "The parts take turns."]
]),

L("ml-pipeline", "Pipelines, Tuning and Saving a Model", "Scale the features, search for good settings without cheating, and reuse the trained model.",
["pipeline", "scaling", "grid search", "deployment"], R`
<h2>Why scale</h2>
<p>Salary is counted in thousands and age in tens. Models that measure distance would only "see" the salary. <code>StandardScaler</code> puts every column on the same scale, and a <b>pipeline</b> applies the steps in order.</p>
<pre><code>from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0, stratify=y)

raw = KNeighborsClassifier().fit(X_train, y_train)
pipe = make_pipeline(StandardScaler(), KNeighborsClassifier()).fit(X_train, y_train)
print("without scaling:", round(raw.score(X_test, y_test), 2))
print("with scaling   :", round(pipe.score(X_test, y_test), 2))</code></pre>

<h2>Search for good settings</h2>
<pre><code>search = GridSearchCV(pipe, {"kneighborsclassifier__n_neighbors": [1, 3, 5, 11, 21]}, cv=5)
search.fit(X_train, y_train)          # only the training data
print(search.best_params_)
print(round(search.score(X_test, y_test), 2))</code></pre>
<p>The test set is opened once, at the end. Choosing settings by the test score makes the score a lie.</p>

<h2>Save the model and use it later</h2>
<pre><code>import pickle

blob = pickle.dumps(search.best_estimator_)   # the trained pipeline as bytes
loaded = pickle.loads(blob)

def answer(sample):
    """What a small web service would do for one request."""
    return int(loaded.predict([sample])[0])

print(answer(X_test[0]), "truth:", y_test[0])</code></pre>
<p>Putting a model to use (<i>deployment</i>) usually means a service like this behind a web address. Only open pickle files you made yourself: opening one can run code.</p>`, [
["Why put the scaler inside a pipeline?", ["it looks nicer", "it learns the scale from training data only and applies it the same way later", "it removes columns", "it is required by Python"], 1, "No information leaks from the test set."],
["Which data should a grid search use?", ["the test set", "the training data", "new customers", "no data"], 1, "Keep the test set for the final check."],
["Opening an unknown pickle file is…", ["always safe", "risky, it can run code", "impossible", "only slow"], 1, "Load only files you trust."]
]),

L("ml-cluster", "Clustering and PCA: Learning without Answers", "Find groups when nobody labelled the data, and squeeze many columns into two.",
["kmeans", "clustering", "pca", "unsupervised"], R`
<h2>k-means</h2>
<p>You say how many groups you want (<code>k</code>). It places a centre for each group and moves the centres until they settle.</p>
<pre><code>import matplotlib.pyplot as plt
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans

X, _ = make_blobs(n_samples=200, centers=3, cluster_std=1.0, random_state=4)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)

plt.scatter(X[:, 0], X[:, 1], c=km.labels_)
plt.scatter(*km.cluster_centers_.T, marker="x", s=120, color="black")
plt.show()</code></pre>

<h2>How many groups?</h2>
<pre><code>for k in range(1, 7):
    print(k, round(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_))</code></pre>
<p><code>inertia_</code> is the total squared distance to the centres. Look for the "elbow", where adding another group stops helping much.</p>

<h2>PCA: fewer columns</h2>
<pre><code>from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

wine = StandardScaler().fit_transform(load_wine().data)   # 13 columns
pca = PCA(n_components=2)
flat = pca.fit_transform(wine)
print(wine.shape, "-&gt;", flat.shape)
print("information kept:", pca.explained_variance_ratio_.sum().round(2))</code></pre>`, [
["Clustering needs…", ["the right answers", "no answers, only the data", "a test set of labels", "exactly two columns"], 1, "It is unsupervised."],
["In k-means, <code>k</code> is…", ["the number of groups", "the number of rows", "the learning rate", "the error"], 0, "You choose it."],
["PCA is used to…", ["add rows", "reduce the number of columns while keeping most of the variation", "label data", "sort rows"], 1, "Dimensionality reduction."]
]),

L("ml-curves", "Fitting Curves: Polynomials and Regularization", "A straight line is not always enough, and a very wiggly curve is worse. Find the middle.",
["polynomial", "regularization", "ridge", "overfitting", "extrapolation"], R`
<h2>When a line is too simple</h2>
<p>If the data bends, a straight line <b>underfits</b>. <code>PolynomialFeatures</code> adds columns like <code>x²</code> and <code>x³</code>, so the same linear model can draw a curve.</p>
<pre><code>import numpy as np
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures

rng = np.random.default_rng(1)
x = np.sort(rng.uniform(0, 6, 30))
y = np.sin(x) * 3 + rng.normal(0, 0.5, 30)      # a wave plus noise
X = x.reshape(-1, 1)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

for degree in [1, 3, 12]:
    model = make_pipeline(PolynomialFeatures(degree), LinearRegression()).fit(X_train, y_train)
    print(degree, "train", round(model.score(X_train, y_train), 2), "test", round(model.score(X_test, y_test), 2))</code></pre>
<p>Degree 1 is too stiff. Degree 12 follows the noise: the train score is great and the test score drops. Degree 3 is the sweet spot. The best degree is the one with the best <i>test</i> (or cross-validation) score, not the best train score.</p>

<h2>Regularization: a penalty for wild curves</h2>
<p>A wiggly curve needs huge coefficients. <b>Ridge</b> regression adds a penalty on large coefficients, and <code>alpha</code> sets how strong the penalty is.</p>
<pre><code>for alpha in [0.0001, 0.01, 1]:
    model = make_pipeline(PolynomialFeatures(12), Ridge(alpha=alpha)).fit(X_train, y_train)
    print(alpha, round(model.score(X_train, y_train), 2), round(model.score(X_test, y_test), 2))</code></pre>
<p>A small penalty tames the wiggles, so the test score improves. A very large one flattens everything and the model underfits again. <b>Lasso</b> is a cousin that can push some coefficients to exactly zero, which removes columns.</p>

<h2>Careful outside the data</h2>
<pre><code>model = make_pipeline(PolynomialFeatures(3), LinearRegression()).fit(X, y)
print(model.predict([[3.0]]).round(1))     # inside 0 to 6
print(model.predict([[10.0]]).round(1))    # far outside what it has seen</code></pre>
<p>Inside the range of the data (<i>interpolation</i>) the curve is usually reasonable. Far outside it (<i>extrapolation</i>) a polynomial shoots off to huge values. Never trust a curve beyond the data it was fitted on.</p>`, [
["A straight line fitted to a clear curve is…", ["overfitting", "underfitting", "perfect", "regularized"], 1, "It is too simple for the pattern."],
["Ridge regression adds…", ["more rows", "a new target", "a penalty on large coefficients", "random noise to the test set"], 2, "It shrinks the coefficients, so the curve is smoother."],
["Predicting far outside the range of the training data is called…", ["interpolation", "scaling", "clustering", "extrapolation"], 3, "It is the risky kind of prediction."]
]),

L("ml-features", "Preparing Mixed Data for a Model", "Real tables mix numbers, words and gaps. Prepare each kind in its own way, inside one pipeline.",
["features", "imputation", "one hot", "columntransformer", "preprocessing"], R`
<h2>Different columns, different care</h2>
<p>A model only understands numbers. A real table has gaps (<code>NaN</code>), words such as a city name, and numbers on very different scales. Each kind needs its own treatment:</p>
<ul>
<li><b>Numbers with gaps</b>: fill them (for example with the median), then scale them.</li>
<li><b>Words (categories)</b>: <i>one-hot encoding</i> turns each city into its own 0 / 1 column.</li>
</ul>
<pre><code>import numpy as np
import pandas as pd

df = pd.DataFrame({
    "age": [25, 32, np.nan, 41, 29, 52, 38, np.nan, 45, 23],
    "city": ["Haifa", "Eilat", "Haifa", "Tel Aviv", "Eilat", "Tel Aviv", "Haifa", "Eilat", "Tel Aviv", "Haifa"],
    "visits": [3, 8, 2, 10, 4, 12, 6, 9, 11, 1],
    "bought": [0, 1, 0, 1, 0, 1, 1, 1, 1, 0]})
X = df.drop(columns="bought")
y = df["bought"]
print(df["age"].median())</code></pre>

<h2>One transformer for the whole table</h2>
<p><code>ColumnTransformer</code> sends each group of columns through its own steps and glues the results together.</p>
<pre><code>from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

prep = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["age", "visits"]),
    ("labels", OneHotEncoder(handle_unknown="ignore"), ["city"])])

print(prep.fit_transform(X).shape)            # 2 number columns + 3 city columns
print(prep.get_feature_names_out())</code></pre>

<h2>Put the model at the end</h2>
<pre><code>model = make_pipeline(prep, LogisticRegression()).fit(X, y)

new = pd.DataFrame({"age": [30], "city": ["Jerusalem"], "visits": [7]})
print(model.predict(new))                     # an unseen city does not crash</code></pre>
<p>Because the preparation lives inside the pipeline, the median, the scale and the list of cities are learned from the training data only, and the very same steps are applied to every new customer. <code>handle_unknown="ignore"</code> gives a new city all zeros instead of an error.</p>`, [
["One-hot encoding turns a city column into…", ["a single average", "one 0 / 1 column per city", "the city's length", "a sorted list"], 1, "Each city gets its own column."],
["Why fill gaps inside the pipeline and not on the whole table first?", ["it is faster", "pandas cannot fill gaps", "it makes the data smaller", "the fill value is learned from training data only, so no test information leaks in"], 3, "Information from the test rows must not influence the preparation."],
["<code>ColumnTransformer</code> lets you…", ["train two models at once", "merge two tables by a key", "treat different columns in different ways", "choose the best model"], 2, "Numbers and words get their own steps."]
]),

// ---------------------------------------------------------------- neural networks
L("nn-neuron", "A Single Neuron", "Weights, a bias and an activation: the brick every neural network is built from.",
["neural network", "neuron", "activation", "sigmoid", "relu"], R`
<h2>Multiply, add, squash</h2>
<p>A neuron multiplies each input by a weight, adds a bias, and passes the sum through an <b>activation</b> function.</p>
<pre><code>import numpy as np

x = np.array([2.0, 3.0])      # inputs
w = np.array([0.5, -1.0])     # weights
b = 1.0                       # bias

z = x @ w + b
print(z)                      # 2*0.5 + 3*(-1) + 1 = -1.0</code></pre>

<h2>Activations</h2>
<pre><code>def sigmoid(z):
    return 1 / (1 + np.exp(-z))     # squashes to 0..1

def relu(z):
    return np.maximum(0, z)         # negative becomes 0

print(sigmoid(z).round(3), relu(z))
print(sigmoid(np.array([-5, 0, 5])).round(3))</code></pre>
<p>Without an activation, stacking layers would still be just one straight line. The bend is what lets a network learn curved patterns.</p>

<h2>A layer is many neurons at once</h2>
<pre><code>X = np.array([[2.0, 3.0], [1.0, 0.0], [0.0, 1.0]])   # 3 examples, 2 inputs
W = np.array([[0.5, 1.0, -0.5, 0.2],
              [-1.0, 0.3, 0.8, 0.1]])                # 2 inputs, 4 neurons
out = relu(X @ W)
print(out.shape)     # (3, 4)</code></pre>`, [
["A neuron computes…", ["inputs times weights, plus bias, then an activation", "the average of the inputs", "the largest input", "a sort"], 0, "That is the whole recipe."],
["<code>sigmoid(0)</code> is…", ["0", "0.5", "1", "-1"], 1, "1 / (1 + 1)."],
["<code>relu(-3)</code> is…", ["-3", "3", "0", "1"], 2, "Negative values become 0."]
]),

L("nn-learning", "Loss, Gradient Descent and Backpropagation", "Measure the mistake, find which way to move each weight, and take a small step.",
["gradient descent", "backpropagation", "loss", "learning rate"], R`
<h2>Loss: one number for "how wrong"</h2>
<pre><code>import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.0, 6.0, 9.0, 12.0])     # the true rule is y = 3x

def loss(w):
    return ((w * x - y) ** 2).mean()

for w in [0, 2, 3, 4]:
    print(w, loss(w))</code></pre>

<h2>Gradient: which way is downhill</h2>
<p>The gradient is the slope of the loss. Move the weight against it. The step size is the <b>learning rate</b>.</p>
<pre><code>w = 0.0
rate = 0.05
for step in range(20):
    grad = (2 * (w * x - y) * x).mean()
    w -= rate * grad
    if step % 5 == 0:
        print(step, round(w, 3), round(loss(w), 4))
print("learned w:", round(w, 3))</code></pre>
<p>Try <code>rate = 0.2</code>: the steps jump over the valley and the loss grows instead.</p>

<h2>Backpropagation: the chain rule</h2>
<p>With layers, the slope of an early weight is found by multiplying slopes from the output backwards.</p>
<pre><code># two steps: h = w1 * x, then out = w2 * h
x1, target = 2.0, 10.0
w1, w2 = 1.0, 3.0
h = w1 * x1
out = w2 * h
d_out = 2 * (out - target)       # slope of (out - target)**2
d_w2 = d_out * h
d_w1 = d_out * w2 * x1           # pass it back through w2
print(out, d_w2, d_w1)</code></pre>`, [
["Gradient descent moves a weight…", ["along the gradient", "against the gradient", "randomly", "to zero"], 1, "Downhill."],
["A learning rate that is too large tends to…", ["converge faster always", "overshoot and make the loss grow", "do nothing", "remove the bias"], 1, "The steps jump past the minimum."],
["Backpropagation is based on…", ["the chain rule", "sorting", "voting", "k-means"], 0, "Slopes multiply backwards."]
]),

L("nn-train", "Training a Small Network", "Two layers, written with NumPy, that learn a pattern no straight line can.",
["neural network", "training", "xor", "pytorch"], R`
<h2>XOR: a straight line cannot solve it</h2>
<p>The answer is 1 when exactly one input is 1. A hidden layer fixes that.</p>
<pre><code>import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

rng = np.random.default_rng(1)
W1, b1 = rng.normal(0, 1, (2, 4)), np.zeros(4)
W2, b2 = rng.normal(0, 1, (4, 1)), np.zeros(1)
sigmoid = lambda z: 1 / (1 + np.exp(-z))

for epoch in range(4000):
    # forward
    h = np.tanh(X @ W1 + b1)
    p = sigmoid(h @ W2 + b2)
    # backward
    dz = (p - y) / len(X)
    dW2, db2 = h.T @ dz, dz.sum(0)
    dh = (dz @ W2.T) * (1 - h ** 2)
    dW1, db1 = X.T @ dh, dh.sum(0)
    # step
    W1 -= 0.5 * dW1; b1 -= 0.5 * db1
    W2 -= 0.5 * dW2; b2 -= 0.5 * db2

print(p.round(2).ravel())     # close to 0, 1, 1, 0</code></pre>

<h2>The same with scikit-learn</h2>
<pre><code>from sklearn.neural_network import MLPClassifier

net = MLPClassifier(hidden_layer_sizes=(8,), activation="tanh", solver="lbfgs", random_state=1)
print(net.fit(X, y.ravel()).predict(X))</code></pre>

<h2>In PyTorch</h2>
<p>Large networks are built with libraries such as PyTorch, which compute the backward step for you. PyTorch does not run in the browser; copy this to Jupyter or Colab.</p>
<pre><code>import torch
from torch import nn

X = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y = torch.tensor([[0.], [1.], [1.], [0.]])
torch.manual_seed(1)
model = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1))
loss_fn = nn.BCEWithLogitsLoss()
opt = torch.optim.Adam(model.parameters(), lr=0.05)

for epoch in range(500):
    opt.zero_grad()
    loss = loss_fn(model(X), y)
    loss.backward()          # backpropagation
    opt.step()               # gradient step

print(torch.sigmoid(model(X)).detach().round())</code></pre>

<h2>Where networks go next</h2>
<ul>
<li><b>Images</b>: convolutional networks look at small patches.</li>
<li><b>Text and sequences</b>: transformers learn which earlier parts to pay attention to.</li>
<li><b>Generating content</b>: the same ideas, trained to predict the next word or to remove noise from a picture.</li>
</ul>`, [
["One epoch is…", ["one weight", "one pass over the training data", "one layer", "one error"], 1, "All the examples once."],
["Why is a hidden layer needed for XOR?", ["it is faster", "no single straight line separates the answers", "NumPy requires it", "it removes noise"], 1, "XOR is not linearly separable."],
["In PyTorch, <code>loss.backward()</code>…", ["computes the gradients", "undoes the step", "reverses the data", "saves the model"], 0, "It is backpropagation."]
]),

// ---------------------------------------------------------------- product analytics
L("pa-metrics", "Product Metrics and Funnels", "Active users, conversion and revenue per user, from a log of events.",
["product", "metrics", "funnel", "conversion", "dau"], R`
<h2>Start from events</h2>
<p>Apps record <b>events</b>: who did what, and when. Metrics are summaries of that log.</p>
<pre><code>import pandas as pd

events = pd.DataFrame({
    "day":  [1, 1, 1, 1, 1, 2, 2, 2, 2, 2],
    "user": ["a", "a", "b", "c", "c", "a", "b", "b", "d", "d"],
    "event": ["visit", "cart", "visit", "visit", "cart", "visit", "visit", "cart", "visit", "buy"],
})
events.loc[len(events)] = [2, "a", "buy"]

print(events.groupby("day")["user"].nunique())   # DAU: daily active users</code></pre>

<h2>A funnel</h2>
<p>A funnel counts how many users reach each step.</p>
<pre><code>steps = ["visit", "cart", "buy"]
reached = [events.loc[events.event == s, "user"].nunique() for s in steps]
for s, n in zip(steps, reached):
    print(f"{s:6} {n}  {n / reached[0]:.0%} of visitors")</code></pre>
<p>The biggest drop between two steps is usually the best place to improve.</p>

<h2>Money per user</h2>
<pre><code>revenue, users, buyers = 600, 200, 15
print("conversion:", buyers / users)
print("ARPU  (per user)  :", revenue / users)
print("ARPPU (per payer) :", revenue / buyers)</code></pre>`, [
["DAU counts…", ["events per day", "different users active in a day", "downloads ever", "paying users per month"], 1, "Each user once per day."],
["Conversion is…", ["buyers ÷ all users", "revenue ÷ buyers", "events ÷ users", "users ÷ buyers"], 0, "The share who did the thing."],
["In a funnel, look first at…", ["the first step only", "the biggest drop between steps", "the last user", "the longest name"], 1, "That is where most people leave."]
]),

L("pa-cohorts", "Cohorts and Retention", "Group users by when they joined, and see how many come back.",
["cohort", "retention", "churn", "pivot"], R`
<h2>What a cohort is</h2>
<p>A <b>cohort</b> is a group that started at the same time, for example everyone who signed up in January. <b>Retention</b> is the share still active later.</p>
<pre><code>import pandas as pd

act = pd.DataFrame({
    "user":  list("aaabbcddde"),
    "month": [1, 2, 3, 1, 3, 1, 2, 3, 4, 2],
})
act["cohort"] = act.groupby("user")["month"].transform("min")   # first month
act["age"] = act["month"] - act["cohort"]                        # months since joining
print(act.head(6))</code></pre>

<h2>The retention table</h2>
<pre><code>counts = act.pivot_table(index="cohort", columns="age", values="user", aggfunc="nunique")
retention = counts.div(counts[0], axis=0)
print(retention.round(2))</code></pre>
<p>Read a row from left to right to see one group fade. Read a column from top to bottom to see whether newer groups stay better than older ones. Empty cells are months that did not happen yet.</p>

<h2>Churn</h2>
<pre><code>start, lost = 400, 30
print("churn this month:", lost / start)     # the share who left</code></pre>`, [
["A cohort is…", ["users who share a starting time", "all users", "paying users only", "one session"], 0, "Same start, followed over time."],
["Month-1 retention of 0.4 means…", ["40% were active one month after joining", "40 users joined", "40% left in the first day", "revenue is 0.4"], 0, "Share still active."],
["Churn is the share who…", ["joined", "left", "paid", "visited"], 1, "The opposite of staying."]
]),

L("pa-abtest", "A/B Tests", "Compare two versions fairly, and ask whether the difference could be luck.",
["ab test", "p value", "experiment"], R`
<h2>The setup</h2>
<p>Split users <b>at random</b>: half see version A, half see version B. Decide before starting what you measure and how many users you need.</p>
<pre><code>import numpy as np

a_users, a_buys = 2000, 160
b_users, b_buys = 2000, 200
pa, pb = a_buys / a_users, b_buys / b_users
print(pa, pb, "lift:", f"{(pb - pa) / pa:.0%}")</code></pre>

<h2>Could it be luck?</h2>
<p>Suppose both versions are really the same. How often would chance alone give a gap this large? That share is the <b>p-value</b>. We can simulate it.</p>
<pre><code>rng = np.random.default_rng(0)
pooled = (a_buys + b_buys) / (a_users + b_users)

fake_a = rng.binomial(a_users, pooled, 100_000) / a_users
fake_b = rng.binomial(b_users, pooled, 100_000) / b_users
p_value = (np.abs(fake_b - fake_a) &gt;= abs(pb - pa)).mean()
print("p-value:", p_value.round(3))</code></pre>
<p>A common rule: below 0.05 the difference is called statistically significant. It does not say the difference is big enough to matter, and it is not the chance that B is better.</p>

<h2>Traps</h2>
<ul>
<li>Stopping the moment the result looks good ("peeking") produces false winners.</li>
<li>Testing 20 things will often give one lucky "win".</li>
<li>If the groups were not chosen at random, the difference may come from the people, not the version.</li>
</ul>`, [
["Why assign users at random?", ["it is quicker", "so the groups differ only in the version they see", "to get more users", "to avoid code"], 1, "Randomness balances everything else."],
["A small p-value means…", ["the gap would be rare if there were no real difference", "B is 95% better", "the test failed", "the sample is small"], 0, "Chance alone rarely does this."],
["Stopping a test as soon as it looks good…", ["is fine", "inflates false winners", "reduces cost with no risk", "raises the sample"], 1, "That is peeking."]
])
]);

// "About this topic" boxes for the guided lessons (merged by js/py-explain.js).
const P = (what, eg) => ({ what, why: "You meet it in everyday life. " + eg });
window.PY_EXTRA_ABOUT = {
  "viz-first": P("A chart turns a list of numbers into a picture you can read at a glance.", "A phone's weekly screen-time bars."),
  "viz-dist": P("Some charts show how spread out values are, others show whether two things go together.", "How long your commute takes on different days."),
  "viz-seaborn": P("Seaborn draws charts straight from a table: you only name the columns.", "Rent against apartment size, one colour per city."),
  "sql-select": P("SQL is how you ask a database a question.", "Show me the cheap sci-fi books, cheapest first."),
  "sql-group": P("Group rows that share something, then count or add them.", "How much money each city spent."),
  "sql-join": P("Join puts together information kept in two tables.", "Matching a student list with a grade list by student number."),
  "sql-more": P("Extra tools for reports: labels, helper queries and running totals.", "A bank statement with the balance after each line."),
  "ml-first": {
    what: R`Supervised learning: you give examples of inputs <code>X</code> and answers <code>y</code>. The model learns a rule with <code>fit</code>, then you check it on data it has <b>not</b> seen.`,
    code: R`X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25)
model.fit(X_train, y_train)
print(model.score(X_test, y_test))   # share correct on held-out rows`,
    points: [R`<code>fit</code> learns; <code>predict</code> guesses; <code>score</code> checks.`, R`Never report only the training score — that is like grading a student with the answer key.`],
    why: "Every later ML lesson builds on this split: train to learn, test to measure."
  },
  "ml-regression": P("Guess a number from other numbers.", "Estimating rent from the size of a flat."),
  "ml-classify": {
    what: R`<b>Classification</b> predicts a label (yes/no, spam/ham). A <b>confusion matrix</b> counts four outcomes: true positive, false positive, false negative, true negative. <b>Precision</b> asks “of the yeses we called, how many were right?”; <b>Recall</b> asks “of the real yeses, how many did we catch?”`,
    code: R`from sklearn.metrics import confusion_matrix, precision_score, recall_score
guess = model.predict(X_test)
print(confusion_matrix(y_test, guess))
print("precision", precision_score(y_test, guess))
print("recall", recall_score(y_test, guess))`,
    points: [R`Accuracy alone misleads when one class is rare (always say “not fraud” looks 99% right).`, R`Lowering the yes-threshold usually raises recall and lowers precision.`, R`Interactive essays on this page let you drag the threshold and feel the tradeoff.`],
    why: "Spam filters, medical screens and fraud alerts are all classification: the kind of mistake matters as much as the score."
  },
  "ml-trees": {
    what: R`A <b>decision tree</b> asks nested yes/no questions on features until it reaches a leaf (a guess). Deeper trees fit the training data tightly; too deep and they <b>overfit</b> — memorise noise and fail on new rows.`,
    code: R`from sklearn.tree import DecisionTreeClassifier
for depth in [1, 3, None]:
    t = DecisionTreeClassifier(max_depth=depth).fit(X_train, y_train)
    print(depth, t.score(X_train, y_train), t.score(X_test, y_test))`,
    points: [R`Entropy / information gain pick which cut cleans a mixed pile the most.`, R`A random forest votes many trees to calm the variance of one tree.`, R`Compare train vs test (or validation) before trusting a deep tree.`],
    why: "Trees are easy to read and powerful — and they show overfitting more clearly than most models."
  },
  "ml-pipeline": P("Put the preparation and the model in one package that you can reuse.", "A recipe that includes washing the vegetables."),
  "ml-curves": {
    what: R`A straight line can underfit a curve. A high-degree polynomial can chase every bump (<b>overfitting</b>). Regularization (like Ridge) shrinks large coefficients so the fit stays smoother.`,
    code: R`from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
model = make_pipeline(PolynomialFeatures(3), Ridge(alpha=1.0)).fit(X, y)`,
    points: [R`Underfit: high error on train and test.`, R`Overfit: low train error, worse on new data.`, R`Pick complexity with validation, not train score alone.`],
    why: "Bias–variance is the same tradeoff as tree depth: simple misses the pattern; complex memorizes noise."
  },
  "ml-features": P("Get a messy table ready: fill gaps, turn words into numbers, put columns on the same scale.", "Packing different items for a trip: each one is wrapped its own way."),
  "ml-cluster": P("Find natural groups without being told what they are.", "Sorting a drawer of mixed screws by look."),
  "nn-neuron": P("A neuron weighs its inputs and decides how strongly to react.", "Deciding to take an umbrella from clouds and the forecast."),
  "nn-learning": P("Make a guess, see how wrong it is, and nudge the settings the right way.", "Adjusting the shower tap until the water is right."),
  "nn-train": P("Repeat the nudging many times and the network learns the pattern.", "Practising a free throw."),
  "pa-metrics": P("A few numbers that say how people use a product.", "How many visitors to a shop actually buy."),
  "pa-cohorts": P("Follow people who started together and see who stays.", "How many January gym members still come in March."),
  "pa-abtest": P("Try two versions on two random groups and compare fairly.", "Two shop signs on alternate, randomly chosen days.")
};
})();
