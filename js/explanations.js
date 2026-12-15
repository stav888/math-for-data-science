// Beginner support layer.
// Gives every guided question a plain-language solve path ("route") and a
// second worked problem ("example"). Hand-written entries come first; any
// question still missing one gets a safe, useful fallback built from its own
// hint, explanation and answer.
(function () {
  const R = String.raw;
  // Each entry names its question by a piece of that question's text (key),
  // so adding or reordering questions cannot attach steps to the wrong one.
  const step = (key, route, example) => ({ key, route, example });

  const SUPPORT = {
    "vectors": [
      step("A second apartment", ["Read the order from the first vector: rooms, size, age.", "Put the new numbers in that same order.", "The vector is [2, 55, 30]."],
        R`Another apartment has 1 room, 40 m² and 5 years: $[1, 40, 5]$.`),
      step("Walk $[1, 3]$", ["Add the first coordinates: 1 + 2 = 3.", "Add the second coordinates: 3 + (−1) = 2.", "The sum is [3, 2]."],
        R`Walk $[2,1]$ then $[1,4]$: you end at $[3,5]$.`),
      step("What does $-1", ["A negative multiplier flips every sign.", "[3, 2] becomes [−3, −2].", "Same length, opposite direction."],
        R`$-2\cdot[1,4] = [-2,-8]$: twice as long, pointing the other way.`),
      step("[3, 4]", ["Square each coordinate: 9 and 16.", "Add them: 25.", "Take the square root: √25 = 5."],
        R`$\|[5,12]\| = \sqrt{25+144} = 13$.`),
      step("[1, 2, 2]", ["Square each coordinate: 1, 4 and 4.", "Add them: 9.", "√9 = 3."],
        R`$\|[2,3,6]\| = \sqrt{4+9+36} = 7$.`)
    ],
    "linear-combinations": [
      step("Which point is", ["3a means three steps east: [3, 0].", "−2b means two steps south: [0, −2].", "Add them: [3, −2]."],
        R`$2a+3b = [2,0]+[0,3] = [2,3]$.`)
    ],
    "dot-product": [
      step("[5, 1, 4]", ["Multiply matching coordinates: 5×4, 1×2 and 4×5.", "Add: 20 + 2 + 20 = 42.", "That single number is the dot product."],
        R`$[1,2]\cdot[3,4] = 3+8 = 11$.`),
      step("exactly zero", ["A positive dot product means roughly the same direction.", "Zero means a right angle.", "Negative means opposite directions."],
        R`$[1,0]\cdot[0,5] = 0$, east and north are perpendicular.`),
      step("Are they perpendicular", ["Compute the dot product first.", "Compare it with 0: positive, negative or zero.", "That tells you whether the angle is acute, obtuse or right."],
        R`$[1,1]\cdot[1,-1] = 0$, so those vectors are perpendicular.`),
      step("Cosine similarity of", ["Divide the dot product by the product of the two lengths.", "That removes the effect of length.", "The result is the cosine of the angle between them."],
        R`$[1,0]$ and $[2,0]$ have cosine similarity 1.`)
    ],
    "matrices": [
      step("shape of X", ["Count the rows, then the columns.", "Rows × columns gives the shape.", "X has 3 rows (apartments) and 2 columns (features): 3×2."],
        R`A 2×3 matrix has 2 rows and 3 columns, six entries.`),
      step("top-left entry of the product", ["Row i of the first matrix meets column j of the second.", "Multiply matching entries and add.", "Put that sum in position (i, j)."],
        R`$\begin{bmatrix}1&2\end{bmatrix}\begin{bmatrix}3\\4\end{bmatrix} = 3+8=11$.`),
      step("Which product is defined", ["The transpose swaps rows and columns.", "Row 1 becomes column 1, and so on.", "A 2×3 becomes 3×2."],
        R`$\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}^T = \begin{bmatrix}1&4\\2&5\\3&6\end{bmatrix}$.`)
    ],
    "linear-transformations": [
      step("stretches horizontally", ["Track the basis vectors $[1,0]$ and $[0,1]$.", "The first goes to column 1, the second to column 2.", "Every other vector follows from those two."],
        R`If column 1 is $[2,0]$ and column 2 is $[0,3]$, the square becomes a 2-by-3 rectangle.`),
      step("determinant 0", ["A determinant of zero means the squashed shape has no area.", "The plane collapses onto a line or a point.", "So the matrix is not invertible."],
        R`$\begin{bmatrix}1&2\\2&4\end{bmatrix}$ has determinant $4-4=0$.`)
    ],
    "linear-systems": [
      step("price of a coffee", ["Write the equations as rows of a matrix.", "Use row operations to make leading entries 1 and clear below.", "Read the solution from the last column."],
        R`$x+y=3$, $x-y=1$: adding gives $x=2$, then $y=1$.`),
      step("How many solutions", ["A system has a solution when the equations do not contradict each other.", "Row reduction reveals a contradictory row like $0=1$.", "If none appears, a solution exists."],
        R`$x=1$ and $x=2$ contradict, no solution.`)
    ],
    "eigen": [
      step("which input angle", ["An eigenvector keeps its direction when the matrix acts on it.", "Only its length changes, by the eigenvalue.", "Solve $Av=\\lambda v$."],
        R`For $\begin{bmatrix}2&0\\0&3\end{bmatrix}$, $[1,0]$ has eigenvalue 2.`),
      step("Eigenvalues of", ["Find the eigenvalues from $\\det(A-\\lambda I)=0$.", "For each eigenvalue, solve $(A-\\lambda I)v=0$.", "The nonzero solutions are the eigenvectors."],
        R`For a diagonal matrix, the eigenvalues are just the diagonal entries.`)
    ],
    "svd": [],
    "norms": [
      step("[2, -7, 3]", ["Take the largest absolute coordinate.", "For [2, −7, 3] that is 7.", "This is the L∞ norm."],
        R`$\|[1,-4,2]\|_\infty = 4$.`)
    ],
    "distances": [
      step("you and Dana", ["Subtract matching coordinates.", "Square each difference and add them.", "The square root is the Euclidean distance."],
        R`Distance from $[0,0]$ to $[3,4]$ is 5.`),
      step("Manhattan distance between", ["Manhattan distance adds absolute differences.", "Euclidean takes the square root of squared differences.", "Manhattan follows grid streets; Euclidean cuts across."],
        R`From $[0,0]$ to $[3,4]$: Manhattan = 7, Euclidean = 5.`),
      step("dominated by", ["Decide what 'same' means for your data.", "Scale features first if their units differ.", "Then choose the metric that matches that meaning."],
        R`Age in years and income in dollars need scaling before distance is meaningful.`),
      step("Cosine distance", ["Cosine similarity compares direction and ignores length.", "Divide the dot product by both lengths.", "Identical direction gives 1, opposite gives −1."],
        R`$[1,0]$ and $[2,0]$ have cosine similarity 1.`)
    ],
    "sample-space": [
      step("coin 3 times", ["Each coin has 2 outcomes.", "Three independent coins give 2 × 2 × 2.", "That is 8 sequences."],
        R`Four coins give $2^4=16$ outcomes.`),
      step("at least one head", ["Write all four outcomes: HH, HT, TH, TT.", "Three contain at least one head.", "So the probability is 3/4."],
        R`P(at least one tail) is also 3/4.`),
      step("sum is 7", ["List all pairs that sum to 7: six of them.", "Divide by the 36 equally likely pairs.", "6/36 = 1/6."],
        R`P(sum is 11) = 2/36 = 1/18, from (5,6) and (6,5).`)
    ],
    "event-types": [
      step("A and B are", ["One card cannot be both a heart and a spade.", "The two events cannot happen together.", "They are mutually exclusive."],
        R`"Red" and "heart" are not mutually exclusive, a heart is red.`),
      step("heads and a 6", ["For exclusive events, add the probabilities.", "For independent events, multiply them.", "Mixing the two rules is the common mistake."],
        R`P(heart or spade) = 1/2; P(head then head) = 1/4.`),
      step("independent?", ["Check whether knowing one event changes the other's probability.", "If it does, they are dependent.", "Here P(spade) drops to 0 once you know it is a heart."],
        R`Two coin flips are independent: the first says nothing about the second.`),
      step("at least one fails", ["Complementary events cover the whole sample space and do not overlap.", "Their probabilities add to 1.", "So P(not A) = 1 − P(A)."],
        R`If P(rain) = 0.3, P(no rain) = 0.7.`)
    ],
    "probability-rules": [
      step("Python or R", ["Add P(A) and P(B).", "The overlap was counted twice, so subtract P(A and B).", "0.6 + 0.4 − 0.25 = 0.75."],
        R`If P(A)=0.5, P(B)=0.5 and P(both)=0.2, then P(A or B)=0.8.`),
      step("both red", ["Without replacement, the second draw sees one fewer ball.", "After one red, 2 of the remaining 4 are red.", "Multiply: 3/5 × 2/4 = 0.3."],
        R`With replacement it would be 3/5 × 3/5 = 0.36.`),
      step("gets flagged", ["Multiply along the branch: 0.7 × 0.02 = 0.014.", "Do the same for the other branch: 0.3 × 0.9 = 0.27.", "Add the branches: 0.284."],
        R`If 20% are spam and the filter catches 95%, the flagged share from spam is 0.19.`)
    ],
    "conditional-probability": [
      step("P(buy | ad)", ["Conditioning shrinks the sample space.", "Only the 300 ad visitors matter now.", "60 of them bought: 60/300 = 0.2."],
        R`If 40 of 100 email visitors bought, P(buy | email) = 0.4.`),
      step("P(ad | buy)", ["Now restrict to the 100 buyers.", "60 of them came from the ad.", "P(ad | buy) = 0.6."],
        R`P(buy | ad) and P(ad | buy) answer different questions, never swap them.`),
      step("lung-cancer", ["Start from what the sentence conditions on, the patients.", "It says how many of them smoked.", "That is P(smoker | cancer), not the reverse."],
        R`"Most winners trained hard" is P(trained | winner).`),
      step("independent of traffic", ["Independence means the condition changes nothing.", "Compare P(A | B) with P(A).", "If they are equal, A and B are independent."],
        R`If P(buy | ad) = P(buy) = 0.1, the ad makes no difference.`)
    ],
    "bayes": [
      step("Of all positive tests", ["True positives: 0.01 × 1000 = 10.", "False positives: 0.09 × 990 ≈ 89.", "Fraction truly sick among positives: 10/(10+89) ≈ 0.09."],
        R`With 1% prevalence and a 90% test, a positive still means about 9% chance.`),
      step("Raise prevalence", ["A higher prior means more true positives in the tested group.", "False positives stay similar.", "So the chance after a positive test rises."],
        R`At 30% prevalence the same positive test implies roughly 80% chance.`),
      step("P(spam | flagged)", ["Numerator: P(flag | spam) × P(spam) = 0.9 × 0.3 = 0.27.", "Denominator: total flagged = 0.284.", "0.27 / 0.284 ≈ 0.95."],
        R`If 2% are spam and the filter catches all of it, P(spam | flag) is high.`)
    ],
    "distributions": [
      step("3 fair flips", ["List outcomes with exactly two heads: HHT, HTH, THH.", "Three out of 8 equally likely sequences.", "3/8 = 0.375."],
        R`P(exactly one head in 3 flips) is also 3/8.`),
      step("Expected payout", ["Multiply each payout by its chance and add.", "$10 with chance 0.2 gives 2; $0 gives 0.", "Expected payout = 2."],
        R`A $100 prize with chance 0.01 has expected value $1.`),
      step("customers arriving", ["Count events in a fixed window at a constant average rate.", "That is Poisson.", "Binomial counts successes in a fixed number of trials."],
        R`Typos per page → Poisson; heads in 10 flips → binomial.`),
      step("Expected clicks", ["For a binomial, expected value is n × p.", "200 customers with p = 0.05 give 10.", "That is the long-run average, not a guaranteed count."],
        R`100 trials with p = 0.2 have expected value 20.`),
      step("μ ± 2σ", ["The 68–95–99.7 rule gives the area within 1, 2 and 3 standard deviations.", "Two standard deviations hold about 95%.", "So shade out to μ ± 2σ."],
        R`About 68% lies within μ ± 1σ.`),
      step("z-score", ["A z-score counts standard deviations from the mean.", "Subtract the mean, then divide by the standard deviation.", "(86 − 70)/8 = 2."],
        R`A score of 54 with μ = 70 and σ = 8 has z = −2.`)
    ],
    "descriptive-statistics": [
      step("What is the median", ["Sort the data.", "The median is the middle value.", "The mean is the sum divided by the count."],
        R`For 1, 2, 9: median 2, mean 4, the mean is pulled by 9.`),
      step("outlier", ["The IQR is the spread of the middle half of the data.", "Compute Q3 − Q1.", "Outliers lie beyond 1.5 × IQR from the quartiles."],
        R`If Q1 = 10 and Q3 = 20, the IQR is 10.`)
    ],
    "inferential-statistics": [
      step("10,000 users", ["Larger samples average out random noise.", "The standard error shrinks like 1/√n.", "The distribution narrows."],
        R`Quadrupling n halves the standard error.`),
      step("30 minutes", ["The standard error measures how much the sample mean varies.", "It is σ divided by the square root of n.", "Larger n makes it smaller."],
        R`With σ = 20 and n = 25, the standard error is 4.`),
      step("histogram of sample means", ["A sampling distribution describes a statistic over many samples.", "The CLT says it becomes roughly normal as n grows.", "Its spread is σ/√n."],
        R`With n = 100 and σ = 10, the standard error is 1.`)
    ],
    "confidence-intervals": [
      step("SE = 0.15", ["The interval is estimate ± margin of error.", "Margin = critical value × standard error.", "For 95% with a large sample, use about 1.96."],
        R`If the mean is 50 and the margin is 3, the interval is [47, 53].`),
      step("Which statement about a 95% CI", ["A 95% interval procedure captures the true value in 95% of repeated samples.", "It does not mean a 95% chance for this fixed interval.", "The interval varies; the parameter does not."],
        R`Across 100 experiments, about 95 of the intervals contain the truth.`)
    ],
    "skewness-kurtosis": [
      step("right-skewed distribution", ["A long right tail pulls the mean above the median.", "That is positive skew.", "A long left tail gives negative skew."],
        R`Incomes have positive skew, a few high values pull the mean up.`),
      step("excess kurtosis", ["Kurtosis describes the tails.", "Heavy tails mean more extreme values than normal.", "That raises kurtosis."],
        R`Data with many rare extremes has high kurtosis.`)
    ],
    "hypothesis-testing": [
      step("With p ≈ 0.011", ["State the null: no effect or difference.", "Measure how surprising the data is if the null were true, the p-value.", "If p is below the threshold, reject the null."],
        R`p = 0.03 with a 0.05 threshold → reject the null.`),
      step("p = 0.03 means", ["The p-value is not the chance the null is true.", "It is the chance of data this extreme, assuming the null.", "That distinction matters."],
        R`p = 0.02 means such data is rare under the null, not that the null has 2% probability.`),
      step("A/B test says", ["False rejection is a Type I error.", "Missing a real effect is a Type II error.", "Lowering the threshold trades one against the other."],
        R`A strict medical cutoff makes fewer false alarms but misses more real cases.`)
    ],
    "statistical-tests": [
      step("(60-50)^2", ["A chi-square test compares observed counts with expected counts.", "Sum (observed − expected)² / expected.", "Large values mean a poor fit."],
        R`If expected 50 but observed 80, that cell contributes 18.`)
    ],
    "correlation": [
      step("Pearson's r is about", ["Pearson measures linear association with standardized products.", "It ranges from −1 to +1.", "Zero means no linear trend, not no relationship."],
        R`A perfect upward line gives r = 1; a perfect downward line gives r = −1.`),
      step("share of variance", ["Square the correlation to get the share of variance explained by a linear fit.", "r = 0.6 gives r² = 0.36.", "The rest is other factors and noise."],
        R`r = 0.5 means about 25% of variance is explained linearly.`),
      step("Spearman", ["Spearman uses ranks instead of raw values.", "It still ranges from −1 to +1.", "It handles monotonic but curved relationships."],
        R`For a monotonic curve, Spearman is often higher than Pearson.`),
      step("Most likely explanation", ["Correlation measures association, not causation.", "A third variable can drive both.", "Only an experiment can establish cause."],
        R`Ice cream and drowning both rise in summer, heat drives both.`)
    ],
    "linear-regression": [
      step("100 m² flat (in", ["The line is price = 50 + 3 × size.", "Replace size with 100: 3 × 100 = 300.", "Add the intercept: 50 + 300 = 350."],
        R`For a 60 m² flat: $50 + 3 \times 60 = 230$ thousand.`),
      step("slope 3 mean", ["The slope multiplies x.", "Raise x by 1 and the prediction rises by the slope.", "So one more m² goes with about 3 thousand more."],
        R`In score = 42.6 + 9.2 × hours, one more hour goes with about 9.2 more points.`),
      step("residual?", ["Residual = actual − predicted.", "Actual 340, predicted 350.", "340 − 350 = −10 (negative: the line guessed too high)."],
        R`Actual 75, predicted 70: residual $= +5$, the line guessed too low.`),
      step("SS_{res} = 20", ["Divide the leftover error by the total spread: 20 / 100 = 0.2.", "That is the share the line does not explain.", "R² = 1 − 0.2 = 0.8."],
        R`$SS_{res}=45$, $SS_{tot}=60$: $R^2 = 1 - 0.75 = 0.25$.`),
      step("U-shape", ["A good residual plot has no shape.", "A U-shape means the errors depend on where you are on the line.", "That points to a curve the straight line cannot follow."],
        R`Fuel use vs speed is U-shaped; a straight line leaves a U in its residuals. Adding speed² fixes it.`),
      step("What is this called", ["Look at how the spread changes, not the centre.", "Narrow on the left and wide on the right is a funnel.", "A changing spread is unequal variance (heteroscedasticity)."],
        R`Spending vs income: rich households vary much more, so residuals fan out. Modelling log(spending) evens them.`),
      step("adding 1 m²", ["Ask how the data were collected.", "Listings are observational: size travels with location, age and more.", "So the coefficient shows association, not cause."],
        R`Shoe size predicts reading score in children, because both grow with age, not because feet help reading.`)
    ],
    "test-assumptions": [
      step("an assumption of the two-sample", ["List what the t-test needs: independence, roughly normal means, and (Student's) similar spreads.", "Group size is not on the list.", "Unequal sizes are allowed."],
        R`A t-test on 25 vs 60 people is fine if the other assumptions hold.`),
      step("What went wrong", ["Ask: is each value from a different unit?", "Here the same 40 users appear before and after.", "Paired data → paired t-test on the differences."],
        R`Blood pressure of 12 patients before and after a drug: use a paired test.`),
      step("Which test fits best", ["Compare the spreads: 1 vs 4 is a big gap.", "Unequal sizes make a pooled test worse.", "Welch's t-test handles unequal variances."],
        R`In SciPy: stats.ttest_ind(a, b, equal_var=False).`),
      step("A good choice is", ["Small sample + skew + outlier: the normal shortcut is unsafe.", "Ranks ignore how far the outlier is.", "Mann–Whitney U compares two groups by rank."],
        R`Times 3, 4, 5, 90 → ranks 1, 2, 3, 4; the 90 counts no more than a 6 would.`),
      step("sensible reading", ["With very large n, any tiny difference from normal gives a small p.", "The plot looks bell-shaped, so the deviation is small.", "For means, the CLT makes the t-test robust."],
        R`n = 50,000 heights: Shapiro rejects, yet the mean's t-interval is still accurate.`),
      step("Row total 20", ["Expected count = row total × column total ÷ grand total.", "20 × 30 = 600, and 600 / 200 = 3.", "3 is below 5, so the chi-square shortcut is shaky."],
        R`Row 50, column 40, total 200: $50 \times 40 / 200 = 10$, which is fine.`)
    ],
    "sampling": [
      step("suffers mainly from", ["A sample that does not reflect the population gives biased estimates.", "Random sampling reduces that risk.", "Check who is missing."],
        R`Surveying only your friends biases the result toward their views.`),
      step("stratified sample of 500", ["Split the population into groups, then sample within each.", "That is stratified sampling.", "It guarantees every group appears."],
        R`Sample 50 men and 50 women rather than relying on a random draw.`)
    ],
    "nonparametric": [
      step("Rank the values", ["Rank all the values from smallest to largest.", "Compare the sum of ranks between groups.", "That is the Mann–Whitney idea."],
        R`If one group has most of the high ranks, its values tend to be larger.`)
    ],
    "derivatives": [
      step("speed at exactly", ["A derivative is the slope of the tangent line.", "It is the limit of Δy divided by Δx as Δx shrinks.", "For $x^2$ the slope at x is $2x$."],
        R`At $x=3$, the slope of $x^2$ is 6.`),
      step("Derivative of", ["Apply the power rule: bring down the exponent and reduce it by one.", "The derivative of $x^3$ is $3x^2$.", "Constants differentiate to 0."],
        R`$\frac{d}{dx}(5x^2+3) = 10x$.`),
      step("f smallest", ["A derivative of 0 marks a flat spot.", "It can be a minimum, maximum or saddle.", "Check the second derivative or nearby values."],
        R`At $x=0$, $x^2$ has a minimum with slope 0.`)
    ],
    "partial-derivatives": [
      step("treat $a$ as", ["Treat every variable except one as constant.", "Differentiate with respect to that variable.", "Repeat for each variable."],
        R`For $f(x,y)=x^2y$: $\partial f/\partial x=2xy$, $\partial f/\partial y=x^2$.`)
    ],
    "gradient": [
      step("x^2 + 3y^2", ["Collect the partials into a vector.", "That vector is the gradient.", "It points in the direction of steepest increase."],
        R`For $f=x^2+y^2$, the gradient is $[2x,2y]$.`),
      step("at $(1, 2)$", ["Evaluate the gradient at the given point.", "Plug the coordinates into each partial derivative.", "That gives the local direction of steepest rise."],
        R`At $(1,2)$ for $f=x^2+y^2$, the gradient is $[2,4]$.`),
      step("go down fastest", ["Collect all partial derivatives into one vector.", "It points in the direction of steepest increase.", "Moving against it reduces the function fastest."],
        R`For $f=x^2+y^2$, the gradient is $[2x,2y]$, radially outward.`),
      step("length of the gradient", ["At the minimum the gradient is zero.", "Taking another step changes nothing.", "That is a natural stopping point."],
        R`For $f(x)=x^2$, the gradient is 0 at $x=0$.`)
    ],
    "gradient-descent": [
      step("after one step", ["Start at a point.", "Compute the gradient there.", "Step in the opposite direction, scaled by the learning rate.", "Repeat until the steps become tiny."],
        R`With a small learning rate you take many small steps; with a large one you may overshoot.`),
      step("After the second step", ["Multiply the learning rate by the gradient, then subtract it from the current point.", "Repeat and watch the loss fall.", "Track the values to see convergence."],
        R`From $x=1$ on $x^2$ with rate 0.1: next point is $1-0.1(2)=0.8$.`),
      step("too large", ["A very large learning rate can jump past the minimum and diverge.", "A very small one converges slowly.", "Choose a rate that lowers the loss steadily."],
        R`If the loss grows after each step, lower the learning rate.`)
    ],
    "chain-rule": [
      step("(3x+1)^2", ["Work from the outside in.", "Differentiate the outer function, keeping the inner one intact.", "Multiply by the derivative of the inner function."],
        R`For $(3x+1)^2$: $2(3x+1)\cdot3 = 6(3x+1)$.`),
      step("at $x = 1$", ["Identify the inner function first.", "Differentiate the outer function evaluated at the inner one.", "Multiply by the inner derivative."],
        R`For $\sin(x^2)$: $\cos(x^2)\cdot2x$.`),
      step("10 layers", ["Backprop applies the chain rule layer by layer.", "Each layer receives the gradient from the layer after it.", "Multiply by its own local derivative and pass it back."],
        R`An early weight's gradient depends on every downstream layer.`)
    ],
    "jacobian-hessian": [
      step("Jacobian shape", ["The Jacobian has one row per output and one column per input.", "The Hessian is always square.", "Both collect derivatives, at different orders."],
        R`Three outputs and two inputs give a 3×2 Jacobian.`),
      step("Its Jacobian", ["List every output as a function of every input.", "Row i holds the partials of output i.", "All those rows form the Jacobian."],
        R`For $f=[x+y,xy]$, the Jacobian is $[[1,1],[y,x]]$.`),
      step("f_{yy}", ["Take the gradient, then differentiate each component again.", "The result is a square matrix of second derivatives.", "It describes curvature."],
        R`For $f=x^2+y^2$, the Hessian is $[[2,0],[0,2]]$.`),
      step("at the origin", ["Positive curvature in every direction means a local minimum.", "Negative in every direction means a maximum.", "Mixed signs mean a saddle."],
        R`A bowl is positive-definite; a saddle has both signs.`)
    ],
    "integrals-auc": [
      step("exact area", ["An integral adds infinitely many tiny slices.", "The area under a curve from a to b is that sum.", "The fundamental theorem links it to the antiderivative."],
        R`$\int_0^1 2x\,dx = [x^2]_0^1 = 1$.`),
      step("wait between 2 and 5", ["For a continuous density, area from a to b is the probability.", "Total area under a density is 1.", "Use the CDF to get the area up to b."],
        R`For uniform [0,1], P(0.2 < X < 0.5) = 0.3.`),
      step("AUC = 0.85", ["AUC is the chance a random positive outranks a random negative.", "1 is perfect, 0.5 is random.", "It ignores the chosen threshold."],
        R`If every positive scores above every negative, AUC = 1.`)
    ]
  };

  function html(s) { return String(s == null ? "" : s); }

  Object.keys(SUPPORT).forEach(lessonId => {
    const steps = window.GUIDED[lessonId];
    if (!steps) return;
    const asks = steps.filter(s => s.ask).map(s => s.ask);
    SUPPORT[lessonId].forEach(add => {
      const hits = asks.filter(a => html(a.q).includes(add.key));
      if (hits.length !== 1) { console.warn("explanations: key", add.key, "in", lessonId, "matched", hits.length, "questions"); return; }
      const a = hits[0];
      if (!a.route && add.route) a.route = add.route;
      if (!a.example && add.example) a.example = add.example;
    });
    steps.forEach(s => {
      if (!s.ask) return;
      // Fallback: still give the learner a way in and a second look.
      if (!s.ask.route) {
        const parts = [];
        if (s.ask.hint) parts.push(html(s.ask.hint).replace(/^Hint:\s*/i, ""));
        if (s.ask.explain) parts.push(html(s.ask.explain).replace(/<[^>]+>/g, "").trim());
        const ans = s.ask.type === "choice"
          ? (s.ask.options ? html(s.ask.options[s.ask.answer]) : "")
          : html(s.ask.answer);
        parts.push("The answer is " + ans + ".");
        s.ask.route = parts.length ? parts : ["Work through the numbers in the question, one step at a time."];
      }
      if (!s.ask.example) {
        const nextQ = steps.slice(steps.indexOf(s) + 1).find(x => x.ask);
        const src = nextQ && nextQ.ask ? nextQ.ask : s.ask;
        const q = html(src.q).replace(/<[^>]+>/g, "").trim();
        s.ask.example = "Try the same idea again: " + q + " Work it out in the same order as the steps above, then compare with the answer shown there.";
      }
    });
  });
})();
