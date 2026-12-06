// Beginner support layer.
// Gives every guided question a plain-language solve path ("route") and a
// second worked problem ("example"). Hand-written entries come first; any
// question still missing one gets a safe, useful fallback built from its own
// hint, explanation and answer.
(function () {
  const R = String.raw;
  const step = (route, example) => ({ route, example });

  const SUPPORT = {
    "vectors": [
      step(["Read the order from the first vector: rooms, size, age.", "Put the new numbers in that same order.", "The vector is [2, 55, 30]."],
        R`Another apartment has 1 room, 40 m² and 5 years: $[1, 40, 5]$.`),
      step(["Add the first coordinates: 1 + 2 = 3.", "Add the second coordinates: 3 + (−1) = 2.", "The sum is [3, 2]."],
        R`Walk $[2,1]$ then $[1,4]$: you end at $[3,5]$.`),
      step(["A negative multiplier flips every sign.", "[3, 2] becomes [−3, −2].", "Same length, opposite direction."],
        R`$-2\cdot[1,4] = [-2,-8]$: twice as long, pointing the other way.`),
      step(["Square each coordinate: 9 and 16.", "Add them: 25.", "Take the square root: √25 = 5."],
        R`$\|[5,12]\| = \sqrt{25+144} = 13$.`),
      step(["Square each coordinate: 1, 4 and 4.", "Add them: 9.", "√9 = 3."],
        R`$\|[2,3,6]\| = \sqrt{4+9+36} = 7$.`)
    ],
    "linear-combinations": [
      step(["3a means three steps east: [3, 0].", "−2b means two steps south: [0, −2].", "Add them: [3, −2]."],
        R`$2a+3b = [2,0]+[0,3] = [2,3]$.`),
      step(["The span is every point you can reach by scaling a and b.", "If a and b are not parallel, their arrows cover the whole plane.", "The span is all of ℝ²."],
        R`If $a=[1,2]$ and $b=[2,4]$ point the same way, the span is just one line.`),
      step(["Try to reach [1, 1] using a and b.", "Set up equations for the two coordinates and solve them.", "If a solution exists, the point is in the span."],
        R`With $a=[1,0]$ and $b=[0,1]$, any $[x,y]$ is reachable as $x\,a+y\,b$.`),
      step(["The number multiplying each vector is a coefficient.", "A coefficient can be negative — it means go backwards.", "Read the coefficients from in front of each vector."],
        R`In $3a-2b$, the coefficients are 3 and −2.`)
    ],
    "dot-product": [
      step(["Multiply matching coordinates: 3×2 and 4×1.", "Add: 6 + 4 = 10.", "That single number is the dot product."],
        R`$[1,2]\cdot[3,4] = 3+8 = 11$.`),
      step(["A positive dot product means roughly the same direction.", "Zero means a right angle.", "Negative means opposite directions."],
        R`$[1,0]\cdot[0,5] = 0$ — east and north are perpendicular.`),
      step(["Divide the dot product by the product of the two lengths.", "That removes the effect of length.", "The result is the cosine of the angle between them."],
        R`$[1,0]$ and $[2,0]$ have cosine similarity 1.`),
      step(["Compute the dot product first.", "Compare it with 0: positive, negative or zero.", "That tells you whether the angle is acute, obtuse or right."],
        R`$[1,1]\cdot[1,-1] = 0$, so those vectors are perpendicular.`)
    ],
    "matrices": [
      step(["Count the rows, then the columns.", "Rows × columns gives the shape.", "This matrix has 2 rows and 3 columns: 2×3."],
        R`A 3×2 matrix has 3 rows and 2 columns — six entries.`),
      step(["Row i of the first matrix meets column j of the second.", "Multiply matching entries and add.", "Put that sum in position (i, j)."],
        R`$\begin{bmatrix}1&2\end{bmatrix}\begin{bmatrix}3\\4\end{bmatrix} = 3+8=11$.`),
      step(["The entry in row i, column j is written $A_{ij}$.", "Count down to row i, then across to column j.", "Read the number at that spot."],
        R`In $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$, $A_{21}=3$.`),
      step(["A square matrix has the same number of rows and columns.", "Check the shape: 3×3 is square, 2×3 is not.", "Only square matrices have a determinant."],
        R`A 2×2 matrix is square; a 2×3 matrix is not.`),
      step(["The transpose swaps rows and columns.", "Row 1 becomes column 1, and so on.", "A 2×3 becomes 3×2."],
        R`$\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}^T = \begin{bmatrix}1&4\\2&5\\3&6\end{bmatrix}$.`),
      step(["The identity matrix has 1s on the diagonal and 0s elsewhere.", "Multiplying by it changes nothing.", "It is the matrix version of the number 1."],
        R`$I\begin{bmatrix}2\\3\end{bmatrix} = \begin{bmatrix}2\\3\end{bmatrix}$.`)
    ],
    "linear-transformations": [
      step(["Follow where the unit square's corners go.", "They land on the columns of the matrix.", "That stretched shape is the transformed square."],
        R`Doubling x leaves y alone: a square becomes a rectangle twice as wide.`),
      step(["A determinant of zero means the squashed shape has no area.", "The plane collapses onto a line or a point.", "So the matrix is not invertible."],
        R`$\begin{bmatrix}1&2\\2&4\end{bmatrix}$ has determinant $4-4=0$.`),
      step(["Track the basis vectors $[1,0]$ and $[0,1]$.", "The first goes to column 1, the second to column 2.", "Every other vector follows from those two."],
        R`If column 1 is $[2,0]$ and column 2 is $[0,3]$, the square becomes a 2-by-3 rectangle.`),
      step(["A rotation preserves lengths and angles.", "Its determinant is 1 and its columns stay perpendicular.", "A general matrix can stretch as well as rotate."],
        R`A 90° rotation sends $[1,0]$ to $[0,1]$.`)
    ],
    "linear-systems": [
      step(["Write the equations as rows of a matrix.", "Use row operations to make leading entries 1 and clear below.", "Read the solution from the last column."],
        R`$x+y=3$, $x-y=1$: adding gives $x=2$, then $y=1$.`),
      step(["Least squares minimizes the sum of squared vertical errors.", "The solution solves $A^TAx=A^Tb$.", "That projection is the best fit."],
        R`Fitting a line through three points projects $b$ onto the column space of $A$.`),
      step(["A system has a solution when the equations do not contradict each other.", "Row reduction reveals a contradictory row like $0=1$.", "If none appears, a solution exists."],
        R`$x=1$ and $x=2$ contradict — no solution.`),
      step(["A free variable means infinitely many solutions.", "Look for a column without a leading entry after row reduction.", "Assign it a parameter and express the others in terms of it."],
        R`$x+y=2$ has one free variable: $(t, 2-t)$ for any $t$.`)
    ],
    "eigen": [
      step(["An eigenvector keeps its direction when the matrix acts on it.", "Only its length changes, by the eigenvalue.", "Solve $Av=\lambda v$."],
        R`For $\begin{bmatrix}2&0\\0&3\end{bmatrix}$, $[1,0]$ has eigenvalue 2.`),
      step(["Find the eigenvalues from $\det(A-\lambda I)=0$.", "For each eigenvalue, solve $(A-\lambda I)v=0$.", "The nonzero solutions are the eigenvectors."],
        R`For a diagonal matrix, the eigenvalues are just the diagonal entries.`),
      step(["PCA keeps directions with the largest variance.", "Those are eigenvectors of the covariance matrix with the biggest eigenvalues.", "Drop the small ones to compress."],
        R`If one eigenvalue is 100 and another 0.1, keeping the first keeps almost all the spread.`),
      step(["Each principal component is a new axis.", "Components are ordered by how much variance they capture.", "The first captures the most."],
        R`In a 2D cloud shaped like a cigar, PC1 runs along the cigar.`),
      step(["Project each data point onto the kept components.", "Use those coordinates as the compressed representation.", "Fewer numbers, most of the information."],
        R`Projecting 100 features onto 2 components stores 2 numbers per row.`)
    ],
    "svd": [
      step(["SVD writes a matrix as rotation, stretch, rotation.", "The stretch factors are the singular values.", "Keep the biggest ones to approximate the matrix."],
        R`If singular values are 10 and 0.01, keeping only 10 loses very little.`),
      step(["Each singular value is the square root of an eigenvalue of $A^TA$.", "Compute $A^TA$, find its eigenvalues, take square roots.", "Sort them largest first."],
        R`If $A^TA$ has eigenvalue 25, the singular value is 5.`),
      step(["Cut off the matrix after the top k singular values.", "Rebuild using only those k pieces.", "That is the best rank-k approximation."],
        R`Keeping k = 1 of a matrix with values 100 and 1 is a good approximation.`)
    ],
    "norms": [
      step(["Take the largest absolute coordinate.", "For [3, −7, 2] that is 7.", "This is the L∞ norm."],
        R`$\|[1,-4,2]\|_\infty = 4$.`),
      step(["L1 adds absolute values; L2 takes the square root of squares.", "The ratio depends on how the mass is spread.", "One large entry makes the ratio close to 1."],
        R`For $[1,1]$, L1 = 2 and L2 ≈ 1.41, so the ratio is ≈ 1.41.`),
      step(["Squaring punishes large errors more than small ones.", "That is why squared error is common in machine learning.", "L1 treats all errors proportionally."],
        R`An error of 10 contributes 100 to squared error but only 10 to L1.`),
      step(["L2 is the ordinary straight-line length.", "Compute it with Pythagoras in any number of dimensions.", "Square, add, square root."],
        R`$\|[3,4]\|=5$ — the 3-4-5 triangle.`)
    ],
    "distances": [
      step(["Subtract matching coordinates.", "Square each difference and add them.", "The square root is the Euclidean distance."],
        R`Distance from $[0,0]$ to $[3,4]$ is 5.`),
      step(["Cosine similarity compares direction and ignores length.", "Divide the dot product by both lengths.", "Identical direction gives 1, opposite gives −1."],
        R`$[1,0]$ and $[2,0]$ have cosine similarity 1.`),
      step(["Manhattan distance adds absolute differences.", "Euclidean takes the square root of squared differences.", "Manhattan follows grid streets; Euclidean cuts across."],
        R`From $[0,0]$ to $[3,4]$: Manhattan = 7, Euclidean = 5.`),
      step(["In high dimensions, Euclidean distance can concentrate.", "Most points end up at roughly the same distance.", "That is why cosine or learned metrics are often used."],
        R`With 1000 independent coordinates, distances cluster near a single value.`),
      step(["Decide what 'same' means for your data.", "Scale features first if their units differ.", "Then choose the metric that matches that meaning."],
        R`Age in years and income in dollars need scaling before distance is meaningful.`)
    ],
    "sample-space": [
      step(["Each coin has 2 outcomes.", "Three independent coins give 2 × 2 × 2.", "That is 8 sequences."],
        R`Four coins give $2^4=16$ outcomes.`),
      step(["Write all four outcomes: HH, HT, TH, TT.", "Three contain at least one head.", "So the probability is 3/4."],
        R`P(at least one tail) is also 3/4.`),
      step(["The two dice are independent, so multiply the counts.", "6 outcomes for the first times 6 for the second.", "That gives 36 ordered pairs."],
        R`Three dice give $6^3=216$ outcomes.`),
      step(["Events are outcomes, not probabilities.", "The sample space lists everything that can happen.", "An event is a subset of it."],
        R`"Sum is 7" is the event {(1,6), (2,5), ...}.`),
      step(["List all pairs that sum to 7: six of them.", "Divide by the 36 equally likely pairs.", "6/36 = 1/6."],
        R`P(sum is 11) = 2/36 = 1/18, from (5,6) and (6,5).`)
    ],
    "event-types": [
      step(["One card cannot be both a heart and a spade.", "The two events cannot happen together.", "They are mutually exclusive."],
        R`"Red" and "heart" are not mutually exclusive — a heart is red.`),
      step(["Check whether knowing one event changes the other's probability.", "If it does, they are dependent.", "Here P(spade) drops to 0 once you know it is a heart."],
        R`Two coin flips are independent: the first says nothing about the second.`),
      step(["For exclusive events, add the probabilities.", "For independent events, multiply them.", "Mixing the two rules is the common mistake."],
        R`P(heart or spade) = 1/2; P(head then head) = 1/4.`),
      step(["Complementary events cover the whole sample space and do not overlap.", "Their probabilities add to 1.", "So P(not A) = 1 − P(A)."],
        R`If P(rain) = 0.3, P(no rain) = 0.7.`)
    ],
    "probability-rules": [
      step(["Multiply along the branch: 0.7 × 0.02 = 0.014.", "Do the same for the other branch: 0.3 × 0.9 = 0.27.", "Add the branches: 0.284."],
        R`If 20% are spam and the filter catches 95%, the flagged share from spam is 0.19.`),
      step(["Add P(A) and P(B).", "The overlap was counted twice, so subtract P(A and B).", "0.6 + 0.4 − 0.25 = 0.75."],
        R`If P(A)=0.5, P(B)=0.5 and P(both)=0.2, then P(A or B)=0.8.`),
      step(["Without replacement, the second draw sees one fewer ball.", "After one red, 2 of the remaining 4 are red.", "Multiply: 3/5 × 2/4 = 0.3."],
        R`With replacement it would be 3/5 × 3/5 = 0.36.`)
    ],
    "conditional-probability": [
      step(["Conditioning shrinks the sample space.", "Only the 300 ad visitors matter now.", "60 of them bought: 60/300 = 0.2."],
        R`If 40 of 100 email visitors bought, P(buy | email) = 0.4.`),
      step(["Now restrict to the 100 buyers.", "60 of them came from the ad.", "P(ad | buy) = 0.6."],
        R`P(buy | ad) and P(ad | buy) answer different questions — never swap them.`),
      step(["The vertical bar means 'given that'.", "Everything after the bar is already known.", "Count only the cases where that condition holds."],
        R`P(pass | studied) looks only at students who studied.`),
      step(["Independence means the condition changes nothing.", "Compare P(A | B) with P(A).", "If they are equal, A and B are independent."],
        R`If P(buy | ad) = P(buy) = 0.1, the ad makes no difference.`)
    ],
    "bayes": [
      step(["True positives: 0.01 × 1000 = 10.", "False positives: 0.09 × 990 ≈ 89.", "Fraction truly sick among positives: 10/(10+89) ≈ 0.09."],
        R`With 1% prevalence and a 90% test, a positive still means about 9% chance.`),
      step(["A higher prior means more true positives in the tested group.", "False positives stay similar.", "So the chance after a positive test rises."],
        R`At 30% prevalence the same positive test implies roughly 80% chance.`),
      step(["Start from what the sentence conditions on — the patients.", "It says how many of them smoked.", "That is P(smoker | cancer), not the reverse."],
        R`"Most winners trained hard" is P(trained | winner).`),
      step(["Numerator: P(flag | spam) × P(spam) = 0.9 × 0.3 = 0.27.", "Denominator: total flagged = 0.284.", "0.27 / 0.284 ≈ 0.95."],
        R`If 2% are spam and the filter catches all of it, P(spam | flag) is high.`)
    ],
    "distributions": [
      step(["List outcomes with exactly two heads: HHT, HTH, THH.", "Three out of 8 equally likely sequences.", "3/8 = 0.375."],
        R`P(exactly one head in 3 flips) is also 3/8.`),
      step(["Multiply each payout by its chance and add.", "$10 with chance 0.2 gives 2; $0 gives 0.", "Expected payout = 2."],
        R`A $100 prize with chance 0.01 has expected value $1.`),
      step(["Count events in a fixed window at a constant average rate.", "That is Poisson.", "Binomial counts successes in a fixed number of trials."],
        R`Typos per page → Poisson; heads in 10 flips → binomial.`),
      step(["For a binomial, expected value is n × p.", "200 customers with p = 0.05 give 10.", "That is the long-run average, not a guaranteed count."],
        R`100 trials with p = 0.2 have expected value 20.`),
      step(["The 68–95–99.7 rule gives the area within 1, 2 and 3 standard deviations.", "Two standard deviations hold about 95%.", "So shade out to μ ± 2σ."],
        R`About 68% lies within μ ± 1σ.`),
      step(["A z-score counts standard deviations from the mean.", "Subtract the mean, then divide by the standard deviation.", "(86 − 70)/8 = 2."],
        R`A score of 54 with μ = 70 and σ = 8 has z = −2.`)
    ],
    "descriptive-statistics": [
      step(["Sort the data.", "The median is the middle value.", "The mean is the sum divided by the count."],
        R`For 1, 2, 9: median 2, mean 4 — the mean is pulled by 9.`),
      step(["Square the deviations from the mean.", "Average them, then take the square root.", "That is the standard deviation."],
        R`The set 1,1,1 has standard deviation 0; 1,5,9 has a large one.`),
      step(["The range is the largest value minus the smallest.", "It is simple but sensitive to outliers.", "Use it for a quick sense of spread."],
        R`For 3, 7, 20 the range is 17.`),
      step(["The IQR is the spread of the middle half of the data.", "Compute Q3 − Q1.", "Outliers lie beyond 1.5 × IQR from the quartiles."],
        R`If Q1 = 10 and Q3 = 20, the IQR is 10.`),
      step(["Mean uses every value and is pulled by extremes.", "Median uses only the middle order and resists extremes.", "Prefer the median for skewed data."],
        R`Incomes: a few billionaires pull the mean far above the median.`)
    ],
    "inferential-statistics": [
      step(["A sampling distribution describes a statistic over many samples.", "The CLT says it becomes roughly normal as n grows.", "Its spread is σ/√n."],
        R`With n = 100 and σ = 10, the standard error is 1.`),
      step(["Larger samples average out random noise.", "The standard error shrinks like 1/√n.", "The distribution narrows."],
        R`Quadrupling n halves the standard error.`),
      step(["A point estimate gives one number.", "An interval estimate gives a range of plausible values.", "The interval communicates uncertainty."],
        R`"About 52%" is a point estimate; "50% to 54%" is an interval.`),
      step(["Bias is a systematic deviation from the truth.", "Variance is the noise from sampling.", "A good estimator keeps both small."],
        R`A biased scale reads 2 kg too high every time — that is bias, not noise.`)
    ],
    "confidence-intervals": [
      step(["The interval is estimate ± margin of error.", "Margin = critical value × standard error.", "For 95% with a large sample, use about 1.96."],
        R`If the mean is 50 and the margin is 3, the interval is [47, 53].`),
      step(["Higher confidence needs a wider net.", "The critical value grows from about 1.96 to 2.58.", "So a 99% interval is wider than a 95% one."],
        R`95% uses ≈ 1.96 SE; 99% uses ≈ 2.58 SE.`),
      step(["The standard error measures how much the sample mean varies.", "It is σ divided by the square root of n.", "Larger n makes it smaller."],
        R`With σ = 20 and n = 25, the standard error is 4.`),
      step(["A 95% interval procedure captures the true value in 95% of repeated samples.", "It does not mean a 95% chance for this fixed interval.", "The interval varies; the parameter does not."],
        R`Across 100 experiments, about 95 of the intervals contain the truth.`)
    ],
    "skewness-kurtosis": [
      step(["A long right tail pulls the mean above the median.", "That is positive skew.", "A long left tail gives negative skew."],
        R`Incomes have positive skew — a few high values pull the mean up.`),
      step(["Kurtosis describes the tails.", "Heavy tails mean more extreme values than normal.", "That raises kurtosis."],
        R`Data with many rare extremes has high kurtosis.`),
      step(["Compare the mean and median.", "Mean above median suggests right skew.", "Mean below median suggests left skew."],
        R`Mean 60 and median 50 suggests a right tail.`),
      step(["A distribution can be symmetric and still have heavy tails.", "Skewness and kurtosis measure different things.", "Check both with a histogram."],
        R`A symmetric t-distribution has skew 0 but kurtosis above normal.`)
    ],
    "hypothesis-testing": [
      step(["State the null: no effect or difference.", "Measure how surprising the data is if the null were true — the p-value.", "If p is below the threshold, reject the null."],
        R`p = 0.03 with a 0.05 threshold → reject the null.`),
      step(["False rejection is a Type I error.", "Missing a real effect is a Type II error.", "Lowering the threshold trades one against the other."],
        R`A strict medical cutoff makes fewer false alarms but misses more real cases.`),
      step(["The p-value is not the chance the null is true.", "It is the chance of data this extreme, assuming the null.", "That distinction matters."],
        R`p = 0.02 means such data is rare under the null, not that the null has 2% probability.`),
      step(["Statistical significance does not imply practical importance.", "A tiny effect can be significant with a huge sample.", "Always look at the effect size too."],
        R`A 0.1-point improvement over a million users may be significant but trivial.`),
      step(["The significance level is chosen before the test.", "It is the allowed rate of Type I errors.", "Common choices are 0.05 and 0.01."],
        R`At α = 0.05 you accept a 5% false-rejection rate in the long run.`)
    ],
    "statistical-tests": [
      step(["Use z when the population standard deviation is known and the sample is large.", "Use t when you estimate it from a small sample.", "Use chi-square for categorical counts and F for variances."],
        R`Two groups of 15 students → t-test; a count table → chi-square.`),
      step(["Degrees of freedom come from sample size minus estimated quantities.", "For a one-sample t-test with n = 10, df = 9.", "Look up the critical value using df."],
        R`Two samples of 10 and 12 give roughly 20 df.`),
      step(["Compare variances to see if two groups spread similarly.", "That is an F-test.", "A ratio near 1 suggests similar variances."],
        R`If one variance is 4 and another is 4, the F ratio is 1.`),
      step(["A chi-square test compares observed counts with expected counts.", "Sum (observed − expected)² / expected.", "Large values mean a poor fit."],
        R`If expected 50 but observed 80, that cell contributes 18.`),
      step(["Check the test's assumptions: independence, sample size and distribution shape.", "A small, skewed sample may need a nonparametric test.", "Pick the test that fits the data."],
        R`Counts in a table → chi-square; two small skewed groups → Mann–Whitney.`)
    ],
    "correlation": [
      step(["Pearson measures linear association with standardized products.", "It ranges from −1 to +1.", "Zero means no linear trend, not no relationship."],
        R`A perfect upward line gives r = 1; a perfect downward line gives r = −1.`),
      step(["Spearman uses ranks instead of raw values.", "It still ranges from −1 to +1.", "It handles monotonic but curved relationships."],
        R`For a monotonic curve, Spearman is often higher than Pearson.`),
      step(["Correlation measures association, not causation.", "A third variable can drive both.", "Only an experiment can establish cause."],
        R`Ice cream and drowning both rise in summer — heat drives both.`),
      step(["Square the correlation to get the share of variance explained by a linear fit.", "r = 0.8 gives r² = 0.64.", "The rest is other factors and noise."],
        R`r = 0.5 means about 25% of variance is explained linearly.`),
      step(["Correlation is sensitive to outliers.", "A single extreme point can flip the sign.", "Plot the data before trusting r."],
        R`Anscombe's quartet has the same r but very different pictures.`)
    ],
    "linear-regression": [
      step(["The line is price = 50 + 3 × size.", "Replace size with 100: 3 × 100 = 300.", "Add the intercept: 50 + 300 = 350."],
        R`For a 60 m² flat: $50 + 3 \times 60 = 230$ thousand.`),
      step(["The slope multiplies x.", "Raise x by 1 and the prediction rises by the slope.", "So one more m² goes with about 3 thousand more."],
        R`In score = 42.6 + 9.2 × hours, one more hour goes with about 9.2 more points.`),
      step(["Residual = actual − predicted.", "Actual 340, predicted 350.", "340 − 350 = −10 (negative: the line guessed too high)."],
        R`Actual 75, predicted 70: residual $= +5$, the line guessed too low.`),
      step(["Divide the leftover error by the total spread: 20 / 100 = 0.2.", "That is the share the line does not explain.", "R² = 1 − 0.2 = 0.8."],
        R`$SS_{res}=45$, $SS_{tot}=60$: $R^2 = 1 - 0.75 = 0.25$.`),
      step(["A good residual plot has no shape.", "A U-shape means the errors depend on where you are on the line.", "That points to a curve the straight line cannot follow."],
        R`Fuel use vs speed is U-shaped; a straight line leaves a U in its residuals. Adding speed² fixes it.`),
      step(["Look at how the spread changes, not the centre.", "Narrow on the left and wide on the right is a funnel.", "A changing spread is unequal variance (heteroscedasticity)."],
        R`Spending vs income: rich households vary much more, so residuals fan out. Modelling log(spending) evens them.`),
      step(["Ask how the data were collected.", "Listings are observational: size travels with location, age and more.", "So the coefficient shows association, not cause."],
        R`Shoe size predicts reading score in children, because both grow with age, not because feet help reading.`)
    ],
    "test-assumptions": [
      step(["List what the t-test needs: independence, roughly normal means, and (Student's) similar spreads.", "Group size is not on the list.", "Unequal sizes are allowed."],
        R`A t-test on 25 vs 60 people is fine if the other assumptions hold.`),
      step(["Ask: is each value from a different unit?", "Here the same 40 users appear before and after.", "Paired data → paired t-test on the differences."],
        R`Blood pressure of 12 patients before and after a drug: use a paired test.`),
      step(["Compare the spreads: 1 vs 4 is a big gap.", "Unequal sizes make a pooled test worse.", "Welch's t-test handles unequal variances."],
        R`In SciPy: stats.ttest_ind(a, b, equal_var=False).`),
      step(["Small sample + skew + outlier: the normal shortcut is unsafe.", "Ranks ignore how far the outlier is.", "Mann–Whitney U compares two groups by rank."],
        R`Times 3, 4, 5, 90 → ranks 1, 2, 3, 4; the 90 counts no more than a 6 would.`),
      step(["With very large n, any tiny difference from normal gives a small p.", "The plot looks bell-shaped, so the deviation is small.", "For means, the CLT makes the t-test robust."],
        R`n = 50,000 heights: Shapiro rejects, yet the mean's t-interval is still accurate.`),
      step(["Expected count = row total × column total ÷ grand total.", "20 × 30 = 600, and 600 / 200 = 3.", "3 is below 5, so the chi-square shortcut is shaky."],
        R`Row 50, column 40, total 200: $50 \times 40 / 200 = 10$, which is fine.`)
    ],
    "sampling": [
      step(["Give every member the same chance of selection.", "Use a random mechanism, not convenience.", "That is simple random sampling."],
        R`Assign each student a number and draw 30 randomly.`),
      step(["Split the population into groups, then sample within each.", "That is stratified sampling.", "It guarantees every group appears."],
        R`Sample 50 men and 50 women rather than relying on a random draw.`),
      step(["A sample that does not reflect the population gives biased estimates.", "Random sampling reduces that risk.", "Check who is missing."],
        R`Surveying only your friends biases the result toward their views.`),
      step(["Sampling error is the difference from the truth due to chance.", "It shrinks as the sample grows.", "It does not cover bias."],
        R`A larger random sample narrows the error but cannot fix a biased frame.`)
    ],
    "nonparametric": [
      step(["These tests do not assume a normal distribution.", "Use them for ranks, medians or small samples.", "Examples: Wilcoxon and Mann–Whitney."],
        R`Two small skewed groups → Mann–Whitney instead of a t-test.`),
      step(["The sign test only uses whether differences are positive or negative.", "Count the plus signs.", "Under the null, that count is binomial."],
        R`If 8 of 10 differences are positive, that suggests an upward effect.`),
      step(["Rank all the values from smallest to largest.", "Compare the sum of ranks between groups.", "That is the Mann–Whitney idea."],
        R`If one group has most of the high ranks, its values tend to be larger.`)
    ],
    "derivatives": [
      step(["A derivative is the slope of the tangent line.", "It is the limit of Δy divided by Δx as Δx shrinks.", "For $x^2$ the slope at x is $2x$."],
        R`At $x=3$, the slope of $x^2$ is 6.`),
      step(["Move the output down the loss and nudge the input in that direction.", "That direction is the negative gradient.", "Repeating it is gradient descent."],
        R`On $f(x)=x^2$ starting at 4, a step against the gradient moves toward 0.`),
      step(["Apply the power rule: bring down the exponent and reduce it by one.", "The derivative of $x^3$ is $3x^2$.", "Constants differentiate to 0."],
        R`$\frac{d}{dx}(5x^2+3) = 10x$.`),
      step(["A derivative of 0 marks a flat spot.", "It can be a minimum, maximum or saddle.", "Check the second derivative or nearby values."],
        R`At $x=0$, $x^2$ has a minimum with slope 0.`),
      step(["A larger derivative means a steeper slope.", "Compare the derivative values at the two points.", "The one with the bigger absolute value is steeper."],
        R`For $x^2$, the slope at 3 is 6 and at 1 is 2 — steeper at 3.`)
    ],
    "partial-derivatives": [
      step(["Treat every variable except one as constant.", "Differentiate with respect to that variable.", "Repeat for each variable."],
        R`For $f(x,y)=x^2y$: $\partial f/\partial x=2xy$, $\partial f/\partial y=x^2$.`),
      step(["Hold y fixed and differentiate in x.", "The term $xy$ behaves like $x$ times a constant.", "So the partial is y."],
        R`For $f=3xy+y^2$, $\partial f/\partial x = 3y$.`),
      step(["Hold x fixed and differentiate in y.", "The term $xy$ behaves like $y$ times a constant.", "So the partial is x."],
        R`For $f=3xy+y^2$, $\partial f/\partial y = 3x+2y$.`),
      step(["Collect the partials into a vector.", "That vector is the gradient.", "It points in the direction of steepest increase."],
        R`For $f=x^2+y^2$, the gradient is $[2x,2y]$.`)
    ],
    "gradient": [
      step(["Collect all partial derivatives into one vector.", "It points in the direction of steepest increase.", "Moving against it reduces the function fastest."],
        R`For $f=x^2+y^2$, the gradient is $[2x,2y]$ — radially outward.`),
      step(["Evaluate the gradient at the given point.", "Plug the coordinates into each partial derivative.", "That gives the local direction of steepest rise."],
        R`At $(1,2)$ for $f=x^2+y^2$, the gradient is $[2,4]$.`),
      step(["The gradient is perpendicular to the level curve there.", "A level curve holds the function value constant.", "Moving along it gives zero change."],
        R`For $x^2+y^2$, level curves are circles and the gradient is radial.`),
      step(["The magnitude of the gradient is the steepest slope.", "Compute it with Pythagoras on the partials.", "A larger magnitude means a steeper surface."],
        R`At $(1,2)$, $\|[2,4]\|=\sqrt{20}\approx4.47$.`)
    ],
    "gradient-descent": [
      step(["Start at a point.", "Compute the gradient there.", "Step in the opposite direction, scaled by the learning rate.", "Repeat until the steps become tiny."],
        R`With a small learning rate you take many small steps; with a large one you may overshoot.`),
      step(["A very large learning rate can jump past the minimum and diverge.", "A very small one converges slowly.", "Choose a rate that lowers the loss steadily."],
        R`If the loss grows after each step, lower the learning rate.`),
      step(["At the minimum the gradient is zero.", "Taking another step changes nothing.", "That is a natural stopping point."],
        R`For $f(x)=x^2$, the gradient is 0 at $x=0$.`),
      step(["The step size is the learning rate times the gradient.", "A bigger gradient gives a bigger step.", "That is why steps shrink near a flat minimum."],
        R`At $x=4$ on $x^2$, the gradient is 8 — a large step; near 0 it is small.`),
      step(["Multiply the learning rate by the gradient, then subtract it from the current point.", "Repeat and watch the loss fall.", "Track the values to see convergence."],
        R`From $x=1$ on $x^2$ with rate 0.1: next point is $1-0.1(2)=0.8$.`)
    ],
    "chain-rule": [
      step(["Work from the outside in.", "Differentiate the outer function, keeping the inner one intact.", "Multiply by the derivative of the inner function."],
        R`For $(3x+1)^2$: $2(3x+1)\cdot3 = 6(3x+1)$.`),
      step(["Backprop applies the chain rule layer by layer.", "Each layer receives the gradient from the layer after it.", "Multiply by its own local derivative and pass it back."],
        R`An early weight's gradient depends on every downstream layer.`),
      step(["Identify the inner function first.", "Differentiate the outer function evaluated at the inner one.", "Multiply by the inner derivative."],
        R`For $\sin(x^2)$: $\cos(x^2)\cdot2x$.`),
      step(["With three nested functions, multiply all three derivatives.", "Work from the outermost to the innermost.", "Each link contributes one factor."],
        R`For $e^{\sin x}$: $e^{\sin x}\cdot\cos x$.`)
    ],
    "jacobian-hessian": [
      step(["List every output as a function of every input.", "Row i holds the partials of output i.", "All those rows form the Jacobian."],
        R`For $f=[x+y,xy]$, the Jacobian is $[[1,1],[y,x]]$.`),
      step(["Take the gradient, then differentiate each component again.", "The result is a square matrix of second derivatives.", "It describes curvature."],
        R`For $f=x^2+y^2$, the Hessian is $[[2,0],[0,2]]$.`),
      step(["Positive curvature in every direction means a local minimum.", "Negative in every direction means a maximum.", "Mixed signs mean a saddle."],
        R`A bowl is positive-definite; a saddle has both signs.`),
      step(["The Jacobian has one row per output and one column per input.", "The Hessian is always square.", "Both collect derivatives, at different orders."],
        R`Three outputs and two inputs give a 3×2 Jacobian.`)
    ],
    "integrals-auc": [
      step(["An integral adds infinitely many tiny slices.", "The area under a curve from a to b is that sum.", "The fundamental theorem links it to the antiderivative."],
        R`$\int_0^1 2x\,dx = [x^2]_0^1 = 1$.`),
      step(["For a continuous density, area from a to b is the probability.", "Total area under a density is 1.", "Use the CDF to get the area up to b."],
        R`For uniform [0,1], P(0.2 < X < 0.5) = 0.3.`),
      step(["AUC is the chance a random positive outranks a random negative.", "1 is perfect, 0.5 is random.", "It ignores the chosen threshold."],
        R`If every positive scores above every negative, AUC = 1.`),
      step(["The ROC curve trades true positive rate against false positive rate.", "Moving the threshold moves along the curve.", "AUC is the area under that curve."],
        R`A threshold that catches more positives usually raises false alarms too.`)
    ]
  };

  function html(s) { return String(s == null ? "" : s); }

  Object.keys(SUPPORT).forEach(lessonId => {
    const steps = window.GUIDED[lessonId];
    if (!steps) return;
    let n = 0;
    steps.forEach(s => {
      if (!s.ask) return;
      const add = SUPPORT[lessonId][n++];
      if (add) {
        if (!s.ask.route && add.route) s.ask.route = add.route;
        if (!s.ask.example && add.example) s.ask.example = add.example;
      }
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
