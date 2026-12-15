// Global course container. Each content file pushes one module into COURSE.modules.
window.COURSE = { modules: [] };

// Guided (step-by-step) lessons, keyed by lesson id. Filled by js/guided/*.js.
// A step: { t: "html", demo?: "demo-name", ask?: question }
// question: { type: "choice", q, options, answer, hint?, explain?, route?, example? }
//        or { type: "number", q, answer, tol?, hint?, explain?, route?, example? }
// route   = the solve path in plain steps, shown after a correct answer and on request
// example = a second worked problem, available from "Worked example" in every step
// Numbers accept 0.3, 3/10 or 30%.
window.GUIDED = {};
window.G = {
  choice: (q, options, answer, explain, hint, route, example) =>
    ({ type: "choice", q, options, answer, explain, hint, route, example }),
  num: (q, answer, explain, hint, tol, route, example) =>
    ({ type: "number", q, answer, explain, hint, tol, route, example }),
  // Build the code: `template` is code with ___ gaps, `tokens` the pieces to pick from, `answer` the tokens that fill the gaps in order.
  build: (q, template, tokens, answer, explain, hint, route, example) =>
    ({ type: "build", q, template, tokens, answer, explain, hint, route, example })
};
