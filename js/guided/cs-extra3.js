// Third batch of own-wording screens: signed numbers, rates, graph shifts, Bayes, SQL, ML, neural nets, algorithms, advanced Python.
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, route, example, tol) => G.num(q, answer, explain, hint, tol, route, example);
function add(id, steps) { if (window.GUIDED && Array.isArray(GUIDED[id])) GUIDED[id].push.apply(GUIDED[id], steps); }

// ----- Math -----
add("arithmetic", [
  { t: R`<p><b>Why the sign rules work.</b> Think of "times negative" as "flip direction". Flip once → negative. Flip twice → back to positive. So $(-4)\times(-5) = +20$.</p>`,
    ask: N("What is (−3) × 4 × (−2)?", 24, "(−3)×4 = −12; then −12 × (−2) = +24.", "Two negatives cancel.", ["Multiply the first two: −12.", "Times −2 flips the sign: 24."], R`(−5) × (−2) = 10.`) },
  { t: R`<p><b>Dividing signed numbers.</b> Same signs give a positive result; different signs give a negative one. Dividing by zero is not allowed.</p>`,
    ask: N("What is (−12) ÷ 3?", -4, "Different signs → negative: −4.", "Divide the sizes, then pick the sign.", ["12 ÷ 3 = 4.", "Signs differ → −4."], R`(−18) ÷ (−6) = 3.`) }
]);
add("fractions-percent", [
  { t: R`<p><b>Dividing fractions</b> means multiplying by the flipped second fraction: $\frac23 \div \frac49 = \frac23\cdot\frac94 = \frac{18}{12} = \frac32$.</p>`,
    ask: N("What is (2/3) ÷ (4/9) as a decimal?", 1.5, "2/3 × 9/4 = 3/2 = 1.5.", "Flip the second fraction and multiply.", ["2/3 × 9/4 = 18/12.", "18/12 = 1.5."], R`(1/2) ÷ (1/4) = 2.`) },
  { t: R`<p><b>Fractions as decimals.</b> Divide top by bottom. Some stop ($3/8 = 0.375$), some repeat forever ($1/3 = 0.333\ldots$).</p>`,
    ask: N("Write 3/8 as a decimal.", 0.375, "3 ÷ 8 = 0.375.", "Divide 3 by 8.", ["3 ÷ 8 = 0.375."], R`1/4 = 0.25.`) },
  { t: R`<p><b>Rates and unit rates.</b> A rate compares two different quantities. Divide to get the amount for <i>one</i> unit: 150 km in 3 hours is 50 km per hour.</p>`,
    ask: N("A car goes 150 km in 3 hours. What is its speed in km per hour?", 50, "150 ÷ 3 = 50.", "Divide distance by time.", ["Unit rate = total ÷ units."], R`90 shekel for 6 items → 15 each.`) },
  { t: R`<p><b>Proportions.</b> Two ratios that are equal: $\frac34 = \frac{x}{20}$. Scale the bottom by 5, so scale the top by 5 too.</p>`,
    ask: N("If 3/4 = x/20, what is x?", 15, "20 is 4 × 5, so x = 3 × 5 = 15.", "Find the scaling factor first.", ["20 ÷ 4 = 5.", "3 × 5 = 15."], R`2/5 = x/15 → x = 6.`) },
  { t: R`<p><b>Comparing deals.</b> Convert both to the price of one item. 12 for 3 shekel is 0.25 each; 20 for 4 shekel is 0.20 each.</p>`,
    ask: C("Which is the cheaper deal per item: 12 for 3 shekel, or 20 for 4 shekel?", ["12 for 3", "20 for 4", "They are equal", "Cannot tell"], 1, "0.20 < 0.25 per item.", null, ["3/12 = 0.25.", "4/20 = 0.20."], R`6 for 3 shekel is 0.50 each.`) }
]);
add("graphing-functions", [
  { t: R`<p><b>Vertical shifts.</b> Adding a number outside the function moves the whole graph up: $y = x^2 + 3$ is $y = x^2$ lifted by 3. Its lowest point is at $y = 3$.</p>`,
    ask: N("What is the lowest value of y = x² + 3?", 3, "x² is at least 0, so y ≥ 3.", "When is x² smallest?", ["Smallest x² is 0.", "y = 0 + 3."], R`y = x² − 2 has minimum −2.`) },
  { t: R`<p><b>Horizontal shifts.</b> Changing the input slides the graph sideways, and it feels backwards: $y = (x-2)^2$ moves <i>right</i> by 2, because you need $x = 2$ to make the inside zero.</p>`,
    ask: N("At which x is the lowest point of y = (x − 2)²?", 2, "The inside is 0 when x = 2.", "Make the bracket zero.", ["x − 2 = 0."], R`y = (x + 3)² has its low point at x = −3.`) },
  { t: R`<p><b>Stretching and reflecting.</b> A number outside multiplies the heights: $y = 2x^2$ is twice as tall as $y = x^2$. A minus sign flips the graph upside down: $y = -x^2$ opens downward.</p>`,
    ask: N("What is y = 2x² when x = 3?", 18, "2 × 9 = 18.", "Square first, then double.", ["3² = 9.", "2 × 9 = 18."], R`y = −x² at x = 2 is −4.`) },
  { t: R`<p><b>Inside the parabola.</b> In $y = ax^2 + bx + c$: <b>a</b> sets the opening (up if positive) and width, <b>c</b> is where it crosses the y-axis, and the vertex sits at $x = -b/(2a)$.</p>`,
    ask: N("For y = x² − 4x + 5, at which x is the vertex?", 2, "−b/(2a) = 4/2 = 2.", "Use −b / (2a).", ["a = 1, b = −4.", "−(−4)/2 = 2."], R`y = x² + 6x → vertex at x = −3.`) }
]);
add("functions-basics", [
  { t: R`<p><b>Slope = rate of change.</b> Rise over run between two points: $\frac{y_2 - y_1}{x_2 - x_1}$. A steeper line means a faster change.</p>`,
    ask: N("What is the slope of the line through (1, 2) and (3, 8)?", 3, "(8−2)/(3−1) = 3.", "Rise ÷ run.", ["Rise 6.", "Run 2.", "6 ÷ 2 = 3."], R`(0,1) to (4,9) → 2.`) }
]);
add("correlation", [
  { t: R`<p><b>Correlation is not causation.</b> Ice-cream sales and sunburns both rise in summer, yet ice cream does not burn skin. A third factor (hot sunny weather) drives both: a <i>lurking variable</i>.</p>`,
    ask: C("Ice-cream sales and drownings rise together. The best explanation is…", ["Ice cream causes drowning", "Hot weather affects both", "Drowning raises sales", "Pure chance, always"], 1, "A shared cause (summer heat) explains both.", null, ["Look for a third factor."], R`Shoe size and reading level (both grow with age).`) }
]);
add("linear-regression", [
  { t: R`<p><b>Residuals.</b> A residual is the actual value minus the line's prediction. A good line leaves small residuals that are spread randomly around 0.</p>`,
    ask: N("Actual score 10, the line predicted 8. How far off is the line (actual minus predicted)?", 2, "10 − 8 = 2.", "Actual minus predicted.", ["10 − 8."], R`Actual 5, predicted 7 → −2.`) },
  { t: R`<p><b>Reading the slope.</b> If the line is $\text{score} = 5\cdot\text{hours} + 40$, each extra hour of study is linked to 5 more points.</p>`,
    ask: N("Using score = 5·hours + 40, how many more points for 3 extra hours?", 15, "3 × 5 = 15.", "Multiply the slope by 3.", ["Slope is 5 per hour."], R`Slope 2.5 per hour, 4 hours → 10.`) }
]);
add("sampling", [
  { t: R`<p><b>Simulation.</b> To estimate a chance you cannot compute, repeat a random experiment many times and count. With 1000 simulated fair-coin flips you expect roughly 500 heads; the more flips, the closer the share gets to 0.5.</p>`,
    ask: C("You simulate a coin 10 times, then 10,000 times. Which estimate of P(heads) is usually closer to 0.5?", ["The 10-flip one", "The 10,000-flip one", "Both equally", "Neither"], 1, "Bigger samples vary less.", null, ["Law of large numbers."], R`Same for dice.`) }
]);
add("descriptive-statistics", [
  { t: R`<p><b>Shifting and scaling data.</b> Adding a constant moves the mean by that constant but leaves the spread unchanged. Multiplying by a constant scales both mean and spread.</p>`,
    ask: N("Scores 4, 6, 8 have mean 6. Everyone gets +5. New mean?", 11, "6 + 5 = 11.", "Shift the mean too.", ["Mean moves with the shift."], R`Doubling all scores doubles the mean.`) }
]);
add("bayes", [
  { t: R`<p><b>Bayes with an imagined crowd.</b> Picture 1000 people. If 1% have a condition, that is 10 people. A test that finds 90% of them flags 9 sick people. Of the 990 healthy ones, a 5% false alarm rate flags about 50 more.</p>`,
    ask: N("Of 1000 people, 1% are sick. How many are sick?", 10, "1% of 1000 = 10.", "Take 1 percent.", ["1000 × 0.01."], R`2% of 500 → 10.`) },
  { t: R`<p>Among everyone who tests positive, 9 are truly sick and about 50 are not. So the chance of being sick after a positive test is only $9/59 \approx 0.15$. A low starting rate (prior) pulls the answer down.</p>`,
    ask: N("9 sick and 50 healthy people test positive. What share of positives are truly sick? (2 decimals)", 0.15, "9 / 59 ≈ 0.15.", "True positives ÷ all positives.", ["9 + 50 = 59.", "9/59 ≈ 0.15."], R`If 30 sick and 10 healthy test positive → 0.75.`, 0.01) },
  { t: R`<p><b>Probability as belief.</b> Numbers close to 0 mean "very unlikely", around 0.5 "toss-up", close to 1 "almost certain". New evidence moves the number up or down.</p>`,
    ask: C("Which probability best fits 'almost certain'?", ["0.03", "0.50", "0.97", "1.5"], 2, "0.97 is near 1; 1.5 is not valid.", null, ["Probabilities stay between 0 and 1."], R`'Very unlikely' → 0.03.`) }
]);
add("matrices", [
  { t: R`<p><b>Matrix times vector.</b> Each output entry is a row dotted with the vector. $\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix} = \begin{bmatrix}3\\7\end{bmatrix}$.</p>`,
    ask: N("What is the first entry of [[1,2],[3,4]] times [1,1]?", 3, "1·1 + 2·1 = 3.", "First row dotted with the vector.", ["Row 1 = [1, 2]."], R`Second entry is 7.`) }
]);
add("dot-product", [
  { t: R`<p><b>Cosine similarity</b> compares directions: dot product divided by the two lengths. 1 means same direction, 0 means perpendicular, −1 means opposite. Recommendation systems use it to find similar items.</p>`,
    ask: N("What is the cosine similarity of [1, 0] and [0, 1]?", 0, "Dot product is 0.", "Compute the dot product.", ["1·0 + 0·1 = 0."], R`[1,1] and [2,2] → 1.`) }
]);
add("sums-averages", [
  { t: R`<p><b>Moving average.</b> Smooth a series by averaging each window of neighbours. For 2, 4, 6 with window 3 the average is 4. <b>Interpolation</b> guesses a missing value by joining its neighbours with a straight line.</p>`,
    ask: N("Points (0, 10) and (10, 30). What is the interpolated value at x = 5?", 20, "Halfway between 10 and 30.", "x = 5 is the midpoint.", ["Midpoint of 10 and 30 = 20."], R`(0,0) and (4,8) at x=1 → 2.`) }
]);

// ----- SQL -----
add("sql-join", [
  { t: R`<p>An <b>INNER JOIN</b> keeps only rows with a match on both sides. A <b>LEFT JOIN</b> keeps every row from the left table and fills the missing side with NULL.</p><p>Customers: 1, 2, 3. Orders belong to customers 1, 1 and 3.</p>`,
    ask: N("How many rows does an INNER JOIN of customers and orders return?", 3, "Three orders match (1, 1, 3).", "Count matching orders.", ["Customer 1 has two orders.", "Customer 3 has one."], R`If every customer had one order → as many rows as customers.`) },
  { t: R`<p>Same tables, but now a LEFT JOIN from customers to orders.</p>`,
    ask: N("How many rows does the LEFT JOIN return?", 4, "3 matched orders + customer 2 with NULL.", "Add the unmatched customer.", ["Inner join: 3 rows.", "Customer 2 has none, but is kept: +1."], R`LEFT JOIN never has fewer rows than the left table.`) }
]);
add("sql-group", [
  { t: R`<p><code>GROUP BY</code> collapses rows into one row per group so you can count or average. <code>HAVING</code> filters groups after grouping; <code>WHERE</code> filters rows before.</p>`,
    ask: C("Which clause filters groups, such as 'only cities with more than 10 orders'?", ["WHERE", "HAVING", "ORDER BY", "LIMIT"], 1, "HAVING works on grouped results.", null, ["After GROUP BY."], R`WHERE price > 5 is for single rows.`) }
]);
add("sql-more", [
  { t: R`<p><code>CASE WHEN</code> adds if/else logic to a query; <code>COALESCE(x, 0)</code> swaps NULL for 0; <code>LIMIT 3</code> returns at most 3 rows.</p>`,
    ask: N("What does COALESCE(NULL, 0) return?", 0, "NULL is replaced by the fallback 0.", "It returns the first non-NULL value.", ["First argument is NULL.", "Next is 0."], R`COALESCE(NULL, 7) → 7.`) }
]);

// ----- Machine learning -----
add("ml-first", [
  { t: R`<p><b>Supervised learning</b> learns from examples that include the right answer. The inputs are <i>features</i>; the answer to predict is the <i>label</i> (target). Without labels, we talk about unsupervised learning (finding groups or patterns).</p>`,
    ask: C("Predicting house price from size and rooms: what is the label?", ["Size", "Rooms", "Price", "The row number"], 2, "The label is what we predict: the price.", null, ["Features go in; label comes out."], R`Spam or not spam: the label is the spam flag.`) }
]);
add("ml-trees", [
  { t: R`<p><b>Ensembles</b> combine many weak models. A <i>random forest</i> trains many trees on random parts of the data and lets them vote. <i>Gradient boosting</i> (XGBoost, LightGBM) builds trees one after another, each fixing the mistakes of the previous ones.</p>`,
    ask: C("Three trees vote A, A, B. What does the forest predict?", ["A", "B", "Tie", "Nothing"], 0, "Majority vote: A.", null, ["Two against one."], R`5 votes: 3 B, 2 A → B.`) },
  { t: R`<p>In boosting, each new tree focuses on the examples the earlier trees got wrong.</p>`,
    ask: C("What is the main idea of gradient boosting?", ["Trees are trained independently and averaged", "Each tree corrects the errors of the previous ones", "One very deep tree", "Randomly delete features"], 1, "Boosting is sequential error-fixing.", null, ["Compare with the forest."], R`Forest = parallel, boosting = sequential.`) }
]);
add("ml-classify", [
  { t: R`<p><b>Precision</b> = of the items flagged positive, how many truly are? $TP/(TP+FP)$. <b>Recall</b> = of the truly positive items, how many did we find? $TP/(TP+FN)$.</p>`,
    ask: N("8 true positives and 2 false positives. What is the precision?", 0.8, "8 / (8+2) = 0.8.", "TP ÷ (TP + FP).", ["8 + 2 = 10.", "8/10 = 0.8."], R`TP=6, FP=6 → 0.5.`) },
  { t: R`<p>Same model: it missed 8 truly positive items (false negatives).</p>`,
    ask: N("With 8 true positives and 8 false negatives, what is the recall?", 0.5, "8 / (8+8) = 0.5.", "TP ÷ (TP + FN).", ["8 + 8 = 16."], R`TP=9, FN=1 → 0.9.`) },
  { t: R`<p><b>Unbalanced data.</b> If only 1% of cases are positive, a model that always says "negative" is 99% accurate yet useless. Look at precision, recall or F1, and consider re-weighting or resampling.</p>`,
    ask: C("Only 1% of transactions are fraud. A model that always says 'not fraud' has accuracy…", ["1%", "50%", "99%", "0%"], 2, "It is right on 99% of cases, and catches no fraud.", null, ["Accuracy hides the problem."], R`Use recall to see missed fraud.`) }
]);
add("ml-curves", [
  { t: R`<p><b>Cross-validation.</b> Split the data in k parts; train on k−1 and test on the remaining one; repeat so each part is the test set once. The average score is more trustworthy than one split. <b>Hyperparameter tuning</b> tries different settings (like tree depth) and keeps the best by validation score.</p>`,
    ask: N("In 5-fold cross-validation, how many times is the model trained?", 5, "Once per fold.", "One training per fold.", ["k folds → k trainings."], R`10-fold → 10 trainings.`) }
]);
add("ml-cluster", [
  { t: R`<p><b>K-means.</b> (1) Pick k centres. (2) Give each point to its nearest centre. (3) Move each centre to the mean of its points. Repeat until nothing moves.</p>`,
    ask: N("Points 4, 6 and 8 form one cluster. Where does its centre move?", 6, "Mean of 4, 6, 8 = 6.", "Average the points.", ["4 + 6 + 8 = 18.", "18 / 3 = 6."], R`Points 2 and 4 → centre 3.`) },
  { t: R`<p><b>Other clustering styles.</b> Hierarchical clustering merges the closest groups step by step (shown as a dendrogram). DBSCAN groups dense regions and labels lonely points as noise, so you need not choose k.</p>`,
    ask: C("Which method can mark isolated points as noise?", ["K-means", "DBSCAN", "Linear regression", "Naive sum"], 1, "DBSCAN treats low-density points as noise.", null, ["Density-based."], R`K-means forces every point into a cluster.`) }
]);
add("ml-features", [
  { t: R`<p><b>Scaling.</b> Standardising gives $z = (x - \text{mean})/\text{sd}$: how many standard deviations a value is from average. <b>One-hot encoding</b> turns a category into 0/1 columns, one per category.</p>`,
    ask: N("Mean 60, SD 5. What is z for x = 70?", 2, "(70 − 60)/5 = 2.", "Subtract the mean, divide by SD.", ["70 − 60 = 10.", "10 / 5 = 2."], R`x = 55 → z = −1.`) },
  { t: R`<p><b>Dimensionality reduction</b> (PCA) replaces many correlated columns with a few new ones that keep most of the variation.</p>`,
    ask: C("PCA keeps the directions that have…", ["The most variance", "The least variance", "Only integers", "The most missing values"], 0, "Top components carry the most spread.", null, ["Variance = information."], R`Keep enough components for ~90% variance.`) }
]);
add("ml-regression", [
  { t: R`<p><b>Regularisation</b> adds a penalty on big coefficients, which discourages a model from memorising noise. Larger penalty → smaller coefficients → simpler model.</p>`,
    ask: C("A stronger regularisation penalty tends to make coefficients…", ["Larger", "Smaller", "Negative", "Unchanged"], 1, "The penalty shrinks them.", null, ["Penalty on size."], R`Too strong → underfitting.`) }
]);
add("ml-pipeline", [
  { t: R`<p><b>Avoid leakage.</b> Fit the scaler or imputer on the training data only, then apply it to the test data. Splitting 500 rows 80/20 gives 400 for training and 100 for testing.</p>`,
    ask: N("A 500-row dataset is split 80% train / 20% test. How many test rows?", 100, "20% of 500 = 100.", "Take 20%.", ["500 × 0.2."], R`1000 rows, 30% test → 300.`) }
]);

// ----- Neural networks -----
add("nn-neuron", [
  { t: R`<p>A neuron computes a weighted sum plus a bias, then applies an activation: $a = f(w\cdot x + b)$. ReLU keeps positive values and turns negatives into 0.</p>`,
    ask: N("Weights [2, 1], inputs [3, 4], bias −2. What is w·x + b?", 8, "6 + 4 − 2 = 8.", "Multiply pairs, add, add bias.", ["2·3 = 6, 1·4 = 4.", "10 − 2 = 8."], R`Weights [1,1], inputs [2,3], bias 0 → 5.`) },
  { t: R`<p>Activations add curves; without them stacked layers collapse into one straight-line model.</p>`,
    ask: N("What is ReLU(−3)?", 0, "Negative inputs become 0.", "ReLU(x) = max(0, x).", ["max(0, −3) = 0."], R`ReLU(5) = 5.`) }
]);
add("nn-learning", [
  { t: R`<p><b>Backpropagation</b> uses the chain rule to send the error backwards through the layers, telling every weight how it should change.</p>`,
    ask: C("Which maths tool powers backpropagation?", ["The chain rule", "Matrix inverse", "Sorting", "Prime factors"], 0, "Derivatives of compositions → chain rule.", null, ["Layers are nested functions."], R`Gradient descent then updates the weights.`) }
]);
add("nn-train", [
  { t: R`<p><b>Batches and epochs.</b> An epoch is one full pass over the training data. With batches, each pass is split into several update steps.</p>`,
    ask: N("1000 samples, batch size 100. How many update steps per epoch?", 10, "1000 / 100 = 10.", "Divide samples by batch size.", ["1000 ÷ 100."], R`500 samples, batch 50 → 10.`) },
  { t: R`<p><b>Sequences.</b> Recurrent networks (RNN, LSTM, GRU) carry a memory from step to step, which suits time series. Feed a window of past values and predict the next one.</p>`,
    ask: C("Why use an RNN for time series?", ["It keeps information from earlier steps", "It sorts the data", "It removes all noise", "It needs no training"], 0, "The hidden state remembers the past.", null, ["Think memory."], R`Window of 7 days → predict day 8.`) }
]);

// ----- Algorithms -----
add("algo-bigo", [
  { t: R`<p>Two nested loops over n items do about $n^2$ steps. For n = 10 that is 100.</p>`,
    ask: N("A loop inside a loop, each running 10 times. How many inner steps?", 100, "10 × 10.", "Multiply the loop sizes.", ["Outer 10 × inner 10."], R`n = 20 → 400.`) }
]);
add("algo-search", [
  { t: R`<p><b>Binary search</b> halves the search area each step on sorted data. <b>Two pointers</b>: one at each end of a sorted list; if the sum is too big move the right pointer left, too small move the left pointer right.</p>`,
    ask: N("How many halvings take 16 sorted items down to 1?", 4, "16 → 8 → 4 → 2 → 1.", "Keep halving.", ["16/2 = 8, then 4, then 2, then 1."], R`8 items need 3.`) },
  { t: R`<p>List [1, 3, 5, 8], target 9. Pointers at 1 and 8.</p>`,
    ask: N("What is the sum of the values at the two end pointers, 1 and 8?", 9, "1 + 8 = 9: a match.", "Add the ends.", ["1 + 8."], R`Target 6 in [1,3,5,8]: 1+8=9 too big, move right pointer.`) }
]);
add("algo-sort", [
  { t: R`<p>Simple sorts (bubble, insertion) take about $n^2$ steps; merge sort and Python's built-in <code>sorted</code> take about $n \log n$, which is far faster on big data.</p>`,
    ask: C("Which is faster on large lists?", ["Bubble sort O(n²)", "Merge sort O(n log n)", "Equal", "Depends on the colour"], 1, "n log n grows slower than n².", null, ["Compare growth."], R`1,000,000 items: n² is a trillion steps.`) }
]);
add("algo-hashing", [
  { t: R`<p>A dict or set uses hashing to find a key in about one step on average, no matter how big it is. Sets drop duplicates automatically.</p>`,
    ask: N("How many items are in set([1, 1, 2, 2, 3])?", 3, "Unique values: 1, 2, 3.", "Remove repeats.", ["Three different numbers."], R`len(set('hello')) = 4.`) }
]);
add("algo-stack-queue", [
  { t: R`<p>A <b>stack</b> is last-in, first-out (like a pile of plates). A <b>queue</b> is first-in, first-out (like a line).</p>`,
    ask: N("Push 1, 2, 3 on a stack, then pop once. What comes out?", 3, "The last item in leaves first.", "LIFO.", ["Top of stack is 3."], R`Queue 1,2,3: first out is 1.`) }
]);
add("algo-linked-list", [
  { t: R`<p>A linked list stores nodes that point to the next node. Adding at the front is quick (just re-point the head). Finding the n-th item means walking from the head.</p>`,
    ask: C("Without a tail pointer, adding at the END of a singly linked list takes…", ["O(1)", "O(n)", "O(log n)", "O(n²)"], 1, "You must walk to the last node.", null, ["Walk the chain."], R`Adding at the front is O(1).`) }
]);
add("algo-trees", [
  { t: R`<p>A full binary tree with 3 levels has 1 + 2 + 4 = 7 nodes. Each level doubles.</p>`,
    ask: N("How many nodes in a full binary tree with 3 levels?", 7, "1 + 2 + 4.", "Add the levels.", ["Level sizes: 1, 2, 4."], R`4 levels → 15.`) }
]);
add("algo-graphs", [
  { t: R`<p>A graph is nodes plus edges. <b>Breadth-first search</b> explores neighbours level by level, so in an unweighted graph it finds the path with the fewest edges.</p>`,
    ask: C("Which search finds the fewest-edge path in an unweighted graph?", ["Breadth-first", "Alphabetical", "Random walk", "Bubble sort"], 0, "BFS expands in layers.", null, ["Layer by layer."], R`Depth-first goes deep first.`) }
]);
add("algo-recursion", [
  { t: R`<p>A recursive function calls itself on a smaller problem and needs a stopping case: <code>fact(n) = n * fact(n-1)</code> with <code>fact(1) = 1</code>.</p>`,
    ask: N("What is fact(4)?", 24, "4 × 3 × 2 × 1 = 24.", "Multiply down to 1.", ["4·3 = 12.", "12·2 = 24."], R`fact(5) = 120.`) }
]);

// ----- Advanced Python -----
add("py-closures", [
  { t: R`<p>A <b>closure</b> is an inner function that remembers variables of the outer function.</p><pre><code>def make_adder(n):
    def add(x):
        return x + n
    return add
print(make_adder(3)(4))</code></pre>`,
    ask: N("What is make_adder(3)(4)?", 7, "The inner function remembers n = 3.", "4 + 3.", ["n = 3 is stored.", "x = 4."], R`make_adder(10)(1) = 11.`) }
]);
add("py-iterators", [
  { t: R`<p><code>iter()</code> makes an iterator and <code>next()</code> hands out one value at a time. For waiting-heavy work (network calls) <code>async</code>/<code>await</code> lets the program do other things while it waits.</p>`,
    ask: N("What is next(iter([5, 6]))?", 5, "The first item.", "next gives the first value.", ["First call returns the first item."], R`Second call returns 6.`) }
]);
add("py-lambda", [
  { t: R`<p><b>Higher-order functions</b> take other functions: <code>map(f, items)</code> applies f to each item, <code>filter(f, items)</code> keeps the ones where f is True.</p>`,
    ask: N("How many numbers does list(filter(lambda x: x % 2 == 0, range(1, 7))) contain?", 3, "Evens: 2, 4, 6.", "Which of 1..6 are even?", ["range(1,7) = 1..6."], R`sum(map(lambda x: x*2, [1,2,3])) = 12.`) }
]);
add("py-func-args", [
  { t: R`<p><code>*args</code> collects extra positional arguments into a tuple: <code>def total(*nums): return sum(nums)</code>.</p>`,
    ask: N("What does total(1, 2, 3) return when total(*nums) returns sum(nums)?", 6, "1 + 2 + 3.", "Add all arguments.", ["nums = (1, 2, 3)."], R`total() returns 0.`) }
]);
add("py-oop-more", [
  { t: R`<p><b>Data model.</b> Special "dunder" methods let your class behave like built-ins: <code>__len__</code> powers <code>len(obj)</code>, <code>__str__</code> powers <code>print(obj)</code>. <code>@dataclass</code> writes <code>__init__</code> and <code>__repr__</code> for you.</p>`,
    ask: C("Which method makes len(my_object) work?", ["__len__", "__init__", "__str__", "__add__"], 0, "len() calls __len__.", null, ["Name matches the function."], R`__add__ powers +.`) },
  { t: R`<p><b>Design patterns</b> are reusable solutions. A <i>factory</i> function builds the right kind of object for you; a <i>decorator</i> wraps behaviour around a function; an <i>observer</i> lets objects subscribe to events.</p>`,
    ask: C("A function that creates and returns the right kind of object is a…", ["Factory", "Loop", "Module", "Comment"], 0, "That is the factory idea.", null, ["It manufactures objects."], R`Singleton: only one instance.`) }
]);
add("py-with", [
  { t: R`<p><code>with</code> uses a context manager, which sets something up and always cleans up afterwards, even after an error. It is the safe way to handle files, locks and connections.</p>`,
    ask: C("Why use 'with open(...) as f'?", ["It closes the file automatically", "It makes the file bigger", "It is the only way to read", "It hides errors"], 0, "Cleanup is guaranteed.", null, ["Think resources."], R`Same for database connections.`) }
]);
add("py-imports", [
  { t: R`<p>A <b>module</b> is one <code>.py</code> file; a <b>package</b> is a folder of modules. Splitting code into modules keeps each file focused and reusable. Clean code means clear names, short functions and one job per function.</p>`,
    ask: C("A package is…", ["A folder of related modules", "A single variable", "A type of loop", "A comment"], 0, "Folders group modules.", null, ["Think folder."], R`import package.module.`) }
]);
add("py-regex", [
  { t: R`<p><b>Capture groups.</b> Parentheses pick out parts of a match: <code>re.search(r"(\d+)-(\d+)", "10-20").group(2)</code> returns <code>'20'</code>. The flag <code>re.IGNORECASE</code> ignores capital letters.</p>`,
    ask: N("Which number is group(2) when searching '10-20' with the pattern (digits)-(digits)?", 20, "Group 2 is the second bracket: 20.", "Count the brackets.", ["Group 1 = 10.", "Group 2 = 20."], R`group(1) is 10.`) }
]);
add("py-json-csv", [
  { t: R`<p><b>HTTP requests.</b> <code>requests.get(url)</code> returns a response; <code>.status_code</code> tells whether it worked and <code>.json()</code> turns the body into Python data. Protected APIs expect a header <code>Authorization: Bearer &lt;token&gt;</code>. A JWT token has 3 parts separated by dots: header, payload, signature.</p>`,
    ask: N("How many dot-separated parts does a JWT have?", 3, "Header, payload, signature.", "Count the names.", ["header.payload.signature."], R`A JWT is NOT encrypted by default, only signed.`) }
]);
add("pd-read-csv", [
  { t: R`<p>After loading, check missing values with <code>df.isna().sum()</code>: it counts the gaps per column.</p>`,
    ask: C("Which line counts missing values per column?", ["df.isna().sum()", "df.sum().isna", "df.count_missing", "len(df.nan)"], 0, "isna gives True/False; sum counts the Trues.", null, ["Boolean sums."], R`df.isna().sum().sum() for the total.`) }
]);
add("pd-clean", [
  { t: R`<p><code>df.drop_duplicates()</code> removes repeated rows, keeping the first.</p>`,
    ask: N("A column has values 1, 1, 2. How many rows remain after drop_duplicates()?", 2, "The repeated 1 is removed.", "Count unique rows.", ["Two distinct rows."], R`1, 1, 1 → 1.`) }
]);
add("pd-text-dates", [
  { t: R`<p><code>pd.to_datetime(col)</code> turns text such as "2026-01-15" into real dates, letting you use <code>.dt.month</code> or sort in time order.</p>`,
    ask: N("What is the month number of 2026-03-15?", 3, "The middle part: 03.", "Year-month-day.", ["2026-03-15."], R`2026-11-02 → 11.`) }
]);
add("pd-merge", [
  { t: R`<p>With <code>how="left"</code> a merge keeps every row of the left table, like a SQL LEFT JOIN.</p>`,
    ask: N("Left table ids 1,2,3; right table ids 2,3,4. Rows after merge(how='left')?", 3, "All 3 left rows remain.", "Left rows are always kept.", ["Right-only id 4 is dropped."], R`how='outer' would give 4.`) }
]);
add("viz-first", [
  { t: R`<p><b>Choosing a chart.</b> Trend over time → line. Compare categories → bar. Distribution of one number → histogram. Relationship of two numbers → scatter.</p>`,
    ask: C("Which chart best shows sales per month over a year?", ["Line chart", "Pie of one slice", "Scatter of unrelated data", "Table of text"], 0, "Time on the x-axis → line.", null, ["Trend over time."], R`Bars for sales per country.`) }
]);
add("viz-seaborn", [
  { t: R`<p>A <b>heatmap</b> of the correlation table shows which columns move together using colour: strong positive and strong negative stand out at once.</p>`,
    ask: C("A correlation heatmap is best for…", ["Seeing which columns are related", "Showing exact text", "Sorting rows", "Loading files"], 0, "Colour encodes r.", null, ["Many pairs at once."], R`<code>sns.heatmap(df.corr())</code>`) }
]);
})();
