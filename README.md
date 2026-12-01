# Math for Data Science

An interactive learning site covering the math behind data science and machine learning.

**Live site:** https://stav888.github.io/math-for-data-science/

## What's inside

| Module | Lessons |
|---|---|
| Linear Algebra | Vectors, linear combinations & span, dot product, matrices, linear transformations, linear systems & least squares, eigenvalues/eigenvectors (PCA), SVD, norms & regularization, distance measures |
| Probability | Sample space, types of events, probability rules, conditional probability, Bayes' theorem, distributions |
| Statistics | Descriptive statistics, inference & CLT, confidence intervals, skewness & kurtosis, hypothesis testing, z/t/F/chi-square tests, correlation, sampling, non-parametric tests |
| Calculus | Derivatives, partial derivatives, gradient, gradient descent, chain rule & backprop, Jacobian & Hessian, integrals & ROC AUC |

Every lesson has two modes:

- **Guided lesson** — short, intuition-first steps. Each step poses a small problem (multiple choice or a typed number such as `0.25`, `1/4` or `25%`), with instant feedback, a hint after the first miss, and a "show answer" option after the second. Every question also has **Show the way** (a plain-language solve path) and **Worked example** (a second problem) — both available before answering, and the solve path appears automatically after a correct answer or after a mistake. Some steps embed interactive demos.
- **Full notes & quiz** — the complete write-up with formulas (KaTeX), worked examples, Python code and a quiz.

Progress, the position inside guided lessons, and a daily learning streak are stored in the browser (localStorage).

## Run locally

Each module page has a **Download Python notebook** link. The `.ipynb` files live in `notebooks/` and contain short Python exercises with `...` placeholders and worked examples. Open them in Jupyter, VS Code or Google Colab; NumPy is required and SciPy is used optionally in the statistics notebook.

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
notebooks/*.ipynb       # Jupyter exercise notebooks, one per module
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

All lesson text is original. The topic outline follows common data-science math curricula (e.g. the GeeksforGeeks "Maths for Data Science" overview).
