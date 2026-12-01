# Math for Data Science

An interactive learning site covering the math behind data science and machine learning.

**Live site:** https://stav888.github.io/math-for-data-science/

## What's inside

| Module | Lessons |
|---|---|
| 📐 Linear Algebra | Vectors, linear combinations & span, dot product, matrices, linear transformations, linear systems & least squares, eigenvalues/eigenvectors (PCA), SVD, norms & regularization, distance measures |
| 🎲 Probability | Sample space, types of events, probability rules, conditional probability, Bayes' theorem, distributions |
| 📊 Statistics | Descriptive statistics, inference & CLT, confidence intervals, skewness & kurtosis, hypothesis testing, z/t/F/chi-square tests, correlation, sampling, non-parametric tests |
| ∫ Calculus | Derivatives, partial derivatives, gradient, gradient descent, chain rule & backprop, Jacobian & Hessian, integrals & ROC AUC |

Each lesson has formulas (KaTeX), worked examples, Python code, a quiz, and many have an interactive demo. Progress is stored in the browser (localStorage).

## Run locally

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
js/demos.js             # interactive canvas demos
js/app.js               # router, rendering, quizzes, progress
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
