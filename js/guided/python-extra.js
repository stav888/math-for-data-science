// Guided steps for the lessons in js/content/python-extra.js.
(function () {
const R = String.raw, C = G.choice, N = G.num;
const ask = (text, q) => ({ t: text, ask: q });
const Q = (q, answer, explain, hint, route, tol) => N(q, answer, explain, hint, tol, route);
const CQ = (q, options, answer, explain, hint, route) => C(q, options, answer, explain, hint, route);
const code = s => "<pre><code>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</code></pre>";

Object.assign(GUIDED, {

"viz-first": [
  ask("<p><code>plt.plot(x, y)</code> draws a line through the points.</p>" + code("plt.plot([1, 2, 3], [10, 30, 20])"),
    CQ("Where is the highest point of this line?", ["at x = 1", "at x = 2", "at x = 3", "all are equal"], 1, "The y values are 10, 30, 20. The largest, 30, belongs to x = 2.", "Pair each x with its y.", ["Pairs: (1,10), (2,30), (3,20).", "30 is the largest."])),
  ask("<p>The first list and the second list must have the <b>same length</b>.</p>",
    Q("x has 5 values. How many values must y have?", 5, "One y for every x.", "They come in pairs.", ["Each point is one x and one y."])),
  ask("<p>Bars compare separate groups; a line shows change over time.</p>",
    CQ("Which fits “sales of 4 different drinks”?", ["bar chart", "line chart", "histogram", "scatter plot"], 0, "Four separate groups: one bar each.", "Is there a time order?", ["The drinks have no order in time.", "Use bars."])),
  ask(code("plt.title(\"Visitors\")\nplt.ylabel(\"People\")"),
    CQ("What does ylabel name?", ["the horizontal axis", "the vertical axis", "the file", "the legend"], 1, "y is the vertical axis.", "Which way does y go?", ["y goes up and down."]))
],
"viz-dist": [
  ask("<p>A histogram counts values in ranges called <b>bins</b>.</p><p>Values: 1, 2, 2, 7, 8. Bins: 0–5 and 5–10.</p>",
    Q("How tall is the bar of the 0–5 bin?", 3, "1, 2 and 2 are in it.", "Count the values below 5.", ["1, 2, 2 → three values."])),
  ask("<p>A scatter plot puts one dot per example.</p>",
    CQ("Dots rise from bottom-left to top-right. The two things are…", ["unrelated", "positively related", "negatively related", "identical"], 1, "When one grows, so does the other.", "What happens to y as x grows?", ["x up, y up: positive."])),
  ask("<p>The line in a box plot is the <b>median</b>: the middle value.</p>",
    Q("What is the median of 2, 4, 9, 11, 30?", 9, "The middle one of five sorted values.", "Take the third.", ["Already sorted.", "The middle is 9."])),
  ask(code("fig, axes = plt.subplots(2, 3)"),
    Q("How many small charts does this make?", 6, "2 rows × 3 columns.", "Rows times columns.", ["2 × 3 = 6."]))
],
"viz-seaborn": [
  ask("<p>Seaborn takes a table and column names.</p>" + code("sns.scatterplot(data=df, x=\"size\", y=\"price\")"),
    CQ("Which column goes on the horizontal axis?", ["price", "size", "df", "neither"], 1, "x=\"size\".", "Look at x=.", ["x is horizontal."])),
  ask("<p><code>hue</code> colours the dots by a column.</p>",
    Q("With hue=\"city\" and 3 different cities, how many colours appear?", 3, "One per city.", "One colour per group.", ["3 cities → 3 colours."])),
  ask("<p><code>barplot</code> shows the <b>average</b> of each group. Prices in Haifa: 100, 200, 600.</p>",
    Q("How high is the Haifa bar?", 300, "(100 + 200 + 600) / 3 = 300.", "Average, not sum.", ["Sum 900.", "Divide by 3."])),
  ask("<p>A heatmap often shows correlations, between -1 and 1.</p>",
    CQ("Which value shows the strongest relation?", ["0.2", "0.5", "-0.9", "0"], 2, "Strength is the distance from 0; -0.9 is the farthest.", "Ignore the sign.", ["Compare 0.2, 0.5, 0.9, 0."]))
],

"sql-select": [
  ask("<p>SQL reads like a sentence:</p>" + code("SELECT name FROM pets WHERE age > 3"),
    CQ("What does it return?", ["all columns of all pets", "the names of pets older than 3", "the ages", "the number of pets"], 1, "SELECT picks the column, WHERE picks the rows.", "Read it left to right.", ["Column: name.", "Rows: age > 3."])),
  ask("<p>Ages in the table: 1, 4, 5, 2, 8.</p>" + code("SELECT * FROM pets WHERE age > 3"),
    Q("How many rows come back?", 3, "4, 5 and 8.", "Count the ages above 3.", ["4, 5, 8 → 3 rows."])),
  ask("<p>Same ages: 1, 4, 5, 2, 8.</p>" + code("SELECT age FROM pets ORDER BY age DESC LIMIT 1"),
    Q("Which age is returned?", 8, "Sorted from large to small, take one.", "DESC puts the largest first.", ["8, 5, 4, 2, 1.", "LIMIT 1 → 8."])),
  ask("<p>The symbol <code>%</code> in <code>LIKE</code> means “any characters”.</p>",
    CQ("Which name matches <code>LIKE 'Mi%'</code>?", ["Tom", "Mika", "Ami", "Emi"], 1, "It must start with Mi.", "Where is the %?", ["Start: Mi, then anything."]))
],
"sql-group": [
  ask("<p>Totals in the table: 10, 20, 30.</p>" + code("SELECT AVG(total) FROM orders"),
    Q("What is the result?", 20, "(10 + 20 + 30) / 3.", "AVG is the average.", ["60 / 3 = 20."])),
  ask("<p>Cities in the rows: Haifa, Eilat, Haifa, Haifa, Eilat.</p>" + code("SELECT city, COUNT(*) FROM orders GROUP BY city"),
    Q("What count does Haifa get?", 3, "Three rows are Haifa.", "Count Haifa.", ["Haifa appears 3 times."])),
  ask("<p>Same query.</p>",
    Q("How many result rows are there?", 2, "One per city.", "How many different cities?", ["Haifa and Eilat."])),
  ask("<p><code>HAVING</code> filters groups.</p>",
    CQ("To keep only cities with more than 2 orders, add:", ["WHERE COUNT(*) > 2", "HAVING COUNT(*) > 2", "LIMIT 2", "ORDER BY 2"], 1, "WHERE cannot see the group counts.", "Before or after grouping?", ["The count exists after grouping.", "So use HAVING."]))
],
"sql-join": [
  ask("<p>A <b>key</b> links tables: <code>orders.customer_id</code> points to <code>customers.id</code>.</p>",
    CQ("Which condition joins them?", ["ON orders.id = customers.id", "ON orders.customer_id = customers.id", "ON orders.total = customers.name", "no condition"], 1, "Match the reference to the id it points to.", "Follow the name customer_id.", ["customer_id means the customer's id."])),
  ask("<p>Customers: 1, 2, 3. Orders belong to customers 1, 1, 2.</p>",
    Q("How many rows does an INNER JOIN give?", 3, "Each order matches one customer.", "One row per matching pair.", ["3 orders, all matched."])),
  ask("<p>Same data, with <code>customers LEFT JOIN orders</code>.</p>",
    Q("How many rows now?", 4, "The 3 matches plus customer 3 with empty order fields.", "Customer 3 stays.", ["3 matched rows + 1 unmatched customer."])),
  ask("<p>Empty values are <code>NULL</code>.</p>",
    CQ("How do you keep rows where total is empty?", ["total = NULL", "total IS NULL", "total == ''", "total = 0"], 1, "NULL is tested with IS.", "Not with =.", ["Use IS NULL."]))
],
"sql-more": [
  ask(code("CASE WHEN score >= 60 THEN 'pass' ELSE 'fail' END"),
    CQ("What is the value for score 60?", ["pass", "fail", "NULL", "60"], 0, ">= includes 60.", "Is 60 >= 60?", ["Yes → pass."])),
  ask("<p>Amounts: 10, 20, 60.</p>" + code("SELECT COUNT(*) FROM t WHERE amount > (SELECT AVG(amount) FROM t)"),
    Q("What is the count?", 1, "The average is 30; only 60 is above it.", "First solve the inner query.", ["AVG = 30.", "Only 60 > 30."])),
  ask("<p>Amounts by day: 5, 10, 20.</p>" + code("SUM(amount) OVER (ORDER BY day)"),
    Q("What is the running total on day 3?", 35, "5 + 10 + 20.", "Add everything up to that day.", ["5, 15, 35."])),
  ask("<p>A CTE names a helper query.</p>",
    CQ("It starts with…", ["WITH", "OVER", "CASE", "JOIN"], 0, "WITH name AS (…).", "Think “with this table…”.", ["WITH."]))
],

"ml-first": [
  ask("<p>Inputs are called <b>features</b> (X). The answers are <b>labels</b> (y).</p>",
    CQ("Predicting whether an email is spam: what is the label?", ["the words", "spam / not spam", "the sender", "the length"], 1, "The label is what you want to predict.", "What is the answer we want?", ["Spam or not."])),
  ask("<p>We have 200 examples and keep 25% for testing.</p>",
    Q("How many examples are left for training?", 150, "200 − 50.", "25% of 200 first.", ["25% = 50.", "200 − 50 = 150."])),
  ask("<p>A model gets 45 right out of 50 test examples.</p>",
    Q("What is its accuracy?", 0.9, "45 / 50.", "Right ÷ total.", ["45 / 50 = 0.9."])),
  ask("<p>k nearest neighbours votes. The 5 closest fruits are: apple, apple, lemon, apple, lemon.</p>",
    CQ("What does it predict?", ["apple", "lemon", "both", "nothing"], 0, "3 votes against 2.", "Count the votes.", ["apple 3, lemon 2."]))
],
"ml-regression": [
  ask("<p>A model says: rent = 1000 + 50 × size.</p>",
    Q("What rent does it predict for size 40?", 3000, "1000 + 50 × 40.", "Multiply first.", ["50 × 40 = 2000.", "+ 1000 = 3000."])),
  ask("<p>The misses are 100, 300 and 200 (ignoring the sign).</p>",
    Q("What is the MAE?", 200, "The average miss.", "Add and divide by 3.", ["600 / 3."])),
  ask("<p>R² compares the model with always guessing the average.</p>",
    CQ("Which R² is best?", ["0", "0.3", "0.85", "-0.5"], 2, "Closer to 1 is better.", "1 is perfect.", ["0.85 is the closest to 1."])),
  ask("<p>The lazy guess misses by 400 on average, your model by 390.</p>",
    CQ("Is the model useful?", ["very", "barely, it hardly beats guessing the average", "it is perfect", "impossible to compare"], 1, "10 out of 400 is almost nothing.", "Compare the two errors.", ["390 vs 400."]))
],
"ml-classify": [
  ask("<p>The model said “yes” 10 times. 8 of those really were yes.</p>",
    Q("What is the precision?", 0.8, "8 / 10.", "Correct yes ÷ all said yes.", ["8 / 10."])),
  ask("<p>There were 16 real “yes” cases, and the model found 8.</p>",
    Q("What is the recall?", 0.5, "8 / 16.", "Found ÷ all real.", ["8 / 16."])),
  ask("<p>99 payments are fine and 1 is fraud. A model always says “fine”.</p>",
    Q("What is its accuracy?", 0.99, "99 right out of 100, yet it catches nothing.", "Count right answers.", ["99 / 100."])),
  ask("<p>Missing a sick patient is much worse than a false alarm.</p>",
    CQ("Which measure matters most?", ["recall", "precision", "speed", "number of features"], 0, "You want to find as many sick patients as possible.", "Which counts the missed ones?", ["Missed cases lower recall."]))
],
"ml-trees": [
  ask(`<p>A <b>decision tree</b> is a chain of yes/no questions about the features. Start at the root, follow the answers, and land on a leaf that gives the prediction — like a game of twenty questions.</p>
${code("if weight > 120:\n    if sweet > 4: return \"apple\"\n    return \"pear\"\nreturn \"lemon\"")}
<p>Read the code top to bottom: each <code>if</code> is one split.</p>`,
    CQ("What is a fruit with weight 150 and sweet 6?", ["apple", "pear", "lemon", "unknown"], 0, "Both questions are yes, so you reach apple.", "Follow each if in order.", ["150 > 120 → go inside.", "6 > 4 → apple."])),
  ask(`<p><b>Overfitting</b> means the tree memorised the training rows instead of learning a pattern that works on new data. A classic sign: almost perfect on train, much worse on test.</p>
<p>Train accuracy 1.00, test accuracy 0.70.</p>`,
    CQ("What happened?", ["underfitting", "overfitting", "all is well", "the data is empty"], 1, "Perfect on train and weak on test = memorising.", "Compare the two scores.", ["Big gap → overfitting."])),
  ask(`<p>A <b>random forest</b> trains many trees on slightly different views of the data, then lets them <b>vote</b>. One odd tree can be wrong; the majority is usually steadier.</p>
<p>101 trees vote. 60 say yes and 41 say no.</p>`,
    CQ("The forest answers…", ["yes", "no", "maybe", "an error"], 0, "The majority wins.", "Which side has more votes?", ["60 > 41 → yes."])),
  ask(`<p><b>Cross-validation</b> cuts the data into folds. Each fold takes a turn as the test set, so one lucky split cannot fool you. The score you report is usually the <b>average</b> across folds.</p>
<p>5-fold cross-validation scores: 0.8, 0.9, 0.7, 0.8, 0.8.</p>`,
    Q("What is the average score?", 0.8, "4.0 / 5 = 0.8.", "Add the five scores, then divide by 5.", ["Sum = 4.0.", "4.0 / 5 = 0.8."]))
],
"ml-pipeline": [
  ask("<p>Scaling a column: subtract the mean, divide by the standard deviation. Mean 50, std 10.</p>",
    Q("What does the value 70 become?", 2, "(70 − 50) / 10.", "Subtract first.", ["20 / 10 = 2."])),
  ask("<p>A pipeline runs its steps in order.</p>",
    CQ("Which order is right?", ["model, then scaler", "scaler, then model", "test, then train", "any order"], 1, "Prepare first, then learn.", "Washing comes before cooking.", ["Scale, then fit the model."])),
  ask("<p>A grid search tries 3 values of one setting and 4 of another.</p>",
    Q("How many combinations are tried?", 12, "3 × 4.", "Every pair.", ["3 × 4 = 12."])),
  ask("<p>You picked the setting with the best <i>test</i> score.</p>",
    CQ("Why is that a problem?", ["it is slow", "the test set is no longer unseen, so the score is too optimistic", "pipelines forbid it", "it is not"], 1, "The choice used the test answers.", "What was the test set for?", ["It must stay untouched until the end."]))
],
"ml-curves": [
  ask("<p>A model of degree 1 scores 0.60 on train and 0.58 on test.</p>",
    CQ("What is wrong?", ["underfitting, it is too simple", "overfitting", "nothing", "leakage"], 0, "Both scores are low.", "Is the model bad on training data too?", ["Low on both = underfitting."])),
  ask("<p>A model of degree 15 scores 0.99 on train and 0.55 on test.</p>",
    CQ("What is wrong?", ["underfitting", "overfitting, it chases the noise", "nothing", "too few rows"], 1, "Great on train, poor on new data.", "Compare the two scores.", ["Big gap = overfitting."])),
  ask("<p>Polynomial features of degree 3 turn the single column <code>x</code> into the columns 1, x, x², x³.</p>",
    Q("Counting the column of ones, how many columns are there?", 4, "1, x, x² and x³.", "List them.", ["Four items."])),
  ask("<p>Ridge with <code>alpha</code> = 0 has no penalty. You raise it a little and the test score goes up.</p>",
    CQ("Why?", ["the penalty calms the wild curve", "more data appeared", "the test set changed", "the model got deeper"], 0, "Smaller coefficients make a smoother curve.", "What does the penalty act on?", ["Large coefficients."])),
  ask("<p>The data covers x from 0 to 6. You predict at x = 10 with a degree-9 curve.</p>",
    CQ("How much should you trust it?", ["not much, it is extrapolation", "fully", "only on Mondays", "it is exact"], 0, "Curves go wild outside the data.", "Is 10 inside the range?", ["10 > 6."]))
],
"ml-features": [
  ask("<p>Ages: 20, 30, 40 and one missing value. The gap is filled with the median.</p>",
    Q("What number goes in the gap?", 30, "The middle of 20, 30, 40.", "Sort and take the middle.", ["Median = 30."])),
  ask("<p>The column <code>city</code> has the values Haifa, Eilat and Tel Aviv. You one-hot encode it.</p>",
    Q("How many new columns appear?", 3, "One per city.", "Count the different values.", ["3 cities, 3 columns."])),
  ask("<p>One-hot row for Eilat when the columns are [Eilat, Haifa, Tel Aviv] is <code>[1, 0, 0]</code>.</p>",
    CQ("What is the row for Tel Aviv?", ["[0, 0, 1]", "[1, 0, 0]", "[0, 1, 0]", "[1, 1, 1]"], 0, "Only Tel Aviv's column is 1.", "Which position is Tel Aviv?", ["Third position."])),
  ask("<p>You fill gaps with the mean of the <i>whole</i> table, including the test rows, and only then split.</p>",
    CQ("What is the problem?", ["test information leaked into the training", "nothing", "the mean is wrong", "it is too slow"], 0, "The test set must stay unseen.", "What data did the mean use?", ["Learn the fill value from training rows only."]))
],
"ml-cluster": [
  ask("<p>k-means gives each point to the nearest centre. Centres at 0 and 10.</p>",
    CQ("To which centre does the point 3 go?", ["0", "10", "both", "neither"], 0, "Distance 3 is smaller than 7.", "Measure both distances.", ["|3−0| = 3, |3−10| = 7."])),
  ask("<p>Then each centre moves to the average of its points: 1, 2, 6.</p>",
    Q("Where is the new centre?", 3, "(1 + 2 + 6) / 3.", "Average.", ["9 / 3."])),
  ask("<p>Inertia for k = 1, 2, 3, 4: 900, 400, 100, 90.</p>",
    Q("Which k is at the elbow?", 3, "After 3 the improvement is tiny.", "Where do the big drops stop?", ["Drops: 500, 300, 10.", "Choose 3."])),
  ask("<p>PCA turns 13 columns into 2.</p>",
    CQ("Mainly why?", ["to see and use the data more simply", "to add information", "to label it", "to remove rows"], 0, "Two columns can be drawn.", "What can you plot?", ["A 2-D picture."]))
],

"nn-neuron": [
  ask("<p>A neuron: inputs × weights, plus bias. Inputs 2 and 4, weights 3 and 0.5, bias 1.</p>",
    Q("What is the sum before the activation?", 9, "2×3 + 4×0.5 + 1 = 9.", "Multiply pairs, then add the bias.", ["6 + 2 + 1."])),
  ask("<p><code>relu</code> keeps positive numbers and turns negative ones into 0.</p>",
    Q("relu(-4) + relu(5) = ?", 5, "0 + 5.", "The negative one becomes 0.", ["0 + 5 = 5."])),
  ask("<p>sigmoid(z) = 1 / (1 + e<sup>−z</sup>).</p>",
    Q("What is sigmoid(0)?", 0.5, "e⁰ = 1, so 1 / 2.", "e to the power 0 is 1.", ["1 / (1 + 1)."])),
  ask("<p>A layer maps 3 inputs to 5 neurons.</p>",
    Q("How many weights does it have (without biases)?", 15, "Every input connects to every neuron.", "Multiply.", ["3 × 5."]))
],
"nn-learning": [
  ask("<p>Loss = (guess − truth)². Guess 7, truth 10.</p>",
    Q("What is the loss?", 9, "(−3)² = 9.", "Square the miss.", ["7 − 10 = −3.", "(−3)² = 9."])),
  ask("<p>Update: w ← w − rate × gradient. w = 2, rate = 0.1, gradient = 5.</p>",
    Q("What is the new w?", 1.5, "2 − 0.5.", "Multiply first.", ["0.1 × 5 = 0.5.", "2 − 0.5."])),
  ask("<p>The gradient is negative.</p>",
    CQ("The step makes the weight…", ["larger", "smaller", "zero", "unchanged"], 0, "Subtracting a negative number adds.", "w − rate × (negative).", ["Minus a minus is plus."])),
  ask("<p>Chain rule: loss changes 4 per unit of h, and h changes 3 per unit of w.</p>",
    Q("How much does the loss change per unit of w?", 12, "4 × 3.", "Multiply the slopes.", ["4 × 3 = 12."]))
],
"nn-train": [
  ask("<p>XOR is 1 when exactly one input is 1.</p>",
    Q("What is XOR(1, 1)?", 0, "Both are 1, not exactly one.", "Count the ones.", ["Two ones → 0."])),
  ask("<p>The training loop has three parts.</p>",
    CQ("Which order is right?", ["forward, backward, step", "step, forward, backward", "backward, forward, step", "forward, step, backward"], 0, "Guess, find the slopes, move.", "You need a guess before a mistake.", ["Forward → backward → step."])),
  ask("<p>1000 examples, batches of 100.</p>",
    Q("How many steps are in one epoch?", 10, "1000 / 100.", "Each batch is one step.", ["10 batches."])),
  ask("<p>PyTorch computes the gradients for you.</p>",
    CQ("Which line applies them to the weights?", ["opt.zero_grad()", "loss.backward()", "opt.step()", "model(X)"], 2, "step() moves the weights.", "Which one takes the step?", ["opt.step()."]))
],

"pa-metrics": [
  ask("<p>Today the events came from users: a, b, a, c, a.</p>",
    Q("What is the daily active users number?", 3, "a, b and c: each once.", "Count different users.", ["{a, b, c}."])),
  ask("<p>500 visitors, 25 buyers.</p>",
    Q("What is the conversion, as a percent?", 5, "25 / 500 = 5%.", "Buyers ÷ visitors.", ["0.05 = 5%."])),
  ask("<p>Funnel: visit 1000 → cart 300 → pay 270.</p>",
    CQ("Where is the biggest drop?", ["visit → cart", "cart → pay", "both equal", "there is none"], 0, "700 leave before the cart, 30 after.", "Count how many are lost at each step.", ["700 vs 30."])),
  ask("<p>Revenue 900 from 300 users.</p>",
    Q("What is the revenue per user (ARPU)?", 3, "900 / 300.", "Divide by all users.", ["900 / 300 = 3."]))
],
"pa-cohorts": [
  ask("<p>200 users joined in January. 80 were active in February.</p>",
    Q("What is the month-1 retention (as a fraction)?", 0.4, "80 / 200.", "Active ÷ started.", ["80 / 200."])),
  ask("<p>A user was first seen in month 3 and is active in month 5.</p>",
    Q("What is the age in months?", 2, "5 − 3.", "Months since joining.", ["5 − 3 = 2."])),
  ask("<p>400 customers at the start of the month, 20 left.</p>",
    Q("What is the churn, as a percent?", 5, "20 / 400.", "Left ÷ start.", ["0.05."])),
  ask("<p>Month-1 retention by cohort: Jan 20%, Feb 28%, Mar 35%.</p>",
    CQ("What does this suggest?", ["newer users stay better", "users leave faster now", "nothing changes", "revenue fell"], 0, "Later cohorts keep more users.", "Read down the column.", ["20 → 28 → 35."]))
],
"pa-abtest": [
  ask("<p>A: 40 buyers from 800 users.</p>",
    Q("What is the conversion of A, as a percent?", 5, "40 / 800.", "Buyers ÷ users.", ["0.05."])),
  ask("<p>A converts 5%, B converts 6%.</p>",
    Q("What is the relative lift, as a percent?", 20, "(6 − 5) / 5 = 20%.", "Divide the gap by A.", ["Gap 1.", "1 / 5 = 20%."])),
  ask("<p>The p-value is 0.40.</p>",
    CQ("What can you say?", ["B surely wins", "the gap could easily be chance", "A surely wins", "the test is broken"], 1, "Chance alone gives such a gap often.", "Is 0.40 small?", ["No, so no clear evidence."])),
  ask("<p>New users get B, old users get A.</p>",
    CQ("Why is this test unfair?", ["the groups differ in more than the version", "B is newer", "it is too long", "it is fair"], 0, "Not random.", "What else differs?", ["New and old users behave differently."]))
]
});
})();

// Extra practice items (same shapes as python-practice.js), so each lesson has 10 questions.
window.PY_EXTRA_PRACTICE = (function () {
const R = String.raw;
const q = (text, options, explain) => ["q", text, options, 0, explain];   // first option is the right one; the site shuffles
const p = (code, answer, explain) => ["p", code, answer, explain];
const c = (code, options, explain) => ["c", code, options, 0, explain];
return {
"viz-first": [
  q("Which function draws vertical bars?", ["plt.bar", "plt.plot", "plt.hist", "plt.scatter"], "bar draws one bar per category."),
  q("What does <code>plt.xlabel</code> set?", ["the name of the horizontal axis", "the chart title", "the colour", "the file name"], "x is the horizontal axis."),
  q("Why pass <code>label=</code> to a line?", ["so the legend can name it", "to colour it", "to sort it", "to hide it"], "The legend reads the labels."),
  p(R`sold = [4, 9, 2]
print(max(sold) - min(sold))`, 7, "The tallest bar is 9 and the shortest 2."),
  c(R`names = ["tea", "latte"]
sold = [4, 9]
print(names[sold.index(max(sold))])`, ["latte", "tea", "9", "1"], "The largest value is at position 1."),
  q("Which chart fits temperature measured every hour?", ["line chart", "pie chart", "a single bar", "histogram of hours"], "Time order: use a line.")
],
"viz-dist": [
  p(R`values = [1, 3, 4, 8, 9, 9]
print(sum(1 for v in values if v < 5))`, 3, "1, 3 and 4 fall in the first bin."),
  p(R`print(int(np.median([12, 5, 8, 20, 6])))`, 8, "Sorted: 5, 6, 8, 12, 20. The middle is 8."),
  q("A histogram with very few bins mostly…", ["hides the shape of the data", "shows every value", "changes the data", "raises an error"], "Too coarse to see the shape."),
  q("Dots in a scatter plot form a round cloud. This suggests…", ["little or no linear relation", "a strong positive relation", "a strong negative relation", "an error"], "No direction means no linear relation."),
  p(R`rows, cols = 3, 2
print(rows * cols)`, 6, "subplots(3, 2) makes 6 charts."),
  q("Points far outside the whiskers of a box plot are…", ["possible outliers", "the median", "missing values", "the mean"], "They are unusually far from the middle half.")
],
"viz-seaborn": [
  p(R`df = pd.DataFrame({"city": ["a", "b", "a"], "price": [10, 40, 30]})
print(int(df.groupby("city")["price"].mean()["a"]))`, 20, "(10 + 30) / 2 = 20, the height barplot would show for a."),
  p(R`df = pd.DataFrame({"city": ["a", "b", "a", "c"]})
print(df["city"].nunique())`, 3, "Three cities, so hue would use three colours."),
  q("Seaborn is built on top of…", ["Matplotlib", "SQL", "PyTorch", "Excel"], "It draws using Matplotlib."),
  q("Which function draws a coloured table of numbers?", ["sns.heatmap", "sns.scatterplot", "sns.barplot", "plt.legend"], "heatmap colours each cell."),
  q("<code>annot=True</code> in a heatmap…", ["writes the number in each cell", "adds a title", "sorts the cells", "hides the colours"], "annot annotates."),
  q("The diagonal of a correlation table is always…", ["1", "0", "-1", "empty"], "Every column correlates perfectly with itself.")
],
"sql-select": [
  q("Which keyword removes repeated values?", ["DISTINCT", "UNIQUE ONLY", "ONCE", "GROUP"], "SELECT DISTINCT."),
  q("In SQL, “not equal” is written…", ["<>", "><", "=/=", "NOT="], "<> (many databases also accept !=)."),
  q("<code>LIMIT 5</code> returns…", ["at most 5 rows", "exactly 5 columns", "rows with value 5", "the 5th row only"], "It caps the number of rows."),
  q("<code>SELECT *</code> means…", ["all columns", "all tables", "multiply", "count the rows"], "* stands for every column."),
  q("Which text is written correctly in a condition?", ["city = 'Haifa'", "city == Haifa", "city = Haifa", "'city' = Haifa"], "Text goes in single quotes."),
  q("Which is the right order?", ["SELECT, FROM, WHERE, ORDER BY", "FROM, SELECT, ORDER BY, WHERE", "WHERE, SELECT, FROM", "ORDER BY, SELECT, FROM"], "That is the order you write the clauses.")
],
"sql-group": [
  q("Which function adds up a column?", ["SUM", "ADD", "COUNT", "TOTALLY"], "SUM(column)."),
  q("<code>MAX(price)</code> returns…", ["the largest price", "the number of prices", "the average price", "all prices"], "The maximum."),
  q("<code>COUNT(email)</code> skips rows where email is…", ["NULL", "long", "repeated", "text"], "COUNT of a column ignores NULL."),
  q("<code>AS total</code> does what?", ["names the result column", "filters rows", "joins a table", "sorts"], "It is an alias."),
  q("WHERE runs…", ["before grouping", "after grouping", "after sorting", "never with GROUP BY"], "It filters rows first."),
  p(R`rows = [("h", 10), ("e", 5), ("h", 20)]
print(sum(v for k, v in rows if k == "h"))`, 30, "This is what SUM does for the group h.")
],
"sql-join": [
  q("The word after <code>ON</code> is…", ["the condition that matches rows", "the table name", "the sort order", "the limit"], "ON says which rows belong together."),
  q("In <code>FROM students AS s</code>, <code>s</code> is…", ["a short name for the table", "a column", "a value", "a function"], "An alias saves typing."),
  q("A LEFT JOIN fills missing right-side values with…", ["NULL", "0", "an empty table", "the previous row"], "No match gives NULL."),
  q("Joining without a matching condition usually produces…", ["every row paired with every row", "an empty table", "only the first table", "a sorted table"], "That is a cross join, rarely wanted."),
  q("A column that points to a row of another table is a…", ["foreign key", "primary colour", "index of the page", "view"], "customer_id is a foreign key."),
  p(R`students = [1, 2, 3]
grades = [1, 1, 2]
print(sum(1 for g in grades if g in students))`, 3, "Every grade finds its student: 3 joined rows.")
],
"sql-more": [
  q("What closes a CASE expression?", ["END", "STOP", "CLOSE", "ESAC"], "CASE … END."),
  q("<code>PARTITION BY rep</code> means…", ["calculate separately for each rep", "delete reps", "sort by rep only", "split the table into files"], "The window restarts per rep."),
  q("<code>RANK()</code> gives…", ["the position within the ordering", "the sum", "the row count", "the average"], "1 for the first."),
  q("A subquery is written…", ["inside parentheses", "inside quotes", "after LIMIT", "in a new database"], "( SELECT … )."),
  q("A CTE exists…", ["only for the query that defines it", "forever as a table", "until Python restarts", "in another file"], "It is a temporary name."),
  p(R`total = 0
for amount in [100, 300, 250]:
    total += amount
    print(total) if amount == 250 else None`, 650, "The running total: 100, 400, 650.")
],
"ml-first": [
  q("<code>model.predict(X)</code> returns…", ["the model's guesses", "the training data", "the score", "the weights"], "One guess per row."),
  q("Why set <code>random_state</code>?", ["to get the same split every run", "to make it random each run", "to speed up", "to add noise"], "Repeatable results."),
  q("A feature is…", ["an input column", "the answer", "a model", "an error"], "Features describe each example."),
  q("Learning from examples with known answers is called…", ["supervised learning", "unsupervised learning", "sorting", "deployment"], "The answers supervise."),
  p(R`y_true = [1, 0, 1, 1]
y_pred = [1, 0, 0, 1]
print(sum(a == b for a, b in zip(y_true, y_pred)))`, 3, "Three guesses match."),
  p(R`X = np.zeros((120, 2))
print(len(X) - int(len(X) * 0.25))`, 90, "120 − 30 = 90 rows to learn from.")
],
"ml-regression": [
  p(R`coef, intercept = 3, 10
print(coef * 5 + intercept)`, 25, "3 × 5 + 10."),
  p(R`truth = np.array([10, 20])
guess = np.array([13, 15])
print(int(np.abs(truth - guess).mean()))`, 4, "Misses 3 and 5, average 4."),
  q("The weight of a feature in linear regression tells…", ["how much the prediction changes per unit of that feature", "the number of rows", "the accuracy", "the test size"], "It is the slope."),
  q("RMSE differs from MAE because it…", ["punishes big misses more", "ignores big misses", "is always zero", "needs no truth"], "Squaring makes big misses heavy."),
  q("<code>X</code> for one feature must have shape…", ["(rows, 1)", "(1, rows)", "(rows,)", "(1, 1)"], "A table with one column."),
  q("A good first baseline for regression is…", ["always predict the average", "predict zero rows", "the largest value", "no model"], "Beat it, or the model adds nothing.")
],
"ml-classify": [
  p(R`tp, fp = 30, 10
print(tp / (tp + fp))`, 0.75, "Precision = 30 / 40."),
  p(R`tp, fn = 30, 30
print(tp / (tp + fn))`, 0.5, "Recall = 30 / 60."),
  q("A false positive is…", ["the model says yes, the truth is no", "the model says no, the truth is yes", "a correct yes", "a correct no"], "A false alarm."),
  q("Logistic regression is used for…", ["classification", "predicting a free number", "clustering", "sorting"], "It gives a class probability."),
  q("Lowering the probability threshold for “yes” usually…", ["raises recall and lowers precision", "raises both", "lowers recall", "changes nothing"], "More cases are caught, with more false alarms."),
  p(R`probs = [0.2, 0.7, 0.5, 0.9]
print(sum(p >= 0.5 for p in probs))`, 3, "0.7, 0.5 and 0.9 are called yes.")
],
"ml-trees": [
  q("<code>max_depth</code> limits…", ["how many questions in a row the tree may ask", "the number of trees", "the number of rows", "the test size"], "Depth is the length of a path."),
  q("Bad on both train and test is…", ["underfitting", "overfitting", "good", "leakage"], "The model is too simple."),
  q("A good way to reduce overfitting in a tree is…", ["limit its depth", "make it deeper", "test on the training data", "remove the test set"], "A simpler tree memorises less."),
  q("<code>n_estimators</code> in a random forest is…", ["the number of trees", "the depth", "the number of folds", "the number of classes"], "Each estimator is a tree."),
  p(R`votes = ["yes", "no", "yes", "yes", "no"]
print(votes.count("yes"))`, 3, "The majority is yes."),
  p(R`scores = [0.9, 0.7, 0.8]
print(round(sum(scores) / len(scores), 2))`, 0.8, "The cross-validation average.")
],
"ml-pipeline": [
  p(R`x = np.array([10.0, 20.0, 30.0])
z = (x - x.mean()) / x.std()
print(int(round(z.sum())))`, 0, "Scaled values are centred on 0."),
  q("Using information from the test set while training is called…", ["data leakage", "scaling", "pruning", "boosting"], "The score becomes too optimistic."),
  q("<code>best_params_</code> holds…", ["the winning settings of the search", "the test data", "the raw weights", "the error log"], "The best combination found."),
  q("Which model type needs scaling the most?", ["one based on distances, like k nearest neighbours", "a decision tree", "a lookup table", "none ever"], "Large columns dominate distances."),
  q("Deploying a model means…", ["making it available to answer new requests", "deleting it", "training it twice", "drawing it"], "It is put to use."),
  p(R`print(len([3, 5, 11]) * 5)`, 15, "3 settings × 5 folds = 15 trainings.")
],
"ml-curves": [
  p(R`degree = 3
print(degree + 1)`, 4, "Degree 3 gives the columns 1, x, x², x³."),
  q("A degree that is too high usually causes…", ["overfitting", "underfitting", "a faster model", "no change"], "The curve chases the noise."),
  q("A stronger penalty (bigger <code>alpha</code>) makes the coefficients…", ["smaller", "bigger", "random", "negative"], "The curve gets flatter."),
  q("Lasso differs from Ridge because it can…", ["set some coefficients to exactly zero", "add rows", "predict classes only", "skip the training"], "It removes columns."),
  q("Best way to choose the degree:", ["compare test or cross-validation scores", "pick the highest train score", "pick the biggest number", "ask a friend"], "Train score always rewards complexity."),
  q("Predicting outside the range of the data is called…", ["extrapolation", "interpolation", "pruning", "scaling"], "It is risky for curves.")
],
"ml-features": [
  p(R`ages = [20, 30, 40]
print(int(np.median(ages)))`, 30, "The median is the middle value."),
  p(R`cities = ["Haifa", "Eilat", "Haifa", "Tel Aviv"]
print(len(set(cities)))`, 3, "One-hot makes one column per different value."),
  q("<code>handle_unknown=\"ignore\"</code> means a new city gets…", ["all zeros instead of an error", "a random column", "deleted from the table", "the median"], "The model keeps working."),
  q("Which step belongs to numbers rather than words?", ["scaling", "one-hot encoding", "both", "neither"], "Words become 0 / 1 columns, numbers get scaled."),
  q("Why does the preparation live inside the pipeline?", ["it is learned from training data only and reused for new rows", "it is shorter", "pandas needs it", "it removes the model"], "No leakage, same steps later."),
  q("Median is often better than mean for filling gaps when…", ["there are extreme values", "the data is tiny", "all values are equal", "never"], "Extreme values pull the mean away.")
],
"ml-cluster": [
  p(R`points = np.array([2, 4, 9])
print(int(points.mean()))`, 5, "The centre is the average of its points."),
  p(R`centres = np.array([0, 10, 20])
print(int(np.argmin(np.abs(centres - 12))))`, 1, "12 is closest to 10, at position 1."),
  q("<code>km.labels_</code> gives…", ["the group of each point", "the names of the columns", "the test score", "the number k"], "One label per row."),
  q("Inertia as k grows…", ["keeps falling", "keeps rising", "stays fixed", "is random"], "More centres are always closer, so look for the elbow."),
  q("Before PCA you usually…", ["scale the columns", "delete half the rows", "add labels", "sort the data"], "Otherwise the largest unit dominates."),
  q("<code>explained_variance_ratio_</code> says…", ["how much variation each component keeps", "how many rows remain", "the accuracy", "the cluster count"], "A share between 0 and 1.")
],
"nn-neuron": [
  p(R`x = np.array([1, 2, 3])
w = np.array([2, 0, 1])
print(x @ w)`, 5, "2 + 0 + 3."),
  c(R`print(np.maximum(0, np.array([-1, 4])))`, ["[0 4]", "[-1  4]", "[1 4]", "4"], "ReLU turns −1 into 0."),
  p(R`print(1 / (1 + np.exp(0)))`, 0.5, "sigmoid(0)."),
  c(R`print((np.ones((5, 3)) @ np.ones((3, 2))).shape)`, ["(5, 2)", "(3, 3)", "(5, 3)", "(2, 5)"], "5 examples, 2 neurons."),
  q("The bias lets a neuron…", ["shift its threshold", "remove inputs", "sort outputs", "skip training"], "It moves the sum up or down."),
  q("Which activation gives values between 0 and 1?", ["sigmoid", "relu", "none", "sum"], "Sigmoid squashes to 0..1.")
],
"nn-learning": [
  p(R`w, rate, grad = 1.0, 0.5, -4.0
print(w - rate * grad)`, 3, "1 − 0.5 × (−4) = 3."),
  p(R`guess = np.array([2.0, 5.0])
truth = np.array([4.0, 5.0])
print(((guess - truth) ** 2).mean())`, 2, "(4 + 0) / 2."),
  p(R`w = 8.0
for step in range(3):
    w = w / 2
print(w)`, 1, "8 → 4 → 2 → 1: each step moves closer to 0."),
  q("A gradient of 0 means…", ["the slope is flat there", "the loss is 0", "the weight is 0", "training failed"], "No direction goes down."),
  q("The loss function measures…", ["how wrong the predictions are", "how fast the code is", "the number of layers", "the data size"], "Lower is better."),
  q("A very small learning rate makes training…", ["slow", "explode", "instant", "random"], "Tiny steps need many repeats.")
],
"nn-train": [
  p(R`print(int(True) ^ int(False))`, 1, "XOR of 1 and 0 is 1."),
  p(R`print(2 * 4 + 4 + 4 * 1 + 1)`, 17, "A 2-4-1 network: 8 + 4 weights and biases, then 4 + 1."),
  p(R`examples, batch, epochs = 200, 50, 3
print(examples // batch * epochs)`, 12, "4 steps per epoch, 3 epochs."),
  q("<code>opt.zero_grad()</code> is needed because PyTorch…", ["adds new gradients to the old ones", "deletes the weights", "runs only once", "needs an empty model"], "Gradients accumulate unless cleared."),
  q("Which network type is typical for images?", ["convolutional", "k-means", "linear regression", "decision list"], "It looks at small patches."),
  q("Transformers are built around…", ["attention", "bar charts", "SQL joins", "random forests"], "Attention weighs which parts matter.")
],
"pa-metrics": [
  p(R`ev = pd.DataFrame({"user": ["a", "b", "a", "a"]})
print(ev["user"].nunique())`, 2, "Two different users."),
  p(R`revenue, payers = 600, 20
print(revenue / payers)`, 30, "ARPPU = revenue ÷ paying users."),
  p(R`steps = [1000, 400, 100]
print(steps[2] / steps[1])`, 0.25, "A quarter of cart users paid."),
  q("MAU stands for…", ["monthly active users", "maximum app usage", "mean average units", "monthly added updates"], "Different users in a month."),
  q("An event log usually stores…", ["who did what and when", "only totals", "only revenue", "the source code"], "Metrics are built from it."),
  q("A metric that only ever grows, like total sign-ups, is…", ["often a vanity metric", "the best health signal", "a funnel", "a cohort"], "It cannot show that things got worse.")
],
"pa-cohorts": [
  p(R`start, still = 250, 100
print(still / start)`, 0.4, "Retention = 100 / 250."),
  p(R`act = pd.DataFrame({"user": ["a", "a", "b"], "month": [2, 5, 3]})
print(act.groupby("user")["month"].transform("min").tolist()[1])`, 2, "User a's first month is 2."),
  p(R`print(7 - 4)`, 3, "A user who joined in month 4 has age 3 in month 7."),
  q("An empty cell in a retention table usually means…", ["that month has not happened yet", "everyone left", "an error", "zero revenue"], "Recent cohorts are young."),
  q("Reading across one row shows…", ["how one cohort fades over time", "different cohorts at one age", "revenue per user", "the funnel"], "A row is one cohort."),
  q("<code>pivot_table</code> turns the data into…", ["a grid of cohort by age", "a sorted list", "a chart file", "a database"], "Rows and columns by your keys.")
],
"pa-abtest": [
  p(R`print(90 / 1000)`, 0.09, "Conversion of the group."),
  p(R`a, b = 10, 12
print((b - a) / a)`, 0.2, "A relative lift of 20%."),
  q("Before an A/B test you should decide…", ["the metric and the sample size", "which version must win", "to stop when it looks good", "nothing"], "Fixed rules prevent fooling yourself."),
  q("A p-value of 0.01 with a lift of 0.01% means…", ["probably real but maybe too small to matter", "a huge win", "no effect for sure", "a broken test"], "Significant is not the same as important."),
  q("Testing 20 colours at once without care will…", ["likely produce a lucky winner", "remove chance", "halve the p-value", "need no users"], "Many tries, many chances to be fooled."),
  q("Running the test over whole weeks helps because…", ["weekdays and weekends differ", "weeks are random", "it lowers the sample", "it hides results"], "Both groups see a full cycle.")
]
};
})();
