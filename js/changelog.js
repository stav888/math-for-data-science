// CHANGELOG: what is new or changed on the site. Newest first.
// To add an update: put a new object at the TOP of ENTRIES (date, title, items).
// An item is a text, or [text, "#/route"] to add a "See it" link to the page it is about.
(function () {
  const ENTRIES = [
  { date: "2026-12-20", title: "Full notes expanded across Math", items: [
    ["Start Here basics, probability, calculus, linear algebra and statistics: Full notes now cover more of each topic, with worked examples and bold key numbers.", "#/l/arithmetic"],
    ["TRY panel numbers stay bold even on Interactive pages.", "#/l/factorization"]
  ] },
  { date: "2026-12-20", title: "Two new Math lessons from the CodeSignal gap map", items: [
    ["Factors, Primes & Divisibility: factor trees, divisibility shortcuts, HCF/LCM, with interactive tools and Guided steps.", "#/l/factorization"],
    ["Rational & Irrational Numbers: terminating vs repeating decimals, placing square roots, and why √2 is not a fraction.", "#/l/irrational-numbers"]
  ] },
  { date: "2026-12-20", title: "Every Math lesson now has exercises in its Beginner → Expert steps", items: [
    ["All 50 Math lessons got step-by-step practice built from their own questions, with hints and a full solution.", "#/l/powers-roots"],
    ["The three lessons with hand-written exercises (Numbers & Order of Operations, Vectors, Linear Regression) keep theirs.", "#/l/arithmetic"]
  ] },
  { date: "2026-12-20", title: "Beginner → Expert steps: real exercises, not just one question", items: [
    ["Each level now has three short multi-step exercises with fresh numbers, hints, a full solution and a New numbers button.", "#/l/arithmetic"],
    ["Added to Numbers & Order of Operations, Vectors and Linear Regression.", "#/l/linear-regression"]
  ] },
  { date: "2026-12-20", title: "Linear Regression: interactive page", items: [
    ["Move a line by hand until the squares are small, predict with it, and click the student it missed the most.", "#/l/linear-regression"],
    ["See where the best line comes from with numbers you can edit, what R² compares, and how one typing error moves the whole line.", "#/l/linear-regression"],
    "Practice in five levels: predict, residual, slope and intercept, R², and what the slope says."
  ] },
  { date: "2026-12-20", title: "Interactive pages: more to do, and the reasons behind the rules", items: [
    ["Numbers & Order of Operations: click the operation that goes first, see why × goes before + on a real bill, why two minus signs make a plus, and how a fraction bar hides brackets.", "#/l/arithmetic"],
    ["Vectors: what adding, subtracting and scaling mean, guess where the answer lands, and find the most similar customer by distance.", "#/l/vectors"],
    "Practice now recognises common wrong answers and tells you what happened."
  ] },
  { date: "2026-12-20", title: "Numbers & Order of Operations: interactive tools", items: [
    ["Step-by-step solver: type any expression and watch one operation at a time, with the Python version at the end.", "#/l/arithmetic"],
    ["Number line you can move, a sign-rule slider, four classic traps you can step through, and practice problems that never run out (hint after one miss, full solution after two).", "#/l/arithmetic"],
    "The lesson now opens as one scrolling interactive page (solver, number line, sign slider, traps, practice). The Beginner → Expert steps are one click away.",
    "All three tabs (Beginner, Advanced, Expert) are now open from the start."
  ] },
  { date: "2026-12-20", title: "Numbers & Order of Operations: one step at a time", items: [
    ["In Beginner, Advanced and Expert, each idea is its own step with a check before Next. Advanced opens after Beginner, and Expert after Advanced.", "#/l/arithmetic"]
  ] },
  { date: "2026-12-19", title: "New tab: Beginner → Advanced → Expert on every topic", items: [
    ["Every one of the 138 topics (math, Python, SQL, data, algorithms, ML, neural nets, product analytics, RL) now has three levels: simple words first, then the rules and traps, then expert depth. Each level ends with a check question (414 in total).", "#/l/derivatives"],
    ["Open any lesson and press the Beginner → Expert tab. Your answers are remembered in this browser.", "#/l/py-numpy"]
  ] },
  { date: "2026-12-19", title: "New explanation screens with questions across math and Python", items: [
    ["SciPy ideas (optimise, integrate, curve fit, solve, stats), web API basics and more Python and pandas screens.", "#/l/gradient-descent"],
    ["Powers and roots, percent, graphs, functions, divisibility and primes: new short screens with questions.", "#/l/powers-roots"],
    ["Probability, vectors, eigenvalues, Newton method, plus Python loops, lists, functions and pandas basics."],
    ["SQL joins and grouping, machine learning basics, neural nets, algorithms (Big-O, sorting, graphs), Bayes, graph shifts, rates and Python regex, closures, files and plotting.", "#/l/sql-join"]
  ] },
  { date: "2026-12-17", title: "Live picture beside the code", items: [
    ["Values and the Bellman Equation: edit the code and the 3 × 3 grid redraws itself (Full notes tab).", "#/l/rl-values"]
  ] },
  { date: "2026-12-17", title: "8 new Python lessons with interactive visualizers (in the Full notes tab)", items: [
    ["K-Nearest Neighbours: click the board and watch the neighbours vote.", "#/l/ml-knn"],
    ["Support Vector Machines: move the line and find the widest margin.", "#/l/ml-svm"],
    ["Decision trees and Gini: build a split with coloured blocks.", "#/l/ml-gini"],
    ["Hierarchical clustering and DBSCAN: change eps and see the groups.", "#/l/ml-hclust"],
    ["NLP, spaCy and Naive Bayes: type a sentence and see how it is scored.", "#/l/py-nlp"],
    ["CNNs and Keras: paint pixels and slide a filter.", "#/l/nn-cnn"],
    ["Generative AI: play with temperature and top-k.", "#/l/nn-genai"],
    ["RAG: ask a question and see which text is retrieved.", "#/l/nn-rag"],
    ["The regression lesson now has a live linear regression tool.", "#/l/ml-regression"]
  ] },
    { date: "2026-12-17", title: "Eight new data-science lessons", items: [
      ["Exponentials & Logarithms: 20 exercises with Show Steps.", "#/l/logarithms"],
      ["Expected Value & Variance: 20 exercises with Show Steps.", "#/l/expected-value"],
      ["Counting: Permutations & Combinations: 20 exercises with Show Steps.", "#/l/combinatorics"],
      ["Markov Chains: 20 exercises with Show Steps.", "#/l/markov-chains"],
      ["Multiple & Logistic Regression: 20 exercises with Show Steps.", "#/l/logistic-regression"],
      ["Maximum Likelihood & Cross-Entropy: 20 exercises with Show Steps.", "#/l/likelihood-cross-entropy"],
      ["Time Series Basics: 20 exercises with Show Steps.", "#/l/time-series"],
      ["Constrained Optimization & Lagrange Multipliers: 20 exercises with Show Steps.", "#/l/lagrange"]
    ] },
    { date: "2026-12-17", title: "New lesson: Graphing Lines & Parabolas", items: [
      ["Start Here has a new lesson: intercepts, the highest or lowest point, and symmetry, with a picture, a worked example, sliders to try and 20 exercises.", "#/l/graphing-functions"]
    ] },
    { date: "2026-12-17", title: "Show Steps: step-by-step solutions", items: [
      ["Every guided lesson question now has a Show Steps button under it, with a short step-by-step solution.", "#/l/linear-systems"],
      ["The Explore challenges in the Statistics Lab and the Algebra Lab have Show Steps too.", "#/lab/statistics/explore"]
    ] },
    { date: "2026-12-17", title: "Python paths in level columns", items: [
      ["On My learning, each topic sits in the column of its own level: Intermediate in amber, Beginner in teal. A path stays in that column only when its topics match.", "#/python"]
    ] },
    { date: "2026-12-17", title: "Colored code in About this topic", items: [
      ["The code block in the “About this topic” box now uses the same syntax colors as the notebooks and guided lessons.", "#/l/py-floats"]
    ] },
    { date: "2026-12-17", title: "Twenty exercises in every lesson", items: [
      ["Guided lessons now show 20 exercise cubes instead of 5. Ten extra places are repeats of existing questions, so every answer stays correct.", "#/l/ml-trees"],
      ["Shuffle still moves only the blue selection. The 20 questions and their colors stay where they are.", "#/l/ml-trees"]
    ] },
    { date: "2026-12-16", title: "Clearer exercise cube colors", items: [
      ["Selected cube uses a ring so the soft level fill stays visible (no solid paint over the transparency).", "#/l/ml-trees"],
      ["Calmer green / amber / blue fills. Your five cubes and their colors come back when you enter the lesson — not only after Shuffle.", "#/l/ml-trees"]
    ] },
    { date: "2026-12-16", title: "Exercise colors: green / amber / level fill", items: [
      ["Guided lesson numbers: green only after a correct answer, amber after a try that is not solved yet, and a level fill (1–10) on the cube from how you solved it. Colors are saved in this browser and come back when you return.", "#/l/ml-trees"],
      ["Code samples inside guided lessons use the same dark colored highlighting as the notebooks.", "#/l/ml-trees"]
    ] },
    { date: "2026-12-16", title: "Shuffle keeps your green mark on the same question", items: [
      ["In guided lessons, Shuffle no longer makes a done/level color look like it jumped onto another exercise number. The mark stays with that question, and a level without “done” is only a thin bar.", "#/l/ml-trees"]
    ] },
    { date: "2026-12-16", title: "Lesson pictures match the topic", items: [
      ["On Classification (and other ML lessons with an essay), the top picture is the essay diagram you can click into — not the generic module sketch. About this topic now explains classification, the confusion matrix, precision and recall.", "#/l/ml-classify"],
      ["Each lesson picks its own primary essay image (Trees → Decision Trees, First models → Train/Test/Validation) so the wrong diagram no longer shows.", "#/l/ml-trees"]
    ] },
    { date: "2026-12-16", title: "All learning paths open by default", items: [
      ["On My learning (Python home), All learning paths starts open so the 14 paths are visible without an extra click.", "#/python"]
    ] },
    { date: "2026-12-16", title: "More interactive ML essays", items: [
      ["Decision Trees: depth slider, axis-aligned splits, entropy lab, and overfitting on held-out trunks.", "#/explain/decision-trees"],
      ["ROC & AUC: sweep the threshold on a live ROC curve and read the area under it.", "#/explain/roc-auc"],
      ["Bias & Variance: dial polynomial degree and watch underfit vs overfit on a noisy curve.", "#/explain/bias-variance"]
    ] },
    { date: "2026-12-16", title: "Train, Test & Validation essay", items: [
      ["Interactive essay: three data piles, feature buttons, a live decision boundary, and drag-able training pets — so you feel why validation chooses and the test set only reports.", "#/explain/train-test-validation"]
    ] },
    { date: "2026-12-16", title: "Topics sidebar opens by chapter", items: [
      "In Topics, click a subject to expand its lessons (and collapse the others). Related interactive essays show as a clear promo box on the lesson page, and topic pictures stay visible."
    ] },
    { date: "2026-12-16", title: "Editorial layout for Precision & Recall", items: [
      ["Precision & Recall now reads like a chaptered essay: a chapter rail that follows your scroll, plus three concept cards for precision, recall and F1.", "#/explain/precision-recall"]
    ] },
    { date: "2026-12-16", title: "F1 grid responds to hover", items: [
      ["On Precision & Recall, moving the pointer over the F1 colour grid updates the score live — you no longer need to click a cell.", "#/explain/precision-recall"]
    ] },
    { date: "2026-12-16", title: "Precision & Recall icons", items: [
      ["The Precision & Recall picture now has playful icon cards: a bullseye for precision and people-dots for recall, still in the course colours.", "#/explain/precision-recall"]
    ] },
    { date: "2026-12-16", title: "Balanced page width", items: [
      ["Pages sit in a centered column (~1000px) so content no longer looks stretched across a huge empty window. Topic pictures fill that column; code labs stay wider when needed.", "#/explain/precision-recall"]
    ] },
    { date: "2026-12-16", title: "Topic pictures sized again", items: [
      ["Topic explanation pictures (including Precision & Recall) follow the page column instead of stretching full-bleed.", "#/explain/precision-recall"]
    ] },
    { date: "2026-12-16", title: "Tighter page margins", items: [
      "Side padding is modest; the main column is centered so wide screens do not leave a smeared empty layout."
    ] },
    { date: "2026-12-16", title: "Precision & Recall picture", items: [
      ["The Precision & Recall essay now opens with a clear diagram of the confusion matrix, precision, recall, and the threshold tradeoff.", "#/explain/precision-recall"]
    ] },
    { date: "2026-12-16", title: "Tasks page scroll fix", items: [
      ["Scrolling on Tasks for me no longer gets stuck when you try to scroll back up. The exercise box fits the remaining screen, and nested panes release the scroll to the page.", "#/tasks"]
    ] },
    { date: "2026-12-16", title: "Precision & Recall lab, clearer Python home", items: [
      ["Interactive Precision & Recall essay: scroll the story, drag the threshold on the beeswarm, live confusion matrix, and an F1 heatmap lab.", "#/explain/precision-recall"],
      ["Python home leads with one next step and three doors. Extra learning paths stay folded under All learning paths.", "#/python"],
      "Linked from the Classification and the Confusion Matrix lesson notes."
    ] },
    { date: "2026-12-16", title: "Sun and moon theme button", items: [
      "A sun/moon button in the top bar switches light and dark theme. Your choice is saved in this browser."
    ] },
    { date: "2026-12-16", title: "Python and SQL courses: one screen, no page scroll", items: [
      ["The Python Course and SQL Course fill the window height on desktop. The contents list on the left still scrolls; the lesson and editor stay on one screen.", "#/pycourse"],
      ["Same layout for the SQL Course.", "#/sqlcourse"]
    ] },
    { date: "2026-12-16", title: "Python Course editor: syntax colors like the Playground", items: [
      ["The Python Course code editor now uses the same colored highlighting as the Playground (keywords, strings, numbers, comments, and line numbers).", "#/pycourse"],
      "Hints and lesson code samples use the same colors.",
      "Ctrl+Enter checks an exercise; Shift+Enter still only runs the code.",
      "Hints and lesson code samples have a Copy button."
    ] },
    { date: "2026-12-16", title: "Python Course: 15 topic modules plus a mini project", items: [
      ["The Python Course now has 16 modules (53 steps): introduction, input/output, operators, data types, decisions, loops, functions, range, classes, strings, arrays, math, files, CSV, exceptions, and a shopping-cart mini project.", "#/pycourse"],
      "All lessons and exercises are written for this site. Topic coverage was planned from common beginner syllabi; nothing was copied from another course app.",
      "File and CSV exercises use in-memory StringIO so the same code runs in the browser and in Jupyter.",
      "You can still open any module in any order."
    ] },
    { date: "2026-12-16", title: "Python Course: short steps in modules you can take in any order", items: [
      "New Python Course in the Python track, in the same style as the SQL Course: a contents list on the left, a lesson, then a code editor with Run and Check.",
      "Seven modules, 25 steps: values, text, lists and loops, dictionaries, functions, errors, and a shopping-cart mini project. You can open any module first.",
      "Each exercise is checked against hidden tests on your variables. Hints are under the task.",
      "The course uses only standard Python, so the same code runs here and in Jupyter.",
      ["Open the Python Course", "#/pycourse"]
    ] },
    { date: "2026-12-16", title: "spaCy: a notebook for Colab and a button", items: [
      ["The Playground now says plainly that spaCy cannot run in the browser, and gives three ways to run that code: copy your own code and open a blank Colab, open the ready spaCy notebook in Colab, or download the notebook for Jupyter.", "#/playground"],
      "The copy buttons put your code plus the two install lines on the clipboard and open a new Colab or Deepnote tab, then show the three steps: paste, run, done. Nothing is saved in Google Drive unless you save it yourself.",
      "The ready notebook still opens from the Colab and Deepnote links, and downloads for Jupyter.",
      "The new notebook covers tokens, part-of-speech tags, named entities, noun chunks, a picture of the sentence, and two exercises with answers.",
      "spaCy is written partly in C, so no browser version exists. The course pages keep using nltk for tokens, tags and entities."
    ] },
    { date: "2026-12-16", title: "NLTK code runs in more cases", items: [
      ["NLTK data is now downloaded also when the package name is in a variable or a path, and word_tokenize and pos_tag get the data they need by themselves.", "#/playground"]
    ] },
    { date: "2026-12-15", title: "Bug fixes and a list of Python libraries", items: [
      ["The Playground side now has a folding list of the Python libraries you can run, from the best known to the least known.", "#/playground"],
      "The \"way to the answer\" steps in the math lessons now belong to the right question (for example the matrices and dot product lessons).",
      "Tasks for me no longer crashes when you tick \"Include topics I have not studied yet\".",
      "Pressing Enter on a link in a guided lesson opens the link instead of checking the answer.",
      "The Playground shows what your code printed before an error. print with end=\"\" no longer leaks into the next run, and __name__ is \"__main__\".",
      "A comment that mentions nltk no longer breaks a cell. Autocomplete no longer garbles code after you move the cursor.",
      "Two SQL exercises (members without loans, bigger than all fantasy books) no longer accept an empty result."
    ] },
    { date: "2026-12-15", title: "SQL Course: 4 tasks in each exercise", items: [
      ["Choose columns, Rename a column, Calculate a new column and Remove duplicates now have 4 small tasks each. Use the tabs 1 to 4 above the editor to switch between them.", "#/sqlcourse/cols"],
      "The exercise is marked done when all 4 tasks are solved."
    ] },
    { date: "2026-12-15", title: "SQL Course: exercise tabs and clearer answers", items: [
      ["Chapter titles have a colour from soft blue to strong green and yellow, and clicking a chapter or group title opens its first exercise.", "#/sqlcourse"],
      "Chapter 2 shows numbered tabs (1, 2, 3...) to switch between the exercises of the same group, ordered from easy to hard. Practice groups in other chapters are ordered from easy to hard too.",
      "Each exercise shows the table it uses.",
      "After Run or Submit the status is green (Done, Correct) or red (Error, Wrong answer), with a clear message above the buttons."
    ] },
    { date: "2026-12-15", title: "SQL Course: a colour for each chapter", items: [
      ["Every chapter has its own light colour in the contents list and above each step, so it is easy to see where you are.", "#/sqlcourse"]
    ] },
    { date: "2026-12-15", title: "SQL Course: 25 rows per page", items: [
      ["Query results and the Database tab now show 25 rows per page by default. You can still change it.", "#/sqlcourse"]
    ] },
    { date: "2026-12-15", title: "SQL Course: 400 exercises", items: [
      ["The course now has 412 steps with about 400 exercises, ordered by topic: filtering, joins, grouping, subqueries, set operations, functions, dates, CASE, NULL and changing data.", "#/sqlcourse"],
      "Seven new databases (shop, school, flights, company, music, clinic, sports). The Database tab shows the right tables for each exercise.",
      "New section: Functions."
    ] },
    { date: "2026-12-15", title: "SQL Course: Copy button", items: [
      ["Every code example in the lessons has a Copy button.", "#/sqlcourse"],
      "Submit and Reset are now easy to read in light and dark mode."
    ] },
    { date: "2026-12-15", title: "SQL Course: much bigger", items: [
      ["The course now has 89 steps (85 exercises) in 9 sections, with sub-headings and numbered steps: databases, selecting, joins, grouping, subqueries, set operations, changing data, creating tables and a quiz.", "#/sqlcourse"],
      "New topics: CASE, text functions, OFFSET, outer and cross joins, EXISTS, correlated subqueries, views, ALTER TABLE and more.",
      "Each section shows how many of its steps you finished."
    ] },
    { date: "2026-12-15", title: "SQL Course: fixes", items: [
      ["Query results no longer show the answer of the previous step.", "#/sqlcourse"],
      "The hint stays open after a wrong Submit.",
      "The contents list scrolls to your current step, and a loading problem now shows a message."
    ] },
    { date: "2026-12-15", title: "New: SQL Course", items: [
      ["A step-by-step SQL course in a split screen: contents on the left, lesson in the middle, code editor on the right, with Query results and a Database tab for every table.", "#/sqlcourse"],
      "27 steps and 24 exercises, checked against a reference answer, with hints and saved progress.",
      "Code auto-completion can be switched on or off."
    ] },
    { date: "2026-12-15", title: "Playground: Python names stay Python", items: [
      ["A line such as select = 5 is Python again. Only a real SQL statement is treated as SQL.", "#/playground"],
      "A run that prints nothing now says Done.",
      "How it works lists Shift+Enter, Tab and Ctrl+Right Arrow."
    ] },
    { date: "2026-12-15", title: "Playground: no old names in suggestions", items: [
      "Suggestions no longer offer variables from a previous run that are not in your current code."
    ] },
    { date: "2026-12-15", title: "Smarter code predictions", items: [
      "Grey predictions now use the names in your own code: after # Reset the index it suggests df_reset = df.reset_index(), and df_reset = predicts the right side.",
      "While you write a comment, the grey text finishes the sentence.",
      "Predictions now also work in lesson code boxes and notebook cells, not only in the Playground."
    ] },
    { date: "2026-12-15", title: "Shorter category names", items: [
      "The categories are now called Math, Python and SQL, without \"for Data Science\"."
    ] },
    { date: "2026-12-15", title: "SQL tables and word-by-word completion", items: [
      "SQL lesson examples now show results as a table, with Table/Code toggle and paging, like the Playground.",
      "Playground: Ctrl+Right Arrow accepts the grey prediction one word at a time."
    ] },
    { date: "2026-12-15", title: "Playground: code completion like Colab", items: [
      "Suggestions appear while you type, with real functions and methods from numpy, pandas, matplotlib and more. Use the arrow keys and Enter or Tab.",
      "Grey text in the line predicts the rest, for example import numpy as np. Press Tab to accept it.",
      "A comment such as # plot a histogram predicts the code on the next line.",
      "Fixed: Enter added two new lines instead of one."
    ] },
    { date: "2026-12-15", title: "Clear message for libraries that need Colab", items: [
      "TensorFlow, Keras, JAX, PyTorch and Transformers cannot run in a browser. The Playground now says so and points to Colab or Jupyter instead of failing.",
      "Libraries load only when your code imports them. Lines like import scipy, sklearn, seaborn now load every library they name."
    ] },
    { date: "2026-12-15", title: "nltk works in the browser", items: [
      "Code that calls nltk.download (for example punkt) now runs in the Playground and in the notebooks: the data files are fetched for you.",
      "The first run after opening the page says that Python is starting, so the wait is clear."
    ] },
    { date: "2026-12-15", title: "Playground: charts inside the result", items: [
      "Charts drawn with matplotlib (and seaborn) now appear inside the result box, under the printed text, instead of below the page.",
      "The side of the Playground has a short How it works note."
    ] },
    { date: "2026-12-15", title: "Playground: steadier editor, full width", items: [
      "The page no longer jumps while you type, press Enter or delete lines in the Playground.",
      "The side panel is gone, so the editor and results use the full width."
    ] },
    { date: "2026-12-15", title: "Playground shows the last value, like Jupyter", items: [
      "In the Python Playground, the last line is shown when it is a value: a number, text, or a pandas table (DataFrame) appears as a table, with no print needed.",
      "Error line numbers now point to the right line of your code."
    ] },
    { date: "2026-12-15", title: "Compact SQL result tables", items: [
      "In SQL result tables, each column now takes only the width it needs, and the rest of the table is open space."
    ] },
    { date: "2026-12-15", title: "Readable SQL results in Code view", items: [
      "In light mode, the Code view of SQL results had dark text on a dark box. It is now light text on dark, as in other code blocks."
    ] },
    { date: "2026-12-15", title: "A cleaner Playground", items: [
      "The Playground is now one general place to try code: no exercises, from any link, and your last code is kept.",
      "Error details no longer create a small scroll box, and on narrow screens the Playground stacks into one column so the editor is no longer cut off."
    ] },
    { date: "2026-12-15", title: "One Playground for Python and SQL", items: [
      ["The Playground next to the search runs both Python and SQL in one editor: the language is detected for you, and Python can reach the tables as db.", "#/playground"],
      "Errors now look like Jupyter: an Execution error box with the message, and a Show details / Hide details button for the traceback.",
      "Every topic has a Playground link. Exercises appear only inside Python and SQL topics, and the layout is wider so code is easier to read.",
      "SQL results can switch between Table and Code."
    ] },
    { date: "2026-12-15", title: "Playgrounds, and clearer SQL result tables", items: [
      ["New Python playground: write code, run it in the browser, and start from a few short examples.", "#/playground/python"],
      ["New SQL playground: query ready-made products and orders tables, with results in the same table view as the notebooks.", "#/playground/sql"],
      "In the SQL notebooks, the result table now says Rows per page, shows a pointer on the selector, and says All rows shown when every row fits on one page."
    ] },
    { date: "2026-12-15", title: "Clearer navigation for all study options", items: [
      ["Home pages now group labs, roadmap, tasks, tracks and analysis in a clean Study options section, separate from the numbered topic list.", "#/"],
      "The sidebar groups Practice & tools above the course topics."
    ] },
    { date: "2026-12-15", title: "Small link targets and Python heading", items: [
      "Made \"Home\" and \"See it\" links easier to tap without changing the layout.",
      "Changed the Python home eyebrow to sentence case (Python for Data Science).",
      "Updated README to reflect the three categories (Math, Python, SQL)."
    ] },
    { date: "2026-12-15", title: "New look, and SQL in its own category", items: [
      "New design: a calm stone-paper palette with one blue accent, a serif for headings and a clean sans for text, in light and dark mode.",
      "Plainer pages: no coloured side stripes, glows or gradients, and no long dashes in the text.",
      ["SQL is now its own category next to Math and Python, with its own home, menu and progress.", "#/sql"]
    ] },
    { date: "2026-12-15", title: "Python: build the code by tapping", items: [
      ["New exercise type: the code has gaps and you tap the pieces (keywords, names, symbols) to fill them in the right order. Tap a filled gap to take a piece back, with undo and reset buttons. Some pieces are decoys.", "#/l/py-operators"],
      "24 build exercises in 16 Python lessons (basics, if, loops, lists, dictionaries, functions, comprehensions, strings and the new lessons). They appear among the practice exercises; use Shuffle to see them."
    ] },
    { date: "2026-12-15", title: "Python: 8 new lessons and exercises", items: [
      ["Operators and Conditions in Detail: floor division, modulo, chained comparisons, is vs ==, the one-line if.", "#/l/py-operators"],
      ["Choosing with match: match / case with patterns for values and lists.", "#/l/py-match"],
      ["Slicing and Editing Lists: step slices, safe copies, insert / remove / index, unpacking.", "#/l/py-slicing"],
      ["Dictionary and Set Tools: get, setdefault, merging, and set operations.", "#/l/py-dict-set"],
      ["Iterators and zip: iter / next, enumerate, zip, any and all.", "#/l/py-iterators"],
      ["Closures and Decorators: nonlocal, decorators and functools.wraps.", "#/l/py-closures"],
      ["More About Classes: class methods, properties, super, several parents and special methods.", "#/l/py-oop-more"],
      ["The with Statement and Scripts: with, contextmanager, assert and __name__ == \"__main__\".", "#/l/py-with"],
      "8 new Python lessons, each with guided questions, 6 practice exercises and quiz. The Python notebooks got new exercises too (full and beginner)."
    ] },
    { date: "2026-12-15", title: "Reinforcement Learning formulas", items: [
      ["The formulas in Q-Learning, returns, values, PPO and GRPO are now typeset like textbook math.", "#/l/rl-qlearning"]
    ] },
    { date: "2026-12-15", title: "Analysis chart without the outline", items: [
      "My analysis strength chart now shows only the coloured slices and dots, without the blue outline line."
    ] },
    { date: "2026-12-15", title: "Guided lessons: cursor in the answer box", items: [
      "In guided lessons, after Continue, Back, an exercise number or Shuffle, the cursor goes straight to the answer box."
    ] },
    { date: "2026-12-15", title: "Changelog and Reinforcement Learning", items: [
      "Changelog items that teach something have a \"See it\" link to their page; plain notes have none.",
      "New clock button in the top bar: this changelog page.",
      ["New Python topic: Reinforcement Learning, 9 lessons from your first agent to Q-learning, policy gradients, PPO and GRPO for language models.", "#/m/py-rl"],
      "Reinforcement Learning has guided exercises, quizzes, a beginner and a full notebook, a topic picture, a track in More courses and a unit in the Roadmap."
    ] },
    { date: "2026-12-11", title: "Guided lessons and TRY", items: [
      "Every guided lesson now keeps 10 exercises and shows 5 at a time, with a Shuffle button for a new set.",
      "TRY panels in Probability Rules accept a whole number above 1 as a percent."
    ] },
    { date: "2026-12-10", title: "Interactive TRY panels, search and more courses", items: [
      "Interactive Try it yourself panels for all Math lessons: editable numbers, up/down arrow keys, optional parts, graphs and a live solution flow.",
      "Visible text selection and a blinking caret in TRY fields, in light and dark mode.",
      ["A Matrices lesson with editable matrices and keyboard navigation.", "#/l/matrices"],
      "More courses page now links only to topics of this site.",
      ["New Machine Learning lessons: fitting curves and preparing mixed data, with varied quiz answers.", "#/m/py-ml"],
      "Site-wide search across topics and lessons in both categories.",
      "An explanation picture for each Python topic.",
      "Level, checked, right and wrong counts on lesson quizzes and notebook exercises.",
      ["More Statistics hints, 15 new tasks, 4 new practice paths, Roadmap links and a Review-first card.", "#/tasks"]
    ] },
    { date: "2026-12-09", title: "Roadmap views", items: [
      ["Data Science Roadmap in three views: flow, list and tree map, with a detail panel for the selected topic.", "#/roadmap"]
    ] },
    { date: "2026-12-08", title: "New Python topics", items: [
      ["Charts, SQL and Databases, Product Analytics, Machine Learning and Neural Networks.", "#/m/py-sql"],
      ["More courses page with learning tracks.", "#/courses/python"]
    ] },
    { date: "2026-12-07", title: "Algebra Lab, tasks and knowledge levels", items: [
      ["Algebra Lab: 8 visual challenges, 10 Python exercises and 60 practice problems.", "#/lab/algebra"],
      ["Tasks for me: small Python tasks from the topics you already studied, with submit counts.", "#/tasks"],
      "A 1 to 10 knowledge level per exercise, from green to red, with checks and right/wrong counts, also on Math questions.",
      "Guided questions stay on the page after a correct answer until you press Continue.",
      "My analysis: Back button returns to the same page and scroll position."
    ] },
    { date: "2026-12-06", title: "Statistics Lab and Roadmap", items: [
      ["Interactive Statistics Lab with Explore, Code and Practice tabs.", "#/lab/statistics"],
      "Lab code editor with syntax colors, auto-indent and bracket pairs; per-step Submit results, hints in a Help card (up to 5 per step) and error help.",
      ["Data Science Roadmap page and new Statistics skills.", "#/roadmap"],
      "A simpler home page: one next step, with topics in a drawer."
    ] },
    { date: "2026-12-03", title: "Python learning paths and My analysis fixes", items: [
      ["Python My Learning with path cards and coding practices.", "#/python"],
      "Always-visible strength chart; accuracy fixes in scoring, routes and accessibility; better phone layout."
    ] },
    { date: "2026-12-02", title: "Python category and My analysis", items: [
      ["Python for Data Science became its own category with tabs, home page, sidebar and progress.", "#/python"],
      ["Topic areas (NumPy, pandas and more), topic explanations, 10 or more questions per lesson and 10 or more exercises per topic.", "#/m/pandas"],
      "My analysis: tracks every answer, a strength chart per topic, patterns and practice suggestions.",
      ["A basics module and plain-words explanations for beginners; a beginner level for notebooks.", "#/m/foundations"],
      "Notebooks run in the browser with syntax colors and auto-closing brackets; code in lessons can be run on the page."
    ] },
    { date: "2026-12-01", title: "The first version", items: [
      "Math for Data Science course with guided questions, worked examples and solve paths.",
      ["Jupyter exercise notebooks for each module.", "#/nb/foundations"],
      "A restrained textbook design."
    ] }
  ];

  function render(main, o) {
    const esc = o.esc;
    main.innerHTML = `
      <p class="crumbs"><a href="${o.home}">&larr; Home</a></p>
      <h1>Changelog</h1>
      <p class="lead">What is new and what changed on the site, newest first.</p>
      ${ENTRIES.map(e => `
        <section class="cl-entry">
          <h2><span class="cl-date">${esc(e.date)}</span> ${esc(e.title)}</h2>
          <ul>${e.items.map(i => { const [t, h] = Array.isArray(i) ? i : [i, ""]; return `<li>${esc(t)}${h ? ` <a class="cl-link" href="${esc(h)}">See it \u2192</a>` : ""}</li>`; }).join("")}</ul>
        </section>`).join("")}`;
    main.focus && main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  window.CHANGELOG = { render, latest: () => ENTRIES[0].date };
})();
