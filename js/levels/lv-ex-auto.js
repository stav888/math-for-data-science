// Auto exercises for the Beginner -> Expert tiers that have no hand-written set in lv-ex.js.
// Builds short practice from the questions already in each tier, so every lesson gets
// real multi-part work with hints, a full solution and a way to get new numbers.
(function () {
  const X = window.LVX = window.LVX || {};
  const L = window.LEVELS || {};
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const asList = (v) => {
    // A tier keeps one question as an object (or a plain answer string),
    // and several as an array of objects.
    if (Array.isArray(v)) return v.filter(q => q && typeof q === "object" && !Array.isArray(q));
    if (v && typeof v === "object") return [v];
    if (typeof v === "string" && v.trim()) return [{ q: "Work out the answer.", answer: v, explain: v, hint: "Look at the idea above and try again." }];
    return [];
  };
  const answerOf = (q) => {
    if (!q) return NaN;
    if (q.type === "choice") return typeof q.answer === "number" ? q.options[q.answer] : q.answer;
    return q.answer;
  };
  const same = (a, b) => {
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 0.0051;
    return String(a).trim() === String(b).trim();
  };
  // One exercise per available question; three exercises per tier where possible.
  // Extra parts are other questions of the same tier, so a "step" is always a real check.
  const build = (qs, intro) => {
    const list = asList(qs).filter(q => q && q.answer !== undefined && q.answer !== null && q.answer !== "");
    if (!list.length) return [];
    const n = Math.min(3, list.length);
    const clean = (s) => String(s || "").replace(/^\s*<p>|<\/p>\s*$/g, "").trim();
    return Array.from({ length: n }, (_, i) => () => {
      const seed = list[i % list.length];
      const parts = [seed];
      // Add up to two other questions from the same tier, so there is more than one step.
      for (let k = 1; k < 3 && list.length > 1; k++) {
        const q = list[(i + k) % list.length];
        if (!parts.some(p => p === q)) parts.push(q);
      }
      const note = clean(seed.t) || clean(intro) || "Check each step below. A wrong answer gives a hint.";
      return {
        h: `Practice ${i + 1}`,
        fixed: list.length === 1,
        t: `<p>${note}</p>`,
        parts: parts.map((q) => ({
          q: q.q || "Work out the answer.",
          o: q.type === "choice" && asList(q.options).length ? asList(q.options) : null,
          a: q.type === "choice" && asList(q.options).length ? q.answer : answerOf(q),
          why: q.explain || "That is the answer.",
          hint: q.hint || "Look at the idea above and try again."
        }))
      };
    });
  };
  // Math only: these are the lessons defined by lv-math1..lv-math6.
  const MATH = {
    arithmetic: 1, "fractions-percent": 1, "powers-roots": 1, factorization: 1,
    "irrational-numbers": 1, "variables-equations": 1,
    "graphs-coordinates": 1, "functions-basics": 1, "graphing-functions": 1, "sums-averages": 1,
    vectors: 1, "linear-combinations": 1, "dot-product": 1, matrices: 1,
    "linear-transformations": 1, "linear-systems": 1, eigen: 1, svd: 1, norms: 1, distances: 1,
    "sample-space": 1, "event-types": 1, "probability-rules": 1, "conditional-probability": 1,
    bayes: 1, distributions: 1, "expected-value": 1, combinatorics: 1, "markov-chains": 1,
    "descriptive-statistics": 1, "inferential-statistics": 1, "confidence-intervals": 1,
    "skewness-kurtosis": 1, "hypothesis-testing": 1, "statistical-tests": 1, correlation: 1,
    "linear-regression": 1, "test-assumptions": 1, sampling: 1, nonparametric: 1,
    "logistic-regression": 1, "likelihood-cross-entropy": 1, "time-series": 1,
    derivatives: 1, "partial-derivatives": 1, gradient: 1, "gradient-descent": 1,
    "chain-rule": 1, "jacobian-hessian": 1, "integrals-auc": 1, logarithms: 1, lagrange: 1
  };
  Object.keys(L).filter(id => MATH[id]).forEach((id) => {
    const tierMap = {};
    ["b", "a", "e"].forEach((t) => {
      const T = L[id][t];
      if (!T) return;
      const all = asList(T.q);
      (T.steps || []).forEach((s) => { if (s && s.q) all.push(s.q); });
      const gens = build(all, T.t);
      if (gens.length) tierMap[t] = gens;
    });
    const existing = X[id] || (X[id] = {});
    ["b", "a", "e"].forEach(t => { if (tierMap[t] && !existing[t]) existing[t] = tierMap[t]; });
  });
})();
