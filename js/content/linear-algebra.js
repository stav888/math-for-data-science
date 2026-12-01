(function () {
const R = String.raw;
COURSE.modules.push({
  id: "linear-algebra",
  title: "Linear Algebra",
  icon: "grid",
  desc: "Vectors, matrices and the decompositions behind PCA, recommender systems and neural networks.",
  lessons: [
{
  id: "vectors",
  title: "Vectors",
  summary: "A vector is an ordered list of numbers — the basic way to store one data point.",
  tags: ["vector", "feature", "numpy"],
  body: R`
<p>In data science, almost every observation becomes a <b>vector</b>: a list of numbers, one per feature. A house with 3 bedrooms, 120 m² and 15 years old can be written as</p>
$$\mathbf{x} = \begin{bmatrix} 3 \\ 120 \\ 15 \end{bmatrix} \in \mathbb{R}^3$$
<p>The superscript 3 says the vector lives in 3-dimensional space. A dataset with $n$ features is a cloud of points in $\mathbb{R}^n$.</p>

<h2>Two ways to picture a vector</h2>
<ul>
  <li><b>A point</b> in space (the coordinates of a data sample).</li>
  <li><b>An arrow</b> from the origin, with a direction and a length (a change, a gradient, a direction of variation).</li>
</ul>

<h2>Basic operations</h2>
<p><b>Addition</b> is element-wise, and <b>scalar multiplication</b> stretches the vector:</p>
$$\begin{bmatrix} 1 \\ 2 \end{bmatrix} + \begin{bmatrix} 3 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ 1 \end{bmatrix}, \qquad 2.5\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2.5 \\ 5 \end{bmatrix}$$
<p>Geometrically, adding vectors means placing them tip-to-tail. Multiplying by a negative number flips the direction.</p>
<div data-demo="vectors"></div>

<h2>Length (magnitude)</h2>
<p>The length of a vector comes from the Pythagorean theorem:</p>
$$\|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \dots + x_n^2}$$
<p>For $\mathbf{x} = [3, 4]$, $\|\mathbf{x}\| = \sqrt{9 + 16} = 5$. A <b>unit vector</b> has length 1; you get one by dividing a vector by its length ($\mathbf{x}/\|\mathbf{x}\|$), which keeps only the direction.</p>

<h2>In Python</h2>
<pre><code>import numpy as np

x = np.array([3, 4])
y = np.array([1, -2])

print(x + y)              # [4 2]
print(2 * x)              # [6 8]
print(np.linalg.norm(x))  # 5.0
print(x / np.linalg.norm(x))  # unit vector [0.6 0.8]</code></pre>

<div class="box tip"><p><b>Why it matters:</b> features, word embeddings, image pixels, model weights and gradients are all vectors. Once data is a vector, geometry (distance, angle, direction) becomes a tool for analysis.</p></div>`,
  quiz: [
    { q: R`What is the length of $\mathbf{v} = [6, 8]$?`, options: ["14", "10", "48", "100"], answer: 1, explain: R`$\sqrt{36 + 64} = \sqrt{100} = 10$.` },
    { q: R`What does multiplying a vector by $-1$ do?`, options: ["Doubles its length", "Makes it a unit vector", "Flips its direction, keeps its length", "Rotates it by 90°"], answer: 2, explain: "Every component changes sign, so the arrow points the opposite way with the same length." }
  ]
},
{
  id: "linear-combinations",
  title: "Linear Combinations & Span",
  summary: "Scaling and adding vectors — and which space you can reach that way.",
  tags: ["span", "basis", "independence", "rank"],
  body: R`
<p>A <b>linear combination</b> of vectors $\mathbf{v}_1, \dots, \mathbf{v}_k$ is any vector of the form</p>
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_k\mathbf{v}_k$$
<p>where the $c_i$ are numbers (scalars). A linear regression prediction $\hat{y} = w_1x_1 + w_2x_2 + \dots$ is exactly a linear combination of the feature columns.</p>

<h2>Span</h2>
<p>The <b>span</b> of a set of vectors is every vector you can build from them using linear combinations.</p>
<ul>
  <li>The span of $[1,0]$ and $[0,1]$ is the whole plane $\mathbb{R}^2$.</li>
  <li>The span of $[1,2]$ and $[2,4]$ is only a line, because the second is just $2\times$ the first.</li>
</ul>

<h2>Linear independence</h2>
<p>Vectors are <b>linearly independent</b> if none of them can be written as a combination of the others. Formally, the only solution of $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k = \mathbf{0}$ is all $c_i = 0$.</p>
<div class="box warn"><p><b>Multicollinearity:</b> if one feature is (almost) a linear combination of others — e.g. <code>total = part_a + part_b</code> — the feature columns are dependent. Linear regression then has no unique solution and its coefficients become unstable.</p></div>

<h2>Basis and dimension</h2>
<p>A <b>basis</b> is a set of independent vectors that spans the space. Every vector then has exactly one set of coordinates in that basis. The number of basis vectors is the <b>dimension</b>. The <b>rank</b> of a matrix is the dimension of the span of its columns — how many truly independent directions the data contains.</p>

<pre><code>import numpy as np
A = np.array([[1, 2, 3],
              [2, 4, 6],
              [1, 0, 1]])
print(np.linalg.matrix_rank(A))   # 2  (row 2 = 2 * row 1)</code></pre>`,
  quiz: [
    { q: R`Are $[1, 2]$ and $[-3, -6]$ linearly independent?`, options: ["Yes", "No"], answer: 1, explain: R`$[-3,-6] = -3\cdot[1,2]$, so they lie on the same line and span only that line.` },
    { q: "A dataset has 10 feature columns but its feature matrix has rank 7. What does this tell you?", options: ["There are 7 rows", "3 features are linear combinations of the others", "The data has missing values", "The model will be 70% accurate"], answer: 1, explain: "Only 7 independent directions exist; the remaining 3 columns add no new linear information." }
  ]
},
{
  id: "dot-product",
  title: "Dot Product & Projections",
  summary: "One number that measures how much two vectors point in the same direction.",
  tags: ["dot product", "cosine", "projection", "orthogonal"],
  body: R`
<p>The <b>dot product</b> multiplies matching components and adds them up:</p>
$$\mathbf{a}\cdot\mathbf{b} = \sum_{i=1}^{n} a_i b_i = a_1b_1 + a_2b_2 + \dots + a_nb_n$$
<p>Example: $[1, 3, -2]\cdot[4, 0, 5] = 4 + 0 - 10 = -6$.</p>

<h2>The geometric meaning</h2>
$$\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$$
<ul>
  <li>Positive → the angle is under 90° (similar direction).</li>
  <li>Zero → the vectors are <b>orthogonal</b> (perpendicular).</li>
  <li>Negative → the angle is over 90° (opposite-ish directions).</li>
</ul>
<div data-demo="dot"></div>

<h2>Projection</h2>
<p>The projection of $\mathbf{b}$ onto $\mathbf{a}$ is the "shadow" of $\mathbf{b}$ along $\mathbf{a}$:</p>
$$\text{proj}_{\mathbf{a}}\mathbf{b} = \frac{\mathbf{a}\cdot\mathbf{b}}{\mathbf{a}\cdot\mathbf{a}}\,\mathbf{a}$$
<p>Projections are at the heart of least-squares regression (the prediction is the projection of $\mathbf{y}$ onto the space spanned by the features) and of PCA (projecting data onto the main directions of variation).</p>

<h2>Where you meet it</h2>
<ul>
  <li><b>Linear models:</b> $\hat{y} = \mathbf{w}\cdot\mathbf{x} + b$.</li>
  <li><b>Neural networks:</b> each neuron computes a dot product, then a non-linearity.</li>
  <li><b>Similarity search:</b> cosine similarity of embeddings is a normalized dot product.</li>
</ul>
<pre><code>import numpy as np
a, b = np.array([1, 3, -2]), np.array([4, 0, 5])
print(a @ b)                     # -6
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print(np.degrees(np.arccos(cos)))  # angle in degrees</code></pre>`,
  quiz: [
    { q: R`Compute $[2, -1, 4]\cdot[3, 5, 1]$.`, options: ["5", "9", "11", "15"], answer: 0, explain: R`$6 - 5 + 4 = 5$.` },
    { q: "The dot product of two non-zero vectors is 0. The vectors are…", options: ["parallel", "identical", "orthogonal", "unit vectors"], answer: 2, explain: R`$\cos\theta = 0$ means $\theta = 90°$.` }
  ]
},
{
  id: "matrices",
  title: "Matrices & Matrix Operations",
  summary: "Tables of numbers: your dataset, your model weights, and how they combine.",
  tags: ["matrix", "multiplication", "transpose", "inverse", "identity"],
  body: R`
<p>A <b>matrix</b> is a rectangular grid of numbers. An $m \times n$ matrix has $m$ rows and $n$ columns. A dataset is usually stored as a matrix $X$ with one row per sample and one column per feature.</p>
$$X = \begin{bmatrix} 3 & 120 & 15 \\ 2 & 80 & 40 \\ 4 & 150 & 5 \end{bmatrix} \quad (3 \text{ houses} \times 3 \text{ features})$$

<h2>Element-wise operations</h2>
<p>Addition, subtraction and scalar multiplication work entry by entry and need matrices of the same shape.</p>

<h2>Matrix multiplication</h2>
<p>For $A$ ($m\times n$) and $B$ ($n\times p$), the product $C = AB$ is $m \times p$, and each entry is a dot product of a row of $A$ with a column of $B$:</p>
$$C_{ij} = \sum_{k=1}^{n} A_{ik}B_{kj}$$
$$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix} = \begin{bmatrix} 1\cdot5+2\cdot7 & 1\cdot6+2\cdot8 \\ 3\cdot5+4\cdot7 & 3\cdot6+4\cdot8 \end{bmatrix} = \begin{bmatrix} 19 & 22 \\ 43 & 50 \end{bmatrix}$$
<div class="box warn"><p>The inner dimensions must match ($n$), and in general $AB \neq BA$ — order matters.</p></div>
<p>Predicting with a linear model for all samples at once is a single product: $\hat{\mathbf{y}} = X\mathbf{w}$.</p>

<h2>Transpose</h2>
<p>$A^T$ swaps rows and columns: $(A^T)_{ij} = A_{ji}$. A useful rule: $(AB)^T = B^TA^T$. The matrix $X^TX$ (features × features) appears in regression and covariance.</p>

<h2>Identity and inverse</h2>
<p>The identity $I$ has 1s on the diagonal and 0s elsewhere; $AI = IA = A$. A square matrix $A$ is <b>invertible</b> if there is $A^{-1}$ with $AA^{-1} = I$. For a $2\times2$ matrix:</p>
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$
<p>The number $ad - bc$ is the <b>determinant</b>. If it is 0, the matrix is <b>singular</b> and has no inverse.</p>

<pre><code>import numpy as np
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)              # matrix product
print(A * B)              # element-wise (NOT the matrix product!)
print(A.T)                # transpose
print(np.linalg.det(A))   # -2.0
print(np.linalg.inv(A))   # inverse</code></pre>`,
  quiz: [
    { q: R`$A$ is $5\times3$ and $B$ is $3\times2$. What is the shape of $AB$?`, options: ["3×3", "5×2", "2×5", "Not defined"], answer: 1, explain: "Outer dimensions: 5 rows from A, 2 columns from B." },
    { q: R`Which matrix has no inverse? $\begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}$ or $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$`, options: ["The first", "The second", "Both", "Neither"], answer: 0, explain: R`Determinant of the first: $2\cdot2 - 4\cdot1 = 0$, so it is singular.` }
  ]
},
{
  id: "linear-transformations",
  title: "Linear Transformations",
  summary: "Every matrix is a function that stretches, rotates, shears or flattens space.",
  tags: ["transformation", "determinant", "rotation"],
  body: R`
<p>Multiplying a vector by a matrix, $\mathbf{y} = A\mathbf{x}$, is a function from one space to another. It is <b>linear</b>, meaning</p>
$$A(\mathbf{x} + \mathbf{z}) = A\mathbf{x} + A\mathbf{z}, \qquad A(c\,\mathbf{x}) = c\,A\mathbf{x}$$
<p>Grid lines stay straight, parallel and evenly spaced, and the origin stays fixed.</p>

<h2>Read a matrix by its columns</h2>
<p>The columns of $A$ tell you where the basis vectors $\mathbf{e}_1 = [1,0]$ and $\mathbf{e}_2 = [0,1]$ land. Everything else follows by linearity.</p>
<table>
<tr><th>Transformation</th><th>Matrix</th></tr>
<tr><td>Scale x by 2</td><td>$\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$</td></tr>
<tr><td>Rotate by $\theta$</td><td>$\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$</td></tr>
<tr><td>Shear</td><td>$\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$</td></tr>
<tr><td>Project onto the x-axis</td><td>$\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$</td></tr>
</table>
<div data-demo="matrix"></div>

<h2>The determinant, geometrically</h2>
<p>$|\det A|$ is the factor by which $A$ scales areas (volumes in higher dimensions). A negative determinant means orientation flips (a mirror). $\det A = 0$ means space is squashed into a lower dimension — information is lost, so the transformation cannot be undone.</p>

<h2>Composition</h2>
<p>Applying $B$ and then $A$ is the single matrix $AB$ (read right to left). A neural network without activation functions is just a product of matrices — which is why non-linear activations are needed for it to learn anything beyond a linear map.</p>

<div class="box tip"><p><b>Data-science view:</b> standardizing features, rotating data onto principal components (PCA), and every dense layer in a neural network are linear transformations.</p></div>`,
  quiz: [
    { q: R`Where does $A = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$ send $\mathbf{e}_2 = [0, 1]$?`, options: ["[3, 0]", "[1, 2]", "[0, 2]", "[3, 1]"], answer: 1, explain: R`$A\mathbf{e}_2$ is the second column of $A$: $[1, 2]$.` },
    { q: R`A $2\times2$ matrix has determinant $-3$. What does it do to the area of a shape?`, options: ["Shrinks it to 1/3", "Triples it and flips orientation", "Makes it zero", "Nothing"], answer: 1, explain: R`$|\det| = 3$ scales area by 3; the minus sign means a reflection.` }
  ]
},
{
  id: "linear-systems",
  title: "Systems of Linear Equations",
  summary: "Solving Ax = b — and why least squares is what regression really does.",
  tags: ["system", "least squares", "normal equation", "regression", "gaussian elimination"],
  body: R`
<p>A system of linear equations</p>
$$\begin{aligned} 2x + y &= 5 \\ x - 3y &= -1 \end{aligned}$$
<p>can be written as one matrix equation $A\mathbf{x} = \mathbf{b}$:</p>
$$\begin{bmatrix} 2 & 1 \\ 1 & -3 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 5 \\ -1 \end{bmatrix}$$

<h2>Three possible outcomes</h2>
<ul>
  <li><b>One solution</b> — $A$ is square and invertible: $\mathbf{x} = A^{-1}\mathbf{b}$. (Here $x = 2, y = 1$.)</li>
  <li><b>No solution</b> — the equations contradict each other (parallel lines).</li>
  <li><b>Infinitely many</b> — some equations are redundant (the same line).</li>
</ul>

<h2>Gaussian elimination</h2>
<p>By hand, you eliminate variables: subtract multiples of one equation from another until the system is triangular, then substitute back. Computers use the same idea (LU decomposition) — and almost never compute $A^{-1}$ explicitly, because solving directly is faster and more accurate.</p>

<h2>Least squares: when there is no exact solution</h2>
<p>In regression you have many more samples than features (a tall matrix $X$), so $X\mathbf{w} = \mathbf{y}$ usually has no exact solution. Instead you find the $\mathbf{w}$ that minimizes the squared error $\|X\mathbf{w} - \mathbf{y}\|^2$. The answer satisfies the <b>normal equations</b>:</p>
$$X^TX\,\mathbf{w} = X^T\mathbf{y} \quad\Longrightarrow\quad \mathbf{w} = (X^TX)^{-1}X^T\mathbf{y}$$
<p>This is the closed-form solution of ordinary linear regression.</p>

<pre><code>import numpy as np
A = np.array([[2, 1], [1, -3]])
b = np.array([5, -1])
print(np.linalg.solve(A, b))           # [2. 1.]

# least squares: fit y = w0 + w1*x
x = np.array([1, 2, 3, 4, 5])
y = np.array([2.1, 3.9, 6.2, 7.8, 10.1])
X = np.column_stack([np.ones_like(x), x])   # add intercept column
w, *_ = np.linalg.lstsq(X, y, rcond=None)
print(w)                                    # approx [0.05, 1.99]</code></pre>`,
  quiz: [
    { q: "Why does linear regression use least squares instead of solving Xw = y exactly?", options: ["Least squares is always exact", "With more samples than features, there is usually no exact solution", "Matrices cannot be inverted", "To make the model non-linear"], answer: 1, explain: "A tall system is overdetermined; least squares finds the best approximate fit." },
    { q: R`Solve: $x + y = 4$, $x - y = 2$.`, options: ["x=2, y=2", "x=3, y=1", "x=1, y=3", "No solution"], answer: 1, explain: "Adding the equations gives 2x = 6, so x = 3 and y = 1." }
  ]
},
{
  id: "eigen",
  title: "Eigenvalues & Eigenvectors",
  summary: "The special directions a matrix only stretches — the key to PCA.",
  tags: ["eigenvalue", "eigenvector", "pca", "covariance"],
  body: R`
<p>Most vectors change direction when multiplied by a matrix. An <b>eigenvector</b> $\mathbf{v}$ of $A$ is a non-zero vector that only gets scaled:</p>
$$A\mathbf{v} = \lambda\mathbf{v}$$
<p>The scale factor $\lambda$ is the <b>eigenvalue</b>. If $\lambda = 3$, vectors in that direction triple; if $\lambda = 0.5$, they halve; if $\lambda \lt 0$, they flip.</p>
<div data-demo="eigen"></div>

<h2>Finding them</h2>
<p>$A\mathbf{v} = \lambda\mathbf{v}$ means $(A - \lambda I)\mathbf{v} = \mathbf{0}$ has a non-zero solution, so $A - \lambda I$ must be singular:</p>
$$\det(A - \lambda I) = 0$$
<p><b>Example:</b> $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$.</p>
$$\det\begin{bmatrix} 2-\lambda & 1 \\ 1 & 2-\lambda \end{bmatrix} = (2-\lambda)^2 - 1 = 0 \;\Rightarrow\; \lambda = 3 \text{ or } \lambda = 1$$
<p>For $\lambda = 3$: $(A - 3I)\mathbf{v} = 0$ gives $\mathbf{v} = [1, 1]$. For $\lambda = 1$: $\mathbf{v} = [1, -1]$.</p>

<h2>Useful facts</h2>
<ul>
  <li>The sum of eigenvalues = the trace (sum of the diagonal); the product = the determinant.</li>
  <li>A <b>symmetric</b> matrix (like a covariance matrix) has real eigenvalues and orthogonal eigenvectors.</li>
</ul>

<h2>PCA in one paragraph</h2>
<p>Principal Component Analysis computes the covariance matrix of centered data, $\Sigma = \frac{1}{n-1}X^TX$. Its eigenvectors are the <b>principal components</b> — directions of maximum variance — and each eigenvalue is the variance along that direction. Keeping the top $k$ eigenvectors and projecting the data onto them reduces dimensionality while keeping most of the information.</p>

<pre><code>import numpy as np
A = np.array([[2, 1], [1, 2]])
vals, vecs = np.linalg.eig(A)
print(vals)   # [3. 1.]
print(vecs)   # columns are unit eigenvectors

# PCA by hand
X = np.random.randn(200, 3) @ np.array([[3, 0, 0], [1, 1, 0], [0, 0, 0.2]])
Xc = X - X.mean(axis=0)
cov = np.cov(Xc, rowvar=False)
vals, vecs = np.linalg.eigh(cov)          # eigh: for symmetric matrices
order = np.argsort(vals)[::-1]
print(vals[order] / vals.sum())           # explained variance ratio
X2 = Xc @ vecs[:, order[:2]]              # project to 2 dimensions</code></pre>`,
  quiz: [
    { q: R`If $A\mathbf{v} = 4\mathbf{v}$, then…`, options: ["v is an eigenvector with eigenvalue 4", "A = 4", "v = 4", "det A = 4"], answer: 0, explain: "That is exactly the definition of an eigenpair." },
    { q: "In PCA, the eigenvalue of a principal component tells you…", options: ["the number of samples", "the variance of the data along that direction", "the mean of the feature", "the correlation with the target"], answer: 1, explain: "Larger eigenvalue = more variance captured by that component." }
  ]
},
{
  id: "svd",
  title: "Singular Value Decomposition (SVD)",
  summary: "Any matrix = rotate × stretch × rotate. Used for compression, PCA and recommendations.",
  tags: ["svd", "low rank", "compression", "recommender"],
  body: R`
<p>Eigen-decomposition only works for some square matrices. The <b>SVD</b> works for <i>every</i> matrix $A$ ($m \times n$):</p>
$$A = U\,\Sigma\,V^T$$
<ul>
  <li>$U$ ($m\times m$): orthogonal — its columns are the <b>left singular vectors</b>.</li>
  <li>$\Sigma$ ($m\times n$): diagonal, with <b>singular values</b> $\sigma_1 \ge \sigma_2 \ge \dots \ge 0$.</li>
  <li>$V$ ($n\times n$): orthogonal — its columns are the <b>right singular vectors</b>.</li>
</ul>
<p>Geometrically: rotate ($V^T$), stretch along the axes ($\Sigma$), rotate again ($U$).</p>

<h2>Connection to eigenvalues</h2>
<p>The columns of $V$ are eigenvectors of $A^TA$, and $\sigma_i^2$ are its eigenvalues. That is why PCA is usually computed with SVD of the centered data matrix: it is more numerically stable than forming the covariance matrix.</p>

<h2>Low-rank approximation</h2>
<p>Keep only the $k$ largest singular values:</p>
$$A \approx A_k = \sum_{i=1}^{k} \sigma_i\,\mathbf{u}_i\mathbf{v}_i^T$$
<p>The Eckart–Young theorem says $A_k$ is the best rank-$k$ approximation of $A$. This is used for:</p>
<ul>
  <li><b>Image compression</b> — store $k(m+n+1)$ numbers instead of $mn$.</li>
  <li><b>Recommender systems</b> — a sparse user × item rating matrix is approximated by a few latent "taste" factors.</li>
  <li><b>Latent Semantic Analysis</b> — finding topics in a document × word matrix.</li>
  <li><b>Noise reduction</b> — small singular values often carry mostly noise.</li>
</ul>

<pre><code>import numpy as np
A = np.random.rand(100, 50)
U, s, Vt = np.linalg.svd(A, full_matrices=False)
k = 10
A_k = U[:, :k] @ np.diag(s[:k]) @ Vt[:k, :]
err = np.linalg.norm(A - A_k) / np.linalg.norm(A)
print(f"relative error with rank {k}: {err:.3f}")
print("energy kept:", (s[:k]**2).sum() / (s**2).sum())</code></pre>`,
  quiz: [
    { q: "Which matrices have an SVD?", options: ["Only square matrices", "Only symmetric matrices", "Every real matrix", "Only invertible matrices"], answer: 2, explain: "That is the main advantage of the SVD over eigen-decomposition." },
    { q: "To compress a matrix with SVD, you keep…", options: ["the smallest singular values", "the largest singular values", "only U", "the diagonal of A"], answer: 1, explain: "The largest singular values carry most of the matrix's 'energy'." }
  ]
},
{
  id: "norms",
  title: "Vector Norms",
  summary: "Different ways to measure the size of a vector — and how they power regularization.",
  tags: ["norm", "l1", "l2", "regularization", "lasso", "ridge"],
  body: R`
<p>A <b>norm</b> measures the size of a vector. The general family is the $L_p$ norm:</p>
$$\|\mathbf{x}\|_p = \left(\sum_i |x_i|^p\right)^{1/p}$$

<table>
<tr><th>Norm</th><th>Formula</th><th>For [3, −4]</th></tr>
<tr><td>$L_1$ (Manhattan)</td><td>$\sum |x_i|$</td><td>7</td></tr>
<tr><td>$L_2$ (Euclidean)</td><td>$\sqrt{\sum x_i^2}$</td><td>5</td></tr>
<tr><td>$L_\infty$ (max)</td><td>$\max_i |x_i|$</td><td>4</td></tr>
<tr><td>$L_0$ ("count")</td><td>number of non-zero entries</td><td>2</td></tr>
</table>
<p>($L_0$ is not a true norm, but it is used to describe sparsity.)</p>

<h2>The unit ball</h2>
<p>The set of vectors with norm 1 looks different for each norm in 2D: a diamond for $L_1$, a circle for $L_2$, a square for $L_\infty$. The corners of the $L_1$ diamond sit on the axes — this is why $L_1$ produces sparse solutions.</p>

<h2>Regularization</h2>
<p>To prevent overfitting, models add a penalty on the size of the weights:</p>
$$\text{Ridge: } \min_\mathbf{w} \|X\mathbf{w} - \mathbf{y}\|_2^2 + \lambda\|\mathbf{w}\|_2^2 \qquad \text{Lasso: } \min_\mathbf{w} \|X\mathbf{w} - \mathbf{y}\|_2^2 + \lambda\|\mathbf{w}\|_1$$
<ul>
  <li><b>Ridge ($L_2$)</b> shrinks all weights smoothly toward zero.</li>
  <li><b>Lasso ($L_1$)</b> pushes many weights to exactly zero — automatic feature selection.</li>
  <li><b>Elastic Net</b> mixes both.</li>
</ul>

<pre><code>import numpy as np
x = np.array([3, -4])
print(np.linalg.norm(x, 1))       # 7.0
print(np.linalg.norm(x))          # 5.0  (L2 is the default)
print(np.linalg.norm(x, np.inf))  # 4.0</code></pre>`,
  quiz: [
    { q: R`What is $\|[1, -2, 2]\|_2$?`, options: ["5", "3", "1", "9"], answer: 1, explain: R`$\sqrt{1 + 4 + 4} = 3$.` },
    { q: "Which regularization tends to set some weights to exactly zero?", options: ["L2 (Ridge)", "L1 (Lasso)", "Neither", "Both equally"], answer: 1, explain: "The corners of the L1 ball lie on the axes, so the optimum often lands where some coordinates are 0." }
  ]
},
{
  id: "distances",
  title: "Measures of Distance",
  summary: "Euclidean, Manhattan, cosine and more — the core of kNN, clustering and search.",
  tags: ["distance", "euclidean", "manhattan", "cosine", "knn", "clustering", "mahalanobis", "jaccard"],
  body: R`
<p>Many algorithms — k-nearest neighbours, k-means, hierarchical clustering, recommender and vector search — rely on a notion of how far apart two data points are.</p>

<h2>Common distances</h2>
<table>
<tr><th>Name</th><th>Formula</th><th>Good for</th></tr>
<tr><td>Euclidean</td><td>$\sqrt{\sum (x_i - y_i)^2}$</td><td>Continuous, scaled features</td></tr>
<tr><td>Manhattan</td><td>$\sum |x_i - y_i|$</td><td>Grid-like data, robust to outliers</td></tr>
<tr><td>Minkowski</td><td>$\left(\sum |x_i - y_i|^p\right)^{1/p}$</td><td>Generalizes both ($p=1, 2$)</td></tr>
<tr><td>Chebyshev</td><td>$\max_i |x_i - y_i|$</td><td>Worst single difference</td></tr>
<tr><td>Cosine distance</td><td>$1 - \dfrac{\mathbf{x}\cdot\mathbf{y}}{\|\mathbf{x}\|\|\mathbf{y}\|}$</td><td>Text, embeddings — direction matters, not size</td></tr>
<tr><td>Hamming</td><td>number of positions that differ</td><td>Binary / categorical strings</td></tr>
<tr><td>Jaccard</td><td>$1 - \dfrac{|A \cap B|}{|A \cup B|}$</td><td>Sets (e.g. items bought)</td></tr>
</table>

<h2>Mahalanobis distance</h2>
<p>Euclidean distance ignores correlations and scale. Mahalanobis distance accounts for them using the covariance matrix $\Sigma$:</p>
$$d_M(\mathbf{x}, \boldsymbol{\mu}) = \sqrt{(\mathbf{x} - \boldsymbol{\mu})^T\Sigma^{-1}(\mathbf{x} - \boldsymbol{\mu})}$$
<p>It is widely used for outlier detection.</p>

<div class="box warn"><p><b>Always scale first.</b> If one feature is income (tens of thousands) and another is age (tens), Euclidean distance is dominated by income. Standardize features (mean 0, std 1) before using distance-based methods.</p></div>

<pre><code>from scipy.spatial import distance
a, b = [1, 2, 3], [4, 0, 3]
print(distance.euclidean(a, b))   # 3.606
print(distance.cityblock(a, b))   # 5  (Manhattan)
print(distance.cosine(a, b))      # cosine distance
print(distance.jaccard([1,0,1,1], [1,1,0,1]))  # 0.5</code></pre>`,
  quiz: [
    { q: "Two documents use the same words in the same proportions, but one is 10× longer. Which distance treats them as nearly identical?", options: ["Euclidean", "Manhattan", "Cosine", "Chebyshev"], answer: 2, explain: "Cosine depends only on direction, not on vector length." },
    { q: R`Manhattan distance between $[1, 5]$ and $[4, 1]$?`, options: ["5", "7", "25", "3"], answer: 1, explain: R`$|1-4| + |5-1| = 3 + 4 = 7$.` }
  ]
}
  ]
});
})();
