// Beginner -> Expert: linear algebra (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("vectors", {
  page: R`
    <section class="lvp-sec lvp-hero">
      <h2>What is a vector?</h2>
      <p>A vector is an ordered list of numbers, like <code>(3, 2)</code>. The same thing can be seen three ways, and data science uses all of them.</p>
      <ol class="lvp-ladder">
        <li><b>(3, 2)</b><span><b>A list</b> of numbers, in a fixed order</span></li>
        <li><b>→</b><span><b>An arrow</b> from the origin to that point</span></li>
        <li><b>▤</b><span><b>One row</b> of a dataset: age, height, weight</span></li>
      </ol>
      <p>Change the numbers below and pick an operation. The blue arrow is the answer.</p>
      <div class="lvw" data-lvw="vecplay"></div>
    </section>
    <section class="lvp-sec">
      <h2>What the three moves mean</h2>
      <p>Read (3, 2) as an order: 3 coffees and 2 cakes. The numbers keep their places, so coffees never mix with cakes.</p>
      <table class="lvp-mean">
        <tr><th scope="row">Add</th><td>(3, 2) + (1, 3) = (4, 5)</td><td>Two orders on one bill: 4 coffees, 5 cakes.</td></tr>
        <tr><th scope="row">Subtract</th><td>(3, 2) − (1, 3) = (2, −1)</td><td>The change from the second order to the first: 2 more coffees, 1 cake fewer.</td></tr>
        <tr><th scope="row">Scale</th><td>2 × (3, 2) = (6, 4)</td><td>The same order twice. The mix stays the same.</td></tr>
      </table>
    </section>
    <section class="lvp-sec">
      <h2>Your turn: where does it land?</h2>
      <p>Guess before you calculate. Click the point where the answer ends, then check.</p>
      <div class="lvw" data-lvw="vecguess"></div>
    </section>
    <section class="lvp-sec">
      <h2>Length and direction</h2>
      <p>The length of <code>(x, y)</code> is <code>√(x² + y²)</code>. Divide a vector by its length and you get a unit vector: same direction, length 1. The formula is Pythagoras: the two dashed sides and the arrow make a right triangle.</p>
      <div class="lvw" data-lvw="veclen"></div>
      <p>Longer lists work the same way. For (1, 2, 2) the length is √(1 + 4 + 4) = √9 = 3. You cannot draw 50 numbers, but you can still measure them.</p>
    </section>
    <section class="lvp-sec">
      <h2>Where you will meet this: who is alike?</h2>
      <p>Each customer is a vector: (visits, orders). Subtract two customers and take the length of the difference. That is the distance between them, and a small distance means they behave alike. Recommendations and grouping methods start from this idea.</p>
      <div class="lvw" data-lvw="vecnear"></div>
      <p>Watch the units. If one column runs to thousands and the other to ten, the big one decides every distance. That is why data is usually rescaled first.</p>
    </section>
    <section class="lvp-sec">
      <h2>Four traps that catch almost everyone</h2>
      <div class="lvw" data-lvw="vtraps"></div>
    </section>
    <section class="lvp-sec">
      <h2>Practice that never runs out</h2>
      <div class="lvw" data-lvw="vprac"></div>
    </section>
    <section class="lvp-sec">
      <h2>Keep these four</h2>
      <ol class="lvp-recap">
        <li>Add and subtract place by place. First with first, second with second.</li>
        <li>A number in front multiplies every entry. A negative one flips the arrow.</li>
        <li>Length: square, add, take the root.</li>
        <li>The distance between two rows of data is the length of their difference.</li>
      </ol>
    </section>`,
  b: { h: "A list of numbers with a direction", t: R`
    <p>A <b>vector</b> is an ordered list of numbers, like $\mathbf v=(3,4)$. You can picture it as an arrow from the origin to that point, or as one row of a dataset (age, height, weight).</p>
    <p>Add two vectors by adding matching positions: $(1,2)+(3,4)=(4,6)$. Multiply by a number (a <b>scalar</b>) to stretch it: $2\cdot(1,2)=(2,4)$.</p>`,
    q: N("What is the first entry of (1, 2) + (3, 4)?", 4, "Add the first positions: 1 + 3 = 4.", "Add matching positions.") },
  a: { h: "Length, direction and unit vectors", t: R`
    <p>The <b>length</b> (magnitude) of $(x,y)$ is $\sqrt{x^2+y^2}$, so $(3,4)$ has length $5$. Dividing a vector by its length gives a <b>unit vector</b> of length 1 pointing the same way: $(0.6,0.8)$.</p>
    <p>Subtracting vectors gives the arrow from one point to the other: $\mathbf b-\mathbf a$ goes from $a$ to $b$.</p>
    <p>In code, a vector is a NumPy array; operations act on every position at once.</p>`,
    q: N("What is the length of the vector (3, 4)?", 5, "√(9 + 16) = 5.", "Pythagoras.") },
  e: { h: "Vector spaces, dimension and why high dimensions are odd", t: R`
    <p>A <b>vector space</b> is any collection where adding and scaling stay inside it (and the usual laws hold). Arrows, polynomials, functions and images all qualify. Dimension is the number of independent directions needed to describe everything.</p>
    <p><b>High-dimensional surprises.</b> In 1000 dimensions almost all random vectors are nearly perpendicular, and distances between random points become almost equal. This "curse of dimensionality" is why nearest-neighbour methods struggle on many features and why dimension reduction helps.</p>
    <p><b>Representation.</b> Words, images and users are turned into vectors (embeddings) so that closeness in space means similarity in meaning.</p>`,
    q: C("In very high dimensions, two random vectors are typically…", ["almost parallel", "almost perpendicular", "identical", "of length zero"], 1, "Random directions in many dimensions are nearly orthogonal.") }
});

LV("linear-combinations", {
  b: { h: "Mixing vectors like a recipe", t: R`
    <p>A <b>linear combination</b> takes some vectors, scales each, and adds them: $2\mathbf a+3\mathbf b$. With $\mathbf a=(1,0)$ and $\mathbf b=(0,1)$, the combination $2\mathbf a+3\mathbf b=(2,3)$.</p>
    <p>Think of mixing paint: the vectors are the base colours, the scalars say how much of each.</p>`,
    q: N("With a = (1, 0) and b = (0, 1), what is the second entry of 2a + 3b?", 3, "2·0 + 3·1 = 3.", "Scale then add.") },
  a: { h: "Span and independence", t: R`
    <p>The <b>span</b> of some vectors is everything you can reach by combining them. Two vectors that point in different directions span the whole plane. Two vectors on the same line span only that line.</p>
    <p>Vectors are <b>linearly independent</b> if none is a combination of the others. Independent vectors carry no redundancy; dependent ones do.</p>
    <p>A <b>basis</b> is a set of independent vectors that spans the space. The number of basis vectors is the dimension.</p>`,
    q: C("Which pair of vectors is linearly dependent?", ["(1, 0) and (0, 1)", "(1, 2) and (2, 4)", "(1, 1) and (1, -1)", "(2, 0) and (0, 3)"], 1, "(2, 4) is exactly 2 times (1, 2), so the second adds nothing.") },
  e: { h: "Coordinates, change of basis and redundant features", t: R`
    <p>Given a basis, every vector has a unique list of coordinates. Choosing another basis changes the coordinates but not the vector. Many algorithms (PCA, Fourier transform, wavelets) are just clever changes of basis.</p>
    <p><b>Redundant features.</b> If one column of a dataset is a combination of others (say total = a + b), the columns are dependent. Linear regression then has no unique answer and the matrix to invert is singular. Drop one column or add regularisation.</p>
    <p><b>Rank</b> counts the independent directions in a set of vectors or in a matrix's columns.</p>`,
    q: C("A dataset has columns a, b and total = a + b. What is the problem for linear regression?", ["Too few rows", "The columns are linearly dependent", "The values are too small", "None, it helps"], 1, "total is a combination of a and b, so the coefficients are not unique.") }
});

LV("dot-product", {
  b: { h: "Multiply matching entries, then add", t: R`
    <p>The <b>dot product</b> of $(a_1,a_2)$ and $(b_1,b_2)$ is $a_1b_1+a_2b_2$. Example: $(1,2)\cdot(3,4)=3+8=11$.</p>
    <p>The answer is a single number, not a vector. It is big when the vectors point the same way.</p>`,
    q: N("What is (1, 2) · (3, 4)?", 11, "1×3 + 2×4 = 11.", "Multiply pairs, then add.") },
  a: { h: "Angle, projection and perpendicular vectors", t: R`
    <p>Geometrically $\mathbf a\cdot\mathbf b=\|\mathbf a\|\|\mathbf b\|\cos\theta$. So the dot product is positive for an angle below $90^\circ$, zero at $90^\circ$ (perpendicular, <b>orthogonal</b>) and negative above.</p>
    <p><b>Cosine similarity</b> $=\dfrac{\mathbf a\cdot\mathbf b}{\|\mathbf a\|\|\mathbf b\|}$ measures direction only and is the standard way to compare text embeddings.</p>
    <p>The <b>projection</b> of $\mathbf a$ on $\mathbf b$ has length $\mathbf a\cdot\mathbf b/\|\mathbf b\|$: "how much of $\mathbf a$ lies along $\mathbf b$".</p>`,
    q: N("What is (2, 3) · (3, -2)?", 0, "6 − 6 = 0, so the vectors are perpendicular.", "Multiply pairs, then add.") },
  e: { h: "Dot product as the engine of models", t: R`
    <p>A linear model's prediction is $\hat y=\mathbf w\cdot\mathbf x+b$: a weighted sum of features. A neuron does the same before its activation. Matrix multiplication is just many dot products at once, which is why GPUs make neural networks fast.</p>
    <p><b>Inner products generalise.</b> Any rule that behaves like a dot product (symmetric, linear, positive) defines lengths and angles. Kernel methods replace $\mathbf x\cdot\mathbf y$ by $k(\mathbf x,\mathbf y)$ to measure similarity in a space with far more dimensions without building it.</p>
    <p><b>Cauchy-Schwarz:</b> $|\mathbf a\cdot\mathbf b|\le\|\mathbf a\|\|\mathbf b\|$, which is why cosine similarity always lies in $[-1,1]$.</p>`,
    q: C("Cosine similarity of two vectors always lies between…", ["0 and 1", "-1 and 1", "0 and 100", "-100 and 100"], 1, "By Cauchy-Schwarz the ratio cannot exceed 1 in absolute value.") }
});

LV("matrices", {
  b: { h: "A table of numbers with rows and columns", t: R`
    <p>A <b>matrix</b> is a rectangular table of numbers. A matrix with 2 rows and 3 columns is "2×3". A dataset is a matrix: rows are samples, columns are features.</p>
    <p>Add matrices of the same shape entry by entry. Multiply by a scalar to scale every entry. The <b>transpose</b> $A^T$ swaps rows and columns.</p>`,
    q: N("How many entries does a 2×3 matrix have?", 6, "2 rows × 3 columns = 6.", "Rows times columns.") },
  a: { h: "Matrix multiplication and the identity", t: R`
    <p>To multiply $AB$, each entry is a dot product of a <i>row</i> of $A$ with a <i>column</i> of $B$. The shapes must fit: $(m\times n)(n\times p)=(m\times p)$.</p>
    <p>Order matters: usually $AB\neq BA$. The <b>identity</b> matrix $I$ (ones on the diagonal) leaves anything unchanged: $AI=A$.</p>
    <p>The <b>inverse</b> $A^{-1}$ satisfies $AA^{-1}=I$; it exists only for square matrices with non-zero determinant.</p>
    <p>For $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $\det A=1\cdot4-2\cdot3=-2$.</p>`,
    q: N("What is the determinant of [[1, 2], [3, 4]]?", -2, "1·4 − 2·3 = −2.", "ad − bc.") },
  e: { h: "Rank, singularity and conditioning", t: R`
    <p><b>Rank</b> is the number of independent columns. A square matrix is invertible exactly when its rank is full, i.e. the determinant is non-zero.</p>
    <p><b>Nearly singular</b> matrices are dangerous: their inverse exists, but tiny input errors become huge output errors. The <i>condition number</i> measures this. Correlated features give badly conditioned data matrices, which is why we standardise, regularise, or use a stable solver instead of explicitly inverting.</p>
    <p><b>In practice</b> use <code>np.linalg.solve(A, b)</code> rather than <code>inv(A) @ b</code>: it is faster and more accurate. Large datasets use sparse matrices that store only the non-zero entries.</p>`,
    q: C("To solve A x = b numerically, which is usually better?", ["inv(A) @ b", "np.linalg.solve(A, b)", "A / b", "A.T @ b"], 1, "A solver is faster and more stable than forming the inverse.") }
});

LV("linear-transformations", {
  b: { h: "Moving the whole plane", t: R`
    <p>A <b>linear transformation</b> reshapes space while keeping the origin fixed and straight lines straight. Examples: stretching, rotating, flipping, shearing.</p>
    <p>A matrix is a recipe for such a move. Multiplying $A\mathbf x$ applies it to the vector $\mathbf x$. For $A=\begin{pmatrix}2&0\\0&2\end{pmatrix}$ every vector doubles in length.</p>`,
    q: N("Apply [[2, 0], [0, 2]] to (3, 1). What is the first entry of the result?", 6, "2·3 + 0·1 = 6.", "Row times column.") },
  a: { h: "Reading a matrix as columns", t: R`
    <p>The columns of $A$ tell where the basis vectors land. Column 1 is where $(1,0)$ goes, column 2 is where $(0,1)$ goes. Everything else follows by linearity.</p>
    <p>Rotation by $\theta$: $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Reflection over the x-axis: $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.</p>
    <p><b>Composition</b> is multiplication: do $B$ first and then $A$ with $AB$. The determinant tells how areas scale; a negative sign means orientation flips.</p>`,
    q: N("What is the determinant (area scale factor) of [[3, 0], [0, 2]]?", 6, "3·2 − 0 = 6, so areas grow six times.", "ad − bc.") },
  e: { h: "Kernel, image and information loss", t: R`
    <p>The <b>kernel</b> (null space) is everything a transformation squashes to zero; the <b>image</b> is everything it can produce. Rank-nullity: $\dim(\text{kernel})+\text{rank}=\text{number of inputs}$.</p>
    <p>If the kernel is bigger than $\{0\}$, information is lost and the transformation cannot be undone. Projecting 3-D data to 2-D (PCA) is such a map by design: we choose what to forget.</p>
    <p><b>Neural networks</b> alternate linear maps with non-linear activations. Without the non-linearity, any stack of layers collapses into a single matrix.</p>`,
    q: C("Why do neural networks need non-linear activations?", ["To save memory", "Otherwise many layers collapse into one linear map", "To avoid training", "To make numbers positive only"], 1, "A product of matrices is one matrix, so depth would add nothing.") }
});

LV("linear-systems", {
  b: { h: "Several equations at once", t: R`
    <p>A <b>system</b> asks for numbers that satisfy all equations together. Example: $x+y=5$ and $x-y=1$. Add them: $2x=6$, so $x=3$ and $y=2$.</p>
    <p>Each equation is a line; the solution is where the lines cross.</p>`,
    q: N("Solve x + y = 5 and x − y = 1. What is x?", 3, "Add the equations: 2x = 6, x = 3.", "Add the two equations.") },
  a: { h: "Matrix form and elimination", t: R`
    <p>Write the system as $A\mathbf x=\mathbf b$. For the example: $\begin{pmatrix}1&1\\1&-1\end{pmatrix}\mathbf x=\begin{pmatrix}5\\1\end{pmatrix}$.</p>
    <p><b>Gaussian elimination</b> subtracts multiples of one row from another to build zeros below the diagonal, then back-substitutes.</p>
    <p>Three outcomes: one solution (lines cross), none (parallel lines), or infinitely many (same line). With non-zero determinant the solution is $\mathbf x=A^{-1}\mathbf b$.</p>`,
    q: C("Two equations describe parallel but different lines. How many solutions?", ["One", "None", "Two", "Infinitely many"], 1, "Parallel lines never meet.") },
  e: { h: "Least squares when there are too many equations", t: R`
    <p>Data problems usually have more equations (rows) than unknowns, and noise makes them inconsistent. Instead of an exact solution, we find the $\mathbf x$ minimising $\|A\mathbf x-\mathbf b\|^2$.</p>
    <p>The answer solves the <b>normal equations</b> $A^TA\,\mathbf x=A^T\mathbf b$. Geometrically, $A\mathbf x$ is the projection of $\mathbf b$ onto the column space of $A$.</p>
    <p>This is linear regression. Numerically, QR or SVD solvers (<code>np.linalg.lstsq</code>) are preferred to forming $A^TA$, which squares the condition number.</p>`,
    q: C("Linear regression is solving which kind of problem?", ["An exact system", "A least-squares problem", "A sorting problem", "A graph search"], 1, "Noisy overdetermined systems are solved by minimising squared error.") }
});

LV("eigen", {
  b: { h: "Directions that only stretch", t: R`
    <p>Most vectors change direction when a matrix acts on them. An <b>eigenvector</b> does not: it only gets stretched or flipped. The stretch factor is its <b>eigenvalue</b> $\lambda$: $A\mathbf v=\lambda\mathbf v$.</p>
    <p>For $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, the vector $(1,0)$ becomes $(2,0)$: eigenvalue 2. And $(0,1)$ becomes $(0,3)$: eigenvalue 3.</p>`,
    q: N("For A = [[2, 0], [0, 3]], which eigenvalue goes with the vector (0, 1)?", 3, "A(0,1) = (0,3) = 3·(0,1).", "See how far (0,1) is stretched.") },
  a: { h: "Finding eigenvalues", t: R`
    <p>Solve $\det(A-\lambda I)=0$. For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $(2-\lambda)^2-1=0$, giving $\lambda=1$ or $3$.</p>
    <p>Handy checks: the eigenvalues add up to the <b>trace</b> (sum of the diagonal, here 4) and multiply to the determinant (here 3).</p>
    <p>For each $\lambda$ solve $(A-\lambda I)\mathbf v=0$ to get the eigenvector. Here $\lambda=3$ gives $(1,1)$ and $\lambda=1$ gives $(1,-1)$.</p>`,
    q: N("A = [[2, 1], [1, 2]]. What is the largest eigenvalue?", 3, "Trace 4 and determinant 3 give λ = 1 and 3.", "λ₁ + λ₂ = 4, λ₁·λ₂ = 3.") },
  e: { h: "Diagonalisation, PCA and Markov chains", t: R`
    <p>If $A$ has enough eigenvectors, $A=PDP^{-1}$ with $D$ diagonal, so $A^n=PD^nP^{-1}$: powers become trivial. This is how long-run behaviour is computed.</p>
    <p><b>Symmetric matrices</b> (such as covariance matrices) always have real eigenvalues and perpendicular eigenvectors. <b>PCA</b> takes the eigenvectors of the covariance matrix: the largest eigenvalue marks the direction of largest variance.</p>
    <p><b>Markov chains:</b> the steady state is the eigenvector with eigenvalue 1. <b>PageRank</b> is exactly that. <b>Stability:</b> a repeated process grows if some $|\lambda|>1$ and fades if all are below 1, which also explains exploding or vanishing gradients in deep nets.</p>`,
    q: C("In PCA, which eigenvector gives the direction of greatest variance?", ["The one with the smallest eigenvalue", "The one with the largest eigenvalue", "Any of them", "The one with eigenvalue 1"], 1, "Eigenvalues of the covariance matrix measure the variance along each direction.") }
});

LV("svd", {
  b: { h: "Every matrix is stretch, rotate, stretch", t: R`
    <p>The <b>singular value decomposition</b> splits any matrix into three simple moves: a rotation, a stretch along the axes, and another rotation: $A=U\Sigma V^T$.</p>
    <p>The numbers on the diagonal of $\Sigma$ are the <b>singular values</b>, sorted from big to small. Big ones carry the main structure of the data; small ones are mostly detail or noise.</p>`,
    q: C("In A = UΣVᵀ, which part holds the stretch amounts?", ["U", "Σ", "V", "A"], 1, "Σ is diagonal and holds the singular values.") },
  a: { h: "Low-rank approximation", t: R`
    <p>Keep only the $k$ largest singular values and set the rest to zero. The result $A_k$ is the best possible rank-$k$ approximation to $A$ (Eckart-Young). Storing $U_k$, $\Sigma_k$, $V_k$ takes far less space than $A$.</p>
    <p><b>Uses:</b> image compression, noise removal, recommender systems (a user-by-movie matrix approximated by a few "taste" factors) and latent semantic analysis for text.</p>
    <p><b>Link to eigenvalues:</b> the singular values of $A$ are the square roots of the eigenvalues of $A^TA$.</p>`,
    q: N("Singular values 10, 5, 0.1. Keeping just the top 2, how many are kept?", 2, "We keep the two largest: 10 and 5.", "Count what you keep.") },
  e: { h: "Pseudo-inverse, PCA and numerical rank", t: R`
    <p>The <b>pseudo-inverse</b> $A^+=V\Sigma^{+}U^T$ inverts every non-zero singular value and ignores zeros. It gives the least-squares solution even for rank-deficient problems.</p>
    <p><b>PCA via SVD:</b> centre the data matrix, then its right singular vectors are the principal directions and $\sigma_i^2/(n-1)$ the variances. This avoids building the covariance matrix.</p>
    <p><b>Numerical rank:</b> count singular values above a tolerance (about machine precision times the largest). The ratio largest/smallest is the condition number.</p>
    <p><b>Modern use:</b> LoRA fine-tuning of language models relies on the same idea, adding a low-rank update to a big weight matrix.</p>`,
    q: C("What does the pseudo-inverse give for an overdetermined system?", ["No answer", "The least-squares solution", "A random answer", "Always zero"], 1, "A⁺b minimises ‖Ax − b‖.") }
});

LV("norms", {
  b: { h: "Measuring size", t: R`
    <p>A <b>norm</b> turns a vector into a single non-negative number: its size. The usual one is the straight-line length (L2): $\|(3,4)\|_2=5$.</p>
    <p>The L1 norm adds absolute values: $\|(3,-4)\|_1=3+4=7$. Think of walking along city blocks versus flying straight.</p>`,
    q: N("What is the L1 norm of (3, −4)?", 7, "|3| + |−4| = 7.", "Add absolute values.") },
  a: { h: "L1, L2, L-infinity and regularisation", t: R`
    <ul><li>$L_1$: sum of absolute values.</li><li>$L_2$: $\sqrt{\sum x_i^2}$.</li><li>$L_\infty$: the largest absolute entry.</li></ul>
    <p>All norms obey the triangle inequality $\|a+b\|\le\|a\|+\|b\|$ and scale properly: $\|c\,a\|=|c|\,\|a\|$.</p>
    <p><b>Regularisation:</b> adding $\lambda\|w\|_2^2$ to a loss (ridge) shrinks weights smoothly. Adding $\lambda\|w\|_1$ (lasso) pushes many weights exactly to zero, so it also selects features.</p>`,
    q: N("What is the L-infinity norm of (3, −7, 5)?", 7, "The largest absolute entry is 7.", "Take the biggest |entry|.") },
  e: { h: "Unit balls, matrix norms and why L1 gives sparsity", t: R`
    <p>The set of vectors with norm $\le1$ is the <b>unit ball</b>: a circle for $L_2$, a diamond for $L_1$, a square for $L_\infty$. The diamond has pointed corners on the axes. When a loss contour first touches the diamond, it often does so at a corner where some coordinates are exactly zero. That is the geometric reason lasso produces sparse models.</p>
    <p><b>Matrix norms.</b> The Frobenius norm is the $L_2$ norm of all entries; the spectral norm is the largest singular value. Both are used to bound how much a layer can amplify its input.</p>
    <p><b>Equivalence:</b> in finite dimensions all norms are within constant factors of each other, but those constants grow with dimension.</p>`,
    q: C("Which penalty tends to set many weights exactly to zero?", ["L2 (ridge)", "L1 (lasso)", "No penalty", "L2 squared on the output"], 1, "The corners of the L1 ball lie on the axes, so solutions land there.") }
});

LV("distances", {
  b: { h: "How far apart are two points?", t: R`
    <p>A <b>distance</b> measures how different two items are. The everyday one is the straight-line (Euclidean) distance: from $(0,0)$ to $(3,4)$ it is $5$.</p>
    <p>Manhattan distance adds the horizontal and vertical steps: $3+4=7$, like a taxi on a grid.</p>`,
    q: N("What is the Manhattan distance between (0, 0) and (3, 4)?", 7, "|3 − 0| + |4 − 0| = 7.", "Add the steps along each axis.") },
  a: { h: "Choosing a distance", t: R`
    <ul><li><b>Euclidean</b>: straight line; sensitive to scale.</li><li><b>Manhattan</b>: sum of steps; less affected by one big difference.</li><li><b>Cosine distance</b> $=1-$ cosine similarity: compares direction, ignores size; popular for text.</li><li><b>Hamming</b>: number of positions that differ; for codes and categories.</li></ul>
    <p>Always scale features first, otherwise the feature with the biggest units decides. A valid distance is never negative, is zero only for identical points, is symmetric and obeys the triangle inequality.</p>`,
    q: N("Hamming distance between 10110 and 11100?", 2, "Positions 2 and 4 differ.", "Count the places where the bits differ.") },
  e: { h: "Metrics, Mahalanobis and distance concentration", t: R`
    <p><b>Mahalanobis distance</b> $\sqrt{(\mathbf x-\boldsymbol\mu)^T\Sigma^{-1}(\mathbf x-\boldsymbol\mu)}$ accounts for the spread and correlation of the data. Two points the same Euclidean distance from the mean can be very different in Mahalanobis terms; it is used for outlier detection.</p>
    <p><b>Concentration.</b> In high dimensions the nearest and the farthest neighbour are almost equally far, so raw distances lose meaning. Reduce dimensions, use cosine on embeddings, or approximate nearest-neighbour indexes (HNSW) for speed.</p>
    <p><b>Beyond vectors:</b> edit distance for strings, Jaccard distance for sets, and Wasserstein distance for whole distributions are all metrics tailored to their data type.</p>`,
    q: C("Which distance accounts for correlation between features?", ["Manhattan", "Hamming", "Mahalanobis", "Chebyshev"], 2, "It rescales by the inverse covariance matrix.") }
});
})();
