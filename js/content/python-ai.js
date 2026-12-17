// Generated lesson content (Python track: models, NLP and generative AI).
(function () {
const data = [
 [
  "ml-knn",
  "K-Nearest Neighbours (KNN)",
  "Label a new point by asking its closest neighbours to vote.",
  [
   "knn",
   "classification",
   "distance"
  ],
  "<h2>The idea</h2>\n<p>To label a new point: measure the distance to every known point, keep the <code>k</code> nearest, and count their labels.</p>\n<h2>By hand with NumPy</h2>\n<pre><code>import numpy as np\nfrom collections import Counter\n\nX = np.array([[1, 1], [2, 1], [1, 2], [6, 5], [7, 7], [6, 6]])\ny = np.array([\"blue\", \"blue\", \"blue\", \"red\", \"red\", \"red\"])\nnew = np.array([3, 2])\n\ndist = np.sqrt(((X - new) ** 2).sum(axis=1))\nnearest = np.argsort(dist)[:3]\nprint(dist.round(2))\nprint(Counter(y[nearest].tolist()).most_common(1)[0][0])</code></pre>\n<h2>With scikit-learn</h2>\n<pre><code>from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nX, y = load_wine(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0, stratify=y)\n\nfor name, model in [(\"raw\", KNeighborsClassifier(5)),\n                    (\"scaled\", make_pipeline(StandardScaler(), KNeighborsClassifier(5)))]:\n    print(name, round(model.fit(X_train, y_train).score(X_test, y_test), 3))</code></pre>\n<p>The scaled version is much better: without scaling, one column with large numbers decides who is \"near\".</p>\n<h2>Choosing k</h2>\n<pre><code>from sklearn.model_selection import cross_val_score\n\nfor k in [1, 3, 5, 9, 15, 31]:\n    model = make_pipeline(StandardScaler(), KNeighborsClassifier(k))\n    print(k, cross_val_score(model, X_train, y_train, cv=5).mean().round(3))</code></pre>\n<p>Use an odd <code>k</code> with two classes, so the vote cannot tie.</p>\n",
  [
   [
    "In KNN, <code>k</code> is",
    [
     "the number of classes",
     "the number of neighbours that vote",
     "the number of columns",
     "the learning rate"
    ],
    1,
    "You choose how many close examples to ask."
   ],
   [
    "The label of a new point is",
    [
     "the most common label among the neighbours",
     "the label of the farthest point",
     "always the first class",
     "the average of the column names"
    ],
    0,
    "It is a majority vote."
   ],
   [
    "Why scale the columns?",
    [
     "to add more rows",
     "KNN cannot read decimals",
     "to remove labels",
     "large-valued columns would dominate the distance"
    ],
    3,
    "Distance adds up the columns."
   ],
   [
    "With k = 1 the model tends to",
    [
     "underfit",
     "ignore the data",
     "overfit",
     "predict one class"
    ],
    2,
    "It follows every single dot, even noisy ones."
   ],
   [
    "With k equal to all the training rows it predicts",
    [
     "a perfect answer",
     "the majority class every time",
     "nothing",
     "a random class"
    ],
    1,
    "Every point votes, so the result never changes."
   ],
   [
    "What does <code>fit</code> mostly do in KNN?",
    [
     "stores the training data",
     "learns weights",
     "draws a chart",
     "deletes outliers"
    ],
    0,
    "The work happens at prediction time."
   ],
   [
    "To pick k we should use",
    [
     "the test score again and again",
     "the largest k",
     "a guess",
     "cross-validation on the training data"
    ],
    3,
    "The test set stays for the final check."
   ],
   [
    "An odd k with two classes",
    [
     "is always more accurate",
     "is required by Python",
     "avoids a tied vote",
     "scales the data"
    ],
    2,
    "3 or 5 votes cannot split in half."
   ],
   [
    "The distance from (0,0) to (3,4) is",
    [
     "7",
     "5",
     "12",
     "25"
    ],
    1,
    "The square root of 9 + 16."
   ],
   [
    "KNN can also predict a number by",
    [
     "averaging the neighbours' values",
     "counting letters",
     "multiplying the labels",
     "it cannot"
    ],
    0,
    "That is KNeighborsRegressor."
   ]
  ]
 ],
 [
  "ml-svm",
  "Support Vector Machines (SVM)",
  "Find the dividing line with the widest empty strip on both sides.",
  [
   "svm",
   "kernel",
   "margin",
   "classification"
  ],
  "<h2>The widest street</h2>\n<p>Many lines can separate two groups. SVM picks the one with the most empty room on each side. For a line <code>w·x + b = 0</code> the margin width is <code>2 / ||w||</code>.</p>\n<pre><code>import numpy as np\nfrom sklearn.svm import SVC\n\nX = np.array([[1, 1], [2, 2], [2, 0], [5, 5], [6, 6], [6, 4]])\ny = np.array([0, 0, 0, 1, 1, 1])\n\nmodel = SVC(kernel=\"linear\", C=100).fit(X, y)\nw, b = model.coef_[0], model.intercept_[0]\nprint(\"w =\", w.round(2), \"b =\", round(b, 2))\nprint(\"margin width =\", round(2 / np.linalg.norm(w), 2))\nprint(\"support vectors:\", model.support_vectors_.tolist())</code></pre>\n<h2>Curved boundaries: kernels</h2>\n<p>Two rings cannot be split by a straight line. The RBF kernel measures closeness and draws a curved boundary.</p>\n<pre><code>from sklearn.datasets import make_circles\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.svm import SVC\n\nX, y = make_circles(n_samples=300, factor=0.4, noise=0.08, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\n\nfor kernel in [\"linear\", \"rbf\"]:\n    acc = SVC(kernel=kernel).fit(X_train, y_train).score(X_test, y_test)\n    print(kernel, round(acc, 2))</code></pre>\n<h2>C: strict or forgiving</h2>\n<pre><code>for C in [0.01, 1, 100]:\n    m = SVC(kernel=\"rbf\", C=C).fit(X_train, y_train)\n    print(C, \"support vectors:\", m.n_support_.sum(), \"test:\", round(m.score(X_test, y_test), 2))</code></pre>\n<p>Small <code>C</code> gives a wide, forgiving margin. Large <code>C</code> tries hard to get every training point right. Scale your columns before an SVM.</p>\n",
  [
   [
    "SVM chooses the boundary with",
    [
     "the widest margin",
     "the most points on it",
     "the steepest slope",
     "the fewest columns"
    ],
    0,
    "Room on both sides is the goal."
   ],
   [
    "Support vectors are",
    [
     "all the points",
     "the column names",
     "the weights",
     "the points closest to the boundary"
    ],
    3,
    "Only they hold the boundary in place."
   ],
   [
    "If you delete a point far from the margin, the boundary",
    [
     "always flips",
     "disappears",
     "usually stays the same",
     "doubles"
    ],
    2,
    "Far points are not support vectors."
   ],
   [
    "The sign of <code>w·x + b</code> tells",
    [
     "the accuracy",
     "which side of the boundary x is on",
     "the number of rows",
     "the kernel"
    ],
    1,
    "Positive one class, negative the other."
   ],
   [
    "The margin width is",
    [
     "||w||",
     "2",
     "||w||",
     "w + b",
     "2b"
    ],
    1,
    "Smaller weights mean a wider street."
   ],
   [
    "A large C means",
    [
     "the margin ignores data",
     "fewer columns",
     "no kernel",
     "mistakes are punished hard"
    ],
    3,
    "It fits the training data tightly."
   ],
   [
    "The RBF kernel is useful when",
    [
     "there are no labels",
     "data is text only",
     "classes cannot be split by a straight line",
     "there is one point"
    ],
    2,
    "It allows curved boundaries."
   ],
   [
    "Before an SVM it is good to",
    [
     "shuffle the column names",
     "scale the columns",
     "remove the labels",
     "round everything"
    ],
    1,
    "Distances drive the model."
   ],
   [
    "<code>SVC</code> is used for",
    [
     "classification",
     "clustering without labels",
     "plotting",
     "reading files"
    ],
    0,
    "SVR is the number-predicting version."
   ],
   [
    "Very large gamma in RBF tends to",
    [
     "underfit",
     "do nothing",
     "remove support vectors",
     "overfit"
    ],
    3,
    "Each point only influences a tiny area."
   ]
  ]
 ],
 [
  "ml-gini",
  "Decision Trees: How Gini Picks a Question",
  "Measure how mixed a group is, and choose the split that cleans it most.",
  [
   "gini",
   "decision-tree",
   "split",
   "impurity"
  ],
  "<h2>Gini in one line</h2>\n<p>With shares <code>p</code> of each class: <code>gini = 1 - sum(p**2)</code>. A half and half group scores 0.5; a pure group scores 0.</p>\n<pre><code>import numpy as np\n\ndef gini(labels):\n    _, counts = np.unique(labels, return_counts=True)\n    p = counts / counts.sum()\n    return 1 - (p ** 2).sum()\n\nfor group in ([\"a\"] * 6, [\"a\"] * 3 + [\"b\"] * 3, [\"a\"] * 5 + [\"b\"]):\n    print(group, round(float(gini(group)), 3))</code></pre>\n<h2>Scoring a split</h2>\n<pre><code>hours = np.array([1, 2, 3, 4, 5, 6, 7, 8])\npassed = np.array([0, 0, 0, 1, 0, 1, 1, 1])\n\nfor cut in [2.5, 3.5, 4.5, 5.5]:\n    left, right = passed[hours &lt;= cut], passed[hours &gt; cut]\n    weighted = (len(left) * gini(left) + len(right) * gini(right)) / len(passed)\n    print(cut, round(float(weighted), 3))</code></pre>\n<p>The cut with the lowest number wins. The tree then repeats the same search inside each side.</p>\n<h2>The same thing in scikit-learn</h2>\n<pre><code>from sklearn.tree import DecisionTreeClassifier, export_text\n\ntree = DecisionTreeClassifier(max_depth=2, random_state=0)\ntree.fit(hours.reshape(-1, 1), passed)\nprint(export_text(tree, feature_names=[\"hours\"]))</code></pre>\n<p><code>max_depth</code> stops the tree before it memorises single rows.</p>\n",
  [
   [
    "A Gini of 0 means",
    [
     "the group is half and half",
     "the group is empty of columns",
     "the model failed",
     "the group holds one class only"
    ],
    3,
    "Nothing is mixed."
   ],
   [
    "The Gini of a 50/50 two-class group is",
    [
     "0",
     "1",
     "0.5",
     "0.25"
    ],
    2,
    "1 − 0.25 − 0.25."
   ],
   [
    "A tree chooses the split with the",
    [
     "highest weighted Gini",
     "lowest weighted Gini",
     "most columns",
     "largest number"
    ],
    1,
    "Cleaner children are better."
   ],
   [
    "Why weight each side by its size?",
    [
     "a big group should count more than a tiny one",
     "to make Gini negative",
     "Python needs it",
     "to add classes"
    ],
    0,
    "One pure row says little."
   ],
   [
    "Gain is",
    [
     "child plus parent",
     "number of leaves",
     "accuracy squared",
     "parent Gini minus weighted child Gini"
    ],
    3,
    "How much the split cleaned."
   ],
   [
    "A leaf predicts",
    [
     "a random class",
     "the first row",
     "the most common class in it",
     "always 0"
    ],
    2,
    "Majority of the rows that reached it."
   ],
   [
    "<code>max_depth</code> is used to",
    [
     "load data",
     "limit overfitting",
     "scale columns",
     "pick colours"
    ],
    1,
    "A shallow tree cannot memorise."
   ],
   [
    "The maximum Gini for two classes is",
    [
     "0.5",
     "1",
     "2",
     "0"
    ],
    0,
    "Reached at half and half."
   ],
   [
    "Do trees need scaled columns?",
    [
     "yes, always",
     "only for two rows",
     "only for labels",
     "no, each question looks at one column"
    ],
    3,
    "A threshold works in any unit."
   ],
   [
    "A regression tree scores splits with",
    [
     "Gini only",
     "cosine similarity",
     "squared error instead of Gini",
     "k-means"
    ],
    2,
    "Numbers have no classes to mix."
   ]
  ]
 ],
 [
  "ml-hclust",
  "Hierarchical Clustering and DBSCAN",
  "Two ways to group points without choosing centres: merge step by step, or follow dense areas.",
  [
   "clustering",
   "dbscan",
   "hierarchical",
   "unsupervised"
  ],
  "<h2>Merging step by step</h2>\n<p>Start with every point alone, then merge the closest pair again and again.</p>\n<pre><code>import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.cluster.hierarchy import linkage, dendrogram, fcluster\n\nX = np.array([[1, 1], [1.5, 1.2], [5, 5], [5.2, 5.4], [9, 1]])\nZ = linkage(X, method=\"ward\")\ndendrogram(Z, labels=list(\"ABCDE\"))\nplt.title(\"Which points joined first?\")\nplt.show()\nprint(fcluster(Z, t=3, criterion=\"maxclust\"))</code></pre>\n<h2>DBSCAN: follow the crowd</h2>\n<p>A point with at least <code>min_samples</code> points (itself included) within <code>eps</code> is a <b>core</b> point. Groups grow from core points.</p>\n<pre><code>import matplotlib.pyplot as plt\nfrom sklearn.cluster import DBSCAN, KMeans\nfrom sklearn.datasets import make_moons\n\nX, _ = make_moons(n_samples=200, noise=0.06, random_state=0)\ndb = DBSCAN(eps=0.25, min_samples=5).fit(X)\nkm = KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)\n\nfig, (a, b) = plt.subplots(1, 2, figsize=(8, 3))\na.scatter(*X.T, c=km.labels_); a.set_title(\"k-means\")\nb.scatter(*X.T, c=db.labels_); b.set_title(\"DBSCAN\")\nplt.show()</code></pre>\n<h2>Changing eps</h2>\n<pre><code>for eps in [0.05, 0.1, 0.25, 0.8]:\n    labels = DBSCAN(eps=eps, min_samples=5).fit_predict(X)\n    groups = len(set(labels.tolist()) - {-1})\n    print(eps, \"groups:\", groups, \"noise:\", int((labels == -1).sum()))</code></pre>\n<p>Too small an <code>eps</code> turns everything into noise; too big joins everything.</p>\n",
  [
   [
    "Agglomerative clustering starts with",
    [
     "one group with all points",
     "k random centres",
     "every point in its own group",
     "a labelled test set"
    ],
    2,
    "It only merges."
   ],
   [
    "A dendrogram shows",
    [
     "the accuracy",
     "the order and distance of merges",
     "the columns",
     "a regression line"
    ],
    1,
    "Height is the distance at which groups joined."
   ],
   [
    "DBSCAN marks noise with the label",
    [
     "-1",
     "0",
     "None",
     "99"
    ],
    0,
    "Noise is not part of any group."
   ],
   [
    "<code>eps</code> is",
    [
     "the number of groups",
     "the learning rate",
     "the number of rows",
     "the neighbourhood radius"
    ],
    3,
    "How far counts as near."
   ],
   [
    "With DBSCAN the number of groups is",
    [
     "given by you as k",
     "always 2",
     "found from the data",
     "equal to min_samples"
    ],
    2,
    "Dense areas define them."
   ],
   [
    "For two half-moon shapes, the better choice is usually",
    [
     "k-means",
     "DBSCAN",
     "linear regression",
     "PCA only"
    ],
    1,
    "It follows the curved shape."
   ],
   [
    "Single linkage measures the distance between groups by",
    [
     "their closest pair of points",
     "their farthest pair",
     "their centres only",
     "their sizes"
    ],
    0,
    "One close pair is enough."
   ],
   [
    "A very large eps gives",
    [
     "only noise",
     "more groups",
     "an error",
     "one big group"
    ],
    3,
    "Everybody is a neighbour."
   ],
   [
    "Ward linkage merges the pair that",
    [
     "has the most points",
     "is farthest",
     "increases the spread the least",
     "comes first"
    ],
    2,
    "It keeps groups compact."
   ],
   [
    "These methods are",
    [
     "supervised",
     "unsupervised",
     "reinforcement learning",
     "regression"
    ],
    1,
    "No labels are used."
   ]
  ]
 ],
 [
  "py-nlp",
  "NLP: spaCy and Naive Bayes",
  "Turn sentences into tokens and counts, then let probability guess the class.",
  [
   "nlp",
   "spacy",
   "naive-bayes",
   "text"
  ],
  "<h2>Tokens</h2>\n<p>A token is one piece of text, usually a word.</p>\n<pre><code>import re\n\ntext = \"The service was great, and the coffee was GREAT too!\"\ntokens = re.findall(r\"[a-z']+\", text.lower())\nstop = {\"the\", \"was\", \"and\", \"too\", \"a\", \"is\"}\nprint(tokens)\nprint([t for t in tokens if t not in stop])</code></pre>\n<h2>spaCy</h2>\n<p>spaCy also knows each word's role (noun, verb) and finds names. It does not run in the browser: use Colab or your own computer.</p>\n<pre><code>import spacy\n\nnlp = spacy.load(\"en_core_web_sm\")\ndoc = nlp(\"Dana bought two books in London on Monday.\")\nfor token in doc:\n    print(token.text, token.lemma_, token.pos_)\nfor ent in doc.ents:\n    print(ent.text, ent.label_)</code></pre>\n<h2>Counting words</h2>\n<pre><code>from sklearn.feature_extraction.text import CountVectorizer\n\ntexts = [\"great coffee great staff\", \"cold coffee slow staff\"]\nvec = CountVectorizer()\ncounts = vec.fit_transform(texts)\nprint(vec.get_feature_names_out())\nprint(counts.toarray())</code></pre>\n<h2>Naive Bayes</h2>\n<pre><code>from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ntexts = [\"great coffee\", \"lovely staff\", \"tasty cake\", \"cold coffee\", \"rude staff\", \"stale cake\"]\nlabels = [\"good\", \"good\", \"good\", \"bad\", \"bad\", \"bad\"]\n\nmodel = make_pipeline(CountVectorizer(), MultinomialNB()).fit(texts, labels)\nfor new in [\"great cake\", \"rude and cold\"]:\n    print(new, \"-&gt;\", model.predict([new])[0], model.predict_proba([new]).round(2))</code></pre>\n",
  [
   [
    "A token is",
    [
     "a password only",
     "one piece of text such as a word",
     "a whole book",
     "a column type"
    ],
    1,
    "Text is split into tokens."
   ],
   [
    "Stop words are",
    [
     "very common words with little meaning",
     "rude words",
     "the last words",
     "numbers"
    ],
    0,
    "Such as \"the\"."
   ],
   [
    "Lemmatization turns \"running\" into",
    [
     "running",
     "runs",
     "ran",
     "run"
    ],
    3,
    "The dictionary form."
   ],
   [
    "<code>CountVectorizer</code> produces",
    [
     "a chart",
     "a translation",
     "a table of word counts",
     "a neural network"
    ],
    2,
    "One column per word."
   ],
   [
    "Naive Bayes is \"naive\" because it assumes",
    [
     "all texts are short",
     "words are independent given the class",
     "there is one class",
     "counts are zero"
    ],
    1,
    "A simplification that works well."
   ],
   [
    "Add-one smoothing prevents",
    [
     "a zero probability for an unseen word",
     "long texts",
     "slow code",
     "stop words"
    ],
    0,
    "One zero would wipe the product."
   ],
   [
    "A prior is",
    [
     "the first word",
     "the accuracy",
     "the test set",
     "how common a class is before reading the text"
    ],
    3,
    "It comes from the training labels."
   ],
   [
    "spaCy's <code>ent.label_</code> gives",
    [
     "the word count",
     "the class of the review",
     "the kind of named entity",
     "the line number"
    ],
    2,
    "PERSON, GPE, DATE and so on."
   ],
   [
    "TF-IDF gives less weight to words that",
    [
     "appear once",
     "appear in many documents",
     "are long",
     "start with a capital"
    ],
    1,
    "They do not separate documents."
   ],
   [
    "<code>predict_proba</code> returns",
    [
     "a probability for each class",
     "the words",
     "the tokens",
     "an error"
    ],
    0,
    "They add up to 1."
   ]
  ]
 ],
 [
  "nn-cnn",
  "CNNs and Keras: Seeing with Filters",
  "Slide a small filter over an image to find edges and shapes, then stack the layers in Keras.",
  [
   "cnn",
   "keras",
   "convolution",
   "images"
  ],
  "<h2>One convolution by hand</h2>\n<pre><code>import numpy as np\n\nimage = np.zeros((6, 6))\nimage[:, 3:] = 1                      # right half is bright\nedge = np.array([[-1, 0, 1]] * 3)     # looks for a vertical edge\n\nout = np.array([[(image[r:r+3, c:c+3] * edge).sum() for c in range(4)] for r in range(4)])\nprint(out)</code></pre>\n<p>Large numbers appear exactly where dark turns into bright.</p>\n<h2>Max pooling</h2>\n<pre><code>pooled = np.array([[out[r:r+2, c:c+2].max() for c in (0, 2)] for r in (0, 2)])\nprint(pooled)</code></pre>\n<h2>The same idea in Keras</h2>\n<p>Keras needs TensorFlow, which does not run in the browser: use Colab.</p>\n<pre><code>from tensorflow import keras\nfrom tensorflow.keras import layers\n\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\nx_train = x_train[..., None] / 255.0\nx_test = x_test[..., None] / 255.0\n\nmodel = keras.Sequential([\n    keras.Input(shape=(28, 28, 1)),\n    layers.Conv2D(16, 3, activation=\"relu\"),\n    layers.MaxPooling2D(2),\n    layers.Conv2D(32, 3, activation=\"relu\"),\n    layers.MaxPooling2D(2),\n    layers.Flatten(),\n    layers.Dense(10, activation=\"softmax\"),\n])\nmodel.compile(optimizer=\"adam\", loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(x_train, y_train, epochs=2, validation_split=0.1)\nprint(model.evaluate(x_test, y_test))</code></pre>\n",
  [
   [
    "A convolution",
    [
     "multiplies a window by a filter and sums",
     "sorts the pixels",
     "removes colour",
     "counts words"
    ],
    0,
    "One number per window position."
   ],
   [
    "The filter values in a CNN are",
    [
     "typed by hand always",
     "random forever",
     "the labels",
     "learned during training"
    ],
    3,
    "Training adjusts them."
   ],
   [
    "Max pooling keeps",
    [
     "the average of all pixels",
     "the first pixel",
     "the largest value in each block",
     "the smallest"
    ],
    2,
    "Strongest signal."
   ],
   [
    "A 28x28 image with a 3x3 filter and no padding gives",
    [
     "28x28",
     "26x26",
     "25x25",
     "3x3"
    ],
    1,
    "28 - 3 + 1."
   ],
   [
    "<code>Flatten</code> turns a map into",
    [
     "one long vector",
     "a bigger image",
     "a label",
     "a filter"
    ],
    0,
    "So a Dense layer can read it."
   ],
   [
    "<code>softmax</code> gives",
    [
     "only 0 or 1",
     "negative numbers",
     "the input",
     "probabilities that add to 1"
    ],
    3,
    "One per class."
   ],
   [
    "Sharing one filter across the image means",
    [
     "more weights",
     "no learning",
     "far fewer weights than a dense layer",
     "no edges"
    ],
    2,
    "The same few numbers are reused."
   ],
   [
    "<code>epochs=2</code> means",
    [
     "two layers",
     "two passes over the training data",
     "two classes",
     "two images"
    ],
    1,
    "One epoch sees every row once."
   ],
   [
    "Dividing pixels by 255",
    [
     "puts them between 0 and 1",
     "removes noise",
     "adds colour",
     "makes labels"
    ],
    0,
    "Easier to train."
   ],
   [
    "<code>validation_split=0.1</code>",
    [
     "trains on 10%",
     "drops 10 layers",
     "adds 10 epochs",
     "keeps 10% aside to watch progress"
    ],
    3,
    "It detects overfitting."
   ]
  ]
 ],
 [
  "nn-genai",
  "Generative AI: LLMs, Transformers and Diffusion",
  "How a model writes one token at a time, what attention does, and how images appear from noise.",
  [
   "genai",
   "llm",
   "transformer",
   "diffusion"
  ],
  "<h2>From scores to probabilities</h2>\n<p>The model gives every possible next token a score. <b>Softmax</b> turns scores into probabilities.</p>\n<pre><code>import numpy as np\n\nwords = [\"coffee\", \"tea\", \"juice\", \"rocks\"]\nscores = np.array([3.0, 2.0, 1.0, -2.0])\n\ndef softmax(s, temperature=1.0):\n    e = np.exp((s - s.max()) / temperature)\n    return e / e.sum()\n\nfor t in [0.3, 1.0, 3.0]:\n    print(t, dict(zip(words, softmax(scores, t).round(2).tolist())))</code></pre>\n<h2>A tiny text generator</h2>\n<p>This one only remembers which word followed which. An LLM does the same job with far more context.</p>\n<pre><code>import random\n\ntext = \"i like coffee . i like tea . you like coffee .\"\nwords = text.split()\nfollow = {}\nfor a, b in zip(words, words[1:]):\n    follow.setdefault(a, []).append(b)\n\nrandom.seed(3)\nword, out = \"i\", [\"i\"]\nfor _ in range(7):\n    word = random.choice(follow[word])\n    out.append(word)\nprint(\" \".join(out))</code></pre>\n<h2>Attention</h2>\n<pre><code>import numpy as np\n\ntokens = [\"the\", \"cat\", \"sat\"]\nV = np.array([[0.1, 0.0], [1.0, 0.2], [0.3, 0.9]])\nquery = np.array([0.2, 1.0])\n\ns = V @ query / np.sqrt(2)\nweights = np.exp(s) / np.exp(s).sum()\nprint(dict(zip(tokens, weights.round(2).tolist())))\nprint(\"new vector:\", (weights @ V).round(2))</code></pre>\n<h2>Diffusion in one picture</h2>\n<p>Training adds noise to images and teaches a network to remove it. Here the \"network\" is cheating and knows the target, to show the steps.</p>\n<pre><code>import numpy as np\nimport matplotlib.pyplot as plt\n\ntarget = np.eye(8) + np.eye(8)[::-1]\nx = np.random.default_rng(0).normal(size=(8, 8))\nfig, axes = plt.subplots(1, 4, figsize=(8, 2))\nfor ax in axes:\n    ax.imshow(x, cmap=\"gray\"); ax.axis(\"off\")\n    x = 0.4 * x + 0.6 * target\nplt.show()</code></pre>\n",
  [
   [
    "An LLM generates text by",
    [
     "copying one web page",
     "sorting words",
     "using only rules",
     "predicting the next token again and again"
    ],
    3,
    "One token at a time."
   ],
   [
    "A token is",
    [
     "always a sentence",
     "a whole document",
     "a word or part of a word",
     "an image"
    ],
    2,
    "Models split text into pieces."
   ],
   [
    "Softmax outputs",
    [
     "any numbers",
     "probabilities that add to 1",
     "only zeros",
     "words"
    ],
    1,
    "Scores become shares."
   ],
   [
    "A low temperature makes output",
    [
     "more predictable",
     "more random",
     "longer",
     "empty"
    ],
    0,
    "The top choice dominates."
   ],
   [
    "Attention tells the model",
    [
     "how long to train",
     "the file size",
     "the language only",
     "which earlier tokens matter now"
    ],
    3,
    "A weighted look back."
   ],
   [
    "An embedding is",
    [
     "a password",
     "a picture frame",
     "a list of numbers that carries meaning",
     "a loop"
    ],
    2,
    "Similar meanings get close vectors."
   ],
   [
    "Diffusion models create images by",
    [
     "drawing lines from rules",
     "removing noise step by step",
     "copying pixels",
     "sorting colours"
    ],
    1,
    "Start from noise."
   ],
   [
    "A hallucination is",
    [
     "a confident answer that is false",
     "a slow reply",
     "a blank page",
     "a training method"
    ],
    0,
    "Fluent is not the same as true."
   ],
   [
    "The context window is",
    [
     "the screen size",
     "the number of users",
     "the learning rate",
     "how much text the model can see at once"
    ],
    3,
    "Older text falls outside."
   ],
   [
    "A transformer processes tokens",
    [
     "strictly one letter at a time",
     "without numbers",
     "in parallel, linked by attention",
     "only in images"
    ],
    2,
    "That made large training practical."
   ]
  ]
 ],
 [
  "nn-rag",
  "RAG: Answering from Your Own Documents",
  "Find the most relevant pieces of text first, then ask the model to answer from them.",
  [
   "rag",
   "retrieval",
   "embeddings",
   "llm"
  ],
  "<h2>1. Chunks</h2>\n<pre><code>doc = (\"The library opens at nine. It closes at six on weekdays. \"\n       \"Members may borrow five books. Borrowed books must be returned in two weeks. \"\n       \"The cafe sells coffee and cake.\")\nchunks = [s.strip() + \".\" for s in doc.split(\".\") if s.strip()]\nfor i, c in enumerate(chunks):\n    print(i, c)</code></pre>\n<h2>2. Vectors and similarity</h2>\n<p>Real systems use a neural embedding model that understands meaning. TF-IDF (word weights) shows the same steps and runs anywhere.</p>\n<pre><code>from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nvec = TfidfVectorizer(stop_words=\"english\")\nM = vec.fit_transform(chunks)\n\nquestion = \"How many books can members borrow?\"\nscores = cosine_similarity(vec.transform([question]), M)[0]\nbest = scores.argsort()[::-1][:2]\nfor i in best:\n    print(round(float(scores[i]), 2), chunks[i])</code></pre>\n<h2>3. Build the prompt</h2>\n<pre><code>context = \"\\n\".join(chunks[i] for i in best)\nprompt = f\"\"\"Answer only from the context. If it is not there, say you do not know.\n\nContext:\n{context}\n\nQuestion: {question}\"\"\"\nprint(prompt)</code></pre>\n<h2>4. The model answers</h2>\n<p>The prompt is then sent to a language model. Keep its key outside your code, and check the answer against the chunks.</p>\n",
  [
   [
    "RAG stands for",
    [
     "random access graph",
     "rapid AI growth",
     "retrieval-augmented generation",
     "rule and grammar"
    ],
    2,
    "Retrieve, then generate."
   ],
   [
    "Documents are split into chunks to",
    [
     "make files bigger",
     "find just the relevant parts",
     "train from zero",
     "remove words"
    ],
    1,
    "Small pieces fit the prompt."
   ],
   [
    "Retrieval ranks chunks by",
    [
     "similarity to the question",
     "length",
     "alphabet",
     "date only"
    ],
    0,
    "Closest first."
   ],
   [
    "A vector database stores",
    [
     "passwords",
     "images of text only",
     "model weights",
     "embeddings for fast similarity search"
    ],
    3,
    "Built for nearest-vector lookups."
   ],
   [
    "Does RAG change the model's weights?",
    [
     "yes, every question",
     "only at night",
     "no",
     "always by half"
    ],
    2,
    "It only changes the prompt."
   ],
   [
    "Cosine similarity compares",
    [
     "their lengths only",
     "the angle between two vectors",
     "word order",
     "file size"
    ],
    1,
    "1 means same direction."
   ],
   [
    "If retrieval brings the wrong chunk",
    [
     "the answer is likely wrong",
     "nothing changes",
     "the model retrains",
     "it is always right"
    ],
    0,
    "The model reads what it gets."
   ],
   [
    "A good instruction in the prompt is",
    [
     "guess boldly",
     "ignore the context",
     "repeat the question",
     "answer only from the context or say you do not know"
    ],
    3,
    "It reduces invention."
   ],
   [
    "Chunks that are too large",
    [
     "cannot be stored",
     "have no vectors",
     "carry lots of unrelated text",
     "remove the question"
    ],
    2,
    "They dilute the match."
   ],
   [
    "Overlap between chunks helps",
    [
     "double the price only",
     "keep a sentence's context across the cut",
     "delete facts",
     "sort pages"
    ],
    1,
    "Ideas are not cut in half."
   ]
  ]
 ]
];
window.PY_POOL = (window.PY_POOL || []).concat(data.map(([id, title, summary, tags, body, quiz]) => ({
  id, title, summary, tags: ["python"].concat(tags), body,
  quiz: quiz.map(([q, options, answer, explain]) => ({ q, options, answer, explain }))
})));
window.PY_EXTRA_ABOUT = Object.assign(window.PY_EXTRA_ABOUT || {}, {
 "ml-knn": {
  "what": "KNN keeps the training examples and, for a new point, looks at the <b>k</b> closest ones. The most common label among them wins.",
  "points": [
   "Distance is usually straight-line (Euclidean) distance.",
   "A small k follows every dot; a large k smooths everything out.",
   "Scale the columns first, or the biggest numbers decide the distance."
  ],
  "why": "It is the easiest model to picture, and a strong baseline for small tables."
 },
 "ml-svm": {
  "what": "An SVM looks for the boundary that separates two classes with the <b>widest margin</b>. The points that touch the margin are the <b>support vectors</b>.",
  "points": [
   "The score <code>w·x + b</code> is positive on one side and negative on the other.",
   "<code>C</code> sets how strict it is about mistakes.",
   "A <b>kernel</b> lets the boundary bend."
  ],
  "why": "A wide margin leaves room for new points, so the model generalises well."
 },
 "ml-gini": {
  "what": "<b>Gini impurity</b> measures how mixed a group is: 0 means one class only. A tree tries many questions and keeps the one with the lowest weighted Gini.",
  "points": [
   "Gini = 1 − (p1² + p2² + …).",
   "Weight each side by how many rows went there.",
   "The gain is parent Gini minus the weighted Gini."
  ],
  "why": "It explains why a tree asked that question first."
 },
 "ml-hclust": {
  "what": "<b>Hierarchical</b> clustering keeps merging the two closest groups into a tree. <b>DBSCAN</b> grows groups through crowded areas and marks lonely points as noise.",
  "points": [
   "The tree drawing is called a dendrogram; cutting it gives the groups.",
   "DBSCAN needs <code>eps</code> (radius) and <code>min_samples</code> (crowd size).",
   "DBSCAN labels noise as -1."
  ],
  "why": "k-means only likes round groups; these two handle other shapes and outliers."
 },
 "py-nlp": {
  "what": "<b>NLP</b> (natural language processing) means working with human text. You split it into <b>tokens</b>, count them, and <b>Naive Bayes</b> picks the most probable class.",
  "points": [
   "Stop words are very common words such as \"the\" and \"is\".",
   "Naive Bayes multiplies word probabilities, assuming words are independent.",
   "Adding 1 to every count stops an unseen word from giving zero."
  ],
  "why": "Spam filters and review sorting started exactly like this."
 },
 "nn-cnn": {
  "what": "A <b>CNN</b> (convolutional neural network) slides small filters over an image. Each filter lights up where its pattern appears, and the network learns the filters itself.",
  "points": [
   "A convolution multiplies a small window by the filter and sums.",
   "Pooling shrinks the map and keeps the strongest signal.",
   "Without padding, size n with filter k gives n - k + 1."
  ],
  "why": "This is how computers read photos, handwriting and medical scans."
 },
 "nn-genai": {
  "what": "A <b>large language model</b> predicts the next <b>token</b> (a word or part of one), adds it, and repeats. A <b>transformer</b> uses <b>attention</b> to decide which earlier tokens matter.",
  "points": [
   "Temperature controls how adventurous the choice is.",
   "Attention weights add up to 1.",
   "Diffusion models start from noise and clean it step by step."
  ],
  "why": "Chat assistants and image generators are built on these ideas."
 },
 "nn-rag": {
  "what": "<b>RAG</b> (retrieval-augmented generation) searches your documents for the pieces closest to the question and puts them into the prompt. The model answers from that text.",
  "points": [
   "Documents are cut into small <b>chunks</b>.",
   "Each chunk and the question become vectors.",
   "Cosine similarity ranks the chunks."
  ],
  "why": "It lets a model use private or new information without retraining."
 }
});
})();
