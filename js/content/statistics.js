(function () {
const R = String.raw;
COURSE.modules.push({
  id: "statistics",
  title: "Statistics",
  icon: "bars",
  desc: "Describe data, estimate from samples, and test whether an effect is real.",
  lessons: [
{
  id: "descriptive-statistics",
  title: "Descriptive Statistics",
  summary: "Summarizing a dataset: center, spread and position.",
  tags: ["mean", "median", "mode", "variance", "standard deviation", "iqr", "quantile", "outlier"],
  body: R`
<h2>Measures of central tendency</h2>
<ul>
  <li><b>Mean</b>: $\bar{x} = \frac{1}{n}\sum x_i$ — the balance point; sensitive to outliers.</li>
  <li><b>Median</b>: the middle value after sorting — robust to outliers.</li>
  <li><b>Mode</b>: the most frequent value — useful for categorical data.</li>
</ul>
<p>Salaries $[30, 32, 35, 38, 400]$ (thousands): mean = 107, median = 35. The median describes a "typical" person much better.</p>

<h2>Measures of spread</h2>
<ul>
  <li><b>Range</b>: max − min.</li>
  <li><b>Variance</b> (sample): $s^2 = \frac{1}{n-1}\sum (x_i - \bar{x})^2$</li>
  <li><b>Standard deviation</b>: $s = \sqrt{s^2}$, in the same units as the data.</li>
  <li><b>Interquartile range</b>: $\text{IQR} = Q_3 - Q_1$, the spread of the middle 50%.</li>
</ul>
<div class="box"><p><b>Why $n-1$?</b> The sample mean is computed from the same data, so deviations from it are slightly too small. Dividing by $n - 1$ (Bessel's correction) makes $s^2$ an unbiased estimate of the population variance.</p></div>

<h2>Measures of position</h2>
<ul>
  <li><b>Percentiles / quantiles</b>: the $p$-th percentile has $p\%$ of the data below it. $Q_1$ = 25th, median = 50th, $Q_3$ = 75th.</li>
  <li><b>z-score</b>: $z = (x - \bar{x})/s$ — how many standard deviations from the mean.</li>
</ul>

<h2>Outliers: the 1.5 × IQR rule</h2>
<p>A value is flagged as an outlier if it is below $Q_1 - 1.5\,\text{IQR}$ or above $Q_3 + 1.5\,\text{IQR}$. This is the rule a box plot uses for its whiskers.</p>

<pre><code>import numpy as np, pandas as pd
x = pd.Series([30, 32, 35, 38, 400])
print(x.mean(), x.median())          # 107.0 35.0
print(x.std())                       # sample std (ddof=1 by default in pandas)
print(np.std(x))                     # population std (ddof=0 by default in numpy!)
q1, q3 = x.quantile([.25, .75])
iqr = q3 - q1
print(x[(x &lt; q1 - 1.5*iqr) | (x &gt; q3 + 1.5*iqr)])   # 400 is an outlier
print(x.describe())</code></pre>`,
  quiz: [
    { q: "Which measure of center is least affected by a few extreme values?", options: ["Mean", "Median", "Range", "Variance"], answer: 1, explain: "The median depends only on the middle of the sorted data." },
    { q: "Q1 = 20 and Q3 = 30. Above which value is a point an outlier by the 1.5×IQR rule?", options: ["35", "40", "45", "60"], answer: 2, explain: "IQR = 10; 30 + 15 = 45." }
  ]
},
{
  id: "inferential-statistics",
  title: "Inferential Statistics & the CLT",
  summary: "From a sample to the population — and why averages are nearly normal.",
  tags: ["population", "sample", "estimator", "standard error", "central limit theorem", "clt", "law of large numbers"],
  body: R`
<p>Descriptive statistics summarize the data you have. <b>Inferential statistics</b> uses a sample to draw conclusions about a larger <b>population</b> you cannot fully observe.</p>
<table>
<tr><th></th><th>Population (parameter)</th><th>Sample (statistic)</th></tr>
<tr><td>Mean</td><td>$\mu$</td><td>$\bar{x}$</td></tr>
<tr><td>Std. deviation</td><td>$\sigma$</td><td>$s$</td></tr>
<tr><td>Proportion</td><td>$p$</td><td>$\hat{p}$</td></tr>
</table>

<h2>Sampling distribution</h2>
<p>If you took many samples and computed $\bar{x}$ each time, the values would vary. Their distribution is the <b>sampling distribution</b>. Its standard deviation is the <b>standard error</b>:</p>
$$SE(\bar{x}) = \frac{\sigma}{\sqrt{n}} \approx \frac{s}{\sqrt{n}}$$
<p>To halve the error you need 4× the data.</p>

<h2>Law of Large Numbers</h2>
<p>As $n$ grows, $\bar{x}$ gets closer and closer to $\mu$.</p>

<h2>Central Limit Theorem (CLT)</h2>
<p>For independent samples from <i>any</i> distribution with finite variance, the sample mean is approximately normal for large enough $n$:</p>
$$\bar{X} \;\approx\; N\!\left(\mu,\; \frac{\sigma^2}{n}\right)$$
<p>This is why the normal distribution appears in so many tests and confidence intervals, even when the raw data is skewed. A common rule of thumb is $n \ge 30$, but heavily skewed data needs more.</p>
<div data-demo="clt"></div>

<h2>Point estimates and bias</h2>
<p>An <b>estimator</b> is a rule for computing a guess of a parameter from data. It is <b>unbiased</b> if on average it equals the true value. Good estimators balance bias and variance — the same <b>bias–variance trade-off</b> you meet in machine learning models.</p>

<h2>Bootstrap</h2>
<p>When formulas are hard, resample your data with replacement many times and recompute the statistic. The spread of these values estimates the standard error.</p>
<pre><code>import numpy as np
rng = np.random.default_rng(1)
data = rng.exponential(scale=2, size=80)
boot = [rng.choice(data, size=len(data), replace=True).mean() for _ in range(5000)]
print("mean:", data.mean(), " bootstrap SE:", np.std(boot))
print("formula SE:", data.std(ddof=1) / np.sqrt(len(data)))</code></pre>`,
  quiz: [
    { q: "The population std is 20 and the sample size is 100. What is the standard error of the mean?", options: ["0.2", "2", "20", "200"], answer: 1, explain: R`$20/\sqrt{100} = 2$.` },
    { q: "The Central Limit Theorem says that, for large n…", options: ["the data becomes normal", "the sample mean is approximately normally distributed", "the variance becomes 0", "the median equals the mean"], answer: 1, explain: "It is about the distribution of the average, not the raw data." }
  ]
},
{
  id: "confidence-intervals",
  title: "Confidence Intervals",
  summary: "A range of plausible values for a parameter, with a stated level of confidence.",
  tags: ["confidence interval", "margin of error", "t distribution"],
  body: R`
<p>A point estimate ("the average order is 52 USD") hides its uncertainty. A <b>confidence interval</b> gives a range:</p>
$$\text{estimate} \;\pm\; \text{critical value} \times \text{standard error}$$

<h2>CI for a mean</h2>
<p>If $\sigma$ is known (rare): $\;\bar{x} \pm z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}$. For 95%, $z_{0.025} = 1.96$.</p>
<p>Usually $\sigma$ is unknown, so use $s$ and the <b>t-distribution</b> with $n-1$ degrees of freedom:</p>
$$\bar{x} \pm t_{\alpha/2,\,n-1}\,\frac{s}{\sqrt{n}}$$
<p><b>Example.</b> $n = 25$ orders, $\bar{x} = 52$, $s = 10$. With $t_{0.025,24} \approx 2.064$:</p>
$$52 \pm 2.064 \times \frac{10}{5} = 52 \pm 4.13 \;\Rightarrow\; [47.87,\; 56.13]$$

<h2>CI for a proportion</h2>
$$\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$
<p>A survey of 400 people with 220 "yes": $\hat{p} = 0.55$, margin $= 1.96\sqrt{0.55 \cdot 0.45/400} \approx 0.049$, so 95% CI ≈ [0.50, 0.60].</p>

<h2>What "95% confidence" really means</h2>
<div class="box warn"><p>It does <b>not</b> mean "there is a 95% probability that $\mu$ is in this particular interval". It means: if you repeated the sampling many times, about 95% of the intervals built this way would contain the true $\mu$. The <i>procedure</i> has 95% coverage.</p></div>

<h2>What changes the width</h2>
<ul>
  <li>Higher confidence (99% vs 95%) → wider.</li>
  <li>More data → narrower (by $1/\sqrt{n}$).</li>
  <li>More variable data → wider.</li>
</ul>

<pre><code>import numpy as np
from scipy import stats
x = np.random.default_rng(2).normal(52, 10, size=25)
ci = stats.t.interval(0.95, df=len(x)-1, loc=x.mean(), scale=stats.sem(x))
print(ci)</code></pre>`,
  quiz: [
    { q: "What happens to a confidence interval if you quadruple the sample size (all else equal)?", options: ["It becomes 4× narrower", "It becomes 2× narrower", "It stays the same", "It becomes wider"], answer: 1, explain: R`Width is proportional to $1/\sqrt{n}$; $\sqrt{4} = 2$.` },
    { q: "Which is the correct interpretation of a 95% CI?", options: ["95% of data points are inside it", "μ is inside it with 95% probability", "95% of intervals built this way contain μ", "The sample mean is 95% accurate"], answer: 2, explain: "Confidence refers to the long-run coverage of the method." }
  ]
},
{
  id: "skewness-kurtosis",
  title: "Skewness & Kurtosis",
  summary: "Describing the shape of a distribution: asymmetry and tail heaviness.",
  tags: ["skewness", "kurtosis", "shape", "log transform"],
  body: R`
<h2>Skewness — asymmetry</h2>
$$\text{skew} = \frac{1}{n}\sum\left(\frac{x_i - \bar{x}}{s}\right)^3$$
<ul>
  <li><b>≈ 0</b>: symmetric (normal). Mean ≈ median.</li>
  <li><b>Positive (right-skewed)</b>: long tail to the right. Mean > median. Examples: income, house prices, time on site.</li>
  <li><b>Negative (left-skewed)</b>: long tail to the left. Mean &lt; median. Example: scores on an easy exam.</li>
</ul>

<h2>Kurtosis — tails</h2>
$$\text{kurtosis} = \frac{1}{n}\sum\left(\frac{x_i - \bar{x}}{s}\right)^4$$
<p>The normal distribution has kurtosis 3. Most software reports <b>excess kurtosis</b> = kurtosis − 3, so normal = 0.</p>
<ul>
  <li><b>Leptokurtic</b> (excess > 0): heavy tails, more extreme values — e.g. financial returns.</li>
  <li><b>Mesokurtic</b> (≈ 0): like the normal.</li>
  <li><b>Platykurtic</b> (excess &lt; 0): light tails — e.g. the uniform distribution (−1.2).</li>
</ul>

<h2>Why it matters</h2>
<ul>
  <li>Many methods (t-tests, linear regression residuals) assume rough normality.</li>
  <li>Heavy tails mean outliers are common — consider robust statistics.</li>
  <li>Strong right skew often improves with a <b>log transform</b> ($\log(1 + x)$), a square root, or a Box-Cox transform.</li>
</ul>

<pre><code>import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
income = rng.lognormal(mean=10, sigma=0.8, size=5000)
print(stats.skew(income), stats.kurtosis(income))        # strongly positive
print(stats.skew(np.log(income)), stats.kurtosis(np.log(income)))   # ≈ 0, ≈ 0</code></pre>`,
  quiz: [
    { q: "A distribution has mean 80 and median 60. It is most likely…", options: ["left-skewed", "symmetric", "right-skewed", "uniform"], answer: 2, explain: "A long right tail pulls the mean above the median." },
    { q: "Excess kurtosis of a normal distribution is…", options: ["0", "1", "3", "−1.2"], answer: 0, explain: "Kurtosis is 3, so excess kurtosis is 3 − 3 = 0." }
  ]
},
{
  id: "hypothesis-testing",
  title: "Hypothesis Testing, p-values & Errors",
  summary: "A framework for deciding whether an observed effect could just be chance.",
  tags: ["hypothesis", "null", "p-value", "significance", "type i error", "type ii error", "power", "a/b test"],
  body: R`
<h2>The setup</h2>
<ul>
  <li><b>Null hypothesis $H_0$</b>: no effect / no difference (e.g. the new button does not change conversion).</li>
  <li><b>Alternative $H_1$</b>: there is an effect.</li>
  <li><b>Significance level $\alpha$</b>: the false-alarm rate you accept, usually 0.05.</li>
</ul>

<h2>The steps</h2>
<ol>
  <li>State $H_0$ and $H_1$, and choose $\alpha$ — <i>before</i> looking at the data.</li>
  <li>Compute a <b>test statistic</b> measuring how far the data is from $H_0$.</li>
  <li>Compute the <b>p-value</b>.</li>
  <li>If $p \le \alpha$, reject $H_0$; otherwise, fail to reject it.</li>
</ol>

<h2>The p-value</h2>
<p>The p-value is the probability of seeing data <b>at least as extreme</b> as what you observed, <b>assuming $H_0$ is true</b>.</p>
<div class="box warn"><p>A p-value is <b>not</b> the probability that $H_0$ is true, and it does not measure the size or importance of an effect. With huge samples, tiny useless effects become "significant". Always report the effect size and a confidence interval too.</p></div>

<h2>One-tailed vs two-tailed</h2>
<p>Two-tailed $H_1$: "different" ($\mu \ne \mu_0$). One-tailed: "greater" or "less". Choose before seeing the data.</p>

<h2>Type I and Type II errors</h2>
<table>
<tr><th></th><th>$H_0$ true</th><th>$H_0$ false</th></tr>
<tr><td>Reject $H_0$</td><td><b>Type I error</b> (false positive), prob. $\alpha$</td><td>Correct (power $= 1 - \beta$)</td></tr>
<tr><td>Don't reject</td><td>Correct</td><td><b>Type II error</b> (false negative), prob. $\beta$</td></tr>
</table>
<ul>
  <li>Lowering $\alpha$ reduces Type I errors but increases Type II errors.</li>
  <li><b>Power</b> grows with larger samples, larger true effects and less noise. Run a power analysis to choose the sample size before an A/B test.</li>
</ul>

<h2>Multiple testing</h2>
<p>Run 20 tests at $\alpha = 0.05$ with no real effects and you expect one false positive. Corrections: Bonferroni (use $\alpha/m$) or the Benjamini–Hochberg false discovery rate.</p>

<pre><code>from statsmodels.stats.power import TTestIndPower
# sample size per group to detect effect size d=0.3 with 80% power
n = TTestIndPower().solve_power(effect_size=0.3, alpha=0.05, power=0.8)
print(round(n))   # about 175</code></pre>`,
  quiz: [
    { q: "A test gives p = 0.03 with α = 0.05. What do you conclude?", options: ["H0 is true with probability 3%", "Reject H0", "Accept H0", "The effect is large"], answer: 1, explain: "p ≤ α, so the result is statistically significant — that says nothing about size." },
    { q: "Concluding that a drug works when it actually doesn't is a…", options: ["Type I error", "Type II error", "Correct decision", "Power"], answer: 0, explain: "Rejecting a true null hypothesis = false positive = Type I." }
  ]
},
{
  id: "statistical-tests",
  title: "Statistical Tests: z, t, F, Chi-square",
  summary: "Which test to use for which question, with Python examples.",
  tags: ["t-test", "paired t-test", "z-test", "f-test", "anova", "chi-square", "test selection"],
  body: R`
<h2>Choosing a test</h2>
<table>
<tr><th>Question</th><th>Test</th></tr>
<tr><td>Mean vs a known value, σ known or n large</td><td>One-sample z-test</td></tr>
<tr><td>Mean vs a known value, σ unknown</td><td>One-sample t-test</td></tr>
<tr><td>Means of two independent groups</td><td>Two-sample t-test (Welch's if variances differ)</td></tr>
<tr><td>Same subjects measured twice (before/after)</td><td>Paired t-test</td></tr>
<tr><td>Two proportions (A/B conversion)</td><td>Two-proportion z-test</td></tr>
<tr><td>Equality of two variances</td><td>F-test</td></tr>
<tr><td>Means of 3+ groups</td><td>ANOVA (F-test)</td></tr>
<tr><td>Association between two categorical variables</td><td>Chi-square test of independence</td></tr>
<tr><td>Observed counts vs expected distribution</td><td>Chi-square goodness of fit</td></tr>
</table>

<h2>z-test</h2>
$$z = \frac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$$
<p>Compare $z$ to the standard normal: $|z| > 1.96$ → significant at 5% (two-tailed).</p>

<h2>t-tests</h2>
<p>One-sample: $\;t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$, with $n-1$ degrees of freedom.</p>
<p>Two-sample (Welch): $\;t = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$.</p>
<p><b>Paired:</b> compute the differences $d_i = \text{after}_i - \text{before}_i$ and run a one-sample t-test on them against 0. Pairing removes person-to-person variation and gives much more power.</p>

<h2>F-test and ANOVA</h2>
<p>The F statistic is a ratio of variances. For two variances, $F = s_1^2/s_2^2$. In one-way ANOVA:</p>
$$F = \frac{\text{variance between group means}}{\text{variance within groups}}$$
<p>A large F means group means differ more than noise would explain. If ANOVA is significant, use a post-hoc test (e.g. Tukey) to find which groups differ.</p>

<h2>Chi-square test</h2>
$$\chi^2 = \sum \frac{(O - E)^2}{E}$$
<p>$O$ = observed counts, $E$ = expected counts under $H_0$. For independence in a table, $E = \frac{\text{row total} \times \text{column total}}{\text{grand total}}$ and $df = (r-1)(c-1)$. Expected counts should be at least about 5 in each cell.</p>

<pre><code>import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
a, b = rng.normal(10, 2, 40), rng.normal(11, 2, 40)

print(stats.ttest_1samp(a, popmean=10))
print(stats.ttest_ind(a, b, equal_var=False))      # Welch's t-test
before, after = rng.normal(80, 5, 30), None
after = before + rng.normal(1.5, 2, 30)
print(stats.ttest_rel(after, before))              # paired
print(stats.f_oneway(a, b, rng.normal(10.5, 2, 40)))  # ANOVA

table = np.array([[60, 240],    # ad:      bought / not
                  [40, 660]])   # organic: bought / not
chi2, p, dof, expected = stats.chi2_contingency(table)
print(chi2, p)

from statsmodels.stats.proportion import proportions_ztest
print(proportions_ztest(count=[120, 150], nobs=[2000, 2000]))  # A/B test</code></pre>`,
  quiz: [
    { q: "You measure 30 patients' blood pressure before and after a drug. Which test?", options: ["Two-sample t-test", "Paired t-test", "Chi-square", "F-test"], answer: 1, explain: "Same subjects measured twice → paired." },
    { q: "Is gender associated with product preference (3 products)? Which test?", options: ["ANOVA", "Paired t-test", "Chi-square test of independence", "z-test for a mean"], answer: 2, explain: "Two categorical variables → chi-square." },
    { q: "Comparing average delivery time across 4 warehouses uses…", options: ["ANOVA", "Chi-square", "Paired t-test", "Pearson correlation"], answer: 0, explain: "Means of 3+ groups → one-way ANOVA." }
  ]
},
{
  id: "correlation",
  title: "Correlation: Pearson, Spearman & Cosine",
  summary: "Measuring how two variables move together — and why correlation is not causation.",
  tags: ["correlation", "covariance", "pearson", "spearman", "cosine similarity", "causation"],
  body: R`
<h2>Covariance</h2>
$$\text{cov}(X, Y) = \frac{1}{n-1}\sum (x_i - \bar{x})(y_i - \bar{y})$$
<p>Positive when the variables tend to be above their means together. Its scale depends on the units, so it is hard to interpret alone.</p>

<h2>Pearson correlation</h2>
$$r = \frac{\text{cov}(X, Y)}{s_X\,s_Y} \in [-1, 1]$$
<ul>
  <li>Measures the strength of a <b>linear</b> relationship.</li>
  <li>$r = 1$ / $-1$: perfect increasing / decreasing line; $r = 0$: no linear relation.</li>
  <li>$r^2$ is the share of variance in $Y$ explained by a linear fit on $X$.</li>
  <li>Sensitive to outliers.</li>
</ul>
<div data-demo="correlation"></div>

<h2>Spearman rank correlation</h2>
<p>Replace each value by its rank, then compute Pearson's $r$ on the ranks. It measures any <b>monotonic</b> relationship (always increasing or always decreasing, not necessarily linear) and is robust to outliers. Without ties:</p>
$$\rho = 1 - \frac{6\sum d_i^2}{n(n^2 - 1)}$$
<p>where $d_i$ is the difference between the two ranks of item $i$. Kendall's $\tau$ is another rank-based option.</p>

<h2>Cosine similarity</h2>
$$\cos(\mathbf{x}, \mathbf{y}) = \frac{\mathbf{x}\cdot\mathbf{y}}{\|\mathbf{x}\|\,\|\mathbf{y}\|}$$
<p>Compares direction only. Pearson correlation is exactly the cosine similarity of the two <i>mean-centered</i> vectors. Cosine is the standard similarity for text vectors and embeddings.</p>

<div class="box warn"><p><b>Correlation ≠ causation.</b> Ice-cream sales and drownings are correlated because both rise in summer (a <i>confounder</i>). Also, $r = 0$ does not mean "no relationship": $y = x^2$ on symmetric data has $r \approx 0$. Always plot your data.</p></div>

<pre><code>import numpy as np, pandas as pd
from scipy import stats
x = np.arange(1, 11)
y = np.exp(x / 2)                  # monotonic but not linear
print(stats.pearsonr(x, y))        # r ≈ 0.86
print(stats.spearmanr(x, y))       # rho = 1.0
df = pd.DataFrame({"x": x, "y": y})
print(df.corr(method="spearman"))

from sklearn.metrics.pairwise import cosine_similarity
print(cosine_similarity([[1, 2, 3]], [[2, 4, 6.5]]))</code></pre>`,
  quiz: [
    { q: "y always increases with x, but along a curve. Which measure gives exactly 1?", options: ["Pearson", "Spearman", "Covariance", "Neither"], answer: 1, explain: "The ranks are perfectly aligned, so Spearman's ρ = 1." },
    { q: "r = −0.9 between price and units sold means…", options: ["price causes low sales", "a strong negative linear association", "no relationship", "90% of sales are explained by price changes"], answer: 1, explain: "Strong negative linear association; it does not prove causation (and r² = 0.81, not 0.9)." }
  ]
},
{
  id: "sampling",
  title: "Sampling Techniques",
  summary: "How to pick a sample that represents the population — and the biases to avoid.",
  tags: ["sampling", "random", "stratified", "cluster", "systematic", "bias", "train test split"],
  body: R`
<p>The quality of any conclusion depends on how the sample was drawn. A huge biased sample is worse than a small random one.</p>

<h2>Probability sampling</h2>
<table>
<tr><th>Method</th><th>How</th><th>When</th></tr>
<tr><td>Simple random</td><td>Every unit has equal chance</td><td>Default; needs a full list of the population</td></tr>
<tr><td>Stratified</td><td>Split into groups (strata), sample randomly within each</td><td>Ensure small groups are represented; reduces variance</td></tr>
<tr><td>Cluster</td><td>Randomly pick whole groups (schools, cities), survey all in them</td><td>Cheaper when the population is spread out</td></tr>
<tr><td>Systematic</td><td>Every k-th unit after a random start</td><td>Simple to run; beware of periodic patterns</td></tr>
</table>

<h2>Non-probability sampling</h2>
<p>Convenience (whoever is easy to reach), voluntary response (online polls), snowball (referrals), quota. Cheap, but you cannot compute valid margins of error.</p>

<h2>Common biases</h2>
<ul>
  <li><b>Selection bias</b>: the sample systematically differs from the population.</li>
  <li><b>Survivorship bias</b>: only looking at items that "survived" (e.g. successful companies).</li>
  <li><b>Non-response bias</b>: the people who answer differ from those who don't.</li>
  <li><b>Leakage</b> (machine learning): information from the test set leaks into training.</li>
</ul>

<h2>Sampling in machine learning</h2>
<ul>
  <li><b>Stratified train/test split</b> keeps class proportions equal — important with imbalanced labels.</li>
  <li><b>Time-based split</b> for time series: train on the past, test on the future.</li>
  <li><b>Group split</b>: keep all rows of one user in the same fold.</li>
  <li><b>Over/under-sampling</b> (e.g. SMOTE) to handle class imbalance — only on the training set.</li>
</ul>

<pre><code>import pandas as pd
from sklearn.model_selection import train_test_split
df = pd.DataFrame({"x": range(1000), "label": [1]*50 + [0]*950})

train, test = train_test_split(df, test_size=0.2, stratify=df.label, random_state=0)
print(train.label.mean(), test.label.mean())   # both 0.05

simple = df.sample(n=100, random_state=0)
strat  = df.groupby("label", group_keys=False).sample(frac=0.1, random_state=0)</code></pre>`,
  quiz: [
    { q: "Only 5% of your samples are fraud. Which split keeps the 5% ratio in both train and test?", options: ["Systematic", "Stratified", "Cluster", "Convenience"], answer: 1, explain: "Stratifying by the label preserves the class proportions." },
    { q: "A survey posted on a website, answered by whoever wants to, is…", options: ["simple random sampling", "voluntary response sampling", "stratified sampling", "cluster sampling"], answer: 1, explain: "Self-selected respondents — prone to non-response and selection bias." }
  ]
},
{
  id: "nonparametric",
  title: "Non-Parametric Tests",
  summary: "Tests that don't assume a normal distribution.",
  tags: ["non-parametric", "mann-whitney", "wilcoxon", "kruskal-wallis", "shapiro", "permutation test"],
  body: R`
<p><b>Parametric</b> tests (t-test, ANOVA) assume the data, or the sample means, follow a specific distribution — usually normal. <b>Non-parametric</b> tests make fewer assumptions, typically working with <b>ranks</b> instead of raw values.</p>

<h2>When to use them</h2>
<ul>
  <li>Small samples that are clearly not normal.</li>
  <li>Ordinal data (ratings 1–5, rankings).</li>
  <li>Strong outliers or heavy tails.</li>
</ul>
<p>The price: when the parametric assumptions do hold, non-parametric tests have somewhat less power.</p>

<h2>Parametric ↔ non-parametric equivalents</h2>
<table>
<tr><th>Situation</th><th>Parametric</th><th>Non-parametric</th></tr>
<tr><td>Two independent groups</td><td>Two-sample t-test</td><td>Mann–Whitney U</td></tr>
<tr><td>Paired measurements</td><td>Paired t-test</td><td>Wilcoxon signed-rank</td></tr>
<tr><td>3+ independent groups</td><td>One-way ANOVA</td><td>Kruskal–Wallis</td></tr>
<tr><td>3+ repeated measures</td><td>Repeated-measures ANOVA</td><td>Friedman</td></tr>
<tr><td>Correlation</td><td>Pearson</td><td>Spearman / Kendall</td></tr>
</table>

<h2>Checking normality</h2>
<p>Use a Q–Q plot (points should follow a straight line) and/or the Shapiro–Wilk test ($H_0$: data is normal). With large $n$, Shapiro–Wilk flags tiny, harmless departures, and the CLT often makes t-tests fine anyway.</p>

<h2>Permutation test</h2>
<p>A flexible, assumption-light idea: if $H_0$ (no difference) is true, group labels are interchangeable. Shuffle the labels thousands of times, recompute the difference each time, and see how often a shuffled difference is as large as the real one. That fraction is the p-value.</p>

<pre><code>import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
a = rng.exponential(1.0, 25)       # skewed data
b = rng.exponential(1.6, 25)

print(stats.shapiro(a))            # small p → not normal
print(stats.mannwhitneyu(a, b))
print(stats.wilcoxon(a - b))       # if a and b were paired
print(stats.kruskal(a, b, rng.exponential(1.2, 25)))

# permutation test for difference in means
obs = b.mean() - a.mean()
pooled = np.concatenate([a, b])
diffs = []
for _ in range(10_000):
    rng.shuffle(pooled)
    diffs.append(pooled[25:].mean() - pooled[:25].mean())
print("p =", np.mean(np.abs(diffs) &gt;= abs(obs)))</code></pre>`,
  quiz: [
    { q: "The non-parametric alternative to the two-sample t-test is…", options: ["Wilcoxon signed-rank", "Mann–Whitney U", "Kruskal–Wallis", "Chi-square"], answer: 1, explain: "Mann–Whitney U compares two independent groups using ranks." },
    { q: "Customer satisfaction ratings (1–5) for 3 store branches. A good test is…", options: ["One-way ANOVA", "Kruskal–Wallis", "Paired t-test", "Pearson correlation"], answer: 1, explain: "Ordinal data across 3+ independent groups → Kruskal–Wallis." }
  ]
}
  ]
});
})();
