// Beginner -> Expert: probability (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("sample-space", {
  b: { h: "Listing everything that can happen", t: R`
    <p>The <b>sample space</b> is the list of all possible outcomes of an experiment. Roll a die: $\{1,2,3,4,5,6\}$. Flip a coin twice: $\{HH,HT,TH,TT\}$.</p>
    <p>An <b>event</b> is a group of outcomes ("an even number"). If all outcomes are equally likely, $P(\text{event})=\dfrac{\text{outcomes in the event}}{\text{all outcomes}}$.</p>`,
    q: N("Roll a fair die. What is the probability of an even number?", 0.5, "Three of six outcomes (2, 4, 6) are even.", "Count favourable outcomes over six.", 0.001) },
  a: { h: "Building the space correctly", t: R`
    <p>Write outcomes so that they are <b>exclusive</b> (only one happens) and <b>complete</b> (one must happen). For two dice there are $6\times6=36$ ordered outcomes; the sum 7 appears in 6 of them, so $P=6/36=1/6$.</p>
    <p>A classic trap: treating "sum 7" and "sum 2" as equally likely. They are not, because 7 can be made in many ways and 2 in one.</p>
    <p>For repeated steps, multiply the number of choices per step.</p>`,
    q: N("Two fair dice. How many ordered outcomes give a sum of 7?", 6, "(1,6),(2,5),(3,4),(4,3),(5,2),(6,1).", "List the pairs.") },
  e: { h: "Sigma-algebras, discrete versus continuous", t: R`
    <p>Formally a probability space is $(\Omega,\mathcal F,P)$: outcomes, the allowed events, and a measure of probability. For finite spaces every subset is an event. For continuous ones (a point on a line) not every set can be measured, so we restrict to a sigma-algebra.</p>
    <p><b>Zero does not mean impossible.</b> For a continuous quantity such as a height, any exact value has probability 0, yet some value occurs. Only intervals have positive probability, described by a density.</p>
    <p><b>Simulation.</b> When counting is hard, estimate by repeated random experiments (Monte Carlo). The error shrinks like $1/\sqrt{n}$.</p>`,
    q: C("A continuous variable takes a specific exact value, such as exactly 170.000… cm. Its probability is…", ["Positive but small", "Zero", "One half", "Undefined"], 1, "Only ranges carry probability for continuous variables.") }
});

LV("event-types", {
  b: { h: "Ways events relate", t: R`
    <p><b>Mutually exclusive</b> events cannot happen together (a die cannot show 2 and 5 at once). <b>Independent</b> events do not influence each other (two separate coin flips).</p>
    <p>The <b>complement</b> of event $A$ is "not $A$": $P(A^c)=1-P(A)$. If rain has probability 0.3, no rain has 0.7.</p>`,
    q: N("P(rain) = 0.3. What is P(no rain)?", 0.7, "1 − 0.3 = 0.7.", "Use the complement.", 0.001) },
  a: { h: "Union, intersection and the difference between exclusive and independent", t: R`
    <ul><li>$A\cup B$: at least one happens. $A\cap B$: both happen.</li><li>Exclusive: $P(A\cap B)=0$.</li><li>Independent: $P(A\cap B)=P(A)P(B)$.</li></ul>
    <p>These are <i>different</i> ideas. Two exclusive events with positive probability are never independent: knowing one happened tells you the other did not.</p>
    <p>Example: two fair coins, $P(\text{both heads})=0.5\cdot0.5=0.25$.</p>`,
    q: N("Two independent events with probabilities 0.4 and 0.5. What is P(both)?", 0.2, "0.4 × 0.5 = 0.2.", "Multiply for independent events.", 0.001) },
  e: { h: "Pairwise versus mutual independence", t: R`
    <p>A family of events is <b>mutually independent</b> if every sub-collection multiplies. Pairwise independence is weaker. Example: flip two fair coins; let $A$ = first is heads, $B$ = second is heads, $C$ = the coins match. Each pair is independent, but all three together are not ($P(A\cap B\cap C)=1/4\neq1/8$).</p>
    <p><b>Why it matters.</b> The naive Bayes classifier assumes features are independent given the class. This is rarely true, yet it often works because ranking classes needs only the right order, not exact probabilities.</p>
    <p><b>Conditional independence</b> ($A$ and $B$ independent once $C$ is known) is the building block of graphical models.</p>`,
    q: C("Two events with positive probability are mutually exclusive. Are they independent?", ["Always", "Never", "Only for coins", "Only if one is certain"], 1, "If one occurs, the other cannot, so one carries information about the other.") }
});

LV("probability-rules", {
  b: { h: "The three basic rules", t: R`
    <ol><li>Probabilities lie between 0 and 1.</li><li>All outcomes together add up to 1.</li><li>For events that cannot overlap, add: $P(A\text{ or }B)=P(A)+P(B)$.</li></ol>
    <p>Die example: $P(1\text{ or }2)=\tfrac16+\tfrac16=\tfrac13$.</p>`,
    q: N("Fair die: P(1 or 2 or 3)?", 0.5, "3 × 1/6 = 0.5.", "Add the three probabilities.", 0.001) },
  a: { h: "Addition, multiplication and 'at least one'", t: R`
    <p><b>General addition:</b> $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. We subtract the overlap, otherwise it is counted twice.</p>
    <p><b>Multiplication:</b> $P(A\cap B)=P(A)\,P(B\mid A)$.</p>
    <p><b>"At least one"</b> is easiest through the complement. Three tries each with success 0.2: $P(\text{at least one})=1-0.8^3=0.488$.</p>`,
    q: N("Three independent tries, each with success probability 0.5. P(at least one success)?", 0.875, "1 − 0.5³ = 0.875.", "Compute 1 − P(no success).", 0.001) },
  e: { h: "Axioms and inclusion-exclusion", t: R`
    <p>Everything follows from three axioms: $P(A)\ge0$, $P(\Omega)=1$, and countable additivity for disjoint events. Even $P(A^c)=1-P(A)$ is a theorem, not a definition.</p>
    <p><b>Inclusion-exclusion</b> for three events: $P(A\cup B\cup C)=\sum P(\cdot)-\sum P(\cdot\cap\cdot)+P(A\cap B\cap C)$; signs alternate for more events.</p>
    <p><b>Union bound:</b> $P(\bigcup A_i)\le\sum P(A_i)$. It is crude but handy: if each of 100 tests has a 1% false-alarm chance, the chance of any false alarm is at most 100%, which hints at why multiple testing needs correction.</p>`,
    q: C("The union bound says P(A or B) is at most…", ["P(A) × P(B)", "P(A) + P(B)", "P(A) − P(B)", "1/2"], 1, "Adding overcounts any overlap, so it is an upper bound.") }
});

LV("conditional-probability", {
  b: { h: "Probability once you know something", t: R`
    <p>$P(A\mid B)$ is the probability of $A$ <i>given</i> that $B$ already happened. You shrink the world to the cases where $B$ is true, then ask how many of those have $A$.</p>
    <p>A bag has 6 red and 4 blue balls; you drew a red one and kept it. P(second is red) = $5/9$, because 5 red remain out of 9.</p>`,
    q: N("Bag: 6 red, 4 blue. One red ball is drawn and kept. P(the next is red)? (as a decimal, 2 places)", 0.56, "5/9 ≈ 0.556.", "5 red remain out of 9.", 0.01) },
  a: { h: "The formula and the tree", t: R`
    <p>$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$. Rearranged: $P(A\cap B)=P(B)\,P(A\mid B)$, the rule used on probability trees: multiply along branches, add across branches.</p>
    <p><b>Law of total probability:</b> if $B_1,B_2,\dots$ split all cases, $P(A)=\sum P(A\mid B_i)P(B_i)$.</p>
    <p><b>Trap:</b> $P(A\mid B)$ and $P(B\mid A)$ are different. Most smokers who die have lung issues does not mean most with lung issues were smokers.</p>`,
    q: N("P(A and B) = 0.12 and P(B) = 0.4. What is P(A | B)?", 0.3, "0.12 / 0.4 = 0.3.", "Divide the joint by P(B).", 0.001) },
  e: { h: "Independence, chain rule and the base-rate fallacy", t: R`
    <p>$A$ and $B$ are independent exactly when $P(A\mid B)=P(A)$. <b>Chain rule:</b> $P(A_1\cap\dots\cap A_n)=\prod P(A_i\mid A_1,\dots,A_{i-1})$. Language models use this: the probability of a sentence is a product of next-word probabilities given the previous words.</p>
    <p><b>Confusing the inverse.</b> Courts have mistaken $P(\text{evidence}\mid\text{innocent})$ for $P(\text{innocent}\mid\text{evidence})$ (the prosecutor's fallacy). Always ask which one you are computing.</p>
    <p><b>Simpson's paradox:</b> a relationship can reverse when groups are merged. Conditioning on the right variable matters, and which one is right is a causal question, not just arithmetic.</p>`,
    q: C("A language model computes the probability of a sentence by…", ["Adding word probabilities", "Chaining conditional probabilities of each word given earlier ones", "Taking the maximum word probability", "Averaging letters"], 1, "That is the chain rule of probability.") }
});

LV("bayes", {
  b: { h: "Updating a belief with evidence", t: R`
    <p><b>Bayes' theorem</b> turns a prior belief plus new evidence into an updated belief. You start with how likely something is, see a clue, and revise.</p>
    <p>Example: 1% of people have a condition. A test catches 90% of sick people, but also flags 9% of healthy people. If you test positive, you are <i>not</i> 90% likely to be sick, because healthy people are so numerous.</p>`,
    q: C("A rare condition and a decent test. A positive result mostly means…", ["Definitely sick", "Often a false alarm because healthy people vastly outnumber sick ones", "Never sick", "The test is useless"], 1, "The base rate is small, so false alarms outnumber real cases.") },
  a: { h: "The formula in action", t: R`
    <p>$P(A\mid B)=\dfrac{P(B\mid A)\,P(A)}{P(B)}$ with $P(B)=P(B\mid A)P(A)+P(B\mid A^c)P(A^c)$.</p>
    <p>For the example: sick and positive $=0.01\times0.90=0.009$. Healthy and positive $=0.99\times0.09=0.0891$. So $P(\text{sick}\mid+)=0.009/(0.009+0.0891)\approx9.2\%$.</p>
    <p>A <b>natural-frequencies</b> trick makes it easier: imagine 10,000 people; 100 sick (90 positive), 9,900 healthy (891 positive). Of 981 positives, 90 are sick.</p>`,
    q: N("Using the example (1% sick, 90% sensitivity, 9% false positive), about what percent of positives are truly sick?", 9.2, "0.009 / 0.0981 ≈ 9.2%.", "Compute sick-and-positive over all positives.", 0.3) },
  e: { h: "Priors, posteriors and Bayesian updating", t: R`
    <p>In odds form: $\text{posterior odds}=\text{prior odds}\times\text{likelihood ratio}$. Evidence multiplies odds; independent evidence multiplies again, which is how spam filters combine words.</p>
    <p><b>Sequential updating.</b> Yesterday's posterior is today's prior. Conjugate pairs give closed forms: a Beta prior on a success rate plus binomial data gives a Beta posterior ($\alpha+\text{successes},\ \beta+\text{failures}$).</p>
    <p><b>Frequentist vs Bayesian.</b> Frequentists treat parameters as fixed and talk about long-run frequencies; Bayesians put a distribution on parameters and report credible intervals. With lots of data the two agree. With little, the prior matters, so state it and test sensitivity.</p>`,
    q: N("Beta(1,1) prior on a conversion rate. After 8 successes and 2 failures, what is the posterior mean? (α/(α+β))", 0.75, "Posterior Beta(9,3); mean = 9/12 = 0.75.", "Add successes to α and failures to β.", 0.01) }
});

LV("distributions", {
  b: { h: "How probability is spread out", t: R`
    <p>A <b>distribution</b> says which values are likely. Common shapes:</p>
    <ul><li><b>Uniform</b>: all values equally likely (a fair die).</li><li><b>Binomial</b>: number of successes in a fixed number of tries (heads in 10 flips).</li><li><b>Normal</b>: the bell curve, centred on the mean.</li></ul>
    <p>In a normal distribution about 68% of values lie within 1 standard deviation of the mean.</p>`,
    q: N("In a normal distribution, roughly what percent lies within 1 standard deviation of the mean?", 68, "The 68-95-99.7 rule.", "Think of the 68-95-99.7 rule.", 1) },
  a: { h: "Parameters, z-scores and choosing a family", t: R`
    <p>A <b>z-score</b> $z=(x-\mu)/\sigma$ tells how many standard deviations a value sits from the mean. Heights with $\mu=170,\sigma=10$: a 190 cm person has $z=2$.</p>
    <ul><li><b>Binomial</b> $(n,p)$: mean $np$, variance $np(1-p)$.</li><li><b>Poisson</b> ($\lambda$): counts of rare events per time (support tickets per hour); mean and variance both $\lambda$.</li><li><b>Exponential</b>: waiting time between such events.</li></ul>
    <p>Pick the family by the kind of data: counts, yes/no, waiting times, measurements.</p>`,
    q: N("Mean 170, standard deviation 10. What is the z-score of 190?", 2, "(190 − 170)/10 = 2.", "Subtract the mean, divide by σ.") },
  e: { h: "Central limit theorem, heavy tails and likelihood", t: R`
    <p><b>Central limit theorem:</b> sums or averages of many independent pieces look normal, even if the pieces do not. That is why the normal appears everywhere in statistics. The spread of an average shrinks like $\sigma/\sqrt n$.</p>
    <p><b>Heavy tails.</b> Incomes, city sizes and web traffic follow power-law-like laws where extreme values are common and the mean may not even settle. A normal model would badly underestimate rare large events.</p>
    <p><b>Fitting.</b> Choose parameters that make the observed data most probable (maximum likelihood), then check the fit with a histogram or a Q-Q plot. A model is a simplification, so test whether it is good enough.</p>`,
    q: C("The average of many independent measurements tends to be…", ["Uniform", "Approximately normal", "Always zero", "Exponential"], 1, "That is the central limit theorem.") }
});

LV("expected-value", {
  b: { h: "The long-run average", t: R`
    <p>The <b>expected value</b> is what you would average over many repetitions. Multiply each outcome by its probability and add.</p>
    <p>A fair die: $\tfrac16(1+2+3+4+5+6)=3.5$. You never roll 3.5, but the average of many rolls approaches it.</p>`,
    q: N("A game pays 10 with probability 0.2 and 0 otherwise. Expected payout?", 2, "10 × 0.2 = 2.", "Value times probability.") },
  a: { h: "Linearity, variance and decisions", t: R`
    <p><b>Linearity:</b> $E[aX+bY]=aE[X]+bE[Y]$ always, even if $X$ and $Y$ are dependent. Expected total of two dice = $3.5+3.5=7$.</p>
    <p><b>Variance</b> measures spread: $\operatorname{Var}(X)=E[(X-\mu)^2]=E[X^2]-\mu^2$. The standard deviation is its square root.</p>
    <p><b>Decisions:</b> a ticket costing 3 that pays 10 with chance 0.2 has expected net $2-3=-1$: a losing bet on average. Variance tells how bumpy the ride is.</p>`,
    q: N("Expected total of rolling two fair dice?", 7, "3.5 + 3.5 = 7 by linearity.", "Add the two expectations.") },
  e: { h: "Law of large numbers, risk and Jensen", t: R`
    <p><b>Law of large numbers:</b> sample averages converge to the expected value. It justifies Monte Carlo estimates and A/B test averages.</p>
    <p><b>Expectation is not everything.</b> A lottery can have a positive expected value yet ruin you most of the time. Utility, risk aversion and the Kelly criterion treat repeated bets more carefully.</p>
    <p><b>Jensen's inequality:</b> for a convex $g$, $E[g(X)]\ge g(E[X])$. This is why the average of squares exceeds the square of the average (variance is non-negative), and why an average of nonlinear predictions differs from the prediction at the average input.</p>
    <p><b>In ML</b> the loss we minimise is an expectation over the data distribution, approximated by the average on a sample.</p>`,
    q: C("E[X²] compared with (E[X])² is…", ["Always smaller", "Always at least as large", "Always equal", "Unrelated"], 1, "Their difference is the variance, which cannot be negative.") }
});

LV("combinatorics", {
  b: { h: "Counting without listing", t: R`
    <p><b>Multiplication principle:</b> if one choice has $m$ ways and another has $n$, together there are $m\times n$. Three shirts and two trousers give 6 outfits.</p>
    <p>Arranging $n$ different items in a row: $n!=n\times(n-1)\times\dots\times1$. Three books can be ordered $3!=6$ ways.</p>`,
    q: N("In how many orders can 4 different books be lined up?", 24, "4! = 24.", "Compute 4 × 3 × 2 × 1.") },
  a: { h: "Permutations and combinations", t: R`
    <ul><li><b>Order matters</b> (permutations): choose $k$ from $n$ in order $=\dfrac{n!}{(n-k)!}$.</li><li><b>Order does not matter</b> (combinations): $\binom nk=\dfrac{n!}{k!(n-k)!}$.</li></ul>
    <p>Choosing a team of 2 from 5 people: $\binom52=10$. Choosing a president and a vice from 5: $5\times4=20$.</p>
    <p>The numbers $\binom nk$ form Pascal's triangle and count the ways to get $k$ heads in $n$ flips.</p>`,
    q: N("How many ways to choose 2 people from 5?", 10, "5!/(2!·3!) = 10.", "Order does not matter.") },
  e: { h: "Binomial probabilities, stars-and-bars and growth", t: R`
    <p><b>Binomial probability:</b> $P(k\text{ successes in }n)=\binom nk p^k(1-p)^{n-k}$. For 3 heads in 5 fair flips: $10/32\approx0.31$.</p>
    <p><b>Stars and bars:</b> the number of ways to split $n$ identical items into $r$ groups is $\binom{n+r-1}{r-1}$.</p>
    <p><b>Growth.</b> $n!$ explodes (20! is already about $2.4\times10^{18}$), so brute-force search over orderings is hopeless beyond tiny sizes. That is why we use heuristics, dynamic programming and sampling. Use logs or <code>math.comb</code> to avoid overflow, and Stirling's approximation $\ln n!\approx n\ln n-n$ for estimates.</p>`,
    q: N("P(exactly 3 heads in 5 fair flips) as a percent (nearest whole number)?", 31, "10/32 = 0.3125.", "C(5,3) = 10 over 2⁵ = 32.", 1) }
});

LV("markov-chains", {
  b: { h: "Tomorrow depends only on today", t: R`
    <p>A <b>Markov chain</b> moves between states, and the next state depends only on the current one, not on the whole history. Weather example: after a sunny day, 80% sunny and 20% rainy next.</p>
    <p>Probabilities out of each state add up to 1.</p>`,
    q: N("After a sunny day: 80% sunny. What is the chance of rain tomorrow (as a decimal)?", 0.2, "The leaving probabilities sum to 1.", "1 − 0.8.", 0.001) },
  a: { h: "Transition matrix and steady state", t: R`
    <p>Collect the probabilities in a <b>transition matrix</b> $P$, each row summing to 1. Multiply a state-probability row vector by $P$ to get the next day: $\mathbf p_{t+1}=\mathbf p_tP$. After $n$ steps use $P^n$.</p>
    <p>Many chains settle to a <b>stationary distribution</b> $\boldsymbol\pi$ with $\boldsymbol\pi P=\boldsymbol\pi$ no matter where they began.</p>
    <p>Example: sunny→sunny 0.8, rainy→sunny 0.4. Balance: $0.2\pi_S=0.4\pi_R$, so $\pi_S=2\pi_R$, giving $\pi_S=2/3$.</p>`,
    q: N("Sunny→sunny 0.8, rainy→sunny 0.4. Long-run fraction of sunny days as a percent (nearest integer)?", 67, "Balance gives π_S = 2/3.", "Flow out of sunny equals flow into sunny.", 1) },
  e: { h: "Ergodicity, absorbing states and where chains appear", t: R`
    <p>A chain has a unique stationary distribution that it converges to if it is <b>irreducible</b> (every state reachable) and <b>aperiodic</b> (no forced cycles). The stationary vector is the eigenvector of $P^T$ with eigenvalue 1, and the convergence speed is governed by the second-largest eigenvalue.</p>
    <p><b>Absorbing states</b> (like "customer churned") trap the chain; the expected time to absorption is computed with the fundamental matrix $(I-Q)^{-1}$.</p>
    <p><b>Applications:</b> PageRank (a random surfer), text generation, customer-journey models, MCMC (build a chain whose stationary distribution is the posterior you want), and reinforcement learning (Markov decision processes).</p>`,
    q: C("Stationary distribution of a chain corresponds to an eigenvalue of…", ["0", "1", "-1", "2"], 1, "πP = π means π is an eigenvector with eigenvalue 1.") }
});
})();
