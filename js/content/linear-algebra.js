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
  summary: "A vector is an ordered list of numbers, the basic way to store one data point.",
  tags: ["vector", "feature", "numpy"],
  body: R`
<p>In data science, almost every observation becomes a <b>vector</b>: an ordered list of numbers, one per feature. A house with <b>3</b> bedrooms, <b>120</b> m² and age <b>15</b> can be written as</p>
$$\mathbf{x} = \begin{bmatrix} 3 \\ 120 \\ 15 \end{bmatrix} \in \mathbb{R}^3$$
<p>The superscript <b>3</b> says the vector lives in 3-dimensional space. A dataset with $n$ features is a cloud of points in $\mathbb{R}^n$. Order matters: swapping bedrooms and age gives a different meaning, even if the numbers look similar.</p>

<h2>Two ways to picture a vector</h2>
<ul>
  <li><b>A point</b> in space — the coordinates of one data sample.</li>
  <li><b>An arrow</b> from the origin — a direction and a length (a change, a gradient, or a direction of variation).</li>
</ul>
<p>Both views are useful. Clustering treats rows as points. Gradient descent treats the update as an arrow that points “downhill” in the loss landscape.</p>

<h2>Basic operations</h2>
<p><b>Addition</b> is component-wise, and <b>scalar multiplication</b> stretches (or shrinks) the vector:</p>
$$\begin{bmatrix} 1 \\ 2 \end{bmatrix} + \begin{bmatrix} 3 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ 1 \end{bmatrix}, \qquad 2.5\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 2.5 \\ 5 \end{bmatrix}$$
<p>Geometrically, adding vectors means placing them tip-to-tail. Multiplying by a negative number flips the direction and keeps the length when the factor is $-1$. Subtraction $\mathbf{a} - \mathbf{b}$ is the displacement from $\mathbf{b}$ to $\mathbf{a}$.</p>
<div data-demo="vectors"></div>

<h2>Worked example</h2>
<p>Take $\mathbf{u} = [2, -1]$ and $\mathbf{v} = [1, 4]$. Then $\mathbf{u} + \mathbf{v} = [3, 3]$, $3\mathbf{u} = [6, -3]$, and $\mathbf{u} - \mathbf{v} = [1, -5]$. The zero vector $[0, 0]$ is the only vector with length <b>0</b>; adding it changes nothing.</p>

<h2>Length (magnitude)</h2>
<p>The Euclidean length comes from the Pythagorean theorem:</p>
$$\|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + \dots + x_n^2}$$
<p>For $\mathbf{x} = [3, 4]$, $\|\mathbf{x}\| = \sqrt{9 + 16} = \mathbf{5}$. A <b>unit vector</b> has length <b>1</b>; you get one by dividing by the length ($\mathbf{x}/\|\mathbf{x}\|$), which keeps only the direction. Here $[3, 4]/5 = [0.6, 0.8]$.</p>

<h2>Why it matters</h2>
<p>Features, word embeddings, image pixels, model weights and gradients are all vectors. Once a row is a vector, geometry — distance, angle, direction — becomes a tool for analysis, similarity search and optimisation.</p>

<h2>Try it in Python</h2>
<pre><code>import numpy as np

x = np.array([3, 4])
y = np.array([1, -2])

print(x + y)                  # [4 2]
print(2 * x)                  # [6 8]
print(x - y)                  # [2 6]
print(np.linalg.norm(x))      # 5.0
print(x / np.linalg.norm(x))  # unit vector [0.6 0.8]</code></pre>`,
  quiz: [
    { q: R`What is the length of $\mathbf{v} = [6, 8]$?`, options: ["14", "10", "48", "100"], answer: 1, explain: R`$\sqrt{36 + 64} = \sqrt{100} = 10$.` },
    { q: R`What does multiplying a vector by $-1$ do?`, options: ["Doubles its length", "Makes it a unit vector", "Flips its direction, keeps its length", "Rotates it by 90°"], answer: 2, explain: "Every component changes sign, so the arrow points the opposite way with the same length." },
    { q: R`What is $[1, 2] + [3, 4]$?`, options: [R`$[4, 6]$`, R`$[3, 8]$`, R`$[4, 8]$`, R`$[1, 6]$`], answer: 0, explain: R`Add component-wise: $[1+3, 2+4] = [4, 6]$.` },
    { q: R`What is $3 \cdot [2, -1]$?`, options: [R`$[6, -3]$`, R`$[5, 2]$`, R`$[6, -1]$`, R`$[2, -3]$`], answer: 0, explain: R`Multiply each component by 3: $[6, -3]$.` },
    { q: R`What is the length of $[3, 4]$?`, options: ["7", "5", "12", "25"], answer: 1, explain: R`$\sqrt{3^2 + 4^2} = \sqrt{9+16} = 5$.` },
    { q: "A unit vector has length...", options: ["0", "1", "2", "any value"], answer: 1, explain: "By definition, a unit vector has length (norm) 1." },
    { q: R`Which vector has the same direction as $[2, 4]$ but length 1?`, options: [R`$[1, 2]$`, R`$[\frac{1}{\sqrt{20}}, \frac{2}{\sqrt{20}}]$`, R`$[0.2, 0.4]$`, R`$[2, 4]$`], answer: 1, explain: R`Divide by its length $\sqrt{20}$ to get a unit vector in the same direction.` },
    { q: R`What is $[5, 0] - [2, 3]$?`, options: [R`$[3, -3]$`, R`$[7, 3]$`, R`$[3, 3]$`, R`$[-3, 3]$`], answer: 0, explain: R`Subtract component-wise: $[5-2, 0-3] = [3, -3]$.` },
    { q: "In data science, a feature vector for a house might contain...", options: ["only the price", "numbers like size, rooms, and age", "a picture only", "just the address text"], answer: 1, explain: "A feature vector collects numeric features describing an item, such as size, rooms, and age." },
    { q: R`What is the length of the zero vector $[0, 0, 0]$?`, options: ["1", "3", "0", "undefined"], answer: 2, explain: R`$\sqrt{0^2+0^2+0^2} = 0$.` }
  ]
},
{
  id: "linear-combinations",
  title: "Linear Combinations & Span",
  summary: "Scaling and adding vectors, and which space you can reach that way.",
  tags: ["span", "basis", "independence", "rank"],
  body: R`
<p>A <b>linear combination</b> of vectors $\mathbf{v}_1, \dots, \mathbf{v}_k$ is any vector of the form</p>
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_k\mathbf{v}_k$$
<p>where the $c_i$ are scalars (ordinary numbers). Scaling and adding are the only allowed moves. A linear regression prediction $\hat{y} = w_1x_1 + w_2x_2 + \dots$ is exactly a linear combination of the feature columns, with the weights as the coefficients.</p>

<h2>Worked example</h2>
<p>Let $\mathbf{a} = [1, 0]$ and $\mathbf{b} = [0, 1]$. Then $2\mathbf{a} + 3\mathbf{b} = [2, 3]$. With $\mathbf{u} = [1, 2]$ and $\mathbf{v} = [2, 4]$, every combination $c_1\mathbf{u} + c_2\mathbf{v}$ collapses onto the same line, because $\mathbf{v} = 2\mathbf{u}$. You never leave that line no matter which scalars you pick.</p>

<h2>Span</h2>
<p>The <b>span</b> of a set of vectors is every vector you can build from them using linear combinations.</p>
<ul>
  <li>The span of $[1,0]$ and $[0,1]$ is the whole plane $\mathbb{R}^2$.</li>
  <li>The span of $[1,2]$ and $[2,4]$ is only a line, because the second is just $2\times$ the first.</li>
  <li>The span of a single non-zero vector is a line through the origin.</li>
</ul>
<p>If your feature columns only span a lower-dimensional subspace, the model cannot “see” directions outside that subspace.</p>

<h2>Linear independence</h2>
<p>Vectors are <b>linearly independent</b> if none of them can be written as a combination of the others. Formally, the only solution of $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k = \mathbf{0}$ is all $c_i = 0$. Dependent vectors waste capacity: they repeat information already present in the others.</p>
<div class="box warn"><p><b>Multicollinearity:</b> if one feature is (almost) a linear combination of others, e.g. <code>total = part_a + part_b</code>, the feature columns are dependent. Linear regression then has no unique solution and its coefficients become unstable.</p></div>

<h2>Basis, dimension and rank</h2>
<p>A <b>basis</b> is a set of independent vectors that spans the space. Every vector then has exactly one set of coordinates in that basis. The number of basis vectors is the <b>dimension</b>. The <b>rank</b> of a matrix is the dimension of the span of its columns — how many truly independent directions the data contains. A $3\times3$ matrix with rank <b>2</b> has only two independent columns; one column is redundant.</p>

<h2>Where you use this</h2>
<ul>
  <li><b>Feature engineering:</b> dropping or combining dependent columns reduces noise and stabilises fits.</li>
  <li><b>Embeddings and PCA:</b> you rewrite points in a new basis of important directions.</li>
  <li><b>Neural nets:</b> each dense layer builds linear combinations of its inputs before a non-linearity.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>import numpy as np
A = np.array([[1, 2, 3],
              [2, 4, 6],
              [1, 0, 1]])
print(np.linalg.matrix_rank(A))   # 2  (row 2 = 2 * row 1)
a, b = np.array([1, 0]), np.array([0, 1])
print(2 * a + 3 * b)              # [2 3]</code></pre>`,
  quiz: [
    { q: R`Are $[1, 2]$ and $[-3, -6]$ linearly independent?`, options: ["Yes", "No"], answer: 1, explain: R`$[-3,-6] = -3\cdot[1,2]$, so they lie on the same line and span only that line.` },
    { q: "A dataset has 10 feature columns but its feature matrix has rank 7. What does this tell you?", options: ["There are 7 rows", "3 features are linear combinations of the others", "The data has missing values", "The model will be 70% accurate"], answer: 1, explain: "Only 7 independent directions exist; the remaining 3 columns add no new linear information." },
    { q: R`What is $2[1, 0] + 3[0, 1]$?`, options: [R`$[2, 3]$`, R`$[5, 0]$`, R`$[3, 2]$`, R`$[6, 0]$`], answer: 0, explain: R`$[2,0] + [0,3] = [2,3]$.` },
    { q: R`The span of $[1, 0]$ and $[0, 1]$ in $\mathbb{R}^2$ is...`, options: ["a line", "a point", "all of R^2", "a plane in R^3"], answer: 2, explain: "Two independent vectors in 2D span the entire 2D plane." },
    { q: "Two vectors are linearly dependent if...", options: ["they have the same length", "one is a scalar multiple of the other", "they are perpendicular", "both are unit vectors"], answer: 1, explain: "Linear dependence means one vector can be written as a combination/scalar multiple of the others." },
    { q: R`Can you write $[3, 3]$ as a linear combination of $[1, 1]$?`, options: ["No", "Yes, 3 times [1,1]", "Yes, [1,1]+[2,2]", "Only with two vectors"], answer: 1, explain: R`$[3,3] = 3\cdot[1,1]$, so yes.` },
    { q: "The rank of a matrix is...", options: ["the number of rows", "the number of columns", "the number of linearly independent columns", "the total number of entries"], answer: 2, explain: "Rank counts how many independent directions the columns (or rows) provide." },
    { q: R`Do $[1, 0]$ and $[2, 0]$ span all of $\mathbb{R}^2$?`, options: ["Yes", "No, they span only a line", "No, they span a point", "Yes, if scaled"], answer: 1, explain: "Both lie on the x-axis; their combinations can only produce vectors of the form [a, 0]." },
    { q: "Adding a linearly dependent column to a feature matrix...", options: ["increases rank", "decreases rank", "does not increase rank", "makes it invertible"], answer: 2, explain: "A dependent column adds no new independent direction, so rank stays the same." },
    { q: R`The standard basis for $\mathbb{R}^3$ has how many vectors?`, options: ["2", "3", "9", "1"], answer: 1, explain: "R^3 has three basis vectors: [1,0,0], [0,1,0], [0,0,1]." }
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
<p>Worked example: $[1, 3, -2]\cdot[4, 0, 5] = 1\cdot4 + 3\cdot0 + (-2)\cdot5 = 4 + 0 - 10 = \mathbf{-6}$. Another quick check: $[2, -1]\cdot[3, 4] = 6 - 4 = \mathbf{2}$.</p>

<h2>The geometric meaning</h2>
$$\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$$
<ul>
  <li>Positive → the angle is under <b>90°</b> (similar direction).</li>
  <li>Zero → the vectors are <b>orthogonal</b> (perpendicular).</li>
  <li>Negative → the angle is over <b>90°</b> (opposite-ish directions).</li>
</ul>
<p>Rearranging gives cosine similarity: $\cos\theta = (\mathbf{a}\cdot\mathbf{b}) / (\|\mathbf{a}\|\|\mathbf{b}\|)$. It ignores length and keeps only alignment — useful when document length should not dominate similarity. A vector dotted with itself is its squared length: $\mathbf{v}\cdot\mathbf{v} = \|\mathbf{v}\|^2$.</p>
<div data-demo="dot"></div>

<h2>Projection</h2>
<p>The projection of $\mathbf{b}$ onto $\mathbf{a}$ is the “shadow” of $\mathbf{b}$ along $\mathbf{a}$:</p>
$$\text{proj}_{\mathbf{a}}\mathbf{b} = \frac{\mathbf{a}\cdot\mathbf{b}}{\mathbf{a}\cdot\mathbf{a}}\,\mathbf{a}$$
<p>Example: project $\mathbf{b} = [2, 2]$ onto $\mathbf{a} = [2, 0]$. Then $\mathbf{a}\cdot\mathbf{b} = 4$, $\mathbf{a}\cdot\mathbf{a} = 4$, so the projection is $1\cdot\mathbf{a} = [2, 0]$. The leftover $[0, 2]$ is orthogonal to $\mathbf{a}$.</p>
<p>Projections sit at the heart of least-squares regression (the prediction is the projection of $\mathbf{y}$ onto the span of the features) and of PCA (projecting data onto the main directions of variation).</p>

<h2>Where you use this</h2>
<ul>
  <li><b>Linear models:</b> $\hat{y} = \mathbf{w}\cdot\mathbf{x} + b$.</li>
  <li><b>Neural networks:</b> each neuron computes a dot product, then a non-linearity.</li>
  <li><b>Similarity search:</b> cosine similarity of embeddings is a normalised dot product.</li>
</ul>
<p>If two feature vectors are nearly orthogonal, changing one weight barely interacts with the other feature in a linear score. If they are nearly parallel, the features are redundant for that linear score — the same idea as multicollinearity, seen through angles.</p>

<h2>Try it in Python</h2>
<pre><code>import numpy as np
a, b = np.array([1, 3, -2]), np.array([4, 0, 5])
print(a @ b)                       # -6
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print(np.degrees(np.arccos(cos)))  # angle in degrees
print(a @ a)                       # squared length
# projection of b onto a
proj = ((a @ b) / (a @ a)) * a
print(proj)</code></pre>`,
  quiz: [
    { q: R`Compute $[2, -1, 4]\cdot[3, 5, 1]$.`, options: ["5", "9", "11", "15"], answer: 0, explain: R`$6 - 5 + 4 = 5$.` },
    { q: "The dot product of two non-zero vectors is 0. The vectors are…", options: ["parallel", "identical", "orthogonal", "unit vectors"], answer: 2, explain: R`$\cos\theta = 0$ means $\theta = 90°$.` },
    { q: R`What is $[1, 0] \cdot [0, 1]$?`, options: ["1", "0", "-1", "2"], answer: 1, explain: R`$1*0 + 0*1 = 0$. Perpendicular vectors have dot product 0.` },
    { q: R`What is $[3, 2] \cdot [1, 4]$?`, options: ["11", "14", "10", "24"], answer: 0, explain: R`$3*1 + 2*4 = 3 + 8 = 11$.` },
    { q: "If the dot product of two vectors is positive, the angle between them is...", options: ["exactly 90 degrees", "more than 90 degrees", "less than 90 degrees", "180 degrees"], answer: 2, explain: "A positive dot product means cos(theta) > 0, so the angle is acute (less than 90 degrees)." },
    { q: R`What is $[1, 2, 3] \cdot [1, 1, 1]$?`, options: ["3", "6", "123", "14"], answer: 1, explain: R`$1+2+3 = 6$.` },
    { q: "In a neural network, a neuron's pre-activation is often computed as...", options: ["a matrix determinant", "a dot product of weights and inputs", "the norm of the input", "a cross product"], answer: 1, explain: "The weighted sum w·x + b uses a dot product between weights and inputs." },
    { q: R`If $\mathbf{a}\cdot\mathbf{b} = 0$ and both are non-zero, they are...`, options: ["parallel", "orthogonal", "equal", "opposite"], answer: 1, explain: "Zero dot product means the vectors are at 90 degrees, i.e., orthogonal." },
    { q: R`What is the dot product of a vector with itself, $\mathbf{v}\cdot\mathbf{v}$?`, options: ["0", "the length of v", "the squared length of v", "1"], answer: 2, explain: R`$\mathbf{v}\cdot\mathbf{v} = \sum v_i^2 = \|\mathbf{v}\|^2$.` },
    { q: "Cosine similarity is based on...", options: ["vector length only", "the dot product normalized by lengths", "the determinant", "matrix rank"], answer: 1, explain: "Cosine similarity is (a·b)/(||a|| ||b||), which uses the dot product and lengths." }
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
<div class="box warn"><p>The inner dimensions must match ($n$), and in general $AB \neq BA$, order matters.</p></div>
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
    { q: R`Which matrix has no inverse? $\begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}$ or $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$`, options: ["The first", "The second", "Both", "Neither"], answer: 0, explain: R`Determinant of the first: $2\cdot2 - 4\cdot1 = 0$, so it is singular.` },
    { q: R`What is the shape of a matrix with 3 rows and 4 columns?`, options: ["4x3", "3x4", "12x1", "7x7"], answer: 1, explain: "Shape is written as rows x columns, so 3x4." },
    { q: R`Can you multiply a $2\times3$ matrix by a $2\times2$ matrix (in that order)?`, options: ["Yes, result is 2x2", "Yes, result is 3x2", "No", "Yes, result is 2x3"], answer: 2, explain: "Inner dimensions must match: 3 != 2, so the product is not defined." },
    { q: "The identity matrix $I$ has the property that...", options: ["AI = 0", "AI = A", "AI = I", "A + I = A"], answer: 1, explain: "Multiplying by the identity matrix leaves a matrix unchanged: AI = IA = A." },
    { q: R`What is the transpose of $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$?`, options: [R`$\begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$`, R`$\begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}$`, R`$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$`, R`$\begin{bmatrix} 2 & 1 \\ 4 & 3 \end{bmatrix}$`], answer: 0, explain: "Transpose swaps rows and columns: row 1 becomes column 1." },
    { q: "Matrix multiplication is generally...", options: ["commutative: AB = BA", "not commutative: AB may differ from BA", "only defined for square matrices", "the same as element-wise multiplication"], answer: 1, explain: "In general AB != BA; order matters in matrix multiplication." },
    { q: R`If $A$ is $2\times3$, what is the shape of $A^T$?`, options: ["2x3", "3x2", "2x2", "3x3"], answer: 1, explain: "Transposing swaps rows and columns, so 2x3 becomes 3x2." },
    { q: R`A matrix is invertible only if its determinant is...`, options: ["1", "0", "non-zero", "positive"], answer: 2, explain: "A non-zero determinant means the matrix is invertible (non-singular)." },
    { q: R`What is $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 5 \\ 7 \end{bmatrix}$?`, options: [R`$\begin{bmatrix} 7 \\ 5 \end{bmatrix}$`, R`$\begin{bmatrix} 5 \\ 7 \end{bmatrix}$`, R`$\begin{bmatrix} 0 \\ 0 \end{bmatrix}$`, R`$\begin{bmatrix} 12 \\ 12 \end{bmatrix}$`], answer: 1, explain: "The identity matrix leaves the vector unchanged." }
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
<p>Grid lines stay straight, parallel and evenly spaced, and the origin stays fixed. That is the geometric signature of linearity.</p>

<h2>Read a matrix by its columns</h2>
<p>The columns of $A$ tell you where the basis vectors $\mathbf{e}_1 = [1,0]$ and $\mathbf{e}_2 = [0,1]$ land. Everything else follows by linearity: if $\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2$, then $A\mathbf{x}$ is the same combination of the columns.</p>
<table>
<tr><th>Transformation</th><th>Matrix</th></tr>
<tr><td>Scale x by 2</td><td>$\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$</td></tr>
<tr><td>Rotate by $\theta$</td><td>$\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$</td></tr>
<tr><td>Shear</td><td>$\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$</td></tr>
<tr><td>Project onto the x-axis</td><td>$\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$</td></tr>
</table>
<div data-demo="matrix"></div>

<h2>Worked example</h2>
<p>Let $A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$ and $\mathbf{x} = [1, 2]$. Then $A\mathbf{x} = [2\cdot1 + 1\cdot2,\ 0\cdot1 + 3\cdot2] = [4, 6]$. The first column shows where $[1,0]$ goes ($[2,0]$); the second shows where $[0,1]$ goes ($[1,3]$).</p>

<h2>The determinant, geometrically</h2>
<p>$|\det A|$ is the factor by which $A$ scales areas (volumes in higher dimensions). For $A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$, $\det A = \mathbf{6}$, so areas grow by a factor of <b>6</b>. A negative determinant means orientation flips (a mirror). $\det A = 0$ means space is squashed into a lower dimension — information is lost, so the transformation cannot be undone.</p>

<h2>Composition</h2>
<p>Applying $B$ and then $A$ is the single matrix $AB$ (read right to left). Order matters: $AB$ and $BA$ are usually different. A neural network without activation functions is just a product of matrices, which collapses to one linear map — that is why non-linear activations are needed to learn richer functions.</p>

<h2>Why it matters</h2>
<p>Standardising features, rotating data onto principal components (PCA), and every dense layer in a neural network are linear transformations. Understanding columns, determinants and composition makes those recipes less mysterious.</p>

<h2>Try it in Python</h2>
<pre><code>import numpy as np
A = np.array([[2, 1], [0, 3]])
x = np.array([1, 2])
print(A @ x)              # [4 6]
print(np.linalg.det(A))   # 6.0
R = np.array([[0, -1], [1, 0]])  # 90° rotation
print(R @ np.array([1, 0]))      # [0 1]</code></pre>`,
  quiz: [
    { q: R`Where does $A = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$ send $\mathbf{e}_2 = [0, 1]$?`, options: ["[3, 0]", "[1, 2]", "[0, 2]", "[3, 1]"], answer: 1, explain: R`$A\mathbf{e}_2$ is the second column of $A$: $[1, 2]$.` },
    { q: R`A $2\times2$ matrix has determinant $-3$. What does it do to the area of a shape?`, options: ["Shrinks it to 1/3", "Triples it and flips orientation", "Makes it zero", "Nothing"], answer: 1, explain: R`$|\det| = 3$ scales area by 3; the minus sign means a reflection.` },
    { q: R`A matrix transformation $T(\mathbf{x}) = A\mathbf{x}$ always maps the zero vector to...`, options: ["itself (the zero vector)", "a unit vector", "the first column of A", "cannot tell"], answer: 0, explain: R`$A\mathbf{0} = \mathbf{0}$ for any matrix A.` },
    { q: R`Which matrix scales x by 2 and y by 3?`, options: [R`$\begin{bmatrix} 2&3\\3&2 \end{bmatrix}$`, R`$\begin{bmatrix} 2&0\\0&3 \end{bmatrix}$`, R`$\begin{bmatrix} 3&0\\0&2 \end{bmatrix}$`, R`$\begin{bmatrix} 1&2\\3&1 \end{bmatrix}$`], answer: 1, explain: "A diagonal matrix scales each axis by its diagonal entry." },
    { q: "If a 2x2 matrix has determinant 0, it maps the plane to...", options: ["the same plane", "a line or point", "a larger plane", "a 3D space"], answer: 1, explain: "Determinant 0 means the transformation collapses area, mapping to a lower-dimensional space (line or point)." },
    { q: R`The columns of a transformation matrix show...`, options: ["the eigenvalues", "where the basis vectors land", "the determinant", "the inverse"], answer: 1, explain: "Each column is the image of the corresponding standard basis vector." },
    { q: "Applying transformation B then A to vector x is written as...", options: ["BAx", "ABx", "A+Bx", "B+Ax"], answer: 1, explain: "Matrix multiplication composes right-to-left: A(Bx) = (AB)x, so AB means apply B then A." },
    { q: "A rotation matrix in 2D has determinant...", options: ["0", "1", "-1", "2"], answer: 1, explain: "A pure rotation preserves area and orientation, so its determinant is 1." },
    { q: "A reflection matrix in 2D has determinant...", options: ["0", "1", "-1", "2"], answer: 2, explain: "A reflection preserves area but flips orientation, so its determinant is -1." },
    { q: R`Where does the identity matrix send any vector $\mathbf{v}$?`, options: ["To the zero vector", "To v itself", "To -v", "To a unit vector"], answer: 1, explain: "The identity transformation leaves every vector unchanged." }
  ]
},
{
  id: "linear-systems",
  title: "Systems of Linear Equations",
  summary: "Solving Ax = b, and why least squares is what regression really does.",
  tags: ["system", "least squares", "normal equation", "regression", "gaussian elimination"],
  body: R`
<p>A system of linear equations</p>
$$\begin{aligned} 2x + y &= 5 \\ x - 3y &= -1 \end{aligned}$$
<p>can be written as one matrix equation $A\mathbf{x} = \mathbf{b}$:</p>
$$\begin{bmatrix} 2 & 1 \\ 1 & -3 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 5 \\ -1 \end{bmatrix}$$

<h2>Worked solution</h2>
<p>From the first equation, $y = 5 - 2x$. Substitute into the second: $x - 3(5 - 2x) = -1$ → $x - 15 + 6x = -1$ → $7x = 14$ → $x = \mathbf{2}$, then $y = \mathbf{1}$. Check: $2\cdot2 + 1 = 5$ and $2 - 3\cdot1 = -1$.</p>

<h2>Three possible outcomes</h2>
<ul>
  <li><b>One solution</b> — $A$ is square and invertible: $\mathbf{x} = A^{-1}\mathbf{b}$.</li>
  <li><b>No solution</b> — the equations contradict each other (parallel lines that never meet).</li>
  <li><b>Infinitely many</b> — some equations are redundant (the same line written twice).</li>
</ul>
<p>When $\det A = 0$, the square case falls into one of the last two outcomes; there is no unique inverse.</p>

<h2>Gaussian elimination</h2>
<p>By hand, you eliminate variables: subtract multiples of one equation from another until the system is triangular, then substitute back. Computers use the same idea (LU decomposition) and almost never form $A^{-1}$ explicitly, because solving $A\mathbf{x}=\mathbf{b}$ directly is faster and more numerically stable.</p>

<h2>Least squares: when there is no exact solution</h2>
<p>In regression you usually have many more samples than features (a tall matrix $X$), so $X\mathbf{w} = \mathbf{y}$ has no exact solution. Instead you find the $\mathbf{w}$ that minimises the squared error $\|X\mathbf{w} - \mathbf{y}\|^2$. That $\mathbf{w}$ satisfies the <b>normal equations</b>:</p>
$$X^TX\,\mathbf{w} = X^T\mathbf{y} \quad\Longrightarrow\quad \mathbf{w} = (X^TX)^{-1}X^T\mathbf{y}$$
<p>Geometrically, $X\mathbf{w}$ is the projection of $\mathbf{y}$ onto the column space of $X$. This is the closed-form solution of ordinary linear regression.</p>

<h2>Why it matters</h2>
<p>Almost every “fit a linear model” step is either solving a square system or solving a least-squares problem. Knowing when an exact solution exists — and what to do when it does not — is the bridge from algebra to regression.</p>

<h2>Try it in Python</h2>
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
    { q: R`Solve: $x + y = 4$, $x - y = 2$.`, options: ["x=2, y=2", "x=3, y=1", "x=1, y=3", "No solution"], answer: 1, explain: "Adding the equations gives 2x = 6, so x = 3 and y = 1." },
    { q: R`A system $A\mathbf{x}=\mathbf{b}$ has a unique solution when $A$ is square and...`, options: ["det(A)=0", "det(A) is non-zero", "b is zero", "A has more rows than columns"], answer: 1, explain: "A non-zero determinant means A is invertible, giving a unique solution x = A^{-1}b." },
    { q: "An overdetermined system (more equations than unknowns) usually has...", options: ["exactly one solution", "no exact solution", "infinitely many solutions", "a zero solution only"], answer: 1, explain: "More constraints than unknowns typically make the system inconsistent; least squares gives the best approximation." },
    { q: R`In the normal equations $X^T X \mathbf{w} = X^T \mathbf{y}$, the solution minimizes...`, options: [R`$\|X\mathbf{w}\|$`, R`$\|X\mathbf{w} - \mathbf{y}\|^2$`, R`$\|\mathbf{w}\|$`, R`$\det(X)$`], answer: 1, explain: "Least squares minimizes the squared error between predictions Xw and targets y." },
    { q: R`If two equations are the same line, the system has...`, options: ["no solution", "one solution", "infinitely many solutions", "exactly two solutions"], answer: 2, explain: "Every point on the line satisfies both equations, so there are infinitely many solutions." },
    { q: R`Solve: $2x = 8$.`, options: ["2", "4", "6", "16"], answer: 1, explain: "Divide both sides by 2: x = 4." },
    { q: "In linear regression, X is usually...", options: ["a square matrix with one row per feature", "a tall matrix with rows=samples and cols=features", "a vector of labels", "always invertible"], answer: 1, explain: "The design matrix has one row per sample and one column per feature, usually with more samples than features." },
    { q: R`If $A$ is singular, $A\mathbf{x}=\mathbf{b}$ may have...`, options: ["only one solution", "no solution or infinitely many", "exactly two solutions", "a negative solution only"], answer: 1, explain: "A singular matrix is not invertible; the system is either inconsistent or has infinitely many solutions." },
    { q: "Gaussian elimination is used to...", options: ["compute eigenvalues", "solve systems of linear equations", "compute SVD", "normalize vectors"], answer: 1, explain: "Gaussian elimination systematically solves linear systems by row-reducing the matrix." }
  ]
},
{
  id: "eigen",
  title: "Eigenvalues & Eigenvectors",
  summary: "The special directions a matrix only stretches, the key to PCA.",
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
<p>Principal Component Analysis computes the covariance matrix of centered data, $\Sigma = \frac{1}{n-1}X^TX$. Its eigenvectors are the <b>principal components</b>, directions of maximum variance, and each eigenvalue is the variance along that direction. Keeping the top $k$ eigenvectors and projecting the data onto them reduces dimensionality while keeping most of the information.</p>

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
    { q: "In PCA, the eigenvalue of a principal component tells you…", options: ["the number of samples", "the variance of the data along that direction", "the mean of the feature", "the correlation with the target"], answer: 1, explain: "Larger eigenvalue = more variance captured by that component." },
    { q: R`An eigenvector of $A$ is a non-zero vector $\mathbf{v}$ such that $A\mathbf{v}$ is...`, options: ["zero", "perpendicular to v", "a scalar multiple of v", "longer than v"], answer: 2, explain: R`By definition $A\mathbf{v} = \lambda\mathbf{v}$, so the direction stays on the same line.` },
    { q: R`If $A\mathbf{v} = -2\mathbf{v}$, the eigenvalue is...`, options: ["2", "-2", "1/2", "0"], answer: 1, explain: "The scalar multiple lambda is -2." },
    { q: "In PCA, principal components are...", options: ["random directions", "eigenvectors of the covariance matrix", "rows of the data matrix", "the class labels"], answer: 1, explain: "PCA uses eigenvectors of the covariance matrix; their eigenvalues indicate captured variance." },
    { q: "An eigenvalue of 0 means the matrix...", options: ["is identity", "is invertible", "is singular", "has only positive entries"], answer: 2, explain: "A zero eigenvalue means some non-zero vector maps to zero, so the matrix is singular." },
    { q: "The sum of eigenvalues of a matrix equals its...", options: ["determinant", "rank", "trace", "norm"], answer: 2, explain: "The trace (sum of diagonal entries) equals the sum of eigenvalues." },
    { q: "The product of eigenvalues of a matrix equals its...", options: ["trace", "determinant", "rank", "largest entry"], answer: 1, explain: "The determinant equals the product of eigenvalues." },
    { q: "Eigenvectors are only defined for...", options: ["any matrix", "square matrices", "rectangular matrices", "vectors only"], answer: 1, explain: "Eigenvalues/eigenvectors are defined for square matrices (n x n)." },
    { q: "If all eigenvalues of a symmetric matrix are positive, the matrix is...", options: ["singular", "positive definite", "orthogonal", "diagonal only"], answer: 1, explain: "All-positive eigenvalues for a symmetric matrix means it is positive definite." }
  ]
},
{
  id: "svd",
  title: "Singular Value Decomposition (SVD)",
  summary: "Any matrix = rotate × stretch × rotate. Used for compression, PCA and recommendations.",
  tags: ["svd", "low rank", "compression", "recommender"],
  body: R`
<p>Eigen-decomposition only works for some square matrices. The <b>SVD</b> works for <i>every</i> real matrix $A$ ($m \times n$), including tall or wide ones:</p>
$$A = U\,\Sigma\,V^T$$
<ul>
  <li>$U$ ($m\times m$): orthogonal; its columns are the <b>left singular vectors</b>.</li>
  <li>$\Sigma$ ($m\times n$): diagonal, with <b>singular values</b> $\sigma_1 \ge \sigma_2 \ge \dots \ge 0$.</li>
  <li>$V$ ($n\times n$): orthogonal; its columns are the <b>right singular vectors</b>.</li>
</ul>
<p>Geometrically: rotate with $V^T$, stretch along the axes with $\Sigma$, then rotate again with $U$. The number of non-zero singular values equals the <b>rank</b> of $A$. Singular values are never negative; a gap after the first few often means a natural low-rank structure.</p>

<h2>Connection to eigenvalues</h2>
<p>The columns of $V$ are eigenvectors of $A^TA$, and $\sigma_i^2$ are its eigenvalues. The columns of $U$ relate similarly to $AA^T$. That is why PCA is usually computed with an SVD of the centred data matrix: it is more numerically stable than forming the covariance matrix and then taking eigenvalues.</p>

<h2>Low-rank approximation</h2>
<p>Keep only the $k$ largest singular values:</p>
$$A \approx A_k = \sum_{i=1}^{k} \sigma_i\,\mathbf{u}_i\mathbf{v}_i^T$$
<p>The Eckart–Young theorem says $A_k$ is the best rank-$k$ approximation of $A$ in the usual matrix norms. If the singular values drop quickly, a small $k$ already captures most of the “energy” $\sum \sigma_i^2$. For a $100\times50$ matrix, keeping $k=\mathbf{10}$ often keeps a large share of that energy while storing far fewer numbers than the full matrix.</p>

<h2>Where you use this</h2>
<ul>
  <li><b>Image compression</b> — store $k(m+n+1)$ numbers instead of $mn$.</li>
  <li><b>Recommender systems</b> — approximate a sparse user × item rating matrix by a few latent “taste” factors.</li>
  <li><b>Latent Semantic Analysis</b> — find topics in a document × word matrix.</li>
  <li><b>Noise reduction</b> — small singular values often carry mostly noise.</li>
</ul>

<h2>Why it matters</h2>
<p>SVD is the workhorse decomposition when matrices are rectangular. Compression, PCA, collaborative filtering and many “find the important directions” tasks reduce to keeping the largest singular values and their vectors.</p>

<h2>Try it in Python</h2>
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
    { q: "To compress a matrix with SVD, you keep…", options: ["the smallest singular values", "the largest singular values", "only U", "the diagonal of A"], answer: 1, explain: "The largest singular values carry most of the matrix's 'energy'." },
    { q: R`SVD factors a matrix as $A = U\Sigma V^T$. The matrix $\Sigma$ contains...`, options: ["eigenvectors", "singular values on the diagonal", "random values", "only zeros"], answer: 1, explain: "Sigma is diagonal (for rectangular matrices, diagonal-like) with non-negative singular values." },
    { q: "Singular values are always...", options: ["negative", "non-negative", "integers", "between 0 and 1"], answer: 1, explain: "Singular values are defined as non-negative real numbers." },
    { q: "Low-rank approximation with SVD keeps...", options: ["the smallest singular values", "the k largest singular values", "only the first row", "all singular values"], answer: 1, explain: "Keeping the largest singular values preserves the most important structure of the matrix." },
    { q: "In SVD, U and V are...", options: ["diagonal matrices", "orthogonal matrices", "singular matrices", "random matrices"], answer: 1, explain: "SVD produces orthogonal matrices U and V (their columns are orthonormal)." },
    { q: "Compared to eigendecomposition, SVD works for...", options: ["only square matrices", "only symmetric matrices", "any real matrix", "only invertible matrices"], answer: 2, explain: "SVD exists for every real (and complex) matrix, including rectangular ones." },
    { q: "In image compression with SVD, a smaller rank k means...", options: ["larger file and better quality", "smaller file and more loss", "no change", "exact reconstruction always"], answer: 1, explain: "Lower rank keeps fewer components, giving more compression but also more approximation error." },
    { q: "The number of non-zero singular values of a matrix equals its...", options: ["determinant", "trace", "rank", "number of columns"], answer: 2, explain: "Matrix rank equals the number of non-zero singular values." },
    { q: "PCA can be computed using...", options: ["only eigen-decomposition of covariance", "SVD of the centered data matrix", "only sorting", "matrix inversion only"], answer: 1, explain: "PCA can be done via SVD on the centered data matrix, which is numerically stable." }
  ]
},
{
  id: "norms",
  title: "Vector Norms",
  summary: "Different ways to measure the size of a vector, and how they power regularization.",
  tags: ["norm", "l1", "l2", "regularization", "lasso", "ridge"],
  body: R`
<p>A <b>norm</b> measures the size of a vector. The general family is the $L_p$ norm:</p>
$$\|\mathbf{x}\|_p = \left(\sum_i |x_i|^p\right)^{1/p}$$
<p>Different choices of $p$ emphasise different things: total absolute size, squared energy, or the single largest component.</p>

<table>
<tr><th>Norm</th><th>Formula</th><th>For [3, −4]</th></tr>
<tr><td>$L_1$ (Manhattan)</td><td>$\sum |x_i|$</td><td><b>7</b></td></tr>
<tr><td>$L_2$ (Euclidean)</td><td>$\sqrt{\sum x_i^2}$</td><td><b>5</b></td></tr>
<tr><td>$L_\infty$ (max)</td><td>$\max_i |x_i|$</td><td><b>4</b></td></tr>
<tr><td>$L_0$ ("count")</td><td>number of non-zero entries</td><td><b>2</b></td></tr>
</table>
<p>($L_0$ is not a true mathematical norm, but people use it as a shorthand for sparsity.)</p>

<h2>Worked examples</h2>
<p>For $\mathbf{x} = [1, -2, 2]$: $\|\mathbf{x}\|_1 = |1| + |-2| + |2| = \mathbf{5}$, $\|\mathbf{x}\|_2 = \sqrt{1+4+4} = \mathbf{3}$, and $\|\mathbf{x}\|_\infty = \mathbf{2}$. Doubling a vector doubles every $L_p$ norm: $\|2\mathbf{x}\|_2 = 2\|\mathbf{x}\|_2$. Only the zero vector has norm <b>0</b>.</p>

<h2>The unit ball</h2>
<p>The set of vectors with norm <b>1</b> looks different for each norm in 2D: a diamond for $L_1$, a circle for $L_2$, a square for $L_\infty$. The corners of the $L_1$ diamond sit on the axes — that geometry is why $L_1$ penalties prefer solutions with some coordinates exactly zero. $L_2$ spreads the penalty smoothly across all coordinates.</p>

<h2>Regularization</h2>
<p>To prevent overfitting, models add a penalty on the size of the weights:</p>
$$\text{Ridge: } \min_\mathbf{w} \|X\mathbf{w} - \mathbf{y}\|_2^2 + \lambda\|\mathbf{w}\|_2^2 \qquad \text{Lasso: } \min_\mathbf{w} \|X\mathbf{w} - \mathbf{y}\|_2^2 + \lambda\|\mathbf{w}\|_1$$
<ul>
  <li><b>Ridge ($L_2$)</b> shrinks all weights smoothly toward zero.</li>
  <li><b>Lasso ($L_1$)</b> pushes many weights to exactly zero — automatic feature selection.</li>
  <li><b>Elastic Net</b> mixes both penalties.</li>
</ul>
<p>Larger $\lambda$ means a stronger push toward small weights. The loss term still wants a good fit; the norm term wants a simple model. With $\lambda = 0$ you recover ordinary least squares; as $\lambda$ grows, coefficients shrink and (for Lasso) more of them hit exactly <b>0</b>.</p>

<h2>Why it matters</h2>
<p>Norms turn “how big is this vector?” into a number you can optimise. They appear in loss functions, gradient clipping, weight decay, and any place you need a well-behaved notion of size in high dimensions.</p>

<h2>Try it in Python</h2>
<pre><code>import numpy as np
x = np.array([3, -4])
print(np.linalg.norm(x, 1))       # 7.0
print(np.linalg.norm(x))          # 5.0  (L2 is the default)
print(np.linalg.norm(x, np.inf))  # 4.0
print(np.linalg.norm([1, -2, 2])) # 3.0</code></pre>`,
  quiz: [
    { q: R`What is $\|[1, -2, 2]\|_2$?`, options: ["5", "3", "1", "9"], answer: 1, explain: R`$\sqrt{1 + 4 + 4} = 3$.` },
    { q: "Which regularization tends to set some weights to exactly zero?", options: ["L2 (Ridge)", "L1 (Lasso)", "Neither", "Both equally"], answer: 1, explain: "The corners of the L1 ball lie on the axes, so the optimum often lands where some coordinates are 0." },
    { q: R`What is $\|[3, -4]\|_2$?`, options: ["1", "5", "7", "25"], answer: 1, explain: R`$\sqrt{3^2 + (-4)^2} = \sqrt{25} = 5$.` },
    { q: R`What is $\|[3, -4]\|_1$?`, options: ["5", "7", "-1", "1"], answer: 1, explain: R`$|3| + |-4| = 7$.` },
    { q: R`What is $\|[3, -4]\|_\infty$?`, options: ["3", "4", "7", "5"], answer: 1, explain: "The L-infinity norm is the maximum absolute component: max(3,4)=4." },
    { q: "L2 regularization (Ridge) adds which penalty to the loss?", options: [R`$\lambda\sum |w_i|$`, R`$\lambda\sum w_i^2$`, R`$\lambda\max |w_i|$`, "no penalty"], answer: 1, explain: "Ridge uses the squared L2 norm of weights as penalty." },
    { q: "L1 regularization (Lasso) tends to produce...", options: ["all weights equal", "sparse weights (some exactly zero)", "larger weights", "no change"], answer: 1, explain: "L1 penalty encourages sparsity, pushing some weights to exactly zero." },
    { q: "A norm of a vector is always...", options: ["negative", "non-negative", "an integer", "greater than 1"], answer: 1, explain: "Norms measure length/magnitude and are always >= 0, equal to 0 only for the zero vector." },
    { q: R`If you double a vector $\mathbf{v}$, its L2 norm becomes...`, options: ["the same", "doubled", "quadrupled", "halved"], answer: 1, explain: R`$\|2\mathbf{v}\|_2 = 2\|\mathbf{v}\|_2$. Norms scale linearly with scalar multiples.` },
    { q: "Which norm is most sensitive to a single large component?", options: ["L1", "L2", "L-infinity", "All equally"], answer: 2, explain: "L-infinity is just the max absolute component, so one large component directly sets it." }
  ]
},
{
  id: "distances",
  title: "Measures of Distance",
  summary: "Euclidean, Manhattan, cosine and more, the core of kNN, clustering and search.",
  tags: ["distance", "euclidean", "manhattan", "cosine", "knn", "clustering", "mahalanobis", "jaccard"],
  body: R`
<p>Many algorithms — k-nearest neighbours, k-means, hierarchical clustering, recommenders and vector search — rely on a notion of how far apart two data points are. Changing the distance changes which points look “close”.</p>

<h2>Common distances</h2>
<table>
<tr><th>Name</th><th>Formula</th><th>Good for</th></tr>
<tr><td>Euclidean</td><td>$\sqrt{\sum (x_i - y_i)^2}$</td><td>Continuous, scaled features</td></tr>
<tr><td>Manhattan</td><td>$\sum |x_i - y_i|$</td><td>Grid-like data, robust to outliers</td></tr>
<tr><td>Minkowski</td><td>$\left(\sum |x_i - y_i|^p\right)^{1/p}$</td><td>Generalises both ($p=1, 2$)</td></tr>
<tr><td>Chebyshev</td><td>$\max_i |x_i - y_i|$</td><td>Worst single difference</td></tr>
<tr><td>Cosine distance</td><td>$1 - \dfrac{\mathbf{x}\cdot\mathbf{y}}{\|\mathbf{x}\|\|\mathbf{y}\|}$</td><td>Text, embeddings — direction, not size</td></tr>
<tr><td>Hamming</td><td>number of positions that differ</td><td>Binary / categorical strings</td></tr>
<tr><td>Jaccard</td><td>$1 - \dfrac{|A \cap B|}{|A \cup B|}$</td><td>Sets (e.g. items bought)</td></tr>
</table>

<h2>Worked examples</h2>
<p>Between $[0, 0]$ and $[3, 4]$: Euclidean distance is $\sqrt{9+16} = \mathbf{5}$, Manhattan is $3+4 = \mathbf{7}$, and Chebyshev is $\max(3,4) = \mathbf{4}$. Between $[1, 2, 3]$ and $[4, 0, 3]$: Euclidean is about <b>3.61</b>, Manhattan is <b>5</b>. Cosine distance is <b>0</b> when two vectors point the same way, even if one is much longer.</p>

<h2>Mahalanobis distance</h2>
<p>Euclidean distance ignores correlations and scale. Mahalanobis distance accounts for them using the covariance matrix $\Sigma$:</p>
$$d_M(\mathbf{x}, \boldsymbol{\mu}) = \sqrt{(\mathbf{x} - \boldsymbol{\mu})^T\Sigma^{-1}(\mathbf{x} - \boldsymbol{\mu})}$$
<p>A point that is far in a low-variance direction scores as more unusual than the same raw gap along a noisy direction. It is widely used for outlier detection.</p>

<div class="box warn"><p><b>Always scale first.</b> If one feature is income (tens of thousands) and another is age (tens), Euclidean distance is dominated by income. Standardise features (mean <b>0</b>, std <b>1</b>) before using distance-based methods, unless the distance already accounts for scale (as Mahalanobis does).</p></div>

<h2>Where you use this</h2>
<ul>
  <li><b>k-NN and clustering:</b> neighbours and cluster centres are defined by a distance.</li>
  <li><b>Search and recommenders:</b> retrieve items with small cosine or Euclidean distance in embedding space.</li>
  <li><b>Anomaly detection:</b> large Mahalanobis distance from the bulk of the data flags outliers.</li>
</ul>

<h2>Try it in Python</h2>
<pre><code>from scipy.spatial import distance
a, b = [1, 2, 3], [4, 0, 3]
print(distance.euclidean(a, b))   # 3.606
print(distance.cityblock(a, b))   # 5  (Manhattan)
print(distance.cosine(a, b))      # cosine distance
print(distance.jaccard([1,0,1,1], [1,1,0,1]))  # 0.5</code></pre>`,
  quiz: [
    { q: "Two documents use the same words in the same proportions, but one is 10× longer. Which distance treats them as nearly identical?", options: ["Euclidean", "Manhattan", "Cosine", "Chebyshev"], answer: 2, explain: "Cosine depends only on direction, not on vector length." },
    { q: R`Manhattan distance between $[1, 5]$ and $[4, 1]$?`, options: ["5", "7", "25", "3"], answer: 1, explain: R`$|1-4| + |5-1| = 3 + 4 = 7$.` },
    { q: R`Euclidean distance between $[0,0]$ and $[3,4]$ is...`, options: ["7", "5", "12", "1"], answer: 1, explain: R`$\sqrt{(3)^2 + (4)^2} = 5$.` },
    { q: R`Manhattan distance between $[0,0]$ and $[3,4]$ is...`, options: ["5", "7", "12", "1"], answer: 1, explain: R`$|3| + |4| = 7$.` },
    { q: "Cosine distance is 0 when two vectors...", options: ["are orthogonal", "point in the same direction", "have the same length", "are opposite"], answer: 1, explain: "Cosine distance = 1 - cosine similarity; same direction gives similarity 1 and distance 0." },
    { q: "Which distance is often preferred for high-dimensional sparse text vectors?", options: ["Euclidean", "Cosine", "Manhattan only", "Hamming always"], answer: 1, explain: "Cosine similarity/distance focuses on direction, making it robust when document lengths differ." },
    { q: R`Euclidean distance between $[1,2]$ and $[1,2]$ is...`, options: ["1", "2", "0", "4"], answer: 2, explain: "The distance between a point and itself is 0." },
    { q: "Hamming distance between 'cat' and 'car' is...", options: ["0", "1", "2", "3"], answer: 1, explain: "They differ in one position (t vs r), so Hamming distance is 1." },
    { q: "In k-nearest neighbors, distance is used to...", options: ["train weights by gradient descent", "find the closest training examples", "compute eigenvalues", "normalize labels"], answer: 1, explain: "k-NN classifies/predicts based on the nearest neighbors in feature space." },
    { q: R`Manhattan distance between $[2, 3]$ and $[5, 7]$ is...`, options: ["5", "7", "25", "sqrt(25)"], answer: 1, explain: R`$|2-5| + |3-7| = 3 + 4 = 7$.` }
  ]
}
  ]
});
})();
