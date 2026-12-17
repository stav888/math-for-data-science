// Data that some questions need, so that each one can be answered on its own
// (exercises are shuffled, and quiz items do not carry their lesson text).
// Keyed by lesson id, then by the question text. Kept apart from the step text so Show Steps ids stay the same.
(() => {
const R = String.raw;

// "Check yourself" quiz: shown before the question (used by python-practice.js).
window.QUIZ_CTX = {
  "py-with": { "What happens to the file?": R`A block opened with <code>with open("a.txt") as f:</code> has just ended.` },
  "py-pandas": { 'What is df["sales"].mean()?': R`The <code>sales</code> column of <code>df</code> holds 120, 80, 150, 90.` },
  "viz-dist": { "How tall is the bar of the 0–5 bin?": "A histogram of 1, 2, 2, 7, 8 has two bins: 0–5 and 5–10." },
  "sql-join": { "Which condition joins them?": R`<code>orders.customer_id</code> points to <code>customers.id</code>.` },
  "pa-metrics": { "What is the daily active users number?": "Today the events came from users a, b, a, c, a." },
  "pa-cohorts": { "What is the month-1 retention (as a fraction)?": "200 users joined in January and 80 of them were active in February." },
  "pa-abtest": { "What is the conversion of A, as a percent?": "Version A had 40 buyers from 800 users." },
  "ml-regression": { "What rent does it predict for size 40?": "A model says: rent = 1000 + 50 × size." },
  "ml-curves": { "What is wrong?": "A model of degree 1 scores 0.60 on train and 0.58 on test." },
  "ml-classify": { "What is the precision?": "A model said “yes” 10 times, and 8 of those really were yes." },
  "ml-features": { "What number goes in the gap?": "Ages are 20, 30, 40 and one missing value, filled with the median." },
  "ml-pipeline": { "What does the value 70 become?": "A column with mean 50 and std 10 is scaled (subtract the mean, divide by the std)." },
  "ml-cluster": { "To which centre does the point 3 go?": "k-means has centres at 0 and 10." },
  "nn-neuron": { "What is the sum before the activation?": "A neuron has inputs 2 and 4, weights 3 and 0.5, and bias 1." },
  "nn-learning": { "What is the loss?": "Loss = (guess − truth)². The guess is 7 and the truth is 10." },
  "rl-intro": { "In RL words, what is the treat?": "A dog sits when asked and gets a treat." },
  "rl-bandit": { "What is its estimated value?": "A button paid 1, 0, 1, 0 in four presses." },
  "rl-mdp": { "What is the return?": "The rewards are 1, 1, 1 and γ = 1." },
  "rl-values": { "What is the value of this square under the best policy?": "One move from the square reaches the exit. The move costs 1 and the exit has value 0." },
  "rl-qlearning": { "What is the target?": "The reward is 1, γ = 0.5, and the best Q in the next state is 6." },
  "rl-deep": { "How many Q values does <code>features @ W</code> return?": R`<code>W</code> has 2 features and 4 actions.` },
  "rl-policy": { "What probability does softmax give each?": "Two actions have equal scores." },
  "rl-ppo": { "What is the ratio?": "The new probability is 0.6 and the old one was 0.5." },
  "rl-grpo": { "What is the group mean?": "Four answers got rewards 1, 1, 0, 0." }
};

// Guided exercises that lean on an earlier one: shown under the step text (used by app.js).
const code = s => "<pre><code>" + s + "</code></pre>";
const df = code('df = pd.DataFrame({\n    "city": ["Haifa", "Eilat", "Haifa", "Eilat"],\n    "sales": [120, 80, 150, 90],\n})');
const groups = code('city  = ["A", "B", "A", "B", "A"]\nsales = [10, 20, 30, 40, 50]');
window.STEP_CTX = {
  "np-arrays": { "Using the same m, what is printed?": "<p>Here <code>m</code> is:</p>" + code("m = np.array([[1, 2, 3], [4, 5, 6]])") },
  "py-pandas": {
    'What is df["sales"].mean()?': "<p>The table:</p>" + df,
    "What is the total for Haifa?": "<p>The table:</p>" + df
  },
  "pd-groupby": {
    "Using the same data, what is the mean for B?": "<p>The data:</p>" + groups,
    "How many rows does A have?": "<p>The data:</p>" + groups
  },
  "pd-merge": { "In the left merge above, how many rows have a missing customer name?": "<p>The tables:</p>" + code('orders:    cust = [1, 2, 2, 5]\ncustomers: cust = [1, 2, 3]   name = ["Dana", "Avi", "Noa"]') },
  "algo-search": { "What position (index) is 23 at?": "<p>The full list:</p>" + code("a = [2, 5, 8, 12, 16, 23, 38]") },
  "sql-group": { "How many result rows are there?": "<p>Cities in the rows: Haifa, Eilat, Haifa, Haifa, Eilat.</p>" + code("SELECT city, COUNT(*) FROM orders GROUP BY city") },
  "sql-join": { "How many rows now?": "<p>Customers: 1, 2, 3. Orders belong to customers 1, 1, 2.</p>" },
  "rl-grpo": { "What is the advantage of an answer with reward 0?": "<p>The group mean is 0.5 and the standard deviation is 0.5.</p>" },
  "eigen": { [R`$A[1, -1]$ for the same matrix equals $[1, -1]$. What is the eigenvalue?`]: R`<p>The matrix is $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$.</p>` },
  "gradient-descent": { "From θ = 3, same loss and rate. After one more step?": "<p>The loss is L = θ² and the learning rate is 0.25.</p>" }
};
})();
