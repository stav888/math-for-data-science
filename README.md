# Math & Python for Data Science

An interactive learning site covering the math behind data science and machine learning, plus separate Python and SQL categories.

**Live site:** https://stav888.github.io/math-for-data-science/

## What's inside

| Module | Lessons |
|---|---|
| Linear Algebra | Vectors, linear combinations & span, dot product, matrices, linear transformations, linear systems & least squares, eigenvalues/eigenvectors (PCA), SVD, norms & regularization, distance measures |
| Probability | Sample space, types of events, probability rules, conditional probability, Bayes' theorem, distributions |
| Statistics | Descriptive statistics, inference & CLT, confidence intervals, skewness & kurtosis, hypothesis testing, z/t/F/chi-square tests, correlation, linear regression (coefficients, R², residual plots), sampling, checking test assumptions, non-parametric tests |
| Calculus | Derivatives, partial derivatives, gradient, gradient descent, chain rule & backprop, Jacobian & Hessian, integrals & ROC AUC |

Every lesson has two modes:

- **Guided lesson** — short, intuition-first steps. Each step poses a small problem (multiple choice or a typed number such as `0.25`, `1/4` or `25%`), with instant feedback, a hint after the first miss, and a "show answer" option after the second. Every question also has **Show the way** (a plain-language solve path) and **Worked example** (a second problem) — both available before answering, and the solve path appears automatically after a correct answer or after a mistake. Some steps embed interactive demos.
- **Full notes & quiz** — the complete write-up with formulas (KaTeX), worked examples, Python code and a quiz.

Progress, the position inside guided lessons, and a daily learning streak are stored in the browser (localStorage).

**Build the code** exercises (Python): the code has gaps and you tap pieces from a bank to fill them (`G.build` in `js/course.js`, exercises in `js/guided/python-build.js`, checked by `tools/check_practice.py`, which runs every filled-in program).

**My analysis** (`#/stats/math`, `#/stats/python`, `#/stats/sql`, the *Analysis* link in the top bar; `js/stats.js`) learns from every answer: guided questions, Check yourself quizzes and notebook exercises. Each question gets a mastery score (right first time 1, right on the second try 0.5, later 0.25, wrong or answer shown 0), with recent answers counting more, so practising again raises it. The page shows a round chart with one slice per topic, strengths (80%+) and topics that need work, patterns in the answers (second-try slips, reading code vs ideas, guided vs quiz vs notebook), and buttons that reopen a weak lesson at the first missed question, its quiz, or its notebook. The history stays in the browser.

**Data Science Roadmap** (`#/roadmap`, linked from the Math home page and the sidebar; data in `js/roadmap.js`) follows the 7 stages of an outside data-science roadmap and links each unit to the lessons here that teach it. The Statistics unit lists its five skills, each with its lessons and the notebook, and shows a check when all of a skill's lessons are done. Units the site does not cover yet say so.

**Simple layout.** The top bar has only the **Topics** button, the Math / Python / SQL tabs, **Changelog** and **Analysis**. The Math home page shows one big card with the next lesson and a **Continue** button; the full list of topics opens under **All topics**. The **Topics** button opens a drawer with every lesson, search, the Beginner / Full switch, the streak and overall progress. The strength chart lives on the Analysis page.

**Statistics Lab** (`#/lab/statistics`, `js/lab.js`; linked from the Statistics page, the sidebar, All topics and the roadmap) practises one topic three ways: **Explore** — 6 visual challenges with sliders and simulations (outliers, spread, fitting a line, confidence-interval coverage, p-values, residual plots); **Code** — 5 split-screen Python exercises (instructions and hints on the left, editor and console on the right, Run / Submit with checks, XP: 100, 70 after a hint, 0 after the solution); **Practice** — 12 problems tagged Easy / Medium / Hard with full solutions and runnable code. All answers feed My analysis. When Run or Submit fails, an English help panel in the left column (under the instructions) explains the error type in plain words, marks the error line in the editor (the learner code and the checks are compiled separately, so line numbers match the editor), shows on Submit a step-by-step result (✓ correct / ✗ not yet, with the reason, each step checked on its own) and the learner's values (never the expected answer).

**Algebra Lab** (`#/lab/algebra`, `js/lab-algebra.js`): the same three tabs for the 20 Algebra 1 skill areas (topic list taken from the Varsity Tutors Algebra 1 outline; every exercise is original). Explore has 8 coordinate-plane challenges (slope, vertex form, linear vs exponential, systems, inequalities, average rate, discriminant, sequences). Code has 10 step-checked exercises in plain Python and NumPy. Practice has 60 problems, 3 per topic (Easy / Medium / Hard), with a Topic filter. A new lab registers itself with `LAB.register(id, { title, crumb, module, prefix, lead, EXPLORE, CODE, PROBLEMS })`; `prefix` keeps its progress separate in `localStorage`.

**Tasks for me** (`#/tasks`, `js/mytasks.js`): 41 small original Python tasks (3 per Python topic, plus 14 that mix two topics) in the Lab Code layout. A topic counts as studied when one of its lessons is done or it has answers in My analysis; only studied topics are shown (a checkbox adds the rest), weakest first. Filters: topic, one topic / mixed. A mixed task is recorded in My analysis once per topic (`c.mods`). Built on `LAB.renderCode(el, { CODE, prefix, module, startAt, endLabel, onEnd, onChange })`.

**Error help everywhere** (`js/errhelp.js`): one table of plain-English explanations ("What it means / What to check") for the common Python errors. The Lab uses it, the in-browser notebooks add it under every traceback, and the downloaded `.ipynb` files print the same help in Jupyter, Colab and VS Code after the setup cell runs (an IPython custom exception handler in `tools/build_notebooks.py`).

## Run locally

The site has three categories (Math, Python, SQL), switched with the tabs in the top bar. Each has its own home page, sidebar and progress. **Math for Data Science** opens with **Start Here: The Basics** (7 lessons from zero: order of operations, fractions and percentages, powers and roots, variables and equations, graphs and slope, functions, sums and averages). **Python for Data Science** (`#/python`) is split by topic into fourteen areas, 66 lessons in all: **Python Basics**, **Strings & Regex**, **Lists, Tuples, Sets & Dictionaries**, **Functions**, **Classes & Errors**, **Files, CSV & JSON**, **NumPy**, **pandas**, **Algorithms & Data Structures**, **Charts: Matplotlib & Seaborn**, **Product Analytics**, **Machine Learning with scikit-learn**, **Neural Networks** (in `js/content/python-extra.js`, `js/guided/python-extra.js` and `tools/py_extra.py`) and **Reinforcement Learning** (`js/content/python-rl.js`, `js/guided/python-rl.js` and `tools/py_rl.py`). **SQL for Data Science** (`#/sql`) has 4 lessons with in-browser SQLite queries and a notebook. Charts drawn by a cell appear under it. Every Python guided lesson opens with an **About this topic** box (`js/py-explain.js`) and has at least 10 questions; the extra practice questions live in `js/guided/python-practice.js` and are checked by `python tools/check_practice.py`. Every Python lesson's **Check yourself** quiz has 10 questions. Each area has a notebook with at least 10 exercises at the Beginner level and 10 at the Full level (`tools/py_topics.py`). At Beginner level, every math lesson also opens with an **In plain words** box: the idea without formulas, an everyday example, and the basics lesson to read first. A **Beginner / Full** switch in the top bar picks the level: beginner notebooks (`notebooks/*-beginner.ipynb`) have one small idea per exercise with a hint on the answer line, and beginner guided lessons show a tip under each question. Exercises and guided steps appear as numbered squares, so you can pick any one; green means solved, red means not right yet. Every Python example in the lesson notes is an editable cell with a Run button (PyTorch is the one library that cannot run in the browser). Each module page has a **Python exercises** button. It opens the module's notebook on the site and runs the code in the browser with [Pyodide](https://pyodide.org) (no install, nothing sent to a server). The same `.ipynb` files in `notebooks/` also run in Jupyter, VS Code or Google Colab (NumPy and SciPy). Answers start as `None`, a `check()` helper prints `[OK]` or `[X ]`, and every exercise has a hidden solution. The notebooks are generated by `python tools/build_notebooks.py`; add `--test` to run every cell with and without the solutions.

No build step. Serve the folder with any static server:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Structure

```
index.html
css/style.css
js/course.js            # global COURSE container
js/content/*.js         # one file per module (lessons + quizzes)
js/guided/*.js          # guided step-by-step versions, keyed by lesson id
js/demos.js             # interactive canvas demos
js/explanations.js      # solve paths and worked examples for every guided question
js/app.js               # router, rendering, quizzes, progress
js/roadmap.js           # Data Science Roadmap: stages, units, skills -> lessons
notebooks/*.ipynb       # Jupyter exercise notebooks, one per module
js/notebook.js          # in-browser notebook runner (Pyodide)
tools/build_notebooks.py # builds and tests the notebooks
```

### Adding a lesson

Add an object to the `lessons` array in the matching `js/content/<module>.js`:

```js
{
  id: "unique-id",
  title: "Lesson title",
  summary: "One-line summary",
  tags: ["search", "keywords"],
  body: R`<p>HTML with $inline$ and $$display$$ math</p>`,
  quiz: [{ q: "Question?", options: ["A", "B"], answer: 1, explain: "Why B." }]
}
```

Use `<div data-demo="name"></div>` in a lesson body to embed a demo from `js/demos.js`.

## Sources

All lesson text is original. The topic outline follows common data-science math curricula (e.g. the GeeksforGeeks "Maths for Data Science" overview). The roadmap stages and the Statistics skill list come from [Techsnap: Data Science Roadmap 2026](https://techsnap.in/roadmaps/ai-data-scientist).

## More courses

`#/courses` (js/courses.js) groups the topics of this site into learning tracks; every link stays on this site.
