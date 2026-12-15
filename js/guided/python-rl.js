// Guided steps and extra practice for the reinforcement learning lessons (js/content/python-rl.js).
(function () {
const R = String.raw, C = G.choice, N = G.num;
const ask = (text, q) => ({ t: text, ask: q });
const Q = (q, answer, explain, hint, route, tol) => N(q, answer, explain, hint, tol, route);
const CQ = (q, options, answer, explain, hint, route) => C(q, options, answer, explain, hint, route);
const code = s => "<pre><code>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</code></pre>";

Object.assign(GUIDED, {
"rl-intro": [
  ask("<p>A dog sits when asked and gets a treat.</p>",
    CQ("In RL words, what is the treat?", ["the state", "the action", "the reward", "the policy"], 2, "It is the score for what the dog did.", "Which one is a score?", ["Sitting is the action.", "The treat is the reward."])),
  ask("<p>Every move costs 1 and reaching the goal gives 10. The agent makes two ordinary moves and a third that reaches the goal.</p>",
    Q("What is the total reward?", 8, "−1 − 1 + 10 = 8.", "The last move gets 10 instead of −1.", ["Two moves: −2.", "Goal: +10."])),
  ask(code("new_state = min(4, max(0, 0 + -1))"),
    Q("The robot is on square 0 and moves left. Which square is it on now?", 0, "The wall keeps it on 0.", "max(0, -1) is what?", ["0 + (−1) = −1.", "max(0, −1) = 0."])),
  ask("<p>A rule says: “if the light is red, stop. If it is green, go.”</p>",
    CQ("This rule is a…", ["policy", "reward", "episode", "return"], 0, "It picks an action for each state.", "State in, action out.", ["Light colour is the state.", "Stop or go is the action."]))
],
"rl-bandit": [
  ask("<p>A button paid 1, 0, 1, 0 in four presses.</p>",
    Q("What is its estimated value?", 0.5, "(1 + 0 + 1 + 0) / 4.", "Take the average.", ["2 wins in 4 presses."])),
  ask("<p>The estimate is 2 after 1 press. The second press pays 4.</p>",
    Q("What is the new average?", 3, "2 + (4 − 2) / 2 = 3.", "value + (reward − value) / count.", ["4 − 2 = 2.", "2 / 2 = 1.", "2 + 1 = 3."])),
  ask("<p>Estimates for three buttons: 0.3, 0.7, 0.5. The agent exploits.</p>",
    CQ("Which button does it press?", ["the first", "the second", "the third", "a random one"], 1, "0.7 is the highest.", "Exploit = take the best so far.", ["Compare 0.3, 0.7, 0.5."])),
  ask("<p>ε = 0.1 and there are 1000 presses.</p>",
    Q("About how many presses are random?", 100, "10% of 1000.", "Multiply ε by the number of presses.", ["0.1 × 1000."]))
],
"rl-mdp": [
  ask("<p>Rewards: 1, 1, 1 and γ = 1.</p>",
    Q("What is the return?", 3, "No discount: just add.", "γ = 1 changes nothing.", ["1 + 1 + 1."])),
  ask("<p>Rewards: 0, 10 and γ = 0.9.</p>",
    Q("What is the return?", 9, "0 + 0.9 × 10 = 9.", "Only the second reward is discounted.", ["First reward: 0.", "Second: 0.9 × 10."])),
  ask("<p>Rewards: 4, 4 and γ = 0.5.</p>",
    Q("What is the return?", 6, "4 + 0.5 × 4 = 6.", "Halve the second one.", ["4 + 2."])),
  ask("<p>One agent uses γ = 0.1, another γ = 0.99.</p>",
    CQ("Which one plans further ahead?", ["γ = 0.1", "γ = 0.99", "both the same", "neither"], 1, "Later rewards still count.", "Which keeps more of the future?", ["0.99 shrinks slowly."]))
],
"rl-values": [
  ask("<p>One move from here reaches the exit. It costs 1 and the exit has value 0.</p>",
    Q("What is the value of this square under the best policy?", -1, "−1 + 0 = −1.", "reward + value of next square.", ["Reward −1, next value 0."])),
  ask("<p>The best neighbour of a square has value −1. A move costs 1.</p>",
    Q("What is the value of this square?", -2, "−1 + (−1) = −2.", "Add the move cost.", ["Two moves from the exit."])),
  ask("<p>Two equally likely moves lead to values 0 and −4. Each move costs 1, γ = 1.</p>",
    Q("What is the value here?", -3, "Average of −1 and −5.", "Compute both, then average.", ["−1 + 0 = −1.", "−1 − 4 = −5.", "Mean: −3."])),
  ask("<p>Value iteration looks at neighbour values −5, −2 and −7.</p>",
    CQ("Which neighbour does it use?", ["−7", "−5", "−2", "the average"], 2, "max picks the largest, which is −2.", "Closer to zero is better.", ["Compare −5, −2, −7."]))
],
"rl-qlearning": [
  ask("<p>Reward 1, γ = 0.5, and the best Q in the next state is 6.</p>",
    Q("What is the target?", 4, "1 + 0.5 × 6 = 4.", "reward + γ × best next.", ["0.5 × 6 = 3.", "1 + 3 = 4."])),
  ask("<p>Q = 2, target = 4, α = 0.5.</p>",
    Q("What is the new Q?", 3, "2 + 0.5 × (4 − 2) = 3.", "Move half of the way.", ["Gap 2.", "Half of it is 1."])),
  ask("<p>In state s the table has: left 1.2, right 3.4.</p>",
    CQ("What does the greedy policy do?", ["left", "right", "stay", "random"], 1, "3.4 is larger.", "Take the larger number.", ["Compare 1.2 and 3.4."])),
  ask("<p>The table has 6 states and 2 actions.</p>",
    Q("How many Q values are stored?", 12, "6 × 2.", "One per state and action.", ["Rows × columns."]))
],
"rl-deep": [
  ask("<p><code>W</code> has 2 features and 4 actions.</p>",
    Q("How many Q values does <code>features @ W</code> return?", 4, "One per action.", "Shape (2,) @ (2, 4).", ["The result has shape (4,)."])),
  ask("<p>Features are [1, 0.5] and the weights of one action are [2, 4].</p>",
    Q("What is its Q value?", 4, "1 × 2 + 0.5 × 4 = 4.", "Multiply and add.", ["2 + 2."])),
  ask("<p>The target is 5 and the prediction is 3.</p>",
    CQ("What should the update do to the prediction?", ["raise it", "lower it", "keep it", "set it to 0"], 0, "The error is +2.", "Which side of the target are we on?", ["3 is below 5."])),
  ask("<p>The last 100 steps all happened in the same corner.</p>",
    CQ("Which trick mixes them with older steps?", ["replay buffer", "softmax", "clipping", "discounting"], 0, "Sample randomly from stored steps.", "Which one stores the past?", ["Buffer = memory of steps."]))
],
"rl-policy": [
  ask("<p>Two actions have equal scores.</p>",
    Q("What probability does softmax give each?", 0.5, "Equal scores, equal share.", "The shares add to 1.", ["1 / 2."])),
  ask("<p>The reward is 1 and the baseline is 0.4.</p>",
    Q("What is the advantage?", 0.6, "1 − 0.4.", "reward − baseline.", ["Better than usual."])),
  ask("<p>The chosen action got a negative advantage.</p>",
    CQ("What happens to its probability?", ["goes up", "goes down", "stays", "becomes 1"], 1, "Worse than usual is discouraged.", "Think of the sign.", ["Negative advantage pushes down."])),
  ask("<p>Probabilities are [0.2, 0.3, 0.5] and action 2 (the last) was chosen.</p>",
    Q("What is the last number of <code>one-hot − probabilities</code>?", 0.5, "1 − 0.5.", "One-hot is [0, 0, 1].", ["1 − 0.5 = 0.5."]))
],
"rl-ppo": [
  ask("<p>The new probability is 0.6 and the old one was 0.5.</p>",
    Q("What is the ratio?", 1.2, "0.6 / 0.5.", "new / old.", ["Divide 0.6 by 0.5."])),
  ask("<p>ε = 0.2 and the ratio is 1.7.</p>",
    Q("What is the clipped ratio?", 1.2, "The upper limit is 1 + 0.2.", "Stay inside 0.8 to 1.2.", ["1.7 is above 1.2."])),
  ask("<p>Reward 2, γ = 0.5, V(here) = 3, V(next) = 4.</p>",
    Q("What is the advantage (TD error)?", 1, "2 + 0.5 × 4 − 3 = 1.", "reward + γ·V(next) − V(here).", ["2 + 2 = 4.", "4 − 3 = 1."])),
  ask("<p>One part of the model picks actions, another estimates state values.</p>",
    CQ("What is the second part called?", ["actor", "critic", "buffer", "environment"], 1, "It judges.", "Who judges a performance?", ["The critic."]))
],
"rl-grpo": [
  ask("<p>Four answers got rewards 1, 1, 0, 0.</p>",
    Q("What is the group mean?", 0.5, "2 / 4.", "Average the rewards.", ["Sum 2, count 4."])),
  ask("<p>Mean 0.5, standard deviation 0.5.</p>",
    Q("What is the advantage of an answer with reward 1?", 1, "(1 − 0.5) / 0.5.", "(reward − mean) / std.", ["0.5 / 0.5."])),
  ask("<p>Same group.</p>",
    Q("What is the advantage of an answer with reward 0?", -1, "(0 − 0.5) / 0.5.", "It is below the mean.", ["−0.5 / 0.5."])),
  ask("<p>The checker gives 1 to any answer that <i>contains</i> “42”. The model starts listing every number from 1 to 100.</p>",
    CQ("What is this?", ["reward hacking", "clipping", "exploration bonus", "discounting"], 0, "It gets the reward without solving the question.", "Is it what we wanted?", ["The checker was too loose."]))
]
});

const q = (text, options, explain) => ["q", text, options, 0, explain];   // first option is the right one; the site shuffles
const p = (src, answer, explain) => ["p", src, answer, explain];

window.PY_EXTRA_PRACTICE = Object.assign(window.PY_EXTRA_PRACTICE || {}, {
"rl-intro": [
  p(R`state = 2
for action in [1, 1]:
    state = min(4, max(0, state + action))
print(state)`, 4, "2 → 3 → 4."),
  p(R`rewards = [-1, -1, -1, 10]
print(sum(rewards))`, 7, "−3 + 10."),
  p(R`policy = {"cold": "coat", "hot": "hat"}
print(len(policy))`, 2, "Two states, each with an action."),
  q("What the agent sees right now is the…", ["state", "reward", "policy", "episode"], "The state describes the situation."),
  q("The world the agent acts in is the…", ["environment", "agent", "action", "reward"], "It reacts to actions."),
  q("Which task fits RL best?", ["learning to play a game by playing it", "sorting a list", "adding two numbers", "reading a file"], "There is a score and no answer key.")
],
"rl-bandit": [
  p(R`value, count = 0.0, 0
for reward in [1, 1, 0, 0]:
    count += 1
    value += (reward - value) / count
print(value)`, 0.5, "The running average of 1, 1, 0, 0."),
  p(R`value = np.array([0.1, 0.9, 0.4])
print(int(np.argmax(value)))`, 1, "Position 1 holds the largest."),
  p(R`eps, steps = 0.2, 500
print(int(eps * steps))`, 100, "About 100 random presses."),
  q("Exploring means…", ["trying something that does not look best", "always taking the best", "ending the game", "resetting rewards"], "To learn about it."),
  q("ε = 1 means the agent…", ["always chooses at random", "never explores", "always takes the best", "stops"], "It learns but never uses it."),
  q("A bandit problem has…", ["actions and rewards but no changing state", "many rooms", "labels", "no rewards"], "Every press starts from the same place.")
],
"rl-mdp": [
  p(R`print(1 + 0.5 * 2 + 0.25 * 4)`, 3, "Each reward is discounted once more."),
  p(R`G = 0
for r in reversed([2, 2, 2]):
    G = r + 0.5 * G
print(G)`, 3.5, "2 → 3 → 3.5."),
  p(R`gamma = 0.5
print(gamma ** 3)`, 0.125, "Three steps later counts one eighth."),
  q("γ is called the…", ["discount factor", "learning rate", "exploration rate", "reward"], "It shrinks later rewards."),
  q("MDP stands for…", ["Markov decision process", "model data pipeline", "maximum discounted policy", "mean decision point"], "States, actions, chances, rewards."),
  q("Working backwards, the return of a step is…", ["its reward plus γ times the next return", "only its reward", "γ times its reward", "the last reward"], "One pass is enough.")
],
"rl-values": [
  p(R`V = np.array([-1.0, -3.0])
print((-1 + V).mean())`, -3, "(−2 + −4) / 2."),
  p(R`print(max(-1 + v for v in [-4, -2, -6]))`, -3, "The best neighbour is −2."),
  p(R`print(min(2, max(0, 2 + 1)))`, 2, "The wall keeps you inside the room."),
  q("Repeating the Bellman update over all states is…", ["dynamic programming", "a neural network", "sorting", "regression"], "It uses the known rules."),
  q("The exit state keeps the value…", ["0, nothing more to collect", "−1", "10", "random"], "The episode is over there."),
  q("Dynamic programming needs…", ["the rules of the environment", "labelled answers", "a GPU", "a replay buffer"], "It plans without playing.")
],
"rl-qlearning": [
  p(R`Q = np.array([[0.0, 2.0], [5.0, 1.0]])
print(Q[1].max())`, 5, "Row 1 holds 5 and 1."),
  p(R`print(-1 + 0.9 * 10)`, 8, "Reward plus discounted best next value."),
  p(R`q = 0.0
for i in range(2):
    q += 0.5 * (8 - q)
print(q)`, 6, "0 → 4 → 6, closing half the gap each time."),
  q("Q-learning needs the rules of the environment?", ["No, it learns by playing", "Yes, all of them", "Only the rewards table", "Only the map"], "It is model free."),
  q("Monte Carlo methods learn…", ["after the episode ends, from the real return", "before playing", "without rewards", "from labels"], "They wait for the outcome."),
  q("Why keep some exploration?", ["to visit moves that may turn out better", "to make code slower", "to lower rewards", "to avoid updates"], "Untried moves stay unknown.")
],
"rl-deep": [
  p(R`W = np.zeros((2, 3))
print((np.array([1.0, 2.0]) @ W).size)`, 3, "Three actions, three values."),
  p(R`w = np.array([0.0, 0.0])
x = np.array([1.0, 0.5])
w += 0.5 * 4 * x
print(w[1])`, 1, "0.5 × 4 × 0.5 = 1."),
  p(R`print(np.array([1.0, 0.5]) @ np.array([2.0, 6.0]))`, 5, "2 + 3."),
  q("DQN stands for…", ["Deep Q-Network", "data query node", "discounted quick number", "double queue net"], "A network that predicts Q."),
  q("The input of a DQN is…", ["the state", "the reward", "the policy name", "the episode count"], "It outputs one value per action."),
  q("A moving target is a problem because…", ["each update changes what we aim for", "it uses memory", "rewards vanish", "actions repeat"], "Hence the target network.")
],
"rl-policy": [
  p(R`x = np.array([1.0, 1.0, 1.0, 1.0])
e = np.exp(x)
print((e / e.sum())[0])`, 0.25, "Four equal shares."),
  p(R`p = np.array([0.5, 0.5])
g = -p
g[0] += 1
print(g[0])`, 0.5, "1 − 0.5."),
  p(R`rewards = [1, 0, 1, 1, 0]
print(sum(rewards) / len(rewards))`, 0.6, "The average reward as a baseline."),
  q("REINFORCE is a…", ["policy gradient method", "sorting method", "database", "Q table"], "It adjusts probabilities."),
  q("The probabilities of all actions add up to…", ["1", "0", "the number of actions", "100"], "That is what softmax guarantees."),
  q("In a deep policy, the scores come from…", ["a network that reads the state", "a fixed list", "the reward", "the user"], "Different state, different scores.")
],
"rl-ppo": [
  p(R`print(float(np.clip(0.3, 0.8, 1.2)))`, 0.8, "Below the lower limit."),
  p(R`ratio, adv = 1.5, 2.0
print(min(ratio * adv, float(np.clip(ratio, 0.8, 1.2)) * adv))`, 2.4, "min(3.0, 2.4)."),
  p(R`print(round(0.3 / 0.4, 2))`, 0.75, "new / old."),
  q("PPO stands for…", ["Proximal Policy Optimization", "parallel process output", "policy plus offset", "probability per option"], "Proximal means staying close."),
  q("A positive TD error means the step was…", ["better than the critic expected", "worse than expected", "illegal", "the last one"], "So do it more."),
  q("After a PPO round the collected data is…", ["thrown away, the policy has changed", "kept forever", "sent to the critic only", "used as labels"], "It is an on-policy method.")
],
"rl-grpo": [
  p(R`r = np.array([1.0, 0.0, 0.0, 0.0])
print(r.mean())`, 0.25, "One right answer of four."),
  p(R`r = np.array([1.0, 1.0, 1.0])
print((r - r.mean()).sum())`, 0, "Nothing stands out."),
  p(R`answer = "6 x 7 = 42"
print(int(answer.split()[-1]) + 0)`, 42, "The last word is the final answer."),
  q("In RL for a language model, the action is…", ["the answer it writes", "the question", "the checker", "the GPU"], "That is what it chooses."),
  q("GRPO does without a…", ["critic network", "reward", "policy", "question"], "The group is the baseline."),
  q("A good reward function should…", ["check exactly what you want", "be as loose as possible", "reward long answers", "be random"], "Otherwise the model games it.")
]
});
})();
