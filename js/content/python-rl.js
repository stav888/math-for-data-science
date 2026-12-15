(function () {
const R = String.raw;
// Reinforcement learning, from the very first idea to PPO and GRPO.
// Grouped into the "py-rl" module by js/content/python-modules.js. All text, data and code are this site's own.
const L = (id, title, summary, tags, body, quiz) => ({
  id, title, summary, tags: ["python", "reinforcement learning"].concat(tags), body,
  quiz: quiz.map(([q, options, answer, explain]) => ({ q, options, answer, explain }))
});

window.PY_POOL = (window.PY_POOL || []).concat([

L("rl-intro", "Learning by Trying", "An agent acts, the world answers with a reward, and the agent slowly gets better. No answer key needed.",
["agent", "reward", "environment", "policy"], R`
<h2>A third way to learn</h2>
<p>In supervised learning every example comes with the right answer. In <b>reinforcement learning</b> (RL) nobody tells you the right answer. You try something and get a score.</p>
<ul>
<li><b>Agent</b>: the one who decides (a robot, a game player).</li>
<li><b>Environment</b>: the world it acts in.</li>
<li><b>State</b>: what the agent sees right now.</li>
<li><b>Action</b>: what it chooses to do.</li>
<li><b>Reward</b>: a number that says how good that step was.</li>
<li><b>Policy</b>: the agent's rule for choosing an action in each state.</li>
</ul>

<h2>A tiny world</h2>
<p>A robot stands on a line of 5 squares, numbered 0 to 4. It starts on square 2. Square 4 holds a charger. Every move costs 1 point and reaching the charger gives 10.</p>
<pre><code>def step(state, action):
    new_state = min(4, max(0, state + action))     # action is -1 (left) or +1 (right)
    reward = 10 if new_state == 4 else -1
    done = new_state == 4
    return new_state, reward, done

print(step(2, 1))
print(step(3, 1))</code></pre>

<h2>A policy that knows nothing</h2>
<p>One <b>episode</b> is one full game, from the start until it ends. A random policy eventually reaches the charger, but wastes moves.</p>
<pre><code>import numpy as np

def play(policy):
    state, total, done, moves = 2, 0, False, 0
    while not done:
        state, reward, done = step(state, policy(state))
        total += reward
        moves += 1
    return total, moves

rng = np.random.default_rng(2)
random_policy = lambda s: rng.choice([-1, 1])
smart_policy = lambda s: 1

print("random:", play(random_policy))
print("smart: ", play(smart_policy))</code></pre>
<p>The goal of RL is to find a policy like <code>smart_policy</code> <i>without</i> being told which way the charger is.</p>`, [
["In reinforcement learning the agent learns from…", ["a table of right answers", "rewards it gets for what it does", "labels written by a person", "sorting the data"], 1, "There is no answer key, only scores."],
["A policy is…", ["the reward at the end", "a rule that picks an action in each state", "the size of the world", "one full game"], 1, "State in, action out."],
["An episode is…", ["one single move", "the number of states", "one full game from start to end", "a kind of reward"], 2, "It ends when the game ends."]
]),

L("rl-bandit", "Explore or Exploit", "Three slot machines, unknown payouts. Keep the best one, but do not stop checking the others.",
["bandit", "exploration", "epsilon greedy"], R`
<h2>The multi-armed bandit</h2>
<p>The simplest RL problem has no states at all. There are a few buttons, each pays out with its own hidden chance, and you have 1000 presses.</p>
<ul>
<li><b>Exploit</b>: press the button that looks best so far.</li>
<li><b>Explore</b>: try another one, in case you are wrong.</li>
</ul>

<h2>Keeping an average</h2>
<p>For each button keep an estimate of its value. After a new reward, nudge the estimate towards it. With step size 1/n this is exactly the running average.</p>
<pre><code>value, count = 0.0, 0
for reward in [1, 0, 1, 1]:
    count += 1
    value += (reward - value) / count
    print(count, round(value, 3))</code></pre>

<h2>ε-greedy</h2>
<p>With a small chance ε (epsilon) press a random button. Otherwise press the best one.</p>
<pre><code>import numpy as np

def bandit(eps, seed=0, steps=1000):
    rng = np.random.default_rng(seed)
    chance = [0.2, 0.5, 0.8]                 # hidden from the agent
    value = np.zeros(3)
    count = np.zeros(3)
    total = 0
    for t in range(steps):
        a = rng.integers(3) if rng.random() < eps else int(np.argmax(value))
        r = int(rng.random() < chance[a])
        count[a] += 1
        value[a] += (r - value[a]) / count[a]
        total += r
    return total, value.round(2), count.astype(int)

for eps in [0.0, 0.1, 1.0]:
    print(eps, bandit(eps))</code></pre>
<p>With ε = 0 the agent can lock onto the first button that paid and never discover a better one. With ε = 1 it learns the values but never uses them. A small ε usually wins.</p>`, [
["Exploiting means…", ["choosing what looks best so far", "choosing at random", "stopping the game", "deleting the estimates"], 0, "Use what you already know."],
["With ε = 0.1 the agent picks a random button about…", ["never", "1 time in 10", "half of the time", "9 times in 10"], 1, "ε is the chance of exploring."],
["The risk of never exploring is…", ["the code runs slower", "rewards become negative", "missing a better choice", "too many states"], 2, "You cannot find what you never try."]
]),

L("rl-mdp", "States, Returns and Discounting", "Actions have consequences later. Add up the future rewards, counting near ones more.",
["markov decision process", "return", "discount", "gamma"], R`
<h2>Markov decision processes</h2>
<p>A <b>Markov decision process</b> (MDP) is the formal name for the world of RL: states, actions, the chance of landing in each next state, and rewards. <i>Markov</i> means the current state is enough: you do not need the history.</p>

<h2>The return</h2>
<p>The agent does not want the biggest reward <i>now</i>. It wants the biggest <b>return</b>: the sum of all the rewards still to come. A <b>discount</b> γ (gamma) between 0 and 1 makes later rewards count less:</p>
<p style="text-align:center"><code>G = r1 + γ·r2 + γ²·r3 + …</code></p>
<pre><code>def discounted_return(rewards, gamma):
    total = 0
    for k, r in enumerate(rewards):
        total += gamma ** k * r
    return total

rewards = [-1, -1, 10]
for gamma in [1.0, 0.9, 0.5, 0.0]:
    print(gamma, round(discounted_return(rewards, gamma), 2))</code></pre>
<p>With γ = 0 the agent only sees the next reward. Close to 1 it plans far ahead.</p>

<h2>A shortcut: work backwards</h2>
<p>The return of one step is its reward plus γ times the return of the next step. Going from the end to the start takes one pass.</p>
<pre><code>def all_returns(rewards, gamma):
    G, out = 0, []
    for r in reversed(rewards):
        G = r + gamma * G
        out.append(round(G, 2))
    return out[::-1]

print(all_returns([-1, -1, 10], 0.9))</code></pre>`, [
["The return is…", ["only the last reward", "the discounted sum of the rewards still to come", "the number of moves", "the chance of winning"], 1, "It looks at the whole future."],
["With γ = 0 the agent cares about…", ["only the next reward", "all rewards equally", "no rewards", "only the last reward"], 0, "Everything later is multiplied by 0."],
["Markov means that…", ["the world never changes", "there is only one action", "the current state is enough to decide what may happen next", "rewards are always positive"], 2, "The past adds nothing more."]
]),

L("rl-values", "Values and the Bellman Equation", "How good is it to be here? Compute it square by square on a small grid.",
["value function", "bellman", "dynamic programming", "gridworld"], R`
<h2>The value of a state</h2>
<p>The <b>value</b> V(s) is the return you can expect when you start in state s and follow your policy. The <b>Bellman equation</b> says:</p>
<p style="text-align:center"><code>value here = average of (reward + γ × value of the next square)</code></p>

<h2>A 3 × 3 room</h2>
<p>The exit is the bottom-right square. Every move costs 1. Walking into a wall keeps you in place. Start with all values 0 and apply the equation again and again. This is <b>policy evaluation</b>, a kind of <b>dynamic programming</b>.</p>
<pre><code>import numpy as np

MOVES = [(-1, 0), (1, 0), (0, -1), (0, 1)]
EXIT = (2, 2)

def move(r, c, dr, dc):
    return min(2, max(0, r + dr)), min(2, max(0, c + dc))

V = np.zeros((3, 3))
for sweep in range(200):
    new = np.zeros((3, 3))
    for r in range(3):
        for c in range(3):
            if (r, c) == EXIT:
                continue
            new[r, c] = np.mean([-1 + V[move(r, c, *m)] for m in MOVES])   # random policy
    V = new

print(V.round(1))</code></pre>
<p>Each number is minus the average number of random moves needed to get out. Squares far from the exit are worse.</p>

<h2>From values to better choices</h2>
<p>Take the <i>best</i> move instead of the average. This is <b>value iteration</b>, and it finds the shortest way.</p>
<pre><code>V = np.zeros((3, 3))
for sweep in range(20):
    new = np.zeros((3, 3))
    for r in range(3):
        for c in range(3):
            if (r, c) != EXIT:
                new[r, c] = max(-1 + V[move(r, c, *m)] for m in MOVES)
    V = new

print(V)</code></pre>
<p>This works only because we know the rules of the room. The next lesson learns without them.</p>`, [
["V(s) says…", ["how many actions exist", "how much return to expect from state s", "the reward of the last step", "the size of the grid"], 1, "It rates a position."],
["The Bellman equation connects a state's value to…", ["the values of the next states", "the number of episodes", "the learning rate only", "a chart"], 0, "Value here = reward + value of what follows."],
["Value iteration differs from evaluating a random policy because it…", ["ignores rewards", "adds more squares", "takes the best move instead of the average", "needs no grid"], 2, "max instead of mean."]
]),

L("rl-qlearning", "Q-Learning", "Learn a score for every move in every state, just by playing. No rule book.",
["q-learning", "temporal difference", "q table", "monte carlo"], R`
<h2>Score the moves, not only the squares</h2>
<p><b>Q(s, a)</b> is the return you expect if you take action a in state s and play well afterwards. Once you have a table of Q values, the policy is easy: pick the action with the highest number.</p>

<h2>Learn from one step at a time</h2>
<p><b>Monte Carlo</b> methods wait until the episode ends and use the real return. <b>Temporal difference</b> (TD) methods learn right away: the reward plus the current guess for the next state is the <b>target</b>.</p>
<p style="text-align:center"><code>Q(s,a) ← Q(s,a) + α · (r + γ · max Q(s', ·) − Q(s,a))</code></p>
<p>α (alpha) is the learning rate: how far to move towards the target.</p>
<pre><code>q_old, reward, best_next = 2.0, -1, 8.0
alpha, gamma = 0.5, 0.9

target = reward + gamma * best_next
q_new = q_old + alpha * (target - q_old)
print(round(target, 2), round(q_new, 2))</code></pre>

<h2>The full agent</h2>
<p>A line of 6 squares, start on the left, a prize on the right.</p>
<pre><code>import numpy as np

rng = np.random.default_rng(0)
Q = np.zeros((6, 2))                       # 6 states, 2 actions: 0 = left, 1 = right
alpha, gamma, eps = 0.5, 0.9, 0.2

for episode in range(200):
    s = 0
    while s != 5:
        if rng.random() < eps or Q[s, 0] == Q[s, 1]:
            a = int(rng.integers(2))
        else:
            a = int(np.argmax(Q[s]))
        s2 = max(0, s - 1) if a == 0 else s + 1
        r = 10 if s2 == 5 else -1
        target = r if s2 == 5 else r + gamma * Q[s2].max()
        Q[s, a] += alpha * (target - Q[s, a])
        s = s2

print(Q.round(1))
print("best moves:", ["left" if np.argmax(q) == 0 else "right" for q in Q[:5]])</code></pre>
<p>Nobody told the agent to go right. The prize "leaks" backwards through the table, one square per visit.</p>`, [
["Q(s, a) rates…", ["only the state", "an action taken in a state", "the whole game", "the learning rate"], 1, "State and action together."],
["TD learning updates…", ["only when all episodes are over", "never", "after each step, using its current guess", "only on wins"], 2, "It does not wait for the end."],
["A larger α makes each update…", ["move further towards the target", "disappear", "ignore the reward", "add a new state"], 0, "α is the step size."]
]),

L("rl-deep", "From a Table to a Network", "Too many states for a table. Let a model guess Q, and you have deep Q-learning.",
["dqn", "deep q-learning", "function approximation", "replay buffer"], R`
<h2>When the table is too big</h2>
<p>A robot's sensors or the pixels of a video game give more states than any table can hold. Instead of storing Q, we <b>compute</b> it: a function with weights takes the state and returns one number per action. When the function is a neural network, this is a <b>Deep Q-Network</b> (DQN).</p>

<h2>The same update, on weights</h2>
<p>Here the model is the simplest one, a weight matrix: <code>Q = features @ W</code>. The target is the same as before, and gradient descent moves the weights to shrink the error.</p>
<pre><code>import numpy as np

def features(s):                      # position between 0 and 1, plus a constant
    return np.array([1.0, s / 5])

rng = np.random.default_rng(0)
W = np.zeros((2, 2))                  # 2 features, 2 actions
gamma, lr, eps = 0.9, 0.1, 0.3

for episode in range(300):
    s = 0
    for t in range(50):
        q = features(s) @ W
        a = int(rng.integers(2)) if rng.random() < eps or q[0] == q[1] else int(np.argmax(q))
        s2 = max(0, s - 1) if a == 0 else s + 1
        r, done = (1.0, True) if s2 == 5 else (-0.05, False)
        target = r if done else r + gamma * (features(s2) @ W).max()
        error = target - q[a]
        W[:, a] += lr * error * features(s)
        s = s2
        if done:
            break

for s in range(5):
    print(s, (features(s) @ W).round(2))</code></pre>
<p>Four weights now describe every square. A real network does the same with thousands of weights and many features.</p>

<h2>Two tricks that keep DQN stable</h2>
<ul>
<li><b>Replay buffer</b>: save past steps and train on a random mix of them, not only the latest ones.</li>
<li><b>Target network</b>: compute the target with a slightly older copy of the weights, so the goal does not move on every update.</li>
</ul>
<p>To train agents on video games you need a deep learning library such as PyTorch and more computing power than a browser page has. The idea is exactly the one above.</p>`, [
["Why replace the Q table with a network?", ["tables cannot store negative numbers", "there are too many states to list", "networks need no rewards", "it removes exploration"], 1, "A function can generalise to states it never saw."],
["A replay buffer is used to…", ["train on a random mix of past steps", "replay the final video", "store the code", "skip the targets"], 0, "Neighbouring steps are too similar."],
["A target network is…", ["the winning agent", "the environment", "an older copy of the weights used to compute targets", "a second reward"], 2, "It keeps the goal steady."]
]),

L("rl-policy", "Policy Gradients", "Skip the Q table. Learn the probability of each action directly, and make good ones more likely.",
["policy gradient", "reinforce", "softmax", "baseline"], R`
<h2>A policy made of probabilities</h2>
<p>Keep one score per action and turn the scores into probabilities with <b>softmax</b>.</p>
<pre><code>import numpy as np

def softmax(x):
    e = np.exp(x - x.max())
    return e / e.sum()

print(softmax(np.array([0.0, 0.0, 0.0])).round(2))
print(softmax(np.array([0.0, 1.0, 2.0])).round(2))</code></pre>

<h2>The idea of REINFORCE</h2>
<p>Play, look at the reward, then push up the probability of what you did if it went well, and push it down if it went badly. For softmax the direction to push is simply <code>(one-hot of the chosen action) − probabilities</code>.</p>
<p>The <b>advantage</b> is the reward minus a <b>baseline</b>, usually the average reward so far. It answers: was this better than usual?</p>
<pre><code>rng = np.random.default_rng(0)
chance = [0.2, 0.5, 0.8]
theta = np.zeros(3)
baseline = 0.0

for t in range(1, 2001):
    p = softmax(theta)
    a = rng.choice(3, p=p)
    r = float(rng.random() < chance[a])
    advantage = r - baseline
    grad = -p
    grad[a] += 1
    theta += 0.1 * advantage * grad
    baseline += (r - baseline) / t

print(softmax(theta).round(2))</code></pre>
<p>Most of the probability ends up on the third button. The same rule, with a neural network producing <code>theta</code> from the state, is how many deep RL agents learn.</p>`, [
["A policy gradient method learns…", ["a table of rewards", "the probabilities of the actions directly", "only the value of the start state", "the rules of the game"], 1, "It adjusts the policy itself."],
["Softmax turns scores into…", ["numbers above 1", "negative numbers", "probabilities that add up to 1", "a sorted list"], 2, "Bigger score, bigger share."],
["A baseline is subtracted so that…", ["only better-than-usual results are reinforced", "rewards become zero", "training stops", "no exploration is needed"], 0, "It reduces noise."]
]),

L("rl-ppo", "Actor-Critic and PPO", "One model acts, another judges. PPO adds a safety limit so one update cannot go too far.",
["actor critic", "ppo", "advantage", "clipping"], R`
<h2>Actor and critic</h2>
<ul>
<li><b>Actor</b>: the policy, it chooses actions.</li>
<li><b>Critic</b>: a value function, it says how good the state is.</li>
</ul>
<p>The critic is a smarter baseline. The <b>TD error</b> is the simplest advantage: did this step turn out better than the critic expected?</p>
<pre><code>reward, gamma = 1.0, 0.9
V_here, V_next = 2.0, 3.0

advantage = reward + gamma * V_next - V_here
print(round(advantage, 2))        # positive: better than expected</code></pre>

<h2>The problem of big steps</h2>
<p>One lucky batch can change the policy so much that it never recovers. <b>PPO</b> (Proximal Policy Optimization) compares the new policy with the old one:</p>
<p style="text-align:center"><code>ratio = new probability / old probability</code></p>
<p>and stops giving credit once the ratio leaves the range 1 − ε to 1 + ε. With ε = 0.2 that is 0.8 to 1.2.</p>
<pre><code>import numpy as np

def ppo_gain(ratio, advantage, eps=0.2):
    clipped = np.clip(ratio, 1 - eps, 1 + eps)
    return min(ratio * advantage, clipped * advantage)

for ratio in [0.5, 1.0, 1.1, 2.0]:
    print(ratio, "good:", round(float(ppo_gain(ratio, +1)), 2), "bad:", round(float(ppo_gain(ratio, -1)), 2))</code></pre>
<p>For a good action (advantage above 0) the gain stops growing at 1.2, so there is no reason to push further. For a bad action it stops improving at 0.8.</p>

<h2>One PPO training round</h2>
<ol>
<li>Play for a while with the current policy and record states, actions, rewards and probabilities.</li>
<li>Compute the advantages with the critic.</li>
<li>Do a few small gradient updates with the clipped gain, and train the critic.</li>
<li>Throw the data away and repeat.</li>
</ol>`, [
["The critic's job is to…", ["choose the action", "estimate how good a state is", "create the environment", "count the episodes"], 1, "The actor acts, the critic judges."],
["In PPO the ratio compares…", ["two rewards", "train and test scores", "the new and the old probability of the action", "two games"], 2, "It measures how much the policy moved."],
["Clipping is there to…", ["stop one update from changing the policy too much", "delete bad rewards", "make the network bigger", "remove the critic"], 0, "Small safe steps."]
]),

L("rl-grpo", "RL for Language Models: GRPO", "The agent is a language model, the action is an answer, and a checker hands out the reward.",
["grpo", "llm", "reward function", "language model"], R`
<h2>The same loop, a new agent</h2>
<table>
<tr><th>RL word</th><th>For a language model</th></tr>
<tr><td>State</td><td>the question (prompt)</td></tr>
<tr><td>Action</td><td>the written answer</td></tr>
<tr><td>Reward</td><td>a score from a checker: is the final number right?</td></tr>
<tr><td>Policy</td><td>the model itself</td></tr>
</table>

<h2>A reward function</h2>
<p>For maths questions the checker can be a few lines of code.</p>
<pre><code>def reward(answer, truth):
    words = answer.replace("=", " ").split()
    return 1.0 if words and words[-1] == truth else 0.0

samples = ["6 x 7 = 42", "I think 41", "42", "6 x 7 = 48"]
rewards = [reward(s, "42") for s in samples]
print(rewards)</code></pre>

<h2>Grade the group</h2>
<p><b>GRPO</b> (Group Relative Policy Optimization) asks the model for several answers to the same question and compares each one with the group. It needs no critic network.</p>
<p style="text-align:center"><code>advantage = (reward − group mean) / group standard deviation</code></p>
<pre><code>import numpy as np

r = np.array(rewards)
advantage = (r - r.mean()) / (r.std() + 1e-8)
print(advantage.round(2))</code></pre>
<p>Right answers get a positive advantage and become more likely, wrong ones less likely. If every answer gets the same reward, all advantages are 0 and there is nothing to learn. GRPO keeps the PPO-style clipping from the previous lesson.</p>

<h2>Watch what you reward</h2>
<p>The model will learn to get the reward, not to do what you meant. If the checker only looks for the number somewhere in the text, a model can learn to write many numbers. This is called <b>reward hacking</b>.</p>
<p>Training a real language model needs a graphics card and libraries that do not run in the browser. The calculations above are the core of what they do.</p>`, [
["In GRPO each answer is scored against…", ["a fixed number 100", "the other answers to the same question", "the first answer ever", "the length of the prompt"], 1, "Relative to the group."],
["If all answers in a group get reward 1, the advantages are…", ["all 1", "all −1", "all 0", "random"], 2, "Nobody is better than the group."],
["Reward hacking means…", ["getting the reward in a way you did not intend", "stealing the model", "a faster GPU", "a longer prompt"], 0, "The model follows the score, not your wish."]
])
]);

// "About this topic" boxes for the guided lessons (merged by js/py-explain.js).
const P = (what, eg) => ({ what, why: "You meet it in everyday life. " + eg });
window.PY_EXTRA_ABOUT = Object.assign(window.PY_EXTRA_ABOUT || {}, {
  "rl-intro": P("Learn what works by trying and seeing the score.", "Training a puppy with treats."),
  "rl-bandit": P("Choose between the favourite and something new.", "Your usual café or the one that just opened."),
  "rl-mdp": P("Count not only today's reward but also what it leads to.", "Studying tonight pays off at the exam."),
  "rl-values": P("Give every position a score for how promising it is.", "Knowing which street corner is closest to the station."),
  "rl-qlearning": P("Keep a notebook of how good each move was in each place, and improve it.", "Learning the fastest route to work by driving it."),
  "rl-deep": P("Replace the notebook with a formula that can guess for new places.", "Judging a road you never drove by how it looks."),
  "rl-policy": P("Do more of what went better than usual.", "A cook adding more of the spice people liked."),
  "rl-ppo": P("Improve in small careful steps.", "Adjusting your tennis swing a little at a time."),
  "rl-grpo": P("Ask for several answers, keep the habits behind the good ones.", "A teacher marking a whole class against each other.")
});
})();
