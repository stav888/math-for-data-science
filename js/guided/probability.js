(function () {
const R = String.raw, C = G.choice, N = G.num;
Object.assign(GUIDED, {

"sample-space": [
  { t: R`<p>Before computing any probability, list <b>everything that could happen</b>. That list is the <b>sample space</b>.</p><p>Flip a coin twice. The outcomes are HH, HT, TH, TT.</p>`,
    ask: N("How many outcomes are there if you flip a coin 3 times?", 8, R`Each flip doubles the count: $2^3 = 8$.`, "Each flip has 2 results, and they multiply.") },
  { t: R`<p>An <b>event</b> is a group of outcomes you care about. For two flips, "at least one head" = {HH, HT, TH}.</p><p>If all outcomes are equally likely:</p>$$P(E) = \frac{\text{outcomes in } E}{\text{all outcomes}}$$`,
    ask: N("Two flips. What is P(at least one head)?", 0.75, "3 of 4 outcomes → 3/4.") },
  { t: R`<p>Roll two dice. There are $6\times6 = 36$ equally likely pairs.</p>`,
    ask: N("What is the probability that the sum is 7? (fraction or decimal)", 1/6, R`Pairs (1,6),(2,5),(3,4),(4,3),(5,2),(6,1): $6/36 = 1/6$.`, "List the pairs that add up to 7.", 0.002) },
  { t: R`<p>Probabilities follow three rules (axioms): never negative, the whole sample space has probability 1, and probabilities of non-overlapping events add up.</p>`,
    ask: C("A model outputs P(cat)=0.6, P(dog)=0.3, P(bird)=0.2 for one image (only one is true). What's wrong?", ["Nothing", "They sum to 1.1, more than 1", "Probabilities can't be decimals", "P(dog) is too low"], 1, "Mutually exclusive, exhaustive classes must sum to exactly 1 — that's what softmax enforces.") },
  { t: R`<p>Counting gets hard fast. <b>Combinations</b> count ways to choose $k$ items from $n$ when order doesn't matter: $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.</p>`,
    ask: N(R`How many ways to choose 2 features out of 5? ($\binom{5}{2}$)`, 10, R`$\frac{5\cdot4}{2} = 10$.`) }
],

"event-types": [
  { t: R`<p>Draw one card. Event A = "it's a heart", event B = "it's a spade". Can both happen at once?</p>`,
    ask: C("A and B are…", ["independent", "mutually exclusive", "complementary", "the same event"], 1, "One card can't be both suits. Mutually exclusive: P(A and B) = 0.") },
  { t: R`<p>Now flip a coin and roll a die. A = "heads", B = "roll a 6". The coin has no effect on the die — they're <b>independent</b>, so</p>$$P(A \cap B) = P(A)\,P(B)$$`,
    ask: N("P(heads and a 6)?", 1/12, R`$\frac12\cdot\frac16 = \frac1{12}$.`, null, 0.001) },
  { t: R`<p>Trick question time. Heart and spade (from one card) are mutually exclusive. Are they independent?</p>`,
    ask: C("Are “heart” and “spade” (on the same draw) independent?", ["Yes", "No"], 1, R`If you know it's a heart, P(spade) drops from 1/4 to 0. Learning A changed B — so they're <b>dependent</b>. Mutually exclusive ≠ independent!`) },
  { t: R`<p>The <b>complement</b> trick: P(at least one) = 1 − P(none). A web request fails with probability 0.1, independently.</p>`,
    ask: N("If you send 3 requests, what's P(at least one fails)?", 0.271, R`$1 - 0.9^3 = 1 - 0.729 = 0.271$.`, "First find P(none fail).", 0.001) },
  { t: R`<p><b>Key idea:</b> "mutually exclusive" is about overlap (can they co-occur?). "Independent" is about information (does one tell you about the other?).</p>` }
],

"probability-rules": [
  { t: R`<p>In a class, 60% study Python, 40% study R, and 25% study both. What share studies at least one?</p><p>If you just add 60% + 40%, the "both" group gets counted twice.</p>`,
    ask: N("P(Python or R)?", 0.75, R`$0.6 + 0.4 - 0.25 = 0.75$ — the addition rule.`, "Subtract the overlap once.") },
  { t: R`<p>Multiplication rule: $P(A \cap B) = P(A)\,P(B \mid A)$. A bag has 3 red and 2 blue balls. Draw two without putting the first back.</p>`,
    ask: N("P(both red)?", 0.3, R`$\frac35 \cdot \frac24 = \frac{6}{20} = 0.3$. After one red, only 2 of 4 remain red.`, "The second draw has one fewer ball.") },
  { t: R`<p><b>Law of total probability:</b> split the world into cases, then average.</p><p>70% of emails are normal, 30% spam. A filter flags 2% of normal emails and 90% of spam.</p>`,
    ask: N("What fraction of all emails gets flagged?", 0.284, R`$0.7(0.02) + 0.3(0.9) = 0.014 + 0.27 = 0.284$.`, "Weight each case's flag rate by how common the case is.", 0.001) },
  { t: R`<p>Hold on to that number 0.284 — in the Bayes lesson you'll use it to answer: "if an email is flagged, how likely is it actually spam?"</p>` }
],

"conditional-probability": [
  { t: R`<p>1000 visitors: 300 came from an ad, and 60 of those bought something. 700 came organically, and 40 of those bought.</p><p>Overall, $100/1000 = 10\%$ bought. But what if we <b>only look at ad visitors</b>?</p>`,
    ask: N("P(buy | ad)?", 0.2, "Restrict to the 300 ad visitors: 60/300 = 0.2.") },
  { t: R`<p>That's conditional probability — shrink the world to the condition, then count:</p>$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$`,
    ask: N("Now flip it: P(ad | buy)?", 0.6, "Restrict to the 100 buyers: 60 came from the ad → 0.6.") },
  { t: R`<p>Notice $P(\text{buy}\mid\text{ad}) = 0.2$ but $P(\text{ad}\mid\text{buy}) = 0.6$. Swapping the condition changes the answer completely!</p>`,
    ask: C(R`"Most lung-cancer patients were smokers" is a statement about…`, ["P(smoker | cancer)", "P(cancer | smoker)", "P(cancer)", "P(smoker)"], 0, "It starts from the patients (given cancer) and asks how many smoked.") },
  { t: R`<p>If knowing B doesn't change A's probability — $P(A \mid B) = P(A)$ — the events are independent.</p>`,
    ask: C("Is buying independent of traffic source here?", ["Yes", "No"], 1, "P(buy | ad) = 0.2 ≠ P(buy) = 0.1. The source matters.") }
],

"bayes": [
  { t: R`<p>A disease affects <b>1 in 100</b> people. A test catches 90% of sick people, but also wrongly flags 9% of healthy people.</p><p>You test positive. Gut feeling: how likely are you to be sick?</p>`,
    ask: C("Your guess:", ["About 90%", "About 50%", "About 9%", "About 1%"], 2, "It's about 9% — surprising! Let's see why.") },
  { t: R`<p>Imagine <b>1000 people</b>.</p><ul><li>10 are sick → 90% test positive → 9 true positives.</li><li>990 are healthy → 9% test positive → about 89 false positives.</li></ul>`,
    ask: N("Of all positive tests (9 + 89), what fraction are actually sick? (2 decimals)", 0.09, R`$9 / 98 \approx 0.092$. Most positives come from the huge healthy group.`, "True positives ÷ all positives.", 0.01) },
  { t: R`<p>That counting is exactly <b>Bayes' theorem</b>:</p>$$P(\text{sick}\mid +) = \frac{P(+\mid\text{sick})\,P(\text{sick})}{P(+)}$$<p>Prior × likelihood, divided by the total chance of the evidence. Play with the sliders to feel how the prior matters.</p>`, demo: "bayes",
    ask: C("Raise prevalence to 30%. The chance of being sick after a positive test…", ["drops", "stays the same", "rises a lot"], 2, "With a higher prior, positives are much more likely to be true positives.") },
  { t: R`<p>Back to spam: 30% of email is spam, the filter flags 90% of spam and 2% of normal mail. Total flagged = 0.284 (from the rules lesson).</p>`,
    ask: N("P(spam | flagged)? (2 decimals)", 0.95, R`$\frac{0.9\times0.3}{0.284} = \frac{0.27}{0.284} \approx 0.95$.`, "Numerator: P(flag | spam)·P(spam).", 0.01) },
  { t: R`<p><b>Key idea:</b> evidence updates beliefs, but the starting point (the prior/base rate) matters enormously. Ignoring it is the <b>base-rate fallacy</b>. Naive Bayes classifiers apply this rule to every word in a document.</p>` }
],

"distributions": [
  { t: R`<p>A <b>random variable</b> turns outcomes into numbers — e.g. X = number of heads in 3 flips. Its <b>distribution</b> lists how likely each value is.</p>`,
    ask: N("P(X = 2) for 3 fair flips? (fraction or decimal)", 0.375, "HHT, HTH, THH: 3 of 8 outcomes = 0.375.", "Count outcomes with exactly two H out of 8.") },
  { t: R`<p>The <b>expected value</b> is the long-run average: $E[X] = \sum x\,P(X = x)$.</p><p>A game pays 10 USD with probability 0.2, otherwise 0 USD.</p>`,
    ask: N("Expected payout?", 2, R`$10(0.2) + 0(0.8) = 2$.`) },
  { t: R`<p>Common distributions are templates for common situations. Match each story:</p>`,
    ask: C("The number of customers arriving at a shop in an hour (on average 12) is best modeled by…", ["Binomial", "Poisson", "Uniform", "Normal"], 1, "Counts of events in a fixed window at a constant average rate → Poisson.") },
  { t: R`<p><b>Binomial</b>: number of successes in $n$ independent yes/no trials with success chance $p$. Mean $= np$, variance $= np(1-p)$.</p>`,
    ask: N("An email campaign goes to 200 people, each clicks with p = 0.05. Expected clicks?", 10, "np = 200 × 0.05 = 10.") },
  { t: R`<p>The <b>normal</b> (bell) curve is defined by its mean μ and standard deviation σ. Move the sliders: the share within ±1σ never changes.</p>`, demo: "normal",
    ask: N("What percent of a normal distribution lies within μ ± 2σ? (whole number)", 95, "The 68–95–99.7 rule: about 95%.", "Set the shade slider to 2.", 0.6) },
  { t: R`<p>To compare values from different normals, convert to a <b>z-score</b>: $z = (x - \mu)/\sigma$.</p>`,
    ask: N("Test scores: μ = 70, σ = 8. What's the z-score of a score of 86?", 2, R`$(86 - 70)/8 = 2$ — two standard deviations above average.`) }
]

});
})();
