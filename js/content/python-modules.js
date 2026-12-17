(function () {
// Groups the Python lesson pool (python.js, python-core.js, python-data.js,
// python-algo.js, python-extra.js) into topic modules of the "Python for Data Science" category.
const pool = {};
(window.PY_POOL || []).forEach(l => { pool[l.id] = l; });
const mod = (id, title, icon, desc, ids) => COURSE.modules.push({
  id, track: id === "py-sql" ? "sql" : "python", title, icon, desc,
  lessons: ids.map(i => { if (!pool[i]) throw new Error("Missing Python lesson " + i); return pool[i]; })
});

mod("python", "Python Basics", "code",
  "Start from zero: print, variables, number types, decisions, for and while loops.",
  ["python-basics", "py-types", "py-floats", "py-imports", "py-if", "py-operators", "py-match", "py-loops", "py-while"]);

mod("py-text", "Strings & Regex", "text",
  "Work with text: joining, f-strings, string methods, regular expressions, and a first step into NLP.",
  ["py-strings", "py-regex", "py-nlp"]);

mod("py-collections", "Lists, Tuples, Sets & Dictionaries", "box",
  "Python's four collections, list comprehensions, and the loop patterns that use them.",
  ["python-lists", "py-tuples-sets", "py-slicing", "py-dicts", "py-dict-set", "py-comprehensions", "py-loop-patterns"]);

mod("py-funcs", "Functions", "fn",
  "Write your own functions: arguments, defaults, scope, lambda, sorted with a key, and generators.",
  ["py-functions", "py-func-args", "py-lambda", "py-iterators", "py-generators", "py-closures"]);

mod("py-oop", "Classes & Errors", "obj",
  "Build your own types with classes and inheritance, and handle errors with try / except.",
  ["py-classes", "py-oop-more", "py-errors"]);

mod("py-io", "Files, CSV & JSON", "file",
  "Read and write files, and load the two most common data formats.",
  ["py-files", "py-with", "py-json-csv"]);

mod("numpy", "NumPy", "grid",
  "Fast arrays: create, reshape, index and slice, broadcast, and summarize along an axis.",
  ["py-numpy", "np-arrays", "np-broadcast"]);

mod("pandas", "pandas", "table",
  "Tables of data: select, filter, clean, transform, group, merge, and handle text and dates.",
  ["py-pandas", "pd-read-csv", "pd-select", "pd-clean", "pd-transform", "pd-groupby", "pd-merge", "pd-text-dates"]);

mod("py-algo", "Algorithms & Data Structures", "tree",
  "Big-O, hash maps, searching, sorting, recursion, stacks, queues, linked lists, trees and graphs.",
  ["algo-bigo", "algo-hashing", "algo-search", "algo-sort", "algo-recursion", "algo-stack-queue", "algo-linked-list", "algo-trees", "algo-graphs"]);

mod("py-charts", "Charts: Matplotlib & Seaborn", "bars",
  "Line, bar, histogram and scatter charts, subplots, and charts straight from a table.",
  ["viz-first", "viz-dist", "viz-seaborn"]);

mod("py-sql", "SQL for Data Science", "db",
  "Ask a database questions: filter, group, join tables, and build reports.",
  ["sql-select", "sql-group", "sql-join", "sql-more"]);

mod("py-product", "Product Analytics", "funnel",
  "Product metrics, funnels, cohorts and retention, and A/B tests.",
  ["pa-metrics", "pa-cohorts", "pa-abtest"]);

mod("py-ml", "Machine Learning with scikit-learn", "dots",
  "Train and test models: regression and curves, classification, KNN and SVM, data preparation, trees, pipelines, tuning and clustering.",
  ["ml-first", "ml-regression", "ml-curves", "ml-classify", "ml-knn", "ml-svm", "ml-features", "ml-gini", "ml-trees", "ml-pipeline", "ml-cluster", "ml-hclust"]);

mod("py-nn", "Neural Networks", "net",
  "From one neuron to a trained network, then CNNs, generative AI and answering from your own documents (RAG).",
  ["nn-neuron", "nn-learning", "nn-train", "nn-cnn", "nn-genai", "nn-rag"]);

mod("py-rl", "Reinforcement Learning", "dots",
  "Learn by trial and reward, from zero: bandits, returns, Q-learning, policy gradients, PPO and RL for language models.",
  ["rl-intro", "rl-bandit", "rl-mdp", "rl-values", "rl-qlearning", "rl-deep", "rl-policy", "rl-ppo", "rl-grpo"]);
// Explanation image for each Python topic (made by tools/make_topic_images.py).
COURSE.modules.forEach(m => { if (m.track === "python" || m.track === "sql") m.img = "images/topic-" + m.id + ".png"; });
})();
