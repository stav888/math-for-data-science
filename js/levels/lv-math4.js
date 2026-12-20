// Beginner -> Expert: statistics (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("descriptive-statistics", {
  b: { h: "Summarising a pile of numbers", t: R`
    <p>Descriptive statistics squeeze a dataset into a few numbers. <b>Centre:</b> mean (average), median (middle), mode (most common). <b>Spread:</b> range (max − min) and standard deviation (typical distance from the mean).</p>
    <p>Data 2, 4, 4, 6, 9: mean $=25/5=5$, median $=4$, mode $=4$, range $=7$.</p>`,
    q: N("Data: 2, 4, 4, 6, 9. What is the median?", 4, "Sorted, the middle value is 4.", "Take the middle of the sorted list.") },
  a: { h: "Variance, quartiles and outliers", t: R`
    <p><b>Variance</b> averages squared distances from the mean; the standard deviation is its root. For a sample divide by $n-1$ (Bessel's correction) because the mean was estimated from the same data.</p>
    <p><b>Quartiles</b> split sorted data into four parts. The <b>IQR</b> $=Q_3-Q_1$ is the spread of the middle half. A common outlier rule: points beyond $Q_1-1.5\,\text{IQR}$ or $Q_3+1.5\,\text{IQR}$.</p>
    <p>A <b>box plot</b> draws exactly these numbers. Prefer median and IQR for skewed data.</p>`,
    q: N("Q1 = 10 and Q3 = 18. What is the IQR?", 8, "18 − 10 = 8.", "Q3 minus Q1.") },
  e: { h: "Robust statistics and what summaries hide", t: R`
    <p><b>Robustness.</b> The mean has a breakdown point of 0%: one wild value can move it anywhere. The median tolerates up to 50% contamination. Alternatives: trimmed mean, winsorising, median absolute deviation (MAD).</p>
    <p><b>Anscombe's quartet:</b> four very different datasets share the same mean, variance and correlation. Always plot before trusting summaries.</p>
    <p><b>Grouped data.</b> Overall summaries can mislead when groups differ (Simpson's paradox). Report by segment where it matters.</p>
    <p><b>In pandas</b> <code>df.describe()</code> gives the quick view; add skew, missing counts and group-wise tables.</p>`,
    q: C("Which statistic is most robust to one extreme outlier?", ["Mean", "Range", "Median", "Standard deviation"], 2, "The median ignores how extreme the extreme value is.") }
});

LV("inferential-statistics", {
  b: { h: "From a sample to the bigger picture", t: R`
    <p>We rarely see everyone. <b>Inference</b> uses a <b>sample</b> to learn about a <b>population</b>. A number from the sample (like the sample average) estimates the true population value.</p>
    <p>Different samples give slightly different answers. That wobble is called <b>sampling variation</b>, and bigger samples wobble less.</p>`,
    q: C("A bigger random sample usually gives an estimate that is…", ["More variable", "Less variable (more stable)", "Always exact", "Unrelated to the truth"], 1, "Averaging more data reduces random wobble.") },
  a: { h: "Standard error and the idea of an estimate", t: R`
    <p>The <b>standard error</b> of a mean is $\text{SE}=s/\sqrt n$: the typical size of the wobble. To halve it you need <i>four times</i> the data.</p>
    <p>A <b>point estimate</b> is one number (mean 52). An <b>interval estimate</b> adds how sure we are (52 ± 3).</p>
    <p>Inference needs the sample to be representative (usually random). A huge but biased sample can be worse than a small, fair one.</p>`,
    q: N("Standard deviation 20, sample size 100. What is the standard error of the mean?", 2, "20 / √100 = 2.", "Divide s by √n.") },
  e: { h: "Estimators, bias and the bootstrap", t: R`
    <p>A good estimator is <b>unbiased</b> (right on average), <b>consistent</b> (converges with more data) and efficient (low variance). Sometimes a small bias buys a large cut in variance (regularisation, shrinkage).</p>
    <p><b>Bias-variance trade-off:</b> $\text{MSE}=\text{bias}^2+\text{variance}$.</p>
    <p><b>Bootstrap.</b> Resample your data with replacement thousands of times, compute the statistic each time, and use the spread as the standard error, with no formula needed. It works for medians, ratios and model metrics.</p>
    <p><b>Selection bias, survivorship bias and non-response</b> cannot be fixed by sample size; design and data collection matter.</p>`,
    q: C("The bootstrap estimates uncertainty by…", ["Collecting new real data", "Resampling the observed data with replacement", "Deleting outliers", "Using the population"], 1, "It mimics repeated sampling using the sample itself.") }
});

LV("confidence-intervals", {
  b: { h: "A range of believable values", t: R`
    <p>A <b>confidence interval</b> gives a range likely to contain the true value. "Average wait 12 minutes, 95% CI from 10 to 14" means the data fits true averages in that range.</p>
    <p>Wider interval = less certain. More data = narrower interval.</p>`,
    q: C("More data usually makes the confidence interval…", ["Wider", "Narrower", "Unchanged", "Negative"], 1, "The standard error shrinks.") },
  a: { h: "Building one and reading it correctly", t: R`
    <p>Approximate 95% CI for a mean: $\bar x\pm1.96\times\text{SE}$. Mean 50, SE 2: $50\pm3.92$, i.e. about 46.1 to 53.9. For small samples use the $t$ distribution instead of 1.96.</p>
    <p><b>Correct reading:</b> if we repeated the study many times, about 95% of such intervals would contain the true value. It is <i>not</i> "95% chance this one contains it" in the strict frequentist view, and not "95% of the data lies inside".</p>
    <p>Higher confidence (99%) means a wider interval.</p>`,
    q: N("Mean 50, standard error 2. What is the upper end of the 95% CI (use 1.96, round to 1 decimal)?", 53.9, "50 + 1.96×2 = 53.92.", "Add 1.96 SE.", 0.1) },
  e: { h: "Proportions, differences and overlapping intervals", t: R`
    <p><b>Proportion:</b> $\hat p\pm1.96\sqrt{\hat p(1-\hat p)/n}$. For $\hat p=0.5$, $n=1000$ the margin is about $\pm3.1$ points, which is why polls of ~1000 people quote "±3%". For tiny samples or extreme $p$ use Wilson or exact intervals.</p>
    <p><b>Differences:</b> build the interval for the difference itself (A/B tests). Checking whether two separate intervals overlap is a conservative, imperfect shortcut.</p>
    <p><b>Duality with tests:</b> a 95% CI excludes the value 0 exactly when a two-sided test at 5% rejects zero. The interval is more informative because it shows the size of the effect, not only whether it is non-zero.</p>
    <p>For awkward statistics use percentile bootstrap intervals.</p>`,
    q: C("A 95% CI for a difference runs from 0.5 to 3.5. What does a 5% two-sided test of 'no difference' do?", ["Fail to reject", "Reject", "Cannot say", "Gives p = 0.5"], 1, "Zero is outside the interval, so zero difference is rejected.") }
});

LV("skewness-kurtosis", {
  b: { h: "The shape of a distribution", t: R`
    <p><b>Skewness</b> says which side has the long tail. Right-skewed (positive): a long tail to the right, such as incomes. Left-skewed (negative): a long tail to the left.</p>
    <p><b>Kurtosis</b> says how heavy the tails are: more extreme values than a bell curve means higher kurtosis.</p>`,
    q: C("Incomes usually have a long tail to the high side. This is…", ["Left skew", "Right (positive) skew", "No skew", "Negative kurtosis"], 1, "The tail points toward large values.") },
  a: { h: "Mean versus median and transformations", t: R`
    <p>In a right-skewed distribution the mean is pulled above the median; in a left-skewed one, below. The gap is a quick skew check.</p>
    <p>Rule of thumb: skewness between $-0.5$ and $0.5$ is roughly symmetric; beyond $\pm1$ is strongly skewed.</p>
    <p><b>Fix for modelling:</b> apply a log or square-root transform to right-skewed positive data. Excess kurtosis is measured relative to the normal (which has 0).</p>`,
    q: C("Right-skewed data: which is typically larger?", ["Mean", "Median", "They are equal", "Mode"], 0, "The long right tail pulls the mean up.") },
  e: { h: "Moments and tail risk", t: R`
    <p>Skewness and kurtosis are the 3rd and 4th standardised <b>moments</b>: $E[((X-\mu)/\sigma)^3]$ and $E[((X-\mu)/\sigma)^4]$. They are very sensitive to outliers because of the high powers, so on small samples they are noisy.</p>
    <p><b>Finance and risk:</b> returns have fat tails (high kurtosis); using a normal model underestimates crashes. Look at quantiles, expected shortfall, or models with heavy tails (Student t).</p>
    <p><b>Testing normality:</b> Shapiro-Wilk and Jarque-Bera use these moments, but with big data they reject trivial departures; prefer a Q-Q plot and judgement.</p>`,
    q: C("Why is kurtosis sensitive to outliers?", ["It uses ranks", "It raises deviations to the 4th power", "It ignores the mean", "It uses the median"], 1, "Large deviations dominate when raised to the fourth power.") }
});

LV("hypothesis-testing", {
  b: { h: "Is the effect real or just luck?", t: R`
    <p>A <b>hypothesis test</b> asks whether data could plausibly arise by chance. Set up a boring default, the <b>null hypothesis</b> ($H_0$: "no effect"). Gather data. If the data would be very surprising under $H_0$, doubt it.</p>
    <p>The <b>p-value</b> is the chance of seeing a result at least this extreme if $H_0$ were true. A small p-value (below 0.05) is taken as evidence against $H_0$.</p>`,
    q: C("A small p-value means the data would be…", ["Very likely if H₀ were true", "Very surprising if H₀ were true", "Proof that H₀ is true", "Impossible"], 1, "That is the definition of the p-value.") },
  a: { h: "Steps, errors and significance", t: R`
    <ol><li>State $H_0$ and $H_1$.</li><li>Choose a significance level $\alpha$ (often 0.05) before looking.</li><li>Compute a test statistic and p-value.</li><li>Reject $H_0$ if $p<\alpha$.</li></ol>
    <p><b>Two errors:</b> Type I (false alarm: reject a true $H_0$, probability $\alpha$) and Type II (miss: keep a false $H_0$, probability $\beta$). <b>Power</b> $=1-\beta$.</p>
    <p>"Fail to reject" is not "proved no effect"; the study may just be too small.</p>`,
    q: N("With α = 0.05 and a true null hypothesis, what percent of tests falsely reject, in the long run?", 5, "That is what α means.", "It equals α.") },
  e: { h: "Power, multiple testing and what p-values are not", t: R`
    <p><b>Power analysis</b> plans sample size: for a given effect size, $\alpha$ and desired power (often 80%), it tells how many observations are needed. Underpowered studies miss real effects and exaggerate the ones they find.</p>
    <p><b>Multiple testing:</b> run 20 tests at 5% and one will "succeed" by chance on average. Use Bonferroni ($\alpha/m$) or control the false discovery rate (Benjamini-Hochberg). Beware p-hacking: trying analyses until something works.</p>
    <p><b>The p-value is not</b> the probability that $H_0$ is true, nor the size of the effect. Report effect sizes and intervals alongside it. Statistical significance is not practical importance: with a million users, a 0.01% lift can be "significant".</p>`,
    q: N("You run 20 independent tests at α = 0.05 where every null is true. Expected number of false positives?", 1, "20 × 0.05 = 1.", "Multiply tests by α.") }
});

LV("statistical-tests", {
  b: { h: "Choosing the right test", t: R`
    <p>Different questions need different tests:</p>
    <ul><li>Compare a mean to a target: one-sample t-test.</li><li>Compare two group means: two-sample t-test.</li><li>Same people before and after: paired t-test.</li><li>Two categories related? chi-square test.</li><li>Three or more group means: ANOVA.</li></ul>`,
    q: C("Comparing the average scores of three different teaching methods calls for…", ["Paired t-test", "ANOVA", "Chi-square", "A correlation"], 1, "ANOVA compares three or more means.") },
  a: { h: "Reading the output", t: R`
    <p>The <b>t statistic</b> is roughly $\dfrac{\text{difference in means}}{\text{standard error}}$: how many standard errors apart the groups are. Larger $|t|$ → smaller p-value.</p>
    <p><b>Chi-square</b> compares observed counts $O$ with expected counts $E$ using $\sum\frac{(O-E)^2}{E}$.</p>
    <p><b>ANOVA</b> compares variation between groups with variation within groups (the F ratio). If significant, follow with post-hoc comparisons to see which groups differ.</p>
    <p>Always report the effect size (e.g. Cohen's d) with the p-value.</p>`,
    q: N("Observed 30, expected 20 in one cell. Its chi-square contribution (O−E)²/E?", 5, "(30 − 20)² / 20 = 5.", "Square the gap, divide by E.") },
  e: { h: "Effect sizes, paired designs and permutation tests", t: R`
    <p><b>Cohen's d</b> $=\dfrac{\bar x_1-\bar x_2}{s_p}$: difference in pooled standard deviations (0.2 small, 0.5 medium, 0.8 large, as rough conventions). Unlike p-values, it does not grow with sample size.</p>
    <p><b>Pairing</b> removes between-person variation, so a paired test is far more powerful than treating before/after as independent groups.</p>
    <p><b>Welch's t-test</b> does not assume equal variances and is a safe default. <b>Permutation tests</b> shuffle group labels to build the null distribution from your own data, needing few assumptions.</p>
    <p><b>A/B tests:</b> fix the sample size or use sequential methods; peeking at the p-value and stopping when it is below 0.05 inflates false positives.</p>`,
    q: C("Why is a paired test usually more powerful for before/after data?", ["It uses fewer people", "It removes variation between individuals", "It ignores the data", "It has a bigger α"], 1, "Each person acts as their own control.") }
});

LV("correlation", {
  b: { h: "Do two things move together?", t: R`
    <p><b>Correlation</b> $r$ measures how closely two variables move together, from $-1$ to $+1$. $+1$: perfectly together; $0$: no straight-line relation; $-1$: one rises as the other falls.</p>
    <p>Hours studied and score: positive. Temperature and heating bills: negative.</p>`,
    q: C("r = −0.9 means a…", ["Strong positive relationship", "Strong negative relationship", "No relationship", "Perfect positive relationship"], 1, "Strong, and one goes up as the other goes down.") },
  a: { h: "Correlation is not causation", t: R`
    <p>Ice-cream sales and drownings correlate because both rise in summer: a hidden <b>confounder</b> (heat) drives both. Correlation can also arise by chance, or from the reverse direction.</p>
    <p>$r$ only captures <i>straight-line</i> relations; a perfect U-shaped relation can have $r\approx0$. Always draw the scatter plot.</p>
    <p>$r^2$ is the share of variation in one variable explained by a straight line through the other: $r=0.8\Rightarrow r^2=0.64$.</p>`,
    q: N("r = 0.8. What fraction of variation does the straight-line relation explain (r²)?", 0.64, "0.8² = 0.64.", "Square r.", 0.001) },
  e: { h: "Spearman, partial correlation and causality", t: R`
    <p><b>Pearson</b> measures linear association and is sensitive to outliers. <b>Spearman</b> uses ranks, so it captures any monotonic relation and resists outliers. <b>Kendall's tau</b> counts concordant pairs.</p>
    <p><b>Partial correlation</b> removes the effect of a third variable. <b>Correlation matrices</b> of features help spot redundancy; highly correlated predictors cause unstable regression coefficients (multicollinearity, checked with VIF).</p>
    <p><b>Causation</b> needs a randomised experiment, or careful methods (instrumental variables, difference-in-differences, causal graphs) that block confounders. Without them, claim association only.</p>`,
    q: C("Which correlation measure works on ranks and resists outliers?", ["Pearson", "Spearman", "Covariance", "Variance"], 1, "Spearman correlates the ranks of the values.") }
});

LV("linear-regression", {
  page: R`
    <section class="lvp-sec lvp-hero">
      <h2>Which line fits best?</h2>
      <p>Five students wrote down how many hours they studied and what they scored. More hours go with a higher score, and the points almost sit on a line. Regression finds the straight line that comes closest to all of them at once.</p>
      <ol class="lvp-ladder lvp-three">
        <li><b>Intercept</b><span>The height where the line starts, at x = 0</span></li>
        <li><b>Slope</b><span>How much the line climbs for one more hour</span></li>
        <li><b>Residual</b><span>How far a real score is from the line</span></li>
      </ol>
      <p>Move the line until the squares are as small as you can get them. Each square stands on one miss, so a miss twice as long costs four times as much.</p>
      <div class="lvw" data-lvw="regfit"></div>
    </section>
    <section class="lvp-sec">
      <h2>Use the line to predict</h2>
      <p>The best line for these students is ŷ = 42.6 + 9.2x. The hat on the y means “predicted”. Choose a number of hours, then push past 5 and see what happens.</p>
      <div class="lvw" data-lvw="regpred"></div>
    </section>
    <section class="lvp-sec">
      <h2>Your turn: who did the line miss?</h2>
      <p>A residual is the actual score minus the predicted score. Above the line it is plus, below the line it is minus. Click the student who answers the question.</p>
      <div class="lvw" data-lvw="regmiss"></div>
    </section>
    <section class="lvp-sec">
      <h2>Where the best line comes from</h2>
      <p>You do not have to search by hand. For each student, see how far the hours and the score are from their averages, and multiply the two. When both are on the same side of average, the product is plus and pushes the slope up.</p>
      <div class="lvw" data-lvw="regcalc"></div>
      <p>Why square the misses? Without squares, a miss of +10 and a miss of −10 would cancel and a bad line would look perfect.</p>
    </section>
    <section class="lvp-sec">
      <h2>R²: how much better than guessing the average?</h2>
      <p>With no hours to look at, your best guess for every student is the average score. R² compares the squared misses of that guess with those of the line. 0 means the line did not help, 1 means no misses are left.</p>
      <div class="lvw" data-lvw="regr2"></div>
    </section>
    <section class="lvp-sec">
      <h2>Your turn: read the leftovers</h2>
      <p>Plot the residuals on their own and look for a shape. If the line did its job, there is none.</p>
      <div class="lvw" data-lvw="regplot"></div>
    </section>
    <section class="lvp-sec">
      <h2>Where you will meet this: one bad row of data</h2>
      <p>The 5-hour student scored 88, but someone typed 58. Squares make big misses expensive, so the whole line tilts to please that one point. The dashed line is the true one.</p>
      <div class="lvw" data-lvw="regpull"></div>
      <p>So draw the points before you trust a line. If one row moves it a lot, check that row first.</p>
    </section>
    <section class="lvp-sec">
      <h2>Four traps that catch almost everyone</h2>
      <div class="lvw" data-lvw="regtraps"></div>
    </section>
    <section class="lvp-sec">
      <h2>Practice that never runs out</h2>
      <p>New numbers every time, from a single prediction to what a slope says. Use paper or a calculator if it helps.</p>
      <div class="lvw" data-lvw="regprac"></div>
    </section>
    <section class="lvp-sec">
      <h2>Keep these four</h2>
      <ol class="lvp-recap">
        <li>Prediction = intercept + slope × x. The slope is the change for one more unit of x.</li>
        <li>Residual = actual − predicted. The best line has the smallest sum of squared residuals.</li>
        <li>R² is the share of the squared misses that the line removes, compared with guessing the average.</li>
        <li>Look at the residual plot, stay inside the range of your data, and say “goes with”, not “causes”.</li>
      </ol>
    </section>
  `,
  b: { h: "Fitting a straight line to data", t: R`
    <p><b>Linear regression</b> finds the line $\hat y=b_0+b_1x$ that best follows the points. $b_1$ is the <b>slope</b>: how much $y$ changes when $x$ increases by 1. $b_0$ is the <b>intercept</b>: the prediction at $x=0$.</p>
    <p>If $\hat y=20+5x$ (price from size), 3 more units add 15 to the prediction.</p>`,
    q: N("With ŷ = 20 + 5x, what is the prediction at x = 4?", 40, "20 + 5·4 = 40.", "Substitute x.") },
  a: { h: "Least squares, residuals and R²", t: R`
    <p>The <b>residual</b> is actual minus predicted. Least squares picks the line making the sum of squared residuals smallest. The slope is $b_1=\dfrac{\operatorname{Cov}(x,y)}{\operatorname{Var}(x)}$ and the line passes through $(\bar x,\bar y)$.</p>
    <p><b>R²</b> $=1-\dfrac{\text{residual variation}}{\text{total variation}}$: the share of variation the model explains. 0 means no better than predicting the mean.</p>
    <p>With several features: $\hat y=b_0+b_1x_1+\dots+b_px_p$; each coefficient is the effect of its feature holding the others fixed.</p>`,
    q: N("Actual 10, predicted 8. What is the residual (actual − predicted)?", 2, "10 − 8 = 2.", "Subtract predicted from actual.") },
  e: { h: "Normal equations, regularisation and diagnostics", t: R`
    <p>In matrix form the best coefficients solve $\boldsymbol\beta=(X^TX)^{-1}X^T\mathbf y$ (the normal equations), computed in practice by QR or SVD.</p>
    <p><b>Overfitting.</b> Many features and few rows let the model memorise noise. <b>Ridge</b> (L2) shrinks coefficients; <b>lasso</b> (L1) zeros some out. Judge a model on held-out data (cross-validation), not on training R².</p>
    <p><b>Diagnostics:</b> residuals versus fitted values should look like random noise (no curve = linearity, constant spread = homoscedasticity). Leverage and Cook's distance flag influential points. Extrapolating beyond the data range is unreliable.</p>
    <p><b>Interpretation:</b> coefficients are associations unless the design supports causation; standardise features to compare their effects.</p>`,
    q: C("A residual plot shows a clear curve. This suggests…", ["The model is perfect", "A straight line is missing a non-linear pattern", "Too much data", "R² must be 1"], 1, "Structure in the residuals means the model missed something.") }
});

LV("test-assumptions", {
  b: { h: "Tests only work under conditions", t: R`
    <p>Every statistical test comes with <b>assumptions</b>: conditions that must roughly hold for the p-value to be trustworthy. Typical ones: the observations are independent, the data (or errors) are roughly bell-shaped, and the groups have similar spread.</p>
    <p>If the assumptions are badly broken, the answer can be misleading, even if the software prints a number.</p>`,
    q: C("Why check test assumptions?", ["To get a smaller p-value", "Because a broken assumption can make the result untrustworthy", "They are optional decoration", "To enlarge the sample"], 1, "The p-value is only valid if the conditions roughly hold.") },
  a: { h: "How to check them", t: R`
    <ul><li><b>Independence:</b> comes from the design (one row per person, no repeated measures treated as separate).</li><li><b>Normality:</b> histogram or Q-Q plot; formal tests (Shapiro-Wilk) are sensitive with big samples. With $n\gtrsim30$ the central limit theorem often saves means.</li><li><b>Equal variances:</b> compare standard deviations or use Levene's test; Welch's test avoids the issue.</li></ul>
    <p>When they fail: transform the data (log), use a robust or non-parametric test, or use a permutation/bootstrap approach.</p>`,
    q: C("Groups have clearly different variances. A safe default for comparing two means is…", ["Student's t-test with pooled variance", "Welch's t-test", "Ignore it", "Chi-square"], 1, "Welch's test does not need equal variances.") },
  e: { h: "Robustness and design over testing", t: R`
    <p>Tests differ in how sensitive they are. The t-test is fairly robust to mild non-normality with equal group sizes, but not to dependence: correlated observations shrink the effective sample size and give far too many false positives (clustered data, time series, users with several sessions). Fix by aggregating per cluster or using mixed-effects models.</p>
    <p><b>Pre-testing the assumptions</b> and then choosing the test changes the overall error rates; decide the plan up front where possible.</p>
    <p><b>Regression assumptions</b> are about the <i>errors</i>: linearity of the mean, independent errors, constant variance, roughly normal errors (needed for small-sample intervals). Heteroscedasticity can be handled with robust standard errors.</p>`,
    q: C("Several rows come from the same user. Treating each row as independent usually causes…", ["Too few false positives", "Too many false positives", "No effect", "Exact p-values"], 1, "Correlated rows make evidence look stronger than it is.") }
});

LV("sampling", {
  b: { h: "Choosing who to measure", t: R`
    <p>A <b>sample</b> is the subset you actually measure. A good one is <b>random</b>: everyone has a fair chance of being picked, so the sample mirrors the population.</p>
    <p>Asking only your friends or only people who answer a voluntary survey gives a <b>biased</b> sample.</p>`,
    q: C("Which sample is most likely biased?", ["Random names from a full list", "Only people who volunteered to answer an online poll", "Every 10th customer", "A random draw"], 1, "Volunteers differ from non-volunteers.") },
  a: { h: "Sampling methods", t: R`
    <ul><li><b>Simple random:</b> each member equally likely.</li><li><b>Systematic:</b> every $k$-th member.</li><li><b>Stratified:</b> split into groups (strata, e.g. age bands) and sample within each; reduces variance and guarantees coverage.</li><li><b>Cluster:</b> sample whole groups (schools), cheaper but noisier.</li></ul>
    <p>Sample size depends on the margin of error you accept: $n\approx\left(\dfrac{1.96\,\sigma}{E}\right)^2$.</p>
    <p>Sample from the population you care about; non-response and coverage gaps cause bias that size cannot fix.</p>`,
    q: N("σ = 10, desired margin of error E = 2 at 95%. Sample size (1.96σ/E)²? (nearest integer)", 96, "(1.96×10/2)² = 96.04.", "Compute 9.8 squared.", 1) },
  e: { h: "Weighting, bias types and the bootstrap view", t: R`
    <p><b>Weights</b> correct for unequal selection or response: if a group is 10% of the sample but 20% of the population, give each member weight 2. Post-stratification and raking adjust to known totals. Weights inflate variance, so effective sample size is smaller.</p>
    <p><b>Kinds of bias:</b> selection, survivorship (only successes are visible), non-response, measurement, and sampling frame errors. Models trained on a biased sample generalise badly, a core machine-learning problem called dataset shift.</p>
    <p><b>Stratified train/test splits</b> keep class proportions equal, which matters for rare classes. <b>Reservoir sampling</b> picks a uniform random sample from a stream of unknown length in one pass.</p>`,
    q: C("A group is 10% of the sample but 20% of the population. Each member's weight is about…", ["0.5", "1", "2", "10"], 2, "Target share 20% divided by sample share 10% gives 2.") }
});

LV("nonparametric", {
  b: { h: "Tests that assume little", t: R`
    <p><b>Non-parametric</b> tests make few assumptions about the shape of the data. Many work on <b>ranks</b> (1st, 2nd, 3rd…) instead of raw values, so they are not thrown by outliers or odd shapes.</p>
    <p>Use them for small samples, skewed data, or ratings like 1 to 5 stars.</p>`,
    q: C("Non-parametric tests often work on…", ["Squares of the data", "Ranks of the data", "Logs only", "Only the maximum"], 1, "Ranking removes the influence of extreme values.") },
  a: { h: "The usual substitutes", t: R`
    <table class="lv-tab"><tr><td>Parametric</td><td>Non-parametric</td></tr>
    <tr><td>Two-sample t-test</td><td>Mann-Whitney U</td></tr>
    <tr><td>Paired t-test</td><td>Wilcoxon signed-rank</td></tr>
    <tr><td>ANOVA</td><td>Kruskal-Wallis</td></tr>
    <tr><td>Pearson correlation</td><td>Spearman</td></tr></table>
    <p>They answer slightly different questions (about ranks or medians, not means). When the parametric assumptions hold they lose only a little power (about 95% for the Wilcoxon vs. t-test).</p>`,
    q: C("Which test replaces the two-sample t-test when data are very skewed?", ["Wilcoxon signed-rank", "Mann-Whitney U", "Kruskal-Wallis", "Chi-square"], 1, "Mann-Whitney compares two independent groups using ranks.") },
  e: { h: "Permutation tests, ties and when not to use them", t: R`
    <p><b>Permutation tests</b> shuffle labels many times to see how often a difference as large as yours appears by chance. The p-value is the fraction of shuffles at least as extreme. They are exact under exchangeability and flexible: any statistic works.</p>
    <p><b>Ties</b> need corrections (average ranks). <b>Interpretation:</b> Mann-Whitney tests whether one group tends to produce larger values, which equals a median shift only if the shapes match.</p>
    <p><b>Trade-off:</b> with large samples the central limit theorem often makes t-tests fine for means. And non-parametric does not mean assumption-free: independence is still required.</p>
    <p><b>Kolmogorov-Smirnov</b> compares whole distributions, not just the centre.</p>`,
    q: C("A permutation test's p-value is…", ["The fraction of random shuffles giving a result at least as extreme", "Always 0.05", "The sample size", "The mean difference"], 0, "It directly counts how often chance alone matches your result.") }
});

LV("logistic-regression", {
  b: { h: "Predicting yes or no", t: R`
    <p><b>Logistic regression</b> predicts the probability of a yes/no outcome (will the customer buy?). It takes a weighted sum of features and squeezes it through the S-shaped <b>sigmoid</b> function so the answer lies between 0 and 1.</p>
    <p>Sigmoid at 0 gives exactly $0.5$; large positive inputs give values near 1, large negative near 0.</p>`,
    q: N("Sigmoid(0) = ?", 0.5, "1/(1 + e⁰) = 0.5.", "Plug in zero.", 0.001) },
  a: { h: "Odds, log-odds and thresholds", t: R`
    <p>$p=\dfrac1{1+e^{-z}}$ with $z=b_0+b_1x_1+\dots$. Equivalent: the <b>log-odds</b> $\ln\dfrac p{1-p}=z$ is linear in the features. Each coefficient adds to the log-odds; $e^{b}$ is the <b>odds ratio</b>.</p>
    <p>Example: $e^{0.7}\approx2$: each extra unit of the feature doubles the odds.</p>
    <p>To classify, pick a <b>threshold</b> (default 0.5) on $p$. Lower it to catch more positives (higher recall, more false alarms). Judge with precision, recall and the ROC curve, not accuracy alone on imbalanced data.</p>`,
    q: N("Probability 0.8. What are the odds (p/(1−p))?", 4, "0.8 / 0.2 = 4.", "Divide p by 1 − p.") },
  e: { h: "Training by log-loss, regularisation and calibration", t: R`
    <p>There is no closed form; coefficients are found by maximising the likelihood, equivalently minimising <b>log loss</b> $-\frac1n\sum[y\ln p+(1-y)\ln(1-p)]$. The loss is convex, so gradient descent or Newton's method reach the global optimum.</p>
    <p><b>Separable data</b> makes coefficients grow without limit; regularisation (L2 by default in scikit-learn) fixes this. Standardise features first.</p>
    <p><b>Calibration:</b> do predicted 70% cases really happen about 70% of the time? Check a reliability curve. <b>Multiclass:</b> softmax generalises the sigmoid. A neural network's last layer is exactly this model.</p>`,
    q: C("Training logistic regression minimises…", ["Squared residuals", "Log loss (cross-entropy)", "The number of features", "The threshold"], 1, "That is the negative log-likelihood of the labels.") }
});

LV("likelihood-cross-entropy", {
  b: { h: "How well does the model explain the data?", t: R`
    <p>The <b>likelihood</b> is the probability a model gives to the data we actually saw. A model that made the observed data likely is a good one.</p>
    <p>Coin landing heads 7 times out of 10: a model with $p=0.7$ gives these data a higher likelihood than $p=0.5$.</p>`,
    q: C("Which coin model best explains 7 heads in 10 flips?", ["p = 0.1", "p = 0.5", "p = 0.7", "p = 0.9"], 2, "The fraction observed maximises the likelihood.") },
  a: { h: "Log-likelihood and cross-entropy", t: R`
    <p>Products of many small probabilities underflow, so use logs: $\ell=\sum\ln p(x_i)$. Maximising $\ell$ equals minimising $-\ell$.</p>
    <p><b>Cross-entropy</b> for a binary label: $-[y\ln\hat p+(1-y)\ln(1-\hat p)]$. If $y=1$ and the model says $\hat p=0.9$, loss $=-\ln0.9\approx0.105$; if it says $0.1$ the loss is $2.30$. Confident wrong answers are punished heavily.</p>
    <p>The average of this loss is what classifiers train on.</p>`,
    q: N("y = 1 and the model predicts p = 0.5. Cross-entropy loss (−ln p), two decimals?", 0.69, "−ln 0.5 ≈ 0.693.", "Take −ln(0.5).", 0.01) },
  e: { h: "MLE, KL divergence and information", t: R`
    <p><b>Maximum likelihood estimation</b> picks the parameters with the highest likelihood. For a Bernoulli rate it gives $\hat p=k/n$; for a normal it gives the sample mean and the divisor-$n$ variance (slightly biased).</p>
    <p><b>Entropy</b> $H(p)=-\sum p\ln p$ is the uncertainty of a distribution. <b>Cross-entropy</b> $H(p,q)=H(p)+D_{KL}(p\|q)$: it is the entropy plus the penalty (KL divergence) for using $q$ instead of the truth $p$. Since $H(p)$ is fixed by the data, minimising cross-entropy means making the model $q$ match $p$.</p>
    <p>Language models are scored by <b>perplexity</b> $=e^{\text{cross-entropy}}$, the effective number of choices per word. With priors, MLE becomes MAP; an L2 penalty corresponds to a Gaussian prior.</p>`,
    q: C("Cross-entropy H(p, q) is the entropy of p plus…", ["Zero", "The KL divergence from p to q", "The mean of q", "The variance of p"], 1, "The extra cost of using the wrong distribution.") }
});

LV("time-series", {
  b: { h: "Data in order of time", t: R`
    <p>A <b>time series</b> is a measurement recorded over time: daily sales, hourly temperature. The order matters, so we cannot shuffle the rows.</p>
    <p>Typical parts: <b>trend</b> (long-run direction), <b>seasonality</b> (repeating pattern, like weekly), and <b>noise</b>.</p>`,
    q: C("Sales that rise every December are an example of…", ["Trend", "Seasonality", "Noise only", "An outlier"], 1, "A repeating calendar pattern is seasonality.") },
  a: { h: "Smoothing, lags and splitting", t: R`
    <p>A <b>moving average</b> over a window (say 7 days) smooths noise: average of the last 7 values. The window size sets the trade-off between smoothness and reacting quickly.</p>
    <p><b>Lag features</b> use yesterday's value to predict today. <b>Autocorrelation</b> is the correlation of a series with a shifted copy of itself; it reveals seasonality.</p>
    <p><b>Validation:</b> split by time (train on the past, test on the future). Random splits leak the future into training.</p>`,
    q: N("Last 3 values: 10, 14, 18. What is the 3-point moving average?", 14, "(10 + 14 + 18)/3 = 14.", "Average the three.") },
  e: { h: "Stationarity, ARIMA and evaluation", t: R`
    <p>Many methods need a <b>stationary</b> series (constant mean, variance, autocorrelation over time). Differencing ($y_t-y_{t-1}$) removes trend; a log transform tames growing variance. Test with ADF.</p>
    <p><b>Models:</b> exponential smoothing (weights decay into the past), ARIMA (autoregression + differencing + moving-average errors), seasonal variants (SARIMA), and gradient-boosted or neural models using lag features and calendar variables. Always compare with a <b>naive baseline</b> (tomorrow = today, or the same day last week).</p>
    <p><b>Evaluation:</b> rolling-origin cross-validation; metrics MAE, RMSE, MAPE (fails near zero) or MASE. Prediction intervals matter as much as point forecasts.</p>`,
    q: C("Why not use a random train/test split for forecasting?", ["It is slower", "It leaks future information into training", "It reduces the data", "It is illegal"], 1, "The model would see the future it is supposed to predict.") }
});
})();
