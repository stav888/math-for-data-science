// Beginner -> Expert: machine learning (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("ml-first", {
  b: { h: "Learning from examples", t: R`
    <p>In machine learning you do not write the rules. You show a model many <b>examples</b> (features and the right answer) and it finds a pattern. Then it predicts for new cases. <b>Features</b> are the inputs (size, age); the <b>target</b> is what you want to predict (price).</p>`,
    q: C("In house-price prediction, the price is the…", ["Target", "Feature", "Algorithm", "Bias"], 0, "It is what we predict.") },
  a: { h: "Train/test split and overfitting", t: R`
    <ul><li>Always keep some data <b>unseen</b> for testing: <code>train_test_split(X, y, test_size=0.2, random_state=0)</code>.</li><li><b>Overfitting:</b> the model memorises training data and fails on new data. <b>Underfitting:</b> too simple to capture the pattern.</li><li>The sklearn pattern: <code>model.fit(X_train, y_train)</code>, then <code>model.predict(X_test)</code>, then compare with a metric.</li><li>Supervised = labelled targets; unsupervised = no targets (clustering).</li></ul>`,
    q: C("A model scores 99% on training and 60% on test data. This is…", ["Overfitting", "Underfitting", "Perfect", "A data type"], 0, "It memorised instead of generalising.") },
  e: { h: "Generalisation, leakage and baselines", t: R`
    <p>The goal is low <b>generalisation error</b> on future data. Estimate it with held-out or cross-validated data, never the training set. <b>Leakage</b> (information from the target or the test set sneaking into features or preprocessing) inflates scores and ruins real-world results; fit scalers and encoders inside a pipeline on training folds only.</p>
    <p>Always build a <b>baseline</b> (predict the mean/majority class) and a simple model first; complexity must earn its keep. Bias-variance trade-off: simple models have high bias, flexible ones high variance. Check data drift after deployment because the world changes.</p>`,
    q: C("Why compare against a baseline?", ["To prove the model beats a trivial guess", "To slow training", "To avoid testing", "To increase features"], 0, "Otherwise a good-looking score may mean nothing.") }
});

LV("ml-regression", {
  b: { h: "Predicting a number", t: R`
    <p>Regression predicts a number, such as a price or temperature. Linear regression draws the best straight line through the points: $\hat y = a x + b$.</p>`,
    q: N("If ŷ = 2x + 1, what is the prediction for x = 5?", 11, "2·5 + 1.", "Substitute x = 5.") },
  a: { h: "Error and fit measures", t: R`
    <ul><li><b>Residual</b> = actual − predicted. Fitting minimises the sum of squared residuals (least squares).</li><li><b>MAE</b> is the average absolute error, <b>RMSE</b> punishes big errors more, $R^2$ is the share of variance explained.</li><li>Many features: <code>LinearRegression().fit(X, y)</code>; <code>coef_</code> shows the effect of each feature holding others fixed.</li><li>Scale features before regularised models (Ridge/Lasso).</li></ul>`,
    q: C("R² close to 1 means…", ["The model explains most variance", "The model is useless", "No error exists in the future", "Features are scaled"], 0, "A large share of variation is captured.") },
  e: { h: "Regularisation and diagnostics", t: R`
    <p>Normal equation: $\hat\beta = (X^\top X)^{-1} X^\top y$. With correlated features the matrix is nearly singular and coefficients become unstable; <b>Ridge</b> (L2) shrinks them, <b>Lasso</b> (L1) sets some to zero (feature selection), Elastic Net mixes both. Choose the penalty by cross-validation.</p>
    <p><b>Diagnostics:</b> plot residuals against predictions (a curve means missed non-linearity, a funnel means heteroscedasticity), check outliers with leverage and Cook's distance, and use log transforms for skewed targets. Extrapolating beyond the data range is unreliable. Coefficients describe association, not causation.</p>`,
    q: C("Which regularisation can set some coefficients exactly to zero?", ["Lasso (L1)", "Ridge (L2)", "None", "Both always"], 0, "The L1 penalty creates sparse solutions.") }
});

LV("ml-classify", {
  b: { h: "Predicting a category", t: R`
    <p>Classification predicts a label: spam or not spam, cat or dog. Many models output a <b>probability</b>, and you pick a threshold (often 0.5) to decide the class.</p>`,
    q: C("Predicting whether an email is spam is…", ["Classification", "Regression", "Clustering", "Compression"], 0, "The answer is a category.") },
  a: { h: "Accuracy is not enough", t: R`
    <p>With 95% healthy and 5% sick patients, always saying "healthy" is 95% accurate and useless. Use the <b>confusion matrix</b>:</p>
    <ul><li><b>Precision</b> = TP / (TP + FP): of the flagged, how many are right.</li><li><b>Recall</b> = TP / (TP + FN): of the real positives, how many we found.</li><li><b>F1</b> balances both. Moving the threshold trades one for the other.</li></ul>`,
    q: N("TP = 8, FP = 2. Precision = 8 / (8 + 2) = ?", 0.8, "8 out of 10 flagged were right.", "TP / (TP + FP).", 0.01) },
  e: { h: "Imbalance, ROC and calibration", t: R`
    <p>For rare classes use class weights, resampling, or threshold tuning, and judge with precision-recall curves (more informative than ROC when positives are rare). <b>ROC-AUC</b> = probability a random positive is ranked above a random negative; it ignores calibration.</p>
    <p><b>Calibration:</b> do predicted 0.7 probabilities come true about 70% of the time? Fix with Platt scaling or isotonic regression. Choose the threshold from business costs: expected cost = FP·c_FP + FN·c_FN. Evaluate by segment for fairness, and use stratified splits so the rare class appears in every fold.</p>`,
    q: C("For very rare positives, a better summary curve than ROC is often…", ["Precision-recall", "Histogram of ages", "Learning rate", "Scatter of IDs"], 0, "ROC can look rosy when negatives dominate.") }
});

LV("ml-trees", {
  b: { h: "A flowchart that learns", t: R`
    <p>A <b>decision tree</b> asks a series of yes/no questions ("income &gt; 50k?") and ends in a prediction. It is easy to read because you can follow the questions like a flowchart.</p>`,
    q: C("A decision tree makes predictions by…", ["Following a series of questions", "Averaging all data", "Sorting rows", "Hashing keys"], 0, "Each node asks a question.") },
  a: { h: "Splits, depth and forests", t: R`
    <ul><li>Each split is chosen to make groups purer (Gini or entropy for classes, variance for numbers).</li><li>A very deep tree memorises (overfits); limit with <code>max_depth</code>, <code>min_samples_leaf</code>.</li><li><b>Random forest:</b> many trees on random samples, votes combined, far more stable.</li><li><b>Gradient boosting</b> builds trees one after another, each fixing the previous errors.</li><li><code>feature_importances_</code> shows which features mattered.</li></ul>`,
    q: C("A random forest reduces overfitting by…", ["Averaging many different trees", "Using one huge tree", "Removing the target", "Sorting the data"], 0, "Errors of individual trees partly cancel.") },
  e: { h: "Bias-variance, importance caveats and boosting", t: R`
    <p>A single deep tree has low bias and high variance; bagging (forests) cuts variance, boosting cuts bias. Trees need no scaling, handle mixed types and interactions, but extrapolate poorly (constant outside the range).</p>
    <p><b>Importance caveats:</b> impurity-based importance favours high-cardinality features; prefer permutation importance on held-out data or SHAP. Tune boosting with a small learning rate, many trees and early stopping on a validation set. Out-of-bag samples give a free validation estimate for forests. For tabular data, boosted trees (XGBoost, LightGBM) remain a very strong baseline.</p>`,
    q: C("Trees extrapolating beyond the training range tend to…", ["Predict a constant", "Continue a line", "Improve", "Crash"], 0, "They output the value of the nearest leaf.") }
});

LV("ml-pipeline", {
  b: { h: "Steps chained together", t: R`
    <p>A <b>pipeline</b> bundles preparation (fill gaps, scale numbers, encode categories) and the model into one object, so the same steps run every time.</p>
    <pre><code>from sklearn.pipeline import make_pipeline
pipe = make_pipeline(StandardScaler(), LogisticRegression())
pipe.fit(X_train, y_train)</code></pre>`,
    q: C("Why use a pipeline?", ["Same preprocessing every time, fewer mistakes", "It makes data larger", "It removes the target", "It replaces testing"], 0, "Training and test data are treated identically.") },
  a: { h: "ColumnTransformer and cross-validation", t: R`
    <ul><li><code>ColumnTransformer</code> applies different steps per column: scale numbers, one-hot encode categories.</li><li>Put the whole pipeline in <code>cross_val_score</code> so scalers are fitted only on each training fold.</li><li><code>GridSearchCV(pipe, params, cv=5)</code> tunes settings (use names like <code>logisticregression__C</code>).</li><li>Save with <code>joblib.dump(pipe, "model.pkl")</code>.</li></ul>`,
    q: C("Fitting a scaler on the full data before splitting causes…", ["Data leakage", "Faster training", "Better honesty", "Nothing"], 0, "Test information shapes the training transformation.") },
  e: { h: "Production-grade pipelines", t: R`
    <p>Keep <b>one code path</b> for training and serving; version the data, code, parameters and model. Handle unseen categories (<code>handle_unknown="ignore"</code>), missing values at prediction time, and schema checks that fail loudly. Use nested cross-validation when tuning and evaluating on the same data would be optimistic.</p>
    <p><b>Monitoring:</b> log inputs and predictions, track drift (feature distribution shifts), performance when labels arrive, latency and failure rates; retrain on a schedule or trigger. Never unpickle models from untrusted sources (code execution risk); pin library versions. Seeds and deterministic splits make runs reproducible.</p>`,
    q: C("Why is nested cross-validation used?", ["To avoid optimistic estimates when tuning", "To speed training", "To remove features", "To plot curves"], 0, "Tuning and evaluation use separate loops.") }
});

LV("ml-curves", {
  b: { h: "Reading learning curves", t: R`
    <p>A <b>learning curve</b> plots training and validation scores as you add more data. It shows if the model needs more data or a different model.</p>`,
    q: C("Training score high, validation score low with a big gap suggests…", ["Overfitting", "Underfitting", "Perfect fit", "Missing target"], 0, "The model does well only on what it has seen.") },
  a: { h: "Validation curves and what to do", t: R`
    <ul><li>Both scores low and close → <b>underfitting</b>: use a richer model, more features, less regularisation.</li><li>Large gap → <b>overfitting</b>: more data, simpler model, stronger regularisation, fewer features, early stopping.</li><li>A <b>validation curve</b> varies one setting (tree depth, C) and shows the sweet spot.</li><li>Scores that plateau as data grows mean more data won't help.</li></ul>`,
    q: C("If training and validation scores are both low, you should try…", ["A more flexible model or better features", "More regularisation", "Fewer rows", "Ignoring it"], 0, "The model cannot capture the pattern yet.") },
  e: { h: "Double descent and noise floors", t: R`
    <p>The expected error splits into <b>bias², variance and irreducible noise</b>. No model can beat the noise floor; chasing it means overfitting. Classical theory predicts a U-shaped test error against complexity, but modern over-parameterised models (neural networks) can show <b>double descent</b>: error rises near the interpolation threshold and falls again.</p>
    <p>Use repeated or stratified CV for stable curves and show standard deviation bands. If the validation set is reused for many decisions it leaks too; keep a final untouched test set. For time series, use forward-chaining splits.</p>`,
    q: C("Irreducible error is…", ["Noise no model can remove", "Caused by overfitting", "Caused by scaling", "Zero for good models"], 0, "It is inherent randomness in the target.") }
});

LV("ml-features", {
  b: { h: "Better inputs, better model", t: R`
    <p><b>Features</b> are the columns the model sees. Turning raw data into helpful columns is called feature engineering. Models need numbers, so categories must be encoded (for example one-hot: one 0/1 column per category).</p>`,
    q: C("One-hot encoding turns a category into…", ["Several 0/1 columns", "One big number", "A date", "A plot"], 0, "One column per category value.") },
  a: { h: "Scaling, encoding and selection", t: R`
    <ul><li><b>Scale</b> features (standardise to mean 0, std 1 or min-max) for distance- and gradient-based models (KNN, SVM, linear, neural). Trees do not need it.</li><li>Encode: one-hot for few categories, ordinal for ordered ones, target/frequency encoding for many (with care).</li><li>Create: ratios, date parts, counts, logs of skewed values.</li><li>Select: drop constant and highly correlated columns, use L1 or importance.</li></ul>`,
    q: C("Which models usually need feature scaling?", ["KNN and SVM", "Decision trees", "Random forests", "None"], 0, "They depend on distances or gradients.") },
  e: { h: "Leakage-safe and high-cardinality encoding", t: R`
    <p><b>Target encoding</b> replaces a category with the target mean, powerful but leaks unless computed out-of-fold with smoothing. Hashing and embeddings handle thousands of categories. For time-aware features, only use information available at prediction time (lags, rolling stats computed on the past).</p>
    <p>Polynomial and interaction terms let linear models capture curves, at the cost of dimensionality. Dimensionality reduction (PCA) helps with correlated inputs but hurts interpretability. Always check feature distributions between train and production to catch drift; document each feature's meaning and source.</p>`,
    q: C("Target encoding should be computed…", ["Out-of-fold to avoid leakage", "On test data", "Once with all data", "Never"], 0, "Otherwise a row's own label influences its feature.") }
});

LV("ml-cluster", {
  b: { h: "Finding groups without labels", t: R`
    <p><b>Clustering</b> groups similar items when you have no answers. <b>K-means</b>: pick k centres, assign each point to the nearest centre, move centres to the group averages, repeat.</p>`,
    q: C("In k-means, k is…", ["The number of clusters you choose", "The number of features", "The learning rate", "The sample size"], 0, "You set it before running.") },
  a: { h: "Choosing k and scaling", t: R`
    <ul><li><b>Elbow method:</b> plot inertia (within-cluster distance) against k and look for the bend.</li><li><b>Silhouette score</b> (−1 to 1) measures how well points fit their cluster; higher is better.</li><li>Scale features first, otherwise large-unit columns dominate the distance.</li><li>Run with several random starts (<code>n_init</code>); results depend on the start.</li><li>K-means finds round, similar-size groups; DBSCAN finds odd shapes and noise.</li></ul>`,
    q: C("Why scale features before k-means?", ["Distances depend on units", "To add noise", "To remove clusters", "No reason"], 0, "A column in thousands would dominate one in decimals.") },
  e: { h: "Objective, limits and validation", t: R`
    <p>K-means minimises within-cluster sum of squares $\sum_i \lVert x_i - \mu_{c(i)}\rVert^2$ with Lloyd's algorithm; it converges to a local optimum, so use k-means++ initialisation. It assumes spherical, similar-variance clusters; Gaussian mixtures give soft, elliptical clusters with probabilities; DBSCAN needs a density radius; hierarchical clustering shows a dendrogram.</p>
    <p>Clusters have no ground truth: validate with stability (resample and compare with adjusted Rand index), interpretability, and usefulness downstream. In high dimensions distances concentrate, so reduce dimensions first (PCA/UMAP). Beware reading too much into cluster labels or visualisations.</p>`,
    q: C("K-means results depend on initialisation because…", ["It finds a local optimum", "It is random forever", "Data change each run", "It has no objective"], 0, "Different starts can end in different solutions.") }
});

LV("ml-knn", {
  b: { h: "Ask your neighbours", t: R`
    <p><b>K-nearest neighbours</b> predicts for a new point by looking at the k most similar training points and taking their majority vote (or average for numbers). There is no real training step: it just stores the data.</p>`,
    q: N("The 5 nearest neighbours vote: 3 cats, 2 dogs. How many votes does the winning class get?", 3, "Majority is cat with 3 votes.", "Count the larger group.") },
  a: { h: "Choosing k and distance", t: R`
    <ul><li>Small k → jagged, noisy boundary (overfit). Large k → smooth, may miss detail (underfit). Pick k by cross-validation, often odd to avoid ties.</li><li>Distance: Euclidean $\sqrt{\sum (a_i-b_i)^2}$, Manhattan, cosine for text.</li><li><b>Scale features</b> first.</li><li>Prediction is slow on big data because every query compares against the stored points.</li></ul>`,
    q: C("A very small k (like 1) usually leads to…", ["Overfitting", "Underfitting", "Faster scaling", "No predictions"], 0, "One neighbour's noise decides the answer.") },
  e: { h: "Curse of dimensionality and speed-ups", t: R`
    <p>In high dimensions, distances between points become nearly equal ("curse of dimensionality"), so neighbours stop being meaningful; reduce dimensions or select features. Weighted voting (closer neighbours count more) and a good metric (learned or domain-specific) help.</p>
    <p><b>Speed:</b> KD-trees and ball trees work in low dimensions; for large, high-dimensional data use approximate nearest-neighbour indexes (HNSW, IVF, FAISS), the engine behind vector search and retrieval systems. KNN is also a handy baseline and a tool for imputation and anomaly detection (distance to the k-th neighbour).</p>`,
    q: C("Why can KNN fail in very high dimensions?", ["Distances lose contrast", "It cannot store data", "Labels vanish", "k must be zero"], 0, "All points seem about equally far apart.") }
});

LV("ml-svm", {
  b: { h: "The widest street between classes", t: R`
    <p>A <b>support vector machine</b> draws the line that separates two classes with the widest possible gap (the <b>margin</b>). Only the closest points, the <b>support vectors</b>, decide where the line goes.</p>`,
    q: C("Support vectors are…", ["The points closest to the boundary", "All training points", "The features", "The test set"], 0, "They define the margin.") },
  a: { h: "Soft margin and kernels", t: R`
    <ul><li><b>C</b> sets how strictly mistakes are punished: large C = narrow margin, fewer errors, risk of overfitting; small C = wider margin, more tolerance.</li><li><b>Kernel trick:</b> an RBF or polynomial kernel lets SVMs draw curved boundaries without computing new coordinates explicitly.</li><li>RBF has <b>gamma</b>: large gamma = very local, wiggly boundary.</li><li>Scale features; tune C and gamma with cross-validation.</li></ul>`,
    q: C("A very large C in an SVM tends to…", ["Fit training data tightly (risk of overfitting)", "Ignore the data", "Always underfit", "Remove kernels"], 0, "Mistakes are punished heavily.") },
  e: { h: "Optimisation view and scaling limits", t: R`
    <p>Linear SVM minimises $\tfrac12\lVert w\rVert^2 + C\sum \max(0, 1 - y_i(w\cdot x_i + b))$: a margin term plus hinge loss. The dual form depends only on dot products, which is why kernels $K(x,x')$ work. Training scales roughly between O(n²) and O(n³), so use linear SVMs (SGD) or other models for very large data.</p>
    <p>SVMs output scores, not probabilities (Platt scaling adds calibration). They are strong on medium-sized, high-dimensional data (text), and sensitive to scaling and hyperparameters. Today, boosted trees and neural networks often win on tabular and perceptual tasks respectively, but the margin idea and kernels remain foundational.</p>`,
    q: C("The 'kernel trick' means computing…", ["Dot products in a richer space without building it", "Random features", "Gradients faster", "Labels automatically"], 0, "K(x, x') replaces an explicit mapping.") }
});

LV("ml-gini", {
  b: { h: "How mixed is a group?", t: R`
    <p><b>Gini impurity</b> measures how mixed the classes are in a group. A group with only one class is pure (Gini = 0). A 50/50 mix of two classes is the most mixed (Gini = 0.5). Trees choose the split that lowers it the most.</p>`,
    q: N("A group has 100% of one class. Its Gini impurity is…", 0, "Perfectly pure.", "Pure means no mixing.") },
  a: { h: "The formula and a split", t: R`
    <p>$\text{Gini} = 1 - \sum_k p_k^2$. For 60% / 40%: $1 - (0.36 + 0.16) = 0.48$.</p>
    <ul><li>For a candidate split, compute the weighted average Gini of the children: $\sum \frac{n_j}{n}\,\text{Gini}_j$.</li><li>The split with the largest <b>drop</b> from the parent wins.</li><li>Entropy $-\sum p\log_2 p$ is an alternative with very similar results.</li></ul>`,
    q: N("Classes are 80% / 20%. Gini = 1 − (0.64 + 0.04) = ?", 0.32, "1 − 0.68.", "Square each share.", 0.01) },
  e: { h: "Gini versus entropy and importance", t: R`
    <p>Gini and entropy are both concave impurity measures; they pick the same split most of the time. Gini is cheaper (no logarithm); entropy penalises mixed nodes slightly more. Information gain = parent entropy − weighted child entropy.</p>
    <p><b>Feature importance (mean decrease in impurity)</b> adds up the Gini drops each feature produced across the forest. It is biased towards features with many possible split points (continuous or high-cardinality) and is computed on training data, so confirm with permutation importance on held-out data. Regression trees use variance reduction instead.</p>`,
    q: C("Impurity-based feature importance can be biased towards…", ["High-cardinality or continuous features", "Binary features only", "The target", "Missing values"], 0, "They offer more possible splits.") }
});

LV("ml-hclust", {
  b: { h: "Building a family tree of points", t: R`
    <p><b>Hierarchical clustering</b> starts with every point alone and repeatedly merges the two closest groups until one remains. The result is a <b>dendrogram</b>, a tree you can cut at any height to get as many clusters as you like.</p>`,
    q: C("Hierarchical (agglomerative) clustering starts with…", ["Each point as its own cluster", "One cluster", "Random centres", "Labels"], 0, "Then it merges step by step.") },
  a: { h: "Linkage and cutting the tree", t: R`
    <ul><li><b>Linkage</b> defines the distance between groups: single (closest pair, chains), complete (farthest pair, compact), average, <b>Ward</b> (minimises growth of variance, popular).</li><li>Cut the dendrogram where the vertical gaps are long to choose the number of clusters.</li><li>No need to choose k in advance, but the method is costly: O(n²) memory.</li><li>Scale features first.</li></ul>`,
    q: C("Single linkage uses the distance between…", ["The closest pair of points of two clusters", "The centres", "The farthest points", "Random points"], 0, "It can create long chains.") },
  e: { h: "Complexity, stability and uses", t: R`
    <p>Naive agglomerative clustering is O(n³) time (O(n² log n) with heaps) and O(n²) memory, so it suits thousands, not millions, of points; use sampling, BIRCH or k-means first. It is deterministic given the linkage and distance, and merges are irreversible (an early mistake persists).</p>
    <p>The dendrogram's <b>cophenetic correlation</b> shows how faithfully it preserves original distances. Uses: gene expression, taxonomy, document grouping, ordering heatmaps. With non-Euclidean data you can supply any distance matrix (edit distance, Jaccard), a flexibility k-means lacks.</p>`,
    q: C("Compared with k-means, hierarchical clustering can use…", ["Any distance matrix", "Only Euclidean distance", "Only labelled data", "Only images"], 0, "It needs only pairwise distances.") }
});
})();
