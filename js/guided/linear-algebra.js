(function () {
const R = String.raw, C = G.choice, N = G.num;
Object.assign(GUIDED, {

"vectors": [
  { t: R`<p>You're building a model to price apartments. One apartment has <b>3 rooms</b>, <b>80 m²</b> and is <b>12 years old</b>.</p><p>How would a computer "see" this apartment? Not as a photo — as a short list of numbers:</p>$$\mathbf{x} = [3,\ 80,\ 12]$$<p>That list is a <b>vector</b>. Each position always means the same thing (rooms, size, age).</p>`,
    ask: C("A second apartment has 2 rooms, 55 m², 30 years old. Which vector represents it?", ["[55, 2, 30]", "[2, 55, 30]", "[2, 30, 55]", "[30, 55, 2]"], 1, "The order of features is fixed: rooms, size, age.", "Keep the same order as the first apartment.") },
  { t: R`<p>Now picture a vector with just two numbers as an <b>arrow</b> on a grid: $[3, 2]$ means "go 3 right, then 2 up".</p><p>Adding two vectors = walking one arrow, then the other. Play with the sliders: the red arrow is the sum.</p>`, demo: "vectors",
    ask: C(R`Walk $[1, 3]$ and then $[2, -1]$. Where do you end up?`, ["[3, 2]", "[2, -3]", "[3, 4]", "[-1, 4]"], 0, R`Add each coordinate: $[1+2,\ 3+(-1)] = [3, 2]$.`, "Add the x's together and the y's together.") },
  { t: R`<p>Multiplying a vector by a number <b>stretches</b> it. $2\cdot[3, 2] = [6, 4]$ — same direction, twice as long.</p><p>What about a negative number?</p>`,
    ask: C(R`What does $-1\cdot[3, 2] = [-3, -2]$ look like?`, ["A longer arrow, same direction", "The same arrow", "Same length, pointing the opposite way", "An arrow rotated 90°"], 2, "Every coordinate flips sign, so the arrow turns around.") },
  { t: R`<p>How long is the arrow $[3, 4]$? It's the hypotenuse of a right triangle with sides 3 and 4. Pythagoras gives the <b>length</b> (or norm):</p>$$\|[3,4]\| = \sqrt{3^2 + 4^2}$$`,
    ask: N(R`Compute $\|[3, 4]\|$.`, 5, R`$\sqrt{9 + 16} = \sqrt{25} = 5$.`, "Square each part, add, take the square root.") },
  { t: R`<p>The same formula works in any number of dimensions — even 1000 features:</p>$$\|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \dots + x_n^2}$$`,
    ask: N(R`Compute $\|[1, 2, 2]\|$.`, 3, R`$\sqrt{1 + 4 + 4} = \sqrt{9} = 3$.`) },
  { t: R`<p><b>Key idea:</b> once data is a vector, you can use geometry on it — length, direction, distance, angle. That's the foundation of nearly every ML algorithm.</p><p>In Python you'll write <code>np.array([3, 4])</code> and <code>np.linalg.norm(x)</code>.</p>` }
],

"linear-combinations": [
  { t: R`<p>Imagine a robot that can only move with two "engines": $\mathbf{a} = [1, 0]$ (east) and $\mathbf{b} = [0, 1]$ (north). It can run each engine any amount, even backwards.</p><p>Running engine a 3 times and b −2 times reaches $3\mathbf{a} - 2\mathbf{b}$. That is a <b>linear combination</b>.</p>`,
    ask: C(R`Which point is $3\mathbf{a} - 2\mathbf{b}$?`, ["[3, 2]", "[3, -2]", "[-2, 3]", "[1, 0]"], 1, R`$3[1,0] - 2[0,1] = [3, -2]$.`) },
  { t: R`<p>With these two engines the robot can reach <b>every</b> point of the plane. The set of reachable points is called the <b>span</b>.</p><p>Now swap the engines for $\mathbf{a} = [1, 2]$ and $\mathbf{b} = [2, 4]$.</p>`,
    ask: C("What can the robot reach now?", ["The whole plane", "Only points on one line", "Only the origin", "Only points with positive coordinates"], 1, R`$\mathbf{b} = 2\mathbf{a}$ — both engines push along the same line, so every combination stays on it.`, R`Compare $\mathbf{b}$ with $\mathbf{a}$.`) },
  { t: R`<p>When one vector is a combination of the others, it adds no new direction. Such vectors are <b>linearly dependent</b>. Vectors that each add a new direction are <b>independent</b>.</p>`,
    ask: C(R`Are $[1, 0, 0]$, $[0, 1, 0]$ and $[2, 3, 0]$ independent?`, ["Yes", "No"], 1, R`$[2,3,0] = 2[1,0,0] + 3[0,1,0]$, so the third adds nothing new. Together they only span a flat plane.`, "Can you build the third from the first two?") },
  { t: R`<p>In data, feature columns are vectors too. If your table has columns <code>price_usd</code> and <code>price_eur</code> (= 0.92 × price_usd), they're dependent: <b>multicollinearity</b>. Linear regression then can't decide how to split the weight between them.</p><p>The <b>rank</b> of a matrix counts its independent columns.</p>`,
    ask: N("A table has 6 feature columns. Two of them are exact copies of other columns. What is the largest possible rank?", 4, "Only 4 columns can add new directions.") },
  { t: R`<p><b>Key idea:</b> a model like $\hat{y} = w_1x_1 + w_2x_2 + \dots$ is a linear combination of features. Redundant (dependent) features add no information and can make models unstable.</p>` }
],

"dot-product": [
  { t: R`<p>You have two users' movie ratings: Ann $= [5, 1, 4]$ and Ben $= [4, 2, 5]$ (for three movies). How similar are their tastes?</p><p>A natural idea: multiply ratings for each movie and add them up. That's the <b>dot product</b>:</p>$$\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$$`,
    ask: N(R`Compute $[5, 1, 4]\cdot[4, 2, 5]$.`, 42, R`$20 + 2 + 20 = 42$.`, "Multiply matching entries: 5·4, 1·2, 4·5.") },
  { t: R`<p>Geometrically, the dot product tells you how much two arrows point the same way:</p>$$\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\|\mathbf{b}\|\cos\theta$$<p>Try the sliders: watch the sign of $\mathbf{a}\cdot\mathbf{b}$ as you change the angle.</p>`, demo: "dot",
    ask: C("When is the dot product exactly zero (for non-zero vectors)?", ["When they point the same way", "When they are perpendicular", "When they point opposite ways", "Never"], 1, R`$\cos 90° = 0$. Perpendicular vectors are called <b>orthogonal</b>.`, "Find the angle where cos θ = 0.") },
  { t: R`<p>Check without drawing: are $[2, 3]$ and $[3, -2]$ perpendicular?</p>`,
    ask: C(R`Compute $[2, 3]\cdot[3, -2]$. Are they perpendicular?`, ["Yes — the dot product is 0", "No — the dot product is 12", "No — the dot product is 5", "Can't tell without a picture"], 0, R`$2\cdot3 + 3\cdot(-2) = 6 - 6 = 0$.`) },
  { t: R`<p>Raw dot products grow with vector length. To compare only <i>direction</i>, divide by the lengths — that's <b>cosine similarity</b>, between −1 and 1:</p>$$\cos\theta = \frac{\mathbf{a}\cdot\mathbf{b}}{\|\mathbf{a}\|\|\mathbf{b}\|}$$`,
    ask: N(R`Cosine similarity of $[1, 0]$ and $[1, 1]$? (2 decimals)`, 0.71, R`$\frac{1}{1\cdot\sqrt2} \approx 0.707$ — an angle of 45°.`, R`The dot product is 1; the lengths are 1 and √2.`, 0.01) },
  { t: R`<p><b>Key idea:</b> the dot product is everywhere — a linear model's prediction $\mathbf{w}\cdot\mathbf{x}$, every neuron in a network, and similarity search over embeddings.</p>` }
],

"matrices": [
  { t: R`<p>Stack several vectors as rows and you get a <b>matrix</b> — exactly how a dataset looks: one row per sample, one column per feature.</p>$$X = \begin{bmatrix} 3 & 80 \\ 2 & 55 \\ 4 & 120 \end{bmatrix}$$`,
    ask: C("What is the shape of X?", ["2 × 3", "3 × 2", "3 × 3", "6 × 1"], 1, "Shape is rows × columns: 3 apartments, 2 features.") },
  { t: R`<p>Suppose price = 10·rooms + 2·size (in thousands). The weights form a vector $\mathbf{w} = [10, 2]$. To price <b>all</b> apartments at once we multiply: each row of $X$ gets dotted with $\mathbf{w}$.</p>$$X\mathbf{w} = \begin{bmatrix} 3\cdot10 + 80\cdot2 \\ \vdots \end{bmatrix}$$`,
    ask: N("What is the predicted price of the first apartment?", 190, R`$3\cdot10 + 80\cdot2 = 30 + 160 = 190$.`) },
  { t: R`<p>Matrix × matrix works the same way: entry $(i, j)$ of $AB$ = (row $i$ of $A$) · (column $j$ of $B$).</p>$$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$$`,
    ask: N("What is the top-left entry of the product?", 19, R`Row 1 · column 1 $= 1\cdot5 + 2\cdot7 = 19$.`, "Row [1, 2] dotted with column [5, 7].") },
  { t: R`<p>Shapes must line up: $(m\times n)(n\times p) \to (m\times p)$. The inner numbers must match.</p>`,
    ask: C(R`$A$ is $4\times3$, $B$ is $4\times2$. Which product is defined?`, ["AB", R`$A^TB$`, "BA", "None"], 1, R`$A^T$ is $3\times4$; $(3\times4)(4\times2) = 3\times2$.`, "The transpose flips rows and columns.") },
  { t: R`<p>Order matters! In general $AB \ne BA$. Try $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$.</p>`,
    ask: C("What is the top-left entry of AB, and of BA?", ["1 and 0", "0 and 1", "1 and 1", "0 and 0"], 0, R`$AB$: $[0,1]\cdot[0,1] = 1$. $BA$: $[0,0]\cdot[0,0] = 0$. Different!`) },
  { t: R`<p>Some square matrices can be undone: the <b>inverse</b> $A^{-1}$ satisfies $AA^{-1} = I$. For $2\times2$, it exists only if the <b>determinant</b> $ad - bc \neq 0$.</p>`,
    ask: N(R`Determinant of $\begin{bmatrix} 4 & 6 \\ 2 & 3 \end{bmatrix}$?`, 0, R`$4\cdot3 - 6\cdot2 = 0$ — this matrix has no inverse (its rows are dependent).`, "ad − bc") }
],

"linear-transformations": [
  { t: R`<p>Here's a different way to see a matrix: as a machine that <b>moves every point</b> of the plane. Each vector $\mathbf{x}$ goes to $A\mathbf{x}$.</p><p>Edit the matrix below or try the preset buttons. The gray square is the original; the blue shape is where it lands.</p>`, demo: "matrix",
    ask: C(R`Click "identity". What does $I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ do?`, ["Rotates the plane", "Leaves every point where it is", "Doubles everything", "Flattens the plane"], 1, R`$I\mathbf{x} = \mathbf{x}$ for every vector.`) },
  { t: R`<p>The secret to reading a matrix: <b>its columns are where the basis arrows land</b>. Column 1 is where $[1, 0]$ goes, column 2 is where $[0, 1]$ goes.</p>`,
    ask: C(R`Which matrix stretches horizontally by 3 and leaves vertical alone?`, [R`$\begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$`, R`$\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$`, R`$\begin{bmatrix} 3 & 3 \\ 0 & 0 \end{bmatrix}$`, R`$\begin{bmatrix} 0 & 3 \\ 1 & 0 \end{bmatrix}$`], 0, R`$[1,0] \to [3,0]$ and $[0,1] \to [0,1]$.`) },
  { t: R`<p>The <b>determinant</b> tells you how much the matrix scales area. The unit square (area 1) becomes a shape with area $|\det A|$.</p>`,
    ask: N(R`$A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$. What is the area of the transformed unit square?`, 6, R`$\det = 2\cdot3 - 1\cdot0 = 6$.`, "ad − bc") },
  { t: R`<p>Click "singular" in the demo. The square collapses into a line — the area is 0. Points that were different now land on the same spot, so you can't undo it.</p>`, demo: "matrix",
    ask: C("A matrix with determinant 0 is…", ["always the identity", "not invertible", "a rotation", "symmetric"], 1, "Information is lost, so no inverse exists.") },
  { t: R`<p>Applying $B$ and then $A$ equals applying the single matrix $AB$. So a stack of linear layers <i>without</i> activation functions is still just one linear map — that's why neural networks need non-linearities like ReLU.</p>` }
],

"linear-systems": [
  { t: R`<p>Coffee costs $x$ and a bagel costs $y$. Two receipts:</p>$$\begin{aligned} 2x + y &= 7 \\ x + y &= 5 \end{aligned}$$<p>Subtract the second equation from the first to eliminate $y$.</p>`,
    ask: N("What is x (the price of a coffee)?", 2, R`$(2x + y) - (x + y) = 7 - 5 \Rightarrow x = 2$, then $y = 3$.`) },
  { t: R`<p>The same system as a matrix equation $A\mathbf{x} = \mathbf{b}$:</p>$$\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 7 \\ 5 \end{bmatrix}$$<p>Each equation is a line; the solution is where the lines cross.</p>`,
    ask: C(R`How many solutions does $x + y = 2$, $\;2x + 2y = 5$ have?`, ["Exactly one", "None", "Infinitely many"], 1, "Doubling the first gives 2x + 2y = 4 ≠ 5. The lines are parallel and never meet.", "Multiply the first equation by 2.") },
  { t: R`<p>In data science you usually have <b>more equations than unknowns</b>: 1000 data points, 3 weights. The points don't lie exactly on a line, so there's no exact solution.</p><p>Instead we find weights that make the total squared error $\|X\mathbf{w} - \mathbf{y}\|^2$ as small as possible: <b>least squares</b>.</p>`,
    ask: C("Points (0, 1), (1, 2), (2, 4). Which line fits them exactly?", ["y = x + 1", "y = 2x", "y = 1.5x + 0.8", "None — no single line goes through all three"], 3, R`$y = x + 1$ fits the first two but predicts 3 at x = 2. Least squares picks the best compromise ($y = 1.5x + 0.83$).`) },
  { t: R`<p>The least-squares answer has a closed form, the <b>normal equation</b>:</p>$$\mathbf{w} = (X^TX)^{-1}X^T\mathbf{y}$$<p>This is exactly what <code>LinearRegression().fit()</code> solves (with numerically stable methods).</p>`,
    ask: C(R`If $X$ is $1000\times3$, what's the shape of $X^TX$?`, ["1000 × 1000", "3 × 3", "3 × 1000", "1000 × 3"], 1, R`$(3\times1000)(1000\times3) = 3\times3$ — small and cheap to solve.`) }
],

"eigen": [
  { t: R`<p>A matrix usually turns vectors in new directions. But some special directions only get <b>stretched</b>. Rotate the input arrow and look for directions where $A\mathbf{x}$ lines up with $\mathbf{x}$.</p>`, demo: "eigen",
    ask: C(R`For $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, which input angle keeps its direction?`, ["0°", "30°", "45°", "60°"], 2, R`At 45°, $\mathbf{x} \propto [1,1]$ and $A[1,1] = [3,3] = 3[1,1]$.`, "Rotate the slider until the two arrows overlap.") },
  { t: R`<p>Such a vector is an <b>eigenvector</b>, and the stretch factor is its <b>eigenvalue</b> $\lambda$:</p>$$A\mathbf{v} = \lambda\mathbf{v}$$`,
    ask: N(R`$A[1, -1]$ for the same matrix equals $[1, -1]$. What is the eigenvalue?`, 1, R`$A[1,-1] = [2-1,\ 1-2] = [1,-1] = 1\cdot[1,-1]$.`) },
  { t: R`<p>Check a candidate quickly: multiply and see if you get a multiple.</p>`,
    ask: C(R`Is $[1, 0]$ an eigenvector of $\begin{bmatrix} 5 & 2 \\ 0 & 3 \end{bmatrix}$?`, ["Yes, with λ = 5", "Yes, with λ = 3", "No"], 0, R`$A[1,0] = [5, 0] = 5[1,0]$.`, "Compute A·[1, 0] — it's the first column.") },
  { t: R`<p>To find eigenvalues, solve $\det(A - \lambda I) = 0$. For a triangular matrix, the eigenvalues are simply the diagonal entries.</p>`,
    ask: C(R`Eigenvalues of $\begin{bmatrix} 4 & 7 \\ 0 & -1 \end{bmatrix}$?`, ["4 and 7", "4 and −1", "7 and −1", "3 and 0"], 1, R`$\det(A - \lambda I) = (4-\lambda)(-1-\lambda) = 0$.`) },
  { t: R`<p><b>Why data scientists care — PCA.</b> Take the covariance matrix of your data. Its eigenvectors point along the directions where the data spreads most, and each eigenvalue is the variance in that direction.</p>`,
    ask: N("A covariance matrix has eigenvalues 8, 1.5 and 0.5. What fraction of total variance does the first principal component explain?", 0.8, R`$8 / (8 + 1.5 + 0.5) = 0.8$ — one dimension keeps 80% of the information.`, "Divide by the sum of all eigenvalues.") }
],

"svd": [
  { t: R`<p>Eigenvectors only work for some square matrices. The <b>SVD</b> works for any matrix — like a user × movie rating table:</p>$$A = U\Sigma V^T$$<p>Read it as: <b>rotate</b> ($V^T$), <b>stretch</b> along axes ($\Sigma$), <b>rotate</b> again ($U$).</p>`,
    ask: C("Which kind of matrix is guaranteed to have an SVD?", ["Only square ones", "Only symmetric ones", "Every matrix", "Only invertible ones"], 2, "That generality is what makes SVD so useful.") },
  { t: R`<p>The numbers on the diagonal of $\Sigma$ are the <b>singular values</b>, sorted from largest to smallest. Big ones carry the main structure; small ones are mostly detail or noise.</p><p>Keep only the top $k$ and you get the best possible rank-$k$ approximation.</p>`,
    ask: N("A 1000 × 500 image. Keeping k = 20 singular values stores k·(1000 + 500 + 1) numbers. How many is that?", 30020, R`$20 \times 1501 = 30{,}020$ instead of $500{,}000$ — about 6% of the original.`) },
  { t: R`<p>Singular values 10, 5, 1, 0.5. The "energy" kept by the top $k$ is $\sum_{i\le k}\sigma_i^2 / \sum\sigma_i^2$.</p>`,
    ask: N("What fraction of energy do the top 2 keep? (2 decimals)", 0.99, R`$(100 + 25)/(100 + 25 + 1 + 0.25) = 125/126.25 \approx 0.99$.`, "Square each value first.", 0.01) },
  { t: R`<p><b>Recommender systems:</b> a user × item matrix approximated with a few latent factors ("likes action", "likes romance") — that's the idea behind the famous Netflix Prize approaches. The same math powers PCA and topic models.</p>` }
],

"norms": [
  { t: R`<p>A taxi in Manhattan goes from $(0,0)$ to $(3,4)$. It can't cut through buildings — only along streets.</p>`,
    ask: N("How many blocks does it drive?", 7, R`$|3| + |4| = 7$. That's the $L_1$ ("Manhattan") norm.`) },
  { t: R`<p>A bird flies straight: $\sqrt{3^2 + 4^2} = 5$. That's the $L_2$ (Euclidean) norm. And the $L_\infty$ norm is just the largest coordinate.</p>`,
    ask: N(R`$\|[2, -7, 3]\|_\infty = ?$`, 7, "Largest absolute value: |−7| = 7.") },
  { t: R`<p>Norms are used to keep model weights small — <b>regularization</b>. We add a penalty to the loss:</p><ul><li>Ridge: $+\lambda\|\mathbf{w}\|_2^2$</li><li>Lasso: $+\lambda\|\mathbf{w}\|_1$</li></ul>`,
    ask: N(R`For $\mathbf{w} = [1, -2, 0, 3]$, what is the Lasso penalty $\|\mathbf{w}\|_1$?`, 6, "1 + 2 + 0 + 3 = 6.") },
  { t: R`<p>Here's the surprising part: Lasso tends to make many weights <b>exactly zero</b>. The $L_1$ "unit ball" is a diamond with sharp corners on the axes, and the optimum often lands on a corner.</p>`,
    ask: C("You have 500 features and suspect only a few matter. Which regularization?", ["Ridge (L2)", "Lasso (L1)", "No regularization"], 1, "Lasso performs automatic feature selection.") }
],

"distances": [
  { t: R`<p>To recommend a song, find the user most similar to you. "Similar" means <b>close</b> — but close how? Different distances give different answers.</p><p>Users (minutes of rock, pop): you $= [2, 8]$, Dana $= [5, 4]$.</p>`,
    ask: N("Euclidean distance between you and Dana?", 5, R`$\sqrt{(5-2)^2 + (4-8)^2} = \sqrt{9 + 16} = 5$.`) },
  { t: R`<p>Same two users, Manhattan distance adds the absolute differences.</p>`,
    ask: N("Manhattan distance between [2, 8] and [5, 4]?", 7, "|3| + |−4| = 7.") },
  { t: R`<p>Now features on different scales: age (20–70) and income (20,000–200,000). Person A = [25, 50000], B = [65, 51000].</p>`,
    ask: C("Without scaling, Euclidean distance between A and B is dominated by…", ["age", "income", "both equally"], 1, "A 1000 difference in income dwarfs a 40-year age gap. Always standardize features first!") },
  { t: R`<p>For text and embeddings, length often doesn't matter — a long and a short article about the same topic should be "close". Use <b>cosine distance</b>, which only compares direction.</p>`,
    ask: C(R`Cosine distance between $[1, 2]$ and $[3, 6]$?`, ["0", "1", "√5", "2"], 0, "They point in exactly the same direction, so cosine similarity is 1 and distance is 0.") },
  { t: R`<p>For sets — e.g. products two customers bought — use <b>Jaccard</b>: shared items ÷ all items.</p>`,
    ask: N("A bought {milk, eggs, bread}, B bought {eggs, bread, jam, tea}. Jaccard similarity?", 0.4, R`Shared: {eggs, bread} = 2. Union: 5 items. $2/5 = 0.4$.`, "Intersection size divided by union size.") }
]

});
})();
