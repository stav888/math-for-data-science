(function () {
const R = String.raw, C = G.choice, N = G.num;
Object.assign(GUIDED, {

"descriptive-statistics": [
  { t: R`<p>Five friends' monthly salaries (thousands): <b>8, 9, 10, 11, 62</b>. One of them just became a startup founder.</p>`,
    ask: N("What is the mean salary?", 20, R`$(8+9+10+11+62)/5 = 100/5 = 20$.`) },
  { t: R`<p>A mean of 20 doesn't describe anyone in the group! The <b>median</b> — the middle value after sorting — is more robust.</p>`,
    ask: N("What is the median?", 10, "Sorted: 8, 9, 10, 11, 62 → the middle is 10.") },
  { t: R`<p>Center isn't enough — two datasets can have the same mean but very different spread. The <b>standard deviation</b> measures the typical distance from the mean.</p>`,
    ask: C("Which dataset has the larger standard deviation?", ["[49, 50, 51]", "[10, 50, 90]", "They're equal"], 1, "Both have mean 50, but the second is far more spread out.") },
  { t: R`<p>Compute it once by hand for $[2, 4, 6]$: mean = 4, deviations −2, 0, 2. Sample variance divides by $n - 1$:</p>$$s^2 = \frac{(-2)^2 + 0^2 + 2^2}{3 - 1}$$`,
    ask: N("What is the sample standard deviation s?", 2, R`$s^2 = 8/2 = 4$, so $s = 2$.`, "Compute s², then take the square root.") },
  { t: R`<p>The <b>IQR</b> (Q3 − Q1) is the spread of the middle half. Points beyond $Q_3 + 1.5\,\text{IQR}$ or below $Q_1 - 1.5\,\text{IQR}$ are flagged as outliers.</p>`,
    ask: N("Q1 = 40, Q3 = 60. Above what value is a point an outlier?", 90, R`IQR = 20; $60 + 1.5\times20 = 90$.`) }
],

"inferential-statistics": [
  { t: R`<p>You want the average time users spend in your app — but you can only survey 100 of 2 million users. Your sample mean is an <b>estimate</b>. A different sample would give a slightly different number.</p>`,
    ask: C("If you sample 10,000 users instead of 100, your estimate will typically be…", ["less accurate", "more accurate", "exactly the same"], 1, "Larger samples average out more noise (law of large numbers).") },
  { t: R`<p>How much does the sample mean wobble? That's the <b>standard error</b>:</p>$$SE = \frac{\sigma}{\sqrt{n}}$$`,
    ask: N("σ = 30 minutes, n = 100. What is the standard error?", 3, R`$30/\sqrt{100} = 3$.`) },
  { t: R`<p>Notice the square root.</p>`,
    ask: N("To cut the standard error in half, you need how many times more data?", 4, R`$\sqrt{4} = 2$. Precision is expensive!`) },
  { t: R`<p>Now the magic: the <b>Central Limit Theorem</b>. Even if the data is very skewed, <i>averages</i> of samples look normal. Pick "exponential", start at n = 1, then increase n.</p>`, demo: "clt",
    ask: C("As n grows, the histogram of sample means becomes…", ["more skewed", "bell-shaped and narrower", "flat", "unchanged"], 1, R`Bell-shaped (CLT) and narrower ($\sigma/\sqrt n$).`) },
  { t: R`<p><b>Key idea:</b> the CLT is why so many tests and confidence intervals use the normal distribution — they're about averages, not raw data.</p>` }
],

"confidence-intervals": [
  { t: R`<p>A survey of 100 customers gives an average rating of 7.2. Rather than claiming "the true average is 7.2", we give a range: a <b>confidence interval</b>.</p>$$\bar{x} \pm z\cdot SE$$<p>For 95%, $z \approx 1.96$.</p>`,
    ask: N("If SE = 0.15, what is the margin of error (1.96 × SE)? (3 decimals)", 0.294, R`$1.96 \times 0.15 = 0.294$, so the CI is about [6.91, 7.49].`, null, 0.002) },
  { t: R`<p>What makes the interval narrower?</p>`,
    ask: C("Which change gives a narrower 95% CI?", ["Collect more data", "Use 99% confidence instead", "Data with more variability", "Fewer customers"], 0, R`More data → smaller $SE = s/\sqrt{n}$.`) },
  { t: R`<p>For proportions: $\hat p \pm 1.96\sqrt{\hat p(1-\hat p)/n}$. A poll of 400 people finds 50% support.</p>`,
    ask: N("What is the margin of error? (3 decimals)", 0.049, R`$1.96\sqrt{0.25/400} = 1.96 \times 0.025 = 0.049$ — about ±5 points.`, R`$\sqrt{0.5 \cdot 0.5 / 400} = 0.025$.`, 0.001) },
  { t: R`<p>The trickiest part is the meaning. The true value is fixed; it's the <i>interval</i> that's random.</p>`,
    ask: C("Which statement about a 95% CI is correct?", ["There's a 95% chance the true mean is in this interval", "95% of intervals built this way would contain the true mean", "95% of the data lies in the interval"], 1, "The 95% describes the long-run success rate of the method.") }
],

"skewness-kurtosis": [
  { t: R`<p>House prices: most are moderate, a few are mansions. The histogram has a long tail to the <b>right</b>.</p>`,
    ask: C("In a right-skewed distribution, usually…", ["mean < median", "mean = median", "mean > median"], 2, "The tail of big values pulls the mean up.") },
  { t: R`<p><b>Skewness</b> measures asymmetry: positive = right tail, negative = left tail, about 0 = symmetric.</p>`,
    ask: C("Scores on a very easy exam (most get 90–100, a few fail) are…", ["right-skewed", "left-skewed", "symmetric"], 1, "The long tail points toward low scores — negative skew.") },
  { t: R`<p><b>Kurtosis</b> measures tail heaviness. Software usually reports <i>excess</i> kurtosis: normal = 0, positive = heavier tails (more extreme events).</p>`,
    ask: C("Daily stock returns have excess kurtosis around 5. This means…", ["crashes and spikes are more common than a normal model predicts", "returns are always positive", "the data is uniform"], 0, "Heavy tails — a key risk-management lesson.") },
  { t: R`<p>Fix strong right skew with a <b>log transform</b>. It turns multiplication into addition, squeezing the long tail.</p>`,
    ask: N(R`Prices 10, 100, 1000 USD. What are their $\log_{10}$ values summed?`, 6, "1 + 2 + 3 = 6 — now evenly spaced!") }
],

"hypothesis-testing": [
  { t: R`<p>A friend claims a coin is fair. You flip it 10 times and get <b>9 heads</b>. Suspicious?</p><p>Hypothesis testing asks: <i>if the coin were fair</i> (the <b>null hypothesis</b>), how surprising would this be?</p>`,
    ask: N(R`P(9 or more heads in 10 fair flips) = (10 + 1)/1024. Compute it. (3 decimals)`, 0.011, R`$11/1024 \approx 0.0107$.`, "There are 10 ways to get 9 heads and 1 way to get 10.", 0.001) },
  { t: R`<p>That probability — of results at least as extreme as yours, assuming $H_0$ — is the <b>p-value</b>. Compared with the usual threshold α = 0.05:</p>`,
    ask: C("With p ≈ 0.011 (one-sided), you…", ["reject H₀: evidence the coin is biased", "accept H₀: the coin is fair", "prove the coin is biased"], 0, "p < α, so the result is statistically significant. It's evidence, not proof.") },
  { t: R`<p>Common misreading alert!</p>`,
    ask: C("p = 0.03 means…", ["there's a 3% chance H₀ is true", "if H₀ were true, data this extreme would occur 3% of the time", "the effect is large", "97% of results are correct"], 1, "The p-value is computed assuming H₀ — it can't be the probability of H₀.") },
  { t: R`<p>Two ways to be wrong:</p><ul><li><b>Type I</b>: reject a true $H_0$ (false alarm). Rate = α.</li><li><b>Type II</b>: miss a real effect. Rate = β; power = 1 − β.</li></ul>`,
    ask: C("An A/B test says the new design wins, but in reality it's no better. That's a…", ["Type I error", "Type II error"], 0, "A false positive.") },
  { t: R`<p>Run 20 independent tests with no real effects, at α = 0.05 each.</p>`,
    ask: N("How many false positives do you expect?", 1, R`$20 \times 0.05 = 1$. That's why multiple testing needs correction (e.g. Bonferroni).`) }
],

"statistical-tests": [
  { t: R`<p>Choosing a test is mostly about two questions: <b>what kind of data</b> (numbers or categories), and <b>how many groups</b> / are they paired?</p>`,
    ask: C("Compare average order value between two separate customer groups:", ["Two-sample t-test", "Chi-square test", "Paired t-test"], 0, "Numeric outcome, two independent groups.") },
  { t: R`<p>Same people measured twice — before and after training — are <b>paired</b>. Pairing removes person-to-person differences.</p>`,
    ask: C("Typing speed of 25 employees before and after a course:", ["Two-sample t-test", "Paired t-test", "ANOVA"], 1, "Run a one-sample t-test on the differences.") },
  { t: R`<p>The t statistic is "signal over noise": $t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$.</p>`,
    ask: N(R`$\bar{x} = 52$, $\mu_0 = 50$, $s = 8$, $n = 64$. Compute t.`, 2, R`$SE = 8/8 = 1$; $t = 2/1 = 2$.`) },
  { t: R`<p>Three or more groups → <b>ANOVA</b> (an F-test). Categories vs categories → <b>chi-square</b>: $\chi^2 = \sum (O - E)^2/E$.</p>`,
    ask: C("Does preferred payment method (card/cash/app) differ by country (3 countries)?", ["ANOVA", "Chi-square test of independence", "Paired t-test"], 1, "Both variables are categorical.") },
  { t: R`<p>A quick chi-square: 100 rolls of a die, expected 50 even and 50 odd; observed 60 even, 40 odd.</p>`,
    ask: N(R`Compute $\chi^2 = \frac{(60-50)^2}{50} + \frac{(40-50)^2}{50}$`, 4, "2 + 2 = 4 (with 1 df that gives p ≈ 0.046).") }
],

"correlation": [
  { t: R`<p>Do taller people weigh more? <b>Correlation</b> $r$ summarizes how tightly points follow a straight line, from −1 to +1. Drag the slider.</p>`, demo: "correlation",
    ask: C("r = −0.8 means…", ["a weak relationship", "a strong decreasing linear relationship", "no relationship"], 1, "Close to −1: as one goes up, the other goes down, fairly consistently.") },
  { t: R`<p>$r^2$ is the share of variance in one variable explained by a linear fit on the other.</p>`,
    ask: N("If r = 0.6, what share of variance is explained?", 0.36, R`$0.6^2 = 0.36$ — only 36%.`) },
  { t: R`<p>Pearson's r only sees <b>straight lines</b>. For $y = x^2$ with $x$ from −3 to 3, $y$ clearly depends on $x$…</p>`,
    ask: C("…but Pearson's r is about:", ["1", "0", "−1"], 1, "The rising and falling halves cancel. Always plot your data!") },
  { t: R`<p><b>Spearman</b> correlation works on ranks, so it catches any monotonic (always up or always down) relationship and resists outliers.</p>`,
    ask: C(R`For $y = e^x$, Spearman's ρ is…`, ["exactly 1", "about 0.8", "0"], 0, "The ranks match perfectly, even though the curve isn't a line.") },
  { t: R`<p>Ice cream sales and drowning incidents are strongly correlated.</p>`,
    ask: C("Most likely explanation?", ["Ice cream causes drowning", "Drowning causes ice cream sales", "A third factor (hot weather) drives both"], 2, "A confounder. Correlation is not causation.") }
],

"linear-regression": [
  { t: R`<p>Correlation tells you that flat size and price move together. <b>Linear regression</b> gives the line itself, so you can predict:</p>$$\widehat{\text{price}} = 50 + 3\cdot\text{size}$$<p>(price in thousands, size in m²)</p>`,
    ask: N("What price does the line predict for a 100 m² flat (in thousands)?", 350, R`$50 + 3 \times 100 = 350$.`, "Put 100 in place of size.") },
  { t: R`<p>The number in front of size is the <b>slope</b> (or coefficient). The 50 is the <b>intercept</b>.</p>`,
    ask: C("What does the slope 3 mean?", ["Each extra m² goes with about 3 thousand more in price", "A flat costs 3 thousand", "Prices triple with size", "The model is right 3% of the time"], 0, "The slope is the change in the prediction for one more unit of x.") },
  { t: R`<p>No line hits every point. The miss for one point is its <b>residual</b>: actual − predicted. Least squares picks the line with the smallest sum of squared residuals.</p>`,
    ask: N("That 100 m² flat actually sold for 340. What is its residual?", -10, "340 − 350 = −10: the line over-predicted by 10.", "Actual minus predicted.") },
  { t: R`<p>How much of the variation does the line explain? $R^2 = 1 - SS_{res}/SS_{tot}$, where $SS_{tot}$ is the spread around the plain average.</p>`,
    ask: N(R`$SS_{res} = 20$ and $SS_{tot} = 100$. What is $R^2$?`, 0.8, R`$1 - 20/100 = 0.8$: the line explains 80% of the variation.`, "Divide, then subtract from 1.") },
  { t: R`<p>Always look at the <b>residual plot</b>: residuals against predicted values. You want a shapeless band around 0.</p>`,
    ask: C("The residuals form a clear U-shape. What does it tell you?", ["The fit is perfect", "The relationship is curved, not a straight line", "There are too many data points", "R² must be 1"], 1, "A pattern in the residuals is something the line missed — here, a curve.") },
  { t: R`<p>Another plot: the residuals are tight for cheap flats and spread out wide for expensive ones, like a funnel.</p>`,
    ask: C("What is this called?", ["Unequal variance (heteroscedasticity)", "Perfect linearity", "Multicollinearity", "A small intercept"], 0, "The spread of errors grows with the prediction; p-values from plain OLS become unreliable. A log of price often helps.") },
  { t: R`<p>Last trap: the data come from listings, not an experiment.</p>`,
    ask: C("Can you say adding 1 m² to a flat <i>causes</i> a 3 thousand rise?", ["Yes, the coefficient proves it", "Not from this alone: the coefficient shows association", "Only if R² is above 0.5"], 1, "Bigger flats differ in other ways too (location, age). Causal claims need a causal design.") }
],

"test-assumptions": [
  { t: R`<p>Every test makes promises only if its <b>assumptions</b> hold. A two-sample t-test assumes independent observations and roughly normal sample means; Student's version also assumes equal spreads.</p>`,
    ask: C("Which of these is <b>not</b> an assumption of the two-sample t-test?", ["Observations are independent", "Sample means are roughly normal", "Both groups have exactly 30 people", "Student's version: similar variances"], 2, "Group sizes can differ; the size only affects how well the CLT helps.") },
  { t: R`<p>An app team measures the same 40 users before and after a redesign, then runs an <i>independent</i> two-sample t-test.</p>`,
    ask: C("What went wrong?", ["The samples are paired, not independent", "40 is too many", "Nothing"], 0, "The same users appear twice. Use a paired t-test on each user's difference.") },
  { t: R`<p>Group A has standard deviation 1, group B has 4, and the group sizes differ (40 vs 15).</p>`,
    ask: C("Which test fits best?", ["Student's t-test (pooled)", "Welch's t-test", "Chi-square test"], 1, "Welch's t-test does not assume equal variances, so it is a safe default.") },
  { t: R`<p>Only 8 measurements per group, strongly skewed, with one huge value. The CLT cannot help much with so few points.</p>`,
    ask: C("A good choice is…", ["Mann–Whitney U (rank test)", "Ignore it and use Student's t", "Delete the big value without checking"], 0, "Ranks are not affected by the shape or by how extreme the big value is.") },
  { t: R`<p>The opposite case: 10,000 rows, a histogram that looks almost like a bell, but Shapiro–Wilk gives p = 0.001.</p>`,
    ask: C("What is the sensible reading?", ["The t-test on the means is now useless", "Huge samples flag tiny deviations; the CLT keeps a test on the means reasonable", "The data must be fake"], 1, "With big n, normality tests reject over harmless differences. Look at the plot and the purpose.") },
  { t: R`<p>Chi-square needs an expected count of at least about 5 in each cell. Expected = row total × column total ÷ grand total.</p>`,
    ask: N("Row total 20, column total 30, grand total 200. What is the expected count?", 3, R`$20 \times 30 / 200 = 3$ — below 5, so use Fisher's exact test or merge categories.`, "Multiply the two totals, then divide by the grand total.") },
  { t: R`<p><b>Key idea:</b> software prints a p-value whether or not the assumptions hold. Check how the data were collected, plot them, compare spreads, and count how many tests you ran.</p>` }
],

"sampling": [
  { t: R`<p>You want to know what your 50,000 customers think. You email a survey and 2% answer — mostly very happy or very angry people.</p>`,
    ask: C("This sample suffers mainly from…", ["voluntary-response (non-response) bias", "too much randomness", "stratification"], 0, "People who choose to answer differ from those who don't.") },
  { t: R`<p><b>Simple random sampling</b> gives everyone the same chance. <b>Stratified</b> sampling splits the population into groups and samples each one, guaranteeing small groups appear.</p>`,
    ask: N("Population: 90% free users, 10% premium. A stratified sample of 500 keeps proportions. How many premium users?", 50, "10% of 500 = 50.") },
  { t: R`<p>In ML, the same idea applies to train/test splits. With 2% fraud cases, a random split could put almost no fraud in the test set.</p>`,
    ask: C("Which split option fixes this in scikit-learn?", ["shuffle=False", "stratify=y", "test_size=0.5"], 1, "train_test_split(..., stratify=y) keeps the 2% in both parts.") },
  { t: R`<p>For time series, a random split lets the model peek at the future.</p>`,
    ask: C("Predicting next month's sales: how should you split?", ["Random 80/20", "Train on earlier months, test on later months", "Test on the oldest data"], 1, "Respect time order to avoid leakage.") }
],

"nonparametric": [
  { t: R`<p>t-tests assume roughly normal data (or large samples). With 12 heavily skewed measurements, that assumption is shaky.</p><p><b>Non-parametric</b> tests replace values with <b>ranks</b>, so the shape and outliers matter much less.</p>`,
    ask: N("Rank the values 3, 100, 7, 5 (smallest = 1). What rank does 100 get?", 4, "Ranks: 3→1, 5→2, 7→3, 100→4. Making it 1,000,000 wouldn't change a thing.") },
  { t: R`<p>Each classic test has a rank-based twin:</p><ul><li>two-sample t → <b>Mann–Whitney U</b></li><li>paired t → <b>Wilcoxon signed-rank</b></li><li>ANOVA → <b>Kruskal–Wallis</b></li></ul>`,
    ask: C("Customer ratings (1–5 stars) for 4 different app versions:", ["Kruskal–Wallis", "Paired t-test", "Mann–Whitney U"], 0, "Ordinal data, more than two independent groups.") },
  { t: R`<p><b>Permutation test</b> — a powerful, intuitive idea: if group labels don't matter ($H_0$), shuffling them shouldn't change much. Shuffle 10,000 times and count how often the shuffled difference is as big as the real one.</p>`,
    ask: N("320 of 10,000 shuffles gave a difference at least as large as observed. p-value?", 0.032, "320 / 10,000 = 0.032.") },
  { t: R`<p><b>Trade-off:</b> non-parametric tests are safer when assumptions fail, but slightly less powerful when the data really is normal.</p>` }
]

});
})();
