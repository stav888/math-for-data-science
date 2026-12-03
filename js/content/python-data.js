(function () {
const R = String.raw;
// NumPy and pandas lessons. Grouped into modules by js/content/python-modules.js.
window.PY_POOL = (window.PY_POOL || []).concat([
{
  id: "np-arrays",
  title: "NumPy: Shape, Indexing & Slicing",
  summary: "Make arrays, read their shape, reshape them, and pick rows, columns and blocks.",
  tags: ["python", "numpy", "array", "shape", "reshape", "indexing", "slicing"],
  body: R`
<h2>Ways to make an array</h2>
<pre><code>import numpy as np

print(np.arange(0, 10, 2))      # [0 2 4 6 8]   like range
print(np.linspace(0, 1, 5))     # 5 evenly spaced points from 0 to 1
print(np.zeros(3), np.ones(3))  # [0. 0. 0.] [1. 1. 1.]</code></pre>

<h2>Shape and reshape</h2>
<p><code>shape</code> says how many rows and columns. <code>reshape</code> arranges the same values into a new shape.</p>
<pre><code>a = np.arange(1, 13)       # 1 .. 12
m = a.reshape(3, 4)        # 3 rows, 4 columns
print(m)
print(m.shape, m.ndim, m.size)   # (3, 4) 2 12
print(m.T.shape)                 # (4, 3): .T flips rows and columns</code></pre>

<h2>Indexing a table</h2>
<p><code>m[row, col]</code>. Counting starts at 0, and <code>:</code> means "all".</p>
<pre><code>print(m[0, 0])     # 1   top-left
print(m[2, -1])    # 12  last row, last column
print(m[1])        # the whole second row: [5 6 7 8]
print(m[:, 0])     # the whole first column: [1 5 9]</code></pre>

<h2>Slicing blocks</h2>
<pre><code>print(m[0:2, 1:3])   # rows 0-1, columns 1-2
# [[2 3]
#  [6 7]]
print(m[:, ::2])     # every second column</code></pre>

<h2>Boolean masks on tables</h2>
<pre><code>print(m[m % 2 == 0])           # all even values, as a flat array
m2 = m.copy()
m2[m2 > 10] = 0                 # replace values above 10
print(m2)</code></pre>
<p>A NumPy slice like <code>m[0:2]</code> is a <i>view</i> of the same data: changing it changes the original. A mask like <code>m[m &gt; 10]</code> gives a copy (and so does a plain Python list slice). Use <code>.copy()</code> when you want a separate array.</p>`,
  quiz: [
    { q: "What is the shape of <code>np.arange(6).reshape(2, 3)</code>?", options: ["(6,)", "(3, 2)", "(2, 3)", "(2, 3, 6)"], answer: 2, explain: "reshape(2, 3) asks for 2 rows and 3 columns." },
    { q: "For a 2-D array <code>m</code>, what does <code>m[:, 1]</code> give?", options: ["the second row", "the second column", "the first two rows", "one number"], answer: 1, explain: ": takes every row, 1 picks the column at position 1 (the second)." }
  ]
},
{
  id: "np-broadcast",
  title: "NumPy: Broadcasting & Aggregation",
  summary: "Math between arrays of different shapes, sums along an axis, and random numbers.",
  tags: ["python", "numpy", "broadcasting", "axis", "aggregation", "random", "vectorized"],
  body: R`
<h2>Aggregating along an axis</h2>
<p>For a table, <code>axis=0</code> works down the rows (one result per column), <code>axis=1</code> works across the columns (one result per row).</p>
<pre><code>import numpy as np

scores = np.array([[80, 90, 70],     # student 1, three tests
                   [60, 75, 90],     # student 2
                   [95, 85, 80]])    # student 3
print(scores.mean())          # one number for everything
print(scores.mean(axis=0))    # average of each test
print(scores.mean(axis=1))    # average of each student
print(scores.argmax(axis=1))  # which test was each student's best</code></pre>

<h2>Broadcasting</h2>
<p>When shapes differ, NumPy stretches the smaller one to fit, without copying. A row of 3 values combines with every row of a 3-column table.</p>
<pre><code>curve = np.array([5, 0, 10])      # bonus points per test
print(scores + curve)             # added to every student

col_means = scores.mean(axis=0)
centered = scores - col_means     # each column now averages 0
print(centered.mean(axis=0))      # [0. 0. 0.]</code></pre>
<p>This is how you <b>standardize</b> a whole dataset in one line: <code>(X - X.mean(axis=0)) / X.std(axis=0)</code>.</p>

<h2>Useful functions</h2>
<pre><code>x = np.array([3.7, -1.2, 8.5])
print(np.round(x), np.abs(x))
print(np.sqrt(np.array([4, 9, 16])))
print(np.clip(x, 0, 5))                 # limit to 0..5
print(np.where(x > 0, "pos", "neg"))   # choose by condition
print(np.cumsum([1, 2, 3, 4]))          # running total [1 3 6 10]</code></pre>

<h2>Random numbers</h2>
<pre><code>rng = np.random.default_rng(seed=0)    # a seed makes results repeatable
print(rng.integers(1, 7, size=10))     # 10 dice rolls
sample = rng.normal(loc=170, scale=10, size=1000)
print(round(sample.mean(), 1), round(sample.std(), 1))   # close to 170 and 10</code></pre>`,
  quiz: [
    { q: "For a table with 4 rows and 3 columns, what shape does <code>.sum(axis=0)</code> return?", options: ["(4,)", "(3,)", "(4, 3)", "a single number"], answer: 1, explain: "axis=0 adds down the rows, leaving one value per column: 3 values." },
    { q: "What is <code>np.array([[1, 2], [3, 4]]) * np.array([10, 100])</code>?", options: ["[[10, 200], [30, 400]]", "an error", "[[10, 20], [300, 400]]", "1110"], answer: 0, explain: "The row [10, 100] is broadcast to each row: column 1 × 10, column 2 × 100." }
  ]
},
{
  id: "pd-select",
  title: "pandas: Selecting, Filtering & Sorting",
  summary: "loc and iloc, conditions with & and |, isin, and sort_values.",
  tags: ["python", "pandas", "loc", "iloc", "filter", "sort", "query"],
  body: R`
<p>All examples use this small table:</p>
<pre><code>import pandas as pd

df = pd.DataFrame({
    "name":  ["Dana", "Avi", "Noa", "Tom", "Lia"],
    "city":  ["Haifa", "Eilat", "Haifa", "Acre", "Eilat"],
    "age":   [31, 25, 40, 35, 28],
    "sales": [120, 80, 150, 90, 130],
})
print(df.head(3))      # first 3 rows
df.info()              # columns, types, missing values</code></pre>

<h2>Columns</h2>
<pre><code>print(df["sales"])              # one column (a Series)
print(df[["name", "sales"]])    # several columns: a list inside the brackets</code></pre>

<h2>loc and iloc</h2>
<p><code>iloc</code> picks by <b>position</b> (0, 1, 2 …). <code>loc</code> picks by <b>label</b> and by condition.</p>
<pre><code>print(df.iloc[0])                # the first row
print(df.iloc[1:3, 0:2])         # rows 1-2, first two columns
print(df.loc[df["age"] > 30, ["name", "age"]])   # rows by condition, columns by name</code></pre>

<h2>Several conditions</h2>
<p>Use <code>&</code> for "and", <code>|</code> for "or", and put each condition in brackets.</p>
<pre><code>print(df[(df["city"] == "Haifa") & (df["sales"] > 130)])   # Noa
print(df[(df["age"] &lt; 27) | (df["age"] > 38)])             # Avi and Noa
print(df[df["city"].isin(["Acre", "Eilat"])])               # in a list
print(df.query("sales > 100 and age &lt; 35"))                  # the same idea as text</code></pre>

<h2>Sorting</h2>
<pre><code>print(df.sort_values("sales", ascending=False))     # best first
print(df.sort_values(["city", "age"]))              # by city, then age
print(df.nlargest(2, "sales"))                      # top 2</code></pre>`,
  quiz: [
    { q: "Which picks rows by position?", options: ["df.loc", "df.iloc", "df.query", "df.sort_values"], answer: 1, explain: "iloc = integer location, by position. loc uses labels and conditions." },
    { q: "How do you write 'age over 30 AND city is Haifa'?", options: ["df[df.age > 30 and df.city == \"Haifa\"]", "df[(df.age > 30) & (df.city == \"Haifa\")]", "df[df.age > 30, df.city == \"Haifa\"]", "df.loc(age > 30, city = \"Haifa\")"], answer: 1, explain: "pandas uses & between conditions, each in its own brackets." }
  ]
},
{
  id: "pd-clean",
  title: "pandas: Missing Values, Duplicates & Types",
  summary: "Find and fix gaps, drop repeated rows, and convert columns to the right type.",
  tags: ["python", "pandas", "data cleaning", "missing values", "NaN", "duplicates", "dtype"],
  body: R`
<p>Real data is messy. Cleaning usually takes more time than the analysis itself. The first three checks: missing values, duplicates, and wrong types.</p>
<pre><code>import pandas as pd
import numpy as np

df = pd.DataFrame({
    "name":  ["Dana", "Avi", "Noa", "Avi", "Tom"],
    "age":   [31, np.nan, 40, np.nan, 35],
    "city":  ["Haifa", "Eilat", None, "Eilat", "Acre"],
    "sales": ["120", "80", "150", "80", "90"],
})</code></pre>

<h2>Missing values</h2>
<p>pandas marks a missing number as <code>NaN</code> ("not a number").</p>
<pre><code>print(df.isna().sum())          # missing values per column
print(df.dropna())              # drop rows with any gap
filled = df.fillna({"age": df["age"].mean(), "city": "unknown"})
print(filled)</code></pre>
<p>Dropping is simple but throws data away. Filling with the mean or median keeps the rows, but makes up values. Pick based on how many are missing and why.</p>

<h2>Duplicates</h2>
<pre><code>print(df.duplicated().sum())    # 1: the second Avi row repeats the first
df = df.drop_duplicates()
print(len(df))                  # 4</code></pre>

<h2>Types</h2>
<p>The sales column was read as text. Math on text fails or gives nonsense, so convert it.</p>
<pre><code>print(df.dtypes)
df["sales"] = df["sales"].astype(int)
print(df["sales"].sum())        # 440

messy = pd.Series(["10", "x", "30"])
print(pd.to_numeric(messy, errors="coerce"))   # bad values become NaN</code></pre>

<h2>Renaming and dropping columns</h2>
<pre><code>df = df.rename(columns={"sales": "revenue"})
df = df.drop(columns=["city"])
print(df)</code></pre>`,
  quiz: [
    { q: "What does <code>df.isna().sum()</code> show?", options: ["the total of every column", "how many missing values each column has", "how many rows there are", "the rows with gaps"], answer: 1, explain: "isna() marks gaps as True; sum() counts the Trues in each column." },
    { q: "What does <code>pd.to_numeric(s, errors=\"coerce\")</code> do with \"abc\"?", options: ["raises an error", "turns it into 0", "turns it into NaN", "keeps it as text"], answer: 2, explain: "coerce turns anything it can't read into NaN, so you can handle it later." }
  ]
},
{
  id: "pd-transform",
  title: "pandas: Outliers, Scaling & Encoding",
  summary: "Spot extreme values, put columns on the same scale, bin numbers and encode categories.",
  tags: ["python", "pandas", "outliers", "IQR", "normalization", "standardization", "binning", "one-hot", "feature engineering"],
  body: R`
<h2>Outliers with the IQR rule</h2>
<p>The middle half of the data lies between the 25th percentile (Q1) and the 75th (Q3). Their distance is the <b>IQR</b>. A common rule flags values more than 1.5 × IQR outside that box.</p>
<pre><code>import pandas as pd

s = pd.Series([52, 55, 58, 60, 61, 63, 65, 140])
q1, q3 = s.quantile(0.25), s.quantile(0.75)
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print(s[(s &lt; low) | (s > high)])     # 140 is the outlier
clean = s[(s >= low) & (s &lt;= high)]</code></pre>

<h2>Scaling</h2>
<p>Many models compare columns, so a column in thousands would drown out one in single digits. Two common fixes:</p>
<pre><code>x = pd.Series([10, 20, 30, 40, 50])
minmax = (x - x.min()) / (x.max() - x.min())     # 0 to 1
zscore = (x - x.mean()) / x.std()                # mean 0, spread 1
print(minmax.tolist())    # [0.0, 0.25, 0.5, 0.75, 1.0]
print(zscore.round(2).tolist())</code></pre>

<h2>Binning: numbers into groups</h2>
<pre><code>ages = pd.Series([15, 22, 37, 45, 68])
groups = pd.cut(ages, bins=[0, 18, 40, 65, 120],
                labels=["child", "young", "middle", "senior"])
print(groups.tolist())    # ['child', 'young', 'young', 'middle', 'senior']</code></pre>

<h2>Encoding categories</h2>
<p>Models need numbers. <b>One-hot encoding</b> gives each category its own 0/1 column.</p>
<pre><code>df = pd.DataFrame({"city": ["Haifa", "Eilat", "Haifa"], "sales": [120, 80, 150]})
print(pd.get_dummies(df, columns=["city"], dtype=int))
#    sales  city_Eilat  city_Haifa
# 0    120           0           1 ...

sizes = pd.Series(["S", "L", "M"])
print(sizes.map({"S": 1, "M": 2, "L": 3}).tolist())   # ordered categories: [1, 3, 2]</code></pre>

<h2>New columns from old ones</h2>
<pre><code>df["sales_k"] = df["sales"] / 1000
df["big"] = df["sales"] > 100
df["label"] = df["sales"].apply(lambda v: "high" if v > 100 else "low")
print(df)</code></pre>`,
  quiz: [
    { q: "Q1 = 10 and Q3 = 20. Above which value is a point an outlier by the 1.5 × IQR rule?", options: ["20", "30", "35", "45"], answer: 2, explain: "IQR = 10, so the upper fence is 20 + 1.5 × 10 = 35." },
    { q: "After min-max scaling, what does the largest value become?", options: ["0", "1", "the mean", "100"], answer: 1, explain: "(max − min) / (max − min) = 1. The smallest becomes 0." }
  ]
},
{
  id: "pd-groupby",
  title: "pandas: Grouping & Pivot Tables",
  summary: "Split rows into groups, summarize each, and lay the results out as a table.",
  tags: ["python", "pandas", "groupby", "agg", "pivot table", "value_counts"],
  body: R`
<pre><code>import pandas as pd

df = pd.DataFrame({
    "city":    ["Haifa", "Eilat", "Haifa", "Acre", "Eilat", "Haifa"],
    "product": ["tea", "tea", "coffee", "tea", "coffee", "tea"],
    "sales":   [120, 80, 150, 90, 130, 60],
})</code></pre>

<h2>Count and summarize</h2>
<pre><code>print(df["city"].value_counts())             # rows per city
print(df.groupby("city")["sales"].sum())     # total per city
print(df.groupby("city")["sales"].mean())    # average per city</code></pre>
<p>Think of groupby as <b>split → apply → combine</b>: split the rows by city, apply a sum to each group, combine the answers into one result.</p>

<h2>Several summaries at once</h2>
<pre><code>summary = df.groupby("city")["sales"].agg(["count", "sum", "mean", "max"])
print(summary)

named = df.groupby("city").agg(total=("sales", "sum"), best=("sales", "max"))
print(named.sort_values("total", ascending=False))</code></pre>

<h2>Grouping by two columns</h2>
<pre><code>print(df.groupby(["city", "product"])["sales"].sum())</code></pre>

<h2>Pivot tables</h2>
<p>A pivot table shows the same thing as a grid: one group down the side, another across the top.</p>
<pre><code>pt = df.pivot_table(index="city", columns="product", values="sales",
                    aggfunc="sum", fill_value=0)
print(pt)
# product  coffee  tea
# Acre          0   90
# Eilat       130   80
# Haifa       150  180</code></pre>

<h2>Share of the group</h2>
<pre><code>df["share"] = df["sales"] / df.groupby("city")["sales"].transform("sum")
print(df.round(2))     # each row's share of its city's total</code></pre>`,
  quiz: [
    { q: "What does <code>df.groupby(\"city\")[\"sales\"].mean()</code> return?", options: ["one average for the whole table", "one average per city", "the number of cities", "the rows sorted by city"], answer: 1, explain: "It splits by city and averages the sales inside each group." },
    { q: "In the pivot table above, what is the value for Haifa / tea?", options: ["120", "60", "180", "150"], answer: 2, explain: "Haifa sold tea twice: 120 + 60 = 180." }
  ]
},
{
  id: "pd-merge",
  title: "pandas: Merging & Joining Tables",
  summary: "Combine tables by a shared key, and stack tables on top of each other.",
  tags: ["python", "pandas", "merge", "join", "concat", "inner", "left"],
  body: R`
<p>Data often comes in several tables: orders in one, customers in another. <code>merge</code> joins them on a shared column, the <b>key</b>, like a SQL join.</p>
<pre><code>import pandas as pd

orders = pd.DataFrame({"order": [1, 2, 3, 4],
                       "cust":  [10, 20, 10, 30],
                       "amount": [50, 20, 70, 40]})
customers = pd.DataFrame({"cust": [10, 20, 40],
                          "name": ["Dana", "Avi", "Noa"]})

print(pd.merge(orders, customers, on="cust"))</code></pre>

<h2>Which rows to keep: how=</h2>
<ul>
  <li><code>"inner"</code> (default): only keys found in <b>both</b> tables. Order 4 (customer 30) disappears.</li>
  <li><code>"left"</code>: every row of the left table; missing matches get NaN.</li>
  <li><code>"right"</code>: every row of the right table.</li>
  <li><code>"outer"</code>: everything from both.</li>
</ul>
<pre><code>left = pd.merge(orders, customers, on="cust", how="left")
print(left)                        # order 4 kept, name is NaN
print(left["name"].isna().sum())   # 1 order with an unknown customer</code></pre>

<h2>Different column names</h2>
<pre><code>people = customers.rename(columns={"cust": "id"})
print(pd.merge(orders, people, left_on="cust", right_on="id"))</code></pre>

<h2>Stacking with concat</h2>
<p><code>concat</code> puts tables with the same columns on top of each other, like adding next month's rows.</p>
<pre><code>jan = pd.DataFrame({"day": [1, 2], "sales": [100, 120]})
feb = pd.DataFrame({"day": [1, 2], "sales": [90, 140]})
both = pd.concat([jan, feb], ignore_index=True)
print(both)              # 4 rows</code></pre>

<h2>Merge, then group</h2>
<pre><code>full = pd.merge(orders, customers, on="cust")
print(full.groupby("name")["amount"].sum())    # Avi 20, Dana 120</code></pre>`,
  quiz: [
    { q: "An inner merge keeps…", options: ["every row of the left table", "only keys found in both tables", "every row of both tables", "only the first row"], answer: 1, explain: "Inner = the overlap: a key must exist in both tables." },
    { q: "Which joins tables with the same columns one below the other?", options: ["pd.merge", "pd.concat", "df.groupby", "df.pivot_table"], answer: 1, explain: "concat stacks tables; merge matches rows by a key." }
  ]
},
{
  id: "pd-text-dates",
  title: "pandas: Text & Dates",
  summary: "Clean text columns with .str, and work with dates through .dt.",
  tags: ["python", "pandas", "str", "text cleaning", "datetime", "dates", "resample"],
  body: R`
<h2>Text columns: .str</h2>
<p>Every string method works on a whole column through <code>.str</code>.</p>
<pre><code>import pandas as pd

names = pd.Series(["  dana levi", "AVI cohen ", "noa  Bar"])
clean = names.str.strip().str.title()
print(clean.tolist())                       # ['Dana Levi', 'Avi Cohen', 'Noa  Bar']
print(clean.str.replace(r"\s+", " ", regex=True).tolist())   # fix double spaces
print(clean.str.split().str[0].tolist())    # first names
print(clean.str.contains("Levi").tolist())  # [True, False, False]
print(clean.str.len().tolist())</code></pre>

<h2>Extracting with a pattern</h2>
<pre><code>codes = pd.Series(["A-101", "B-202", "A-303"])
print(codes.str.extract(r"([A-Z])-(\d+)"))   # two new columns</code></pre>

<h2>Dates</h2>
<p><code>pd.to_datetime</code> turns text into real dates. Then <code>.dt</code> reads their parts.</p>
<pre><code>df = pd.DataFrame({
    "date":  ["2024-01-05", "2024-01-20", "2024-02-03", "2024-02-28", "2024-03-15"],
    "sales": [100, 150, 120, 180, 90],
})
df["date"] = pd.to_datetime(df["date"])
df["month"] = df["date"].dt.month
df["weekday"] = df["date"].dt.day_name()
print(df)</code></pre>

<h2>Date math and periods</h2>
<pre><code>print(df["date"].max() - df["date"].min())          # a time span: 70 days
print(df["date"] + pd.Timedelta(days=7))            # one week later
print(df.groupby(df["date"].dt.month)["sales"].sum())   # total per month
print(df[df["date"] >= "2024-02-01"])               # filter by date</code></pre>`,
  quiz: [
    { q: "How do you upper-case a whole text column <code>s</code>?", options: ["s.upper()", "s.str.upper()", "upper(s)", "s.dt.upper()"], answer: 1, explain: "String methods on a column go through .str." },
    { q: "After <code>pd.to_datetime</code>, how do you get the month of each date?", options: [".str.month", ".dt.month", ".month()", "date[5:7]"], answer: 1, explain: ".dt gives the parts of real dates: .dt.month, .dt.year, .dt.day_name()." }
  ]
},
{
  id: "pd-read-csv",
  title: "Reading Data Files",
  summary: "Load tabular data with read_csv, build small tables inline, and save them back out.",
  tags: ["python", "pandas", "read_csv", "StringIO", "to_csv", "read_json", "files"],
  body: R`
<p>Real data often lives in files. The most common tabular format is <b>CSV</b> (comma-separated values), where each line is a row and commas separate columns.</p>

<h2>The usual pattern: read_csv</h2>
<pre><code>import pandas as pd

# On your computer, you would read a file like this:
# df = pd.read_csv("sales.csv")
# print(df.head())</code></pre>
<p><code>read_csv</code> reads the file, uses the first row as column names by default, and returns a DataFrame.</p>

<h2>Runnable in the browser: StringIO</h2>
<p>This site runs in the browser, so there is no local <code>sales.csv</code> file to open. You can simulate a file with <code>io.StringIO</code>, which turns a string into something pandas can read like a file.</p>
<pre><code>import io
import pandas as pd

csv_text = """name,city,sales
Dana,Haifa,120
Avi,Tel Aviv,90
Noa,Haifa,150
"""

df = pd.read_csv(io.StringIO(csv_text))
print(df)
print(df["sales"].mean())   # 120.0</code></pre>

<h2>Creating a small DataFrame inline</h2>
<p>For small examples and tests, you can also build the data directly in code with a dictionary.</p>
<pre><code>import pandas as pd

df = pd.DataFrame({
    "name": ["Dana", "Avi", "Noa"],
    "city": ["Haifa", "Tel Aviv", "Haifa"],
    "sales": [120, 90, 150]
})
print(df)</code></pre>

<h2>Saving and other formats</h2>
<p><code>to_csv</code> writes a DataFrame to CSV text or a file. <code>read_json</code> reads JSON data in a similar way.</p>
<pre><code>import io
import pandas as pd

df = pd.DataFrame({"product": ["tea", "coffee"], "price": [12, 15]})

csv_out = df.to_csv(index=False)
print(csv_out)

json_text = '[{"product":"tea","price":12},{"product":"coffee","price":15}]'
df2 = pd.read_json(io.StringIO(json_text))
print(df2)</code></pre>
<p>Use <code>index=False</code> when you do not want pandas to save the row numbers as an extra column.</p>`,
  quiz: [
    { q: "Which pandas function reads a CSV file?", options: ["pd.load_csv", "pd.read_csv", "pd.open_csv", "pd.csv_read"], answer: 1, explain: "pd.read_csv is the standard function for reading CSV data." },
    { q: "Why do we use <code>io.StringIO</code> in browser examples?", options: ["To make CSV files faster", "To simulate a file from a string when no local file is available", "To convert DataFrames to images", "To import pandas"], answer: 1, explain: "StringIO wraps text so pandas can read it like a file." },
    { q: "What does <code>pd.read_csv(...)</code> usually return?", options: ["A list", "A DataFrame", "A string", "A dictionary only"], answer: 1, explain: "read_csv loads tabular data into a pandas DataFrame." },
    { q: "By default, what does pandas use as column names when reading a simple CSV?", options: ["Column 1, Column 2", "The first row", "The last row", "No column names ever"], answer: 1, explain: "By default, read_csv treats the first row as the header." },
    { q: "Which code creates a small DataFrame inline?", options: ["pd.DataFrame({\"a\": [1, 2]})", "pd.read_csv({\"a\": [1, 2]})", "pd.DataFrame.csv({\"a\": [1, 2]})", "DataFrame.import({\"a\": [1, 2]})"], answer: 0, explain: "You can build a DataFrame directly from a dictionary of columns." },
    { q: "What does <code>df.to_csv(index=False)</code> avoid?", options: ["Saving column names", "Saving the pandas row index as an extra column", "Saving data", "Reading JSON"], answer: 1, explain: "index=False omits the row index from the CSV output." },
    { q: "Which function reads JSON data into pandas?", options: ["pd.read_json", "pd.json_csv", "pd.load_json_file_only", "pd.from_json_string_only"], answer: 0, explain: "pd.read_json reads JSON into a DataFrame." },
    { q: "In <code>pd.read_csv(io.StringIO(csv_text))</code>, what is <code>csv_text</code>?", options: ["A file path on disk", "A string containing CSV data", "A pandas DataFrame", "A JSON object"], answer: 1, explain: "csv_text holds the CSV content as text; StringIO makes it file-like." },
    { q: "Which module provides <code>StringIO</code>?", options: ["math", "io", "random", "csv"], answer: 1, explain: "StringIO is in Python's io module." },
    { q: "What is a practical reason to create DataFrames inline in lessons?", options: ["Browser examples may not have external files", "Pandas cannot read CSV", "Dictionaries are faster than all files", "CSV is not supported by Python"], answer: 0, explain: "Inline data makes examples self-contained and runnable in environments without local files." }
  ]
}
]);
})();
