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
  <li><b>Discrete:</b> countable outcomes, number of clicks, die faces, yes/no.</li>
  <li><b>Continuous:</b> any value in an interval, height, time on page, price.</li>
</ul>

<h2>The axioms of probability</h2>
<p>A probability $P$ assigns each event a number such that:</p>
<ol>
  <li>$P(E) \ge 0$ for every event.</li>
  <li>$P(S) = 1$, something always happens.</li>
  <li>If $A$ and $B$ cannot happen together, $P(A \cup B) = P(A) + P(B)$.</li>
</ol>
<p>When all outcomes are equally likely:</p>
$$P(E) = \frac{\text{number of outcomes in } E}{\text{number of outcomes in } S}$$
<p>So $P(\text{even}) = 3/6 = \mathbf{0.5}$.</p>

<h2>Building intuition</h2>
<ul>
  <li>Two coins: $S = \{\text{HH}, \text{HT}, \text{TH}, \text{TT}\}$, four equally likely outcomes.</li>
  <li>Two dice: $6 \times 6 = \mathbf{36}$ ordered pairs.</li>
  <li>Impossible event: empty set, probability <b>0</b>. Certain event: whole $S$, probability <b>1</b>.</li>
</ul>

<h2>Counting helps</h2>
<p>For equally likely outcomes you often need to count:</p>
<ul>
  <li>Permutations (order matters): $\;n!/(n-k)!$</li>
  <li>Combinations (order does not matter): $\;\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$</li>
</ul>
<p>Example: the chance of exactly 2 heads in 4 fair flips is $\binom{4}{2}/2^4 = 6/16 = \mathbf{0.375}$.</p>

<h2>Why it matters</h2>
<p>Every A/B test, churn model and confidence interval starts here: name the outcomes, name the event you care about, then assign a probability. If the sample space is wrong, every later calculation is wrong.</p>

<h2>Frequentist view in code</h2>
<pre><code>import numpy as np
rolls = np.random.randint(1, 7, size=100_000)
print((rolls % 2 == 0).mean())   # close to 0.5, long-run frequency</code></pre>`,
  quiz: [
    { q: "Two coins are flipped. How many outcomes are in the sample space?", options: ["2", "3", "4", "8"], answer: 2, explain: "HH, HT, TH, TT." },
    { q: "What is the probability of rolling a number greater than 4 on a fair die?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 1, explain: "{5, 6} → 2/6 = 1/3." },
    { q: "What is the sample space of flipping one coin?", options: ["{Heads}", "{Heads, Tails}", "{1,2,3,4,5,6}", "{0,1,2}"], answer: 1, explain: "A coin can land Heads or Tails, so the sample space is {Heads, Tails}." },
    { q: "What is P(getting a 3) on a fair 6-sided die?", options: ["1/3", "1/6", "3/6", "1/2"], answer: 1, explain: "One favorable outcome out of 6 equally likely outcomes: 1/6." },
    { q: "An event is...", options: ["always certain", "a subset of the sample space", "the same as the sample space", "impossible"], answer: 1, explain: "An event is any collection (subset) of outcomes from the sample space." },
    { q: "Rolling an even number on a die corresponds to which event?", options: ["{1,3,5}", "{2,4,6}", "{6}", "{1,2,3,4,5,6}"], answer: 1, explain: "The even outcomes on a standard die are 2, 4, and 6." },
    { q: "If all outcomes are equally likely, P(event) = ...", options: ["favorable / total", "total / favorable", "favorable * total", "1 - favorable"], answer: 0, explain: "With equally likely outcomes, probability is the number of favorable outcomes divided by total outcomes." },
    { q: "How many outcomes are in the sample space of rolling two dice?", options: ["12", "36", "6", "18"], answer: 1, explain: "Each die has 6 outcomes, so 6 x 6 = 36 ordered pairs." },
    { q: "The probability of any event is always...", options: ["between 0 and 1", "greater than 1", "negative", "exactly 0.5"], answer: 0, explain: "Probabilities range from 0 (impossible) to 1 (certain)." },
    { q: "The complement of 'rolling a 6' on a die is...", options: ["rolling a 6", "rolling 1-5", "rolling an even number", "rolling nothing"], answer: 1, explain: "The complement includes all outcomes not in the event: {1,2,3,4,5}." }
  ]
},
{
  id: "event-types",
  title: "Types of Events",
  summary: "Complementary, mutually exclusive and independent events, easy to confuse.",
  tags: ["independent", "mutually exclusive", "complement", "union", "intersection"],
  body: R`
<p>Three relationships between events show up constantly. Mixing them up is the most common probability mistake.</p>

<h2>Set operations on events</h2>
<table>
<tr><th>Notation</th><th>Meaning</th><th>Everyday</th></tr>
<tr><td>$A \cup B$</td><td>A <b>or</b> B (or both)</td><td>at least one of the two</td></tr>
<tr><td>$A \cap B$</td><td>A <b>and</b> B</td><td>both happen</td></tr>
<tr><td>$A^c$ or $\bar{A}$</td><td><b>not</b> A</td><td>the complement</td></tr>
</table>

<h2>Complementary events</h2>
<p>$A$ and $A^c$ cover everything and never overlap, so $P(A^c) = 1 - P(A)$. If $P(A) = 0.7$, then $P(\text{not } A) = \mathbf{0.3}$. This is often the fastest route: "at least one" = 1 − "none".</p>

<h2>Mutually exclusive (disjoint) events</h2>
<p>$A$ and $B$ cannot happen at the same time: $P(A \cap B) = 0$. Example: one die roll showing 2 and showing 5. Then $P(A \cup B) = P(A) + P(B)$ with no overlap to subtract. If $P(A)=0.3$ and $P(B)=0.4$, $P(A\text{ or }B) = \mathbf{0.7}$.</p>

<h2>Independent events</h2>
<p>Knowing that $A$ happened tells you nothing about $B$:</p>
$$P(A \cap B) = P(A)\,P(B)$$
<p>Example: two separate coin flips. If $P(A)=0.5$ and $P(B)=0.2$ and they are independent, $P(A\text{ and }B) = \mathbf{0.1}$.</p>

<div class="box warn"><p><b>Classic confusion:</b> mutually exclusive events with non-zero probability are <i>never</i> independent. If $A$ happened, you know for sure $B$ did not — that is very informative!</p></div>

<h2>Exhaustive events</h2>
<p>A set of events is exhaustive if together they cover the whole sample space. Mutually exclusive <i>and</i> exhaustive events form a <b>partition</b>, like the classes in a classification problem.</p>

<h2>Worked example</h2>
<p>A model's server fails on a given day with probability <b>0.02</b>, independently each day. Probability of at least one failure in 30 days:</p>
$$1 - (1 - 0.02)^{30} = 1 - 0.98^{30} \approx \mathbf{0.455}$$
<p>Directly listing every failure pattern would be painful; the complement ("no failures at all") is one line.</p>

<h2>Try it in Python</h2>
<pre><code>print(1 - 0.98 ** 30)   # ≈ 0.455
print(0.5 * 0.2)        # independent "and"
print(0.3 + 0.4)        # mutually exclusive "or"</code></pre>`,
  quiz: [
    { q: "A and B are mutually exclusive with P(A)=0.3 and P(B)=0.4. What is P(A or B)?", options: ["0.12", "0.58", "0.7", "1"], answer: 2, explain: "No overlap, so just add: 0.3 + 0.4." },
    { q: "A and B are independent with P(A)=0.5 and P(B)=0.2. What is P(A and B)?", options: ["0.7", "0.1", "0.25", "0"], answer: 1, explain: "Multiply: 0.5 × 0.2 = 0.1." },
    { q: "Two events are mutually exclusive if...", options: ["they always happen together", "they cannot happen at the same time", "one causes the other", "they have equal probability"], answer: 1, explain: "Mutually exclusive events have no outcomes in common; P(A and B) = 0." },
    { q: "If A and B are independent, P(A and B) = ...", options: ["P(A)+P(B)", "P(A)-P(B)", "P(A)*P(B)", "P(A)/P(B)"], answer: 2, explain: "Independence means the joint probability is the product of the individual probabilities." },
    { q: "Rolling a 2 and rolling a 5 on the same single die roll are...", options: ["independent", "mutually exclusive", "the same event", "complements only"], answer: 1, explain: "You cannot roll both 2 and 5 on one roll, so they are mutually exclusive." },
    { q: "Getting heads on coin 1 and heads on coin 2 are...", options: ["mutually exclusive", "dependent", "independent", "impossible"], answer: 2, explain: "The outcome of one coin does not affect the other, so they are independent." },
    { q: "If P(A)=0.7, what is P(not A)?", options: ["0.7", "0.3", "1.7", "0"], answer: 1, explain: "Complement rule: P(not A) = 1 - P(A) = 0.3." },
    { q: "If events A and B are mutually exclusive, P(A and B) is...", options: ["P(A)*P(B)", "1", "0", "P(A)+P(B)"], answer: 2, explain: "Mutually exclusive means they cannot occur together, so the joint probability is 0." },
    { q: "Two events can be independent but not mutually exclusive when...", options: ["both have probability 0", "both have non-zero probability and can co-occur", "never possible", "they are complements"], answer: 1, explain: "Independent events with non-zero probabilities can occur together; mutually exclusive non-zero events cannot be independent." },
    { q: "The complement of an event A covers...", options: ["only half the sample space", "all outcomes not in A", "only impossible outcomes", "the same outcomes as A"], answer: 1, explain: "The complement A^c is every outcome in the sample space that is not in A." }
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
<p>We subtract the overlap because it was counted twice. Example: <b>60%</b> of users use mobile, <b>50%</b> use desktop, <b>25%</b> use both. Share using at least one: $0.6 + 0.5 - 0.25 = \mathbf{0.85}$.</p>
<p>If the events cannot overlap, drop the last term and just add.</p>

<h2>Multiplication rule</h2>
$$P(A \cap B) = P(A)\,P(B \mid A)$$
<p>Example: drawing two cards without replacement, both aces: $\frac{4}{52}\cdot\frac{3}{51} \approx \mathbf{0.0045}$. After the first ace leaves, only 3 aces and 51 cards remain — the draws are dependent.</p>
<p>When $A$ and $B$ are independent, $P(B \mid A) = P(B)$, and the rule simplifies to $P(A)P(B)$.</p>

<h2>Law of total probability</h2>
<p>If $B_1, \dots, B_k$ partition the sample space:</p>
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i)$$
<p><b>Example.</b> A factory has three machines producing 50%, 30% and 20% of items, with defect rates 1%, 2% and 3%. Overall defect rate:</p>
$$0.5(0.01) + 0.3(0.02) + 0.2(0.03) = 0.005 + 0.006 + 0.006 = \mathbf{0.017}$$
<p>This rule supplies the denominator of Bayes' theorem in the next lessons.</p>

<h2>When to use which</h2>
<ul>
  <li><b>Or</b> of overlapping events → addition rule (subtract the and).</li>
  <li><b>And</b> in sequence → multiplication rule (update after each step).</li>
  <li><b>Several hidden causes</b> → law of total probability (average over the partition).</li>
</ul>

<h2>More quick checks</h2>
<ul>
  <li>$P(A)=0.5$, $P(B)=0.4$, $P(A\cap B)=0.2$ → $P(A\cup B) = 0.5+0.4-0.2 = \mathbf{0.7}$.</li>
  <li>Mutually exclusive with $P(A)=0.3$, $P(B)=0.5$ → $P(A\cup B) = \mathbf{0.8}$.</li>
  <li>Without replacement, 3 red and 2 blue, both red: $(3/5)(2/4) = \mathbf{0.3}$.</li>
  <li>$P(A)=0.6$ → $P(\text{not }A) = \mathbf{0.4}$.</li>
</ul>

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
    { q: "Draw 2 balls without replacement from 3 red and 2 blue. P(both red)?", options: ["9/25", "3/10", "6/25", "1/2"], answer: 1, explain: "(3/5)(2/4) = 6/20 = 3/10." },
    { q: "The addition rule is P(A or B) = ...", options: ["P(A)+P(B)+P(A and B)", "P(A)+P(B)-P(A and B)", "P(A)*P(B)", "P(A)-P(B)"], answer: 1, explain: "Add both probabilities and subtract the overlap so it is not counted twice." },
    { q: "If A and B are mutually exclusive, P(A or B) simplifies to...", options: ["P(A)*P(B)", "P(A)+P(B)", "P(A)-P(B)", "0"], answer: 1, explain: "Mutually exclusive means P(A and B)=0, so addition gives P(A)+P(B)." },
    { q: "P(A)=0.6. What is P(not A)?", options: ["0.6", "0.4", "-0.6", "1.6"], answer: 1, explain: "1 - 0.6 = 0.4." },
    { q: "For independent events, P(A and B) = 0.2 and P(A)=0.5. What is P(B)?", options: ["0.1", "0.4", "0.7", "0.3"], answer: 1, explain: "P(B) = P(A and B)/P(A) = 0.2/0.5 = 0.4." },
    { q: "A die is rolled. P(getting 1 or 2) = ...", options: ["1/6", "2/6", "1/36", "2/36"], answer: 1, explain: "Two favorable outcomes out of 6: 2/6 = 1/3." },
    { q: "When drawing without replacement, draws are...", options: ["independent", "dependent", "mutually exclusive", "certain"], answer: 1, explain: "Removing an item changes the composition of the remaining pool, so later draws depend on earlier ones." },
    { q: "P(A)=0.3, P(B)=0.5, A and B mutually exclusive. P(A or B)?", options: ["0.15", "0.8", "0.2", "0.65"], answer: 1, explain: "For mutually exclusive events, P(A or B)=0.3+0.5=0.8." },
    { q: "The total probability of all outcomes in a sample space is...", options: ["0", "0.5", "1", "depends"], answer: 2, explain: "Something in the sample space must happen, so total probability is 1." }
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
  <li>$P(\text{buy}) = 100/1000 = \mathbf{0.10}$</li>
  <li>$P(\text{buy} \mid \text{ad}) = 60/300 = \mathbf{0.20}$ (twice the overall rate)</li>
  <li>$P(\text{ad} \mid \text{buy}) = 60/100 = \mathbf{0.60}$</li>
  <li>$P(\text{organic} \mid \text{did not buy}) = 660/900 = \mathbf{0.733}$</li>
</ul>
<div class="box warn"><p>$P(A \mid B)$ is usually <b>not</b> equal to $P(B \mid A)$. "Most buyers came from the ad" is a different claim from "most ad visitors buy". Mixing them up is called the <i>confusion of the inverse</i>.</p></div>

<h2>Independence, restated</h2>
<p>$A$ and $B$ are independent exactly when $P(A \mid B) = P(A)$. Here $P(\text{buy}\mid\text{ad}) = 0.2 \ne 0.1$, so buying and ad source are dependent. Conditioning changed the probability — that is the whole point of the idea.</p>

<h2>Quick formula check</h2>
<p>If $P(A \cap B) = 0.12$ and $P(B) = 0.4$, then $P(A\mid B) = 0.12/0.4 = \mathbf{0.3}$.</p>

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
    { q: "Recall (sensitivity) of a classifier is…", options: ["P(predicted + | actual +)", "P(actual + | predicted +)", "P(actual +)", "P(predicted +)"], answer: 0, explain: "Of the truly positive cases, how many did we catch." },
    { q: "The formula for conditional probability is P(A|B) = ...", options: ["P(A and B)/P(B)", "P(A and B)/P(A)", "P(A)/P(B)", "P(A)+P(B)"], answer: 0, explain: "Conditional probability divides the joint probability by the probability of the condition." },
    { q: "Using the table, P(buy | ad) is...", options: ["60/100", "60/300", "60/1000", "300/1000"], answer: 1, explain: "Among 300 ad visitors, 60 bought: 60/300 = 0.20." },
    { q: "Using the table, P(ad | buy) is...", options: ["60/300", "60/100", "100/1000", "300/1000"], answer: 1, explain: "Among 100 buyers, 60 came from ad: 60/100 = 0.60." },
    { q: "If P(A|B) = P(A), then A and B are...", options: ["mutually exclusive", "independent", "complements", "equal"], answer: 1, explain: "Knowing B happened doesn't change A's probability, which is the definition of independence." },
    { q: "P(A and B)=0.12, P(B)=0.4. What is P(A|B)?", options: ["0.03", "0.3", "0.48", "0.52"], answer: 1, explain: "P(A|B)=0.12/0.4=0.3." },
    { q: "The 'confusion of the inverse' means mixing up...", options: ["P(A and B) with P(A or B)", "P(A|B) with P(B|A)", "P(A) with P(not A)", "independence with exclusivity"], answer: 1, explain: "It is the common mistake of treating P(A|B) as if it were the same as P(B|A)." },
    { q: "In classification, precision is...", options: ["P(predicted positive | actual positive)", "P(actual positive | predicted positive)", "P(actual negative)", "P(predicted positive)"], answer: 1, explain: "Precision asks: among predicted positives, how many are actually positive?" },
    { q: "Using the table, are buying and ad source independent?", options: ["Yes, because 60 bought", "No, because P(buy|ad)=0.2 != P(buy)=0.1", "Yes, because P(ad)=0.3", "Cannot tell"], answer: 1, explain: "Independence requires P(buy|ad)=P(buy). Here 0.2 != 0.1, so they are dependent." }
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
<p>Only <b>16%</b>! Because the disease is rare, most positives are false positives. This is the <b>base-rate fallacy</b>.</p>
<p>If prevalence rose to 30%, the same test would give a posterior near <b>89%</b>. The prior matters as much as the test quality.</p>
<div data-demo="bayes"></div>

<h2>Count version (same idea)</h2>
<p>Imagine 10,000 people: about 100 are sick. The test catches 95 of them and also falsely flags about 495 healthy people. Of the roughly 590 positives, only 95 are truly sick — about 16% again.</p>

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
    { q: "If the disease above were much more common (prevalence 30%), the chance of being sick after a positive test would…", options: ["go down", "stay at 16%", "go up a lot", "be exactly 95%"], answer: 2, explain: "A higher prior means positives are more likely to be true positives (about 89% here)." },
    { q: "Bayes' theorem computes...", options: ["P(A and B) only", "P(H|D) from P(D|H), P(H), P(D)", "the mean of data", "the variance"], answer: 1, explain: "Bayes' theorem reverses conditioning: posterior = likelihood * prior / evidence." },
    { q: "In the medical example, the prior P(disease) is...", options: ["0.95", "0.05", "0.01", "0.16"], answer: 2, explain: "The disease affects 1% of people, so the prior is 0.01." },
    { q: "A false positive means...", options: ["test is negative when sick", "test is positive when healthy", "test is always wrong", "disease is common"], answer: 1, explain: "A false positive is a positive test result for someone who does not have the condition." },
    { q: "If the prior probability of a hypothesis is very low, a positive test can still mean...", options: ["the hypothesis is certainly true", "the posterior may still be low", "the test is useless", "priors don't matter"], answer: 1, explain: "The base-rate fallacy: with a rare condition, many positives are false positives, so posterior can remain low." },
    { q: "In Naive Bayes, the 'naive' assumption is that features are...", options: ["always Gaussian", "independent given the class", "equally important", "never missing"], answer: 1, explain: "Naive Bayes assumes conditional independence of features given the class label." },
    { q: "The likelihood in Bayes' theorem is...", options: ["P(H)", "P(H|D)", "P(D|H)", "P(D)"], answer: 2, explain: "Likelihood is P(D|H): how probable the observed data is under the hypothesis." },
    { q: "The posterior in Bayes' theorem is...", options: ["P(H) before data", "P(D|H)", "P(H|D) after seeing data", "P(D)"], answer: 2, explain: "Posterior is the updated probability of the hypothesis after observing the data." },
    { q: "Increasing the false positive rate (while keeping other values same) makes P(disease|+) ...", options: ["higher", "lower", "unchanged", "exactly 1"], answer: 1, explain: "More false positives increase the denominator's false-positive term, reducing the posterior probability." }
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
    { q: "Heights are normal with mean 170 cm and std 10 cm. Roughly what share is between 150 and 190 cm?", options: ["68%", "95%", "99.7%", "50%"], answer: 1, explain: "150 and 190 are μ ± 2σ." },
    { q: "A random variable maps outcomes to...", options: ["probabilities", "numbers", "events only", "other experiments"], answer: 1, explain: "A random variable is a function from outcomes in the sample space to numeric values." },
    { q: "A PMF is used for...", options: ["continuous random variables", "discrete random variables", "only normal distributions", "deterministic values"], answer: 1, explain: "Probability Mass Function gives P(X=x) for discrete random variables." },
    { q: "For a continuous random variable, P(X = exact value) is...", options: ["1", "0.5", "0", "depends on PDF"], answer: 2, explain: "For continuous distributions, probability is area under the PDF; a single point has zero area." },
    { q: "The expected value E[X] is the...", options: ["most common value", "long-run average value", "maximum value", "median always"], answer: 1, explain: "Expectation is the probability-weighted average, interpretable as the long-run mean." },
    { q: "If X ~ Bernoulli(p=0.3), then E[X] is...", options: ["0.3", "0.7", "1", "0"], answer: 0, explain: "For Bernoulli(p), E[X]=p=0.3." },
    { q: "Variance measures...", options: ["the center", "spread around the mean", "the maximum", "sample size"], answer: 1, explain: "Variance is the expected squared deviation from the mean, measuring spread." },
    { q: "A Poisson distribution is commonly used for...", options: ["heights of people", "counts of events in a fixed interval", "coin flips only", "proportions between 0 and 1"], answer: 1, explain: "Poisson models the number of events occurring in a fixed time/space interval at a known average rate." }
  ]
}
  ]
});
})();
