// Beginner -> Expert: NumPy, pandas, charts, SQL (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("np-arrays", {
  b: { h: "Arrays: lists built for maths", t: R`
    <p>A NumPy array stores numbers of the same type in a grid. You can do maths on the whole array without a loop.</p>
    <pre><code>import numpy as np
x = np.array([1, 2, 3, 4])
print(x + 10)     # [11 12 13 14]
print(x.max())    # 4</code></pre>`,
    q: N("x = np.array([1, 2, 3, 4]); what is (x + 10)[0]?", 11, "1 + 10.", "Add 10 to every item.") },
  a: { h: "Creating, indexing and reshaping", t: R`
    <ul><li><code>np.arange(0, 10, 2)</code> → 0,2,4,6,8. <code>np.linspace(0, 1, 5)</code> → 5 evenly spaced points including both ends.</li><li>2-D indexing: <code>A[row, col]</code>; rows <code>A[1]</code>; columns <code>A[:, 0]</code>.</li><li><code>A.reshape(2, -1)</code> lets NumPy fill the missing size.</li><li>Stats: <code>mean, std, min, max, argmax, cumsum</code>.</li></ul>`,
    q: N("How many elements are in np.linspace(0, 1, 5)?", 5, "linspace(a, b, n) gives n points.", "The third argument is the count.") },
  e: { h: "Views, strides and numerical care", t: R`
    <p>Arrays are described by <b>shape</b>, <b>dtype</b> and <b>strides</b> (bytes to step along each axis). <code>reshape</code> and slicing reuse memory by changing strides; <code>.T</code> is just swapped strides. <code>.copy()</code> breaks the link. Fancy and boolean indexing create copies.</p>
    <p><b>Numerics:</b> <code>float32</code> sums over millions of items drift; use <code>float64</code> or pairwise sums. Integer arrays overflow silently (<code>np.int8(127)+1</code>). <code>np.nan</code> poisons <code>sum</code>; use <code>np.nansum</code>. Compare floats with <code>np.allclose</code>.</p>
    <p>Reproducibility: <code>rng = np.random.default_rng(42)</code>; avoid the legacy global seed in new code.</p>`,
    q: C("A reshape of a contiguous array usually returns…", ["A view (no data copied)", "Always a deep copy", "A list", "A DataFrame"], 0, "Only the shape metadata changes.") }
});

LV("np-broadcast", {
  b: { h: "Mixing arrays of different sizes", t: R`
    <p><b>Broadcasting</b> lets NumPy combine a big array with a small one by "stretching" the small one automatically. Adding a single number to every item is the simplest case. Adding a row to every row of a table is the next.</p>
    <pre><code>A = np.array([[1, 2], [3, 4]])
print(A + np.array([10, 20]))
# [[11 22]
#  [13 24]]</code></pre>`,
    q: N("A = [[1,2],[3,4]] plus [10, 20]. What is the bottom-right entry?", 24, "4 + 20.", "The row [10, 20] is added to each row.") },
  a: { h: "The broadcasting rule", t: R`
    <p>Compare shapes from the right. Two dimensions are compatible if they are <b>equal</b> or one of them is <b>1</b> (then it is stretched). A missing leading dimension counts as 1.</p>
    <ul><li>(3, 4) + (4,) → OK (3, 4).</li><li>(3, 1) + (1, 4) → OK (3, 4): an outer sum.</li><li>(3, 4) + (3,) → error; use <code>x[:, None]</code> (shape (3, 1)).</li></ul>
    <p>Typical use: subtract the column means (<code>X - X.mean(axis=0)</code>) or divide by the standard deviation to standardise features.</p>`,
    q: C("What is the broadcast shape of (3, 1) + (1, 4)?", ["(3, 4)", "(4, 3)", "(1, 1)", "Error"], 0, "Each size-1 axis is stretched to match.") },
  e: { h: "Memory, pairwise distances and pitfalls", t: R`
    <p>Broadcasting stretches virtually, with <b>no copying</b> of the small array, but the result is full size, so it can exhaust memory. Pairwise distances: <code>np.sqrt(((A[:, None, :] - B[None, :, :])**2).sum(-1))</code> builds an (n, m, d) temporary; for big data chunk it or use <code>scipy.spatial.distance.cdist</code>.</p>
    <p><b>Silent bugs:</b> a (n,) vector plus an (n, 1) column gives an (n, n) matrix, not a mistake NumPy warns about. Print shapes often and use <code>keepdims=True</code> in reductions.</p>
    <p>The same rules apply in PyTorch, TensorFlow, JAX and pandas, so mastering them pays off across ML.</p>`,
    q: C("A (5,) vector plus a (5, 1) column produces…", ["A (5,) vector", "A (5, 5) matrix", "An error", "A (1, 5) row"], 1, "Both are stretched, giving an outer-sum-like grid.") }
});

LV("pd-select", {
  b: { h: "Picking columns and rows", t: R`
    <p>Use <code>df["col"]</code> for one column, <code>df[["a", "b"]]</code> for several, and <code>df[df["age"] &gt; 30]</code> to keep rows that meet a condition.</p>`,
    q: C("Which keeps customers older than 30?", ["df['age'] > 30", "df[df['age'] > 30]", "df.age = 30", "df.drop('age')"], 1, "A boolean mask in brackets selects rows.") },
  a: { h: "loc, iloc and combined conditions", t: R`
    <ul><li><code>df.loc[mask, ["name", "age"]]</code>: rows by label/mask, columns by name.</li><li><code>df.iloc[0:3, 0:2]</code>: by position (end excluded).</li><li>Combine conditions with <code>&amp;</code>, <code>|</code>, <code>~</code>, each in brackets: <code>(df.age &gt; 30) &amp; (df.city == "TLV")</code>.</li><li><code>df.query("age &gt; 30 and city == 'TLV'")</code>, <code>df["city"].isin(["TLV", "HFA"])</code>.</li></ul>`,
    q: C("Why put each condition in brackets with &?", ["Operator precedence", "Style only", "Speed", "No reason"], 0, "& binds tighter than comparison operators.") },
  e: { h: "Index design, copies and performance", t: R`
    <p>Setting a meaningful index (<code>set_index("id")</code>) speeds up label lookups and aligns operations; a sorted <code>MultiIndex</code> supports hierarchical slicing. Use <code>.loc[mask, col] = value</code> to assign; chained assignment (<code>df[mask]["col"] = ...</code>) may silently act on a copy.</p>
    <p><b>Performance:</b> boolean masks on columns are vectorised; <code>isin</code> beats many <code>==</code> ORs; avoid Python loops over rows. Select needed columns early to cut memory. Sample with <code>df.sample(frac=0.1, random_state=0)</code> when exploring huge tables.</p>`,
    q: C("The safe way to assign to selected rows is…", ["df[mask]['x'] = 1", "df.loc[mask, 'x'] = 1", "df.x[mask] = 1 always", "None of them"], 1, "One .loc call targets the original frame.") }
});

LV("pd-clean", {
  b: { h: "Fixing messy data", t: R`
    <p>Real data has gaps (missing values), duplicates and wrong types. Cleaning comes first: <code>df.isna().sum()</code> counts missing values per column, <code>df.drop_duplicates()</code> removes repeated rows, <code>df["x"].fillna(0)</code> fills gaps.</p>`,
    q: C("Which method counts missing values per column?", ["df.isna().sum()", "df.sum()", "df.count_all()", "df.nan()"], 0, "isna marks them; sum counts them.") },
  a: { h: "Strategies for missing values and types", t: R`
    <ul><li><b>Drop</b> rows (<code>dropna</code>) when few are missing; <b>fill</b> with mean/median (numbers), mode or "Unknown" (categories), or interpolate in time series.</li><li>Convert: <code>pd.to_numeric(s, errors="coerce")</code>, <code>pd.to_datetime</code>, <code>astype("category")</code>.</li><li>Text: <code>.str.strip().str.lower()</code>; fix categories (<code>replace</code>, <code>map</code>).</li><li>Outliers: inspect with box plots; cap (<code>clip</code>) or investigate, don't delete blindly.</li></ul>`,
    q: C("For a skewed numeric column with a few missing values, a robust fill is the…", ["mean", "median", "max", "sum"], 1, "The median is not pulled by extremes.") },
  e: { h: "Missingness, leakage and reproducible cleaning", t: R`
    <p><b>Why missing?</b> Completely random, depends on other columns, or depends on the missing value itself (high earners skip the income question). The mechanism decides whether dropping or simple filling biases results. Add a "was missing" indicator when absence itself is informative.</p>
    <p><b>Leakage:</b> compute fill values (means, category frequencies) on the <i>training</i> split only, then apply to test: use sklearn <code>SimpleImputer</code> inside a <code>Pipeline</code>. Multiple imputation or model-based imputation (KNN, iterative) preserve relationships better.</p>
    <p>Keep cleaning in a script or pipeline, log how many rows each rule changes, and never overwrite raw data.</p>`,
    q: C("Imputation values (like the mean) should be computed from…", ["The whole dataset including test", "The training data only", "The test data only", "Random numbers"], 1, "Otherwise test information leaks into training.") }
});

LV("pd-transform", {
  b: { h: "New columns from old ones", t: R`
    <p>Create columns with simple maths: <code>df["total"] = df["price"] * df["qty"]</code>. Rename with <code>rename</code>, sort with <code>sort_values</code>, and bucket numbers into groups with <code>pd.cut</code>.</p>`,
    q: N('price = 5, qty = 4. df["total"] = price * qty equals?', 20, "5 × 4.", "Multiply.") },
  a: { h: "np.where, map, cut and apply", t: R`
    <ul><li><code>np.where(df.age &gt;= 18, "adult", "minor")</code>: fast if/else.</li><li><code>df["grade"].map({"A": 4, "B": 3})</code>: recode with a dict.</li><li><code>pd.cut(df.age, [0, 18, 65, 120])</code>: bins; <code>pd.qcut</code>: equal-sized groups.</li><li><code>df.assign(x=...)</code> chains transformations cleanly; <code>apply</code> only when no vectorised option exists.</li></ul>`,
    q: C("Best tool for a simple if/else column over a million rows?", ["np.where", "apply with a Python function per row", "A for loop", "iterrows"], 0, "Vectorised and fast.") },
  e: { h: "Feature engineering and method chaining", t: R`
    <p>Good features carry domain knowledge: ratios (spend per visit), time parts (<code>df.dt.dayofweek</code>), lags and rolling stats (<code>rolling(7).mean()</code>), log of skewed values, interactions, target-independent encodings. Beware features built using the target or the future (leakage).</p>
    <p><b>Method chaining</b> (<code>df.assign(...).query(...).sort_values(...)</code>) with <code>.pipe</code> makes a readable, testable pipeline. Prefer <code>transform</code> inside groups (<code>groupby().transform("mean")</code>) to keep row alignment.</p>
    <p>Check dtypes and nulls after each step; assert expectations (row counts, uniqueness) to catch silent errors.</p>`,
    q: C("groupby('city')['sales'].transform('mean') returns…", ["One row per city", "A column aligned with the original rows", "Only the max", "A string"], 1, "Each row gets its group's mean.") }
});

LV("pd-groupby", {
  b: { h: "Summaries per group", t: R`
    <p><code>groupby</code> splits the table by a category, calculates something for each piece, and puts the answers together. Example: total sales per city.</p>
    <pre><code>df.groupby("city")["sales"].sum()</code></pre>`,
    q: C("To get the average sales per city:", ["df.groupby('city')['sales'].mean()", "df.mean('city')", "df.sort('city')", "df['city'].mean()"], 0, "Group, pick the column, aggregate.") },
  a: { h: "Multiple aggregations and pivot tables", t: R`
    <ul><li><code>df.groupby("city").agg(total=("sales","sum"), avg=("sales","mean"), n=("id","count"))</code> (named aggregation).</li><li>Several keys: <code>groupby(["city","month"])</code>; then <code>reset_index()</code> for a flat table.</li><li><code>pd.pivot_table(df, index="city", columns="month", values="sales", aggfunc="sum")</code> reshapes to a grid.</li><li><code>size()</code> counts rows; <code>count()</code> counts non-missing.</li></ul>`,
    q: C("Difference between size() and count()?", ["No difference", "size includes missing rows, count excludes missing values", "count is faster", "size is for text"], 1, "count skips NaN; size counts all rows.") },
  e: { h: "Split-apply-combine, windows and pitfalls", t: R`
    <p>Under the hood: split, apply (aggregate, transform or filter), combine. <code>transform</code> keeps the original shape (z-score per group), <code>filter</code> keeps or drops whole groups, <code>apply</code> is flexible but slow. <code>groupby().rolling()</code> and <code>cumsum()</code> give per-group time features.</p>
    <p><b>Pitfalls:</b> mean of group means is not the overall mean when groups differ in size (weight them); categorical keys with unused categories produce empty groups (<code>observed=True</code>); NaN keys are dropped by default (<code>dropna=False</code>).</p>
    <p>Averages per group invite Simpson's paradox: always show counts next to means.</p>`,
    q: C("The average of group averages equals the overall average only if…", ["Always", "Groups have equal sizes (or you weight)", "Never", "Data are normal"], 1, "Otherwise larger groups should count more.") }
});

LV("pd-read-csv", {
  b: { h: "Loading a data file", t: R`
    <p><code>pd.read_csv("file.csv")</code> loads a CSV file into a DataFrame. Then look at it: <code>df.head()</code> (first rows), <code>df.shape</code> (rows, columns), <code>df.info()</code> (types and missing).</p>`,
    q: C("Which shows the first five rows?", ["df.head()", "df.tail()", "df.shape", "df.info()"], 0, "head() previews the top.") },
  a: { h: "Useful options", t: R`
    <ul><li><code>sep=";"</code>, <code>decimal=","</code> for European files; <code>encoding="utf-8"</code>.</li><li><code>usecols=[...]</code>, <code>nrows=1000</code> to read less; <code>dtype={"zip": str}</code>.</li><li><code>parse_dates=["date"]</code>, <code>na_values=["?", "-"]</code>.</li><li>Other readers: <code>read_excel</code>, <code>read_json</code>, <code>read_sql</code>, <code>read_parquet</code>.</li></ul>
    <p>First checks: shape, dtypes, missing counts, duplicates, a few random rows.</p>`,
    q: C("Which option reads only the first 1000 rows?", ["nrows=1000", "head=1000", "limit(1000)", "top=1000"], 0, "nrows limits how many rows are read.") },
  e: { h: "Large files and robust ingestion", t: R`
    <p><b>Memory:</b> <code>chunksize=100_000</code> returns an iterator of DataFrames to aggregate piece by piece; <code>dtype</code> with <code>category</code>/<code>int32</code> and <code>usecols</code> cut memory dramatically. For repeated work convert once to Parquet (columnar, typed, compressed, often 10× faster to read). Engines like <code>pyarrow</code>, Polars or DuckDB handle bigger-than-RAM data with SQL-like speed.</p>
    <p><b>Robustness:</b> validate the schema after loading (expected columns, types, ranges), use <code>on_bad_lines</code> for broken rows, and keep a data dictionary. Never let the parser guess identifiers or dates silently. Record the file's checksum or version for reproducible analyses.</p>`,
    q: C("A good format to store large tables for repeated fast analysis is…", ["CSV forever", "Parquet", "Plain text", "Screenshots"], 1, "Columnar, compressed, typed.") }
});

LV("pd-merge", {
  b: { h: "Combining two tables", t: R`
    <p>When information is split across tables (orders and customers), <code>merge</code> joins them using a shared column, like a VLOOKUP.</p>
    <pre><code>orders.merge(customers, on="customer_id")</code></pre>`,
    q: C("To attach customer names to orders, you…", ["merge on customer_id", "append the tables", "sort both", "drop duplicates"], 0, "Join on the shared key.") },
  a: { h: "Join types and key problems", t: R`
    <ul><li><code>how="inner"</code>: only keys in both. <code>"left"</code>: all rows of the left table. <code>"right"</code>, <code>"outer"</code>: all from both.</li><li><code>pd.concat([a, b])</code> stacks tables (same columns) vertically.</li><li>Check key uniqueness: duplicates multiply rows. <code>validate="one_to_one"</code> or <code>"many_to_one"</code> raises if the assumption is wrong. <code>indicator=True</code> shows where each row came from.</li></ul>`,
    q: C("You want every order, even those with no matching customer. Use…", ["inner", "left (orders on the left)", "none", "cross only"], 1, "A left join keeps all left rows.") },
  e: { h: "Join cardinality and anti-joins", t: R`
    <p>Row counts reveal mistakes: a many-to-many join explodes rows (n×m per key). Always compare row counts before and after, and assert uniqueness of the key on the "one" side.</p>
    <p><b>Anti-join</b> (rows without a match): <code>left.merge(right, how="left", indicator=True).query("_merge == 'left_only'")</code>. <b>Non-equi joins</b> (date ranges) use <code>merge_asof</code> (nearest earlier time) or SQL/DuckDB.</p>
    <p><b>Key hygiene:</b> same dtype and normalised text (strip, lower) on both sides; NaN keys match each other in pandas, unlike SQL. For leakage-free features, join aggregates computed only from the past.</p>`,
    q: C("A key duplicated on both sides in a merge causes…", ["Fewer rows", "Row multiplication (many-to-many)", "A crash always", "Nothing"], 1, "Every combination of matching rows is produced.") }
});

LV("pd-text-dates", {
  b: { h: "Working with text and dates", t: R`
    <p>Text columns have <code>.str</code> tools (<code>df.name.str.upper()</code>), and date columns have <code>.dt</code> tools (<code>df.date.dt.year</code>). First convert dates with <code>pd.to_datetime</code>.</p>`,
    q: C("Which extracts the year from a datetime column 'date'?", ["df.date.dt.year", "df.date.year()", "df.year(date)", "df.date.str.year"], 0, "The .dt accessor gives date parts.") },
  a: { h: "Parsing, formats and date arithmetic", t: R`
    <ul><li><code>pd.to_datetime(s, format="%d/%m/%Y")</code> avoids ambiguity (day vs month first). <code>errors="coerce"</code> turns bad dates into <code>NaT</code>.</li><li>Parts: <code>.dt.month</code>, <code>.dt.dayofweek</code>, <code>.dt.floor("D")</code>; differences: <code>(end - start).dt.days</code>.</li><li>Text: <code>.str.contains("sale", case=False)</code>, <code>.str.split("-", expand=True)</code>, <code>.str.extract(r"(\d+)")</code>, <code>.str.replace</code>.</li><li>Resample time series: <code>df.set_index("date").resample("M").sum()</code>.</li></ul>`,
    q: C("Why give an explicit format when parsing dates?", ["To avoid day/month ambiguity", "It is required for years", "It makes text lower-case", "It changes timezone"], 0, "03/04/2026 can mean two different dates.") },
  e: { h: "Time zones, calendars and text at scale", t: R`
    <p><b>Time zones:</b> store timestamps in UTC (<code>tz_localize("UTC")</code>, then <code>tz_convert</code> for display). Daylight-saving changes make some local times not exist or repeat. Group by local date only after converting. Business calendars (<code>pd.offsets.BDay</code>) skip weekends.</p>
    <p><b>Time-aware features:</b> hour of day, weekday, days since last event, rolling windows. Never shuffle time data for validation.</p>
    <p><b>Text at scale:</b> <code>.str</code> methods are loops in disguise; for heavy work use compiled regex, categorical encoding, or vectorised libraries. Normalise Unicode and whitespace before matching or joining. Keep raw text alongside cleaned versions.</p>`,
    q: C("Best practice for storing event timestamps is…", ["Local time without zone", "UTC with conversion at display time", "Strings in any format", "Dates without times"], 1, "UTC avoids daylight-saving ambiguity.") }
});

LV("viz-first", {
  b: { h: "Your first chart", t: R`
    <p>A chart turns numbers into a picture. With matplotlib: <code>plt.plot(x, y)</code> draws a line, <code>plt.bar</code> bars, <code>plt.scatter</code> dots. Always add a title and axis labels.</p>
    <pre><code>import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 4, 8])
plt.title("Growth"); plt.xlabel("Day"); plt.ylabel("Users")
plt.show()</code></pre>`,
    q: C("Which chart type shows how two numeric variables relate point by point?", ["Pie", "Scatter", "Bar of counts", "Table"], 1, "Each point is one observation.") },
  a: { h: "Choosing the right chart", t: R`
    <ul><li><b>Trend over time:</b> line. <b>Compare categories:</b> bar (start the axis at 0). <b>Distribution:</b> histogram/box. <b>Relationship:</b> scatter. <b>Parts of a whole:</b> stacked bar (pie only for 2-4 slices).</li><li>Label axes with units, title the takeaway, limit colours, sort bars.</li><li>Use <code>fig, ax = plt.subplots()</code> to control size and multiple panels.</li></ul>`,
    q: C("Best chart for monthly revenue over a year?", ["Line chart", "Pie chart", "Histogram", "Scatter of random points"], 0, "A line shows change over time.") },
  e: { h: "Honest and readable graphics", t: R`
    <p>Charts persuade, so make them honest: bar charts need a zero baseline; truncated axes exaggerate; dual axes can imply false links; area and 3-D effects distort comparisons. Show uncertainty (error bars, intervals) and sample sizes.</p>
    <p><b>Perception:</b> position and length are read most accurately, then angle and area, then colour. Use colour for meaning, choose colour-blind-safe palettes, and ensure contrast. Reduce clutter ("data-ink"): remove heavy grids and redundant legends; annotate the key point directly.</p>
    <p>Make figures reproducible (script, fixed seed, saved at fixed size and dpi) and export vector formats (SVG/PDF) for reports.</p>`,
    q: C("A bar chart that does not start at zero tends to…", ["Be more accurate", "Exaggerate differences", "Hide nothing", "Show uncertainty"], 1, "The visible bar lengths no longer reflect the values.") }
});

LV("viz-dist", {
  b: { h: "Seeing the shape of data", t: R`
    <p>A <b>histogram</b> counts how many values fall into each range (bin) and shows where the data bunches up. A <b>box plot</b> shows the middle half of the data, the median, and outliers as dots.</p>`,
    q: C("A histogram shows…", ["How values are spread across ranges", "Only the mean", "A trend over time", "Categories by name"], 0, "It reveals shape: centre, spread and skew.") },
  a: { h: "Bins, density and comparison", t: R`
    <ul><li>Bin width changes the story: too few bins hide structure, too many show noise. Try several (<code>bins="auto"</code>).</li><li>Density plots (KDE) smooth the histogram; use <code>density=True</code> to compare groups of different sizes.</li><li>Box and violin plots compare many groups side by side.</li><li>Look for: skew, several peaks (mixtures of groups), outliers, gaps, spikes at round numbers.</li></ul>`,
    q: C("A histogram with two clear peaks often suggests…", ["A mix of two groups", "A mistake", "Perfect normality", "No data"], 0, "Different sub-populations produce separate humps.") },
  e: { h: "ECDFs, Q-Q plots and decisions", t: R`
    <p>The <b>ECDF</b> (empirical cumulative distribution) needs no bins and lets you read percentiles directly; overlaying groups shows differences at every quantile. A <b>Q-Q plot</b> compares sample quantiles with a theoretical distribution: points on the line mean a good fit; curved ends mean heavy or light tails.</p>
    <p><b>Use distributions to decide:</b> skew → log transform; outliers → investigate or robust methods; multimodality → segment or model mixtures; bounded data → beta or logit transform. Choose summary statistics to match the shape (median and IQR for skewed data).</p>
    <p>Always check distributions per group; the pooled picture can hide opposite patterns.</p>`,
    q: C("In a Q-Q plot, points following the straight line mean…", ["The data match the reference distribution well", "The data are random", "Variance is zero", "Outliers are removed"], 0, "Sample quantiles equal theoretical quantiles.") }
});

LV("viz-seaborn", {
  b: { h: "Nicer charts with less code", t: R`
    <p><b>seaborn</b> sits on top of matplotlib and makes statistical charts in one line, working straight with DataFrames.</p>
    <pre><code>import seaborn as sns
sns.histplot(data=df, x="age")
sns.boxplot(data=df, x="city", y="sales")</code></pre>`,
    q: C("seaborn is built on top of…", ["matplotlib", "NumPy only", "SQL", "Excel"], 0, "It wraps matplotlib with higher-level functions.") },
  a: { h: "Colour by group and relationship plots", t: R`
    <ul><li><code>hue="group"</code> colours by category; <code>col=</code>/<code>row=</code> split into small multiples.</li><li><code>sns.scatterplot</code>, <code>sns.lineplot</code> (adds a confidence band), <code>sns.barplot</code> (mean ± interval), <code>sns.countplot</code>, <code>sns.heatmap</code> (correlation matrix).</li><li><code>sns.pairplot(df)</code> gives every pairwise relation at once for a first look.</li><li>Set a theme: <code>sns.set_theme()</code>.</li></ul>`,
    q: C("Which draws a correlation matrix as coloured cells?", ["sns.heatmap", "sns.boxplot", "sns.lineplot", "sns.countplot"], 0, "A heatmap maps values to colours.") },
  e: { h: "Tidy data, small multiples and storytelling", t: R`
    <p>seaborn expects <b>tidy (long) data</b>: one row per observation, one column per variable. Reshape wide tables with <code>melt</code>. <b>Small multiples</b> (<code>FacetGrid</code>, <code>relplot</code>, <code>catplot</code>) share axes so panels are comparable; they beat one crowded plot.</p>
    <p><b>Statistics inside plots:</b> error bars default to bootstrapped confidence intervals; know what they show (set <code>errorbar=</code> explicitly). Heatmaps need a diverging, centred palette for correlations; annotate values.</p>
    <p>Finish in matplotlib for titles, annotations, sizes and export. A good figure has one message, stated in the title.</p>`,
    q: C("seaborn works best with…", ["Tidy (long-format) DataFrames", "Only NumPy lists", "Images only", "SQL text"], 0, "Variables as columns map directly to axes, hue, facets.") }
});

LV("sql-select", {
  b: { h: "Asking a database for data", t: R`
    <p><b>SQL</b> is the language for asking questions of tables. The basic shape: choose columns, say which table, filter rows.</p>
    <pre><code>SELECT name, age
FROM customers
WHERE age &gt; 30
ORDER BY age DESC
LIMIT 5;</code></pre>`,
    q: C("Which clause filters rows?", ["SELECT", "FROM", "WHERE", "LIMIT"], 2, "WHERE keeps rows that satisfy a condition.") },
  a: { h: "Conditions, sorting and expressions", t: R`
    <ul><li>Combine with <code>AND</code>, <code>OR</code>, <code>NOT</code>; <code>IN (...)</code>, <code>BETWEEN a AND b</code>, <code>LIKE 'A%'</code>.</li><li><code>IS NULL</code> to test missing (never <code>= NULL</code>).</li><li>Computed columns with aliases: <code>SELECT price * qty AS total</code>.</li><li><code>DISTINCT</code> removes duplicates.</li></ul>
    <p>Logical order of execution: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.</p>`,
    q: C("How do you test for a missing value?", ["= NULL", "IS NULL", "== NULL", "EMPTY"], 1, "NULL needs IS NULL.") },
  e: { h: "NULL logic, plans and good habits", t: R`
    <p><b>Three-valued logic:</b> comparisons with NULL give UNKNOWN, so <code>WHERE x &lt;&gt; 5</code> drops rows where x is NULL. <code>COUNT(col)</code> skips NULLs; <code>COUNT(*)</code> does not. <code>NOT IN</code> with a NULL in the list returns nothing, a classic bug; use <code>NOT EXISTS</code>.</p>
    <p><b>Performance:</b> the engine builds a plan; indexes speed up filters and joins on indexed columns, while wrapping a column in a function (<code>WHERE YEAR(d) = 2026</code>) can prevent index use; prefer ranges. Select only the columns you need (not <code>SELECT *</code>) and read the plan with <code>EXPLAIN</code>.</p>
    <p>Format queries readably, name things clearly, and avoid string-pasting user input (SQL injection); use parameters.</p>`,
    q: C("NOT IN (1, 2, NULL) returns…", ["All rows", "Typically no rows", "Only NULL rows", "An error"], 1, "Comparison with NULL is UNKNOWN, so no row passes.") }
});

LV("sql-group", {
  b: { h: "Summaries by group", t: R`
    <p><code>GROUP BY</code> makes one row per group and lets you use <b>aggregate functions</b>: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.</p>
    <pre><code>SELECT city, COUNT(*) AS n, AVG(sales) AS avg_sales
FROM orders
GROUP BY city;</code></pre>`,
    q: C("Which function counts rows?", ["SUM", "COUNT", "MAX", "ROUND"], 1, "COUNT(*) counts rows.") },
  a: { h: "WHERE versus HAVING", t: R`
    <ul><li><code>WHERE</code> filters <b>rows before</b> grouping. <code>HAVING</code> filters <b>groups after</b> aggregating: <code>HAVING COUNT(*) &gt; 10</code>.</li><li>Every selected column must be in <code>GROUP BY</code> or inside an aggregate.</li><li><code>COUNT(DISTINCT user_id)</code> counts unique users.</li><li>Conditional aggregates: <code>SUM(CASE WHEN status='paid' THEN amount END)</code>.</li></ul>`,
    q: C("To keep only cities with more than 10 orders (after counting):", ["WHERE COUNT(*) > 10", "HAVING COUNT(*) > 10", "ORDER BY 10", "LIMIT 10"], 1, "Aggregates are filtered with HAVING.") },
  e: { h: "Grain, double counting and window alternatives", t: R`
    <p>Decide the <b>grain</b> (what one result row means: per user, per order, per day) before writing the query. Joining a one-to-many table before aggregating multiplies rows and inflates sums; aggregate first in a subquery/CTE, then join.</p>
    <p><b>Window functions</b> (<code>SUM(x) OVER (PARTITION BY g)</code>) compute group values while keeping every row, avoiding a self-join: percent of group total, running totals, rank within group. <code>ROLLUP</code>/<code>GROUPING SETS</code> give subtotals.</p>
    <p>AVG of averages is not the overall average; compute sum and count then divide. Beware integer division (cast to decimal).</p>`,
    q: C("Joining orders to order_items and then SUM(order_total) tends to…", ["Double count order totals", "Work perfectly", "Return NULL", "Delete rows"], 0, "Each order repeats once per item.") }
});

LV("sql-join", {
  b: { h: "Linking tables", t: R`
    <p>Data is spread over tables. A <b>JOIN</b> connects them using a shared column.</p>
    <pre><code>SELECT o.id, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id;</code></pre>`,
    q: C("A plain JOIN (INNER JOIN) returns…", ["All rows of both tables", "Only rows with a match in both", "Only the left table", "Only NULLs"], 1, "Unmatched rows are dropped.") },
  a: { h: "Join types and aliases", t: R`
    <ul><li><code>INNER JOIN</code>: matches only. <code>LEFT JOIN</code>: all left rows, NULL where no match. <code>RIGHT</code>, <code>FULL OUTER</code>.</li><li>Find rows with no match: <code>LEFT JOIN ... WHERE right.id IS NULL</code> (anti-join).</li><li>Alias tables (<code>o</code>, <code>c</code>) and prefix columns to avoid ambiguity.</li><li>Self-join: a table joined to itself (employee → manager).</li></ul>`,
    q: C("Customers who never ordered: LEFT JOIN customers to orders and keep rows where…", ["orders.id IS NULL", "orders.id = 0", "customers.id IS NULL", "COUNT = 1"], 0, "No match gives NULLs on the right side.") },
  e: { h: "Cardinality, join algorithms and CTEs", t: R`
    <p>Know the relationship: one-to-many joins can multiply rows (see aggregate pitfalls); many-to-many needs a bridge table. Put filters for the right table of a LEFT JOIN in the <code>ON</code> clause, not <code>WHERE</code>, or it turns into an inner join.</p>
    <p><b>Engines</b> use hash joins, merge joins or nested loops depending on sizes and indexes; index the join keys; filter early. <code>EXPLAIN ANALYZE</code> shows the choice.</p>
    <p><b>Readability:</b> build queries step by step with CTEs (<code>WITH recent AS (...)</code>). Test row counts after each join; use <code>COUNT(*)</code> vs <code>COUNT(DISTINCT key)</code> to detect duplication.</p>`,
    q: C("A filter on the right table placed in WHERE after a LEFT JOIN…", ["Keeps unmatched rows", "Can turn it into an inner join", "Speeds up everything", "Is ignored"], 1, "NULL rows fail the WHERE condition.") }
});

LV("sql-more", {
  b: { h: "Handy extras", t: R`
    <p>More everyday SQL: <code>CASE WHEN</code> (if/else), <code>ROUND</code>, <code>COALESCE(x, 0)</code> (replace NULL), date functions, and <b>subqueries</b> (a query inside a query).</p>
    <pre><code>SELECT name,
  CASE WHEN age &gt;= 18 THEN 'adult' ELSE 'minor' END AS group_name
FROM people;</code></pre>`,
    q: C("COALESCE(x, 0) returns…", ["x if not NULL, otherwise 0", "Always 0", "NULL", "x + 0 only"], 0, "It returns the first non-NULL value.") },
  a: { h: "Window functions and CTEs", t: R`
    <ul><li><code>ROW_NUMBER() OVER (PARTITION BY user ORDER BY ts)</code>: numbering within a group (latest event per user: keep <code>= 1</code>).</li><li><code>RANK()</code>, <code>LAG(x)</code> / <code>LEAD(x)</code> (previous/next row), <code>SUM(x) OVER (ORDER BY d)</code> running total.</li><li><b>CTE:</b> <code>WITH t AS (SELECT ...) SELECT ... FROM t</code> names a step.</li><li><code>UNION ALL</code> stacks results; <code>UNION</code> also removes duplicates (slower).</li></ul>`,
    q: C("To get each user's most recent order you can use…", ["ROW_NUMBER() ... ORDER BY date DESC, keep 1", "COUNT(*)", "DISTINCT only", "LIMIT 1 for all users"], 0, "Rank rows within each user and keep the first.") },
  e: { h: "Analytics patterns and correctness", t: R`
    <p><b>Patterns:</b> funnel conversion (distinct users per step), retention (cohort by first date, then days since), sessionisation (gap &gt; 30 min starts a new session via <code>LAG</code>), percent of total (<code>x / SUM(x) OVER ()</code>), moving average (<code>ROWS BETWEEN 6 PRECEDING AND CURRENT ROW</code>), top-N per group.</p>
    <p><b>Correctness:</b> window frames differ (<code>ROWS</code> vs <code>RANGE</code>); ties in <code>RANK</code> vs <code>ROW_NUMBER</code>; time zones in date truncation; integer division; NULL ordering. Test queries on small data you can verify by hand and compare totals with an independent count.</p>
    <p>Recursive CTEs traverse hierarchies and graphs. Materialise heavy intermediate results when reused.</p>`,
    q: C("Percent of total per row is typically computed using…", ["x / SUM(x) OVER ()", "COUNT(*) only", "ORDER BY x", "DISTINCT"], 0, "A window sum over all rows keeps each row visible.") }
});
})();
