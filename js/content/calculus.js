(function () {
const R = String.raw;
COURSE.modules.push({
  id: "calculus",
  title: "Calculus",
  icon: "slope",
  desc: "Derivatives, gradients and optimization, how machine-learning models learn.",
  lessons: [
{
  id: "derivatives",
  title: "Differentiation",
  summary: "The derivative measures how fast a function changes, the slope at a point.",
  tags: ["derivative", "slope", "limit", "power rule", "minimum", "maximum"],
  body: R`
<p>The <b>derivative</b> of $f$ at $x$ is the slope of the tangent line there:</p>
$$f'(x) = \frac{df}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$
<p>It answers: "if I nudge the input a little, how much does the output change?" In machine learning, $f$ is the loss and $x$ is a model weight.</p>
<div data-demo="derivative"></div>

<h2>Rules you need</h2>
<table>
<tr><th>Function</th><th>Derivative</th></tr>
<tr><td>$c$ (constant)</td><td>$0$</td></tr>
<tr><td>$x^n$</td><td>$n\,x^{n-1}$</td></tr>
<tr><td>$e^x$</td><td>$e^x$</td></tr>
<tr><td>$\ln x$</td><td>$1/x$</td></tr>
<tr><td>$c\,f(x)$</td><td>$c\,f'(x)$</td></tr>
<tr><td>$f + g$</td><td>$f' + g'$</td></tr>
<tr><td>$f\,g$ (product)</td><td>$f'g + fg'$</td></tr>
<tr><td>$f/g$ (quotient)</td><td>$(f'g - fg')/g^2$</td></tr>
</table>
<p><b>Example:</b> $f(x) = 3x^4 - 2x^2 + 7x - 5 \;\Rightarrow\; f'(x) = 12x^3 - 4x + 7$.</p>
<p>More quick checks: $f(x)=5x^3-4x+1$ has $f'(x)=\mathbf{15x^2-4}$; $f(x)=e^x$ has $f'(x)=e^x$; a constant has derivative <b>0</b>.</p>

<h2>Reading the sign of $f'$</h2>
<ul>
  <li>$f'(x) > 0$: the function is <b>increasing</b>.</li>
  <li>$f'(x) \lt 0$: the function is <b>decreasing</b>.</li>
  <li>$f'(x) = 0$: a flat spot — candidate for a min, max or plateau.</li>
</ul>

<h2>Finding minima and maxima</h2>
<p>At a smooth minimum or maximum the slope is zero: solve $f'(x) = 0$. The <b>second derivative</b> tells you which one it is:</p>
<ul>
  <li>$f''(x) > 0$ → curving up (convex) → minimum.</li>
  <li>$f''(x) \lt 0$ → curving down → maximum.</li>
</ul>
<p><b>Example:</b> mean squared error for a constant prediction $c$: $L(c) = \frac{1}{n}\sum (y_i - c)^2$. Then $L'(c) = -\frac{2}{n}\sum (y_i - c) = 0 \Rightarrow c = \bar{y}$. The mean is the best constant prediction under squared error!</p>
<p>If $f'(2)=0$ and $f''(2)=6 > 0$, then $x=2$ is a <b>local minimum</b>. If the second derivative were negative, it would be a maximum.</p>

<h2>Why it matters</h2>
<p>Training a model is almost always "nudge the weights so the loss goes down". The derivative (and later the gradient) tells you which way is down and how steep the path is.</p>

<h2>Derivatives in code</h2>
<pre><code>import sympy as sp
x = sp.symbols("x")
f = 3*x**4 - 2*x**2 + 7*x - 5
print(sp.diff(f, x))          # 12*x**3 - 4*x + 7

# numerical derivative (central difference)
g = lambda x: x**3 - 3*x
h = 1e-5
print((g(2 + h) - g(2 - h)) / (2*h))   # ≈ 9 = 3*2**2 - 3</code></pre>`,
  quiz: [
    { q: R`What is the derivative of $f(x) = 5x^3 - 4x + 1$?`, options: ["15x² − 4", "5x² − 4", "15x³ − 4x", "15x² + 1"], answer: 0, explain: R`Power rule: $5 \cdot 3x^2 - 4$.` },
    { q: R`$f'(2) = 0$ and $f''(2) = 6$. At $x = 2$, $f$ has…`, options: ["a maximum", "a minimum", "an inflection point", "no special point"], answer: 1, explain: "Zero slope and positive curvature → local minimum." },
    { q: "What is the derivative of f(x) = 7?", options: ["7", "1", "0", "x"], answer: 2, explain: "The derivative of a constant is 0." },
    { q: "What is the derivative of f(x) = x^5?", options: ["x^4", "5x^4", "5x^5", "x^6/6"], answer: 1, explain: "Power rule: d/dx x^n = n*x^(n-1), so 5x^4." },
    { q: "What is the derivative of f(x) = e^x?", options: ["x*e^(x-1)", "e^x", "ln(x)", "1/x"], answer: 1, explain: "The exponential function e^x is its own derivative." },
    { q: "What is the derivative of f(x) = 3x^2 + 2x?", options: ["6x + 2", "3x + 2", "6x", "x^3 + x^2"], answer: 0, explain: "Differentiate term by term: 3*2x + 2 = 6x + 2." },
    { q: "If f'(x) > 0 on an interval, the function is…", options: ["decreasing", "constant", "increasing", "concave down"], answer: 2, explain: "A positive derivative means the function's output rises as x increases." },
    { q: "At a smooth local maximum, which condition is typical?", options: ["f'(x)=0 and f''(x)>0", "f'(x)=0 and f''(x)<0", "f'(x)>0 and f''(x)=0", "f'(x)<0 and f''(x)>0"], answer: 1, explain: "Zero slope with negative curvature indicates the function curves downward, forming a local maximum." },
    { q: "Using the product rule, the derivative of f(x)*g(x) is…", options: ["f'(x)*g'(x)", "f'(x)*g(x) + f(x)*g'(x)", "f'(x)*g(x) - f(x)*g'(x)", "f(x)*g(x)"], answer: 1, explain: "The product rule is (fg)' = f'g + fg'." },
    { q: "For f(x) = x^2, the central difference (f(2+h)-f(2-h))/(2h) approximates…", options: ["f(2)", "f'(2)", "f''(2)", "the integral of f"], answer: 1, explain: "The central difference formula is a numerical approximation to the derivative at the point." }
  ]
},
{
  id: "partial-derivatives",
  title: "Partial Derivatives",
  summary: "Derivatives of functions with many inputs, one variable at a time.",
  tags: ["partial derivative", "multivariable"],
  body: R`
<p>A model's loss depends on many weights at once, $L(w_1, w_2, \dots, w_n)$. A <b>partial derivative</b> measures the change when only one input moves and all others stay fixed:</p>
$$\frac{\partial f}{\partial x} = \lim_{h \to 0}\frac{f(x + h, y) - f(x, y)}{h}$$

<h2>How to compute</h2>
<p>Treat every other variable as a constant and differentiate as usual.</p>
<p><b>Example:</b> $f(x, y) = x^2y + 3xy^3 - 2y$</p>
$$\frac{\partial f}{\partial x} = 2xy + 3y^3, \qquad \frac{\partial f}{\partial y} = x^2 + 9xy^2 - 2$$
<p>At the point $(1, 2)$: $\partial f/\partial x = 4 + 24 = \mathbf{28}$ and $\partial f/\partial y = 1 + 36 - 2 = \mathbf{35}$.</p>
<p>More drills: for $f=x^3+y^2$, $\partial f/\partial x = 3x^2$; for $f=5xy$, $\partial f/\partial y = 5x$; for $f=x^2+2y^2$ at $(3,1)$, $\partial f/\partial y = 4y = \mathbf{4}$.</p>

<h2>Example: linear regression with one feature</h2>
<p>Loss: $L(w, b) = \frac{1}{n}\sum_{i=1}^{n}(w x_i + b - y_i)^2$.</p>
$$\frac{\partial L}{\partial w} = \frac{2}{n}\sum (w x_i + b - y_i)\,x_i, \qquad \frac{\partial L}{\partial b} = \frac{2}{n}\sum (w x_i + b - y_i)$$
<p>Each partial says how the error changes if we adjust just that one parameter. Setting both to zero gives the least-squares solution.</p>

<h2>Why partials matter</h2>
<p>A model with hundreds of weights needs hundreds of partial derivatives. You never tweak all weights by the same amount; you ask, for each weight separately, "if I move only you, does the loss go up or down?"</p>

<h2>Higher-order partials</h2>
<p>You can differentiate again: $\frac{\partial^2 f}{\partial x^2}$, $\frac{\partial^2 f}{\partial x\,\partial y}$, … For smooth functions the order of mixed partials does not matter: $f_{xy} = f_{yx}$. These second derivatives make up the Hessian matrix (later lesson).</p>

<pre><code>import sympy as sp
x, y = sp.symbols("x y")
f = x**2*y + 3*x*y**3 - 2*y
fx, fy = sp.diff(f, x), sp.diff(f, y)
print(fx, "|", fy)
print(fx.subs({x: 1, y: 2}), fy.subs({x: 1, y: 2}))   # 28 35</code></pre>`,
  quiz: [
    { q: R`For $f(x, y) = 4x^2 y^3$, what is $\partial f/\partial y$?`, options: ["8xy³", "12x²y²", "12x²y³", "4x²"], answer: 1, explain: R`Treat $4x^2$ as a constant: $4x^2 \cdot 3y^2$.` },
    { q: "When computing ∂f/∂x, the other variables are treated as…", options: ["zero", "constants", "equal to x", "removed from f"], answer: 1, explain: "That is the definition of a partial derivative." },
    { q: "For f(x,y) = x^3 + y^2, what is ∂f/∂x?", options: ["3x^2", "2y", "3x^2 + 2y", "x^2"], answer: 0, explain: "Treat y as constant; derivative of x^3 is 3x^2 and y^2 becomes 0." },
    { q: "For f(x,y) = 5xy, what is ∂f/∂y?", options: ["5y", "5x", "5", "xy"], answer: 1, explain: "Treat x as constant: derivative of 5x*y with respect to y is 5x." },
    { q: "For f(x,y) = x^2y + 3y, what is ∂f/∂y?", options: ["2xy", "x^2 + 3", "x^2", "3y"], answer: 1, explain: "Differentiate with respect to y: x^2*y gives x^2, and 3y gives 3." },
    { q: "If f(x,y) = sin(x) + y^4, what is ∂f/∂x?", options: ["cos(x)", "sin(x)", "4y^3", "cos(x) + 4y^3"], answer: 0, explain: "y^4 is constant with respect to x, and derivative of sin(x) is cos(x)." },
    { q: "How many first-order partial derivatives does f(x,y,z) have?", options: ["1", "2", "3", "9"], answer: 2, explain: "One partial derivative per input variable: ∂f/∂x, ∂f/∂y, ∂f/∂z." },
    { q: "For smooth functions, the mixed partials f_xy and f_yx are usually…", options: ["opposites", "equal", "zero", "undefined"], answer: 1, explain: "By Clairaut's theorem, mixed partial derivatives are equal when they are continuous." },
    { q: "In the loss L(w,b), ∂L/∂w tells you…", options: ["the total loss", "how L changes when only w changes", "how b changes when w changes", "the average of w"], answer: 1, explain: "A partial derivative measures sensitivity to one variable while holding others fixed." },
    { q: "For f(x,y)=x^2+2y^2, what is ∂f/∂y at (3,1)?", options: ["2", "4", "6", "10"], answer: 1, explain: "∂f/∂y = 4y; at y=1 this is 4." }
  ]
},
{
  id: "gradient",
  title: "The Gradient",
  summary: "All partial derivatives in one vector, it points uphill.",
  tags: ["gradient", "nabla", "steepest ascent", "directional derivative"],
  body: R`
<p>The <b>gradient</b> of $f(x_1, \dots, x_n)$ collects every partial derivative into a vector:</p>
$$\nabla f = \begin{bmatrix} \dfrac{\partial f}{\partial x_1} \\ \vdots \\ \dfrac{\partial f}{\partial x_n} \end{bmatrix}$$

<h2>Key properties</h2>
<ul>
  <li>$\nabla f$ points in the direction of <b>steepest increase</b> of $f$.</li>
  <li>$-\nabla f$ points in the direction of steepest decrease, the direction an optimizer moves.</li>
  <li>$\|\nabla f\|$ is how steep it is.</li>
  <li>At a minimum, maximum or saddle point, $\nabla f = \mathbf{0}$.</li>
  <li>The gradient is perpendicular to the contour lines (level curves) of $f$.</li>
</ul>

<h2>Example</h2>
<p>$f(x, y) = x^2 + 3y^2$ (a bowl). $\;\nabla f = [2x,\; 6y]$.</p>
<p>At $(2, 1)$: $\nabla f = [4, 6]$. Moving in direction $[-4, -6]$ reduces $f$ fastest. At $(0, 0)$ the gradient is zero, the bottom of the bowl. The magnitude $\|\nabla f\| = \sqrt{4^2+6^2} \approx \mathbf{7.2}$ says how steep that uphill is.</p>
<p>For $f=x^2+y^2$, $\nabla f=[2x,2y]$. For $f=3x+2y$, $\nabla f=[\mathbf{3},\,\mathbf{2}]$ everywhere.</p>

<h2>Directional derivative</h2>
<p>The rate of change in a unit direction $\mathbf{u}$ is a dot product:</p>
$$D_\mathbf{u}f = \nabla f \cdot \mathbf{u} = \|\nabla f\|\cos\theta$$
<p>It is largest when $\mathbf{u}$ points along $\nabla f$ ($\theta = 0$), which is why the gradient is the steepest direction.</p>

<h2>Gradient of a vector expression</h2>
<p>For linear regression in matrix form, $L(\mathbf{w}) = \frac{1}{n}\|X\mathbf{w} - \mathbf{y}\|^2$, the gradient is</p>
$$\nabla_\mathbf{w} L = \frac{2}{n}X^T(X\mathbf{w} - \mathbf{y})$$
<p>Setting it to zero recovers the normal equations from the linear-systems lesson.</p>

<h2>Why it matters</h2>
<p>Gradient descent (next lesson) is just: take a step along $-\nabla L$, repeat. Every modern training loop is that idea with better step-size tricks.</p>

<pre><code>import numpy as np
def f(v): return v[0]**2 + 3*v[1]**2
def grad(v): return np.array([2*v[0], 6*v[1]])

def numerical_grad(f, v, h=1e-6):
    g = np.zeros_like(v, dtype=float)
    for i in range(len(v)):
        e = np.zeros_like(v, dtype=float); e[i] = h
        g[i] = (f(v + e) - f(v - e)) / (2*h)
    return g

v = np.array([2.0, 1.0])
print(grad(v), numerical_grad(f, v))   # [4. 6.] both, "gradient checking"</code></pre>`,
  quiz: [
    { q: R`What is $\nabla f$ for $f(x,y) = x^2 y + y$ at $(1, 3)$?`, options: ["[6, 2]", "[2, 6]", "[6, 1]", "[3, 2]"], answer: 0, explain: R`$\partial_x = 2xy = 6$, $\partial_y = x^2 + 1 = 2$.` },
    { q: "To decrease a loss function as fast as possible, step in the direction of…", options: ["the gradient", "the negative gradient", "any axis", "the Hessian"], answer: 1, explain: "The gradient points uphill; its negative points downhill." },
    { q: "The gradient of a scalar function is a…", options: ["scalar", "vector of partial derivatives", "matrix of second derivatives", "single random number"], answer: 1, explain: "The gradient collects all first-order partial derivatives into a vector." },
    { q: "For f(x,y)=x^2+y^2, what is ∇f?", options: ["[2x, 2y]", "[x, y]", "[2x, y^2]", "[x^2, y^2]"], answer: 0, explain: "∂f/∂x = 2x and ∂f/∂y = 2y, so ∇f = [2x, 2y]." },
    { q: "At a local minimum of a smooth function, the gradient is…", options: ["pointing up", "pointing down", "the zero vector", "undefined"], answer: 2, explain: "At smooth optima the slope in every direction is zero, so ∇f = 0." },
    { q: "The directional derivative in unit direction u is computed as…", options: ["∇f × u", "∇f · u", "||u|| / ||∇f||", "∇f + u"], answer: 1, explain: "The directional derivative is the dot product of the gradient with the unit direction vector." },
    { q: "If ∇f at a point is [3,4], its magnitude is…", options: ["5", "7", "12", "25"], answer: 0, explain: "||∇f|| = sqrt(3^2 + 4^2) = 5." },
    { q: "The gradient is perpendicular to…", options: ["the x-axis only", "contour/level curves of f", "the direction of steepest ascent", "the negative gradient"], answer: 1, explain: "A key property: ∇f is orthogonal to level curves where f is constant." },
    { q: "Which direction gives the steepest increase of f?", options: ["-∇f", "∇f", "any unit vector", "a tangent to the contour"], answer: 1, explain: "The directional derivative is maximized when u points in the same direction as ∇f." },
    { q: "If f(x,y)=3x+2y, the gradient is…", options: ["[3, 2]", "[3x, 2y]", "[2, 3]", "[x, y]"], answer: 0, explain: "Partial derivatives of a linear function are constants: ∂f/∂x=3, ∂f/∂y=2." }
  ]
},
{
  id: "gradient-descent",
  title: "Gradient Descent",
  summary: "The algorithm that trains almost every machine-learning model.",
  tags: ["gradient descent", "learning rate", "sgd", "mini-batch", "optimization", "adam", "momentum", "convex"],
  body: R`
<p>Most models are trained by minimizing a loss $L(\boldsymbol{\theta})$. When there is no closed-form solution, we walk downhill step by step:</p>
$$\boldsymbol{\theta}_{t+1} = \boldsymbol{\theta}_t - \eta\,\nabla L(\boldsymbol{\theta}_t)$$
<p>$\eta$ is the <b>learning rate</b> (step size).</p>
<div data-demo="gradient"></div>

<h2>Choosing the learning rate</h2>
<ul>
  <li><b>Too small</b>: very slow progress.</li>
  <li><b>Too large</b>: overshoots the minimum, oscillates, or diverges. (Try values near 1 in the demo above.)</li>
  <li>In practice: try a range on a log scale (0.1, 0.01, 0.001…), or use a schedule that decays the rate over time.</li>
</ul>

<h2>Batch, stochastic and mini-batch</h2>
<table>
<tr><th>Variant</th><th>Gradient computed on</th><th>Trade-off</th></tr>
<tr><td>Batch GD</td><td>the whole dataset</td><td>accurate but slow per step</td></tr>
<tr><td>Stochastic GD (SGD)</td><td>one random sample</td><td>fast, noisy steps</td></tr>
<tr><td>Mini-batch GD</td><td>a batch of e.g. 32–512 samples</td><td>the standard choice; uses GPUs well</td></tr>
</table>

<h2>Improvements</h2>
<ul>
  <li><b>Momentum</b>: keep a running average of past gradients to roll through small bumps and dampen zig-zagging.</li>
  <li><b>Adaptive methods</b> (AdaGrad, RMSProp, <b>Adam</b>): a separate, automatically scaled learning rate per parameter. Adam is the common default in deep learning.</li>
  <li><b>Feature scaling</b>: standardized features make the loss surface rounder, so GD converges much faster.</li>
</ul>

<h2>Convexity</h2>
<p>For a <b>convex</b> loss (bowl-shaped, like linear or logistic regression), any local minimum is the global minimum, so gradient descent with a suitable step size finds it. Neural-network losses are non-convex, with many local minima and saddle points, yet in high dimensions SGD usually finds good solutions.</p>

<h2>From scratch: linear regression</h2>
<pre><code>import numpy as np
rng = np.random.default_rng(0)
X = rng.normal(size=(200, 2))
y = X @ np.array([3.0, -2.0]) + 1.0 + rng.normal(0, 0.3, 200)

w, b, lr = np.zeros(2), 0.0, 0.1
for epoch in range(200):
    err = X @ w + b - y                 # predictions minus targets
    grad_w = 2 * X.T @ err / len(y)     # ∂L/∂w
    grad_b = 2 * err.mean()             # ∂L/∂b
    w -= lr * grad_w
    b -= lr * grad_b
print(w, b)     # close to [3, -2] and 1</code></pre>`,
  quiz: [
    { q: "During training, the loss jumps around and grows larger each epoch. The most likely fix is to…", options: ["increase the learning rate", "decrease the learning rate", "add more features", "remove the bias"], answer: 1, explain: "Growing, oscillating loss is the classic sign of a too-large step size." },
    { q: R`With $\theta = 4$, $\nabla L(\theta) = 2$ and $\eta = 0.5$, what is the next $\theta$?`, options: ["3", "5", "4.5", "2"], answer: 0, explain: R`$4 - 0.5 \times 2 = 3$.` },
    { q: "In gradient descent, the learning rate η controls…", options: ["the number of features", "the step size of each update", "the dataset size", "the number of classes"], answer: 1, explain: "η scales the gradient, determining how far each parameter update moves." },
    { q: "If η is too small, gradient descent will usually…", options: ["diverge", "converge very slowly", "jump over the minimum immediately", "increase the loss faster"], answer: 1, explain: "Tiny steps make progress but require many iterations to reach the minimum." },
    { q: "Batch gradient descent computes the gradient using…", options: ["one random sample", "a mini-batch of 32 samples", "the entire dataset", "no data"], answer: 2, explain: "Batch GD uses all training examples for each update, giving an accurate but sometimes expensive gradient." },
    { q: "Stochastic gradient descent (SGD) updates parameters using…", options: ["the full dataset each step", "one sample (or very few) per step", "only the validation set", "the Hessian inverse"], answer: 1, explain: "SGD uses a single random sample per update, making it fast but noisy." },
    { q: "Mini-batch gradient descent is popular because it…", options: ["never needs a learning rate", "balances noisy updates and computational efficiency", "guarantees a global minimum for neural networks", "uses no gradients"], answer: 1, explain: "Mini-batches give a practical trade-off: less noise than SGD, faster than full-batch, and GPU-friendly." },
    { q: "Momentum helps gradient descent by…", options: ["removing the need for gradients", "accumulating past gradient direction to smooth updates", "increasing the loss", "setting η to 0"], answer: 1, explain: "Momentum keeps a velocity term, reducing zig-zagging and helping move through small bumps." },
    { q: "For a convex loss, gradient descent with a suitable learning rate will…", options: ["always get stuck in a bad local minimum", "find the global minimum", "not move", "require a neural network"], answer: 1, explain: "In convex problems, any local minimum is global, so properly tuned GD converges to it." },
    { q: "Feature scaling before gradient descent is helpful because it…", options: ["makes features categorical", "can make the loss surface more round and easier to optimize", "removes the need for labels", "increases the number of parameters"], answer: 1, explain: "Standardized features prevent elongated loss contours that cause slow zig-zagging." }
  ]
},
{
  id: "chain-rule",
  title: "The Chain Rule & Backpropagation",
  summary: "Differentiating functions inside functions, the engine of neural-network training.",
  tags: ["chain rule", "backpropagation", "sigmoid", "neural network", "composition"],
  body: R`
<p>If $y = f(g(x))$, the derivative is the product of the derivatives along the chain:</p>
$$\frac{dy}{dx} = f'(g(x))\cdot g'(x) \qquad\text{or}\qquad \frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}\;\;\text{with } u = g(x)$$

<h2>Examples</h2>
<ul>
  <li>$y = (3x + 1)^5$: $\;u = 3x + 1$, so $y' = 5u^4 \cdot 3 = 15(3x+1)^4$.</li>
  <li>$y = e^{-x^2}$: $\;y' = e^{-x^2}\cdot(-2x)$.</li>
  <li>$y = \ln(1 + e^{x})$ (softplus): $\;y' = \dfrac{e^x}{1 + e^x} = \sigma(x)$.</li>
</ul>

<h2>The sigmoid</h2>
$$\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \sigma'(z) = \sigma(z)\,(1 - \sigma(z))$$
<p>This neat derivative is one reason the sigmoid is used in logistic regression.</p>

<h2>Multivariable chain rule</h2>
<p>If $z$ depends on $x$ through several paths, add the contributions of each path:</p>
$$\frac{\partial z}{\partial x} = \sum_k \frac{\partial z}{\partial u_k}\frac{\partial u_k}{\partial x}$$

<h2>Backpropagation</h2>
<p>A neural network is a long chain: input → linear → activation → linear → … → loss. To get the gradient of the loss with respect to every weight, apply the chain rule from the loss <b>backwards</b>, reusing intermediate results. For one neuron with logistic loss:</p>
$$z = \mathbf{w}\cdot\mathbf{x} + b,\quad \hat{y} = \sigma(z),\quad L = -[y\ln\hat{y} + (1-y)\ln(1-\hat{y})]$$
$$\frac{\partial L}{\partial \mathbf{w}} = \frac{\partial L}{\partial \hat{y}}\cdot\frac{\partial \hat{y}}{\partial z}\cdot\frac{\partial z}{\partial \mathbf{w}} = (\hat{y} - y)\,\mathbf{x}$$
<p>Everything cancels into a remarkably simple formula: (prediction − truth) × input.</p>

<div class="box"><p><b>Vanishing gradients:</b> $\sigma'(z) \le 0.25$. Multiplying many such small factors through deep layers makes gradients tiny, so early layers barely learn. This is why ReLU ($\max(0, z)$, derivative 1 for $z > 0$) became the default activation.</p></div>

<pre><code>import torch
x = torch.tensor([1.0, 2.0])
w = torch.tensor([0.5, -0.3], requires_grad=True)
b = torch.tensor(0.1, requires_grad=True)
y = torch.tensor(1.0)

y_hat = torch.sigmoid(w @ x + b)
loss = -(y*torch.log(y_hat) + (1-y)*torch.log(1-y_hat))
loss.backward()                       # automatic chain rule
print(w.grad, (y_hat - y).detach() * x)   # identical</code></pre>

<p>The same calculation by hand with NumPy, one chain-rule link at a time. This version also runs in the browser:</p>

<pre><code>import numpy as np
x = np.array([1.0, 2.0])
w = np.array([0.5, -0.3])
b, y = 0.1, 1.0

z = w @ x + b                     # forward: linear step
y_hat = 1 / (1 + np.exp(-z))      # forward: sigmoid
dloss_dyhat = -(y / y_hat) + (1 - y) / (1 - y_hat)
dyhat_dz = y_hat * (1 - y_hat)    # sigmoid'(z)
dz_dw = x
grad_w = dloss_dyhat * dyhat_dz * dz_dw   # chain rule: multiply the links
print(grad_w, (y_hat - y) * x)            # identical</code></pre>`,
  quiz: [
    { q: R`What is the derivative of $(2x^2 + 1)^3$?`, options: ["3(2x²+1)²", "12x(2x²+1)²", "6x(2x²+1)²", "(4x)³"], answer: 1, explain: R`$3(2x^2+1)^2 \cdot 4x = 12x(2x^2+1)^2$.` },
    { q: "Backpropagation is essentially…", options: ["random search over weights", "the chain rule applied backwards through the network", "solving the normal equations", "a type of regularization"], answer: 1, explain: "It computes all gradients efficiently by reusing chain-rule products from the output back to the input." },
    { q: "If y = (5x - 2)^4, what is dy/dx?", options: ["4(5x-2)^3", "20(5x-2)^3", "5(5x-2)^4", "(5x-2)^3"], answer: 1, explain: "Chain rule: 4(5x-2)^3 * 5 = 20(5x-2)^3." },
    { q: "If y = e^(3x), what is dy/dx?", options: ["e^(3x)", "3e^(3x)", "3xe^(3x-1)", "e^3"], answer: 1, explain: "Derivative of e^u is e^u*u', with u=3x and u'=3." },
    { q: "The chain rule is needed when differentiating…", options: ["a sum of terms only", "a composition of functions", "a constant", "a single variable x"], answer: 1, explain: "Compositions f(g(x)) require multiplying the outer derivative by the inner derivative." },
    { q: "For σ(z)=1/(1+e^(-z)), the derivative σ'(z) is…", options: ["σ(z)(1-σ(z))", "σ(z)+1", "1-σ(z)^2", "e^(-z)"], answer: 0, explain: "The sigmoid has the compact derivative σ(z)(1-σ(z))." },
    { q: "In backpropagation, gradients flow from…", options: ["input to output only", "loss backward through layers to parameters", "random weights to data", "output to dataset labels only"], answer: 1, explain: "Backprop computes derivatives by applying the chain rule from the loss back toward earlier parameters." },
    { q: "Why can deep sigmoid networks suffer from vanishing gradients?", options: ["Sigmoid derivative is always 1", "Sigmoid derivative is at most 0.25, so repeated multiplication shrinks gradients", "Sigmoid outputs are negative", "Chain rule does not apply to sigmoid"], answer: 1, explain: "Multiplying many factors <= 0.25 across layers makes early gradients very small." },
    { q: "ReLU(z)=max(0,z) has derivative for z>0 equal to…", options: ["0", "1", "z", "0.5"], answer: 1, explain: "For positive z, ReLU is identity, so its derivative is 1." },
    { q: "If y = ln(3x^2 + 1), dy/dx is…", options: ["1/(3x^2+1)", "6x/(3x^2+1)", "3x/(3x^2+1)", "6x"], answer: 1, explain: "d/dx ln(u)=u'/u. Here u=3x^2+1 and u'=6x." }
  ]
},
{
  id: "jacobian-hessian",
  title: "Jacobian & Hessian Matrices",
  summary: "First derivatives of vector functions, and second derivatives that describe curvature.",
  tags: ["jacobian", "hessian", "curvature", "newton", "saddle point", "convex"],
  body: R`
<h2>The Jacobian</h2>
<p>For a function with several outputs, $\mathbf{f}: \mathbb{R}^n \to \mathbb{R}^m$, the <b>Jacobian</b> is the $m \times n$ matrix of all first partial derivatives:</p>
$$J = \begin{bmatrix} \dfrac{\partial f_1}{\partial x_1} & \cdots & \dfrac{\partial f_1}{\partial x_n} \\ \vdots & \ddots & \vdots \\ \dfrac{\partial f_m}{\partial x_1} & \cdots & \dfrac{\partial f_m}{\partial x_n} \end{bmatrix}$$
<p>Row $i$ is the gradient of output $i$. The Jacobian is the best linear approximation of $\mathbf{f}$ near a point: $\mathbf{f}(\mathbf{x} + \boldsymbol{\delta}) \approx \mathbf{f}(\mathbf{x}) + J\boldsymbol{\delta}$.</p>
<p><b>Example:</b> $\mathbf{f}(x, y) = [x^2y,\; 5x + \sin y]$</p>
$$J = \begin{bmatrix} 2xy & x^2 \\ 5 & \cos y \end{bmatrix}$$
<p>In backpropagation, each layer passes gradients backward by multiplying with its Jacobian; for a linear layer $\mathbf{z} = W\mathbf{x}$, the Jacobian is simply $W$.</p>

<h2>The Hessian</h2>
<p>For a scalar function $f: \mathbb{R}^n \to \mathbb{R}$, the <b>Hessian</b> is the $n\times n$ matrix of second partial derivatives:</p>
$$H = \begin{bmatrix} \dfrac{\partial^2 f}{\partial x_1^2} & \cdots & \dfrac{\partial^2 f}{\partial x_1\partial x_n} \\ \vdots & \ddots & \vdots \\ \dfrac{\partial^2 f}{\partial x_n\partial x_1} & \cdots & \dfrac{\partial^2 f}{\partial x_n^2} \end{bmatrix}$$
<p>It is symmetric and describes the <b>curvature</b> of $f$.</p>
<p><b>Example:</b> $f(x, y) = x^2 + xy + 3y^2$</p>
$$\nabla f = \begin{bmatrix} 2x + y \\ x + 6y \end{bmatrix}, \qquad H = \begin{bmatrix} 2 & 1 \\ 1 & 6 \end{bmatrix}$$

<h2>Classifying critical points</h2>
<p>Where $\nabla f = \mathbf{0}$, look at the eigenvalues of $H$:</p>
<ul>
  <li>All positive (positive definite) → <b>local minimum</b>.</li>
  <li>All negative → <b>local maximum</b>.</li>
  <li>Mixed signs → <b>saddle point</b> (very common in neural-network losses).</li>
</ul>
<p>A function whose Hessian is positive semi-definite everywhere is <b>convex</b>.</p>

<h2>Newton's method</h2>
<p>Uses curvature to take smarter steps than gradient descent:</p>
$$\boldsymbol{\theta}_{t+1} = \boldsymbol{\theta}_t - H^{-1}\nabla f(\boldsymbol{\theta}_t)$$
<p>It converges in very few steps near the minimum, but forming and inverting an $n\times n$ Hessian is too expensive for models with millions of parameters. Quasi-Newton methods such as L-BFGS approximate it, and are used e.g. by scikit-learn's logistic regression.</p>

<pre><code>import sympy as sp
import numpy as np
x, y = sp.symbols("x y")
f = x**2 + x*y + 3*y**2
H = sp.hessian(f, (x, y))
print(H)                                         # Matrix([[2, 1], [1, 6]])
print(np.linalg.eigvalsh(np.array(H, dtype=float)))  # both positive → minimum

F = sp.Matrix([x**2*y, 5*x + sp.sin(y)])
print(F.jacobian([x, y]))</code></pre>`,
  quiz: [
    { q: R`A function $\mathbf{f}: \mathbb{R}^3 \to \mathbb{R}^2$ has a Jacobian of shape…`, options: ["3×2", "2×3", "3×3", "2×2"], answer: 1, explain: "Rows = outputs (2), columns = inputs (3)." },
    { q: "At a critical point, the Hessian has eigenvalues 4 and −1. The point is…", options: ["a minimum", "a maximum", "a saddle point", "not a critical point"], answer: 2, explain: "Mixed signs: curving up in one direction and down in another." },
    { q: "The Jacobian is a matrix of…", options: ["second derivatives of a scalar function", "first partial derivatives of a vector-valued function", "eigenvalues only", "integrals"], answer: 1, explain: "Each entry J_ij is ∂f_i/∂x_j, the first derivative of output i with respect to input j." },
    { q: "A function f: R^4 -> R^3 has a Jacobian of shape…", options: ["4x3", "3x4", "4x4", "3x3"], answer: 1, explain: "Jacobian shape is outputs × inputs = 3 × 4." },
    { q: "The Hessian of a scalar function f: R^n -> R is…", options: ["n×1", "1×n", "n×n", "2n×2n"], answer: 2, explain: "It contains second partial derivatives for every pair of the n input variables." },
    { q: "For a smooth function, the Hessian is usually…", options: ["symmetric", "diagonal only", "always zero", "non-square"], answer: 0, explain: "When mixed second partials are continuous, f_xy=f_yx and the Hessian is symmetric." },
    { q: "If the Hessian at a critical point has all positive eigenvalues, the point is a…", options: ["local maximum", "saddle point", "local minimum", "point of discontinuity"], answer: 2, explain: "Positive definite curvature in every direction indicates a local minimum." },
    { q: "If the Hessian at a critical point has all negative eigenvalues, the point is a…", options: ["local minimum", "local maximum", "saddle point", "global minimum always"], answer: 1, explain: "Negative definite curvature means the function curves down in every direction: a local maximum." },
    { q: "A saddle point has a Hessian with…", options: ["all zero eigenvalues", "eigenvalues of mixed signs", "only positive eigenvalues", "no eigenvalues"], answer: 1, explain: "Mixed signs mean the function curves up in some directions and down in others." },
    { q: "Newton's method uses H^(-1)∇f. Why is it expensive in deep learning?", options: ["Gradients are unavailable", "The Hessian is huge and costly to invert for many parameters", "It only works for 1D functions", "It needs no derivatives"], answer: 1, explain: "With millions of parameters, forming and inverting an n×n Hessian is computationally impractical." }
  ]
},
{
  id: "integrals-auc",
  title: "Integrals & Area Under the Curve",
  summary: "Accumulating quantities: probabilities, expectations and the ROC AUC.",
  tags: ["integral", "area under curve", "auc", "roc", "riemann", "expectation"],
  body: R`
<p>The <b>definite integral</b> $\int_a^b f(x)\,dx$ is the (signed) area between $f$ and the x-axis from $a$ to $b$. It is the limit of sums of thin rectangles:</p>
$$\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\,\Delta x$$
<div data-demo="integral"></div>

<h2>The Fundamental Theorem of Calculus</h2>
<p>Integration undoes differentiation. If $F'(x) = f(x)$, then</p>
$$\int_a^b f(x)\,dx = F(b) - F(a)$$
<p>Example: $\int_0^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}$. Basic antiderivatives: $\int x^n dx = \frac{x^{n+1}}{n+1} + C$ (for $n \ne -1$), $\int e^x dx = e^x + C$, $\int \frac{1}{x}dx = \ln|x| + C$.</p>

<h2>Integrals in probability</h2>
<ul>
  <li>A density must integrate to 1: $\int_{-\infty}^{\infty} f(x)\,dx = 1$.</li>
  <li>Probabilities are areas: $P(a \le X \le b) = \int_a^b f(x)\,dx$.</li>
  <li>The CDF is the integral of the PDF: $F(x) = \int_{-\infty}^{x} f(t)\,dt$.</li>
  <li>Expectation: $E[X] = \int x\,f(x)\,dx$.</li>
</ul>
<p>Example: for the exponential density $f(x) = \lambda e^{-\lambda x}$, $P(X \le t) = \int_0^t \lambda e^{-\lambda x}dx = 1 - e^{-\lambda t}$.</p>

<h2>ROC curve and AUC</h2>
<p>For a binary classifier, the <b>ROC curve</b> plots the true-positive rate against the false-positive rate as the decision threshold moves from high to low. The <b>AUC</b> is the area under that curve:</p>
<ul>
  <li>AUC = 1.0: perfect ranking. AUC = 0.5: random guessing.</li>
  <li>Interpretation: the probability that a randomly chosen positive example gets a higher score than a randomly chosen negative one.</li>
  <li>Computed numerically with the <b>trapezoidal rule</b>, adding up trapezoids between consecutive ROC points.</li>
</ul>

<pre><code>import numpy as np
from scipy import integrate
from sklearn.metrics import roc_auc_score, roc_curve, auc

print(integrate.quad(lambda x: x**2, 0, 2))      # (2.6667, error)

y_true  = np.array([0, 0, 1, 1, 0, 1, 1, 0])
y_score = np.array([.1, .4, .35, .8, .2, .9, .6, .5])
fpr, tpr, _ = roc_curve(y_true, y_score)
print(auc(fpr, tpr), roc_auc_score(y_true, y_score))   # same value
print(np.trapezoid(tpr, fpr))                           # trapezoidal rule by hand</code></pre>`,
  quiz: [
    { q: R`Compute $\int_0^3 2x\,dx$.`, options: ["6", "9", "3", "18"], answer: 1, explain: R`$[x^2]_0^3 = 9$.` },
    { q: "A classifier has ROC AUC = 0.5. This means…", options: ["it is 50% accurate", "it ranks no better than random", "it is perfect", "half the data is positive"], answer: 1, explain: "AUC 0.5 = a random positive is ranked above a random negative only half the time." },
    { q: "What is ∫_0^1 3 dx?", options: ["1", "3", "0", "9"], answer: 1, explain: "Integral of constant 3 over length 1 is 3*1 = 3." },
    { q: "What is the antiderivative of x^3?", options: ["3x^2", "x^4/4 + C", "x^3/3 + C", "4x^4 + C"], answer: 1, explain: "Power rule for integrals: ∫x^n dx = x^(n+1)/(n+1)+C, so x^4/4+C." },
    { q: "If F'(x)=f(x), then ∫_a^b f(x)dx equals…", options: ["F(a)-F(b)", "F(b)-F(a)", "f(b)-f(a)", "F(b)+F(a)"], answer: 1, explain: "The Fundamental Theorem of Calculus gives the definite integral as F(b)-F(a)." },
    { q: "A valid probability density function over all real numbers must satisfy…", options: ["f(x) <= 1 everywhere", "∫_{-∞}^{∞} f(x)dx = 1", "f(x) is constant", "∫ f(x)dx = 0"], answer: 1, explain: "Total probability over the whole space must be 1." },
    { q: "P(a <= X <= b) for a continuous variable with density f is…", options: ["f(b)-f(a)", "∫_a^b f(x)dx", "(a+b)/2", "F(a)+F(b)"], answer: 1, explain: "Probability is the area under the density curve between a and b." },
    { q: "ROC AUC = 1.0 means…", options: ["random guessing", "perfect ranking of positives above negatives", "50% accuracy", "all predictions are 0"], answer: 1, explain: "AUC 1.0 means the classifier ranks every positive higher than every negative." },
    { q: "The trapezoidal rule is used to…", options: ["compute exact symbolic derivatives", "approximate an integral/area numerically", "train neural networks", "normalize data"], answer: 1, explain: "It approximates area by summing trapezoids under consecutive points." },
    { q: "In ROC analysis, as you lower the classification threshold, typically…", options: ["TPR and FPR can increase", "TPR decreases only", "FPR becomes negative", "AUC changes"], answer: 0, explain: "A lower threshold classifies more items as positive, so both true and false positive rates tend to increase." }
  ]
}
  ]
});
})();
