// Beginner -> Expert: neural networks, product analytics, reinforcement learning (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("nn-neuron", {
  b: { h: "One tiny decision maker", t: R`
    <p>An artificial <b>neuron</b> multiplies each input by a weight, adds them up, adds a bias, and passes the result through an <b>activation</b> function. Weights say how important each input is.</p>`,
    q: N("Inputs 2 and 3, weights 0.5 and 1, bias 1. Sum = 2·0.5 + 3·1 + 1 = ?", 5, "1 + 3 + 1.", "Weighted sum plus bias.") },
  a: { h: "Activations and layers", t: R`
    <p>$z = w\cdot x + b$, output $a = f(z)$.</p>
    <ul><li><b>ReLU</b> $\max(0,z)$: simple, the default in hidden layers. <b>Sigmoid</b>: squashes to (0,1) for probabilities. <b>Softmax</b>: turns scores into probabilities that sum to 1.</li><li>Without a non-linear activation, stacked layers collapse into a single linear one.</li><li>A layer is many neurons; a network is layers in sequence.</li></ul>`,
    q: C("Why do we need non-linear activations?", ["Otherwise many layers equal one linear layer", "To make numbers integers", "To remove weights", "To store data"], 0, "Linear functions of linear functions stay linear.") },
  e: { h: "Expressiveness and numerical issues", t: R`
    <p>The <b>universal approximation</b> theorem says one hidden layer with enough neurons can approximate any continuous function on a compact set, but depth often gives far more efficient representations. Sigmoid and tanh saturate (tiny gradients); ReLU can "die" (always 0), so variants like Leaky ReLU, GELU or SiLU are used.</p>
    <p><b>Initialisation</b> matters: Xavier/He schemes keep signal variance stable across layers. Subtract the maximum before softmax (log-sum-exp trick) to avoid overflow. Normalisation layers (batch, layer) stabilise training.</p>`,
    q: C("The universal approximation theorem says a network can…", ["Approximate any continuous function given enough units", "Train in one step", "Never overfit", "Use no data"], 0, "It is about capacity, not about how to train.") }
});

LV("nn-learning", {
  b: { h: "How a network improves", t: R`
    <p>A network starts with random weights. It makes a prediction, a <b>loss</b> measures how wrong it is, and the weights are nudged to reduce the loss. Repeat many times and it learns.</p>`,
    q: C("The loss measures…", ["How wrong the predictions are", "The number of layers", "Training time", "The data size"], 0, "Lower is better.") },
  a: { h: "Gradient descent and backprop", t: R`
    <ul><li><b>Gradient descent:</b> $w \leftarrow w - \eta\,\partial L/\partial w$; $\eta$ is the <b>learning rate</b>.</li><li><b>Backpropagation</b> uses the chain rule to compute all gradients efficiently, from output back to input.</li><li><b>Mini-batches</b> estimate the gradient from a few examples at a time; one pass over the data is an <b>epoch</b>.</li><li>Too high a learning rate diverges; too low is slow.</li></ul>`,
    q: N("w = 1.0, gradient = 0.5, learning rate = 0.2. New w = 1.0 − 0.2·0.5 = ?", 0.9, "Step is 0.1.", "Subtract learning rate × gradient.", 0.001) },
  e: { h: "Optimisers, schedules and gradient problems", t: R`
    <p><b>Adam</b> keeps running averages of gradients and squared gradients to adapt step sizes per weight; SGD with momentum often generalises well with a good schedule. Use <b>warm-up</b> then decay (cosine) for learning rates; large batches need larger rates.</p>
    <p><b>Vanishing/exploding gradients</b> in deep nets: fixed by ReLU-like activations, residual connections, normalisation, careful init, and gradient clipping. The loss surface is non-convex with saddle points, yet gradient methods find good solutions in practice. Check gradients numerically on a tiny model when implementing backprop yourself.</p>`,
    q: C("Gradient clipping is used to…", ["Prevent exploding gradients", "Increase data", "Remove layers", "Scale labels"], 0, "It limits the size of an update.") }
});

LV("nn-train", {
  b: { h: "Training in practice", t: R`
    <p>Training means looping over the data many times. Watch two numbers: the <b>training loss</b> (should fall) and the <b>validation loss</b> on data the model has not trained on (tells you if it truly learns).</p>`,
    q: C("Validation loss rising while training loss falls means…", ["Overfitting", "Perfect learning", "A bug in plotting only", "Underfitting"], 0, "The model memorises the training set.") },
  a: { h: "Fighting overfitting", t: R`
    <ul><li><b>Early stopping:</b> stop when validation loss stops improving.</li><li><b>Dropout:</b> randomly switch off neurons while training.</li><li><b>Weight decay</b> (L2) keeps weights small. <b>Data augmentation</b> creates variations of examples.</li><li>Choose batch size, learning rate and architecture with the validation set; touch the test set once at the end.</li></ul>`,
    q: C("Dropout works by…", ["Randomly disabling neurons during training", "Deleting data", "Lowering the loss directly", "Adding layers"], 0, "It prevents co-dependence between neurons.") },
  e: { h: "Reproducible, efficient training", t: R`
    <p>Debug in order: overfit a tiny batch first (loss should hit ~0), check data and label alignment, normalise inputs, verify the loss at initialisation (about ln(#classes) for classification), then scale up. Log metrics and configs; fix seeds, accepting some GPU non-determinism.</p>
    <p><b>Efficiency:</b> mixed precision (fp16/bf16), gradient accumulation for large effective batches, data-loader workers, checkpoints, learning-rate finder. <b>Transfer learning</b> (fine-tune a pretrained model) often beats training from scratch on small data. Monitor for data leakage between train and validation (duplicates, same user).</p>`,
    q: C("A useful first sanity check when a new network will not learn is to…", ["Overfit a tiny batch", "Double the data", "Remove the loss", "Stop logging"], 0, "If it cannot memorise 10 examples, something is broken.") }
});

LV("nn-cnn", {
  b: { h: "Networks that see images", t: R`
    <p>A <b>convolutional neural network</b> slides small filters over an image to detect edges, then shapes, then objects. Because the same filter is reused everywhere, it needs far fewer weights than a fully connected network.</p>`,
    q: C("A convolution filter is…", ["A small grid of weights slid over the image", "A data file", "A loss function", "A label"], 0, "It detects a local pattern.") },
  a: { h: "Filters, pooling and shapes", t: R`
    <ul><li>A 3×3 filter on a one-channel image has 9 weights (plus a bias) and is reused at every position.</li><li><b>Pooling</b> (max pooling) shrinks the map, keeping the strongest responses and adding some shift tolerance.</li><li>Output size with no padding: $(n - k)/s + 1$ for input n, kernel k, stride s.</li><li>Stack conv → ReLU → pool, then a final classifier.</li></ul>`,
    q: N("Input 28, kernel 3, stride 1, no padding. Output size = (28 − 3)/1 + 1 = ?", 26, "25 + 1.", "Apply the formula.") },
  e: { h: "Receptive fields, residuals and alternatives", t: R`
    <p>The <b>receptive field</b> (region of input affecting one output) grows with depth, so deep layers see large context. <b>ResNets</b> add skip connections (output = x + F(x)) so very deep networks train; <b>depthwise-separable</b> convolutions cut cost for mobile models; batch/group norm stabilise training.</p>
    <p>CNNs bake in translation equivariance and locality, great with limited data; Vision Transformers learn these from data and shine with large datasets or pretraining. Use augmentation (flip, crop, colour jitter), pretrained backbones, and Grad-CAM to check what the model looks at; watch for shortcuts (backgrounds, watermarks).</p>`,
    q: C("A residual (skip) connection helps by…", ["Letting gradients flow through very deep networks", "Removing filters", "Shrinking images", "Skipping data"], 0, "The identity path keeps gradients alive.") }
});

LV("nn-genai", {
  b: { h: "Models that write and draw", t: R`
    <p><b>Generative AI</b> models create new text, images or code. A large language model (LLM) is trained on huge amounts of text to predict the next piece of text (a <b>token</b>), one at a time.</p>`,
    q: C("An LLM generates text by…", ["Repeatedly predicting the next token", "Copying a database row", "Searching only the web", "Random letters"], 0, "Each new token depends on those before it.") },
  a: { h: "Tokens, transformers and prompts", t: R`
    <ul><li>Text is split into <b>tokens</b> (word pieces); the model sees numbers (embeddings) for them.</li><li>The <b>transformer</b> uses <b>attention</b> so each token can look at relevant earlier tokens.</li><li><b>Temperature</b> controls randomness: low = predictable, high = creative.</li><li>Models can <b>hallucinate</b> (sound confident and be wrong); check important facts.</li><li>Fine-tuning and prompting adapt a general model to a task.</li></ul>`,
    q: C("A higher temperature makes outputs…", ["More varied and random", "Always identical", "Shorter", "Factually safer"], 0, "It flattens the probability distribution.") },
  e: { h: "Attention, alignment and limits", t: R`
    <p>Self-attention computes $\text{softmax}(QK^\top/\sqrt{d})V$, letting each position mix information from others; cost grows quadratically with context length, motivating efficient attention and caching (KV cache). Pretraining (next-token prediction) is followed by <b>instruction tuning</b> and preference optimisation (RLHF/DPO) to follow instructions and be helpful and safe.</p>
    <p><b>Limits:</b> no built-in truth guarantee, knowledge cut-off, sensitivity to prompt wording, biases from data, prompt-injection risk when reading untrusted text. Mitigate with retrieval, tool use, evaluation sets, guardrails and human review. Diffusion models generate images by learning to remove noise step by step.</p>`,
    q: C("A key cost of standard self-attention is that it grows…", ["Quadratically with sequence length", "Linearly with the weights only", "Not at all", "Inversely with data"], 0, "Every token compares with every other token.") }
});

LV("nn-rag", {
  b: { h: "Give the model your documents", t: R`
    <p>A language model does not know your private files. <b>RAG</b> (retrieval-augmented generation) first <b>finds</b> relevant passages from your documents, then asks the model to answer using them. Answers become more current and checkable.</p>`,
    q: C("RAG adds to a language model…", ["Relevant retrieved documents", "More layers", "A bigger screen", "Random facts"], 0, "Retrieved text is placed in the prompt.") },
  a: { h: "The RAG pipeline", t: R`
    <ol><li><b>Chunk</b> documents into passages.</li><li><b>Embed</b> each chunk into a vector (numbers capturing meaning) and store in a vector index.</li><li>For a question, embed it and fetch the nearest chunks (cosine similarity).</li><li>Put them in the prompt with an instruction: "answer only from this context".</li></ol>
    <p>Quality depends on chunk size, good embeddings and showing sources.</p>`,
    q: C("Which measure is common for comparing embeddings?", ["Cosine similarity", "Median", "Mode", "Variance"], 0, "It compares directions of vectors.") },
  e: { h: "Evaluation, hybrid search and failure modes", t: R`
    <p>Measure retrieval (recall@k, MRR) separately from generation (faithfulness to context, answer relevance). Combine <b>keyword (BM25) and vector search</b>, then <b>re-rank</b> with a cross-encoder for accuracy. Tune chunking (overlap, structure-aware), add metadata filters, and cache.</p>
    <p><b>Failure modes:</b> the right chunk not retrieved, too much irrelevant context, contradictory sources, outdated indexes, and <b>prompt injection</b> hidden in documents: treat retrieved text as untrusted data. Enforce access control at retrieval time so users only see what they are allowed to read. Cite sources and let the model say "not found".</p>`,
    q: C("Retrieved documents should be treated as…", ["Untrusted input (may contain injected instructions)", "Always safe commands", "System prompts", "Secrets to hide"], 0, "Text from files can try to steer the model.") }
});

LV("pa-metrics", {
  b: { h: "Numbers that tell how a product does", t: R`
    <p>Product analytics turns user actions into numbers. Common ones: <b>users</b> (how many people), <b>conversion rate</b> (share who do the goal), <b>retention</b> (share who come back).</p>`,
    q: N("200 of 1,000 visitors sign up. Conversion rate in % = ?", 20, "200 / 1000.", "Divide and multiply by 100.") },
  a: { h: "Funnels, DAU/MAU and averages", t: R`
    <ul><li><b>Funnel:</b> visit → sign up → first action → purchase; find where most users drop.</li><li><b>DAU/MAU</b> (daily over monthly active users) shows stickiness.</li><li><b>ARPU</b> = revenue / users; <b>churn</b> = share who leave in a period.</li><li>Define each metric precisely (who counts as active? which time zone?) and track it the same way.</li></ul>`,
    q: C("A funnel is used to see…", ["Where users drop off step by step", "The server speed", "Code errors", "Colour palettes"], 0, "Each step shows the share continuing.") },
  e: { h: "Metric design and pitfalls", t: R`
    <p>A good metric is sensitive, measurable, aligned with value, and hard to game; separate <b>north-star</b>, input metrics and <b>guardrails</b> (latency, complaints, refunds). Beware vanity metrics (total sign-ups) and ratios hiding changes in the denominator.</p>
    <p><b>Pitfalls:</b> Simpson's paradox when mixes shift between segments, survivorship bias (only looking at remaining users), seasonality, bots, double-counted users across devices, and averages dominated by outliers (use medians or percentiles). Document definitions in a metrics dictionary and test queries against known totals.</p>`,
    q: C("A guardrail metric is…", ["A measure that must not get worse while optimising another", "A vanity metric", "The main goal", "A colour"], 0, "It protects against harmful side effects.") }
});

LV("pa-cohorts", {
  b: { h: "Groups of users over time", t: R`
    <p>A <b>cohort</b> is a group of users who started in the same period (for example everyone who signed up in January). Following cohorts shows whether new users stay longer than old ones.</p>`,
    q: C("A cohort is…", ["Users grouped by a shared start time or trait", "A single user", "A chart type", "A database"], 0, "They are compared over their own timeline.") },
  a: { h: "Retention tables", t: R`
    <ul><li>Rows: signup month. Columns: months since signup. Cells: % still active.</li><li>Day-1, day-7 and day-30 retention are common checkpoints.</li><li>A curve that flattens means a loyal core; one that keeps falling to zero means no lasting value.</li><li>Compare cohorts after a product change to see if retention improved.</li></ul>`,
    q: N("A cohort starts with 500 users; 150 are active in month 2. Retention = ?%", 30, "150 / 500.", "Divide and multiply by 100.") },
  e: { h: "Bias, definitions and advanced views", t: R`
    <p>Choose the <b>retention definition</b> carefully: classic (active exactly on day N), rolling/unbounded (active on or after day N), or range-based; each answers a different question. Immature cohorts have incomplete data; do not compare a young cohort's late columns.</p>
    <p>Segment cohorts by acquisition channel, plan or country, since mixes change; use survival analysis (Kaplan-Meier) for time-to-churn with censored users. Lifetime value estimates multiply retention by revenue and discount the future. Beware that cohort improvements may reflect traffic quality rather than the product.</p>`,
    q: C("Survival analysis handles users who…", ["Have not churned yet (censored)", "Never existed", "Are duplicates", "Bought twice"], 0, "Their final lifetime is not known yet.") }
});

LV("pa-abtest", {
  b: { h: "Testing two versions", t: R`
    <p>An <b>A/B test</b> randomly shows version A to half the users and version B to the other half, then compares a metric. Random assignment makes the groups alike, so a difference points to the change.</p>`,
    q: C("Why assign users randomly?", ["So groups are comparable", "To save time", "To hide results", "To increase traffic"], 0, "It balances other factors out.") },
  a: { h: "Significance, sample size and duration", t: R`
    <ul><li>Decide the metric, the minimal effect that matters and the <b>sample size</b> before starting.</li><li>The <b>p-value</b> says how surprising the result would be if there were no real difference; below 0.05 is the usual (not magic) bar.</li><li>Report the effect size with a confidence interval, not just "significant".</li><li>Run full weeks to cover weekday patterns; don't stop the moment it looks good (peeking inflates false positives).</li></ul>`,
    q: C("Stopping a test early as soon as p < 0.05 appears…", ["Inflates false positives", "Makes it more accurate", "Has no effect", "Removes bias"], 0, "Repeated looks give many chances for luck.") },
  e: { h: "Power, multiple testing and causal care", t: R`
    <p><b>Power</b> (usually 80%) is the chance of detecting a true effect of the minimum size; required n per group ≈ $16\sigma^2/\delta^2$ for 80% power and α = 0.05 (rule of thumb). Variance reduction (CUPED, stratification) shortens tests.</p>
    <p><b>Pitfalls:</b> checking many metrics or segments (adjust with Bonferroni/FDR or pre-register), sample ratio mismatch (assignment bug: check split is as designed), novelty effects, interference between users (marketplaces, social networks: cluster randomise), and ignoring guardrails. Sequential methods or Bayesian approaches allow principled early stopping. Statistical significance is not practical significance.</p>`,
    q: C("A sample ratio mismatch (e.g., 52/48 instead of 50/50 at large n) usually signals…", ["An assignment or logging bug", "A great result", "Normal noise always", "More power"], 0, "Investigate before trusting any metric.") }
});

LV("rl-intro", {
  b: { h: "Learning by trying", t: R`
    <p>In <b>reinforcement learning</b> an <b>agent</b> acts in an <b>environment</b>, gets a <b>reward</b> (good or bad), and learns which actions pay off over time, like training a dog with treats.</p>`,
    q: C("In RL the agent learns from…", ["Rewards from its own actions", "A labelled answer sheet", "Clustering", "Sorting"], 0, "Trial and feedback.") },
  a: { h: "State, action, policy, return", t: R`
    <ul><li><b>State</b>: what the agent observes now. <b>Action</b>: its choice. <b>Policy</b>: the rule mapping state to action.</li><li><b>Return</b> = total (discounted) future reward: $G = r_1 + \gamma r_2 + \gamma^2 r_3 + \dots$ with $0\le\gamma\le1$.</li><li><b>Exploration vs exploitation</b>: try new things or use what works.</li></ul>`,
    q: N("Rewards 1, 1, 1 with γ = 0.5 (first reward undiscounted): 1 + 0.5 + 0.25 = ?", 1.75, "Add the discounted rewards.", "Multiply by γ each step.", 0.001) },
  e: { h: "Formal setting and challenges", t: R`
    <p>The objective: find a policy $\pi$ maximising expected return $\mathbb E_\pi[G]$. Differences from supervised learning: data depend on your own actions (non-i.i.d.), feedback is delayed (credit assignment), and there is no correct action labelled.</p>
    <p><b>Challenges:</b> sample inefficiency, sparse rewards, reward hacking (the agent exploits a badly specified reward), instability with function approximation, safe exploration, and sim-to-real gaps. Families: value-based (Q-learning), policy-gradient, actor-critic, model-based. Evaluate with multiple seeds; single runs are misleading.</p>`,
    q: C("Reward hacking means…", ["Exploiting the reward definition in unintended ways", "Stealing data", "Faster training", "Removing rewards"], 0, "The agent optimises the number, not the intent.") }
});

LV("rl-bandit", {
  b: { h: "Which slot machine to pull?", t: R`
    <p>A <b>multi-armed bandit</b> is the simplest RL problem: several options (arms) with unknown payouts. You must balance trying new arms (explore) and pulling the best one so far (exploit).</p>`,
    q: C("Always pulling the arm that looked best early on may…", ["Miss a better arm", "Always win", "Be exploration", "Be random"], 0, "Early luck can mislead.") },
  a: { h: "ε-greedy and UCB", t: R`
    <ul><li><b>ε-greedy:</b> with probability ε choose a random arm, otherwise the best average.</li><li>Update the average incrementally: $Q \leftarrow Q + \frac{1}{n}(r - Q)$.</li><li><b>UCB</b> adds a bonus to rarely tried arms; <b>Thompson sampling</b> samples from a belief about each arm.</li><li>Goal: low <b>regret</b> (loss versus always playing the best arm).</li></ul>`,
    q: N("Q = 2 after 3 pulls. The 4th pull gives reward 6. New Q = 2 + (6 − 2)/4 = ?", 3, "2 + 1.", "Add one quarter of the error.") },
  e: { h: "Regret bounds and real uses", t: R`
    <p>With ε fixed, regret grows linearly; UCB1 and Thompson sampling achieve <b>logarithmic regret</b>, matching the Lai-Robbins lower bound up to constants. Contextual bandits add features of the user/situation (personalised recommendations, ad selection); non-stationary arms need discounting or sliding windows.</p>
    <p>In practice bandits power adaptive experiments: they send more traffic to winners but give biased estimates and complicate inference compared with fixed A/B tests. Log propensities (the probability of each choice) to allow off-policy evaluation later.</p>`,
    q: C("Why log the probability of each chosen action?", ["To evaluate other policies from the logs (off-policy)", "To save space", "To avoid exploration", "For colours"], 0, "Inverse propensity weighting needs it.") }
});

LV("rl-mdp", {
  b: { h: "The rulebook of RL", t: R`
    <p>A <b>Markov decision process</b> (MDP) describes the problem: states, actions, how actions change the state, and rewards. "Markov" means the next state depends only on the current state and action, not on the full history.</p>`,
    q: C("The Markov property says the future depends on…", ["The current state (and action) only", "The entire history", "Nothing", "Random seeds"], 0, "The state summarises what matters.") },
  a: { h: "Transitions, rewards and discount", t: R`
    <ul><li>An MDP is $(S, A, P, R, \gamma)$: states, actions, transition probabilities $P(s'|s,a)$, rewards, discount.</li><li>A <b>policy</b> $\pi(a|s)$ can be deterministic or random.</li><li>A small gridworld: states are cells, actions are moves, reward −1 per step and +10 at the goal.</li><li>Episodes end in a terminal state; or tasks go on forever with discounting.</li></ul>`,
    q: C("The discount factor γ close to 0 makes the agent…", ["Short-sighted", "Far-sighted", "Random", "Stop learning"], 0, "Future rewards barely count.") },
  e: { h: "Solving MDPs and partial observability", t: R`
    <p>Known dynamics: solve by <b>dynamic programming</b> (value iteration, policy iteration), converging because the Bellman operator is a γ-contraction. Unknown dynamics: learn from samples (Monte Carlo, temporal-difference).</p>
    <p>Real problems are often <b>partially observable</b> (POMDPs): the agent sees observations, not the true state, so it needs memory (recurrent networks, belief states). Good state design matters: include what predicts reward and transitions, exclude noise. Large or continuous spaces require function approximation.</p>`,
    q: C("When the agent cannot see the full state, the problem is a…", ["POMDP", "Plain regression", "Sorting problem", "Clustering"], 0, "Partially observable MDP.") }
});

LV("rl-values", {
  b: { h: "How good is this place?", t: R`
    <p>The <b>value</b> of a state is the total reward you expect from there if you keep following your policy. High value means a good place to be. The agent can then prefer actions that lead to high-value states.</p>`,
    q: C("The value of a state is…", ["The expected future reward from it", "Its name", "The number of actions", "The last reward only"], 0, "It looks ahead, not only at the next reward.") },
  a: { h: "V, Q and the Bellman idea", t: R`
    <ul><li>$V(s)$: value of a state. $Q(s,a)$: value of taking action a in s, then following the policy.</li><li><b>Bellman equation:</b> $V(s) = r + \gamma V(s')$ (value now = reward + discounted value of what follows).</li><li>Example: reward 2, next-state value 10, γ = 0.9: $V = 2 + 9 = 11$.</li><li>The best action is the one with the highest Q.</li></ul>`,
    q: N("r = 2, V(s') = 10, γ = 0.9. V(s) = 2 + 0.9·10 = ?", 11, "2 + 9.", "Apply the Bellman equation.") },
  e: { h: "Optimality, bootstrapping and bias", t: R`
    <p>Optimal values satisfy the Bellman <b>optimality</b> equation $Q^*(s,a) = \mathbb E[r + \gamma \max_{a'} Q^*(s',a')]$. Methods differ in how they estimate: <b>Monte Carlo</b> uses full returns (unbiased, high variance), <b>TD</b> bootstraps from the next estimate (lower variance, some bias), and TD(λ)/GAE interpolate.</p>
    <p>With function approximation plus bootstrapping plus off-policy data (the "deadly triad"), learning can diverge; target networks, replay buffers and careful step sizes mitigate it. Overestimation from the max operator is reduced by Double Q-learning.</p>`,
    q: C("Temporal-difference learning compared with Monte Carlo has…", ["Lower variance but some bias", "No variance", "No need for rewards", "Higher variance, no bias"], 0, "It bootstraps from its own estimates.") }
});

LV("rl-qlearning", {
  b: { h: "A table of how good each move is", t: R`
    <p><b>Q-learning</b> keeps a table Q(state, action) of how good each move is. After each step it nudges the entry toward "reward received + best value of the next state".</p>`,
    q: C("Q-learning stores…", ["A value for each state-action pair", "A picture", "Only rewards", "Only states"], 0, "A table of Q(s, a).") },
  a: { h: "The update rule", t: R`
    <p>$Q(s,a) \leftarrow Q(s,a) + \alpha\,[\,r + \gamma \max_{a'} Q(s',a') - Q(s,a)\,]$</p>
    <ul><li>$\alpha$ = learning rate, $\gamma$ = discount.</li><li>Behave with ε-greedy to keep exploring; the update uses the greedy max (<b>off-policy</b>).</li><li>Example: Q = 0, r = 1, max Q' = 0, α = 0.5 → new Q = 0.5.</li></ul>`,
    q: N("Q = 0, r = 1, max Q(s',·) = 4, α = 0.5, γ = 0.5. New Q = 0 + 0.5·(1 + 0.5·4 − 0) = ?", 1.5, "0.5 × 3.", "Compute the target first: 1 + 2 = 3.", 0.001) },
  e: { h: "Convergence, SARSA and function approximation", t: R`
    <p>Tabular Q-learning converges to $Q^*$ if every state-action pair is visited infinitely often and step sizes decay suitably. <b>SARSA</b> is on-policy (uses the action actually taken next) and is more cautious near dangers (cliff-walking). Double Q-learning fixes maximisation bias.</p>
    <p>For large state spaces, use function approximation: <b>DQN</b> uses a neural network with a replay buffer and a slowly updated target network. Tables fail when states are continuous or enormous; then discretise or use deep RL. Reward scaling, exploration schedules and evaluation over many seeds decide reliability.</p>`,
    q: C("Q-learning is called off-policy because…", ["It learns the greedy policy while behaving differently", "It never explores", "It uses no rewards", "It needs labels"], 0, "The update uses a max, not the action taken.") }
});

LV("rl-deep", {
  b: { h: "RL with neural networks", t: R`
    <p>When there are too many states for a table (like pixels of a video game), a <b>neural network</b> estimates the values instead. This is <b>deep reinforcement learning</b>; it taught programs to play Atari games and Go.</p>`,
    q: C("Deep RL replaces the Q-table with…", ["A neural network", "A spreadsheet", "A decision rule list", "A clock"], 0, "The network generalises to unseen states.") },
  a: { h: "DQN tricks", t: R`
    <ul><li><b>Replay buffer:</b> store past experiences and train on random samples, breaking correlation between consecutive steps.</li><li><b>Target network:</b> a slowly updated copy used for the training target, for stability.</li><li>Clip rewards, normalise inputs, stack recent frames to show motion.</li><li>Training needs many interactions: simulators are used because real-world trials are costly.</li></ul>`,
    q: C("The replay buffer helps by…", ["Breaking correlations between samples", "Adding rewards", "Making states discrete", "Removing the network"], 0, "Random batches look closer to i.i.d. data.") },
  e: { h: "Improvements and practical difficulty", t: R`
    <p>Extensions: Double DQN (less overestimation), dueling networks (separate V and advantage), prioritised replay (learn more from surprising samples), distributional RL (learn the full return distribution), noisy nets and n-step returns; Rainbow combines many.</p>
    <p>Deep RL is <b>sensitive</b>: results vary across seeds, hyperparameters and tiny implementation details; report mean and spread over many seeds, and compare with strong baselines. Reward design, exploration in sparse-reward tasks, and sim-to-real transfer remain hard. Offline RL learns from fixed logged data but suffers from distribution shift.</p>`,
    q: C("Reliable deep RL results require…", ["Many seeds and reported variability", "A single lucky run", "No baselines", "Hidden hyperparameters"], 0, "Variance across runs is large.") }
});

LV("rl-policy", {
  b: { h: "Learn the behaviour directly", t: R`
    <p>Instead of learning values and deriving actions, <b>policy gradient</b> methods learn the policy itself: a model that outputs action probabilities. Actions that led to good outcomes become more likely, bad ones less likely.</p>`,
    q: C("A policy-gradient method adjusts…", ["The probabilities of actions", "The environment", "The rewards", "The data labels"], 0, "Good outcomes increase their probability.") },
  a: { h: "REINFORCE and baselines", t: R`
    <ul><li><b>REINFORCE:</b> $\nabla J = \mathbb E[\,G_t\,\nabla\log\pi(a_t|s_t)\,]$: push up the log-probability of an action in proportion to the return.</li><li>High variance: subtract a <b>baseline</b> (often the state value) to get the <b>advantage</b> $A = G - V$.</li><li><b>Actor-critic:</b> an actor (policy) plus a critic (value estimate).</li><li>Works for continuous actions and stochastic policies.</li></ul>`,
    q: C("Subtracting a baseline from the return mainly reduces…", ["Variance of the gradient", "The number of actions", "The reward scale only", "The state space"], 0, "It does not change the expected gradient.") },
  e: { h: "Policy gradient theorem and trade-offs", t: R`
    <p>The <b>policy gradient theorem</b> gives $\nabla J(\theta)=\mathbb E_\pi[\nabla_\theta\log\pi_\theta(a|s)\,Q^\pi(s,a)]$ without differentiating through the environment dynamics. Baselines keep it unbiased. Estimating advantage with GAE($\lambda$) trades bias and variance.</p>
    <p>Compared with value methods, policy methods handle continuous actions and give smoother updates, but are sample-hungry (on-policy data) and can get stuck in local optima; large steps can collapse the policy, motivating trust-region ideas (TRPO) and clipped objectives (PPO). Entropy bonuses maintain exploration.</p>`,
    q: C("An entropy bonus in policy optimisation encourages…", ["Continued exploration", "Deterministic actions only", "Lower variance of returns", "Larger rewards"], 0, "It keeps the policy from collapsing too early.") }
});

LV("rl-ppo", {
  b: { h: "Careful, steady improvement", t: R`
    <p><b>PPO</b> (proximal policy optimisation) improves a policy in small, safe steps. If one update changes the behaviour too much, learning can collapse, so PPO limits how far the new policy may move from the old one.</p>`,
    q: C("PPO's main idea is to…", ["Keep each policy update small", "Make huge updates", "Remove rewards", "Use no network"], 0, "Small steps keep learning stable.") },
  a: { h: "The clipped objective", t: R`
    <p>Let $r_t = \pi_{new}(a|s)/\pi_{old}(a|s)$. PPO maximises $\min\big(r_t A_t,\ \text{clip}(r_t, 1-\epsilon, 1+\epsilon)A_t\big)$ with $\epsilon \approx 0.2$.</p>
    <ul><li>If the ratio leaves $[1-\epsilon, 1+\epsilon]$, the gain from moving further is cut off.</li><li>Collect a batch of experience, run several epochs of minibatch updates, repeat.</li><li>Usually combined with a value loss and an entropy bonus.</li></ul>`,
    q: N("With ε = 0.2, the clip range upper bound for the ratio is 1 + ε = ?", 1.2, "1 + 0.2.", "Add epsilon to 1.", 0.001) },
  e: { h: "Implementation details and use in LLMs", t: R`
    <p>PPO's reliability depends on details: advantage normalisation, GAE, value-function clipping, gradient-norm clipping, learning-rate annealing, orthogonal initialisation and monitoring the KL divergence between old and new policies (early-stop an epoch if it grows too large).</p>
    <p>In RLHF for language models, PPO optimises the model against a reward model with a <b>KL penalty to a reference model</b> to prevent drift and reward hacking. This needs four models in memory (policy, reference, reward, value), which motivates simpler alternatives such as DPO and group-based methods (GRPO).</p>`,
    q: C("In RLHF the KL penalty to a reference model is used to…", ["Keep the model from drifting too far and exploiting the reward model", "Speed up inference", "Add data", "Remove the reward model"], 0, "It anchors behaviour to the original model.") }
});

LV("rl-grpo", {
  b: { h: "Compare answers within a group", t: R`
    <p><b>GRPO</b> trains a model by asking it the same question several times, scoring each answer, and rewarding the answers that were better than the group's average. It needs no separate value network.</p>`,
    q: C("GRPO judges each answer by comparing it to…", ["The other answers for the same question", "A human always", "A fixed number", "The question length"], 0, "A group baseline replaces a value model.") },
  a: { h: "Group-relative advantage", t: R`
    <p>For each prompt sample G answers with rewards $r_1..r_G$. The advantage of answer i is $A_i = \dfrac{r_i - \text{mean}(r)}{\text{std}(r)}$.</p>
    <ul><li>Above-average answers get positive advantage and become more likely; below-average ones less likely.</li><li>The clipped PPO-style ratio and a KL term to a reference model keep updates safe.</li><li>Works well with verifiable rewards (math answer correct, code passes tests).</li></ul>`,
    q: N("Rewards for 4 answers: 1, 0, 0, 1. The mean reward is…", 0.5, "2 / 4.", "Average of the four.", 0.001) },
  e: { h: "Why it matters and its caveats", t: R`
    <p>By replacing the learned critic with a group statistic, GRPO cuts memory and complexity, which suits large language models trained on tasks with checkable outcomes (reasoning, code). It pairs a clipped surrogate objective with a KL regulariser, and answers are scored by rule-based or learned rewards.</p>
    <p><b>Caveats:</b> if all answers in a group get the same reward the advantage is zero (no signal), so prompt difficulty should be mixed; std normalisation and length normalisation can bias updates (variants such as Dr. GRPO adjust them); rewards can be gamed (formatting tricks, shortcuts); and group size trades compute for a better baseline estimate.</p>`,
    q: C("If every answer in a group gets the same reward, the GRPO advantage is…", ["Zero (no learning signal)", "Maximal", "Infinite", "Negative"], 0, "Each reward equals the mean.") }
});
})();
