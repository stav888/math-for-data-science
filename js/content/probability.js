(function () {
const R = String.raw;
COURSE.modules.push({
  id: "probability",
  title: "Probability",
  icon: "curve",
  desc: "The language of uncertainty: events, conditional probability, Bayes and distributions.",
  lessons: [
{
  id: "sample-space",
  title: "Sample Space & Events",
  summary: "What can happen, and how we assign numbers to it.",
  tags: ["sample space", "outcome", "event", "probability"],
  body: R`
<p>A <b>random experiment</b> is any process whose result is uncertain: a coin flip, whether a customer churns, tomorrow's temperature.</p>
<ul>
  <li>An <b>outcome</b> is one possible result.</li>
  <li>The <b>sample space</b> $S$ (or $\Omega$) is the set of all outcomes.</li>
  <li>An <b>event</b> is any subset of the sample space.</li>
</ul>
<p>Rolling a die: $S = \{1, 2, 3, 4, 5, 6\}$. The event "even number" is $E = \{2, 4, 6\}$.</p>

<h2>Discrete vs continuous sample spaces</h2>
<ul>
  <li><b>Discrete:</b> countable outcomes — number of clicks, die faces, yes/no.</li>
  <li><b>Continuous:</b> any value in an interval — height, time on page, price.</li>
</ul>

<h2>The axioms of probability</h2>
<p>A probability $P$ assigns each event a number such that:</p>
<ol>
  <li>$P(E) \ge 0$ for every event.</li>
  <li>$P(S) = 1$ — something always happens.</li>
  <li>If $A$ and $B$ cannot happen together, $P(A \cup B) = P(A) + P(B)$.</li>
</ol>
<p>When all outcomes are equally likely:</p>
$$P(E) = \frac{\text{number of outcomes in } E}{\text{number of outcomes in } S}$$
<p>So $P(\text{even}) = 3/6 = 0.5$.</p>

<h2>Counting helps</h2>
<p>For equally likely outcomes you often need to count:</p>
<ul>
  <li>Permutations (order matters): $\;n!/(n-k)!$</li>
  <li>Combinations (order does not matter): $\;\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$</li>
</ul>
<p>Example: the chance of exactly 2 heads in 4 fair flips is $\binom{4}{2}/2^4 = 6/16 = 0.375$.</p>

<h2>Frequentist view in code</h2>
<pre><code>import numpy as np
rolls = np.random.randint(1, 7, size=100_000)
print((rolls % 2 == 0).mean())   # close to 0.5 — long-run frequency</code></pre>`,
  quiz: [
    { q: "Two coins are flipped. How many outcomes are in the sample space?", options: ["2", "3", "4", "8"], answer: 2, explain: "HH, HT, TH, TT." },
    { q: "What is the probability of rolling a number greater than 4 on a fair die?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 1, explain: "{5, 6} → 2/6 = 1/3." }
  ]
},
{
  id: "event-types",
  title: "Types of Events",
  summary: "Complementary, mutually exclusive and independent events — easy to confuse.",
  tags: ["independent", "mutually exclusive", "complement", "union", "intersection"],
  body: R`
<h2>Set operations on events</h2>
<table>
<tr><th>Notation</th><th>Meaning</th></tr>
<tr><td>$A \cup B$</td><td>A <b>or</b> B (or both)</td></tr>
<tr><td>$A \cap B$</td><td>A <b>and</b> B</td></tr>
<tr><td>$A^c$ or $\bar{A}$</td><td><b>not</b> A (the complement)</td></tr>
</table>

<h2>Complementary events</h2>
<p>$A$ and $A^c$ cover everything and never overlap, so $P(A^c) = 1 - P(A)$. This is often the fastest route: "at least one" = 1 − "none".</p>

<h2>Mutually exclusive (disjoint) events</h2>
<p>$A$ and $B$ cannot happen at the same time: $P(A \cap B) = 0$. Example: one die roll showing 2 and showing 5.</p>

<h2>Independent events</h2>
<p>Knowing that $A$ happened tells you nothing about $B$:</p>
$$P(A \cap B) = P(A)\,P(B)$$
<p>Example: two separate coin flips.</p>

<div class="box warn"><p><b>Classic confusion:</b> mutually exclusive events with non-zero probability are <i>never</i> independent. If $A$ happened, you know for sure $B$ did not — that is very informative!</p></div>

<h2>Exhaustive events</h2>
<p>A set of events is exhaustive if together they cover the whole sample space. Mutually exclusive <i>and</i> exhaustive events form a <b>partition</b> — like the classes in a classification problem.</p>

<h2>Example</h2>
<p>A model's server fails on a given day with probability 0.02, independently each day. Probability of at least one failure in 30 days:</p>
$$1 - (1 - 0.02)^{30} = 1 - 0.98^{30} \approx 0.455$$`,
  quiz: [
    { q: "A and B are mutually exclusive with P(A)=0.3 and P(B)=0.4. What is P(A or B)?", options: ["0.12", "0.58", "0.7", "1"], answer: 2, explain: "No overlap, so just add: 0.3 + 0.4." },
    { q: "A and B are independent with P(A)=0.5 and P(B)=0.2. What is P(A and B)?", options: ["0.7", "0.1", "0.25", "0"], answer: 1, explain: "Multiply: 0.5 × 0.2 = 0.1." }
  ]
},
{
  id: "probability-rules",
  title: "Probability Rules",
  summary: "Addition, multiplication and the law of total probability.",
  tags: ["addition rule", "multiplication rule", "total probability"],
  body: R`
<h2>Addition rule</h2>
<p>For any two events:</p>
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
<p>We subtract the overlap because it was counted twice. Example: 60% of users use mobile, 50% use desktop, 25% use both. Share using at least one: $0.6 + 0.5 - 0.25 = 0.85$.</p>

<h2>Multiplication rule</h2>
$$P(A \cap B) = P(A)\,P(B \mid A)$$
<p>Example: drawing two cards without replacement, both aces: $\frac{4}{52}\cdot\frac{3}{51} \approx 0.0045$.</p>
<p>When $A$ and $B$ are independent, $P(B \mid A) = P(B)$, and the rule simplifies to $P(A)P(B)$.</p>

<h2>Law of total probability</h2>
<p>If $B_1, \dots, B_k$ partition the sample space:</p>
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i)$$
<p><b>Example.</b> A factory has three machines producing 50%, 30% and 20% of items, with defect rates 1%, 2% and 3%. Overall defect rate:</p>
$$0.5(0.01) + 0.3(0.02) + 0.2(0.03) = 0.005 + 0.006 + 0.006 = 0.017$$
<p>This rule supplies the denominator of Bayes' theorem in the next lessons.</p>

<h2>Check by simulation</h2>
<pre><code>import numpy as np
rng = np.random.default_rng(0)
n = 1_000_000
machine = rng.choice(3, size=n, p=[0.5, 0.3, 0.2])
defect_rate = np.array([0.01, 0.02, 0.03])[machine]
defect = rng.random(n) &lt; defect_rate
print(defect.mean())   # about 0.017</code></pre>`,
  quiz: [
    { q: "P(A)=0.5, P(B)=0.4, P(A and B)=0.2. What is P(A or B)?", options: ["0.9", "0.7", "0.2", "0.5"], answer: 1, explain: "0.5 + 0.4 − 0.2 = 0.7." },
    { q: "Draw 2 balls without replacement from 3 red and 2 blue. P(both red)?", options: ["9/25", "3/10", "6/25", "1/2"], answer: 1, explain: "(3/5)(2/4) = 6/20 = 3/10." }
  ]
},
{
  id: "conditional-probability",
  title: "Conditional Probability",
  summary: "Updating probabilities when you learn something new.",
  tags: ["conditional", "given", "contingency table"],
  body: R`
<p>The probability of $A$ <b>given</b> that $B$ happened:</p>
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) > 0$$
<p>Intuition: once we know $B$ happened, $B$ becomes the new sample space, and we ask what fraction of it also belongs to $A$.</p>

<h2>Example with a table</h2>
<p>1000 website visitors:</p>
<table>
<tr><th></th><th>Bought</th><th>Did not buy</th><th>Total</th></tr>
<tr><td>Came from ad</td><td>60</td><td>240</td><td>300</td></tr>
<tr><td>Organic</td><td>40</td><td>660</td><td>700</td></tr>
<tr><td>Total</td><td>100</td><td>900</td><td>1000</td></tr>
</table>
<ul>
  <li>$P(\text{buy}) = 100/1000 = 0.10$</li>
  <li>$P(\text{buy} \mid \text{ad}) = 60/300 = 0.20$</li>
  <li>$P(\text{ad} \mid \text{buy}) = 60/100 = 0.60$</li>
</ul>
<div class="box warn"><p>$P(A \mid B)$ is usually <b>not</b> equal to $P(B \mid A)$. "Most buyers came from the ad" is a different claim from "most ad visitors buy". Mixing them up is called the <i>confusion of the inverse</i>.</p></div>

<h2>Independence, restated</h2>
<p>$A$ and $B$ are independent exactly when $P(A \mid B) = P(A)$. Here $P(\text{buy}\mid\text{ad}) = 0.2 \ne 0.1$, so buying and ad source are dependent.</p>

<h2>Where it shows up</h2>
<ul>
  <li>Classifiers output $P(\text{class} \mid \text{features})$.</li>
  <li>Precision is $P(\text{actually positive} \mid \text{predicted positive})$; recall is $P(\text{predicted positive} \mid \text{actually positive})$.</li>
  <li>Language models predict $P(\text{next word} \mid \text{previous words})$.</li>
</ul>

<pre><code>import pandas as pd
df = pd.DataFrame({"source": ["ad"]*300 + ["organic"]*700,
                   "bought": [1]*60 + [0]*240 + [1]*40 + [0]*660})
print(df.groupby("source")["bought"].mean())   # P(buy | source)
print(pd.crosstab(df.source, df.bought, normalize="index"))</code></pre>`,
  quiz: [
    { q: "Using the table, what is P(organic | did not buy)?", options: ["660/700", "660/900", "660/1000", "240/900"], answer: 1, explain: "Restrict to the 900 non-buyers; 660 of them were organic." },
    { q: "Recall (sensitivity) of a classifier is…", options: ["P(predicted + | actual +)", "P(actual + | predicted +)", "P(actual +)", "P(predicted +)"], answer: 0, explain: "Of the truly positive cases, how many did we catch." }
  ]
},
{
  id: "bayes",
  title: "Bayes' Theorem",
  summary: "Turning P(evidence | cause) into P(cause | evidence).",
  tags: ["bayes", "prior", "posterior", "likelihood", "naive bayes"],
  body: R`
<p>Bayes' theorem reverses a conditional probability:</p>
$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$$
<p>With names that are used everywhere in machine learning:</p>
$$\underbrace{P(H \mid D)}_{\text{posterior}} = \frac{\overbrace{P(D \mid H)}^{\text{likelihood}}\;\overbrace{P(H)}^{\text{prior}}}{\underbrace{P(D)}_{\text{evidence}}}$$
<p>$H$ is a hypothesis, $D$ is the observed data. The denominator usually comes from the law of total probability: $P(D) = P(D\mid H)P(H) + P(D \mid H^c)P(H^c)$.</p>

<h2>The medical-test example</h2>
<p>A disease affects 1% of people. A test detects it 95% of the time, and gives a false positive 5% of the time. You test positive. How likely is it that you are sick?</p>
$$P(D \mid +) = \frac{0.95 \times 0.01}{0.95 \times 0.01 + 0.05 \times 0.99} = \frac{0.0095}{0.059} \approx 16\%$$
<p>Only 16%! Because the disease is rare, most positives are false positives. This is the <b>base-rate fallacy</b>.</p>
<div data-demo="bayes"></div>

<h2>Naive Bayes classifier</h2>
<p>To classify an email as spam given its words $w_1, \dots, w_n$, assume the words are independent given the class:</p>
$$P(\text{spam} \mid w_1,\dots,w_n) \propto P(\text{spam}) \prod_{i=1}^{n} P(w_i \mid \text{spam})$$
<p>Compute this for each class and pick the largest. Despite the "naive" independence assumption, it works well for text.</p>

<pre><code>from sklearn.naive_bayes import MultinomialNB
from sklearn.feature_extraction.text import CountVectorizer

texts  = ["win money now", "meeting at noon", "win a free prize", "lunch tomorrow?"]
labels = [1, 0, 1, 0]                       # 1 = spam
vec = CountVectorizer()
X = vec.fit_transform(texts)
model = MultinomialNB().fit(X, labels)
print(model.predict_proba(vec.transform(["free money"])))</code></pre>`,
  quiz: [
    { q: "In Bayes' theorem, the prior is…", options: ["P(data | hypothesis)", "P(hypothesis) before seeing the data", "P(hypothesis | data)", "P(data)"], answer: 1, explain: "The prior is your belief before the evidence." },
    { q: "If the disease above were much more common (prevalence 30%), the chance of being sick after a positive test would…", options: ["go down", "stay at 16%", "go up a lot", "be exactly 95%"], answer: 2, explain: "A higher prior means positives are more likely to be true positives (about 89% here)." }
  ]
},
{
  id: "distributions",
  title: "Probability Distributions",
  summary: "Random variables and the common distributions every data scientist should know.",
  tags: ["random variable", "expectation", "variance", "binomial", "poisson", "normal", "exponential", "uniform", "pmf", "pdf", "cdf"],
  body: R`
<p>A <b>random variable</b> $X$ maps each outcome to a number. Its <b>distribution</b> says how likely each value is.</p>
<ul>
  <li><b>Discrete:</b> a probability mass function (PMF), $P(X = x)$.</li>
  <li><b>Continuous:</b> a probability density function (PDF) $f(x)$; probabilities are areas: $P(a \le X \le b) = \int_a^b f(x)\,dx$.</li>
  <li>The <b>CDF</b> $F(x) = P(X \le x)$ works for both.</li>
</ul>

<h2>Expectation and variance</h2>
$$E[X] = \sum_x x\,P(X=x) \quad\text{or}\quad \int x f(x)\,dx, \qquad \text{Var}(X) = E\big[(X - E[X])^2\big] = E[X^2] - E[X]^2$$
<p>The standard deviation is $\sigma = \sqrt{\text{Var}(X)}$. Linearity: $E[aX + b] = aE[X] + b$ and $\text{Var}(aX + b) = a^2\,\text{Var}(X)$.</p>

<h2>Discrete distributions</h2>
<table>
<tr><th>Distribution</th><th>Models</th><th>PMF</th><th>Mean</th><th>Variance</th></tr>
<tr><td>Bernoulli($p$)</td><td>one yes/no trial</td><td>$p^x(1-p)^{1-x}$</td><td>$p$</td><td>$p(1-p)$</td></tr>
<tr><td>Binomial($n,p$)</td><td># successes in $n$ trials</td><td>$\binom{n}{x}p^x(1-p)^{n-x}$</td><td>$np$</td><td>$np(1-p)$</td></tr>
<tr><td>Poisson($\lambda$)</td><td># events in a time window</td><td>$\dfrac{\lambda^x e^{-\lambda}}{x!}$</td><td>$\lambda$</td><td>$\lambda$</td></tr>
<tr><td>Geometric($p$)</td><td># trials until first success</td><td>$(1-p)^{x-1}p$</td><td>$1/p$</td><td>$(1-p)/p^2$</td></tr>
</table>

<h2>Continuous distributions</h2>
<table>
<tr><th>Distribution</th><th>Models</th><th>Mean</th><th>Variance</th></tr>
<tr><td>Uniform($a,b$)</td><td>equally likely values in an interval</td><td>$(a+b)/2$</td><td>$(b-a)^2/12$</td></tr>
<tr><td>Normal($\mu,\sigma^2$)</td><td>sums/averages, measurement noise</td><td>$\mu$</td><td>$\sigma^2$</td></tr>
<tr><td>Exponential($\lambda$)</td><td>waiting time between events</td><td>$1/\lambda$</td><td>$1/\lambda^2$</td></tr>
</table>

<h2>The normal distribution</h2>
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$
<p>About 68% of values fall within $1\sigma$ of the mean, 95% within $2\sigma$, 99.7% within $3\sigma$. Converting to a <b>z-score</b>, $z = (x - \mu)/\sigma$, puts any normal variable on the standard normal scale $N(0, 1)$.</p>
<div data-demo="normal"></div>

<pre><code>from scipy import stats
print(stats.binom.pmf(3, n=10, p=0.5))     # P(exactly 3 heads in 10)
print(stats.poisson.pmf(0, mu=2))          # P(no calls) when 2 expected
print(stats.norm.cdf(1.96))                # 0.975
print(stats.norm(loc=100, scale=15).sf(130))  # P(IQ > 130) ≈ 0.023</code></pre>`,
  quiz: [
    { q: "A call center receives on average 4 calls per minute. Which distribution models the number of calls in a minute?", options: ["Normal", "Binomial", "Poisson", "Uniform"], answer: 2, explain: "Counts of events in a fixed window at a constant average rate → Poisson." },
    { q: "X ~ Binomial(n=20, p=0.3). What is E[X]?", options: ["0.3", "6", "4.2", "20"], answer: 1, explain: "np = 20 × 0.3 = 6." },
    { q: "Heights are normal with mean 170 cm and std 10 cm. Roughly what share is between 150 and 190 cm?", options: ["68%", "95%", "99.7%", "50%"], answer: 1, explain: "150 and 190 are μ ± 2σ." }
  ]
}
  ]
});
})();
