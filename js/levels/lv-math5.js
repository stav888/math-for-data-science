// Beginner -> Expert: calculus and logs (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("derivatives", {
  b: { h: "How fast something changes", t: R`
    <p>The <b>derivative</b> tells the rate of change: the slope of a curve at one point. A car's distance has a derivative: its speed.</p>
    <p>For $f(x)=x^2$, the derivative is $2x$. At $x=3$ the curve climbs at slope $6$.</p>`,
    q: N("f(x) = x². What is the slope at x = 3?", 6, "f′(x) = 2x, so f′(3) = 6.", "Use 2x.") },
  a: { h: "Rules you will use all the time", t: R`
    <ul><li>Power: $(x^n)'=nx^{n-1}$.</li><li>Constant multiple: $(cf)'=cf'$.</li><li>Sum: $(f+g)'=f'+g'$.</li><li>Product: $(fg)'=f'g+fg'$.</li><li>$(e^x)'=e^x$, $(\ln x)'=1/x$.</li></ul>
    <p>Example: $f(x)=3x^2+5x$ gives $f'(x)=6x+5$.</p>
    <p><b>Finding minima:</b> where $f'(x)=0$ the curve is flat, a candidate for a top or a bottom. The second derivative tells which: positive means bowl-shaped (minimum).</p>`,
    q: N("f(x) = 3x² + 5x. What is f′(2)?", 17, "f′(x) = 6x + 5, so 12 + 5 = 17.", "Differentiate each term.") },
  e: { h: "Limits, linear approximation and automatic differentiation", t: R`
    <p><b>Definition:</b> $f'(x)=\lim_{h\to0}\dfrac{f(x+h)-f(x)}h$. The derivative gives the best straight-line approximation: $f(x+h)\approx f(x)+f'(x)h$. Optimisation, Newton's method and error propagation all use this.</p>
    <p><b>Three ways to get derivatives:</b> by hand (exact), numerically (finite differences: simple but noisy, step size trade-off), and <b>automatic differentiation</b>, which applies the chain rule to the computation graph exactly and is what PyTorch and JAX do.</p>
    <p><b>Not every function has one:</b> $|x|$ has a corner at 0. ReLU activations are not differentiable at 0 either; frameworks pick a sub-gradient.</p>`,
    q: C("Which method does PyTorch autograd use?", ["Finite differences", "Automatic differentiation via the chain rule", "Symbolic algebra only", "Random guesses"], 1, "It records operations and applies the chain rule backwards.") }
});

LV("partial-derivatives", {
  b: { h: "Change one input at a time", t: R`
    <p>When a function has several inputs, like $f(x,y)=x^2+3y$, a <b>partial derivative</b> asks how much $f$ changes when you nudge just one input and freeze the others.</p>
    <p>$\partial f/\partial x=2x$ (treat $y$ as a constant) and $\partial f/\partial y=3$.</p>`,
    q: N("f(x, y) = x² + 3y. What is ∂f/∂y?", 3, "The x² term is constant in y; 3y gives 3.", "Treat x as a constant.") },
  a: { h: "Computing and interpreting", t: R`
    <p>Rule: pretend every other variable is a number and differentiate normally. For $f(x,y)=x^2y+y^3$: $f_x=2xy$, $f_y=x^2+3y^2$.</p>
    <p>Meaning: $f_x$ is the slope when you walk straight along the $x$ direction. In a model, $\partial\text{loss}/\partial w_j$ says how the loss changes if weight $w_j$ moves slightly.</p>
    <p>Mixed partials commute for smooth functions: $f_{xy}=f_{yx}$.</p>`,
    q: N("f(x, y) = x²y + y³. What is ∂f/∂x at (x, y) = (2, 3)?", 12, "f_x = 2xy = 2·2·3 = 12.", "Differentiate in x only.") },
  e: { h: "Total derivative, tangent plane and implicit functions", t: R`
    <p>Near a point, a smooth $f(x,y)$ looks like a tilted plane: $f(x+\Delta x,y+\Delta y)\approx f+f_x\Delta x+f_y\Delta y$. The <b>total differential</b> $df=f_xdx+f_ydy$ is how errors in inputs propagate to the output.</p>
    <p><b>Implicit differentiation:</b> if $F(x,y)=0$ defines $y$ as a function of $x$, then $dy/dx=-F_x/F_y$.</p>
    <p><b>In ML</b> a model with millions of parameters has a loss with millions of partial derivatives; backpropagation computes them all in the time of about one extra forward pass, which is what makes training feasible.</p>`,
    q: C("A loss depends on 1,000,000 weights. Backpropagation gives…", ["One number", "All 1,000,000 partial derivatives in roughly one extra pass", "Only the largest", "Nothing exact"], 1, "Reverse-mode differentiation reuses shared computations.") }
});

LV("gradient", {
  b: { h: "The direction of steepest climb", t: R`
    <p>The <b>gradient</b> collects all partial derivatives into one vector: $\nabla f=(f_x,f_y)$. It points uphill, in the direction where $f$ grows fastest. Its length says how steep that is.</p>
    <p>For $f=x^2+y^2$ at $(1,2)$: $\nabla f=(2,4)$.</p>`,
    q: N("f = x² + y². What is the x-part of the gradient at (1, 2)?", 2, "2x = 2.", "Take ∂f/∂x.") },
  a: { h: "Using the gradient", t: R`
    <p>To go <i>down</i>, step along $-\nabla f$. At a minimum the gradient is the zero vector.</p>
    <p>The rate of change in any direction $\mathbf u$ (unit vector) is $\nabla f\cdot\mathbf u$, largest when $\mathbf u$ points along the gradient. The gradient is perpendicular to the level curves (contour lines).</p>
    <p>Its size: for $\nabla f=(3,4)$ the steepest slope is $5$.</p>`,
    q: N("The gradient is (3, 4). What is the steepest rate of increase (its length)?", 5, "√(9 + 16) = 5.", "Compute the vector length.") },
  e: { h: "Gradients in high dimension and checking them", t: R`
    <p>In high dimension the gradient is the vector of all parameter sensitivities. <b>Gradient checking</b> compares an analytic gradient with a finite-difference estimate $\dfrac{f(\theta+\varepsilon e_i)-f(\theta-\varepsilon e_i)}{2\varepsilon}$; relative differences around $10^{-7}$ are good.</p>
    <p><b>Problems:</b> vanishing gradients (tiny values in deep chains of sigmoids), exploding gradients (fixed by gradient clipping), noisy gradients (from mini-batches).</p>
    <p><b>Feature scaling</b> matters because unscaled features create long narrow valleys where the gradient points sideways rather than toward the minimum.</p>`,
    q: C("Gradient clipping is used to…", ["Speed up the forward pass", "Prevent exploding gradients", "Add noise", "Remove features"], 1, "It caps the gradient's norm so one step cannot blow up.") }
});

LV("gradient-descent", {
  b: { h: "Walking downhill in small steps", t: R`
    <p><b>Gradient descent</b> finds a low point by repeating: look at the slope, take a small step downhill, repeat.</p>
    <p>The rule: $x_{\text{new}}=x_{\text{old}}-\eta\cdot f'(x_{\text{old}})$. The number $\eta$ is the <b>learning rate</b>: the step size.</p>
    <p>For $f=x^2$ starting at $x=4$ with $\eta=0.1$: slope $8$, new $x=4-0.8=3.2$.</p>`,
    q: N("f = x², x = 4, η = 0.1. What is the new x after one step?", 3.2, "4 − 0.1 × 8 = 3.2.", "Slope is 2x = 8.", 0.001) },
  a: { h: "Learning rate, convergence and variants", t: R`
    <ul><li><b>Too small</b>: crawls. <b>Too large</b>: jumps over the valley and may diverge. For $f=x^2$, $\eta>1$ makes it diverge.</li><li><b>Batch</b> uses all data per step; <b>stochastic</b> (SGD) uses one sample; <b>mini-batch</b> a small group, the practical default.</li><li><b>Momentum</b> keeps a running average of past gradients to smooth zig-zags.</li></ul>
    <p>Stop when the gradient is tiny or the loss stops improving. Normalise features so the landscape is round, not a narrow canyon.</p>`,
    q: C("A learning rate that is far too large typically causes…", ["Slow but safe progress", "Divergence or bouncing", "Exact solution", "No gradient"], 1, "Steps overshoot the minimum.") },
  e: { h: "Adaptive optimisers and landscapes", t: R`
    <p><b>Adam</b> keeps per-parameter running averages of the gradient and its square, giving each weight its own effective step size. <b>RMSProp</b> and <b>Adagrad</b> are relatives. SGD with momentum often generalises well; Adam converges faster with less tuning.</p>
    <p><b>Schedules:</b> warm-up then decay (cosine or step) usually beats a constant rate.</p>
    <p><b>Landscape.</b> For convex problems any minimum is global and the rate depends on the condition number. Neural nets are non-convex: they have saddle points (more common than bad local minima in high dimension) and wide flat regions. Noise from mini-batches helps escape sharp traps.</p>
    <p><b>Second-order methods</b> (Newton, L-BFGS) use curvature for fewer steps but costlier ones.</p>`,
    q: C("Adam differs from plain SGD mainly by…", ["Using no gradient", "Adapting step sizes per parameter using running averages", "Using exact second derivatives", "Using a fixed random step"], 1, "It tracks first and second moment estimates per weight.") }
});

LV("chain-rule", {
  b: { h: "Derivatives of a function inside a function", t: R`
    <p>If $y$ depends on $u$ and $u$ depends on $x$, the chain rule multiplies the rates: $\dfrac{dy}{dx}=\dfrac{dy}{du}\cdot\dfrac{du}{dx}$.</p>
    <p>Example: $y=(3x+1)^2$. Let $u=3x+1$. Then $dy/du=2u$ and $du/dx=3$, so $dy/dx=2(3x+1)\cdot3$. At $x=1$: $2\cdot4\cdot3=24$.</p>`,
    q: N("y = (3x + 1)². What is dy/dx at x = 1?", 24, "2(3x+1)·3 = 2·4·3 = 24.", "Outer derivative times inner derivative.") },
  a: { h: "Layers of composition", t: R`
    <p>Rule of thumb: differentiate the outside (leaving the inside alone), then multiply by the derivative of the inside.</p>
    <ul><li>$\dfrac{d}{dx}e^{2x}=2e^{2x}$</li><li>$\dfrac{d}{dx}\ln(x^2+1)=\dfrac{2x}{x^2+1}$</li><li>$\dfrac{d}{dx}\sin(x^3)=3x^2\cos(x^3)$</li></ul>
    <p>For three layers, multiply three factors. A neural network is a long composition of simple functions, so its gradient is a long product.</p>`,
    q: N("d/dx of e^(2x) at x = 0?", 2, "2e^(2x) = 2 at x = 0.", "Outer e^u, inner 2x.") },
  e: { h: "Backpropagation", t: R`
    <p>With several variables the chain rule sums over paths: $\dfrac{\partial L}{\partial x}=\sum_i\dfrac{\partial L}{\partial u_i}\dfrac{\partial u_i}{\partial x}$.</p>
    <p><b>Backpropagation</b> evaluates this efficiently: run the network forward and store intermediate values, then go backward from the loss, multiplying local derivatives and reusing results shared by many paths. Cost is about the same as a forward pass.</p>
    <p><b>Vanishing gradients:</b> a long product of factors below 1 (sigmoid slope is at most 0.25) shrinks toward 0, so early layers learn slowly. Remedies: ReLU-type activations, residual connections (which give the gradient a shortcut), normalisation layers and careful initialisation.</p>`,
    q: C("The sigmoid slope is at most 0.25. A product of many such factors tends to…", ["Explode", "Vanish", "Stay at 1", "Become negative"], 1, "Many factors below 1 multiply to nearly 0.") }
});

LV("jacobian-hessian", {
  b: { h: "Derivatives for many inputs and many outputs", t: R`
    <p>When a function takes several numbers and returns several numbers, its first derivatives form a table called the <b>Jacobian</b>: row $i$ holds the partial derivatives of output $i$.</p>
    <p>The <b>Hessian</b> is the table of second derivatives of a single-output function; it describes curvature.</p>`,
    q: C("The Hessian contains…", ["First derivatives", "Second derivatives", "The function values", "The gradient length"], 1, "It holds all second partial derivatives.") },
  a: { h: "Shapes and what they tell you", t: R`
    <p>For $f:\mathbb R^n\to\mathbb R^m$ the Jacobian is $m\times n$. For $\mathbf f(x,y)=(x^2,\,xy)$: $J=\begin{pmatrix}2x&0\\y&x\end{pmatrix}$.</p>
    <p>It is the best linear approximation: $\mathbf f(\mathbf x+\mathbf h)\approx\mathbf f(\mathbf x)+J\mathbf h$. Its determinant says how areas scale locally (used when changing variables in integrals).</p>
    <p>For $f(x,y)=x^2+3y^2$ the Hessian is $\begin{pmatrix}2&0\\0&6\end{pmatrix}$: bending twice as fast in $y$ as in $x$.</p>`,
    q: N("f = x² + 3y². What is the second derivative ∂²f/∂y²?", 6, "f_y = 6y, f_yy = 6.", "Differentiate twice in y.") },
  e: { h: "Curvature, Newton's method and saddle points", t: R`
    <p>At a point where the gradient is zero, the Hessian classifies it: all eigenvalues positive → minimum, all negative → maximum, mixed signs → <b>saddle point</b>. In high dimension saddles are far more common than minima.</p>
    <p><b>Newton's method:</b> $\mathbf x\leftarrow\mathbf x-H^{-1}\nabla f$. It converges in very few steps near a minimum but needs $O(n^2)$ memory and $O(n^3)$ time, so quasi-Newton methods (BFGS, L-BFGS) approximate $H$.</p>
    <p><b>Condition number</b> of $H$ (largest over smallest eigenvalue) predicts how slowly gradient descent crawls. In practice, Hessian-vector products give curvature information without forming $H$. The Jacobian also controls sensitivity of a layer, which is why Lipschitz or spectral-norm control stabilises GAN training.</p>`,
    q: C("A zero-gradient point with Hessian eigenvalues +2 and −3 is…", ["A minimum", "A maximum", "A saddle point", "Impossible"], 2, "Mixed signs mean it curves up in one direction and down in another.") }
});

LV("integrals-auc", {
  b: { h: "Adding up tiny pieces", t: R`
    <p>An <b>integral</b> measures accumulated amount: the area under a curve. Speed over time integrates to distance travelled.</p>
    <p>For a flat curve at height 3 from $x=0$ to $x=4$ the area is a rectangle: $3\times4=12$.</p>`,
    q: N("Area under a flat line at height 3 between x = 0 and x = 4?", 12, "Rectangle: 3 × 4.", "Height times width.") },
  a: { h: "Finding areas and probabilities", t: R`
    <p>The integral is the reverse of the derivative: $\int x^2\,dx=\tfrac{x^3}3$, and the area from $a$ to $b$ is $F(b)-F(a)$. Example: $\int_0^3x^2dx=27/3=9$.</p>
    <p>A <b>probability density</b> integrates to 1; the probability of a range is the area over it.</p>
    <p><b>AUC</b> (area under the ROC curve) summarises a classifier over all thresholds: 0.5 is random guessing, 1.0 is perfect. It equals the chance that a random positive scores higher than a random negative.</p>
    <p>When no formula exists, approximate the area by trapezoids: <code>np.trapz(y, x)</code>.</p>`,
    q: N("∫ from 0 to 3 of x² dx?", 9, "[x³/3] from 0 to 3 = 9.", "Antiderivative is x³/3.") },
  e: { h: "Numerical integration, expectation and Monte Carlo", t: R`
    <p><b>Expectation as an integral:</b> $E[g(X)]=\int g(x)f(x)\,dx$. Most machine-learning objectives are such integrals.</p>
    <p><b>Numerics:</b> the trapezoid rule has error $O(h^2)$, Simpson's $O(h^4)$. In high dimension grids explode (the curse of dimensionality), so use <b>Monte Carlo</b>: average $g$ at random points; the error falls as $1/\sqrt n$ regardless of dimension. Importance sampling cuts variance by sampling where the integrand is large.</p>
    <p><b>AUC details:</b> it ignores calibration and class balance effects, can look good on heavily imbalanced data, and precision-recall AUC is more informative for rare positives.</p>
    <p><b>Fundamental theorem:</b> $\frac d{dx}\int_a^xf=f(x)$; this is why cumulative distribution functions differentiate back to densities.</p>`,
    q: C("Monte Carlo integration error decreases with n like…", ["1/n", "1/√n", "1/n²", "It does not decrease"], 1, "The standard error of an average of n samples.") }
});

LV("logarithms", {
  b: { h: "The question 'what power?'", t: R`
    <p>A <b>logarithm</b> answers: to what power must I raise the base to get this number? $\log_{10}1000=3$ because $10^3=1000$. And $\log_2 8=3$.</p>
    <p>Logs turn very large numbers into small, friendly ones. The natural log $\ln$ uses the special base $e\approx2.718$.</p>`,
    q: N("log base 2 of 8?", 3, "2³ = 8.", "Count the doublings.") },
  a: { h: "Log rules and why we use them", t: R`
    <ul><li>$\log(ab)=\log a+\log b$ (multiplying becomes adding).</li><li>$\log(a/b)=\log a-\log b$.</li><li>$\log(a^k)=k\log a$.</li><li>$\ln e^x=x$ and $e^{\ln x}=x$.</li></ul>
    <p><b>Uses:</b> log scale for data spanning many orders of magnitude; log transform of skewed positive data; products of probabilities become sums of log-probabilities (no underflow). A straight line on a log-y plot means exponential growth.</p>
    <p>Change of base: $\log_b x=\ln x/\ln b$.</p>`,
    q: N("log10(1000) + log10(100)?", 5, "3 + 2 = 5 (the log of 10⁵).", "Add the logs.") },
  e: { h: "Log-likelihood, information and numerical stability", t: R`
    <p><b>Log is monotonic</b>, so maximising a likelihood equals maximising its log, which turns a product of $n$ terms into a sum and makes derivatives simple. The derivative $\frac d{dx}\ln x=1/x$ is the root of many formulas (cross-entropy, entropy, KL divergence).</p>
    <p><b>Information:</b> an event with probability $p$ carries $-\log_2p$ bits. A fair coin flip is 1 bit.</p>
    <p><b>Numerics:</b> never compute $\log(\sum e^{x_i})$ naively; subtract the maximum first (the log-sum-exp trick) to avoid overflow. Use <code>np.log1p(x)</code> and <code>np.expm1</code> for tiny $x$. Taking a log of the target turns multiplicative error into additive, which is why we model log-prices; interpret coefficients as approximate percent changes.</p>`,
    q: N("How many bits of information does a fair coin flip carry?", 1, "−log₂(1/2) = 1.", "Use −log₂ p.") }
});

LV("lagrange", {
  b: { h: "Optimising with a rule you must obey", t: R`
    <p>Often you want the biggest or smallest value of something <i>subject to a condition</i>. Example: the largest area of a rectangle with perimeter fixed at 20.</p>
    <p>For a rectangle with sides $x$ and $y$: $2x+2y=20$, so $y=10-x$, area $=x(10-x)$. It peaks at $x=5$ (a square), area $25$.</p>`,
    q: N("Rectangle with perimeter 20. What is the largest possible area?", 25, "A 5×5 square gives 25.", "Make it a square.") },
  a: { h: "Lagrange multipliers", t: R`
    <p>To optimise $f(x,y)$ with $g(x,y)=c$, solve $\nabla f=\lambda\nabla g$ together with $g=c$. At the best point the contour of $f$ just touches the constraint curve, so their gradients point the same way; $\lambda$ is the scaling between them.</p>
    <p>Example: maximise $xy$ with $x+y=10$. $y=\lambda$, $x=\lambda$, so $x=y=5$ and $xy=25$.</p>
    <p>$\lambda$ also means something: it is the rate at which the optimum changes if you relax the constraint by one unit (a "shadow price").</p>`,
    q: N("Maximise xy subject to x + y = 10. What is x at the optimum?", 5, "Gradients give x = y, so x = 5.", "Solve y = λ, x = λ.") },
  e: { h: "Inequalities, KKT and duality", t: R`
    <p>For inequality constraints $g(x)\le0$ the <b>KKT conditions</b> add: the constraint multiplier is $\ge0$ and "complementary slackness" ($\lambda g=0$): either the constraint is active or its multiplier is zero.</p>
    <p><b>Duality:</b> the Lagrangian $L(x,\lambda)=f+\lambda g$ gives a dual problem that bounds the original. For convex problems the bound is tight (strong duality).</p>
    <p><b>Where it shows up:</b> support vector machines (the dual form leads to kernels and support vectors), maximum entropy models (softmax emerges from a constraint), PCA (maximise variance subject to unit length gives eigenvectors), and constrained or fair learning. Regularised problems $\min f+\lambda\|w\|^2$ are Lagrangian versions of "keep the weights small".</p>`,
    q: C("In KKT, an inactive inequality constraint has multiplier…", ["Positive and large", "Zero", "Negative", "Infinite"], 1, "Complementary slackness: if the constraint is not binding it plays no role.") }
});
})();
