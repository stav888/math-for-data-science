// Interactive Labs: one topic per lab (Statistics here; others register with LAB.register), three ways to practise.
//   Explore  - visual challenges: move a slider or press a button, then answer (Brilliant-like)
//   Code     - split screen: instructions + hints on one side, editor + console on the other,
//              Run and Submit with checks, XP per exercise (DataCamp-like)
//   Practice - a problem bank by difficulty: Easy / Medium / Hard, with full solutions (GFG-like)
// Every answer is sent to STATS (My analysis). Progress stays in this browser.
(function () {
  "use strict";
  const R = String.raw;
  const KEY = "m4ds-lab-v1";
  let st = {};
  try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } };
  let P = "";   // key prefix of the open lab
  const get = (k, d) => (st[P + k] != null ? st[P + k] : d);
  let refreshTabs = () => {};
  const set = (k, v) => { st[P + k] = v; save(); if (/^[xcp]:/.test(k)) refreshTabs(); };

  // ---------- small helpers ----------
  const fmt = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toString();
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const median = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
  const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
  const randn = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const slider = (id, label, min, max, step, val) =>
    `<label class="lab-slider"><span>${label}</span><input type="range" data-id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}"><b data-v="${id}">${val}</b></label>`;
  function bind(el, cb) {
    const read = () => { const v = {}; el.querySelectorAll("input[data-id]").forEach(i => { v[i.dataset.id] = +i.value; const s = el.querySelector(`[data-v="${i.dataset.id}"]`); if (s) s.textContent = i.value; }); return v; };
    el.querySelectorAll("input[data-id]").forEach(i => i.addEventListener("input", () => cb(read())));
    cb(read());
    return read;
  }
  const svg = (w, h, inner, label) => `<svg class="lab-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
  // "8%" may mean 0.08 or 8 (when the question asks for a percent): take the reading closer to the answer.
  const parseNum = (s, ans) => { s = String(s).trim().replace(/,/g, ""); if (!s) return NaN; if (/%$/.test(s)) { const x = parseFloat(s); return ans != null && Math.abs(x - ans) < Math.abs(x / 100 - ans) ? x : x / 100; } if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(s)) { const [a, b] = s.split("/"); return +a / +b; } return Number(s); };
  // mods: an exercise that mixes topics counts once for each of its modules in My analysis.
  function record(key, type, score, attempt, mods) {
    if (!window.STATS) return;
    const ms = mods && mods.length ? mods : [MOD];
    ms.forEach(m => window.STATS.record({ key: "lab:" + P + key + (ms.length > 1 ? "@" + m : ""), module: m, lesson: null, src: "lab", type, score, attempt }));
  }

  // ======================================================================
  // EXPLORE: visual challenges
  // Each card: title, text, widget(el) -> state(), ask: goal | num | choice, why
  // ======================================================================
  const STAT_EXPLORE = [
    {
      id: "outlier", title: "One extreme value",
      text: R`<p>Seven delivery times. The last one is slow. Drag it further and watch the <b class="c-acc">mean</b> and the <b>median</b>.</p>`,
      widget(el) {
        const base = [12, 14, 15, 15, 16, 18];
        el.innerHTML = slider("x", "Last value", 20, 100, 1, 20) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        bind(el, v => {
          const d = [...base, v.x], m = mean(d), md = median(d), X = t => 20 + t * 5.2;
          plot.innerHTML = svg(560, 110, `
            <line x1="20" y1="70" x2="540" y2="70" class="ax"/>
            ${[0, 20, 40, 60, 80, 100].map(t => `<text x="${X(t)}" y="96" class="tick">${t}</text><line x1="${X(t)}" y1="66" x2="${X(t)}" y2="74" class="ax"/>`).join("")}
            ${d.map((t, i) => `<circle cx="${X(t)}" cy="${58 - (d.slice(0, i).filter(u => u === t).length) * 12}" r="5.5" class="${i === 6 ? "dot hot" : "dot"}"/>`).join("")}
            <line x1="${X(m)}" y1="14" x2="${X(m)}" y2="70" class="acc" stroke-width="2.5"/><text x="${X(m) + 5}" y="22" class="lbl acc-t">mean</text>
            <line x1="${X(md)}" y1="28" x2="${X(md)}" y2="70" class="ink" stroke-width="2.5" stroke-dasharray="4 3"/><text x="${X(md) - 5}" y="36" class="lbl" text-anchor="end">median</text>`, "Number line with seven values, the mean and the median");
          read.innerHTML = `mean = <b class="c-acc">${fmt(m, 1)}</b> &nbsp; median = <b>${fmt(md, 1)}</b>`;
        });
      },
      ask: { type: "choice", q: "Move the last value from 20 all the way to 100. What happens to the median?", options: ["It stays at 15", "It rises with the slow delivery", "It drops"], answer: 0 },
      why: "The median only cares about the middle position, so one extreme value cannot move it. The mean adds up every value, so it is pulled toward the outlier. That is why house prices and salaries are usually reported with the median."
    },
    {
      id: "spread", title: "Dial in the spread",
      text: R`<p>Five values sit around 50. The slider pushes them away from the centre. The <b>standard deviation</b> measures the typical distance from the mean.</p>`,
      widget(el) {
        el.innerHTML = slider("k", "Spread", 0, 15, 0.1, 2) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = 0;
        bind(el, v => {
          const d = [-2, -1, 0, 1, 2].map(t => 50 + t * v.k), s = sd(d), X = t => 20 + (t - 10) * 6.5;
          cur = s;
          plot.innerHTML = svg(560, 110, `
            <line x1="20" y1="70" x2="540" y2="70" class="ax"/>
            ${[10, 30, 50, 70, 90].map(t => `<text x="${X(t)}" y="96" class="tick">${t}</text><line x1="${X(t)}" y1="66" x2="${X(t)}" y2="74" class="ax"/>`).join("")}
            <rect x="${X(50 - s)}" y="40" width="${Math.max(0, X(50 + s) - X(50 - s))}" height="18" class="band"/>
            ${d.map(t => `<circle cx="${X(t)}" cy="49" r="6" class="dot"/>`).join("")}
            <line x1="${X(50)}" y1="30" x2="${X(50)}" y2="70" class="acc" stroke-width="2"/>`, "Five values and a band one standard deviation wide on each side of the mean");
          read.innerHTML = `standard deviation = <b class="c-acc">${fmt(s, 2)}</b> &nbsp; <span class="muted">(blue band: mean ± 1 SD)</span>`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Set the spread so that the standard deviation is 10 (anything from 9.5 to 10.5 counts).", check: s => Math.abs(s - 10) <= 0.5, hint: s => s < 10 ? "Still too tight: push the values further apart." : "Too wide: bring the values closer to 50." },
      why: "With values 50 ± k and 50 ± 2k, the sample standard deviation is about 1.58 × k, so a spread near 6.3 gives 10. Doubling every distance from the mean doubles the standard deviation."
    },
    {
      id: "fitline", title: "Fit the line yourself",
      text: R`<p>Hours studied and test scores. Move the line with the two sliders. The red segments are the <b>residuals</b> (actual − predicted); least squares makes the sum of their squares as small as possible.</p>`,
      widget(el) {
        const xs = [1, 2, 3, 4, 5], ys = [52, 60, 71, 80, 88];
        el.innerHTML = slider("b1", "Slope", 0, 15, 0.1, 4) + slider("b0", "Intercept", 30, 60, 0.1, 50) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = 1e9;
        bind(el, v => {
          const X = x => 50 + x * 80, Y = y => 190 - (y - 40) * 3;
          const pred = xs.map(x => v.b0 + v.b1 * x), sse = ys.reduce((s, y, i) => s + (y - pred[i]) ** 2, 0);
          cur = sse;
          plot.innerHTML = svg(560, 220, `
            <line x1="50" y1="190" x2="540" y2="190" class="ax"/><line x1="50" y1="10" x2="50" y2="190" class="ax"/>
            ${[1, 2, 3, 4, 5].map(x => `<text x="${X(x)}" y="208" class="tick">${x}</text>`).join("")}
            ${[40, 60, 80, 100].map(y => `<text x="40" y="${Y(y) + 4}" class="tick" text-anchor="end">${y}</text>`).join("")}
            <line x1="${X(0)}" y1="${Y(v.b0)}" x2="${X(6)}" y2="${Y(v.b0 + 6 * v.b1)}" class="acc" stroke-width="2.5"/>
            ${xs.map((x, i) => `<line x1="${X(x)}" y1="${Y(ys[i])}" x2="${X(x)}" y2="${Y(pred[i])}" class="res"/>`).join("")}
            ${xs.map((x, i) => `<circle cx="${X(x)}" cy="${Y(ys[i])}" r="5.5" class="dot"/>`).join("")}`, "Scatter plot of five points with an adjustable line and residuals");
          read.innerHTML = `line: score = ${fmt(v.b0, 1)} + ${fmt(v.b1, 1)} × hours &nbsp; sum of squared residuals = <b class="c-acc">${fmt(sse, 1)}</b>`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Get the sum of squared residuals below 5.", check: s => s < 5, hint: s => s > 200 ? "Start with the slope: the scores climb about 9 points per hour." : "Close! Fine-tune the intercept so the line passes through the middle of the points." },
      why: "The best line is score = 42.6 + 9.2 × hours, with a sum of squared residuals of 2.4. np.polyfit and scipy's linregress find exactly this line in one step."
    },
    {
      id: "ci", title: "What does 95% mean?",
      text: R`<p>The true mean is 50 (the vertical line). Each press draws 20 random samples of 25 people and builds a 95% confidence interval from each one. Intervals that <b class="c-bad">miss</b> the true mean turn red.</p>`,
      widget(el) {
        el.innerHTML = `<div class="lab-btns"><button class="btn small" data-draw>Draw 20 samples</button><button class="btn ghost small" data-clear>Start over</button></div><div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let ivs = [], total = 0, miss = 0;
        const draw = () => {
          const X = t => 280 + (t - 50) * 26, shown = ivs.slice(-40);
          plot.innerHTML = svg(560, 230, `
            <line x1="${X(50)}" y1="4" x2="${X(50)}" y2="214" class="ink" stroke-width="2"/>
            ${[42, 46, 50, 54, 58].map(t => `<text x="${X(t)}" y="228" class="tick">${t}</text>`).join("")}
            ${shown.map((iv, i) => `<line x1="${X(Math.max(39, iv[0]))}" y1="${8 + i * 5.1}" x2="${X(Math.min(61, iv[1]))}" y2="${8 + i * 5.1}" class="${iv[2] ? "ci" : "ci miss"}" stroke-width="3"/>`).join("")}`, "Confidence intervals drawn from repeated samples");
          read.innerHTML = total ? `${total} intervals so far · <b class="c-bad">${miss}</b> missed (${fmt(100 * miss / total, 1)}%)` : "Press the button to draw samples.";
        };
        el.querySelector("[data-draw]").onclick = () => {
          for (let r = 0; r < 20; r++) {
            let s = 0; for (let i = 0; i < 25; i++) s += 50 + 10 * randn();
            const m = s / 25, hw = 1.96 * 10 / 5, hit = m - hw <= 50 && 50 <= m + hw;
            ivs.push([m - hw, m + hw, hit]); total++; if (!hit) miss++;
          }
          draw();
        };
        el.querySelector("[data-clear]").onclick = () => { ivs = []; total = 0; miss = 0; draw(); };
        draw();
      },
      ask: { type: "num", q: "Draw a few hundred intervals. In the long run, about how many out of 100 intervals miss the true mean?", answer: 5, tol: 2, tooHigh: "Too high: count the red intervals.", tooLow: "Too low: count the red intervals." },
      why: "A 95% interval is a method that captures the true value in about 95 of every 100 samples, so about 5 miss. Any one interval either contains the truth or not; the 95% describes the method, not a single interval, and not 95% of the data."
    },
    {
      id: "pvalue", title: "How many heads is suspicious?",
      text: R`<p>A coin is flipped 20 times. If it is fair, the bars show how likely each number of heads is. The <b class="c-acc">blue</b> bars are results at least as extreme as yours; their total is the one-sided <b>p-value</b>.</p>`,
      widget(el) {
        el.innerHTML = slider("k", "Heads you saw", 10, 20, 1, 12) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        const P = Array.from({ length: 21 }, (_, i) => comb(20, i) / 2 ** 20);
        let cur = 12;
        bind(el, v => {
          cur = v.k;
          const p = P.slice(v.k).reduce((s, x) => s + x, 0), bw = 24, X = i => 22 + i * 25.5, H = x => x * 1050;
          plot.innerHTML = svg(560, 220, `
            <line x1="16" y1="190" x2="548" y2="190" class="ax"/>
            ${P.map((x, i) => `<rect x="${X(i)}" y="${190 - H(x)}" width="${bw - 4}" height="${H(x)}" class="${i >= v.k ? "bar on" : "bar"}"/>`).join("")}
            ${[0, 5, 10, 15, 20].map(i => `<text x="${X(i) + 10}" y="208" class="tick">${i}</text>`).join("")}`, "Binomial distribution of heads in 20 fair flips with the tail shaded");
          read.innerHTML = `P(${v.k} or more heads | fair coin) = <b class="${p < 0.05 ? "c-acc" : ""}">${fmt(p, 4)}</b> ${p < 0.05 ? "· below 0.05" : "· not below 0.05"}`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Find the smallest number of heads that gives a p-value below 0.05.", check: k => k === 15, hint: k => k < 15 ? "The p-value is still 0.05 or more: try more heads." : "That works, but is there a smaller count that still gets below 0.05?" },
      why: "14 heads gives p ≈ 0.058 and 15 heads gives p ≈ 0.021. So at α = 0.05 you would call 15 or more heads evidence against a fair coin. The p-value is computed assuming the coin is fair; it is not the chance that the coin is fair."
    },
    {
      id: "residplot", title: "Read the residual plot",
      text: R`<p>Three regressions, three residual plots (residual against predicted value). One of them breaks the <b>equal variance</b> assumption.</p>`,
      widget(el) {
        const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
        const plot = f => svg(170, 120, `<line x1="8" y1="60" x2="162" y2="60" class="ax" stroke-dasharray="3 3"/>${Array.from({ length: 34 }, (_, i) => { const x = 12 + i * 4.4, y = 60 - f(i / 33, rnd() * 2 - 1); return `<circle cx="${x}" cy="${y}" r="2.6" class="dot"/>`; }).join("")}`, "Residual plot");
        el.innerHTML = `<div class="lab-three">
          <figure>${plot((t, e) => e * 22)}<figcaption>A</figcaption></figure>
          <figure>${plot((t, e) => 40 * (t - 0.5) ** 2 * 4 - 18 + e * 6)}<figcaption>B</figcaption></figure>
          <figure>${plot((t, e) => e * (4 + t * 46))}<figcaption>C</figcaption></figure></div>`;
      },
      ask: { type: "choice", q: "Which plot shows unequal variance (heteroscedasticity)?", options: ["A: a shapeless band", "B: a U-shape", "C: a funnel that widens"], answer: 2 },
      why: "A is what you want. B means the relationship is curved (linearity is broken). C means the errors grow with the predicted value; standard errors and p-values from plain least squares become unreliable. A log transform or robust standard errors help."
    }
  ];

  // ---------- running learner code: learner code and checks are compiled separately,
  // so error line numbers match the editor, and a failing check is never blamed on the code ----------
  const HARNESS = `
import traceback as _tb, json as _json, ast as _ast
def __lab_run(user_code, check_code, ns, names):
    def vals():
        out = []
        for n in names:
            if n not in ns:
                continue
            try:
                v = ns[n]
                if getattr(v, "shape", None) == () and hasattr(v, "item"):
                    v = v.item()
                r = repr(v)
                if len(r) > 120:
                    r = r[:117] + "..."
                shape = getattr(v, "shape", None)
                size = str(tuple(shape)) if shape is not None else (str(len(v)) if hasattr(v, "__len__") and not isinstance(v, str) else "")
                out.append({"name": n, "repr": r, "type": type(v).__name__, "size": size})
            except BaseException:
                out.append({"name": n, "repr": "(could not show)", "type": "?", "size": ""})
        return out
    try:
        code = compile(user_code, "<your code>", "exec")
    except SyntaxError as e:
        return _json.dumps({"stage": "user", "type": type(e).__name__, "msg": type(e).__name__ + ": " + str(e.msg), "line": e.lineno, "src": (e.text or "").rstrip()})
    checking = isinstance(check_code, str) and bool(check_code.strip())   # Run sends "" (JS null may arrive as jsnull)
    err = None
    try:
        exec(code, ns)
    except BaseException as e:
        msg = "".join(_tb.format_exception_only(type(e), e)).strip()
        fr = [f for f in _tb.extract_tb(e.__traceback__) if f.filename == "<your code>"]
        line = fr[-1].lineno if fr else None
        lines = user_code.split("\\n")
        src = lines[line - 1].strip() if line and line <= len(lines) else ""
        err = {"stage": "user", "type": type(e).__name__, "msg": msg, "line": line, "src": src}
        if not checking:
            return _json.dumps(err)
        # Submit: run the statements after the failing one, so the other steps can still be checked.
        try:
            for st in _ast.parse(user_code).body:
                if line and st.lineno > line:
                    try:
                        exec(compile(_ast.Module(body=[st], type_ignores=[]), "<your code>", "exec"), ns)
                    except BaseException:
                        pass
        except BaseException:
            pass
    if not checking:
        return _json.dumps({"stage": "ok"})
    spec = _json.loads(check_code)   # {"setup": "...", "steps": ["...", ...]}: each step is checked on its own
    if spec.get("setup"):
        try:
            exec(compile(spec["setup"], "<check>", "exec"), ns)
        except BaseException as e:
            why = "Could not check this step: " + "".join(_tb.format_exception_only(type(e), e)).strip() + ". Keep the import lines from the starter code."
            if err:
                return _json.dumps(err)
            return _json.dumps({"stage": "check", "msg": why, "vals": vals(), "steps": [{"ok": False, "msg": why} for _ in spec["steps"]]})
    steps = []
    for code_s in spec["steps"]:
        try:
            exec(compile(code_s, "<check>", "exec"), ns)
            steps.append({"ok": True, "msg": ""})
        except NameError as e:
            steps.append({"ok": False, "msg": "%s was not created." % (getattr(e, "name", None) or "A variable")})
        except AssertionError as e:
            steps.append({"ok": False, "msg": str(e)})
        except BaseException as e:
            steps.append({"ok": False, "msg": "".join(_tb.format_exception_only(type(e), e)).strip()})
    bad = [x for x in steps if not x["ok"]]
    if err:
        if err["line"]:
            for x in bad:
                x["msg"] += " (Line %d raised an error, which may be the reason.)" % err["line"]
        err["steps"] = steps
        err["vals"] = vals()
        return _json.dumps(err)
    if bad:
        return _json.dumps({"stage": "check", "msg": bad[0]["msg"], "vals": vals(), "steps": steps})
    return _json.dumps({"stage": "ok", "steps": steps})
`;
  const answerNames = c => [...c.starter.matchAll(/^(\w+)\s*=\s*None\b/gm)].map(m => m[1]);

  // ======================================================================
  // CODE: split-screen exercises with Run / Submit and XP
  // check: Python that raises AssertionError("message") when something is wrong
  // ======================================================================
  const STAT_CODE = [
    {
      id: "describe", title: "Describe a column",
      context: "A delivery company logs how many minutes eight orders took. One order got stuck in traffic.",
      steps: ["Compute the mean of the <code>minutes</code> column and store it in <code>mean_t</code>.", "Compute the median and store it in <code>median_t</code>.", "Compute the standard deviation with <code>.std()</code> (pandas uses the sample formula) and store it in <code>sd_t</code>."],
      hint: "Select the column with <code>df[\"minutes\"]</code>, then call <code>.mean()</code>, <code>.median()</code> and <code>.std()</code> on it.",
      // Up to 5 hints per instruction step, from a gentle nudge to the full line.
      stepHints: [
        ["The data is in a pandas DataFrame called <code>df</code>. First pick the column you need.",
         "Pick a column with square brackets and its name in quotes: <code>df[\"minutes\"]</code>.",
         "A column has built-in methods for summary numbers. The mean is one of them.",
         "Call <code>.mean()</code> on the column.",
         "Replace <code>None</code> with: <code>mean_t = df[\"minutes\"].mean()</code>"],
        ["The median is the middle value after sorting. You use the same column as in step 1.",
         "Start again from <code>df[\"minutes\"]</code>.",
         "pandas names the method after the statistic you want.",
         "Call <code>.median()</code> on the column.",
         "Replace <code>None</code> with: <code>median_t = df[\"minutes\"].median()</code>"],
        ["Standard deviation measures how far the values spread around the mean.",
         "Use the same column again: <code>df[\"minutes\"]</code>.",
         "The method name is short for <i>st</i>andard <i>d</i>eviation.",
         "Call <code>.std()</code> on the column. pandas divides by n − 1 (the sample formula), which is what the check expects. Do not use <code>np.std</code>, which divides by n.",
         "Replace <code>None</code> with: <code>sd_t = df[\"minutes\"].std()</code>"]
      ],
      starter: `import pandas as pd
df = pd.DataFrame({"minutes": [22, 25, 19, 30, 24, 95, 21, 26]})

# Step 1: mean of the minutes column
mean_t = None
# Step 2: median of the minutes column
median_t = None
# Step 3: sample standard deviation
sd_t = None

print("mean:", mean_t, " median:", median_t, " sd:", sd_t)`,
      solution: `import pandas as pd
df = pd.DataFrame({"minutes": [22, 25, 19, 30, 24, 95, 21, 26]})

# Step 1: mean of the minutes column
mean_t = df["minutes"].mean()
# Step 2: median of the minutes column
median_t = df["minutes"].median()
# Step 3: sample standard deviation
sd_t = df["minutes"].std()

print("mean:", mean_t, " median:", median_t, " sd:", sd_t)`,
      checkSetup: `_m = [22, 25, 19, 30, 24, 95, 21, 26]
import statistics as _s`,
      checks: [
        `assert mean_t is not None, "mean_t is still None."
assert abs(float(mean_t) - _s.mean(_m)) < 1e-6, "mean_t is not the mean of the column. Try df['minutes'].mean()."`,
        `assert median_t is not None, "median_t is still None."
assert abs(float(median_t) - _s.median(_m)) < 1e-6, "median_t is not the median. Try df['minutes'].median()."`,
        `assert sd_t is not None, "sd_t is still None."
assert abs(float(sd_t) - _s.stdev(_m)) < 1e-6, "sd_t is not the sample standard deviation. Use df['minutes'].std() (not np.std, which divides by n)."`
      ],
      done: "The single slow order pulls the mean (32.75) far above the median (24.5). For skewed data like this, the median describes a typical order better."
    },
    {
      id: "ci", title: "A 95% confidence interval",
      context: "A survey of 36 students has a mean score of 72 and a sample standard deviation of 12.",
      steps: ["Compute the standard error <code>se = s / √n</code>.", "Compute the interval <code>lo</code> and <code>hi</code> as mean ∓ 1.96 × se.", "Set <code>claim</code> to the letter of the correct statement: <b>\"A\"</b> 95% of the students scored between lo and hi, or <b>\"B\"</b> intervals built this way contain the true mean in about 95% of samples."],
      hint: "<code>math.sqrt(n)</code> gives √n. The interval describes the mean, not individual students.",
      stepHints: [
        ["The standard error says how much a sample mean wobbles from sample to sample. It uses <code>s</code> and <code>n</code>.",
         "Standard error = s divided by the square root of n.",
         "Python has a square root in the <code>math</code> module, which is already imported.",
         "Use <code>math.sqrt(n)</code> for √n and divide <code>s</code> by it.",
         "Replace <code>None</code> with: <code>se = s / math.sqrt(n)</code>"],
        ["A 95% interval goes from the sample mean down and up by 1.96 standard errors.",
         "You need two numbers: one below the mean and one above it.",
         "The half-width of the interval is <code>1.96 * se</code>.",
         "Subtract it from <code>mean</code> for the lower bound, add it for the upper bound.",
         "Replace <code>None</code> with: <code>lo = mean - 1.96 * se</code> and <code>hi = mean + 1.96 * se</code>"],
        ["Read both statements slowly. One talks about the students, the other about the method.",
         "The interval is about the <i>mean</i> of all students, not about where individual scores fall.",
         "Think of repeating the survey many times: each time you get a different interval.",
         "About 95% of those intervals contain the true mean. That is the statement about the method.",
         "Replace <code>None</code> with: <code>claim = \"B\"</code>"]
      ],
      starter: `import math
n, mean, s = 36, 72.0, 12.0

# Step 1: standard error
se = None
# Step 2: lower and upper bound of the 95% interval
lo = None
hi = None
# Step 3: which statement is correct, "A" or "B"?
claim = None

print(se, lo, hi, claim)`,
      solution: `import math
n, mean, s = 36, 72.0, 12.0

# Step 1: standard error
se = s / math.sqrt(n)
# Step 2: lower and upper bound of the 95% interval
lo = mean - 1.96 * se
hi = mean + 1.96 * se
# Step 3: which statement is correct, "A" or "B"?
claim = "B"

print(se, lo, hi, claim)`,
      checkSetup: ``,
      checks: [
        `assert se is not None, "se is still None."
assert abs(se - 2.0) < 1e-6, "se should be s / sqrt(n) = 12 / 6."`,
        `assert lo is not None and hi is not None, "lo or hi is still None."
assert abs(lo - 68.08) < 1e-6, "lo should be mean - 1.96 * se."
assert abs(hi - 75.92) < 1e-6, "hi should be mean + 1.96 * se."`,
        `assert claim in ("A", "B"), 'claim must be the text "A" or "B".'
assert claim == "B", "Not A: the interval is about the mean, not about where 95% of individual scores fall."`
      ],
      done: "The interval is 68.08 to 75.92. It says where the average plausibly is; individual scores spread much wider (about ±24)."
    },
    {
      id: "ttest", title: "Run a t-test",
      context: "Two checkout designs. You measured the time (seconds) to finish checkout for 10 users on each.",
      steps: ["Run an independent two-sample t-test with <code>stats.ttest_ind(old, new)</code> and store the result in <code>res</code>.", "Store its p-value in <code>p</code>.", "Set <code>significant</code> to <code>True</code> if p is below 0.05, else <code>False</code>."],
      hint: "<code>res.pvalue</code> holds the p-value. A comparison like <code>p &lt; 0.05</code> is already True or False.",
      stepHints: [
        ["You are comparing two separate groups of users, so the test is for <i>independent</i> samples.",
         "The function lives in <code>scipy.stats</code>, which is imported as <code>stats</code>.",
         "Its name starts with <code>ttest_</code> and ends with <code>ind</code>.",
         "Call <code>stats.ttest_ind</code> with the two arrays: first <code>old</code>, then <code>new</code>.",
         "Replace <code>None</code> with: <code>res = stats.ttest_ind(old, new)</code>"],
        ["The result object from step 1 holds several numbers. One of them is the p-value.",
         "Print <code>res</code> to see the names of its parts.",
         "Attributes are read with a dot: <code>res.something</code>.",
         "The attribute is called <code>pvalue</code>, all lowercase.",
         "Replace <code>None</code> with: <code>p = res.pvalue</code>"],
        ["Significant here means: the p-value is below 0.05.",
         "A comparison such as <code>5 &lt; 10</code> already gives <code>True</code> or <code>False</code>.",
         "Compare <code>p</code> with 0.05 using <code>&lt;</code>.",
         "Wrap it in <code>bool(...)</code> so you store a plain True or False.",
         "Replace <code>None</code> with: <code>significant = bool(p &lt; 0.05)</code>"]
      ],
      starter: `import numpy as np
from scipy import stats
old = np.array([48, 52, 55, 47, 51, 53, 50, 49, 54, 52])
new = np.array([44, 46, 43, 47, 45, 42, 46, 44, 48, 45])

# Step 1: t-test result
res = None
# Step 2: p-value
p = None
# Step 3: is the difference significant at 0.05?
significant = None

print(res)
print("p =", p, " significant:", significant)`,
      solution: `import numpy as np
from scipy import stats
old = np.array([48, 52, 55, 47, 51, 53, 50, 49, 54, 52])
new = np.array([44, 46, 43, 47, 45, 42, 46, 44, 48, 45])

# Step 1: t-test result
res = stats.ttest_ind(old, new)
# Step 2: p-value
p = res.pvalue
# Step 3: is the difference significant at 0.05?
significant = bool(p < 0.05)

print(res)
print("p =", p, " significant:", significant)`,
      checkSetup: `_r = stats.ttest_ind([48, 52, 55, 47, 51, 53, 50, 49, 54, 52], [44, 46, 43, 47, 45, 42, 46, 44, 48, 45])`,
      checks: [
        `assert res is not None, "res is still None. Call stats.ttest_ind(old, new)."
assert abs(float(res.pvalue) - _r.pvalue) < 1e-9, "res should be the result of stats.ttest_ind(old, new)."`,
        `assert p is not None, "p is still None. Use res.pvalue."
assert abs(float(p) - _r.pvalue) < 1e-9, "p does not match the t-test p-value. Use res.pvalue from ttest_ind(old, new)."`,
        `assert significant is not None, "significant is still None."
assert bool(significant) == bool(_r.pvalue < 0.05), "significant should be True when p < 0.05."`
      ],
      done: "p is far below 0.05: if the two designs were equally fast, a gap this large would almost never happen by chance. It says nothing about how big or important the gap is; look at the means for that."
    },
    {
      id: "regress", title: "Fit and read a regression",
      context: "Advertising spend (thousands) and sales (thousands of units) for 6 months.",
      steps: ["Fit a line with <code>stats.linregress(ad, sales)</code> and store it in <code>fit</code>.", "Store the slope in <code>slope</code> and R² (the squared <code>rvalue</code>) in <code>r2</code>.", "Compute the residuals <code>sales - (fit.intercept + fit.slope * ad)</code> and store them in <code>resid</code>."],
      hint: "linregress returns an object with <code>.slope</code>, <code>.intercept</code> and <code>.rvalue</code>. R² is <code>fit.rvalue ** 2</code>.",
      stepHints: [
        ["A regression fits the straight line that best follows the points. <code>scipy.stats</code> has a function for it.",
         "The function name starts with <code>lin</code> and ends with <code>regress</code>.",
         "Give it the x values first (<code>ad</code>), then the y values (<code>sales</code>).",
         "Call <code>stats.linregress(ad, sales)</code>.",
         "Replace <code>None</code> with: <code>fit = stats.linregress(ad, sales)</code>"],
        ["The <code>fit</code> object has named parts: <code>.slope</code>, <code>.intercept</code> and <code>.rvalue</code>.",
         "The slope is read directly: <code>fit.slope</code>.",
         "<code>rvalue</code> is r, the correlation. R² is r squared, not r itself.",
         "Square it with <code>** 2</code>.",
         "Replace <code>None</code> with: <code>slope = fit.slope</code> and <code>r2 = fit.rvalue ** 2</code>"],
        ["A residual is the actual value minus the value the line predicts.",
         "The line predicts <code>fit.intercept + fit.slope * ad</code> for each month.",
         "<code>ad</code> and <code>sales</code> are arrays, so you can do the whole subtraction in one expression.",
         "Subtract the predicted values from <code>sales</code>.",
         "Replace <code>None</code> with: <code>resid = sales - (fit.intercept + fit.slope * ad)</code>"]
      ],
      starter: `import numpy as np
from scipy import stats
ad = np.array([1, 2, 3, 4, 5, 6])
sales = np.array([3.1, 4.9, 7.2, 8.8, 11.1, 12.9])

# Step 1: fit the line
fit = None
# Step 2: slope and R-squared
slope = None
r2 = None
# Step 3: residuals (actual minus predicted)
resid = None

print("slope:", slope, " R^2:", r2)
print("residuals:", resid)`,
      solution: `import numpy as np
from scipy import stats
ad = np.array([1, 2, 3, 4, 5, 6])
sales = np.array([3.1, 4.9, 7.2, 8.8, 11.1, 12.9])

# Step 1: fit the line
fit = stats.linregress(ad, sales)
# Step 2: slope and R-squared
slope = fit.slope
r2 = fit.rvalue ** 2
# Step 3: residuals (actual minus predicted)
resid = sales - (fit.intercept + fit.slope * ad)

print("slope:", slope, " R^2:", r2)
print("residuals:", resid)`,
      checkSetup: `_f = stats.linregress([1, 2, 3, 4, 5, 6], [3.1, 4.9, 7.2, 8.8, 11.1, 12.9])`,
      checks: [
        `assert fit is not None, "fit is still None. Call stats.linregress(ad, sales)."
assert abs(float(fit.slope) - _f.slope) < 1e-9, "fit should be stats.linregress(ad, sales)."`,
        `assert slope is not None and abs(float(slope) - _f.slope) < 1e-9, "slope should be fit.slope."
assert r2 is not None and abs(float(r2) - _f.rvalue ** 2) < 1e-9, "r2 should be fit.rvalue ** 2 (R-squared, not r)."`,
        `assert resid is not None, "resid is still None."
_e = np.array([3.1, 4.9, 7.2, 8.8, 11.1, 12.9]) - (_f.intercept + _f.slope * np.arange(1, 7))
assert np.allclose(np.asarray(resid, dtype=float), _e), "resid should be sales - (fit.intercept + fit.slope * ad): actual minus predicted."`
      ],
      done: "Each extra thousand in ads goes with about 1.97 thousand more units, and R² ≈ 0.998. The residuals are small and change sign with no pattern, which is what a good fit looks like."
    },
    {
      id: "welch", title: "Check an assumption first",
      context: "Group <code>a</code> is very consistent; group <code>b</code> varies a lot and is smaller. Student's t-test assumes equal variances.",
      steps: ["Test the equal-variance assumption with <code>stats.levene(a, b)</code> and store its p-value in <code>p_levene</code>.", "Because the spreads differ, run Welch's t-test: <code>stats.ttest_ind(a, b, equal_var=False)</code>. Store its p-value in <code>p_welch</code>."],
      hint: "Both functions return an object with <code>.pvalue</code>. Welch's version is the same function with <code>equal_var=False</code>.",
      stepHints: [
        ["Levene's test asks: do the two groups have the same spread? It is a function in <code>scipy.stats</code>.",
         "Its name is the name of the test, in lowercase: <code>levene</code>.",
         "Pass both groups: <code>stats.levene(a, b)</code>. The result has a <code>.pvalue</code>.",
         "Take the p-value from the result with a dot.",
         "Replace <code>None</code> with: <code>p_levene = stats.levene(a, b).pvalue</code>"],
        ["Student's t-test assumes equal variances. Welch's version does not, and you turn it on with one option.",
         "Use the same function as a normal two-sample t-test: <code>stats.ttest_ind</code>.",
         "Add the option <code>equal_var=False</code> after the two groups.",
         "Take <code>.pvalue</code> from the result.",
         "Replace <code>None</code> with: <code>p_welch = stats.ttest_ind(a, b, equal_var=False).pvalue</code>"]
      ],
      starter: `import numpy as np
from scipy import stats
a = np.array([10.2, 9.8, 10.5, 10.1, 9.9, 10.4, 10.0, 10.3])
b = np.array([11.5, 8.2, 13.9, 9.0, 12.7, 7.8])

# Step 1: Levene's test for equal variances
p_levene = None
# Step 2: Welch's t-test p-value
p_welch = None

print("Levene p:", p_levene)
print("Welch p:", p_welch)`,
      solution: `import numpy as np
from scipy import stats
a = np.array([10.2, 9.8, 10.5, 10.1, 9.9, 10.4, 10.0, 10.3])
b = np.array([11.5, 8.2, 13.9, 9.0, 12.7, 7.8])

# Step 1: Levene's test for equal variances
p_levene = stats.levene(a, b).pvalue
# Step 2: Welch's t-test p-value
p_welch = stats.ttest_ind(a, b, equal_var=False).pvalue

print("Levene p:", p_levene)
print("Welch p:", p_welch)`,
      checkSetup: `_a = [10.2, 9.8, 10.5, 10.1, 9.9, 10.4, 10.0, 10.3]
_b = [11.5, 8.2, 13.9, 9.0, 12.7, 7.8]`,
      checks: [
        `assert p_levene is not None, "p_levene is still None."
assert abs(float(p_levene) - stats.levene(_a, _b).pvalue) < 1e-9, "p_levene should be stats.levene(a, b).pvalue."`,
        `assert p_welch is not None, "p_welch is still None."
assert abs(float(p_welch) - stats.ttest_ind(_a, _b, equal_var=False).pvalue) < 1e-9, "p_welch should come from ttest_ind(a, b, equal_var=False), Welch's version."`
      ],
      done: "Levene's p (about 0.00004) says the spreads clearly differ, so Welch's test is the right choice. Its p ≈ 0.74: no evidence that the means differ."
    }
  ];

  // ======================================================================
  // PRACTICE: problem bank by difficulty
  // ======================================================================
  const STAT_PROBLEMS = [
    { id: "e1", lvl: "Easy", title: "Mean of four values", q: "What is the mean of 4, 8, 6 and 2?", type: "num", answer: 5, sol: R`<p>Add them: $4+8+6+2 = 20$. Divide by how many: $20/4 = 5$.</p>` },
    { id: "e2", lvl: "Easy", title: "Median of five values", q: "What is the median of 3, 9, 1, 7, 5?", type: "num", answer: 5, sol: R`<p>Sort: 1, 3, 5, 7, 9. The middle (3rd) value is 5.</p>`, code: "import numpy as np\nprint(np.median([3, 9, 1, 7, 5]))" },
    { id: "e3", lvl: "Easy", title: "Standard error", q: "σ = 20 and n = 100. What is the standard error of the mean?", type: "num", answer: 2, sol: R`<p>$SE = \sigma/\sqrt{n} = 20/10 = 2$.</p>` },
    { id: "e4", lvl: "Easy", title: "A residual", q: "A house sold for 50 (thousand); the regression predicted 47. What is the residual?", type: "num", answer: 3, sol: R`<p>Residual = actual − predicted = $50 - 47 = 3$. Positive: the model guessed too low.</p>` },
    { id: "m1", lvl: "Medium", title: "Sample standard deviation", q: "What is the sample standard deviation of 2, 4, 6, 8? (2 decimals)", type: "num", answer: 2.582, tol: 0.01, sol: R`<p>Mean 5. Squared deviations: 9, 1, 1, 9 → sum 20. Divide by $n-1 = 3$: 6.667. Square root: <b>2.58</b>.</p>`, code: "import numpy as np\nx = np.array([2, 4, 6, 8])\nprint(x.std(ddof=1))   # sample SD (n - 1)\nprint(x.std())         # population SD (n), a different number" },
    { id: "m2", lvl: "Medium", title: "Margin of error", q: "s = 15 and n = 225. What is the margin of error of a 95% interval (1.96 × SE)?", type: "num", answer: 1.96, tol: 0.005, sol: R`<p>$SE = 15/\sqrt{225} = 15/15 = 1$. Margin $= 1.96 \times 1 = 1.96$.</p>` },
    { id: "m3", lvl: "Medium", title: "R-squared", q: "SS_res = 18 and SS_tot = 72. What is R²?", type: "num", answer: 0.75, tol: 0.001, sol: R`<p>$R^2 = 1 - 18/72 = 1 - 0.25 = 0.75$: the line explains 75% of the variation.</p>` },
    { id: "m4", lvl: "Medium", title: "Reading p = 0.20", q: "A test gives p = 0.20. Which reading is correct?", type: "choice", options: ["There is a 20% chance the null hypothesis is true", "If the null were true, data at least this extreme would appear about 20% of the time, so there is not enough evidence against it", "The effect is 20% large", "The null hypothesis is proven true"], answer: 1, sol: R`<p>The p-value is computed <i>assuming</i> $H_0$, so it cannot be the probability of $H_0$. A large p means "not enough evidence", never "proven true".</p>` },
    { id: "h1", lvl: "Hard", title: "Slope by hand", q: "x = 1, 2, 3 and y = 2, 4, 9. What is the least-squares slope?", type: "num", answer: 3.5, tol: 0.01, sol: R`<p>$\bar x = 2,\ \bar y = 5$. $\sum (x-\bar x)(y-\bar y) = (-1)(-3) + 0 + (1)(4) = 7$. $\sum (x-\bar x)^2 = 2$. Slope $= 7/2 = 3.5$, intercept $= 5 - 3.5 \cdot 2 = -2$.</p>`, code: "import numpy as np\nprint(np.polyfit([1, 2, 3], [2, 4, 9], 1))   # [slope, intercept]" },
    { id: "h2", lvl: "Hard", title: "Halve the interval", q: "An interval from n = 50 is too wide. How many observations do you need to make it half as wide?", type: "num", answer: 200, sol: R`<p>Width is proportional to $1/\sqrt n$. Halving it needs $\sqrt n$ twice as big, so $n$ four times as big: $4 \times 50 = 200$.</p>` },
    { id: "h3", lvl: "Hard", title: "Is chi-square safe?", q: "In a contingency table, a cell has row total 40, column total 30 and grand total 300. What is its expected count?", type: "num", answer: 4, sol: R`<p>Expected $= 40 \times 30 / 300 = 4$. That is below about 5, so the chi-square approximation is shaky; use Fisher's exact test or merge categories.</p>` },
    { id: "h4", lvl: "Hard", title: "Two-sample t statistic", q: "Group means 52 and 48, both standard deviations 10, both n = 50. What is the t statistic?", type: "num", answer: 2, tol: 0.01, sol: R`<p>$SE = \sqrt{10^2/50 + 10^2/50} = \sqrt{4} = 2$. $t = (52-48)/2 = 2$.</p>`, code: "from scipy import stats\nres = stats.ttest_ind_from_stats(52, 10, 50, 48, 10, 50)\nprint(res)" }
  ];

  // ======================================================================
  // Topics. Each lab: title, lead, crumb, module (for My analysis), key prefix, EXPLORE, CODE, PROBLEMS.
  // PROBLEMS may carry a "cat" (category) for the category filter.
  // ======================================================================
  const TOPICS = {
    statistics: { title: "Statistics Lab", crumb: ["#/m/statistics", "Statistics"], module: "statistics", prefix: "",
      lead: "Learn by doing: move things and see what happens, write real Python, then test yourself on problems from easy to hard.",
      EXPLORE: STAT_EXPLORE, CODE: STAT_CODE, PROBLEMS: STAT_PROBLEMS }
  };
  let EXPLORE = STAT_EXPLORE, CODE = STAT_CODE, PROBLEMS = STAT_PROBLEMS, TOPIC = "statistics", MOD = "statistics";
  const use = id => { const t = TOPICS[id]; TOPIC = id; MOD = t.module; P = t.prefix; EXPLORE = t.EXPLORE; CODE = t.CODE; PROBLEMS = t.PROBLEMS; return t; };

  // ======================================================================
  // Rendering
  // ======================================================================
  function render(main, opts) {
    const T = use(TOPICS[opts.topic] ? opts.topic : "statistics");
    const tab = ["explore", "code", "practice"].includes(opts.tab) ? opts.tab : "explore";
    const tabsHtml = () => {
      const xp = CODE.reduce((s, c) => s + (get("c:" + c.id) || 0), 0);
      const exDone = EXPLORE.filter(c => get("x:" + c.id)).length, prDone = PROBLEMS.filter(p => get("p:" + p.id)).length, cdDone = CODE.filter(c => get("c:" + c.id) != null).length;
      return `
        <a role="tab" href="#/lab/${TOPIC}/explore" class="${tab === "explore" ? "on" : ""}" aria-selected="${tab === "explore"}"><b>Explore</b><span>${exDone} / ${EXPLORE.length} visual challenges</span></a>
        <a role="tab" href="#/lab/${TOPIC}/code" class="${tab === "code" ? "on" : ""}" aria-selected="${tab === "code"}"><b>Code</b><span>${cdDone} / ${CODE.length} exercises · ${xp} XP</span></a>
        <a role="tab" href="#/lab/${TOPIC}/practice" class="${tab === "practice" ? "on" : ""}" aria-selected="${tab === "practice"}"><b>Practice</b><span>${prDone} / ${PROBLEMS.length} problems</span></a>`;
    };
    main.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> / <a href="${T.crumb[0]}">${T.crumb[1]}</a> / Lab</div>
      <h1>${T.title}</h1>
      <p class="lead">${T.lead}</p>
      <div class="lab-tabs" role="tablist">${tabsHtml()}</div>
      <section class="lab-body"></section>`;
    const body = main.querySelector(".lab-body");
    refreshTabs = () => { const t = main.querySelector(".lab-tabs"); if (t && document.body.contains(t)) t.innerHTML = tabsHtml(); };
    if (tab === "explore") explore(body, opts);
    else if (tab === "code") code(body, opts);
    else practice(body, opts);
  }

  // ---------- Explore ----------
  function explore(body, opts) {
    let i = Math.min(get("xpos", 0), EXPLORE.length - 1);
    const draw = () => {
      const c = EXPLORE[i], solved = !!get("x:" + c.id), steps = (window.LAB_STEPS || {})[c.id];
      body.innerHTML = `
        <div class="lab-steps">${EXPLORE.map((x, k) => `<button class="${k === i ? "cur " : ""}${get("x:" + x.id) ? "ok" : ""}" data-go="${k}" aria-label="Challenge ${k + 1}: ${x.title}">${k + 1}</button>`).join("")}</div>
        <article class="lab-card">
          <p class="dc-tally x-tally corner" aria-live="polite">${qhtml("x:" + c.id)}</p>
          <p class="next-kicker">Challenge ${i + 1} of ${EXPLORE.length}</p>
          <h2>${c.title}</h2>
          ${c.text}
          <div class="lab-widget"></div>
          <div class="lab-ask">
            <p class="lab-q">${c.ask.q}</p>
            ${c.ask.type === "choice" ? `<div class="lab-opts">${c.ask.options.map((o, k) => `<button class="g-opt" data-o="${k}">${o}</button>`).join("")}</div>`
            : c.ask.type === "num" ? `<div class="lab-num"><input type="text" inputmode="decimal" aria-label="Your answer"><button class="btn" data-check>Check</button></div>`
            : `<button class="btn" data-check>Check my setting</button>`}
            <div class="lab-fb" aria-live="polite"></div>
          </div>
          <div class="lab-why" ${solved ? "" : "hidden"}><b>Why:</b> ${c.why}</div>
          <div class="lab-nav">${i > 0 ? `<button class="btn ghost" data-prev>Back</button>` : "<span></span>"}${steps ? `<button class="btn ghost" data-steps>Show Steps</button>` : ""}<button class="btn" data-next ${solved ? "" : "hidden"}>${i < EXPLORE.length - 1 ? "Continue" : "Finish"}</button></div>
          ${steps ? `<div class="g-route g-steps" hidden>${steps.map(([text, math], n) => `<details class="g-sol"${n === 0 ? " open" : ""}><summary>Step ${n + 1}</summary><p>${text}</p>${math ? `<div>$$${math}$$</div>` : ""}</details>`).join("")}</div>` : ""}
        </article>`;
      const state = c.widget(body.querySelector(".lab-widget"));
      const sb = body.querySelector("[data-steps]");
      if (sb) sb.onclick = () => { const p = body.querySelector(".g-steps"); p.hidden = !p.hidden; sb.textContent = p.hidden ? "Show Steps" : "Hide Steps"; };
      if (window.renderMathInElement) opts.typeset(body);
      const fb = body.querySelector(".lab-fb"), attempt = String(Date.now());
      let tries = 0;
      const xk = "x:" + c.id;
      const repaint = () => { const el = body.querySelector(".x-tally"); if (el) el.innerHTML = qhtml(xk); const b = body.querySelector(`.lab-steps [data-go="${i}"]`); if (b) qpaint(b, xk); };
      body.querySelectorAll(".lab-steps [data-go]").forEach(b => qpaint(b, "x:" + EXPLORE[+b.dataset.go].id));
      const win = () => {
        qtally(xk, true); repaint();
        fb.className = "lab-fb ok"; fb.innerHTML = "<b>Correct!</b>";
        body.querySelector(".lab-why").hidden = false;
        body.querySelector("[data-next]").hidden = false;
        if (!get("x:" + c.id)) set("x:" + c.id, 1);
        record("x:" + c.id, "visual", tries === 0 ? 1 : tries === 1 ? 0.5 : 0.25, attempt);
      };
      const lose = msg => {
        qtally(xk, false); repaint();
        fb.className = "lab-fb bad"; fb.innerHTML = "<b>Not yet.</b> " + (msg || "Try again.");
        record("x:" + c.id, "visual", 0, attempt); tries++;
      };
      body.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
        body.querySelectorAll("[data-o]").forEach(x => x.classList.remove("wrong"));
        if (+b.dataset.o === c.ask.answer) { b.classList.add("right"); win(); } else { b.classList.add("wrong"); lose(); }
      });
      const chk = body.querySelector("[data-check]");
      if (chk) chk.onclick = () => {
        if (c.ask.type === "num") {
          const v = parseNum(body.querySelector(".lab-num input").value, c.ask.answer);
          if (isNaN(v)) { fb.className = "lab-fb"; fb.textContent = "Type a number first."; return; }
          Math.abs(v - c.ask.answer) <= (c.ask.tol || 1e-9) ? win() : lose(v > c.ask.answer ? (c.ask.tooHigh || "Too high.") : (c.ask.tooLow || "Too low."));
        } else {
          const s = state();
          c.ask.check(s) ? win() : lose(c.ask.hint(s));
        }
      };
      const ni = body.querySelector(".lab-num input"); if (ni) ni.addEventListener("keydown", e => { if (e.key === "Enter") chk.click(); });
      body.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { i = +b.dataset.go; set("xpos", i); draw(); });
      const pv = body.querySelector("[data-prev]"); if (pv) pv.onclick = () => { i--; set("xpos", i); draw(); };
      body.querySelector("[data-next]").onclick = () => {
        if (i < EXPLORE.length - 1) { i++; set("xpos", i); draw(); window.scrollTo(0, 0); }
        else location.hash = `#/lab/${TOPIC}/code`;
      };
    };
    draw();
  }

  // Explore challenges and Practice problems use the shared tally in My analysis (js/stats.js).
  const qkey = k => "lab:" + P + k;
  const qtally = (k, ok) => { if (window.STATS && window.STATS.tally) window.STATS.tally(qkey(k), ok); };
  const qhtml = k => window.STATS && window.STATS.tallyHtml ? window.STATS.tallyHtml(qkey(k)) : "";
  const qpaint = (btn, k) => { if (window.STATS && window.STATS.paintLevel) window.STATS.paintLevel(btn, qkey(k)); };

  // ---------- Knowledge level, 1-10 per exercise ----------
  // From the submits: first try without hints = 10; each failed submit before the first pass, each hint
  // and showing the solution lower it. Not passed yet: 1-3. null = never submitted.
  let paintLevels = () => {};
  const hintCount = c => {
    if (c.stepHints) return c.stepHints.reduce((n, _, s) => n + (get("chs:" + c.id + ":" + s, 0) || 0), 0);
    return get("ch:" + c.id) ? 1 : 0;
  };
  function levelOf(c) {
    const t = get("cn:" + c.id, null), passed = get("c:" + c.id) != null, sol = !!get("cs:" + c.id);
    if (!t || !t.s) return sol ? 1 : null;
    const fb = t.fb != null ? t.fb : passed ? Math.max(0, t.s - t.ok) : t.s;
    if (!passed) return Math.max(1, 4 - fb - (hintCount(c) > 2 ? 1 : 0));
    const h = t.h != null ? t.h : hintCount(c);
    let lv = 10 - 1.5 * fb - (h ? 1 + 0.5 * (h - 1) : 0);
    if (t.sol || (t.sol == null && sol)) lv = Math.min(lv, 2);
    lv += t.a || 0;
    return Math.max(1, Math.min(10, Math.round(lv)));
  }
  // 8-10 green; 7 light yellow, down to 1 strong red.
  const levelColor = lv => lv >= 8 ? "hsl(140 55% 50%)" : `hsl(${Math.round((lv - 1) / 6 * 52)} ${80 + (7 - lv) * 2}% ${Math.round(46 + (lv - 1) * 2.3)}%)`;
  const levelText = lv => lv >= 9 ? "Strong" : lv >= 8 ? "Good" : lv >= 6 ? "Fair" : lv >= 4 ? "Weak" : "Needs work";

  // ---------- Code ----------
  function code(body, opts) {
    const esc = opts.esc;
    let i = Math.max(0, Math.min(opts.startAt != null ? opts.startAt : get("cpos", 0), CODE.length - 1)), gen = 0, runId = 0, wasReset = false;
    const endLabel = opts.endLabel || "Go to practice problems";
    const draw = () => {
      paintLevels = () => {
        const el = body.querySelector(".dc-tally"); if (el) el.innerHTML = tallyHtml();
        body.querySelectorAll(".lab-steps [data-go]").forEach(b => {
          const x = CODE[+b.dataset.go], lv = levelOf(x), passed = get("c:" + x.id) != null;
          b.classList.toggle("lv", lv != null);
          b.classList.toggle("ok", passed);
          if (lv != null) {
            b.style.setProperty("--lc", levelColor(lv));
            b.style.setProperty("--lv-pct", String(Math.max(0.08, lv / 10)));
            b.title = "Knowledge level " + lv + "/10";
          } else {
            b.style.removeProperty("--lc");
            b.style.removeProperty("--lv-pct");
          }
        });
      };
      const my = ++gen;   // a Run/Submit that finishes after the screen was redrawn is ignored
      const c = CODE[i], k = "c:" + c.id, earned = get(k), hintUsed = !!get("ch:" + c.id), solShown = !!get("cs:" + c.id);
      const worth = solShown ? 0 : hintUsed ? 70 : 100;
      const saved = get("cc:" + c.id);
      // How many times this exercise was submitted, and how many of those passed / failed.
      function tallyHtml() {
        const t = get("cn:" + c.id, null), lv = levelOf(c);
        const badge = lv == null ? "" : `<span class="dc-lvl" style="--lc:${levelColor(lv)}" title="${levelText(lv)}">Level <b>${lv}</b>/10<i aria-hidden="true">${Array.from({ length: 10 }, (_, n) => `<u class="${n < lv ? "on" : ""}"></u>`).join("")}</i><em>${levelText(lv)}</em></span>`;
        if (!t || !t.s) return badge + `<span class="dc-tally-none">Not submitted yet</span>`;
        return badge + `<span>Submitted <b>${t.s}</b></span><span class="ok">Passed <b>${t.ok}</b></span><span class="bad">Failed <b>${t.s - t.ok}</b></span>`;
      }
      const countSubmit = passed => {
        const t = Object.assign({ s: 0, ok: 0, fb: 0 }, get("cn:" + c.id, null) || {});
        const before = get(k) != null;
        t.s++; if (passed) t.ok++;
        if (!before && !passed) t.fb = (t.fb || 0) + 1;
        if (!before && passed) { t.h = hintCount(c); t.sol = !!get("cs:" + c.id); }
        // Already solved: a later fail lowers the level by 1, a later pass wins 1 back (never above the first result).
        if (before) t.a = Math.min(0, (t.a || 0) + (passed ? 1 : -1));
        set("cn:" + c.id, t);
        refreshTabs();
      };
      body.innerHTML = `
        <div class="lab-steps">${CODE.map((x, n) => `<button class="${n === i ? "cur " : ""}${get("c:" + x.id) != null ? "ok" : ""}${levelOf(x) != null ? " lv" : ""}" ${levelOf(x) != null ? `style="--lc:${levelColor(levelOf(x))}" title="Knowledge level ${levelOf(x)}/10"` : ""} data-go="${n}" aria-label="Exercise ${n + 1}: ${x.title}${levelOf(x) != null ? ", level " + levelOf(x) + " of 10" : ""}">${n + 1}</button>`).join("")}</div>
        <div class="dc-stage">
        <div class="dc">
          <aside class="dc-left">
            <div class="dc-q">
              <p class="dc-tally corner" aria-live="polite">${tallyHtml()}</p>
              <p class="next-kicker">Exercise ${i + 1} of ${CODE.length}</p>
              <h2>${c.title}</h2>
              <p>${c.context}</p>
            </div>
            <h3>Instructions <span class="dc-xp">${earned != null ? `${earned} XP earned` : `${worth} XP`}</span></h3>
            <ol>${c.steps.map(s => `<li>${s}</li>`).join("")}</ol>
            <div class="dc-help">
              <button class="inline-link" data-sol>${solShown ? "Solution shown" : "Show the solution (0 XP)"}</button>
            </div>
            <div class="dc-done" ${earned != null ? "" : "hidden"}><b>Well done.</b> ${c.done}</div>
          </aside>
          <div class="dc-right">
            <div class="dc-file">script.py</div>
            <textarea class="dc-editor" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python editor">${esc(saved != null ? saved : c.starter)}</textarea>
            <div class="dc-bar"><button class="btn ghost" data-reset>Reset</button><span></span><button class="btn ghost" data-run>Run code</button><button class="btn" data-submit>Submit answer</button></div>
            <div class="dc-file">Console</div>
            <pre class="dc-out" aria-live="polite">Press "Run code" to try your code, or "Submit answer" to check it.</pre>
          </div>
        </div>
        <section class="dc-why" aria-live="polite" aria-label="Help and hints"></section>
        </div>
        <div class="lab-nav">${i > 0 ? `<button class="btn ghost" data-prev>Previous exercise</button>` : "<span></span>"}<button class="btn" data-next ${earned != null ? "" : "hidden"}>${i < CODE.length - 1 ? "Next exercise" : endLabel}</button></div>`;
      const ta = body.querySelector(".dc-editor"), out = body.querySelector(".dc-out");
      // Code colors: the same highlighter as the notebooks (a colored layer under a transparent textarea).
      const fit = () => { ta.style.height = "auto"; ta.style.height = Math.max(300, ta.scrollHeight + 2) + "px"; };
      if (window.NOTEBOOK && window.NOTEBOOK.attachHighlight) window.NOTEBOOK.attachHighlight(ta);
      const refresh = () => { if (ta._hl) ta._hl(); fit(); };
      ta.addEventListener("input", fit);
      requestAnimationFrame(fit);
      ta.addEventListener("input", () => set("cc:" + c.id, ta.value));
      ta.addEventListener("keydown", e => {
        if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
        else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); body.querySelector("[data-run]").click(); }
      });
      body.querySelector("[data-sol]").onclick = () => {
        set("cs:" + c.id, 1); set("cc:" + c.id, c.solution); set("cr:" + c.id, null);
        record("c:" + c.id, "code", 0, String(Date.now()), c.mods);
        draw();
      };
      body.querySelector("[data-reset]").onclick = () => { ta.value = c.starter; refresh(); set("cc:" + c.id, c.starter); set("cr:" + c.id, null); runId++; wasReset = true; showHelp(null, true); clearMark(); out.className = "dc-out"; out.textContent = "Code reset."; };
      const why = body.querySelector(".dc-why"), wrap = ta.closest(".code-wrap") || ta.parentElement;
      const clearMark = () => { const m = wrap.querySelector(".dc-errline"); if (m) m.remove(); };
      ta.addEventListener("input", clearMark);
      const markLine = line => {
        clearMark();
        if (!line) return;
        const cs = getComputedStyle(ta), lh = parseFloat(cs.lineHeight) || 22, top = parseFloat(cs.paddingTop) || 14;
        const m = document.createElement("div");
        m.className = "dc-errline"; m.style.top = (top + (line - 1) * lh) + "px"; m.style.height = lh + "px";
        wrap.appendChild(m);
      };
      // Runs the learner code (and, on Submit, the checks) and returns { stage: ok | user | check, ... }.
      const runPy = async (withCheck) => {
        clearMark();
        if (withCheck) {
          why.classList.remove("good", "idle");
          why.innerHTML = `<div class="dc-why-bar"><span>Help</span></div><p class="dc-why-head dc-checking">Checking your answer, step by step…</p>`;
          why.hidden = false;
        }
        out.className = "dc-out"; out.textContent = "Loading Python in your browser (first time only, a few seconds)...";
        const py = await window.NOTEBOOK.loadPython();
        const ns = py.globals.get("dict")(), hns = py.globals.get("dict")(), buf = [];
        py.setStdout({ batched: s => buf.push(s) }); py.setStderr({ batched: s => buf.push(s) });
        out.textContent = "Running...";
        let fn = null, names = null;
        try {
          await py.loadPackagesFromImports(ta.value + "\n" + (withCheck ? (c.checkSetup || "") + "\n" + c.checks.join("\n") : ""), { messageCallback: () => {}, errorCallback: m => buf.push(m) });
          py.runPython(HARNESS, { globals: hns });
          fn = hns.get("__lab_run"); names = py.toPy(answerNames(c));
          const r = JSON.parse(fn(ta.value, withCheck ? JSON.stringify({ setup: c.checkSetup || "", steps: c.checks }) : "", ns, names));
          r.text = buf.join("\n");
          return r;
        } catch (e) {
          return { stage: "user", type: "Error", msg: String(e.message || e).split("\n").slice(-3).join("\n"), text: buf.join("\n") };
        } finally { [fn, names, ns, hns].forEach(x => { if (x && x.destroy) x.destroy(); }); }
      };
      // The Help card lists every instruction step. After Submit each step shows ✓ correct / ✗ not yet with the reason.
      // Hints live only here: up to 5 per step (c.stepHints), or one exercise hint (c.hint). The first hint costs 30 XP once.
      const useHint = () => {
        if (get("ch:" + c.id)) return;
        set("ch:" + c.id, 1);
        const xpEl = body.querySelector(".dc-xp"); if (xpEl && get(k) == null) xpEl.textContent = (get("cs:" + c.id) ? 0 : 70) + " XP";
      };
      const stepRows = st => `<ol class="dc-steps">${c.steps.map((txt, n) => {
          const x = st && st[n], cls = x ? (x.ok ? "ok" : "bad") : "todo";
          const hint = c.stepHints && c.stepHints[n] && !(x && x.ok) ? `<div class="dc-rhint"></div><button class="inline-link" type="button" data-rhint="${n}"></button>` : "";
          return `<li class="${cls}"><span class="dc-mark" aria-hidden="true">${x ? (x.ok ? "✓" : "✗") : n + 1}</span><div><b>Step ${n + 1}</b> ${x ? (x.ok ? `<span class="dc-st-ok">correct</span>` : `<span class="dc-st-bad">not yet</span>`) : ""}<div class="dc-st-text">${txt}</div>${x && !x.ok ? `<div class="dc-st-msg">${opts.esc(x.msg)}</div>` : ""}${hint}</div></li>`;
        }).join("")}</ol>` + (!c.stepHints && !(st && st.every(x => x.ok)) ? `<div class="dc-ghint"><div class="dc-rhint"></div><button class="inline-link" type="button" data-rhint="-1"></button></div>` : "");
      const wireHints = () => {
        why.querySelectorAll("[data-rhint]").forEach(b => {
          const n = +b.dataset.rhint, box = b.previousElementSibling;
          const list = n >= 0 && c.stepHints && c.stepHints[n], key = "chs:" + c.id + ":" + n;
          const hideKey = "chx:" + c.id + ":" + n;   // the learner can fold away hints already opened
          const tg = document.createElement("div"); tg.className = "dc-hint-tg"; b.after(tg);
          b._paint = () => {
            const cost = !get("ch:" + c.id) && get(k) == null && !get("cs:" + c.id) ? " (−30 XP)" : "";
            const items = list ? list.slice(0, Math.min(get(key, 0), list.length)).map((h, j) => `<b>Hint ${j + 1}/${list.length}:</b> ${h}`)
                               : get("ch:" + c.id) ? [`<b>Hint:</b> ${c.hint}`] : [];
            const folded = !!get(hideKey) && items.length > 0;
            box.innerHTML = folded ? "" : items.map(h => `<p class="dc-shint-item">${h}</p>`).join("");
            tg.innerHTML = items.length ? `<button class="inline-link dc-hint-toggle" type="button">${folded ? "Show hints" : "Hide hints"}</button>` : "";
            const t = tg.querySelector(".dc-hint-toggle");
            if (t) t.onclick = () => { set(hideKey, folded ? 0 : 1); b._paint(); };
            if (list) {
              b.hidden = items.length >= list.length;
              b.textContent = items.length ? `Another hint (${items.length + 1}/${list.length})` : `Hint for step ${n + 1}${cost}`;
            } else {
              b.hidden = items.length > 0; b.textContent = `Show a hint${cost}`;
            }
          };
          b.onclick = () => {
            set(hideKey, 0);
            if (list) set(key, Math.min(get(key, 0) + 1, list.length));
            useHint();
            why.querySelectorAll("[data-rhint]").forEach(o => o._paint && o._paint());
          };
          b._paint();
        });
      };
      let shownR = null, shownStale = false;
      ta.addEventListener("input", () => {
        if (shownR && !shownStale) { showHelp(shownR, true, true); out.classList.remove("ok"); }
      });
      const showHelp = (r, quiet, stale) => {
        if (r && r.stage === "ok" && !r.steps) r = null;   // a clean Run: just show the hints
        shownR = r; shownStale = !!stale;
        let head, mean, check, extra = "";
        why.classList.toggle("good", !!r && r.stage === "ok");
        why.classList.toggle("idle", !r);
        if (!r) {
          head = "Hints";
          mean = null; check = null;
          extra = `<p class="dc-st-cap">${c.stepHints ? "Stuck on a step? Open a hint for it, up to 5 per step, from a small nudge to the full line. The first hint costs 30 XP, once." : "Stuck? Open the hint. It costs 30 XP, once."} Press Submit to check every step.</p>` + stepRows(null);
        } else if (r.stage === "ok") {
          head = "All steps are correct";
          mean = null; check = null;
          extra = stepRows(r.steps) + `<p class="dc-st-done">${c.done}</p><button class="btn small" type="button" data-why-next>${i < CODE.length - 1 ? "Next exercise →" : endLabel + " →"}</button>`;
        } else if (r.stage === "check" && r.steps) {
          const n = r.steps.filter(x => x.ok).length;
          head = `${n} of ${r.steps.length} steps correct`;
          mean = null;
          check = "Fix the steps marked ✗. A value of None means you have not replaced it yet.";
          extra = stepRows(r.steps) + ((r.vals || []).length ? `<p class="dc-st-cap">Your values</p><table class="dc-vals"><tr><th>variable</th><th>your value</th><th>type</th></tr>${r.vals.map(v => `<tr><td><code>${opts.esc(v.name)}</code></td><td><code>${opts.esc(v.repr)}</code></td><td>${opts.esc(v.type)}${v.size ? ` · ${opts.esc(v.size)}` : ""}</td></tr>`).join("")}</table>` : "");
        } else if (r.stage === "check") {
          head = "Your code ran, but the result is not what the exercise asks for";
          mean = "The check found a problem with the values your code created:";
          check = "Compare each variable with its step in the instructions above. A value of None means you have not replaced it yet.";
          extra = `<p class="dc-why-msg">${opts.esc(r.msg)}</p>` + ((r.vals || []).length ? `<table class="dc-vals"><tr><th>variable</th><th>your value</th><th>type</th></tr>${r.vals.map(v => `<tr><td><code>${opts.esc(v.name)}</code></td><td><code>${opts.esc(v.repr)}</code></td><td>${opts.esc(v.type)}${v.size ? ` · ${opts.esc(v.size)}` : ""}</td></tr>`).join("")}</table>` : "") + `<p class="dc-st-cap">Hints</p>` + stepRows(null);
        } else {
          const he = window.ERR_HELP ? window.ERR_HELP.get(r.type) : ["The code stopped because of an error.", "Read the error message and the marked line."];
          head = `${opts.esc(r.type)}${r.line ? ` on line ${Number(r.line) || ""}` : ""}`;
          mean = he[0]; check = he[1];
          extra = (r.src ? `<p class="dc-why-src"><span>line ${Number(r.line) || ""}</span><code>${opts.esc(r.src)}</code></p>` : "") + `<p class="dc-why-msg">${opts.esc(r.msg)}</p>` +
            (r.steps ? `<p class="dc-st-cap">Step results: ${r.steps.filter(x => x.ok).length} of ${r.steps.length} correct (the rest of your code still ran after the error).</p>${stepRows(r.steps)}` :
             r.submit ? `<p class="dc-st-cap">The steps were not checked, because the code stopped at this error.</p>` : "");
          check = he[1];
          if (!stale) markLine(r.line);
        }
        why.innerHTML = `
          <div class="dc-why-bar"><span>Help</span></div>
          <div class="dc-why-main">
          ${stale && r ? `<p class="dc-st-cap">This is the result from your last ${r.submit ? "Submit" : "Run"}. You changed the code since then.</p>` : ""}
          <p class="dc-why-head">${head}</p>
          ${mean ? `<p><b>What it means:</b> ${mean}</p>` : ""}${extra}
          ${check ? `<p><b>What to check:</b> ${check}</p>` : ""}
          ${r && r.stage === "user" && !r.steps ? `<p class="dc-st-cap">Hints</p>${stepRows(null)}` : ""}
          </div>`;
        why.hidden = false; why.scrollTop = 0;
        wireHints();
        const wn = why.querySelector("[data-why-next]"); if (wn) wn.onclick = () => body.querySelector("[data-next]").click();
        if (quiet) return;
        if (window.innerWidth <= 860) why.scrollIntoView({ block: "nearest", behavior: "smooth" });
        else {
          // Desktop: the help is a separate card under the exercise box; bring it into view.
          why.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      };
      body.querySelector("[data-run]").onclick = async () => {
        const id = ++runId, codeAt = ta.value; wasReset = false;
        const r = await runPy(false);
        if (my !== gen || id !== runId) { if (my === gen && wasReset) { out.className = "dc-out"; out.textContent = "Code reset."; showHelp(null, true); } return; }
        out.className = "dc-out" + (r.stage === "ok" ? "" : " err");
        out.textContent = r.stage === "ok" ? (r.text.trim() || "(The code ran and printed nothing.)") : (r.text.trim() ? r.text.trim() + "\n\n" : "") + "✗ " + r.msg;
        showHelp(r, r.stage === "ok");
        if (r.stage !== "ok") remember(r, codeAt);
        paintLevels();
      };
      let attempt = String(Date.now()), fails = 0;
      body.querySelector("[data-submit]").onclick = async () => {
        const id = ++runId, codeAt = ta.value; wasReset = false;
        const r = await runPy(true);
        if (my !== gen || id !== runId) { if (my === gen && wasReset) { out.className = "dc-out"; out.textContent = "Code reset."; showHelp(null, true); } return; }
        r.submit = true;
        countSubmit(r.stage === "ok");
        showHelp(r);
        if (r.stage === "ok") {
          if (get(k) == null) set(k, get("cs:" + c.id) ? 0 : get("ch:" + c.id) ? 70 : 100);
          record("c:" + c.id, "code", get("cs:" + c.id) ? 0 : fails === 0 ? 1 : fails === 1 ? 0.5 : 0.25, attempt, c.mods);
          out.className = "dc-out ok";
          out.textContent = (r.text.trim() ? r.text.trim() + "\n\n" : "") + "✓ All checks passed. +" + get(k) + " XP";
          body.querySelector(".dc-done").hidden = false;
          body.querySelector("[data-next]").hidden = false;
          const xpEl = body.querySelector(".dc-xp"); if (xpEl) xpEl.textContent = get(k) + " XP earned";
        } else {
          fails++;
          record("c:" + c.id, "code", 0, attempt, c.mods);
          out.className = "dc-out err";
          const passed = r.steps ? "\n" + r.steps.map((x, n) => (x.ok ? "✓" : "✗") + " Step " + (n + 1)).join("   ") + `   (${r.steps.filter(x => x.ok).length} of ${r.steps.length} correct)` : "";
          out.textContent = (r.text.trim() ? r.text.trim() + "\n\n" : "") + (r.stage === "check" ? "✗ Incorrect submission: " + r.msg : "✗ Your code raised an error" + (r.line ? " on line " + r.line : "") + ":\n" + r.msg) + passed + (fails >= 2 && !get("ch:" + c.id) ? "\n\nStuck? Open a hint in the Help card below." : "");
        }
        remember(r, codeAt);
        paintLevels();
      };
      // Saved per exercise (in this browser): the last result, console text and the code it was for.
      function remember(r, codeAt) { const { text, ...keep } = r; set("cr:" + c.id, { r: keep, out: out.textContent, cls: out.className, code: codeAt }); }
      const last = get("cr:" + c.id);
      if (last && last.r) {
        out.className = last.cls || "dc-out"; out.textContent = last.out || "";
        const stale = last.code !== ta.value;
        showHelp(last.r, true, stale);
        if (stale) clearMark();
      } else showHelp(null, true);
      body.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { i = +b.dataset.go; set("cpos", i); draw(); });
      const pv = body.querySelector("[data-prev]"); if (pv) pv.onclick = () => { i--; set("cpos", i); draw(); };
      body.querySelector("[data-next]").onclick = () => {
        if (i < CODE.length - 1) { i++; set("cpos", i); draw(); window.scrollTo(0, 0); }
        else if (opts.onEnd) opts.onEnd();
        else location.hash = `#/lab/${TOPIC}/practice`;
      };
    };
    draw();
  }

  // Only the Code area, for any list of exercises (used by "Tasks for me").
  function renderCode(el, opts) {
    TOPIC = opts.topic || "custom"; MOD = opts.module || "python"; P = opts.prefix || "custom.";
    CODE = opts.CODE; EXPLORE = []; PROBLEMS = [];
    refreshTabs = opts.onChange || (() => {});
    code(el, opts);
  }

  // ---------- Practice ----------
  function practice(body, opts) {
    let lvl = get("plvl", "All");
    const cats = [...new Set(PROBLEMS.map(p => p.cat).filter(Boolean))];
    let cat = cats.includes(get("pcat")) ? get("pcat") : "All";
    const draw = () => {
      const inCat = p => cat === "All" || p.cat === cat;
      const list = PROBLEMS.filter(p => inCat(p) && (lvl === "All" || p.lvl === lvl));
      const count = l => PROBLEMS.filter(p => inCat(p) && p.lvl === l).length, solved = l => PROBLEMS.filter(p => inCat(p) && p.lvl === l && get("p:" + p.id)).length;
      const catDone = c => PROBLEMS.filter(p => p.cat === c && get("p:" + p.id)).length, catAll = c => PROBLEMS.filter(p => p.cat === c).length;
      body.innerHTML = `
        ${cats.length ? `<label class="pb-cat"><span>Topic</span><select data-cat aria-label="Topic">
          <option value="All">All ${cats.length} topics (${PROBLEMS.length} problems)</option>
          ${cats.map(c => `<option value="${opts.esc(c)}" ${c === cat ? "selected" : ""}>${opts.esc(c)} (${catDone(c)}/${catAll(c)})</option>`).join("")}</select></label>` : ""}
        <div class="pb-filter" role="group" aria-label="Difficulty">${["All", "Easy", "Medium", "Hard"].map(l => `<button class="${l === lvl ? "on" : ""} lv-${l.toLowerCase()}" data-l="${l}" aria-pressed="${l === lvl}">${l}${l === "All" ? "" : ` <span>${solved(l)}/${count(l)}</span>`}</button>`).join("")}</div>
        <ul class="pb-list">${list.map(p => `
          <li class="pb-item${get("p:" + p.id) ? " solved" : ""}" data-id="${p.id}">
            <details>
              <summary><span class="pb-tag lv-${p.lvl.toLowerCase()}">${p.lvl}</span><b>${p.title}</b>${p.cat && cat === "All" ? `<span class="pb-cat-tag">${opts.esc(p.cat)}</span>` : ""}<span class="pb-lv" data-pk="p:${p.id}"></span><span class="pb-state">${get("p:" + p.id) ? "Solved ✓" : "Solve"}</span></summary>
              <div class="pb-body">
                <p class="dc-tally p-tally corner" aria-live="polite">${qhtml("p:" + p.id)}</p>
                <p class="lab-q">${p.q}</p>
                ${p.type === "choice" ? `<div class="lab-opts">${p.options.map((o, k) => `<button class="g-opt" data-o="${k}">${o}</button>`).join("")}</div>`
                : `<div class="lab-num"><input type="text" inputmode="decimal" aria-label="Your answer"><button class="btn" data-check>Check</button></div>`}
                <div class="lab-fb" aria-live="polite"></div>
                <button class="inline-link" data-show>Show the solution</button>
                <div class="pb-sol" hidden>${p.sol}${p.code ? `<p class="pb-try">Try it yourself:</p><pre><code>${opts.esc(p.code)}</code></pre>` : ""}</div>
              </div>
            </details>
          </li>`).join("")}</ul>`;
      body.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { lvl = b.dataset.l; set("plvl", lvl); draw(); });
      const cs = body.querySelector("[data-cat]"); if (cs) cs.onchange = () => { cat = cs.value; set("pcat", cat); draw(); };
      body.querySelectorAll(".pb-item").forEach(li => {
        const p = PROBLEMS.find(x => x.id === li.dataset.id), fb = li.querySelector(".lab-fb"), sol = li.querySelector(".pb-sol");
        const attempt = String(Date.now()); let tries = 0, shown = false;
        const pk = "p:" + p.id;
        const repaint = () => {
          const el = li.querySelector(".p-tally"); if (el) el.innerHTML = qhtml(pk);
          const chip = li.querySelector(".pb-lv"), lv = window.STATS && window.STATS.qlevel ? window.STATS.qlevel(qkey(pk)) : null;
          if (chip) { chip.textContent = lv == null ? "" : lv + "/10"; chip.style.setProperty("--lc", lv == null ? "transparent" : window.STATS.levelColor(lv)); chip.hidden = lv == null; chip.title = lv == null ? "" : "Knowledge level " + lv + "/10"; }
        };
        repaint();
        const openSol = () => { if (!sol.hidden) return; sol.hidden = false; opts.typeset(sol); if (window.NOTEBOOK) window.NOTEBOOK.enhanceCodeBlocks(sol, {}); };
        const win = () => {
          qtally(pk, true); repaint();
          fb.className = "lab-fb ok"; fb.innerHTML = "<b>Correct!</b>";
          if (!shown) { set("p:" + p.id, 1); record("p:" + p.id, "concept", tries === 0 ? 1 : tries === 1 ? 0.5 : 0.25, attempt); }
          li.classList.add("solved"); li.querySelector(".pb-state").textContent = "Solved ✓"; openSol();
        };
        const lose = () => { qtally(pk, false); repaint(); fb.className = "lab-fb bad"; fb.innerHTML = "<b>Not quite.</b> Try again, or open the solution."; record("p:" + p.id, "concept", 0, attempt); tries++; };
        li.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { li.querySelectorAll("[data-o]").forEach(x => x.classList.remove("wrong")); if (+b.dataset.o === p.answer) { b.classList.add("right"); win(); } else { b.classList.add("wrong"); lose(); } });
        const chk = li.querySelector("[data-check]");
        if (chk) {
          chk.onclick = () => { const v = parseNum(li.querySelector("input").value, p.answer); if (isNaN(v)) { fb.className = "lab-fb"; fb.textContent = "Type a number first."; return; } Math.abs(v - p.answer) <= (p.tol || 1e-9) ? win() : lose(); };
          li.querySelector("input").addEventListener("keydown", e => { if (e.key === "Enter") chk.click(); });
        }
        li.querySelector("[data-show]").onclick = () => { if (!get("p:" + p.id) && !shown) record("p:" + p.id, "concept", 0, attempt); shown = true; if (!get("p:" + p.id) && window.STATS && window.STATS.tallyShown) { window.STATS.tallyShown(qkey(pk)); repaint(); } openSol(); };
        li.querySelector("details").addEventListener("toggle", e => { if (e.target.open) opts.typeset(li); });
      });
    };
    draw();
  }

  // Other labs add themselves: LAB.register("algebra", { title, lead, crumb, module, prefix, EXPLORE, CODE, PROBLEMS }).
  const register = (id, t) => { TOPICS[id] = t; if (!window.LAB.topics.includes(id)) window.LAB.topics.push(id); };
  window.LAB = {
    render, register,
    topics: Object.keys(TOPICS),
    title: id => (TOPICS[id] || TOPICS.statistics).title,
    forModule: m => Object.keys(TOPICS).find(id => TOPICS[id].module === m && TOPICS[id].promo !== false),
    get data() { return { EXPLORE, CODE, PROBLEMS }; },
    dataOf: id => TOPICS[id] && { EXPLORE: TOPICS[id].EXPLORE, CODE: TOPICS[id].CODE, PROBLEMS: TOPICS[id].PROBLEMS },
    kit: { R, fmt, mean, slider, bind, svg },
    renderCode,
    solved: (prefix, id) => st[prefix + "c:" + id] != null,
    tally: (prefix, id) => st[prefix + "cn:" + id] || null,
    level: (prefix, c) => { const p = P; P = prefix; try { return levelOf(c); } finally { P = p; } },
    levelColor
  };
})();
