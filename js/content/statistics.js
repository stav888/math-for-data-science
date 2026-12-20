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
<p><b>Descriptive statistics</b> turn a raw list of numbers into a short story: where the data sits, how spread out it is, and which points look unusual. You are not yet claiming anything about a larger population — only summarizing what you have.</p>

<h2>Measures of central tendency</h2>
<ul>
  <li><b>Mean</b>: $\bar{x} = \frac{1}{n}\sum x_i$, the balance point; sensitive to outliers.</li>
  <li><b>Median</b>: the middle value after sorting, robust to outliers.</li>
  <li><b>Mode</b>: the most frequent value, useful for categorical data.</li>
</ul>
<p>Salaries $[30, 32, 35, 38, 400]$ (thousands): the mean is $\mathbf{107}$, the median is $\mathbf{35}$. One extreme salary pulls the average far above a "typical" person; the median stays with the cluster. Modes can be multimodal: $[2, 2, 3, 5, 5]$ has modes <b>2</b> and <b>5</b>.</p>

<h2>Measures of spread</h2>
<ul>
  <li><b>Range</b>: max − min — simple, but one extreme value can dominate it.</li>
  <li><b>Variance</b> (sample): $s^2 = \frac{1}{n-1}\sum (x_i - \bar{x})^2$</li>
  <li><b>Standard deviation</b>: $s = \sqrt{s^2}$, in the same units as the data.</li>
  <li><b>Interquartile range</b>: $\text{IQR} = Q_3 - Q_1$, the spread of the middle 50%.</li>
</ul>
<p>Quick check on $[2, 4, 4, 4, 5, 5, 7, 9]$: mean $= \mathbf{5}$, every squared deviation from 5 sums to <b>32</b>, so sample variance is $32/7 \approx \mathbf{4.57}$ and $s \approx \mathbf{2.14}$.</p>
<div class="box"><p><b>Why $n-1$?</b> The sample mean is computed from the same data, so deviations from it are slightly too small. Dividing by $n - 1$ (Bessel's correction) makes $s^2$ an unbiased estimate of the population variance.</p></div>

<h2>Measures of position</h2>
<ul>
  <li><b>Percentiles / quantiles</b>: the $p$-th percentile has $p\%$ of the data below it. $Q_1$ = 25th, median = 50th, $Q_3$ = 75th.</li>
  <li><b>z-score</b>: $z = (x - \bar{x})/s$, how many standard deviations from the mean.</li>
</ul>
<p>If mean $= \mathbf{50}$ and $s = \mathbf{5}$, a score of <b>40</b> has $z = (40-50)/5 = \mathbf{-2}$ (about two SDs below the mean).</p>

<h2>Outliers: the 1.5 × IQR rule</h2>
<p>A value is flagged as an outlier if it is below $Q_1 - 1.5\,\text{IQR}$ or above $Q_3 + 1.5\,\text{IQR}$. This is the rule a box plot uses for its whiskers.</p>
<p>With $Q_1 = \mathbf{10}$, $Q_3 = \mathbf{18}$: IQR $= 8$, lower fence $= 10 - 12 = \mathbf{-2}$, upper fence $= 18 + 12 = \mathbf{30}$. So <b>31</b> is an outlier; <b>22</b> is not.</p>

<h2>Why it matters</h2>
<ul>
  <li>Skewed money or latency data often wants the <b>median</b>, not only the mean.</li>
  <li>Spread ($s$, IQR) shows whether two groups really differ or just look noisy.</li>
  <li>z-scores and the IQR fence catch typos and rare events before you model.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>import numpy as np, pandas as pd
x = pd.Series([30, 32, 35, 38, 400])
print(x.mean(), x.median())          # 107.0 35.0
print(x.std())                       # sample std (ddof=1 by default in pandas)
print(np.std(x))                     # population std (ddof=0 by default in numpy!)
q1, q3 = x.quantile([.25, .75])
iqr = q3 - q1
print(x[(x &lt; q1 - 1.5*iqr) | (x &gt; q3 + 1.5*iqr)])   # 400 is an outlier
z = (x - x.mean()) / x.std()
print(z.round(2))
print(x.describe())</code></pre>`,
  quiz: [
    { q: "Which measure of center is least affected by a few extreme values?", options: ["Mean", "Median", "Range", "Variance"], answer: 1, explain: "The median depends only on the middle of the sorted data." },
    { q: "Q1 = 20 and Q3 = 30. Above which value is a point an outlier by the 1.5×IQR rule?", options: ["35", "40", "45", "60"], answer: 2, explain: "IQR = 10; 30 + 15 = 45." },
    { q: "For the dataset [2, 4, 4, 4, 5, 5, 7, 9], what is the mode?", options: ["4", "4.5", "5", "7"], answer: 0, explain: "4 appears three times, more than any other value." },
    { q: "What is the sample variance of [10, 10, 10, 10]?", options: ["0", "10", "1", "Undefined"], answer: 0, explain: "All values equal the mean, so every squared deviation is 0." },
    { q: "A dataset has Q1 = 10, Q3 = 18. Which value is an outlier by the 1.5×IQR rule?", options: ["0", "5", "22", "31"], answer: 3, explain: "IQR = 8. The lower fence is 10 − 12 = −2 and the upper fence is 18 + 12 = 30. 31 is above 30." },
    { q: "If every value in a dataset increases by 5, what happens to the standard deviation?", options: ["It increases by 5", "It increases by 25", "It stays the same", "It becomes 0"], answer: 2, explain: "Adding a constant shifts all values equally, so the spread around the mean does not change." },
    { q: "Which measure is reported in the same units as the original data?", options: ["Variance", "Standard deviation", "Squared z-score", "Covariance of standardized data"], answer: 1, explain: "Standard deviation is the square root of variance, so it returns to the original units." },
    { q: "A value has z = -2 in a dataset with mean 50 and standard deviation 5. What is the value?", options: ["40", "48", "52", "60"], answer: 0, explain: "x = mean + z*s = 50 + (-2)*5 = 40." },
    { q: "Which statistic describes the spread of the middle 50% of the data?", options: ["Range", "IQR", "Variance", "Mean absolute deviation from 0"], answer: 1, explain: "IQR = Q3 − Q1, the distance between the 25th and 75th percentiles." },
    { q: "In pandas, which default differs from NumPy when computing standard deviation?", options: ["pandas uses ddof=1, NumPy uses ddof=0", "pandas uses ddof=0, NumPy uses ddof=1", "Both use ddof=1", "Both use ddof=0"], answer: 0, explain: "pandas .std() defaults to sample std (ddof=1), while np.std() defaults to population std (ddof=0)." }
  ]
},
{
  id: "inferential-statistics",
  title: "Inferential Statistics & the CLT",
  summary: "From a sample to the population, and why averages are nearly normal.",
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
<p>An <b>estimator</b> is a rule for computing a guess of a parameter from data. It is <b>unbiased</b> if on average it equals the true value. Good estimators balance bias and variance, the same <b>bias–variance trade-off</b> you meet in machine learning models.</p>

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
    { q: "The Central Limit Theorem says that, for large n…", options: ["the data becomes normal", "the sample mean is approximately normally distributed", "the variance becomes 0", "the median equals the mean"], answer: 1, explain: "It is about the distribution of the average, not the raw data." },
    { q: "A population has mean μ = 100. You take many random samples and compute x̄ each time. What should the average of those x̄ values be close to?", options: ["0", "The sample median", "100", "100/√n"], answer: 2, explain: "The sample mean is an unbiased estimator of the population mean, so its sampling distribution is centered at μ." },
    { q: "If the sample size increases from 25 to 100, the standard error of the mean becomes…", options: ["4 times larger", "2 times larger", "2 times smaller", "4 times smaller"], answer: 2, explain: "SE is proportional to 1/√n. √100/√25 = 2, so the error is halved." },
    { q: "Which statement describes the Law of Large Numbers?", options: ["Sample means become normal as n grows", "The sample mean tends to approach the population mean as n grows", "The population becomes normal as n grows", "Standard deviation becomes 0 for any n > 30"], answer: 1, explain: "LLN is about convergence of the sample average to the true mean; normality of the average is the CLT." },
    { q: "A bootstrap estimate of standard error is computed by…", options: ["sampling without replacement from the population", "resampling with replacement from the observed sample", "increasing the sample size until n ≥ 30", "using only the median of the sample"], answer: 1, explain: "Bootstrap resamples the observed data with replacement many times and measures the statistic's spread." },
    { q: "The standard error measures…", options: ["the spread of individual data points", "the spread of a sample statistic across repeated samples", "the bias of the population", "the range of the sample"], answer: 1, explain: "SE is the standard deviation of a sampling distribution, such as the distribution of x̄." },
    { q: "A heavily skewed population distribution is sampled with n = 50. What does the CLT suggest about the sampling distribution of x̄?", options: ["It will be heavily skewed like the population", "It will be approximately normal", "It will be uniform", "It cannot be described"], answer: 1, explain: "The CLT says sample means become approximately normal for sufficiently large n, even when the raw data is skewed." },
    { q: "Which symbol is a population parameter?", options: ["x̄", "s", "μ", "p̂"], answer: 2, explain: "μ is the population mean; x̄, s, and p̂ are sample statistics." },
    { q: "You want the standard error of the mean to be 1/3 of its current value. How must n change?", options: ["Multiply n by 3", "Multiply n by 6", "Multiply n by 9", "Multiply n by √3"], answer: 2, explain: "SE ∝ 1/√n, so to divide SE by 3 you need √n to be 3 times larger, meaning n becomes 9 times larger." }
  ]
},
{
  id: "confidence-intervals",
  title: "Confidence Intervals",
  summary: "A range of plausible values for a parameter, with a stated level of confidence.",
  tags: ["confidence interval", "margin of error", "t distribution"],
  body: R`
<p>A point estimate ("the average order is <b>52</b> USD") hides its uncertainty. A <b>confidence interval</b> gives a range of plausible values for the unknown parameter:</p>
$$\text{estimate} \;\pm\; \text{critical value} \times \text{standard error}$$
<p>The second term is the <b>margin of error</b>. Half the width of a symmetric CI is that margin.</p>

<h2>CI for a mean</h2>
<p>If $\sigma$ is known (rare): $\;\bar{x} \pm z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}$. For 95%, $z_{0.025} = \mathbf{1.96}$.</p>
<p>Usually $\sigma$ is unknown, so use $s$ and the <b>t-distribution</b> with $n-1$ degrees of freedom:</p>
$$\bar{x} \pm t_{\alpha/2,\,n-1}\,\frac{s}{\sqrt{n}}$$
<p><b>Worked example.</b> $n = \mathbf{25}$ orders, $\bar{x} = \mathbf{52}$, $s = \mathbf{10}$. With $t_{0.025,24} \approx \mathbf{2.064}$:</p>
$$52 \pm 2.064 \times \frac{10}{5} = 52 \pm 4.13 \;\Rightarrow\; [\mathbf{47.87},\; \mathbf{56.13}]$$
<p>So the margin of error is about <b>4.13</b>. As degrees of freedom grow, $t$ critical values shrink toward <b>1.96</b>.</p>

<h2>CI for a proportion</h2>
$$\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$
<p>A survey of <b>400</b> people with <b>220</b> "yes": $\hat{p} = \mathbf{0.55}$, margin $= 1.96\sqrt{0.55 \cdot 0.45/400} \approx \mathbf{0.049}$, so 95% CI ≈ $[\mathbf{0.50},\; \mathbf{0.60}]$. The product $\hat{p}(1-\hat{p})$ is largest at $\hat{p} = 0.5$, so polls near a toss-up are the widest.</p>

<h2>What "95% confidence" really means</h2>
<div class="box warn"><p>It does <b>not</b> mean "there is a 95% probability that $\mu$ is in this particular interval". It means: if you repeated the sampling many times, about <b>95%</b> of the intervals built this way would contain the true $\mu$. The <i>procedure</i> has 95% coverage.</p></div>

<h2>What changes the width</h2>
<ul>
  <li>Higher confidence (99% vs 95%) → wider critical value.</li>
  <li>More data → narrower by $1/\sqrt{n}$ (quadruple $n$ to cut the margin in half).</li>
  <li>More variable data → larger $s$, wider interval.</li>
</ul>

<h2>Why it matters</h2>
<ul>
  <li>A lone average without a CI looks more precise than it is; product and science reports should show the range.</li>
  <li>Comparing two CIs that barely overlap is a first hint that a difference may be real (formal tests come next).</li>
  <li>Planning sample size: decide the margin you can tolerate, then solve for $n$.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>import numpy as np
from scipy import stats
x = np.random.default_rng(2).normal(52, 10, size=25)
ci = stats.t.interval(0.95, df=len(x)-1, loc=x.mean(), scale=stats.sem(x))
print(ci)
# proportion-style SE for p̂ = 0.55, n = 400
se = np.sqrt(0.55 * 0.45 / 400)
print(0.55 - 1.96*se, 0.55 + 1.96*se)</code></pre>`,
  quiz: [
    { q: "What happens to a confidence interval if you quadruple the sample size (all else equal)?", options: ["It becomes 4× narrower", "It becomes 2× narrower", "It stays the same", "It becomes wider"], answer: 1, explain: R`Width is proportional to $1/\sqrt{n}$; $\sqrt{4} = 2$.` },
    { q: "Which is the correct interpretation of a 95% CI?", options: ["95% of data points are inside it", "μ is inside it with 95% probability", "95% of intervals built this way contain μ", "The sample mean is 95% accurate"], answer: 2, explain: "Confidence refers to the long-run coverage of the method." },
    { q: "A 95% confidence interval for a mean is [10, 14]. What is the sample mean?", options: ["10", "11", "12", "14"], answer: 2, explain: "The CI is centered at the estimate: (10 + 14) / 2 = 12." },
    { q: "A 95% CI for a mean is [10, 14]. What is the margin of error?", options: ["2", "4", "12", "1.96"], answer: 0, explain: "Margin of error is half the width: (14 − 10) / 2 = 2." },
    { q: "Keeping everything else the same, a 99% confidence interval compared to a 95% CI is…", options: ["narrower", "the same width", "wider", "centered at a different mean"], answer: 2, explain: "Higher confidence requires a larger critical value, which increases the margin of error." },
    { q: "Why do we often use the t-distribution instead of the normal distribution for a mean CI?", options: ["Because the data is categorical", "Because the population standard deviation σ is usually unknown", "Because t gives narrower intervals", "Because n must be larger than 1000"], answer: 1, explain: "When σ is unknown and estimated by s, the extra uncertainty is captured by the t-distribution." },
    { q: "As degrees of freedom increase, the t-distribution…", options: ["becomes more skewed", "becomes closer to the standard normal", "moves its mean away from 0", "has heavier and heavier tails"], answer: 1, explain: "With more data, the estimate of σ improves and the t-distribution approaches N(0,1)." },
    { q: "A poll reports 60% support with a 95% CI of [56%, 64%]. Which statement is correct?", options: ["60% of people are in the interval", "There is a 95% chance the true support is between 56% and 64%", "The method used would capture the true support in about 95% of repeated samples", "95% of future polls will give 60%"], answer: 2, explain: "Confidence describes the long-run coverage rate of the interval procedure." },
    { q: "For a proportion CI, the standard error is largest (all else equal) when p̂ is…", options: ["0.1", "0.3", "0.5", "0.9"], answer: 2, explain: "p̂(1−p̂) is maximized at p̂ = 0.5, giving the largest uncertainty." },
    { q: "You compute a 95% CI from 25 observations. Which change alone would make it narrower?", options: ["Use 99% confidence", "Use a smaller sample", "Use a larger sample", "Increase the sample standard deviation"], answer: 2, explain: "A larger n reduces s/√n, so the interval becomes narrower." }
  ]
},
{
  id: "skewness-kurtosis",
  title: "Skewness & Kurtosis",
  summary: "Describing the shape of a distribution: asymmetry and tail heaviness.",
  tags: ["skewness", "kurtosis", "shape", "log transform"],
  body: R`
<p>Mean and variance describe location and spread. <b>Skewness</b> and <b>kurtosis</b> describe <i>shape</i>: which side the long tail sits on, and how often extreme values appear compared with a normal curve.</p>

<h2>Skewness, asymmetry</h2>
$$\text{skew} = \frac{1}{n}\sum\left(\frac{x_i - \bar{x}}{s}\right)^3$$
<ul>
  <li><b>≈ 0</b>: symmetric (normal). Mean ≈ median.</li>
  <li><b>Positive (right-skewed)</b>: long tail to the right. Mean &gt; median. Examples: income, house prices, time on site.</li>
  <li><b>Negative (left-skewed)</b>: long tail to the left. Mean &lt; median. Example: scores on an easy exam.</li>
</ul>
<p><b>Worked check.</b> Mean <b>80</b> and median <b>60</b> points to a right tail: a few large values drag the mean upward. Mean <b>40</b> with median <b>55</b> points the other way. Cubing standardized values keeps the sign of each deviation, so one side can dominate the sum.</p>

<h2>Kurtosis, tails</h2>
$$\text{kurtosis} = \frac{1}{n}\sum\left(\frac{x_i - \bar{x}}{s}\right)^4$$
<p>The normal distribution has kurtosis <b>3</b>. Most software reports <b>excess kurtosis</b> = kurtosis − 3, so normal = <b>0</b>.</p>
<ul>
  <li><b>Leptokurtic</b> (excess &gt; 0): heavy tails, more extreme values, e.g. financial returns.</li>
  <li><b>Mesokurtic</b> (≈ 0): like the normal.</li>
  <li><b>Platykurtic</b> (excess &lt; 0): light tails, e.g. the uniform distribution (about <b>−1.2</b>).</li>
</ul>
<p>Fourth powers punish large $|z|$ hard. A few outliers can push excess kurtosis well above <b>0</b> even when the middle looks calm.</p>

<h2>Transforms for skew</h2>
<p>Strong right skew on positive data often softens under $\log(1+x)$, a square root, or Box–Cox. After a good transform, skewness moves toward <b>0</b> and mean/median line up again. Never transform blindly: keep a path back to the original units for reporting.</p>

<h2>Why it matters</h2>
<ul>
  <li>Many methods (t-tests, linear regression residuals) assume rough normality; skew and heavy tails break that story.</li>
  <li>Heavy tails mean outliers are common — prefer medians, robust loss, or models that expect fat tails.</li>
  <li>Feature engineering in ML often starts with a log on money, counts, or dwell time for exactly this reason.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
income = rng.lognormal(mean=10, sigma=0.8, size=5000)
print(stats.skew(income), stats.kurtosis(income))        # strongly positive
print(np.mean(income), np.median(income))                # mean &gt; median
print(stats.skew(np.log(income)), stats.kurtosis(np.log(income)))   # ≈ 0, ≈ 0
u = rng.uniform(0, 1, size=5000)
print(stats.kurtosis(u))                                 # platykurtic, near -1.2</code></pre>`,
  quiz: [
    { q: "A distribution has mean 80 and median 60. It is most likely…", options: ["left-skewed", "symmetric", "right-skewed", "uniform"], answer: 2, explain: "A long right tail pulls the mean above the median." },
    { q: "Excess kurtosis of a normal distribution is…", options: ["0", "1", "3", "−1.2"], answer: 0, explain: "Kurtosis is 3, so excess kurtosis is 3 − 3 = 0." },
    { q: "Which dataset is most likely right-skewed?", options: ["Exam scores on a very easy test", "Heights of adult men", "Household incomes in a city", "Die rolls from a fair die"], answer: 2, explain: "Incomes often have a long right tail: most values are moderate, with a few very high values." },
    { q: "In a left-skewed distribution, the typical relationship is…", options: ["mean > median", "mean = median", "mean < median", "mean = mode only"], answer: 2, explain: "A long left tail pulls the mean down below the median." },
    { q: "A distribution has excess kurtosis much greater than 0. This means…", options: ["it is symmetric", "it has heavier tails and more extreme values than a normal", "it has lighter tails than a normal", "it has no outliers"], answer: 1, explain: "Positive excess kurtosis (leptokurtic) indicates heavier tails than the normal distribution." },
    { q: "Which transform is commonly used to reduce strong right skew in positive data?", options: ["Squaring", "Log transform", "Multiplying by -1 only", "Adding a constant"], answer: 1, explain: "A log transform compresses large values more than small ones, often making right-skewed data more symmetric." },
    { q: "The uniform distribution has excess kurtosis of about -1.2. It is…", options: ["leptokurtic", "mesokurtic", "platykurtic", "right-skewed"], answer: 2, explain: "Negative excess kurtosis means lighter tails than normal, which is called platykurtic." },
    { q: "Why can heavy tails be a problem for methods that assume normality?", options: ["They make the mean exactly equal to the median", "Extreme values occur more often than the normal model expects", "They remove all variance", "They force skewness to be zero"], answer: 1, explain: "Heavy-tailed distributions produce outliers more frequently, which can distort tests and estimates based on normal assumptions." },
    { q: "If a distribution is perfectly symmetric, its skewness is typically…", options: ["positive", "negative", "near 0", "equal to its kurtosis"], answer: 2, explain: "Symmetry means left and right deviations balance, giving skewness around zero." },
    { q: "After applying log to strongly right-skewed positive data, you would usually expect…", options: ["skewness to move closer to 0", "skewness to become more positive", "all values to become negative in magnitude", "the mean to become larger than before"], answer: 0, explain: "Log compresses the right tail and often makes the distribution closer to symmetric." }
  ]
},
{
  id: "hypothesis-testing",
  title: "Hypothesis Testing, p-values & Errors",
  summary: "A framework for deciding whether an observed effect could just be chance.",
  tags: ["hypothesis", "null", "p-value", "significance", "type i error", "type ii error", "power", "a/b test"],
  body: R`
<p>Hypothesis testing is a decision framework: given sample noise, is the observed effect still surprising under a "nothing happened" story? You fix the false-alarm rate up front, then let the data speak.</p>

<h2>The setup</h2>
<ul>
  <li><b>Null hypothesis $H_0$</b>: no effect / no difference (e.g. the new button does not change conversion).</li>
  <li><b>Alternative $H_1$</b>: there is an effect.</li>
  <li><b>Significance level $\alpha$</b>: the false-alarm rate you accept, usually <b>0.05</b>.</li>
</ul>

<h2>The steps</h2>
<ol>
  <li>State $H_0$ and $H_1$, and choose $\alpha$, <i>before</i> looking at the data.</li>
  <li>Compute a <b>test statistic</b> measuring how far the data is from $H_0$.</li>
  <li>Compute the <b>p-value</b>.</li>
  <li>If $p \le \alpha$, reject $H_0$; otherwise, fail to reject it.</li>
</ol>
<p><b>Worked sketch.</b> An A/B test finds $p = \mathbf{0.03}$ with $\alpha = \mathbf{0.05}$. You reject $H_0$. With $p = \mathbf{0.20}$ you fail to reject — that is lack of evidence against $H_0$, not proof that $H_0$ is true.</p>

<h2>The p-value</h2>
<p>The p-value is the probability of seeing data <b>at least as extreme</b> as what you observed, <b>assuming $H_0$ is true</b>.</p>
<div class="box warn"><p>A p-value is <b>not</b> the probability that $H_0$ is true, and it does not measure the size or importance of an effect. With huge samples, tiny useless effects become "significant". Always report the effect size and a confidence interval too.</p></div>

<h2>One-tailed vs two-tailed</h2>
<p>Two-tailed $H_1$: "different" ($\mu \ne \mu_0$). One-tailed: "greater" or "less". Choose before seeing the data; switching after peeking inflates the Type I rate.</p>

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
<p>Example: to detect Cohen's $d = \mathbf{0.3}$ at $\alpha = 0.05$ with <b>80%</b> power you need about <b>175</b> observations per group.</p>

<h2>Multiple testing</h2>
<p>Run <b>20</b> tests at $\alpha = 0.05$ with no real effects and you expect about <b>1</b> false positive ($20 \times 0.05$). Corrections: Bonferroni (use $\alpha/m$) or the Benjamini–Hochberg false discovery rate.</p>

<h2>Why it matters</h2>
<ul>
  <li>Product A/B tests and clinical trials need a precommitted $\alpha$ so "significant" means a controlled false-positive rate.</li>
  <li>Power planning stops underpowered studies that waste traffic and cannot detect a real lift.</li>
  <li>Publishing many metrics without correction is how spurious wins leak into dashboards.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>from statsmodels.stats.power import TTestIndPower
# sample size per group to detect effect size d=0.3 with 80% power
n = TTestIndPower().solve_power(effect_size=0.3, alpha=0.05, power=0.8)
print(round(n))   # about 175
print(20 * 0.05)  # expected false positives if all 20 nulls are true</code></pre>`,
  quiz: [
    { q: "A test gives p = 0.03 with α = 0.05. What do you conclude?", options: ["H0 is true with probability 3%", "Reject H0", "Accept H0", "The effect is large"], answer: 1, explain: "p ≤ α, so the result is statistically significant, that says nothing about size." },
    { q: "Concluding that a drug works when it actually doesn't is a…", options: ["Type I error", "Type II error", "Correct decision", "Power"], answer: 0, explain: "Rejecting a true null hypothesis = false positive = Type I." },
    { q: "The null hypothesis H0 usually represents…", options: ["the effect you hope to prove", "no effect or no difference", "the sample result", "a Type II error"], answer: 1, explain: "H0 is the default baseline claim, such as no difference or no effect." },
    { q: "What does α = 0.05 mean?", options: ["There is a 5% chance H0 is true", "You accept a 5% chance of rejecting a true H0", "95% of effects are real", "The p-value must be 0.05"], answer: 1, explain: "α is the chosen Type I error rate, the false-positive threshold." },
    { q: "A p-value of 0.20 with α = 0.05 means…", options: ["reject H0", "fail to reject H0", "H0 is proven true", "a Type I error occurred"], answer: 1, explain: "Since p > α, the data is not statistically significant at the 5% level." },
    { q: "Failing to reject H0 means…", options: ["H0 is true", "H1 is false", "the data did not provide enough evidence against H0", "the test was invalid"], answer: 2, explain: "A non-significant result is lack of evidence against H0, not proof that H0 is true." },
    { q: "A Type II error is…", options: ["rejecting a true H0", "failing to reject a false H0", "choosing α too small", "getting p = 0"], answer: 1, explain: "Type II is a false negative: missing a real effect." },
    { q: "Statistical power is…", options: ["P(reject H0 | H0 true)", "P(fail to reject H0 | H0 false)", "P(reject H0 | H0 false)", "1 − α"], answer: 2, explain: "Power is the probability of correctly detecting a real effect, equal to 1 − β." },
    { q: "Which change generally increases power?", options: ["Smaller sample size", "More noise", "Larger true effect size", "Larger β"], answer: 2, explain: "Larger effects are easier to detect; larger samples and less noise also increase power." },
    { q: "You run 20 independent tests at α = 0.05 when all null hypotheses are true. About how many false positives do you expect?", options: ["0", "1", "5", "20"], answer: 1, explain: "Expected false positives = 20 × 0.05 = 1." }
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
    { q: "Comparing average delivery time across 4 warehouses uses…", options: ["ANOVA", "Chi-square", "Paired t-test", "Pearson correlation"], answer: 0, explain: "Means of 3+ groups → one-way ANOVA." },
    { q: "You want to compare a sample mean to a known value, but the population σ is unknown and n is small. Which test fits best?", options: ["One-sample z-test", "One-sample t-test", "Chi-square goodness of fit", "F-test for two variances"], answer: 1, explain: "With unknown σ and small sample, the one-sample t-test is appropriate." },
    { q: "Which test compares the means of two independent groups when variances may differ?", options: ["Paired t-test", "Welch's t-test", "Chi-square test of independence", "One-sample z-test"], answer: 1, explain: "Welch's t-test is the two-sample t-test variant that does not assume equal variances." },
    { q: "A one-way ANOVA returns a significant result for 4 groups. What is the next reasonable step?", options: ["Conclude all pairs differ", "Run a post-hoc test like Tukey", "Switch to a chi-square test", "Ignore the result because ANOVA is only for 2 groups"], answer: 1, explain: "ANOVA tells you at least one group differs; post-hoc tests identify which pairs differ." },
    { q: "In a chi-square test, expected counts in each cell should generally be…", options: ["exactly equal", "at least about 5", "less than observed", "integers only by definition of the data"], answer: 1, explain: "The chi-square approximation works best when expected cell counts are not too small, commonly at least 5." },
    { q: "For a chi-square test of independence on a 3×2 table, the degrees of freedom are…", options: ["1", "2", "3", "6"], answer: 1, explain: "df = (r−1)(c−1) = (3−1)(2−1) = 2." },
    { q: "Which test is most natural for comparing conversion rates between version A and version B?", options: ["Two-proportion z-test", "Paired t-test", "F-test for variances", "Kruskal–Wallis"], answer: 0, explain: "Conversion is a binary outcome; comparing two proportions is a standard A/B testing setup." },
    { q: "The F statistic in one-way ANOVA compares…", options: ["two medians", "between-group variance to within-group variance", "sample size to degrees of freedom", "observed to expected counts"], answer: 1, explain: "ANOVA's F is large when group means differ more than would be expected from within-group noise." }
  ]
},
{
  id: "correlation",
  title: "Correlation: Pearson, Spearman & Cosine",
  summary: "Measuring how two variables move together, and why correlation is not causation.",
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
    { q: "r = −0.9 between price and units sold means…", options: ["price causes low sales", "a strong negative linear association", "no relationship", "90% of sales are explained by price changes"], answer: 1, explain: "Strong negative linear association; it does not prove causation (and r² = 0.81, not 0.9)." },
    { q: "What is the range of Pearson's correlation coefficient r?", options: ["0 to 1", "-1 to 1", "-∞ to ∞", "-1 to 0"], answer: 1, explain: "Pearson's r ranges from -1 (perfect negative linear) to 1 (perfect positive linear)." },
    { q: "If covariance is positive, Pearson correlation is…", options: ["positive (assuming nonzero standard deviations)", "negative", "zero", "undefined"], answer: 0, explain: "r = cov(X,Y)/(sX*sY); with positive covariance and positive standard deviations, r is positive." },
    { q: "Which measure is most appropriate for comparing the direction of two embedding vectors?", options: ["Range", "Cosine similarity", "IQR", "Chi-square statistic"], answer: 1, explain: "Cosine similarity compares angle/direction and is commonly used for embeddings and text vectors." },
    { q: "Two variables have r = 0. What can you safely conclude?", options: ["They are independent", "There is no relationship of any kind", "There is no linear relationship", "One causes the other not to change"], answer: 2, explain: "r measures linear association only; nonlinear relationships can still exist when r is near 0." },
    { q: "An outlier can strongly affect which measure?", options: ["Pearson correlation", "Spearman rank correlation much more than Pearson", "The number of observations only", "Neither Pearson nor Spearman"], answer: 0, explain: "Pearson uses raw values and is sensitive to outliers; Spearman uses ranks and is more robust." },
    { q: "If r = 0.8, then r² = 0.64 means…", options: ["64% of points lie on the line", "64% of variance in Y is explained by a linear fit on X", "the correlation is 64% causal", "80% of X causes Y"], answer: 1, explain: "r² is the proportion of variance in Y linearly explained by X in a simple linear relationship." },
    { q: "Spearman correlation is computed by…", options: ["using raw values only", "ranking the values and computing Pearson on ranks", "squaring Pearson correlation", "removing all ties and computing covariance"], answer: 1, explain: "Spearman replaces values with ranks, then measures linear association between those ranks." },
    { q: "Ice cream sales and drowning incidents are positively correlated. The best explanation is likely…", options: ["ice cream causes drowning", "drowning causes ice cream sales", "a confounding variable like hot weather affects both", "correlation proves causation here"], answer: 2, explain: "A third variable can drive both, creating correlation without direct causation." }
  ]
},
{
  id: "linear-regression",
  title: "Linear Regression: Coefficients, R² & Residuals",
  summary: "Fit a straight line to data and read what the slope, intercept, R² and residual plot tell you.",
  tags: ["linear regression", "least squares", "coefficient", "slope", "intercept", "r-squared", "residuals", "residual plot", "ols"],
  body: R`
<p>Correlation says how tightly two variables move together. <b>Linear regression</b> goes one step further: it finds the line that predicts $y$ from $x$.</p>
$$\hat y = b_0 + b_1 x$$
<p>$b_0$ is the <b>intercept</b> (the prediction when $x = 0$) and $b_1$ is the <b>slope</b> or <b>coefficient</b> (the change in the prediction for one more unit of $x$).</p>

<h2>Least squares</h2>
<p>For each point, the <b>residual</b> is what the line missed: $e_i = y_i - \hat y_i$. Ordinary least squares (OLS) picks the line that makes the sum of squared residuals as small as possible. For one predictor the answer has a closed form:</p>
$$b_1 = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}, \qquad b_0 = \bar y - b_1 \bar x$$
<p>Example: hours studied $x = 1,2,3,4,5$ and test scores $y = 52, 60, 71, 80, 88$. The fit is $\hat y = 42.6 + 9.2x$: each extra hour goes with about 9.2 more points.</p>

<h2>Reading the coefficients</h2>
<ul>
  <li><b>Slope</b>: the expected change in $y$ for one more unit of $x$. With several predictors, it is the change <i>while the other predictors stay fixed</i>.</li>
  <li><b>Units matter</b>: the same effect measured in grams instead of kilograms gives a slope 1000 times smaller. A big coefficient is not automatically an important one.</li>
  <li><b>Intercept</b>: often outside the data (a house of 0 m²) and then has no real meaning; it just positions the line.</li>
  <li>Software also gives each coefficient a <b>standard error</b>, a confidence interval and a p-value for "slope = 0".</li>
  <li><b>Association, not causation.</b> A coefficient is causal only when the design supports it (for example a randomised experiment).</li>
</ul>

<h2>R-squared</h2>
$$R^2 = 1 - \frac{SS_{res}}{SS_{tot}} = 1 - \frac{\sum (y_i - \hat y_i)^2}{\sum (y_i - \bar y)^2}$$
<p>The share of the variation in $y$ that the line explains: 0 means no better than always predicting the mean, 1 means a perfect fit. With one predictor, $R^2 = r^2$.</p>
<div class="box warn"><p>A high $R^2$ does not prove the model is right (a curve can have a high $R^2$ with a straight line), and a low $R^2$ does not make a coefficient useless. Adding predictors never lowers $R^2$, so compare models with <b>adjusted $R^2$</b> or on held-out data.</p></div>

<h2>Residual plots</h2>
<p>Plot residuals (y-axis) against fitted values (x-axis). A good fit looks like a shapeless band around 0. Patterns warn you:</p>
<table>
<tr><th>Pattern</th><th>What it means</th><th>Typical fix</th></tr>
<tr><td>Random band around 0</td><td>The line fits; assumptions look fine</td><td>Nothing</td></tr>
<tr><td>U-shape or curve</td><td>The relationship is not linear</td><td>Add $x^2$, transform, or use another model</td></tr>
<tr><td>Funnel (spread grows)</td><td>Unequal variance (heteroscedasticity)</td><td>Log-transform $y$, robust standard errors</td></tr>
<tr><td>A few far-away points</td><td>Outliers or high-leverage points</td><td>Check the data; see how much the fit changes without them</td></tr>
<tr><td>Waves over time</td><td>Residuals are not independent (autocorrelation)</td><td>Time-series models</td></tr>
</table>

<h2>The assumptions behind the p-values</h2>
<p><b>L</b>inearity, <b>I</b>ndependent errors, <b>N</b>ormal errors (matters most for small samples), <b>E</b>qual variance. The coefficients are still a best-fit line when these fail, but the standard errors, confidence intervals and p-values can be wrong.</p>

<pre><code>import numpy as np
from scipy import stats
x = np.array([1, 2, 3, 4, 5])
y = np.array([52, 60, 71, 80, 88])

fit = stats.linregress(x, y)
print("slope", round(fit.slope, 2), " intercept", round(fit.intercept, 2))
print("R^2", round(fit.rvalue ** 2, 4), " p-value for slope", round(fit.pvalue, 5))

pred = fit.intercept + fit.slope * x
residuals = y - pred
print("residuals", np.round(residuals, 2))   # small, no clear pattern

# Residual plot:
# import matplotlib.pyplot as plt
# plt.scatter(pred, residuals); plt.axhline(0); plt.show()</code></pre>`,
  quiz: [
    { q: "A model predicts price = 50 + 3 × size (size in m², price in thousands). What does 3 mean?", options: ["Each extra m² goes with about 3 thousand more in price", "The price of a 3 m² flat", "The model is 3% accurate", "Size causes price to triple"], answer: 0, explain: "The slope is the expected change in the prediction for one more unit of x." },
    { q: "A point has actual y = 40 and predicted ŷ = 46. Its residual is…", options: ["6", "−6", "86", "0.87"], answer: 1, explain: "Residual = actual − predicted = 40 − 46 = −6: the line over-predicted." },
    { q: "Ordinary least squares chooses the line that…", options: ["passes through the most points", "minimises the sum of squared residuals", "maximises the slope", "has an intercept of 0"], answer: 1, explain: "OLS minimises Σ(y − ŷ)²." },
    { q: "SS_res = 30 and SS_tot = 120. What is R²?", options: ["0.25", "0.75", "4", "0.3"], answer: 1, explain: "R² = 1 − 30/120 = 0.75: the line explains 75% of the variation." },
    { q: "The residual plot shows a clear U-shape. This suggests…", options: ["a perfect fit", "the relationship is not linear", "the sample is too large", "R² must be 1"], answer: 1, explain: "Curved residuals mean a straight line misses a curve in the data." },
    { q: "The residuals fan out as fitted values grow. This is called…", options: ["multicollinearity", "heteroscedasticity (unequal variance)", "autocorrelation", "overfitting"], answer: 1, explain: "A funnel shape means the error spread changes with the fitted value." },
    { q: "In an observational study, the coefficient on 'coffee cups per day' for productivity is positive. You can conclude…", options: ["coffee causes productivity", "coffee and productivity are associated, holding the other predictors fixed", "nothing at all", "productivity causes coffee"], answer: 1, explain: "Without an experiment or a causal design, a coefficient describes association." },
    { q: "With one predictor, R² equals…", options: ["the slope", "r² (the squared correlation)", "the intercept", "the p-value"], answer: 1, explain: "For simple linear regression, R² = r²." },
    { q: "You add 20 random-noise predictors to a model. R² on the training data will…", options: ["go down", "stay the same or go up", "become negative", "become exactly 0"], answer: 1, explain: "R² never decreases when you add predictors, which is why adjusted R² and test data are used." },
    { q: "Which assumption matters most for trusting regression p-values when the data are a time series?", options: ["The intercept is positive", "The errors are independent", "R² is above 0.5", "x is normally distributed"], answer: 1, explain: "Time series often have correlated errors, which makes standard errors and p-values too optimistic." }
  ]
},
{
  id: "sampling",
  title: "Sampling Techniques",
  summary: "How to pick a sample that represents the population, and the biases to avoid.",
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
  <li><b>Stratified train/test split</b> keeps class proportions equal, important with imbalanced labels.</li>
  <li><b>Time-based split</b> for time series: train on the past, test on the future.</li>
  <li><b>Group split</b>: keep all rows of one user in the same fold.</li>
  <li><b>Over/under-sampling</b> (e.g. SMOTE) to handle class imbalance, only on the training set.</li>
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
    { q: "A survey posted on a website, answered by whoever wants to, is…", options: ["simple random sampling", "voluntary response sampling", "stratified sampling", "cluster sampling"], answer: 1, explain: "Self-selected respondents, prone to non-response and selection bias." },
    { q: "In simple random sampling, every unit in the population…", options: ["is selected", "has an equal chance of being selected", "is selected in groups", "must answer the survey"], answer: 1, explain: "Simple random sampling gives each unit the same selection probability." },
    { q: "You split a population into age groups and randomly sample within each group. This is…", options: ["Cluster sampling", "Stratified sampling", "Systematic sampling", "Convenience sampling"], answer: 1, explain: "Stratified sampling divides into strata and samples within each stratum." },
    { q: "A researcher randomly selects 10 schools and surveys every student in those schools. This is…", options: ["Stratified sampling", "Cluster sampling", "Simple random sampling", "Snowball sampling"], answer: 1, explain: "Cluster sampling selects whole groups, then measures units inside selected clusters." },
    { q: "Choosing every 20th customer after a random start is…", options: ["Systematic sampling", "Stratified sampling", "Cluster sampling", "Voluntary response sampling"], answer: 0, explain: "Systematic sampling picks units at a fixed interval k after a random starting point." },
    { q: "Studying only successful startups and ignoring failed ones is an example of…", options: ["non-response bias", "survivorship bias", "stratified sampling", "power analysis"], answer: 1, explain: "Survivorship bias occurs when only surviving/selected cases are observed." },
    { q: "Why can a very large convenience sample still be misleading?", options: ["Large samples always have zero bias", "It may be systematically unrepresentative of the population", "Sample size does not matter", "Convenience samples are always random"], answer: 1, explain: "Size reduces random error but cannot fix systematic selection bias." },
    { q: "For a time-series forecasting task, the safest split is usually…", options: ["random shuffle split", "train on past, test on future", "test on past, train on future", "split by alphabet"], answer: 1, explain: "Time-based splits avoid leakage from future information into training." },
    { q: "When handling class imbalance with SMOTE, oversampling should be applied…", options: ["to the whole dataset before splitting", "only to the training set", "only to the test set", "never in machine learning"], answer: 1, explain: "Applying synthetic oversampling before splitting leaks information into evaluation; do it on training only." }
  ]
},
{
  id: "test-assumptions",
  title: "Checking Test Assumptions",
  summary: "Spot when a t-test, ANOVA, chi-square or regression assumption is broken, and what to use instead.",
  tags: ["assumptions", "independence", "normality", "equal variance", "welch", "shapiro", "levene", "qq plot", "bootstrap", "robust"],
  body: R`
<p>Every test computes its p-value from a model of how the data were produced. When the data break that model, the p-value can be far too small or too large, even though the software prints it without complaint.</p>

<h2>What the common tests assume</h2>
<table>
<tr><th>Test</th><th>Assumes</th></tr>
<tr><td>One-sample / two-sample t-test</td><td>Independent observations; the sample mean is roughly normal (normal data, or a large enough sample); Student's version also assumes equal variances</td></tr>
<tr><td>Paired t-test</td><td>Independent pairs; the <i>differences</i> are roughly normal</td></tr>
<tr><td>ANOVA</td><td>Independent groups and observations; roughly normal residuals; similar variances</td></tr>
<tr><td>Chi-square</td><td>Independent counts; expected count at least about 5 in each cell</td></tr>
<tr><td>Linear regression</td><td>Linearity, independent errors, normal errors, equal variance (LINE)</td></tr>
</table>

<h2>1. Independence: the one you cannot fix afterwards</h2>
<p>Each observation must carry new information. It breaks when the same person is measured twice and treated as two people, when students in the same class are treated as unrelated, or when today's value depends on yesterday's. The result is a standard error that is too small and p-values that look far more significant than they are. Fix it in the design: use a paired test, group-level analysis, mixed models or time-series methods.</p>

<h2>2. Normality: check the shape, but remember the CLT</h2>
<ul>
  <li>Look first: a histogram and a <b>Q–Q plot</b> (points on a straight line mean roughly normal).</li>
  <li>Formal tests such as <b>Shapiro–Wilk</b> have $H_0$: "the data are normal". With small samples they miss real problems; with huge samples they flag tiny, harmless deviations.</li>
  <li>For means with a moderate or large sample (often 30+ per group, more for very skewed data), the CLT makes the t-test fairly robust.</li>
  <li>Small and clearly skewed, or with big outliers? Use a rank test (Mann–Whitney, Wilcoxon), a bootstrap, or a log transform.</li>
</ul>

<h2>3. Equal variances</h2>
<p>Student's two-sample t-test pools the two variances. If one group's spread is much larger, especially with unequal group sizes, the error rate is wrong. <b>Welch's t-test</b> does not assume equal variances and is a safe default. Levene's test checks the assumption formally.</p>

<h2>4. Expected counts in chi-square</h2>
<p>Expected count = row total × column total ÷ grand total. When some cells expect fewer than about 5, the chi-square approximation is poor: use <b>Fisher's exact test</b> or merge categories.</p>

<h2>Other red flags</h2>
<ul>
  <li><b>Outliers</b> that drive the result: rerun without them and compare; report both.</li>
  <li><b>Many tests</b>: testing 20 metrics at α = 0.05 gives about one false positive by chance. Correct for it (Bonferroni, Holm, false-discovery rate).</li>
  <li><b>Peeking</b>: stopping an A/B test as soon as p &lt; 0.05 inflates false positives.</li>
</ul>

<div class="box"><p><b>A checklist before you trust a p-value:</b> How were the data collected (independent)? What do the plots look like (shape, outliers)? Are the group spreads similar? Is the sample big enough for the approximation? How many tests did I run?</p></div>

<pre><code>import numpy as np
from scipy import stats
rng = np.random.default_rng(0)
a = rng.normal(10, 1, 40)        # small spread
b = rng.normal(10.8, 4, 15)      # large spread, smaller group

print("Shapiro p (a):", round(stats.shapiro(a).pvalue, 3))
print("Levene p:", round(stats.levene(a, b).pvalue, 4))         # spreads differ
print("Student t p:", round(stats.ttest_ind(a, b).pvalue, 4))
print("Welch t p:  ", round(stats.ttest_ind(a, b, equal_var=False).pvalue, 4))
print("Mann-Whitney p:", round(stats.mannwhitneyu(a, b).pvalue, 4))</code></pre>`,
  quiz: [
    { q: "You measure 30 users before and after a redesign and run an independent two-sample t-test. The main problem is…", options: ["the sample is too large", "the two samples are not independent (same users)", "t-tests need exactly 50 users", "nothing"], answer: 1, explain: "Before/after values from the same people are paired; use a paired t-test on the differences." },
    { q: "Which assumption violation is hardest to fix after the data are collected?", options: ["Non-normality", "Unequal variances", "Lack of independence", "Too few decimal places"], answer: 2, explain: "Dependence comes from the design; transforms or other tests cannot remove it." },
    { q: "Two groups have very different standard deviations. Which test is the safer choice?", options: ["Student's t-test", "Welch's t-test", "Chi-square test", "Pearson correlation"], answer: 1, explain: "Welch's t-test does not assume equal variances." },
    { q: "Shapiro–Wilk gives p = 0.002 on 10,000 observations, and the histogram looks almost bell-shaped. The best reading is…", options: ["the t-test is now invalid", "with huge samples tiny deviations are flagged; for means, the CLT keeps the t-test reasonable", "the data are certainly uniform", "the mean is wrong"], answer: 1, explain: "Large samples make normality tests over-sensitive, while the CLT protects tests on means." },
    { q: "A small sample (n = 8 per group) is strongly skewed with one extreme value. A good option is…", options: ["Mann–Whitney U test", "ignore it and use Student's t", "delete half the data", "chi-square test"], answer: 0, explain: "Rank-based tests don't rely on normality and resist outliers." },
    { q: "In a chi-square test, a cell has row total 20, column total 30 and grand total 200. Its expected count is…", options: ["3", "6", "30", "50"], answer: 0, explain: "20 × 30 / 200 = 3, below 5, so consider Fisher's exact test or merging categories." },
    { q: "Points on a Q–Q plot curve away from the line at both ends. This suggests…", options: ["perfectly normal data", "heavier or lighter tails than normal", "equal variances", "independence"], answer: 1, explain: "Deviations at the ends of a Q–Q plot point to tail behaviour that differs from a normal distribution." },
    { q: "You test 20 different metrics at α = 0.05 and find one significant result. You should…", options: ["report it as a discovery", "remember that about 1 false positive is expected and correct for multiple testing", "lower the sample size", "switch to a one-sided test"], answer: 1, explain: "20 × 0.05 = 1 false positive on average; use Bonferroni, Holm or FDR." },
    { q: "An A/B test is checked every hour and stopped the first time p < 0.05. The problem is…", options: ["peeking inflates the false-positive rate", "it is always fine", "it lowers power to zero", "it violates normality"], answer: 0, explain: "Repeated looks give many chances for noise to cross the threshold." },
    { q: "When an assumption is violated, the usual consequence is…", options: ["the software refuses to run", "the p-value and confidence interval can be wrong even though they are printed", "the mean changes", "the sample size doubles"], answer: 1, explain: "Tests run on any numbers; the guarantees behind their p-values hold only if the assumptions do." }
  ]
},
{
  id: "nonparametric",
  title: "Non-Parametric Tests",
  summary: "Tests that don't assume a normal distribution.",
  tags: ["non-parametric", "mann-whitney", "wilcoxon", "kruskal-wallis", "shapiro", "permutation test"],
  body: R`
<p><b>Parametric</b> tests (t-test, ANOVA) assume the data, or the sample means, follow a specific distribution, usually normal. <b>Non-parametric</b> tests make fewer assumptions, typically working with <b>ranks</b> instead of raw values.</p>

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
    { q: "Customer satisfaction ratings (1–5) for 3 store branches. A good test is…", options: ["One-way ANOVA", "Kruskal–Wallis", "Paired t-test", "Pearson correlation"], answer: 1, explain: "Ordinal data across 3+ independent groups → Kruskal–Wallis." },
    { q: "Non-parametric tests are especially useful when…", options: ["data is perfectly normal and large", "assumptions of parametric tests are doubtful or data is ordinal", "you want to ignore the data", "sample size is infinite"], answer: 1, explain: "They make fewer distributional assumptions and work well for ordinal or non-normal data." },
    { q: "Which test is the non-parametric alternative to a paired t-test?", options: ["Mann–Whitney U", "Wilcoxon signed-rank", "Kruskal–Wallis", "Pearson correlation"], answer: 1, explain: "Wilcoxon signed-rank is used for paired or matched samples." },
    { q: "Which test extends Mann–Whitney U to 3 or more independent groups?", options: ["Friedman", "Kruskal–Wallis", "Wilcoxon signed-rank", "Shapiro–Wilk"], answer: 1, explain: "Kruskal–Wallis is the rank-based alternative to one-way ANOVA." },
    { q: "Shapiro–Wilk tests which null hypothesis?", options: ["The two groups have equal means", "The data comes from a normal distribution", "The variables are independent", "The median is zero"], answer: 1, explain: "Shapiro–Wilk's H0 is that the sample is drawn from a normal population." },
    { q: "A disadvantage of non-parametric tests when parametric assumptions hold is…", options: ["they cannot produce p-values", "they often have less statistical power", "they require larger α", "they only work for categorical data"], answer: 1, explain: "When normality assumptions are valid, parametric tests usually detect effects more efficiently." },
    { q: "In a permutation test, the p-value is estimated by…", options: ["fitting a normal curve", "shuffling labels many times and seeing how extreme the observed statistic is", "using only the largest value", "computing variance only"], answer: 1, explain: "Permutation tests simulate the null by randomly reassigning labels and comparing the observed statistic to that null distribution." },
    { q: "Mann–Whitney U compares two independent groups based on…", options: ["raw means only", "ranks of the combined data", "variances only", "expected counts"], answer: 1, explain: "It ranks all observations together and tests whether one group tends to have higher ranks." },
    { q: "Which test is appropriate for 3+ repeated measurements on the same subjects when normality is doubtful?", options: ["One-way ANOVA", "Friedman test", "Mann–Whitney U", "Chi-square goodness of fit"], answer: 1, explain: "Friedman is the non-parametric alternative for repeated measures across multiple conditions." }
  ]
}
  ]
});
})();
