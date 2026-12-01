(function () {
const R = String.raw, C = G.choice, N = G.num;
Object.assign(GUIDED, {

"derivatives": [
  { t: R`<p>A car's position is $f(t) = t^2$ meters after $t$ seconds. How fast is it going <b>exactly</b> at $t = 3$?</p><p>Start with an average: from $t = 3$ to $t = 4$ it moves $16 - 9 = 7$ m.</p>`,
    ask: N("Average speed between t = 3 and t = 3.1? (m/s)", 6.1, R`$(3.1^2 - 9)/0.1 = (9.61 - 9)/0.1 = 6.1$.`, "Change in position ÷ 0.1.", 0.01) },
  { t: R`<p>Shrink the gap further: 3 → 3.01 gives 6.01, 3 → 3.001 gives 6.001… The values approach one number — the <b>derivative</b>, the instantaneous rate of change:</p>$$f'(x) = \lim_{h\to0}\frac{f(x+h) - f(x)}{h}$$<p>Watch the secant line turn into the tangent as you shrink $h$.</p>`, demo: "derivative",
    ask: N("So what is the speed at exactly t = 3?", 6, R`The limit is 6. Indeed, for $f(t) = t^2$, $f'(t) = 2t = 6$.`) },
  { t: R`<p>You don't need limits every time. The <b>power rule</b>: $\frac{d}{dx}x^n = n\,x^{n-1}$. Constants multiply through, and sums are differentiated term by term.</p>`,
    ask: C(R`Derivative of $4x^3 - 5x + 2$?`, ["12x² − 5", "4x² − 5", "12x³ − 5x", "12x² + 2"], 0, R`$4\cdot3x^2 - 5 + 0$.`) },
  { t: R`<p>Where a smooth function has a minimum, its slope is zero. That's how we optimize!</p>`,
    ask: N(R`$f(x) = x^2 - 6x + 10$. At what x is f smallest?`, 3, R`$f'(x) = 2x - 6 = 0 \Rightarrow x = 3$.`, "Set the derivative to 0.") },
  { t: R`<p>A data-science example: you must predict one constant $c$ for values 2, 4, 9, minimizing squared error $L(c) = (2-c)^2 + (4-c)^2 + (9-c)^2$.</p>`,
    ask: N("Which c minimizes L?", 5, R`$L'(c) = -2[(2-c)+(4-c)+(9-c)] = 0 \Rightarrow c = 15/3 = 5$ — the <b>mean</b>!`, "Set L'(c) = 0 and solve.") }
],

"partial-derivatives": [
  { t: R`<p>Real models have many knobs. Profit depends on price $p$ and ad spend $a$: $\;P(p, a) = 3pa - p^2$.</p><p>A <b>partial derivative</b> asks: if I turn <i>one</i> knob and freeze the others, how fast does the output change?</p>`,
    ask: C(R`To compute $\partial P/\partial p$, treat $a$ as…`, ["zero", "a constant", "equal to p"], 1, "Freeze every other variable.") },
  { t: R`<p>$P = 3pa - p^2$.</p>`,
    ask: C(R`What is $\partial P/\partial p$?`, ["3a − 2p", "3p", "3a", "3pa − 2p"], 0, R`$3a$ (from $3pa$, since $a$ is constant) minus $2p$.`) },
  { t: R`<p>Now evaluate at a point.</p>`,
    ask: N(R`$\partial P/\partial a = 3p$. Its value at $p = 4, a = 2$?`, 12, "3 × 4 = 12: one more unit of ad spend adds about 12 profit here.") },
  { t: R`<p>For a regression line $\hat y = wx + b$ and one point $(x, y) = (2, 5)$, the squared error is $L = (2w + b - 5)^2$.</p>`,
    ask: N(R`At $w = 1, b = 0$, compute $\partial L/\partial w = 2(2w + b - 5)\cdot 2$.`, -12, R`$2(2 - 5)\cdot2 = -12$. Negative → increasing $w$ lowers the error.`) }
],

"gradient": [
  { t: R`<p>Collect all partial derivatives into one vector and you get the <b>gradient</b>:</p>$$\nabla f = \left[\frac{\partial f}{\partial x},\ \frac{\partial f}{\partial y}\right]$$`,
    ask: C(R`For $f(x, y) = x^2 + 3y^2$, what is $\nabla f$?`, ["[2x, 6y]", "[x, 3y]", "[2x, 3y²]", "[2, 6]"], 0, "Differentiate with respect to each variable.") },
  { t: R`<p>Evaluate it at a point.</p>`,
    ask: C(R`$\nabla f$ at $(1, 2)$?`, ["[2, 12]", "[1, 6]", "[2, 6]", "[12, 2]"], 0, R`$[2\cdot1,\ 6\cdot2]$.`) },
  { t: R`<p>The gradient has a beautiful meaning: it points in the direction of <b>steepest ascent</b> — straight uphill. Its length tells you how steep.</p>`,
    ask: C("You're standing on a loss surface and want to go down fastest. Walk in direction…", ["∇f", "−∇f", "perpendicular to ∇f"], 1, "The negative gradient points straight downhill.") },
  { t: R`<p>Moving perpendicular to the gradient keeps you at the same height (along a contour line).</p>`,
    ask: N(R`At a minimum of a smooth function, what is the length of the gradient?`, 0, "Flat ground: every partial derivative is 0.") }
],

"gradient-descent": [
  { t: R`<p>You're on a foggy hill and want to reach the valley. You can only feel the slope under your feet. Strategy: take a small step downhill, repeat. That's <b>gradient descent</b>:</p>$$\theta \leftarrow \theta - \eta\,\nabla L(\theta)$$`,
    ask: N(R`$L(\theta) = \theta^2$, start at $\theta = 4$, learning rate $\eta = 0.25$. Where are you after one step?`, 2, R`$L'(4) = 8$; $4 - 0.25\cdot8 = 2$.`, "The derivative of θ² is 2θ.") },
  { t: R`<p>Keep going from 2 with the same rule.</p>`,
    ask: N("After the second step?", 1, R`$2 - 0.25\cdot4 = 1$. Each step halves θ, moving toward the minimum at 0.`) },
  { t: R`<p>The <b>learning rate</b> is the step size. Experiment: try 0.05, then 0.5, then 1.02.</p>`, demo: "gradient",
    ask: C("What happens with a learning rate that's too large?", ["It converges faster, always", "It overshoots and can diverge", "Nothing changes"], 1, "Steps jump over the valley and can grow each time.") },
  { t: R`<p>With $L = \theta^2$ and $\eta = 1$: from $\theta = 4$, the step is $4 - 1\cdot8 = -4$.</p>`,
    ask: C("What happens next?", ["It reaches 0", "It bounces between 4 and −4 forever", "It slowly converges"], 1, "It overshoots by exactly the same amount every time.") },
  { t: R`<p>Real datasets are huge, so instead of the full gradient we estimate it from a small random <b>mini-batch</b> each step (SGD). Noisier, but far faster.</p>`,
    ask: N("A dataset has 50,000 rows and the batch size is 500. How many steps are in one epoch (one pass over the data)?", 100, "50,000 / 500 = 100.") }
],

"chain-rule": [
  { t: R`<p>Functions inside functions: $y = (3x + 1)^2$. Think of it as two gears: $u = 3x + 1$, then $y = u^2$.</p><p>If $x$ turns $u$ 3× as fast, and $u$ turns $y$ $2u$× as fast, then overall:</p>$$\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$$`,
    ask: C(R`$\frac{d}{dx}(3x+1)^2 = ?$`, ["2(3x+1)", "6(3x+1)", "3(3x+1)²", "6x"], 1, R`$2u \cdot 3 = 6(3x+1)$.`) },
  { t: R`<p>Evaluate at a point.</p>`,
    ask: N(R`$y = (3x + 1)^2$. What is $dy/dx$ at $x = 1$?`, 24, "6 × (3 + 1) = 24.") },
  { t: R`<p>The <b>sigmoid</b> squashes any number into (0, 1): $\sigma(z) = 1/(1 + e^{-z})$. Its derivative is neat: $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.</p>`,
    ask: N(R`$\sigma(0) = 0.5$. What is $\sigma'(0)$?`, 0.25, "0.5 × 0.5 = 0.25 — the largest slope the sigmoid ever has.") },
  { t: R`<p>Deep networks multiply one such factor per layer when applying the chain rule backwards (<b>backpropagation</b>).</p>`,
    ask: N("If each of 10 layers contributes a factor of at most 0.25, what's the largest possible product? (scientific notation ok, e.g. 1e-6)", Math.pow(0.25, 10), R`$0.25^{10} \approx 9.5\times10^{-7}$ — the gradient <b>vanishes</b>. That's why ReLU replaced sigmoid in hidden layers.`, null, 1e-7) },
  { t: R`<p><b>Key idea:</b> backpropagation is just the chain rule, applied from the loss back to every weight, reusing intermediate results. PyTorch's <code>loss.backward()</code> does it automatically.</p>` }
],

"jacobian-hessian": [
  { t: R`<p>The gradient is for functions with one output. With several outputs, stack each output's gradient as a row: the <b>Jacobian</b> matrix.</p>`,
    ask: C(R`$\mathbf{f}: \mathbb{R}^3 \to \mathbb{R}^2$ (3 inputs, 2 outputs). Jacobian shape?`, ["2 × 3", "3 × 2", "3 × 3"], 0, "One row per output, one column per input.") },
  { t: R`<p>$\mathbf{f}(x, y) = [x\,y,\; x + y^2]$.</p>`,
    ask: C("Its Jacobian?", [R`$\begin{bmatrix} y & x \\ 1 & 2y \end{bmatrix}$`, R`$\begin{bmatrix} x & y \\ 2y & 1 \end{bmatrix}$`, R`$\begin{bmatrix} y & 1 \\ x & 2y \end{bmatrix}$`], 0, R`Row 1: $[\partial(xy)/\partial x,\ \partial(xy)/\partial y] = [y, x]$. Row 2: $[1, 2y]$.`) },
  { t: R`<p>The <b>Hessian</b> holds second derivatives — it describes <b>curvature</b>. For $f(x, y) = x^2 + xy + 3y^2$:</p>$$H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{bmatrix}$$`,
    ask: N(R`What is $f_{yy}$?`, 6, R`$f_y = x + 6y$, so $f_{yy} = 6$. Full Hessian: $\begin{bmatrix} 2 & 1 \\ 1 & 6\end{bmatrix}$.`) },
  { t: R`<p>At a point where the gradient is zero, the Hessian's eigenvalues tell you what you've found: all positive → minimum, all negative → maximum, mixed → <b>saddle</b>.</p>`,
    ask: C(R`$f(x, y) = x^2 - y^2$ at the origin (Hessian eigenvalues 2 and −2) is…`, ["a minimum", "a maximum", "a saddle point"], 2, "Up along x, down along y — a horse saddle. Neural network losses are full of these.") }
],

"integrals-auc": [
  { t: R`<p>Derivatives measure rates; <b>integrals</b> add things up. The area under $f(x) = x^2$ from 0 to 2 can be approximated with rectangles. Add more rectangles and watch the error shrink.</p>`, demo: "integral",
    ask: N(R`The exact area is $\int_0^2 x^2\,dx = 8/3$. Enter it as a decimal (2 places).`, 2.67, "8 / 3 ≈ 2.667.", null, 0.01) },
  { t: R`<p>The shortcut (Fundamental Theorem of Calculus): find an antiderivative $F$ with $F' = f$, then the area is $F(b) - F(a)$. For $x^n$, $F = x^{n+1}/(n+1)$.</p>`,
    ask: N(R`$\int_0^3 2x\,dx = ?$`, 9, R`$F = x^2$; $9 - 0 = 9$.`) },
  { t: R`<p>In probability, <b>areas are probabilities</b>. A waiting time is uniform between 0 and 10 minutes, so its density is a flat line at 0.1.</p>`,
    ask: N("P(wait between 2 and 5 minutes)?", 0.3, "Area of a rectangle: width 3 × height 0.1 = 0.3.") },
  { t: R`<p><b>ROC AUC</b> is literally an area: under the curve of true-positive rate vs false-positive rate. 1.0 is perfect, 0.5 is coin-flipping.</p>`,
    ask: C("AUC = 0.85 means…", ["85% accuracy", "a random positive scores higher than a random negative 85% of the time", "85% of predictions are positive"], 1, "AUC measures ranking quality, not accuracy.") }
]

});
})();
