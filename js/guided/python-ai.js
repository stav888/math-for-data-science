// Generated lesson content (Python track: models, NLP and generative AI).
(function () {
const data = {
 "ml-knn": [
  [
   "",
   "Q",
   "How far is (3, 4) from (0, 0)?",
   5,
   null,
   "The square root of 9 + 16 is 5.",
   [
    "Differences: 3 and 4.",
    "Square them: \\(3^2 + 4^2 = 25\\)",
    "Take the root: \\(\\sqrt{25} = 5\\)"
   ]
  ],
  [
   "",
   "Q",
   "Manhattan distance adds the absolute differences. From (1, 1) to (4, 3)?",
   5,
   null,
   "3 across plus 2 up.",
   [
    "Across: \\(|4 - 1| = 3\\)",
    "Up: \\(|3 - 1| = 2\\)",
    "Add: \\(3 + 2 = 5\\)"
   ]
  ],
  [
   "",
   "Q",
   "How far apart are (1, 2) and (7, 10)?",
   10,
   null,
   "Differences 6 and 8.",
   [
    "Differences: 6 and 8.",
    "Square and add: \\(36 + 64 = 100\\)",
    "Root: \\(\\sqrt{100} = 10\\)"
   ]
  ],
  [
   "",
   "Q",
   "k = 5 and the neighbours are red, blue, red, red, blue. How many votes does red get?",
   3,
   null,
   "Count the reds.",
   [
    "Read the five labels.",
    "Red is first, third and fourth.",
    "So red has 3 votes."
   ]
  ],
  [
   "",
   "C",
   "Which label wins with neighbours blue, blue, red?",
   [
    "red",
    "a tie",
    "neither",
    "blue"
   ],
   3,
   "Two votes beat one.",
   [
    "Count blue: 2.",
    "Count red: 1.",
    "The larger count wins."
   ]
  ],
  [
   "",
   "Q",
   "Distances are 4, 1, 7, 2. What is the distance of the second nearest?",
   2,
   null,
   "Sorted: 1, 2, 4, 7.",
   [
    "Sort the distances.",
    "The order is 1, 2, 4, 7.",
    "The second one is 2."
   ]
  ],
  [
   "",
   "Q",
   "With k = 3, what is the largest of the three kept distances from 9, 3, 6, 1, 8?",
   6,
   null,
   "Keep 1, 3, 6.",
   [
    "Sort: 1, 3, 6, 8, 9.",
    "Keep the first three.",
    "The largest kept is 6."
   ]
  ],
  [
   "<p><code>np.argsort</code> returns the positions that would sort an array.</p>",
   "C",
   "What does <code>np.argsort([30, 10, 20])</code> give?",
   [
    "[10, 20, 30]",
    "[0, 1, 2]",
    "[1, 2, 0]",
    "[2, 0, 1]"
   ],
   2,
   "Positions of 10, 20, 30.",
   [
    "The smallest, 10, is at position 1.",
    "Then 20 at position 2.",
    "Then 30 at position 0."
   ]
  ],
  [
   "<pre><code>a = np.array([3, 4])\nb = np.array([0, 0])\nprint(((a - b) ** 2).sum())</code></pre>",
   "Q",
   "What does this print?",
   25,
   null,
   "Squared differences are 9 and 16.",
   [
    "Subtract: \\((3, 4) - (0, 0)\\)",
    "Square each: 9 and 16.",
    "Sum: \\(9 + 16 = 25\\)"
   ]
  ],
  [
   "<pre><code>from collections import Counter\nprint(Counter([\"red\", \"blue\", \"red\"]).most_common(1)[0][0])</code></pre>",
   "C",
   "What does this print?",
   [
    "blue",
    "red",
    "['red', 'blue']",
    "2"
   ],
   1,
   "most_common(1) returns the top label.",
   [
    "Count the list: red 2, blue 1.",
    "most_common(1) keeps the top pair.",
    "The [0][0] part takes the label."
   ]
  ],
  [
   "",
   "Q",
   "With 2 classes, what is the smallest odd k above 1?",
   3,
   null,
   "3 cannot tie.",
   [
    "Odd numbers are 1, 3, 5.",
    "We need one above 1.",
    "That is 3."
   ]
  ],
  [
   "",
   "C",
   "Column A runs 0 to 1, column B runs 0 to 100000. Without scaling, distance depends mostly on",
   [
    "column B",
    "column A",
    "both equally",
    "neither"
   ],
   0,
   "Big numbers give big differences.",
   [
    "Differences in A are at most 1.",
    "Differences in B can be huge.",
    "So B decides."
   ]
  ],
  [
   "",
   "Q",
   "StandardScaler turns a value into (value − mean) / std. Value 80, mean 60, std 10?",
   2,
   null,
   "Twenty above the mean is two stds.",
   [
    "Subtract the mean: \\(80 - 60 = 20\\)",
    "Divide by std: \\(20 / 10 = 2\\)",
    "The scaled value is 2."
   ]
  ],
  [
   "",
   "C",
   "A model with k = 1 scores 100% on training data. This mostly shows",
   [
    "the model is perfect",
    "the data is clean",
    "k is too big",
    "each point is its own neighbour"
   ],
   3,
   "The nearest stored point is itself.",
   [
    "Predict a training row.",
    "Its closest stored row is itself.",
    "So training score says little."
   ]
  ],
  [
   "",
   "Q",
   "5-fold cross-validation trains how many models for one k?",
   5,
   null,
   "One per fold.",
   [
    "The data is cut into 5 parts.",
    "Each part is held out once.",
    "So 5 models."
   ]
  ],
  [
   "",
   "Q",
   "You try 6 values of k with 5 folds. How many fits?",
   30,
   null,
   "6 times 5.",
   [
    "Each k needs 5 fits.",
    "There are 6 values.",
    "So: \\(6 \\times 5 = 30\\)"
   ]
  ],
  [
   "",
   "C",
   "KNN regression with neighbours worth 10, 20, 30 predicts",
   [
    "30",
    "60",
    "20",
    "10"
   ],
   2,
   "The average.",
   [
    "Add: \\(10 + 20 + 30 = 60\\)",
    "Count: 3 neighbours.",
    "Divide: \\(60 / 3 = 20\\)"
   ]
  ],
  [
   "",
   "C",
   "Prediction with KNN gets slower when",
   [
    "the labels are short",
    "the training set grows",
    "k is odd",
    "the data is scaled"
   ],
   1,
   "It measures the distance to stored rows.",
   [
    "Fitting only stores rows.",
    "Predicting compares with them.",
    "More rows, more work."
   ]
  ],
  [
   "",
   "Q",
   "8 of 10 test points are predicted correctly. What is the accuracy?",
   0.8,
   null,
   "Correct divided by all.",
   [
    "Correct: 8.",
    "All: 10.",
    "Divide: \\(8 / 10 = 0.8\\)"
   ]
  ],
  [
   "",
   "C",
   "Which line builds a scaled KNN?",
   [
    "make_pipeline(StandardScaler(), KNeighborsClassifier(5))",
    "KNeighborsClassifier(StandardScaler())",
    "StandardScaler(5)",
    "fit(KNN, scale)"
   ],
   0,
   "A pipeline runs steps in order.",
   [
    "Scaling comes first.",
    "The model comes second.",
    "make_pipeline joins them."
   ]
  ]
 ],
 "ml-svm": [
  [
   "<p>The boundary is <code>w·x + b = 0</code>. Here w = (1, 1) and b = −6.</p>",
   "Q",
   "What is the score of the point (5, 4)?",
   3,
   null,
   "5 + 4 − 6.",
   [
    "Multiply each part by its weight.",
    "\\(1 \\cdot 5 + 1 \\cdot 4 = 9\\)",
    "Add b: \\(9 - 6 = 3\\)"
   ]
  ],
  [
   "<p>The boundary is <code>w·x + b = 0</code>. Here w = (1, 1) and b = −6.</p>",
   "Q",
   "With the same w and b, the score of (1, 1)?",
   -4,
   null,
   "1 + 1 − 6.",
   [
    "\\(1 + 1 = 2\\)",
    "Add b: \\(2 - 6\\)",
    "The result is -4."
   ]
  ],
  [
   "<p>The boundary is <code>w·x + b = 0</code>. Here w = (1, 1) and b = −6.</p>",
   "C",
   "A point with a negative score is",
   [
    "exactly on the line",
    "a support vector for sure",
    "on the negative side",
    "outside the data"
   ],
   2,
   "The sign gives the side.",
   [
    "Zero means on the line.",
    "Positive is one class.",
    "Negative is the other."
   ]
  ],
  [
   "<p>The boundary is <code>w·x + b = 0</code>. Here w = (1, 1) and b = −6.</p>",
   "C",
   "Which point lies on the line x + y − 6 = 0?",
   [
    "(2, 2)",
    "(2, 4)",
    "(6, 6)",
    "(0, 0)"
   ],
   1,
   "2 + 4 = 6.",
   [
    "Put each point in the formula.",
    "\\(2 + 4 - 6 = 0\\)",
    "So it is on the line."
   ]
  ],
  [
   "",
   "Q",
   "w = (3, 4). What is ||w||?",
   5,
   null,
   "Length of the vector.",
   [
    "Square: 9 and 16.",
    "Add: \\(9 + 16 = 25\\)",
    "Root: \\(\\sqrt{25} = 5\\)"
   ]
  ],
  [
   "",
   "Q",
   "||w|| = 5. How wide is the margin 2/||w||?",
   0.4,
   null,
   "2 divided by 5.",
   [
    "Width is 2 over the length.",
    "\\(2 / 5\\)",
    "That is 0.4."
   ]
  ],
  [
   "",
   "Q",
   "||w|| = 0.5. How wide is the margin?",
   4,
   null,
   "Small weights, wide street.",
   [
    "Width is 2 over the length.",
    "\\(2 / 0.5\\)",
    "That is 4."
   ]
  ],
  [
   "",
   "C",
   "To widen the margin, ||w|| should be",
   [
    "smaller",
    "larger",
    "equal to b",
    "negative"
   ],
   0,
   "Width is 2/||w||.",
   [
    "||w|| is in the denominator.",
    "A smaller denominator gives a bigger value.",
    "So make it smaller."
   ]
  ],
  [
   "<pre><code>w = np.array([2, 1])\nx = np.array([3, 1])\nprint(w @ x - 5)</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "2·3 + 1·1 − 5 = 2.",
   [
    "Multiply pairs: 6 and 1.",
    "Add: \\(6 + 1 = 7\\)",
    "Subtract 5: \\(7 - 5 = 2\\)"
   ]
  ],
  [
   "<pre><code>print(np.sign(4))</code></pre>",
   "Q",
   "What does this print?",
   1,
   null,
   "np.sign of a positive number is 1.",
   [
    "The value is 4.",
    "It is positive.",
    "sign gives 1."
   ]
  ],
  [
   "",
   "C",
   "Points far outside the margin on the correct side",
   [
    "move it the most",
    "are deleted",
    "become support vectors",
    "do not move the boundary"
   ],
   3,
   "Only the closest points matter.",
   [
    "The margin rests on support vectors.",
    "Far points do not touch it.",
    "Removing them changes nothing."
   ]
  ],
  [
   "",
   "C",
   "A very small C gives",
   [
    "no margin",
    "a perfect training score",
    "a wider, more forgiving margin",
    "more columns"
   ],
   2,
   "Mistakes cost little.",
   [
    "C is the price of a mistake.",
    "A low price allows some mistakes.",
    "The street gets wider."
   ]
  ],
  [
   "",
   "C",
   "Two rings, one inside the other, need",
   [
    "a linear kernel",
    "a kernel such as rbf",
    "no model",
    "fewer rows"
   ],
   1,
   "No straight line splits rings.",
   [
    "A line cuts the plane in two halves.",
    "The inner ring is surrounded.",
    "A curved boundary is needed."
   ]
  ],
  [
   "",
   "Q",
   "45 of 50 test points are right. Accuracy?",
   0.9,
   null,
   "45/50.",
   [
    "Correct: 45.",
    "All: 50.",
    "\\(45 / 50 = 0.9\\)"
   ]
  ],
  [
   "",
   "C",
   "Which argument picks a curved boundary?",
   [
    "kernel=\"rbf\"",
    "kernel=\"linear\"",
    "C=0",
    "random_state=1"
   ],
   0,
   "rbf is the radial kernel.",
   [
    "linear keeps it straight.",
    "C only sets strictness.",
    "rbf bends the boundary."
   ]
  ],
  [
   "",
   "C",
   "<code>model.support_vectors_</code> holds",
   [
    "all test points",
    "the labels",
    "the column names",
    "the training points that define the margin"
   ],
   3,
   "Read the name.",
   [
    "fit finds the boundary.",
    "Some points touch the margin.",
    "They are stored there."
   ]
  ],
  [
   "",
   "Q",
   "One class scores +1 and −1 on the margin edges. How far apart are those two scores?",
   2,
   null,
   "From −1 to +1.",
   [
    "Upper edge: +1.",
    "Lower edge: −1.",
    "Difference: \\(1 - (-1) = 2\\)"
   ]
  ],
  [
   "",
   "C",
   "Before <code>SVC</code> on columns in different units, use",
   [
    "KMeans",
    "get_dummies on numbers",
    "StandardScaler",
    "nothing ever"
   ],
   2,
   "Equal footing for columns.",
   [
    "The model uses distances.",
    "Units change distances.",
    "Scaling fixes that."
   ]
  ],
  [
   "",
   "Q",
   "How many classes can one straight boundary separate at a time?",
   2,
   null,
   "It has two sides.",
   [
    "A line cuts the plane.",
    "There are two half-planes.",
    "So two classes."
   ]
  ],
  [
   "",
   "C",
   "For predicting a price with support vectors you use",
   [
    "SVC",
    "SVR",
    "KMeans",
    "PCA"
   ],
   1,
   "R stands for regression.",
   [
    "SVC classifies.",
    "A price is a number.",
    "SVR predicts numbers."
   ]
  ]
 ],
 "ml-gini": [
  [
   "<p>Gini = 1 − (p_a² + p_b²).</p>",
   "Q",
   "A group has only class a. What is its Gini?",
   0,
   null,
   "1 − 1² = 0.",
   [
    "The share of a is 1.",
    "Square it: \\(1^2 = 1\\)",
    "\\(1 - 1 = 0\\)"
   ]
  ],
  [
   "<p>Gini = 1 − (p_a² + p_b²).</p>",
   "Q",
   "A group has 3 a and 3 b. Gini?",
   0.5,
   null,
   "Half and half.",
   [
    "Shares are 0.5 and 0.5.",
    "Squares: \\(0.25 + 0.25 = 0.5\\)",
    "\\(1 - 0.5 = 0.5\\)"
   ]
  ],
  [
   "<p>Gini = 1 − (p_a² + p_b²).</p>",
   "Q",
   "9 a and 1 b. Gini?",
   0.18,
   null,
   "1 − 0.81 − 0.01.",
   [
    "Shares: 0.9 and 0.1.",
    "Squares: \\(0.81 + 0.01 = 0.82\\)",
    "\\(1 - 0.82 = 0.18\\)"
   ]
  ],
  [
   "<p>Gini = 1 − (p_a² + p_b²).</p>",
   "Q",
   "3 a and 1 b. Gini?",
   0.375,
   null,
   "1 − 0.5625 − 0.0625.",
   [
    "Shares: 0.75 and 0.25.",
    "Squares: \\(0.5625 + 0.0625 = 0.625\\)",
    "\\(1 - 0.625 = 0.375\\)"
   ]
  ],
  [
   "<p>Gini = 1 − (p_a² + p_b²).</p>",
   "Q",
   "4 a and 1 b. Gini?",
   0.32,
   null,
   "1 − 0.64 − 0.04.",
   [
    "Shares: 0.8 and 0.2.",
    "Squares: \\(0.64 + 0.04 = 0.68\\)",
    "\\(1 - 0.68 = 0.32\\)"
   ]
  ],
  [
   "<p>Gini = 1 − (p_a² + p_b²).</p>",
   "C",
   "Which group is most mixed?",
   [
    "9 a and 1 b",
    "5 a and 5 b",
    "10 a and 0 b",
    "8 a and 2 b"
   ],
   1,
   "Half and half is the maximum.",
   [
    "Compare the shares.",
    "The closer to equal, the more mixed.",
    "5 and 5 is equal."
   ]
  ],
  [
   "",
   "Q",
   "Left has 4 rows with Gini 0, right has 4 rows with Gini 0.5. Weighted Gini?",
   0.25,
   null,
   "Half of 0.5.",
   [
    "Each side is half of the rows.",
    "\\(0.5 \\cdot 0 + 0.5 \\cdot 0.5\\)",
    "The result is 0.25."
   ]
  ],
  [
   "",
   "Q",
   "Left: 2 rows, Gini 0.5. Right: 8 rows, Gini 0. Weighted Gini?",
   0.1,
   null,
   "2/10 of 0.5.",
   [
    "Weights are 0.2 and 0.8.",
    "\\(0.2 \\cdot 0.5 + 0.8 \\cdot 0\\)",
    "That is 0.1."
   ]
  ],
  [
   "",
   "Q",
   "Parent Gini 0.5, weighted child Gini 0.2. What is the gain?",
   0.3,
   null,
   "0.5 − 0.2.",
   [
    "Gain is parent minus children.",
    "\\(0.5 - 0.2\\)",
    "That is 0.3."
   ]
  ],
  [
   "",
   "C",
   "Split A has weighted Gini 0.3, split B has 0.1. The tree picks",
   [
    "B",
    "A",
    "both",
    "neither"
   ],
   0,
   "Lower is cleaner.",
   [
    "Compare 0.3 and 0.1.",
    "0.1 is smaller.",
    "So B wins."
   ]
  ],
  [
   "<p>Three classes, each one third.</p>",
   "Q",
   "What is the Gini, to two decimals?",
   0.67,
   null,
   "1 − 3 × 1/9.",
   [
    "Each square is one ninth.",
    "Three of them: \\(3 \\cdot \\tfrac{1}{9} = \\tfrac{1}{3}\\)",
    "\\(1 - \\tfrac{1}{3} \\approx 0.67\\)"
   ]
  ],
  [
   "<pre><code>p = np.array([2, 2]) / 4\nprint(1 - (p ** 2).sum())</code></pre>",
   "Q",
   "What does this print?",
   0.5,
   null,
   "Two equal shares.",
   [
    "p holds 0.5 and 0.5.",
    "Squares add to 0.5.",
    "1 minus that is 0.5."
   ]
  ],
  [
   "<pre><code>hours = np.array([1, 2, 3, 4, 5])\nprint(len(hours[hours &lt;= 3.5]))</code></pre>",
   "Q",
   "What does this print?",
   3,
   null,
   "Three values are at most 3.5.",
   [
    "Compare each value with 3.5.",
    "1, 2 and 3 pass.",
    "The length is 3."
   ]
  ],
  [
   "",
   "C",
   "A leaf holds 7 pass and 2 fail. It predicts",
   [
    "fail",
    "both",
    "nothing",
    "pass"
   ],
   3,
   "Majority wins.",
   [
    "Count pass: 7.",
    "Count fail: 2.",
    "The bigger count wins."
   ]
  ],
  [
   "",
   "Q",
   "In that leaf (7 pass, 2 fail) how many training rows are wrong?",
   2,
   null,
   "The minority rows.",
   [
    "The leaf says pass.",
    "The fail rows disagree.",
    "There are 2."
   ]
  ],
  [
   "",
   "Q",
   "A tree with max_depth=2 has at most how many leaves?",
   4,
   null,
   "2 squared.",
   [
    "Each question has two answers.",
    "Two levels double twice.",
    "\\(2^2 = 4\\)"
   ]
  ],
  [
   "",
   "Q",
   "And with max_depth=3?",
   8,
   null,
   "2 cubed.",
   [
    "Each level doubles.",
    "Three levels.",
    "\\(2^3 = 8\\)"
   ]
  ],
  [
   "",
   "C",
   "A tree with no depth limit on noisy data tends to",
   [
    "underfit",
    "refuse to fit",
    "memorise the noise",
    "need scaling"
   ],
   2,
   "It keeps splitting until leaves are pure.",
   [
    "Noisy rows stay mixed.",
    "More questions isolate them.",
    "That is memorising."
   ]
  ],
  [
   "",
   "C",
   "Multiplying a column by 1000 changes the tree's predictions",
   [
    "completely",
    "not at all, the threshold just scales",
    "only for class a",
    "by 1000"
   ],
   1,
   "Order of values is the same.",
   [
    "A question compares with a threshold.",
    "The order of rows is unchanged.",
    "The same split is found."
   ]
  ],
  [
   "",
   "Q",
   "A column has the values 1, 2, 3, 4. How many cut points between them can be tried?",
   3,
   null,
   "One between each neighbouring pair.",
   [
    "Pairs: 1–2, 2–3, 3–4.",
    "Each gives a midpoint.",
    "That is 3."
   ]
  ]
 ],
 "ml-hclust": [
  [
   "",
   "Q",
   "5 points, each alone. How many groups at the start?",
   5,
   null,
   "One per point.",
   [
    "Every point is its own group.",
    "There are 5 points.",
    "So 5 groups."
   ]
  ],
  [
   "",
   "Q",
   "Each merge joins two groups. After 2 merges of 5 groups, how many are left?",
   3,
   null,
   "5 - 2.",
   [
    "One merge removes one group.",
    "Two merges remove two.",
    "\\(5 - 2 = 3\\)"
   ]
  ],
  [
   "",
   "Q",
   "How many merges turn 8 points into one group?",
   7,
   null,
   "n - 1.",
   [
    "Start with 8 groups.",
    "Each merge removes one.",
    "\\(8 - 1 = 7\\)"
   ]
  ],
  [
   "<p>Points on a line: 1, 2, 6, 10.</p>",
   "C",
   "Which pair merges first?",
   [
    "1 and 2",
    "2 and 6",
    "6 and 10",
    "1 and 10"
   ],
   0,
   "The smallest gap.",
   [
    "Gaps: 1, 4, 4.",
    "The smallest gap is 1.",
    "It is between 1 and 2."
   ]
  ],
  [
   "<p>Points on a line: 1, 2, 6, 10.</p>",
   "Q",
   "Single linkage: distance between group {1, 2} and point 6?",
   4,
   null,
   "Closest pair 2 and 6.",
   [
    "Distances to 6: 5 and 4.",
    "Single linkage takes the smallest.",
    "That is 4."
   ]
  ],
  [
   "<p>Points on a line: 1, 2, 6, 10.</p>",
   "Q",
   "Complete linkage: distance between {1, 2} and 6?",
   5,
   null,
   "Farthest pair 1 and 6.",
   [
    "Distances to 6: 5 and 4.",
    "Complete linkage takes the largest.",
    "That is 5."
   ]
  ],
  [
   "<p>Points on a line: 1, 2, 6, 10.</p>",
   "Q",
   "Average linkage: distance between {1, 2} and 6?",
   4.5,
   null,
   "Mean of 5 and 4.",
   [
    "Distances: 5 and 4.",
    "\\((5 + 4) / 2\\)",
    "That is 4.5."
   ]
  ],
  [
   "<p>eps = 1.5, min_samples = 3 (the point itself counts). Points on a line: 1, 2, 3, 8.</p>",
   "Q",
   "How many points are within eps of point 2 (itself included)?",
   3,
   null,
   "1, 2 and 3.",
   [
    "Look from 0.5 to 3.5.",
    "1, 2 and 3 are inside.",
    "That is 3."
   ]
  ],
  [
   "<p>eps = 1.5, min_samples = 3 (the point itself counts). Points on a line: 1, 2, 3, 8.</p>",
   "C",
   "Is point 2 a core point?",
   [
    "no",
    "only if eps is 0",
    "cannot tell",
    "yes"
   ],
   3,
   "It has 3 neighbours.",
   [
    "It needs 3.",
    "It has 3.",
    "So it is core."
   ]
  ],
  [
   "<p>eps = 1.5, min_samples = 3 (the point itself counts). Points on a line: 1, 2, 3, 8.</p>",
   "C",
   "Point 1 has only 2 points within eps but is next to core point 2. It is",
   [
    "noise",
    "a core point",
    "a border point of that group",
    "a new group"
   ],
   2,
   "Border points join a core.",
   [
    "Its own count is below 3.",
    "It is within eps of a core.",
    "So it is a border point."
   ]
  ],
  [
   "<p>eps = 1.5, min_samples = 3 (the point itself counts). Points on a line: 1, 2, 3, 8.</p>",
   "C",
   "Point 8 is far from everyone. Its label is",
   [
    "0",
    "-1",
    "1",
    "8"
   ],
   1,
   "Noise.",
   [
    "Only itself is near.",
    "It is not near any core.",
    "DBSCAN calls it noise."
   ]
  ],
  [
   "<pre><code>labels = [0, 0, 1, -1, 1]\nprint(len(set(labels) - {-1}))</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "Labels 0 and 1; -1 is noise.",
   [
    "The set is {0, 1, -1}.",
    "Remove -1.",
    "Two remain."
   ]
  ],
  [
   "<pre><code>labels = [0, -1, 1, -1, 1]\nprint(labels.count(-1))</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "Two noise entries.",
   [
    "Count the -1 values.",
    "There are two.",
    "So 2."
   ]
  ],
  [
   "",
   "Q",
   "Distance from (0,0) to (1,1), to two decimals?",
   1.41,
   null,
   "The square root of 2.",
   [
    "Square and add: 1 + 1.",
    "Take the root of 2.",
    "\\(\\sqrt{2} \\approx 1.41\\)",
    "With eps = 2 it is inside."
   ]
  ],
  [
   "",
   "C",
   "Raising min_samples usually gives",
   [
    "more noise points",
    "less noise",
    "the same result always",
    "more columns"
   ],
   0,
   "It is harder to be core.",
   [
    "A core needs more neighbours.",
    "Fewer points qualify.",
    "More points stay noise."
   ]
  ],
  [
   "",
   "C",
   "eps far too small means",
   [
    "one group",
    "an error",
    "k groups",
    "almost everything is noise"
   ],
   3,
   "Nobody has neighbours.",
   [
    "The radius is tiny.",
    "Counts stay at 1.",
    "No core points."
   ]
  ],
  [
   "",
   "C",
   "To get 3 groups from a dendrogram you",
   [
    "delete 3 points",
    "run it 3 times",
    "cut it where 3 branches cross",
    "set eps = 3"
   ],
   2,
   "A horizontal cut.",
   [
    "The tree holds all levels.",
    "Draw a line across.",
    "Count the branches it cuts."
   ]
  ],
  [
   "",
   "C",
   "k-means needs k in advance, DBSCAN needs",
   [
    "k and a test set",
    "eps and min_samples",
    "labels",
    "a learning rate"
   ],
   1,
   "Two density settings.",
   [
    "It does not take k.",
    "It needs a radius.",
    "And a crowd size."
   ]
  ],
  [
   "",
   "C",
   "Which handles an odd ring shape best?",
   [
    "DBSCAN",
    "k-means",
    "a mean",
    "a median"
   ],
   0,
   "It follows density.",
   [
    "Rings are not round blobs.",
    "k-means cuts them apart.",
    "DBSCAN follows the ring."
   ]
  ],
  [
   "",
   "C",
   "Before DBSCAN on columns with different units you should",
   [
    "add noise",
    "remove all rows",
    "use labels",
    "scale them"
   ],
   3,
   "eps is one distance for all.",
   [
    "One radius covers all columns.",
    "Big units dominate.",
    "Scale first."
   ]
  ]
 ],
 "py-nlp": [
  [
   "",
   "Q",
   "How many tokens are in \"I love hot coffee\"?",
   4,
   null,
   "Four words.",
   [
    "Split at spaces.",
    "I, love, hot, coffee.",
    "That is 4."
   ]
  ],
  [
   "",
   "Q",
   "How many different words are in \"to be or not to be\"?",
   4,
   null,
   "to, be, or, not.",
   [
    "List the words.",
    "Repeats count once.",
    "to, be, or, not."
   ]
  ],
  [
   "<pre><code>print(len(\"tea or coffee\".split()))</code></pre>",
   "Q",
   "What does this print?",
   3,
   null,
   "Three words.",
   [
    "split() cuts at spaces.",
    "The list has three items.",
    "len gives 3."
   ]
  ],
  [
   "<pre><code>words = [\"go\", \"now\", \"go\"]\nprint(words.count(\"go\"))</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "\"go\" appears twice.",
   [
    "Read the list.",
    "\"go\" is first and third.",
    "count gives 2."
   ]
  ],
  [
   "<p>Stop words: the, is, a.</p>",
   "Q",
   "How many words remain from \"the coffee is a delight\"?",
   2,
   null,
   "coffee, delight.",
   [
    "Words: the, coffee, is, a, delight.",
    "Remove the, is, a.",
    "Two remain."
   ]
  ],
  [
   "",
   "C",
   "What does <code>\"Great!\".lower()</code> give?",
   [
    "Great",
    "GREAT!",
    "great",
    "great!"
   ],
   3,
   "lower keeps the mark.",
   [
    "Only letters change case.",
    "G becomes g.",
    "The ! stays."
   ]
  ],
  [
   "<p>Training: 10 reviews, 6 good and 4 bad.</p>",
   "Q",
   "What is the prior of \"good\"?",
   0.6,
   null,
   "6 of 10.",
   [
    "Good reviews: 6.",
    "All: 10.",
    "\\(6 / 10 = 0.6\\)"
   ]
  ],
  [
   "<p>Training: 10 reviews, 6 good and 4 bad.</p>",
   "Q",
   "The prior of \"bad\"?",
   0.4,
   null,
   "4 of 10.",
   [
    "Bad reviews: 4.",
    "All: 10.",
    "\\(4 / 10 = 0.4\\)"
   ]
  ],
  [
   "<p>The good class has 8 words in total; \"great\" appears 3 times. The vocabulary has 2 words.</p>",
   "Q",
   "Without smoothing, P(great | good)?",
   0.375,
   null,
   "3 of 8.",
   [
    "Count of the word: 3.",
    "Words in the class: 8.",
    "\\(3 / 8 = 0.375\\)"
   ]
  ],
  [
   "<p>The good class has 8 words in total; \"great\" appears 3 times. The vocabulary has 2 words.</p>",
   "Q",
   "With add-one smoothing, P(great | good)?",
   0.4,
   null,
   "(3+1)/(8+2).",
   [
    "Add 1 to the count.",
    "Add the vocabulary size to the total.",
    "\\(4 / 10 = 0.4\\)"
   ]
  ],
  [
   "<p>The good class has 8 words in total; \"great\" appears 3 times. The vocabulary has 2 words.</p>",
   "Q",
   "A word never seen in that class, with add-one smoothing?",
   0.1,
   null,
   "(0+1)/(8+2).",
   [
    "Count is 0, plus 1.",
    "Total is 8 plus 2.",
    "\\(1 / 10 = 0.1\\)"
   ]
  ],
  [
   "",
   "Q",
   "Prior 0.5, two word probabilities 0.2 and 0.4. Score?",
   0.04,
   null,
   "Multiply all three.",
   [
    "\\(0.2 \\cdot 0.4 = 0.08\\)",
    "Multiply by the prior.",
    "\\(0.08 \\cdot 0.5 = 0.04\\)"
   ]
  ],
  [
   "",
   "C",
   "Scores: good 0.03, bad 0.01. The prediction is",
   [
    "bad",
    "both",
    "good",
    "neither"
   ],
   2,
   "The larger score wins.",
   [
    "Compare the two.",
    "0.03 is bigger.",
    "So good."
   ]
  ],
  [
   "",
   "Q",
   "With those scores, the probability of good is?",
   0.75,
   null,
   "0.03/(0.03+0.01).",
   [
    "Add the scores: 0.04.",
    "Divide good by the sum.",
    "\\(0.03 / 0.04 = 0.75\\)"
   ]
  ],
  [
   "",
   "C",
   "Why add logarithms instead of multiplying many probabilities?",
   [
    "logs are words",
    "tiny products round to zero",
    "it is shorter text",
    "to remove classes"
   ],
   1,
   "Numbers underflow.",
   [
    "Each probability is below 1.",
    "Hundreds of them shrink fast.",
    "Logs turn products into sums."
   ]
  ],
  [
   "",
   "C",
   "Which is a lemma of \"mice\"?",
   [
    "mouse",
    "mices",
    "mic",
    "mouses"
   ],
   0,
   "Dictionary form.",
   [
    "A lemma is the base word.",
    "mice is plural.",
    "The base is mouse."
   ]
  ],
  [
   "",
   "C",
   "In \"Dana flew to Rome\", Rome is likely tagged as",
   [
    "a verb",
    "a stop word",
    "a date",
    "a place entity"
   ],
   3,
   "A named place.",
   [
    "spaCy finds names.",
    "Rome is a city.",
    "So a location."
   ]
  ],
  [
   "",
   "C",
   "\"good not bad\" and \"bad not good\" in word counts look",
   [
    "opposite",
    "empty",
    "identical",
    "sorted by meaning"
   ],
   2,
   "Order is lost.",
   [
    "Both use the same words.",
    "Counts ignore order.",
    "So they match."
   ]
  ],
  [
   "",
   "Q",
   "Vocabulary of \"red tea\" and \"green tea\": how many columns?",
   3,
   null,
   "red, tea, green.",
   [
    "Collect all words.",
    "tea repeats.",
    "Three unique words."
   ]
  ],
  [
   "",
   "C",
   "To judge the classifier fairly, test it on",
   [
    "its training texts",
    "texts it has not seen",
    "one word",
    "the vocabulary"
   ],
   1,
   "Fresh data.",
   [
    "Training texts are memorised.",
    "New texts show real skill.",
    "So hold some out."
   ]
  ]
 ],
 "nn-cnn": [
  [
   "<p>Without padding and with step 1: output size = n - k + 1.</p>",
   "Q",
   "n = 6, k = 3. Output size?",
   4,
   null,
   "6 - 3 + 1.",
   [
    "\\(6 - 3 = 3\\)",
    "Add 1.",
    "The size is 4."
   ]
  ],
  [
   "<p>Without padding and with step 1: output size = n - k + 1.</p>",
   "Q",
   "n = 28, k = 3?",
   26,
   null,
   "28 - 3 + 1.",
   [
    "\\(28 - 3 = 25\\)",
    "Add 1.",
    "The size is 26."
   ]
  ],
  [
   "<p>Without padding and with step 1: output size = n - k + 1.</p>",
   "Q",
   "n = 28, k = 5?",
   24,
   null,
   "28 - 5 + 1.",
   [
    "\\(28 - 5 = 23\\)",
    "Add 1.",
    "The size is 24."
   ]
  ],
  [
   "",
   "Q",
   "A 2x2 pooling of a 26x26 map gives a side of?",
   13,
   null,
   "Half.",
   [
    "Blocks of 2.",
    "\\(26 / 2 = 13\\)",
    "13 per side."
   ]
  ],
  [
   "",
   "Q",
   "How many values are in one 3x3 filter?",
   9,
   null,
   "3 times 3.",
   [
    "Three rows.",
    "Three columns.",
    "\\(3 \\cdot 3 = 9\\)"
   ]
  ],
  [
   "",
   "Q",
   "A 3x3 filter on 1 channel plus one bias: how many weights?",
   10,
   null,
   "9 + 1.",
   [
    "9 filter values.",
    "1 bias.",
    "\\(9 + 1 = 10\\)"
   ]
  ],
  [
   "",
   "Q",
   "Conv2D(16, 3) on a 1-channel image: parameters?",
   160,
   null,
   "16 times 10.",
   [
    "One filter has 10.",
    "There are 16 filters.",
    "\\(16 \\cdot 10 = 160\\)"
   ]
  ],
  [
   "<p>Window [[1, 2], [3, 4]] and filter [[1, 0], [0, 1]].</p>",
   "Q",
   "What is the convolution value?",
   5,
   null,
   "1 + 4.",
   [
    "Multiply matching cells.",
    "\\(1 \\cdot 1 + 2 \\cdot 0 + 3 \\cdot 0 + 4 \\cdot 1\\)",
    "That is 5."
   ]
  ],
  [
   "",
   "Q",
   "Max pooling of the block [[1, 9], [4, 2]]?",
   9,
   null,
   "The largest.",
   [
    "Look at the four values.",
    "They are 1, 9, 4, 2.",
    "The largest is 9."
   ]
  ],
  [
   "",
   "Q",
   "Average pooling of the same block?",
   4,
   null,
   "16/4.",
   [
    "Add: 16.",
    "There are 4 values.",
    "\\(16 / 4 = 4\\)"
   ]
  ],
  [
   "<pre><code>w = np.array([5, 5, 5])\nprint((w * np.array([-1, 0, 1])).sum())</code></pre>",
   "Q",
   "What does this print?",
   0,
   null,
   "A flat area gives nothing.",
   [
    "All pixels are 5.",
    "\\(-5 + 0 + 5\\)",
    "The sum is 0."
   ]
  ],
  [
   "<pre><code>w = np.array([0, 0, 9])\nprint((w * np.array([-1, 0, 1])).sum())</code></pre>",
   "Q",
   "What does this print?",
   9,
   null,
   "A jump from 0 to 9.",
   [
    "Only the last product is not zero.",
    "\\(9 \\cdot 1 = 9\\)",
    "The sum is 9."
   ]
  ],
  [
   "",
   "C",
   "relu turns -4 into",
   [
    "4",
    "-4",
    "0",
    "1"
   ],
   2,
   "Negative becomes zero.",
   [
    "relu is max(0, x).",
    "x is -4.",
    "So 0."
   ]
  ],
  [
   "",
   "C",
   "The filter [[-1,0,1],[-1,0,1],[-1,0,1]] finds",
   [
    "horizontal edges",
    "vertical edges",
    "colours",
    "words"
   ],
   1,
   "It compares left and right.",
   [
    "Left column is subtracted.",
    "Right column is added.",
    "A left to right change is a vertical edge."
   ]
  ],
  [
   "",
   "C",
   "A horizontal edge filter compares",
   [
    "top with bottom",
    "left with right",
    "two images",
    "labels"
   ],
   0,
   "Rows differ.",
   [
    "The edge runs sideways.",
    "Above and below differ.",
    "So compare rows."
   ]
  ],
  [
   "",
   "C",
   "The last Dense layer for digits 0-9 has",
   [
    "1 unit",
    "28 units",
    "9 units",
    "10 units"
   ],
   3,
   "One per class.",
   [
    "Count the digits.",
    "There are ten.",
    "So 10."
   ]
  ],
  [
   "",
   "Q",
   "How many numbers are in one 28x28 grey image?",
   784,
   null,
   "28 times 28.",
   [
    "One channel.",
    "\\(28 \\cdot 28\\)",
    "That is 784."
   ]
  ],
  [
   "",
   "C",
   "Training accuracy 99%, validation 80% suggests",
   [
    "underfitting",
    "a perfect model",
    "overfitting",
    "a bug in pooling"
   ],
   2,
   "A large gap.",
   [
    "The model knows the training data.",
    "New data is worse.",
    "That is overfitting."
   ]
  ],
  [
   "",
   "C",
   "A common help against overfitting in CNNs is",
   [
    "removing validation",
    "more data or dropout",
    "larger labels",
    "no pooling ever"
   ],
   1,
   "Make memorising harder.",
   [
    "Augmented data adds variety.",
    "Dropout silences units.",
    "Both help."
   ]
  ],
  [
   "",
   "C",
   "Which layer shrinks the map?",
   [
    "MaxPooling2D",
    "softmax",
    "Input",
    "compile"
   ],
   0,
   "Pooling.",
   [
    "Look for size reduction.",
    "Pooling takes blocks.",
    "It halves each side."
   ]
  ]
 ],
 "nn-genai": [
  [
   "",
   "Q",
   "Probabilities of three words: 0.5, 0.3 and a third one. What is the third?",
   0.2,
   null,
   "They add to 1.",
   [
    "\\(0.5 + 0.3 = 0.8\\)",
    "\\(1 - 0.8\\)",
    "That is 0.2."
   ]
  ],
  [
   "",
   "C",
   "Greedy decoding picks",
   [
    "a random token",
    "the most probable token",
    "the last token",
    "the shortest word"
   ],
   1,
   "Always the top.",
   [
    "Look at the probabilities.",
    "Take the largest.",
    "No randomness."
   ]
  ],
  [
   "",
   "C",
   "With probabilities coffee 0.7, tea 0.2, juice 0.1, greedy picks",
   [
    "coffee",
    "tea",
    "juice",
    "all three"
   ],
   0,
   "Largest share.",
   [
    "0.7 is biggest.",
    "It belongs to coffee.",
    "So coffee."
   ]
  ],
  [
   "",
   "Q",
   "Scores 2 and 2. Softmax probability of the first?",
   0.5,
   null,
   "Equal scores, equal shares.",
   [
    "Both scores match.",
    "They share 1 equally.",
    "So 0.5 each."
   ]
  ],
  [
   "",
   "C",
   "Raising the temperature makes the probabilities",
   [
    "sharper",
    "negative",
    "all zero",
    "flatter"
   ],
   3,
   "Differences shrink.",
   [
    "Scores are divided by T.",
    "A bigger T shrinks the gaps.",
    "The shares even out."
   ]
  ],
  [
   "",
   "Q",
   "Top-k with k = 2 over five tokens: how many can be chosen?",
   2,
   null,
   "Only the top two.",
   [
    "Sort by probability.",
    "Keep the first 2.",
    "The rest are removed."
   ]
  ],
  [
   "",
   "Q",
   "After keeping only 0.6 and 0.2, what is the new share of the first?",
   0.75,
   null,
   "0.6/0.8.",
   [
    "Sum of kept: 0.8.",
    "Divide by the sum.",
    "\\(0.6 / 0.8 = 0.75\\)"
   ]
  ],
  [
   "<pre><code>print(len(\"to be or not\".split()))</code></pre>",
   "Q",
   "What does this print?",
   4,
   null,
   "Four words.",
   [
    "split() cuts at spaces.",
    "\"to be or not\" gives four.",
    "So 4."
   ]
  ],
  [
   "<pre><code>follow = {\"like\": [\"coffee\", \"tea\"]}\nprint(len(follow[\"like\"]))</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "Two words follow \"like\".",
   [
    "Look up \"like\".",
    "The list has coffee and tea.",
    "The length is 2."
   ]
  ],
  [
   "",
   "Q",
   "Attention weights are 0.25, 0.25 and a third. The third?",
   0.5,
   null,
   "They add to 1.",
   [
    "\\(0.25 + 0.25 = 0.5\\)",
    "\\(1 - 0.5\\)",
    "That is 0.5."
   ]
  ],
  [
   "",
   "Q",
   "Values 10 and 20 with weights 0.3 and 0.7. Weighted sum?",
   17,
   null,
   "3 + 14.",
   [
    "\\(0.3 \\cdot 10 = 3\\)",
    "\\(0.7 \\cdot 20 = 14\\)",
    "\\(3 + 14 = 17\\)"
   ]
  ],
  [
   "",
   "Q",
   "Dot product of (1, 2) and (3, 4)?",
   11,
   null,
   "3 + 8.",
   [
    "\\(1 \\cdot 3 = 3\\)",
    "\\(2 \\cdot 4 = 8\\)",
    "\\(3 + 8 = 11\\)"
   ]
  ],
  [
   "",
   "C",
   "Two embeddings pointing the same way mean",
   [
    "opposite meaning",
    "no meaning",
    "similar meaning",
    "equal spelling"
   ],
   2,
   "Direction carries meaning.",
   [
    "Vectors encode use.",
    "Same direction, similar use.",
    "So similar."
   ]
  ],
  [
   "",
   "Q",
   "x = 0 and target 1. One step x = 0.5*x + 0.5*target gives?",
   0.5,
   null,
   "Halfway.",
   [
    "\\(0.5 \\cdot 0 = 0\\)",
    "\\(0.5 \\cdot 1 = 0.5\\)",
    "The total is 0.5."
   ]
  ],
  [
   "",
   "Q",
   "One more such step from 0.5?",
   0.75,
   null,
   "0.25 + 0.5.",
   [
    "\\(0.5 \\cdot 0.5 = 0.25\\)",
    "\\(0.5 \\cdot 1 = 0.5\\)",
    "\\(0.25 + 0.5 = 0.75\\)"
   ]
  ],
  [
   "",
   "C",
   "In training a diffusion model, the network learns to",
   [
    "write code",
    "predict the noise that was added",
    "count words",
    "sort images"
   ],
   1,
   "Then subtract it.",
   [
    "Noise is added on purpose.",
    "The true noise is known.",
    "The model learns to guess it."
   ]
  ],
  [
   "",
   "C",
   "A prompt is",
   [
    "the input text you give the model",
    "its weights",
    "the loss",
    "the GPU"
   ],
   0,
   "What you ask.",
   [
    "The model continues text.",
    "Your text comes first.",
    "That is the prompt."
   ]
  ],
  [
   "",
   "C",
   "Fine-tuning means",
   [
    "changing the temperature",
    "deleting tokens",
    "a longer prompt",
    "training further on your own examples"
   ],
   3,
   "It changes weights.",
   [
    "Start from a trained model.",
    "Show new examples.",
    "Update the weights."
   ]
  ],
  [
   "",
   "C",
   "To check a factual answer from an LLM you should",
   [
    "trust a confident tone",
    "ask for a longer answer",
    "verify it against a source",
    "raise temperature"
   ],
   2,
   "Models can invent.",
   [
    "Fluency is not proof.",
    "Find the source.",
    "Compare."
   ]
  ],
  [
   "",
   "Q",
   "A context window of 1000 tokens holds a 700-token document. Tokens left?",
   300,
   null,
   "1000 - 700.",
   [
    "Both share the window.",
    "\\(1000 - 700\\)",
    "That is 300."
   ]
  ]
 ],
 "nn-rag": [
  [
   "",
   "Q",
   "A document of 1000 words in chunks of 100 words, no overlap. How many chunks?",
   10,
   null,
   "1000/100.",
   [
    "Each chunk holds 100.",
    "\\(1000 / 100\\)",
    "That is 10."
   ]
  ],
  [
   "",
   "Q",
   "Chunks of 200 words start every 150 words. How many words do two neighbours share?",
   50,
   null,
   "200 - 150.",
   [
    "One chunk covers 200.",
    "The next starts 150 later.",
    "\\(200 - 150 = 50\\)"
   ]
  ],
  [
   "",
   "Q",
   "Cosine similarity of two identical vectors?",
   1,
   null,
   "Angle 0.",
   [
    "Same direction.",
    "The angle is 0.",
    "cos 0 is 1."
   ]
  ],
  [
   "",
   "Q",
   "Cosine similarity of (1, 0) and (0, 1)?",
   0,
   null,
   "A right angle.",
   [
    "The dot product is 0.",
    "So the similarity is 0.",
    "They share nothing."
   ]
  ],
  [
   "",
   "Q",
   "Dot product of (1, 1, 0) and (1, 0, 1)?",
   1,
   null,
   "Only the first matches.",
   [
    "\\(1 \\cdot 1 + 1 \\cdot 0 + 0 \\cdot 1\\)",
    "Only the first term counts.",
    "The result is 1."
   ]
  ],
  [
   "",
   "Q",
   "Both lengths are √2 and the dot product is 1. Cosine?",
   0.5,
   null,
   "1/2.",
   [
    "The lengths multiply to 2.",
    "\\(1 / 2\\)",
    "That is 0.5."
   ]
  ],
  [
   "",
   "C",
   "Scores A 0.2, B 0.7, C 0.4. The top chunk is",
   [
    "B",
    "A",
    "C",
    "none"
   ],
   0,
   "Highest score.",
   [
    "Compare the three.",
    "0.7 is largest.",
    "So B."
   ]
  ],
  [
   "",
   "Q",
   "With the same scores and top-2, what is the second kept score?",
   0.4,
   null,
   "C.",
   [
    "Sort: 0.7, 0.4, 0.2.",
    "Keep two.",
    "The second is 0.4."
   ]
  ],
  [
   "<pre><code>d = \"Open daily. Closed Sunday.\"\nprint(len([s for s in d.split(\".\") if s.strip()]))</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "Two sentences.",
   [
    "Split at the dot.",
    "Drop the empty piece.",
    "Two remain."
   ]
  ],
  [
   "<pre><code>q = {\"when\", \"books\", \"open\"}\nc = {\"books\", \"open\", \"late\"}\nprint(len(q &amp; c))</code></pre>",
   "Q",
   "What does this print?",
   2,
   null,
   "\"books\" and \"open\".",
   [
    "Make two sets.",
    "The common words are books and open.",
    "The size is 2."
   ]
  ],
  [
   "",
   "C",
   "The order of RAG is",
   [
    "generate, split, retrieve",
    "train, delete, ask",
    "retrieve, split, generate",
    "split, embed, retrieve, generate"
   ],
   3,
   "Prepare then answer.",
   [
    "Documents are cut first.",
    "Then turned into vectors.",
    "Search, then answer."
   ]
  ],
  [
   "",
   "C",
   "What is computed once, ahead of questions?",
   [
    "the answer",
    "the question vector",
    "chunk vectors",
    "the final prompt"
   ],
   2,
   "Documents do not change per question.",
   [
    "Questions arrive later.",
    "Chunks are known now.",
    "Embed them once."
   ]
  ],
  [
   "",
   "C",
   "What is computed for every new question?",
   [
    "all chunk vectors",
    "its vector and the search",
    "model training",
    "the documents"
   ],
   1,
   "The question is new.",
   [
    "Embed the question.",
    "Compare with stored chunks.",
    "Take the best."
   ]
  ],
  [
   "",
   "C",
   "A question about something not in the documents should get",
   [
    "I do not know",
    "an invented fact",
    "the longest chunk",
    "an error always"
   ],
   0,
   "Honest answer.",
   [
    "No chunk supports it.",
    "The prompt says to admit it.",
    "So say so."
   ]
  ],
  [
   "",
   "C",
   "TF-IDF misses that \"car\" and \"automobile\" mean the same. A better choice is",
   [
    "a longer question",
    "fewer chunks",
    "sorting by length",
    "a neural embedding model"
   ],
   3,
   "Meaning, not spelling.",
   [
    "TF-IDF matches words.",
    "Embeddings match meaning.",
    "So use those."
   ]
  ],
  [
   "",
   "C",
   "Why show the source chunk next to the answer?",
   [
    "to make it longer",
    "it trains the model",
    "the reader can verify it",
    "to hide errors"
   ],
   2,
   "Trust needs evidence.",
   [
    "Answers can be wrong.",
    "The source is shown.",
    "The reader checks."
   ]
  ],
  [
   "",
   "Q",
   "top-k = 3 chunks of 120 tokens each. Context tokens?",
   360,
   null,
   "3 times 120.",
   [
    "Three chunks.",
    "\\(3 \\cdot 120\\)",
    "That is 360."
   ]
  ],
  [
   "",
   "C",
   "When documents change, RAG needs",
   [
    "a full model retrain",
    "the changed chunks embedded again",
    "nothing ever",
    "a new language"
   ],
   1,
   "Update the index.",
   [
    "The model stays.",
    "Vectors describe the text.",
    "Recompute changed ones."
   ]
  ],
  [
   "",
   "C",
   "A secret API key belongs in",
   [
    "an environment variable or secret store",
    "the source code",
    "the prompt",
    "a chunk"
   ],
   0,
   "Keep it out of files you share.",
   [
    "Code gets shared.",
    "Prompts get logged.",
    "Keep the key outside."
   ]
  ],
  [
   "",
   "C",
   "Too high a top-k tends to",
   [
    "remove the question",
    "retrain",
    "give no context",
    "add unrelated text to the prompt"
   ],
   3,
   "More is not better.",
   [
    "Extra chunks are weaker matches.",
    "They add noise.",
    "And cost."
   ]
  ]
 ]
};
Object.entries(data).forEach(([id, items]) => {
  GUIDED[id] = items.map(([t, type, q, a, b, explain, route]) => ({ t, ask: type === "Q" ? G.num(q, a, explain, route[0], undefined, route) : G.choice(q, a, b, explain, route[0], route) }));
});
})();
