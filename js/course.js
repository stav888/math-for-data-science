// Global course container. Each content file pushes one module into COURSE.modules.
window.COURSE = { modules: [] };

// Guided (step-by-step) lessons, keyed by lesson id. Filled by js/guided/*.js.
// A step: { t: "html", demo?: "demo-name", ask?: question }
// question: { type: "choice", q, options, answer, hint?, explain? }
//        or { type: "number", q, answer, tol?, hint?, explain? }  (accepts 0.3, 3/10, 30%)
window.GUIDED = {};
window.G = {
  choice: (q, options, answer, explain, hint) => ({ type: "choice", q, options, answer, explain, hint }),
  num: (q, answer, explain, hint, tol) => ({ type: "number", q, answer, explain, hint, tol })
};
