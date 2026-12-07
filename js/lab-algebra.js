// Algebra Lab: the 20 Algebra 1 skill areas (topic list from Varsity Tutors' Algebra 1 outline),
// practised three ways like the Statistics Lab. All exercises and problems are this site's own.
// Registers itself with the lab engine in js/lab.js.
(function () {
  "use strict";
  if (!window.LAB || !window.LAB.register) return;
  const { R, fmt, slider, bind, svg } = window.LAB.kit;

  // ---------- coordinate plane helpers ----------
  function plane({ x0, x1, y0, y1, w = 560, h = 300, pad = 28, step = 1, label = 2, ystep = step, ylabel = label }) {
    const X = x => pad + (x - x0) * (w - 2 * pad) / (x1 - x0);
    const Y = y => h - pad - (y - y0) * (h - 2 * pad) / (y1 - y0);
    let g = "";
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) g += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" class="grid"/>`;
    for (let y = Math.ceil(y0 / ystep) * ystep; y <= y1; y += ystep) g += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" class="grid"/>`;
    if (y0 <= 0 && y1 >= 0) g += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" class="ax"/>`;
    if (x0 <= 0 && x1 >= 0) g += `<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" class="ax"/>`;
    for (let x = Math.ceil(x0 / label) * label; x <= x1; x += label) if (x) g += `<text x="${X(x)}" y="${Math.min(h - 6, Y(Math.max(y0, 0)) + 14)}" class="tick">${x}</text>`;
    for (let y = Math.ceil(y0 / ylabel) * ylabel; y <= y1; y += ylabel) if (y) g += `<text x="${Math.max(14, X(Math.max(x0, 0)) - 6)}" y="${Y(y) + 4}" class="tick" text-anchor="end">${y}</text>`;
    return { X, Y, g, w, h, x0, x1, y0, y1 };
  }
  // Path of y = f(x), broken where it leaves the visible area.
  function curve(P, f, cls = "curve", n = 160) {
    let d = "", pen = false;
    for (let i = 0; i <= n; i++) {
      const x = P.x0 + (P.x1 - P.x0) * i / n, y = f(x);
      if (!isFinite(y) || y < P.y0 - 0.5 || y > P.y1 + 0.5) { pen = false; continue; }
      d += (pen ? "L" : "M") + P.X(x).toFixed(1) + " " + P.Y(y).toFixed(1) + " "; pen = true;
    }
    return `<path d="${d}" class="${cls}"/>`;
  }
  const pt = (P, x, y, cls = "dot", r = 5.5) => `<circle cx="${P.X(x)}" cy="${P.Y(y)}" r="${r}" class="${cls}"/>`;
  const sgn = (v, d = 1) => (v < 0 ? "− " + fmt(-v, d) : "+ " + fmt(v, d));

  // ======================================================================
  // EXPLORE: visual challenges
  // ======================================================================
  const EXPLORE = [
    {
      id: "line2pts", title: "A line through two points",
      text: R`<p>Every straight line can be written as $y = mx + b$: <b>m</b> is the slope (rise over run) and <b>b</b> is where the line crosses the y-axis. Move the sliders until the line passes through both <b class="c-good">green points</b>.</p>`,
      widget(el) {
        el.innerHTML = slider("m", "Slope m", -4, 4, 0.5, 0.5) + slider("b", "Intercept b", -6, 6, 0.5, 2) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = {};
        bind(el, v => {
          cur = v;
          const P = plane({ x0: -2, x1: 6, y0: -6, y1: 8 });
          const hit = (x, y) => Math.abs(v.m * x + v.b - y) < 1e-9;
          plot.innerHTML = svg(P.w, P.h, P.g + curve(P, x => v.m * x + v.b) +
            pt(P, 1, 1, hit(1, 1) ? "pt-ok" : "target", 7) + pt(P, 3, 5, hit(3, 5) ? "pt-ok" : "target", 7), "Coordinate plane with an adjustable line and two target points");
          read.innerHTML = `y = ${fmt(v.m, 1)}x ${sgn(v.b)} &nbsp; · &nbsp; targets (1, 1) and (3, 5)`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Make the line pass through (1, 1) and (3, 5).", check: v => v.m === 2 && v.b === -1, hint: v => v.m !== 2 ? "Start with the slope: from (1, 1) to (3, 5) the line rises 4 while it runs 2." : "The slope is right. Now slide the line up or down: at x = 1 it must give y = 1." },
      why: R`Slope = rise / run = (5 − 1) / (3 − 1) = 2. Then put one point into $y = 2x + b$: $1 = 2 \cdot 1 + b$, so $b = -1$. Two points always fix exactly one line.`
    },
    {
      id: "vertex", title: "Move the parabola",
      text: R`<p>The <b>vertex form</b> $y = a(x - h)^2 + k$ shows the turning point $(h, k)$ directly; <b>a</b> sets the width and whether it opens up or down. Place the parabola so it crosses the x-axis at the two <b class="c-good">green points</b> and turns at height −4.</p>`,
      widget(el) {
        el.innerHTML = slider("a", "a (width, direction)", -2, 2, 0.5, -1) + slider("h", "h (left / right)", -4, 6, 0.5, 0) + slider("k", "k (up / down)", -6, 6, 0.5, 2) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = {};
        bind(el, v => {
          cur = v;
          const P = plane({ x0: -3, x1: 8, y0: -7, y1: 7 });
          const f = x => v.a * (x - v.h) ** 2 + v.k, on = x => Math.abs(f(x)) < 1e-9;
          plot.innerHTML = svg(P.w, P.h, P.g + (v.a ? curve(P, f) : curve(P, () => v.k)) + pt(P, 1, 0, on(1) ? "pt-ok" : "target", 7) + pt(P, 5, 0, on(5) ? "pt-ok" : "target", 7) + pt(P, v.h, v.k, "dot hot", 5), "Parabola with adjustable vertex form");
          read.innerHTML = `y = ${fmt(v.a, 1)}(x ${sgn(-v.h)})² ${sgn(v.k)} &nbsp; · &nbsp; vertex (${fmt(v.h, 1)}, ${fmt(v.k, 1)})`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Make the parabola cross the x-axis at x = 1 and x = 5 with its lowest point at y = −4.", check: v => v.a === 1 && v.h === 3 && v.k === -4, hint: v => v.h !== 3 ? "The vertex sits halfway between the two zeros: halfway between 1 and 5." : v.k !== -4 ? "Set the height of the turning point to −4." : "Now pick a so that it opens upward and passes through (1, 0)." },
      why: R`The vertex is midway between the zeros, at $x = 3$. From $0 = a(1 - 3)^2 - 4$ we get $4a = 4$, so $a = 1$. Expanding $(x - 3)^2 - 4$ gives $x^2 - 6x + 5 = (x - 1)(x - 5)$: vertex form, standard form and factored form describe the same curve.`
    },
    {
      id: "linexp", title: "Steady growth or percent growth?",
      text: R`<p>Two savings plans. <b>Plan A</b> starts at 50 and adds 10 every day (linear: a constant <i>amount</i>). <b class="c-acc">Plan B</b> starts at only 5 but grows by 30% every day (exponential: a constant <i>percent</i>). Move the day slider.</p>`,
      widget(el) {
        el.innerHTML = slider("d", "Day", 0, 20, 1, 4) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        bind(el, v => {
          const A = t => 50 + 10 * t, B = t => 5 * 1.3 ** t, top = 1000, Y = y => 200 - Math.min(y, top) / top * 180, X = t => 30 + t * 25.5;
          let bars = "";
          for (let t = 0; t <= 20; t++) bars += `<rect x="${X(t)}" y="${Y(A(t))}" width="10" height="${200 - Y(A(t))}" class="bar${t <= v.d ? " on2" : ""}"/><rect x="${X(t) + 11}" y="${Y(B(t))}" width="10" height="${200 - Y(B(t))}" class="bar${t <= v.d ? " on" : ""}"/>`;
          plot.innerHTML = svg(560, 222, `<line x1="26" y1="200" x2="550" y2="200" class="ax"/>${bars}${[0, 5, 10, 15, 20].map(t => `<text x="${X(t) + 10}" y="216" class="tick">${t}</text>`).join("")}`, "Bars for a linear and an exponential plan over 20 days");
          read.innerHTML = `Day ${v.d}: Plan A = <b>${fmt(A(v.d), 0)}</b> &nbsp; Plan B = <b class="c-acc">${fmt(B(v.d), 1)}</b> ${B(v.d) > A(v.d) ? "· B is ahead" : "· A is ahead"}`;
        });
      },
      ask: { type: "num", q: "On which day is Plan B ahead of Plan A for the first time?", answer: 14, tooHigh: "Too late: Plan B is already ahead before that day.", tooLow: "Too early: on that day Plan A is still ahead." },
      why: R`Linear growth adds the same amount each step; exponential growth multiplies by the same factor (here 1.3). However small it starts, a quantity that keeps growing by a fixed percent eventually beats any linear one. On day 13: A = 180, B ≈ 151; on day 14: A = 190, B ≈ 197.`
    },
    {
      id: "system", title: "Where do the lines meet?",
      text: R`<p>A <b>system</b> of two linear equations asks for the point that lies on both lines. The first line is fixed: $y = 2x - 3$. The second is $y = -x + b$. Change <b>b</b> and watch the crossing point move.</p>`,
      widget(el) {
        el.innerHTML = slider("b", "b in y = −x + b", -4, 8, 1, 6) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = 0;
        bind(el, v => {
          cur = v.b;
          const P = plane({ x0: -2, x1: 6, y0: -6, y1: 8 }), x = (v.b + 3) / 3, y = 2 * x - 3;
          plot.innerHTML = svg(P.w, P.h, P.g + curve(P, t => 2 * t - 3) + curve(P, t => -t + v.b, "curve2") + pt(P, x, y, "dot hot", 6), "Two lines and their intersection point");
          read.innerHTML = `The lines meet at (<b>${fmt(x, 2)}</b>, <b>${fmt(y, 2)}</b>)`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Choose b so that the lines meet at x = 2.", check: b => b === 3, hint: b => b > 3 ? "The crossing point is too far right: lower b." : "The crossing point is too far left: raise b." },
      why: R`At $x = 2$ the first line gives $y = 2 \cdot 2 - 3 = 1$, so the crossing point is $(2, 1)$. It must also lie on the second line: $1 = -2 + b$, so $b = 3$. Solving a system means finding the one point that satisfies both equations at once.`
    },
    {
      id: "inequality", title: "Which side is the solution?",
      text: R`<p>The dashed line is $y = -\tfrac12 x + 2$. Move the point and see whether it satisfies the inequality $y < -\tfrac12 x + 2$ (<b class="c-good">green</b> = yes, <b class="c-bad">red</b> = no).</p>`,
      widget(el) {
        el.innerHTML = slider("px", "Point x", -4, 6, 1, 4) + slider("py", "Point y", -4, 6, 1, 3) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        bind(el, v => {
          const P = plane({ x0: -4, x1: 6, y0: -4, y1: 6 }), f = x => -0.5 * x + 2, ok = v.py < f(v.px);
          const shade = `<polygon points="${P.X(-4)},${P.Y(f(-4))} ${P.X(6)},${P.Y(f(6))} ${P.X(6)},${P.Y(-4)} ${P.X(-4)},${P.Y(-4)}" class="shade"/>`;
          plot.innerHTML = svg(P.w, P.h, P.g + shade + curve(P, f, "curve dash") + pt(P, v.px, v.py, ok ? "pt-ok" : "dot hot", 7), "Half-plane of a linear inequality and a movable point");
          read.innerHTML = `Point (${v.px}, ${v.py}): ${v.py} &lt; ${fmt(f(v.px), 1)}? <b class="${ok ? "c-good" : "c-bad"}">${ok ? "yes, it is a solution" : "no"}</b>`;
        });
      },
      ask: { type: "choice", q: "Why is the boundary line drawn dashed?", options: ["Points on the line are not solutions, because the sign is < and not ≤", "Dashed lines are always used for inequalities", "Because the slope is negative"], answer: 0 },
      why: R`A point on the line gives $y = -\tfrac12 x + 2$ exactly, which is not <i>less than</i>. With $\le$ the line would be solid. The shaded side is found with a test point: $(0, 0)$ gives $0 < 2$, true, so the side containing the origin is shaded.`
    },
    {
      id: "avgrate", title: "Average rate of change",
      text: R`<p>For $f(x) = x^2$, the <b>average rate of change</b> from $x = a$ to $x = b$ is the slope of the secant line: $\dfrac{f(b) - f(a)}{b - a}$. Move a and b.</p>`,
      widget(el) {
        el.innerHTML = slider("a", "a", 0, 6, 1, 0) + slider("b", "b", 0, 6, 1, 2) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = {};
        bind(el, v => {
          cur = v;
          const P = plane({ x0: -1, x1: 7, y0: -2, y1: 38, ystep: 5, ylabel: 10 }), f = x => x * x;
          const sec = v.a !== v.b ? (f(v.b) - f(v.a)) / (v.b - v.a) : null;
          plot.innerHTML = svg(P.w, P.h, P.g + curve(P, f) + (sec !== null ? curve(P, x => f(v.a) + sec * (x - v.a), "curve2") : "") + pt(P, v.a, f(v.a), "dot hot") + pt(P, v.b, f(v.b), "dot hot"), "Parabola with a secant line");
          read.innerHTML = sec === null ? "Pick two different values." : `(f(${v.b}) − f(${v.a})) / (${v.b} − ${v.a}) = (${f(v.b)} − ${f(v.a)}) / ${v.b - v.a} = <b class="c-acc">${fmt(sec, 2)}</b>`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Find two different values a and b with an average rate of change of exactly 6.", check: v => v.a !== v.b && (v.b * v.b - v.a * v.a) / (v.b - v.a) === 6, hint: v => v.a === v.b ? "a and b must be different." : "For x², the average rate from a to b works out to a + b. Which pairs add up to 6?" },
      why: R`$\dfrac{b^2 - a^2}{b - a} = \dfrac{(b - a)(b + a)}{b - a} = a + b$. So any pair with $a + b = 6$ works: 0 and 6, 1 and 5, 2 and 4. Unlike a line, a curve has a different average rate on every interval.`
    },
    {
      id: "discriminant", title: "How many real solutions?",
      text: R`<p>The parabola $y = x^2 + 4x + c$ is shifted up and down by <b>c</b>. Its <b>x-intercepts</b> are the real solutions of $x^2 + 4x + c = 0$. The <b>discriminant</b> $b^2 - 4ac = 16 - 4c$ predicts how many there are.</p>`,
      widget(el) {
        el.innerHTML = slider("c", "c", -2, 8, 1, 1) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = 0;
        bind(el, v => {
          cur = v.c;
          const P = plane({ x0: -6, x1: 2, y0: -6, y1: 8 }), D = 16 - 4 * v.c;
          const zs = D > 0 ? [(-4 - Math.sqrt(D)) / 2, (-4 + Math.sqrt(D)) / 2] : D === 0 ? [-2] : [];
          plot.innerHTML = svg(P.w, P.h, P.g + curve(P, x => x * x + 4 * x + v.c) + zs.map(z => pt(P, z, 0, "pt-ok", 6)).join(""), "Parabola shifted by c with its x-intercepts");
          read.innerHTML = `discriminant = 16 − 4·${v.c} = <b class="c-acc">${D}</b> → ${zs.length === 2 ? "two real solutions" : zs.length === 1 ? "exactly one real solution" : "no real solutions (two complex ones)"}`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Choose c so that the equation has exactly one real solution.", check: c => c === 4, hint: c => c < 4 ? "Two crossings: raise the parabola until it only touches the x-axis." : "No crossings: lower the parabola until it just touches the x-axis." },
      why: R`One solution means the discriminant is 0: $16 - 4c = 0$, so $c = 4$, and $x^2 + 4x + 4 = (x + 2)^2$. For $c > 4$ the discriminant is negative: there are no x-intercepts, and the solutions are complex numbers such as $-2 \pm i$ when $c = 5$.`
    },
    {
      id: "sequences", title: "Adding or multiplying?",
      text: R`<p>Grey bars: the <b>arithmetic</b> sequence 2, 5, 8, 11, … (add 3 each time). Blue bars: a <b class="c-acc">geometric</b> sequence that starts at 2 and multiplies by <b>r</b> each time.</p>`,
      widget(el) {
        el.innerHTML = slider("r", "Ratio r", 1, 2, 0.1, 1.2) + `<div class="lab-plot"></div><p class="lab-read"></p>`;
        const plot = el.querySelector(".lab-plot"), read = el.querySelector(".lab-read");
        let cur = 1.2;
        bind(el, v => {
          const r = Math.round(v.r * 10) / 10; cur = r;
          const A = n => 2 + 3 * (n - 1), G = n => 2 * r ** (n - 1), top = 60, Y = y => 190 - Math.min(y, top) / top * 170, X = n => 40 + (n - 1) * 64;
          let bars = "";
          for (let n = 1; n <= 8; n++) bars += `<rect x="${X(n)}" y="${Y(A(n))}" width="24" height="${190 - Y(A(n))}" class="bar"/><rect x="${X(n) + 26}" y="${Y(G(n))}" width="24" height="${190 - Y(G(n))}" class="bar on"/><text x="${X(n) + 25}" y="206" class="tick">${n}</text>`;
          plot.innerHTML = svg(560, 214, `<line x1="34" y1="190" x2="550" y2="190" class="ax"/>${bars}`, "Arithmetic and geometric sequences, 8 terms each");
          read.innerHTML = `8th terms: arithmetic = <b>${A(8)}</b> &nbsp; geometric = 2 · ${r}<sup>7</sup> = <b class="c-acc">${fmt(G(8), 2)}</b>`;
        });
        return () => cur;
      },
      ask: { type: "goal", q: "Find the smallest ratio r (in steps of 0.1) for which the geometric 8th term beats the arithmetic 8th term.", check: r => r === 1.5, hint: r => 2 * r ** 7 <= 23 ? "The geometric 8th term is still not bigger than 23: increase r." : "That works, but a smaller ratio also does." },
      why: R`The arithmetic 8th term is $2 + 7 \cdot 3 = 23$. The geometric one is $2r^7$: with $r = 1.4$ it is about 21.1, with $r = 1.5$ about 34.2. Arithmetic sequences are linear functions of $n$; geometric sequences are exponential functions of $n$.`
    }
  ];

  // ======================================================================
  // CODE: split-screen exercises (plain Python + NumPy, run in the browser and in Jupyter)
  // ======================================================================
  const CODE = [
    {
      id: "gym", title: "Solve a linear equation and an inequality",
      context: "A gym charges a sign-up fee of $25 plus $15 per month. You have $130 to spend.",
      steps: ["Solve <code>fee + monthly * m = budget</code> for m and store it in <code>months</code>.", "Check your answer: compute the cost of that many months and store it in <code>total</code>.", "List every whole number of months from 0 to 20 that costs at most $200 and store the list in <code>affordable</code>."],
      hint: "Undo the operations in reverse order: subtract the fee, then divide by the monthly price.",
      stepHints: [
        ["Undo the operations in reverse order: first the fee, then the monthly price.",
         "Subtract the fee from both sides: <code>monthly * m = budget - fee</code>.",
         "Then divide both sides by <code>monthly</code>.",
         "Use parentheses so the subtraction happens first: <code>(budget - fee) / monthly</code>.",
         "<code>months = (budget - fee) / monthly</code>"],
        ["Put <code>months</code> back into the original expression.",
         "The cost of m months is <code>fee + monthly * m</code>.",
         "If step 1 is right, <code>total</code> equals the budget, 130.",
         "<code>total = fee + monthly * months</code>"],
        ["Try every whole number of months and keep the ones you can afford.",
         "<code>range(21)</code> gives 0, 1, …, 20.",
         "A list comprehension keeps items that pass a test: <code>[m for m in ... if ...]</code>.",
         "The test is <code>fee + monthly * m &lt;= 200</code>.",
         "<code>affordable = [m for m in range(21) if fee + monthly * m &lt;= 200]</code>"]
      ],
      starter: `budget = 130
fee, monthly = 25, 15

# Step 1: solve fee + monthly * m = budget for m
months = None
# Step 2: check: the cost of that many months
total = None
# Step 3: every whole number of months from 0 to 20 that costs at most 200
affordable = None

print("months:", months, " total:", total)
print("affordable:", affordable)`,
      solution: `budget = 130
fee, monthly = 25, 15

# Step 1: solve fee + monthly * m = budget for m
months = (budget - fee) / monthly
# Step 2: check: the cost of that many months
total = fee + monthly * months
# Step 3: every whole number of months from 0 to 20 that costs at most 200
affordable = [m for m in range(21) if fee + monthly * m <= 200]

print("months:", months, " total:", total)
print("affordable:", affordable)`,
      checkSetup: ``,
      checks: [
        `assert months is not None, "months is still None."
assert abs(months - 7) < 1e-9, "months should be (130 - 25) / 15 = 7."`,
        `assert total is not None, "total is still None."
assert abs(total - 130) < 1e-9, "total should be fee + monthly * months, which equals the budget."`,
        `assert affordable is not None, "affordable is still None."
assert list(affordable) == list(range(12)), "affordable should be the whole numbers 0 to 11: 25 + 15 * 11 = 190, but 25 + 15 * 12 = 205."`
      ],
      done: "7 months uses exactly the budget. The inequality 25 + 15m ≤ 200 gives m ≤ 11.67, so the whole-number solutions are 0 to 11: an inequality has a whole set of solutions, not one."
    },
    {
      id: "fnotation", title: "Function notation, domain and range",
      context: "f(x) = x² − 4x + 3, used only for the whole numbers from −1 to 5 (that is its domain).",
      steps: ["Define the function and store it in <code>f</code> (a <code>def</code> or a <code>lambda</code>).", "Evaluate f(−1) and store it in <code>f_minus1</code>.", "Make the list of outputs for x = −1, 0, …, 5 and store it in <code>ys</code>.", "Store the smallest and largest output (the range) in <code>y_min</code> and <code>y_max</code>."],
      hint: "<code>f = lambda x: x**2 - 4*x + 3</code>, then <code>range(-1, 6)</code> gives the domain.",
      stepHints: [
        ["A function turns an input x into an output. In Python, write it with <code>def</code> or <code>lambda</code>.",
         "<code>**</code> is the power operator: <code>x**2</code> means x².",
         "Write multiplication out: <code>4*x</code>, not <code>4x</code>.",
         "<code>f = lambda x: x**2 - 4*x + 3</code>"],
        ["f(−1) means: put −1 in place of x.",
         "Call the function: <code>f(-1)</code>.",
         "By hand: 1 + 4 + 3 = 8.",
         "<code>f_minus1 = f(-1)</code>"],
        ["The domain is the whole numbers from −1 to 5.",
         "<code>range(-1, 6)</code> stops before 6, so it gives −1 … 5.",
         "Apply f to each x with a list comprehension.",
         "<code>ys = [f(x) for x in range(-1, 6)]</code>"],
        ["The range is the set of outputs you got.",
         "<code>min()</code> and <code>max()</code> work on a list.",
         "<code>y_min = min(ys)</code> and <code>y_max = max(ys)</code>"]
      ],
      starter: `# Step 1: f(x) = x^2 - 4x + 3
f = None
# Step 2: f(-1)
f_minus1 = None
# Step 3: outputs for x = -1, 0, ..., 5
ys = None
# Step 4: smallest and largest output
y_min = None
y_max = None

print("f(-1) =", f_minus1)
print("outputs:", ys)
print("range from", y_min, "to", y_max)`,
      solution: `# Step 1: f(x) = x^2 - 4x + 3
f = lambda x: x**2 - 4*x + 3
# Step 2: f(-1)
f_minus1 = f(-1)
# Step 3: outputs for x = -1, 0, ..., 5
ys = [f(x) for x in range(-1, 6)]
# Step 4: smallest and largest output
y_min = min(ys)
y_max = max(ys)

print("f(-1) =", f_minus1)
print("outputs:", ys)
print("range from", y_min, "to", y_max)`,
      checkSetup: `_g = lambda x: x**2 - 4*x + 3`,
      checks: [
        `assert f is not None, "f is still None."
assert callable(f), "f should be a function: use def or lambda."
assert all(abs(f(x) - _g(x)) < 1e-9 for x in (-1, 0, 2, 5)), "f does not compute x**2 - 4*x + 3."`,
        `assert f_minus1 is not None, "f_minus1 is still None."
assert f_minus1 == 8, "f(-1) = (-1)**2 - 4*(-1) + 3 = 8."`,
        `assert ys is not None, "ys is still None."
assert list(ys) == [_g(x) for x in range(-1, 6)], "ys should be [f(x) for x in range(-1, 6)]: 7 outputs."`,
        `assert y_min is not None and y_max is not None, "y_min or y_max is still None."
assert y_min == -1 and y_max == 8, "The outputs go from -1 (at x = 2) to 8 (at x = -1)."`
      ],
      done: "On this domain the range is −1 to 8. The lowest output is at x = 2, the vertex of the parabola. Change the domain and the range changes too."
    },
    {
      id: "quadratic", title: "Solve a quadratic",
      context: "y = 2x² − 8x + 6, with a, b, c = 2, −8, 6.",
      steps: ["Compute the discriminant b² − 4ac and store it in <code>disc</code>.", "Use the quadratic formula to find both solutions; store them smallest first in the list <code>roots</code>.", "Find the vertex: <code>h = -b / (2a)</code> and k = y at h. Store them in <code>h</code> and <code>k</code>."],
      hint: "x = (−b ± √disc) / (2a). <code>disc ** 0.5</code> is the square root.",
      stepHints: [
        ["The discriminant is the part under the square root in the quadratic formula.",
         "Its formula is b² − 4ac.",
         "In Python: <code>b**2 - 4*a*c</code>.",
         "<code>disc = b**2 - 4*a*c</code> (it should be 16)"],
        ["The quadratic formula: x = (−b ± √disc) / (2a).",
         "<code>disc ** 0.5</code> is √disc.",
         "Compute the − version and the + version.",
         "Put them in a list; with a &gt; 0 the − version is the smaller one.",
         "<code>roots = [(-b - disc**0.5) / (2*a), (-b + disc**0.5) / (2*a)]</code>"],
        ["The vertex is halfway between the roots.",
         "<code>h = -b / (2*a)</code>",
         "k is the y-value at h: put h into the equation.",
         "<code>k = a*h**2 + b*h + c</code>"]
      ],
      starter: `a, b, c = 2, -8, 6

# Step 1: discriminant
disc = None
# Step 2: both solutions, smallest first
roots = None
# Step 3: vertex (h, k)
h = None
k = None

print("discriminant:", disc)
print("roots:", roots)
print("vertex:", (h, k))`,
      solution: `a, b, c = 2, -8, 6

# Step 1: discriminant
disc = b**2 - 4*a*c
# Step 2: both solutions, smallest first
roots = [(-b - disc**0.5) / (2*a), (-b + disc**0.5) / (2*a)]
# Step 3: vertex (h, k)
h = -b / (2*a)
k = a*h**2 + b*h + c

print("discriminant:", disc)
print("roots:", roots)
print("vertex:", (h, k))`,
      checkSetup: ``,
      checks: [
        `assert disc is not None, "disc is still None."
assert disc == 16, "disc should be (-8)**2 - 4*2*6 = 64 - 48 = 16."`,
        `assert roots is not None, "roots is still None."
_r = [float(x) for x in roots]
assert len(_r) == 2, "roots should hold two numbers."
assert abs(_r[0] - 1) < 1e-9 and abs(_r[1] - 3) < 1e-9, "roots should be [1.0, 3.0], smallest first."`,
        `assert h is not None and k is not None, "h or k is still None."
assert abs(h - 2) < 1e-9, "h should be -b / (2*a) = 8 / 4 = 2."
assert abs(k + 2) < 1e-9, "k should be the y-value at h: 2*4 - 16 + 6 = -2."`
      ],
      done: "The discriminant 16 is positive, so there are two real roots, 1 and 3. Factored: 2(x − 1)(x − 3). The vertex (2, −2) sits exactly halfway between them."
    },
    {
      id: "system", title: "Solve a system of equations",
      context: "2x + 3y = 12 and x − y = 1. In matrix form: A · [x, y] = b.",
      steps: ["Solve the system with <code>np.linalg.solve(A, b)</code> and store the result in <code>sol</code>.", "Store the two numbers in <code>x_val</code> and <code>y_val</code>.", "Check: compute <code>A @ sol</code> (it should give b back) and store it in <code>check</code>."],
      hint: "<code>np.linalg.solve(A, b)</code> returns an array [x, y].",
      stepHints: [
        ["NumPy can solve linear systems in one call.",
         "The function is <code>np.linalg.solve</code>.",
         "It takes the coefficient matrix first, then the right-hand side.",
         "<code>sol = np.linalg.solve(A, b)</code>"],
        ["<code>sol</code> is an array with two numbers.",
         "The first is x, the second is y: <code>sol[0]</code> and <code>sol[1]</code>.",
         "<code>x_val, y_val = sol</code> also works."],
        ["Put the solution back into the left-hand sides.",
         "<code>@</code> multiplies a matrix by a vector.",
         "<code>check = A @ sol</code> (it should be [12, 1])"]
      ],
      starter: `import numpy as np
A = np.array([[2, 3],
              [1, -1]])
b = np.array([12, 1])

# Step 1: solve A @ [x, y] = b
sol = None
# Step 2: x and y
x_val = None
y_val = None
# Step 3: put the solution back in
check = None

print("x =", x_val, " y =", y_val)
print("A @ sol =", check)`,
      solution: `import numpy as np
A = np.array([[2, 3],
              [1, -1]])
b = np.array([12, 1])

# Step 1: solve A @ [x, y] = b
sol = np.linalg.solve(A, b)
# Step 2: x and y
x_val = sol[0]
y_val = sol[1]
# Step 3: put the solution back in
check = A @ sol

print("x =", x_val, " y =", y_val)
print("A @ sol =", check)`,
      checkSetup: ``,
      checks: [
        `assert sol is not None, "sol is still None."
assert np.allclose(np.asarray(sol, dtype=float), [3, 2]), "sol should be np.linalg.solve(A, b), which is [3, 2]."`,
        `assert x_val is not None and y_val is not None, "x_val or y_val is still None."
assert abs(float(x_val) - 3) < 1e-9 and abs(float(y_val) - 2) < 1e-9, "x_val should be 3 and y_val 2 (sol[0] and sol[1])."`,
        `assert check is not None, "check is still None."
assert np.allclose(np.asarray(check, dtype=float), [12, 1]), "check should be A @ sol, which gives b back: [12, 1]."`
      ],
      done: "x = 3, y = 2. By hand: from x − y = 1, x = y + 1; then 2(y + 1) + 3y = 12 gives y = 2. Substitution, elimination and matrices all give the same point, where the two lines cross."
    },
    {
      id: "growth", title: "Constant change or constant percent?",
      context: "Plan A: start with $1000 and add $60 each year. Plan B: start with $1000 and grow 5% each year.",
      steps: ["Store the value of each plan after 10 years in <code>a10</code> and <code>b10</code>.", "Find the first whole year t in which Plan B is worth more than Plan A; store it in <code>first_year</code>.", "Store the year-to-year differences of Plan A for t = 0 … 4 in <code>diffs_a</code>, and the year-to-year ratios of Plan B in <code>ratios_b</code>."],
      hint: "A(t) = 1000 + 60t and B(t) = 1000 · 1.05^t.",
      stepHints: [
        ["Plan A is linear: it adds the same amount every year.",
         "A(t) = 1000 + 60t and B(t) = 1000 · 1.05ᵗ.",
         "In Python the power is <code>**</code>: <code>1.05 ** 10</code>.",
         "<code>a10 = 1000 + 60 * 10</code> and <code>b10 = 1000 * 1.05 ** 10</code>"],
        ["Try t = 1, 2, 3, … until Plan B is bigger.",
         "A <code>while</code> loop that adds 1 to t works, or <code>next(...)</code> with a generator.",
         "The test: <code>1000 * 1.05 ** t &gt; 1000 + 60 * t</code>.",
         "<code>first_year = next(t for t in range(1, 100) if 1000 * 1.05 ** t &gt; 1000 + 60 * t)</code>"],
        ["A difference is A(t + 1) − A(t); a ratio is B(t + 1) / B(t).",
         "Use a list comprehension over <code>range(5)</code>.",
         "<code>diffs_a = [(1000 + 60*(t+1)) - (1000 + 60*t) for t in range(5)]</code>",
         "<code>ratios_b = [(1000 * 1.05**(t+1)) / (1000 * 1.05**t) for t in range(5)]</code>"]
      ],
      starter: `# Step 1: value after 10 years
a10 = None
b10 = None
# Step 2: first whole year in which Plan B is worth more
first_year = None
# Step 3: differences of A and ratios of B for t = 0 ... 4
diffs_a = None
ratios_b = None

print("after 10 years:", a10, b10)
print("B overtakes A in year", first_year)
print(diffs_a, ratios_b)`,
      solution: `# Step 1: value after 10 years
a10 = 1000 + 60 * 10
b10 = 1000 * 1.05 ** 10
# Step 2: first whole year in which Plan B is worth more
first_year = next(t for t in range(1, 100) if 1000 * 1.05 ** t > 1000 + 60 * t)
# Step 3: differences of A and ratios of B for t = 0 ... 4
diffs_a = [(1000 + 60 * (t + 1)) - (1000 + 60 * t) for t in range(5)]
ratios_b = [(1000 * 1.05 ** (t + 1)) / (1000 * 1.05 ** t) for t in range(5)]

print("after 10 years:", a10, b10)
print("B overtakes A in year", first_year)
print(diffs_a, ratios_b)`,
      checkSetup: ``,
      checks: [
        `assert a10 is not None and b10 is not None, "a10 or b10 is still None."
assert abs(a10 - 1600) < 1e-9, "a10 should be 1000 + 60 * 10 = 1600."
assert abs(b10 - 1000 * 1.05 ** 10) < 1e-6, "b10 should be 1000 * 1.05 ** 10, about 1628.89."`,
        `assert first_year is not None, "first_year is still None."
assert first_year == 9, "Check t = 8 and t = 9: in year 8 Plan A is still ahead (1480 vs 1477.46)."`,
        `assert diffs_a is not None and ratios_b is not None, "diffs_a or ratios_b is still None."
assert len(diffs_a) == 5 and all(abs(d - 60) < 1e-9 for d in diffs_a), "Plan A should change by 60 every year: [60, 60, 60, 60, 60]."
assert len(ratios_b) == 5 and all(abs(q - 1.05) < 1e-9 for q in ratios_b), "Plan B should grow by the factor 1.05 every year."`
      ],
      done: "Linear functions have a constant difference (+60 a year); exponential functions have a constant ratio (×1.05 a year). Plan B overtakes Plan A in year 9 and then pulls away faster and faster."
    },
    {
      id: "sequences", title: "Arithmetic, geometric and recursive sequences",
      context: "Three number patterns, written as Python lists.",
      steps: ["The arithmetic sequence 7, 11, 15, …: store its first 10 terms in <code>arith</code>.", "The geometric sequence 3, 6, 12, …: store its first 8 terms in <code>geo</code>.", "Use the geometric series formula a₁(rⁿ − 1)/(r − 1) to store the sum of those 8 terms in <code>geo_sum</code>.", "The recursive sequence a₁ = 2, aₙ₊₁ = 3aₙ − 1: store its first 6 terms in <code>rec</code>."],
      hint: "Arithmetic: a₁ + (n − 1)d. Geometric: a₁ · rⁿ⁻¹.",
      stepHints: [
        ["An arithmetic sequence adds the same number d each time. Here d = 4.",
         "The explicit formula is aₙ = a₁ + (n − 1)d.",
         "Use n = 1 … 10: <code>range(1, 11)</code>.",
         "<code>arith = [7 + 4 * (n - 1) for n in range(1, 11)]</code>"],
        ["A geometric sequence multiplies by the same ratio r each time. Here r = 2.",
         "The explicit formula is aₙ = a₁ · rⁿ⁻¹.",
         "<code>geo = [3 * 2 ** (n - 1) for n in range(1, 9)]</code>"],
        ["The formula is a₁(rⁿ − 1)/(r − 1) with a₁ = 3, r = 2, n = 8.",
         "<code>geo_sum = 3 * (2 ** 8 - 1) / (2 - 1)</code>",
         "Check it against <code>sum(geo)</code>: both should be 765."],
        ["Recursive means: each term comes from the one before.",
         "Start with <code>rec = [2]</code>.",
         "Then repeat 5 times: <code>rec.append(3 * rec[-1] - 1)</code>.",
         "<code>rec[-1]</code> is the last term so far."]
      ],
      starter: `# Step 1: arithmetic sequence 7, 11, 15, ... (10 terms)
arith = None
# Step 2: geometric sequence 3, 6, 12, ... (8 terms)
geo = None
# Step 3: sum of the 8 terms with the formula a1 * (r**n - 1) / (r - 1)
geo_sum = None
# Step 4: recursive: a1 = 2, next = 3 * previous - 1 (6 terms)
rec = None

print(arith)
print(geo, geo_sum)
print(rec)`,
      solution: `# Step 1: arithmetic sequence 7, 11, 15, ... (10 terms)
arith = [7 + 4 * (n - 1) for n in range(1, 11)]
# Step 2: geometric sequence 3, 6, 12, ... (8 terms)
geo = [3 * 2 ** (n - 1) for n in range(1, 9)]
# Step 3: sum of the 8 terms with the formula a1 * (r**n - 1) / (r - 1)
geo_sum = 3 * (2 ** 8 - 1) / (2 - 1)
# Step 4: recursive: a1 = 2, next = 3 * previous - 1 (6 terms)
rec = [2]
for _ in range(5):
    rec.append(3 * rec[-1] - 1)

print(arith)
print(geo, geo_sum)
print(rec)`,
      checkSetup: ``,
      checks: [
        `assert arith is not None, "arith is still None."
assert list(arith) == [7 + 4 * k for k in range(10)], "arith should be 7, 11, 15, ..., 43 (10 terms)."`,
        `assert geo is not None, "geo is still None."
assert list(geo) == [3 * 2 ** k for k in range(8)], "geo should be 3, 6, 12, ..., 384 (8 terms)."`,
        `assert geo_sum is not None, "geo_sum is still None."
assert abs(geo_sum - 765) < 1e-9, "geo_sum should be 3 * (2**8 - 1) / (2 - 1) = 765."`,
        `assert rec is not None, "rec is still None."
assert list(rec) == [2, 5, 14, 41, 122, 365], "rec should be 2, 5, 14, 41, 122, 365."`
      ],
      done: "Arithmetic sequences are linear functions of n, geometric ones are exponential. The series formula gives 765 without adding the terms one by one, and a recursive rule builds each term from the last."
    },
    {
      id: "rate", title: "Average rate of change and units",
      context: "A ball is thrown upward. Its height in metres after t seconds is h(t) = −5t² + 20t + 2.",
      steps: ["Store the average rate of change of h from t = 0 to t = 2 in <code>rate_0_2</code>.", "Store the average rate of change from t = 1 to t = 3 in <code>rate_1_3</code>.", "A car drives at 72 km/h. Convert this to metres per second and store it in <code>speed_ms</code>."],
      hint: "Average rate = (h(b) − h(a)) / (b − a). 1 km = 1000 m and 1 h = 3600 s.",
      stepHints: [
        ["First write h as a Python function.",
         "<code>h = lambda t: -5*t**2 + 20*t + 2</code>",
         "Average rate from a to b: (h(b) − h(a)) / (b − a).",
         "<code>rate_0_2 = (h(2) - h(0)) / (2 - 0)</code> (the units are m/s)"],
        ["Same formula with a = 1 and b = 3.",
         "h(1) and h(3) are both 17, so what do you expect?",
         "<code>rate_1_3 = (h(3) - h(1)) / (3 - 1)</code>"],
        ["Change the units one at a time: km to m, then hours to seconds.",
         "Multiply by 1000 to get metres per hour.",
         "Divide by 3600 to get metres per second.",
         "<code>speed_ms = 72 * 1000 / 3600</code>"]
      ],
      starter: `# Step 1: average rate of change from t = 0 to t = 2
rate_0_2 = None
# Step 2: average rate of change from t = 1 to t = 3
rate_1_3 = None
# Step 3: 72 km/h in metres per second
speed_ms = None

print("0 to 2 s:", rate_0_2, "m/s")
print("1 to 3 s:", rate_1_3, "m/s")
print("72 km/h =", speed_ms, "m/s")`,
      solution: `h = lambda t: -5*t**2 + 20*t + 2

# Step 1: average rate of change from t = 0 to t = 2
rate_0_2 = (h(2) - h(0)) / (2 - 0)
# Step 2: average rate of change from t = 1 to t = 3
rate_1_3 = (h(3) - h(1)) / (3 - 1)
# Step 3: 72 km/h in metres per second
speed_ms = 72 * 1000 / 3600

print("0 to 2 s:", rate_0_2, "m/s")
print("1 to 3 s:", rate_1_3, "m/s")
print("72 km/h =", speed_ms, "m/s")`,
      checkSetup: ``,
      checks: [
        `assert rate_0_2 is not None, "rate_0_2 is still None."
assert abs(rate_0_2 - 10) < 1e-9, "rate_0_2 should be (h(2) - h(0)) / 2 = (22 - 2) / 2 = 10."`,
        `assert rate_1_3 is not None, "rate_1_3 is still None."
assert abs(rate_1_3) < 1e-9, "rate_1_3 should be (h(3) - h(1)) / 2 = (17 - 17) / 2 = 0."`,
        `assert speed_ms is not None, "speed_ms is still None."
assert abs(speed_ms - 20) < 1e-9, "72 km/h = 72 * 1000 m / 3600 s = 20 m/s."`
      ],
      done: "From 0 to 2 s the ball rises 10 m per second on average. From 1 to 3 s the average is 0: it goes up and comes back to the same height. Units come along with every rate: m/s, $/month, km/h."
    },
    {
      id: "polynomials", title: "Polynomials with NumPy",
      context: "NumPy stores a polynomial as its list of coefficients, highest power first: x² + x − 6 is [1, 1, −6].",
      steps: ["Multiply (x − 2)(x + 3) with <code>np.polymul</code> and store the coefficients in <code>prod</code>.", "Evaluate that product at x = 4 with <code>np.polyval</code>; store it in <code>value</code>.", "Find the zeros of x³ − 2x² − 5x + 6 with <code>np.roots</code>; store them sorted from smallest to largest in <code>zeros</code>."],
      hint: "x − 2 is [1, −2] and x + 3 is [1, 3].",
      stepHints: [
        ["Write each factor as a coefficient list: x − 2 is [1, −2].",
         "x + 3 is [1, 3].",
         "<code>np.polymul</code> multiplies two coefficient lists.",
         "<code>prod = np.polymul([1, -2], [1, 3])</code> (it should be [1, 1, −6])"],
        ["<code>np.polyval(coefficients, x)</code> evaluates a polynomial.",
         "By hand: 16 + 4 − 6.",
         "<code>value = np.polyval(prod, 4)</code>"],
        ["x³ − 2x² − 5x + 6 is [1, −2, −5, 6].",
         "<code>np.roots</code> returns the zeros (sometimes with a tiny imaginary part 0j).",
         "<code>.real</code> keeps the real part; <code>np.sort</code> sorts.",
         "<code>zeros = np.sort(np.roots([1, -2, -5, 6]).real)</code>"]
      ],
      starter: `import numpy as np

# Step 1: (x - 2)(x + 3) as coefficients
prod = None
# Step 2: the product at x = 4
value = None
# Step 3: zeros of x^3 - 2x^2 - 5x + 6, smallest first
zeros = None

print("product:", prod)
print("value at 4:", value)
print("zeros:", zeros)`,
      solution: `import numpy as np

# Step 1: (x - 2)(x + 3) as coefficients
prod = np.polymul([1, -2], [1, 3])
# Step 2: the product at x = 4
value = np.polyval(prod, 4)
# Step 3: zeros of x^3 - 2x^2 - 5x + 6, smallest first
zeros = np.sort(np.roots([1, -2, -5, 6]).real)

print("product:", prod)
print("value at 4:", value)
print("zeros:", zeros)`,
      checkSetup: ``,
      checks: [
        `assert prod is not None, "prod is still None."
assert list(np.asarray(prod, dtype=float)) == [1.0, 1.0, -6.0], "prod should be [1, 1, -6]: x^2 + x - 6."`,
        `assert value is not None, "value is still None."
assert abs(float(value) - 14) < 1e-9, "value should be 4**2 + 4 - 6 = 14."`,
        `assert zeros is not None, "zeros is still None."
_z = np.asarray(zeros)
assert _z.shape == (3,), "zeros should hold the three zeros."
assert np.allclose(np.real(_z), [-2, 1, 3]), "zeros should be [-2, 1, 3], smallest first."`
      ],
      done: "(x − 2)(x + 3) = x² + x − 6. The cubic factors as (x + 2)(x − 1)(x − 3), so its graph crosses the x-axis at −2, 1 and 3: each zero is a factor."
    },
    {
      id: "exponents", title: "Rational exponents and radicals",
      context: "A fractional exponent is a root: x^(1/n) is the n-th root of x, and x^(m/n) is (n-th root of x) to the power m.",
      steps: ["Compute 27^(2/3) and store it in <code>a</code>.", "Compute 16^(−3/4) and store it in <code>b</code>.", "Compute √2 · √18 with <code>math.sqrt</code> and store it in <code>prod_root</code>.", "√18 + √2 = k·√2. Find k by dividing by √2 and store it in <code>k</code>."],
      hint: "<code>27 ** (2/3)</code> needs the parentheses around 2/3.",
      stepHints: [
        ["27^(2/3) = (cube root of 27)², by hand 3² = 9.",
         "In Python: <code>27 ** (2/3)</code>, with brackets around the exponent.",
         "The computer may print 8.999999999999998: that is normal rounding."],
        ["A negative exponent means 1 divided by it.",
         "16^(3/4) = (fourth root of 16)³ = 2³ = 8.",
         "<code>b = 16 ** (-3/4)</code> (it should be 0.125)"],
        ["<code>import math</code> is already at the top.",
         "√2 · √18 = √36.",
         "<code>prod_root = math.sqrt(2) * math.sqrt(18)</code>"],
        ["√18 = √(9 · 2) = 3√2.",
         "So √18 + √2 = 3√2 + √2.",
         "<code>k = (math.sqrt(18) + math.sqrt(2)) / math.sqrt(2)</code>"]
      ],
      starter: `import math

# Step 1: 27^(2/3)
a = None
# Step 2: 16^(-3/4)
b = None
# Step 3: sqrt(2) * sqrt(18)
prod_root = None
# Step 4: sqrt(18) + sqrt(2) = k * sqrt(2)
k = None

print(a, b, prod_root, k)`,
      solution: `import math

# Step 1: 27^(2/3)
a = 27 ** (2/3)
# Step 2: 16^(-3/4)
b = 16 ** (-3/4)
# Step 3: sqrt(2) * sqrt(18)
prod_root = math.sqrt(2) * math.sqrt(18)
# Step 4: sqrt(18) + sqrt(2) = k * sqrt(2)
k = (math.sqrt(18) + math.sqrt(2)) / math.sqrt(2)

print(a, b, prod_root, k)`,
      checkSetup: ``,
      checks: [
        `assert a is not None, "a is still None."
assert abs(a - 9) < 1e-9, "27 ** (2/3) should be 9. Did you write 27 ** 2/3? That is (27**2)/3."`,
        `assert b is not None, "b is still None."
assert abs(b - 0.125) < 1e-12, "16 ** (-3/4) should be 1/8 = 0.125."`,
        `assert prod_root is not None, "prod_root is still None."
assert abs(prod_root - 6) < 1e-9, "sqrt(2) * sqrt(18) = sqrt(36) = 6."`,
        `assert k is not None, "k is still None."
assert abs(k - 4) < 1e-9, "sqrt(18) = 3 * sqrt(2), so the sum is 4 * sqrt(2) and k = 4."`
      ],
      done: "27^(2/3) = 9 and 16^(−3/4) = 1/8. √2 and √18 are irrational, but their product is the rational 6, while their sum 4√2 stays irrational."
    },
    {
      id: "compose", title: "Compose, invert and rearrange",
      context: "f(x) = 3x − 4 and g(x) = x² + 2.",
      steps: ["Compute f(g(3)) and store it in <code>fg3</code>.", "Compute g(f(3)) and store it in <code>gf3</code>.", "Write the inverse of f as a function <code>f_inv</code> (it undoes f).", "Rearrange F = 9/5·C + 32 for C and write it as a function <code>to_c</code> that turns Fahrenheit into Celsius."],
      hint: "f(g(3)) means: first g, then f. To invert y = 3x − 4, solve for x.",
      stepHints: [
        ["Write f and g as Python functions first.",
         "<code>f = lambda x: 3*x - 4</code> and <code>g = lambda x: x**2 + 2</code>",
         "f(g(3)): work from the inside out, g(3) = 11.",
         "<code>fg3 = f(g(3))</code>"],
        ["Now the other order: first f, then g.",
         "f(3) = 5, so g(f(3)) = g(5).",
         "<code>gf3 = g(f(3))</code>"],
        ["The inverse undoes f: if f(x) = y, then f_inv(y) = x.",
         "Solve y = 3x − 4 for x: add 4, then divide by 3.",
         "<code>f_inv = lambda y: (y + 4) / 3</code>"],
        ["Solve F = 9/5 · C + 32 for C.",
         "Subtract 32, then multiply by 5/9.",
         "<code>to_c = lambda F: (F - 32) * 5 / 9</code>"]
      ],
      starter: `f = lambda x: 3*x - 4
g = lambda x: x**2 + 2

# Step 1: f(g(3))
fg3 = None
# Step 2: g(f(3))
gf3 = None
# Step 3: the inverse of f
f_inv = None
# Step 4: Fahrenheit to Celsius (rearrange F = 9/5 * C + 32)
to_c = None

print(fg3, gf3)
print(f_inv(f(7)) if f_inv else None, to_c(212) if to_c else None)`,
      solution: `f = lambda x: 3*x - 4
g = lambda x: x**2 + 2

# Step 1: f(g(3))
fg3 = f(g(3))
# Step 2: g(f(3))
gf3 = g(f(3))
# Step 3: the inverse of f
f_inv = lambda y: (y + 4) / 3
# Step 4: Fahrenheit to Celsius (rearrange F = 9/5 * C + 32)
to_c = lambda F: (F - 32) * 5 / 9

print(fg3, gf3)
print(f_inv(f(7)) if f_inv else None, to_c(212) if to_c else None)`,
      checkSetup: ``,
      checks: [
        `assert fg3 is not None, "fg3 is still None."
assert fg3 == 29, "f(g(3)) = f(11) = 29."`,
        `assert gf3 is not None, "gf3 is still None."
assert gf3 == 27, "g(f(3)) = g(5) = 27. The order matters."`,
        `assert f_inv is not None, "f_inv is still None."
assert callable(f_inv), "f_inv should be a function."
assert all(abs(f_inv(3*x - 4) - x) < 1e-9 for x in (-2, 0, 5, 7)), "f_inv should undo f: f_inv(f(x)) == x. Try (y + 4) / 3."`,
        `assert to_c is not None, "to_c is still None."
assert callable(to_c), "to_c should be a function."
assert abs(to_c(212) - 100) < 1e-9 and abs(to_c(32)) < 1e-9, "to_c(212) should be 100 and to_c(32) should be 0."`
      ],
      done: "f(g(3)) = 29 but g(f(3)) = 27: composing in a different order gives a different function. The inverse and the rearranged formula are the same idea: solve the equation for the other variable."
    }
  ];

  // ======================================================================
  // PRACTICE: 20 topics × Easy / Medium / Hard
  // ======================================================================
  const C = {
    af: "Analyze Functions", cx: "Complex Numbers in Polynomials", cc: "Construct & Compare Functions",
    ce: "Create Equations & Relationships", ee: "Equivalent Expressions", es: "Expression Structure",
    fn: "Function Concepts & Notation", gr: "Graphing Equations & Inequalities", im: "Interpret Function Models",
    ic: "Interpret Functions in Context", mr: "Model Relationships with Functions", ov: "One-Variable Equations & Inequalities",
    po: "Polynomial Operations", qu: "Quantitative Reasoning & Units", ri: "Rational & Irrational Numbers",
    re: "Rational Exponents", rx: "Rational Expressions", rs: "Reasoning in Solving Equations",
    sy: "Systems of Equations", zf: "Zeros & Factors of Polynomials"
  };
  const PROBLEMS = [
    // Analyze Functions
    { id: "af1", cat: C.af, lvl: "Easy", title: "Lowest point of a parabola", q: R`What is the smallest value of $y = (x - 3)^2 + 2$?`, type: "num", answer: 2, sol: R`<p>A square is never negative, so $(x-3)^2 \ge 0$ and $y \ge 2$. The minimum 2 happens at $x = 3$: the vertex is $(3, 2)$.</p>` },
    { id: "af2", cat: C.af, lvl: "Medium", title: "y-intercept from factored form", q: R`What is the y-intercept of $f(x) = (x + 4)(x - 1)$?`, type: "num", answer: -4, sol: R`<p>The y-intercept is $f(0) = (0 + 4)(0 - 1) = -4$. The zeros are $-4$ and $1$.</p>` },
    { id: "af3", cat: C.af, lvl: "Hard", title: "Read the growth rate", q: R`$f(t) = 200(1.08)^t$. By what percent does $f$ grow each time $t$ goes up by 1?`, type: "num", answer: 8, tol: 0.001, sol: R`<p>Each step multiplies by $1.08 = 1 + 0.08$, so the growth is 8% per step. A factor below 1, like $0.92$, would mean 8% decay.</p>`, code: "for t in range(4):\n    print(t, 200 * 1.08 ** t)" },
    // Complex numbers
    { id: "cx1", cat: C.cx, lvl: "Easy", title: "The imaginary unit", q: R`What is $i^2$?`, type: "num", answer: -1, sol: R`<p>By definition $i = \sqrt{-1}$, so $i^2 = -1$.</p>`, code: "print((1j) ** 2)   # Python writes i as j" },
    { id: "cx2", cat: C.cx, lvl: "Medium", title: "No real solutions", q: R`Solve $x^2 + 9 = 0$.`, type: "choice", options: [R`$x = \pm 3$`, R`$x = \pm 3i$`, R`$x = 9i$`, "There are no solutions of any kind"], answer: 1, sol: R`<p>$x^2 = -9$, so $x = \pm\sqrt{-9} = \pm 3i$. There are no <i>real</i> solutions, but there are two complex ones.</p>` },
    { id: "cx3", cat: C.cx, lvl: "Hard", title: "Quadratic formula with complex roots", q: R`Solve $x^2 - 4x + 13 = 0$.`, type: "choice", options: [R`$2 \pm 3i$`, R`$-2 \pm 3i$`, R`$4 \pm 3i$`, R`$2 \pm 9i$`], answer: 0, sol: R`<p>Discriminant $= 16 - 52 = -36$, and $\sqrt{-36} = 6i$. So $x = \dfrac{4 \pm 6i}{2} = 2 \pm 3i$.</p>`, code: "import numpy as np\nprint(np.roots([1, -4, 13]))" },
    // Construct & compare functions
    { id: "cc1", cat: C.cc, lvl: "Easy", title: "Constant rate of change", q: R`A table: $x = 0, 1, 2, 3$ gives $y = 4, 7, 10, 13$. What is the rate of change?`, type: "num", answer: 3, sol: R`<p>Each time $x$ goes up by 1, $y$ goes up by 3. A constant difference means the function is linear: $y = 3x + 4$.</p>` },
    { id: "cc2", cat: C.cc, lvl: "Medium", title: "Percent decay", q: R`A car worth $\$20{,}000$ loses 15% of its value each year. What is it worth after 2 years?`, type: "num", answer: 14450, tol: 0.5, sol: R`<p>Losing 15% leaves 85%: multiply by $0.85$ each year. $20000 \cdot 0.85^2 = 14450$.</p>`, code: "print(20000 * 0.85 ** 2)" },
    { id: "cc3", cat: C.cc, lvl: "Hard", title: "Exponential overtakes linear", q: R`$f(x) = 1000x$ and $g(x) = 2^x$. What is the smallest whole number $x \ge 1$ with $g(x) > f(x)$?`, type: "num", answer: 14, sol: R`<p>$2^{13} = 8192 < 13000$ but $2^{14} = 16384 > 14000$. Doubling always wins eventually against adding a fixed amount.</p>`, code: "x = 1\nwhile 2 ** x <= 1000 * x:\n    x += 1\nprint(x)" },
    // Create equations
    { id: "ce1", cat: C.ce, lvl: "Easy", title: "Write and solve", q: "A plumber charges $40 plus $30 per hour. The bill is $160. How many hours did the job take?", type: "num", answer: 4, sol: R`<p>$40 + 30h = 160 \Rightarrow 30h = 120 \Rightarrow h = 4$.</p>` },
    { id: "ce2", cat: C.ce, lvl: "Medium", title: "Two-variable equation", q: "Adult tickets cost $8 and child tickets $5. A group paid $70 and bought 5 adult tickets. How many child tickets did they buy?", type: "num", answer: 6, sol: R`<p>$8a + 5c = 70$ with $a = 5$: $40 + 5c = 70$, so $c = 6$.</p>` },
    { id: "ce3", cat: C.ce, lvl: "Hard", title: "Rearrange a formula", q: R`A trapezoid has area $A = \tfrac12(b_1 + b_2)h$. If $A = 40$, $b_1 = 6$ and $h = 5$, what is $b_2$?`, type: "num", answer: 10, sol: R`<p>Solve for $b_2$: $b_2 = \dfrac{2A}{h} - b_1 = \dfrac{80}{5} - 6 = 10$.</p>` },
    // Equivalent expressions
    { id: "ee1", cat: C.ee, lvl: "Easy", title: "Factor to find zeros", q: R`$x^2 - 7x + 12 = 0$. What is the larger solution?`, type: "num", answer: 4, sol: R`<p>Two numbers that multiply to 12 and add to −7: −3 and −4. $(x - 3)(x - 4) = 0$, so $x = 3$ or $x = 4$.</p>` },
    { id: "ee2", cat: C.ee, lvl: "Medium", title: "Complete the square", q: R`$x^2 + 6x + 1 = (x + 3)^2 + k$. What is $k$?`, type: "num", answer: -8, sol: R`<p>$(x + 3)^2 = x^2 + 6x + 9$. To get $+1$ instead of $+9$, subtract 8: $k = -8$. The minimum of the expression is −8, at $x = -3$.</p>` },
    { id: "ee3", cat: C.ee, lvl: "Hard", title: "Geometric series", q: R`What is $5 + 10 + 20 + \dots$ (8 terms)?`, type: "num", answer: 1275, sol: R`<p>$a_1 = 5,\ r = 2,\ n = 8$: $S = a_1\dfrac{r^n - 1}{r - 1} = 5 \cdot \dfrac{256 - 1}{1} = 1275$.</p>`, code: "print(sum(5 * 2 ** k for k in range(8)))" },
    // Expression structure
    { id: "es1", cat: C.es, lvl: "Easy", title: "Find the coefficient", q: R`In $7x^2 - 3x + 4$, what is the coefficient of $x$?`, type: "num", answer: -3, sol: R`<p>The term with $x$ is $-3x$, so its coefficient is $-3$. The constant term is 4 and the leading coefficient is 7.</p>` },
    { id: "es2", cat: C.es, lvl: "Medium", title: "Combine like terms", q: R`After combining like terms, how many terms does $4x^3 - x + 9 - 2x^3$ have?`, type: "num", answer: 3, sol: R`<p>$4x^3 - 2x^3 = 2x^3$, so the expression is $2x^3 - x + 9$: three terms.</p>` },
    { id: "es3", cat: C.es, lvl: "Hard", title: "Spot a difference of squares", q: R`Compute $98^2 - 2^2$ without a calculator.`, type: "num", answer: 9600, sol: R`<p>$a^2 - b^2 = (a - b)(a + b)$, so $98^2 - 2^2 = 96 \cdot 100 = 9600$. Seeing the structure turns a hard calculation into an easy one.</p>` },
    // Function concepts
    { id: "fn1", cat: C.fn, lvl: "Easy", title: "Evaluate a function", q: R`$f(x) = 2x - 5$. What is $f(4)$?`, type: "num", answer: 3, sol: R`<p>$f(4) = 2 \cdot 4 - 5 = 3$.</p>` },
    { id: "fn2", cat: C.fn, lvl: "Medium", title: "Evaluate at a negative input", q: R`$g(x) = x^2 - 3x$. What is $g(-2)$?`, type: "num", answer: 10, sol: R`<p>$g(-2) = (-2)^2 - 3(-2) = 4 + 6 = 10$. Brackets around the negative input avoid sign mistakes.</p>` },
    { id: "fn3", cat: C.fn, lvl: "Hard", title: "Is it a function?", q: "Which relation is NOT a function?", type: "choice", options: ["{(1, 2), (2, 3), (3, 4)}", "{(1, 2), (1, 5), (2, 3)}", "{(1, 7), (2, 7), (3, 7)}", "{(−1, 1), (0, 0), (1, 1)}"], answer: 1, sol: R`<p>A function gives each input exactly one output. In the second set, the input 1 has two outputs, 2 and 5. Repeated <i>outputs</i> (like 7, 7, 7) are allowed.</p>` },
    // Graphing equations & inequalities
    { id: "gr1", cat: C.gr, lvl: "Easy", title: "Is the point on the line?", q: R`Is the point $(2, 3)$ on the line $y = 2x - 1$?`, type: "choice", options: ["Yes", "No"], answer: 0, sol: R`<p>Put $x = 2$: $y = 2 \cdot 2 - 1 = 3$. The point satisfies the equation, so it is on the line. A graph is the set of all solutions.</p>` },
    { id: "gr2", cat: C.gr, lvl: "Medium", title: "Test points", q: R`Which point is a solution of $y > 3x - 2$?`, type: "choice", options: ["(1, 0)", "(2, 3)", "(0, −3)", "(−1, 0)"], answer: 3, sol: R`<p>Check each: $(1,0)$: $0 > 1$? no. $(2,3)$: $3 > 4$? no. $(0,-3)$: $-3 > -2$? no. $(-1,0)$: $0 > -5$? yes.</p>` },
    { id: "gr3", cat: C.gr, lvl: "Hard", title: "A system of inequalities", q: R`Is $(1, 1)$ a solution of the system $y \le x + 1$ and $y \ge 2 - x$?`, type: "choice", options: ["Yes, it satisfies both", "Only the first", "Only the second", "Neither"], answer: 0, sol: R`<p>$1 \le 2$ is true and $1 \ge 1$ is true (equality is allowed with $\ge$). The point lies in the overlap of both shaded regions, on the boundary of the second.</p>` },
    // Interpret function models
    { id: "im1", cat: C.im, lvl: "Easy", title: "Read the parameters", q: R`A taxi ride costs $C(m) = 0.5m + 3$ dollars for $m$ minutes. What does the 3 mean?`, type: "choice", options: ["The cost per minute", "A fixed charge before any minutes", "The length of the ride", "The total cost"], answer: 1, sol: R`<p>At $m = 0$ the cost is 3: it is the starting fee (the y-intercept). The 0.5 is the rate: 50 cents per minute.</p>` },
    { id: "im2", cat: C.im, lvl: "Medium", title: "Percent decrease", q: R`$P(t) = 1200(0.9)^t$. By what percent does $P$ decrease each year?`, type: "num", answer: 10, tol: 0.001, sol: R`<p>The factor $0.9 = 1 - 0.1$ keeps 90% each year, so it loses 10% per year.</p>` },
    { id: "im3", cat: C.im, lvl: "Hard", title: "Doubling time", q: R`$V(t) = 500 \cdot 2^{t/6}$, with $t$ in years. How many years does it take $V$ to double?`, type: "num", answer: 6, sol: R`<p>$V$ doubles when the exponent $t/6$ goes up by 1, that is when $t$ goes up by 6. Check: $V(6) = 500 \cdot 2 = 1000$.</p>` },
    // Interpret functions in context
    { id: "ic1", cat: C.ic, lvl: "Easy", title: "Average rate of change", q: R`What is the average rate of change of $f(x) = x^2$ from $x = 1$ to $x = 4$?`, type: "num", answer: 5, sol: R`<p>$\dfrac{f(4) - f(1)}{4 - 1} = \dfrac{16 - 1}{3} = 5$.</p>` },
    { id: "ic2", cat: C.ic, lvl: "Medium", title: "A sensible domain", q: R`$C(n)$ is the cost of printing $n$ T-shirts. Which domain makes sense?`, type: "choice", options: ["All real numbers", "Whole numbers 0, 1, 2, …", "Numbers between 0 and 1", "Negative numbers"], answer: 1, sol: R`<p>You cannot print −3 or 2.5 shirts, so the input must be a whole number of shirts. The context limits the domain.</p>` },
    { id: "ic3", cat: C.ic, lvl: "Hard", title: "A recursive rule", q: R`$a_1 = 4$ and $a_{n+1} = 2a_n - 1$. What is $a_5$?`, type: "num", answer: 49, sol: R`<p>$a_2 = 7,\ a_3 = 13,\ a_4 = 25,\ a_5 = 49$. Each term is built from the one before it.</p>`, code: "a = 4\nfor n in range(4):\n    a = 2 * a - 1\nprint(a)" },
    // Model relationships
    { id: "mr1", cat: C.mr, lvl: "Easy", title: "Arithmetic sequence", q: R`What is the 20th term of $3, 8, 13, \dots$?`, type: "num", answer: 98, sol: R`<p>$a_n = a_1 + (n - 1)d = 3 + 19 \cdot 5 = 98$.</p>` },
    { id: "mr2", cat: C.mr, lvl: "Medium", title: "Compose two functions", q: R`$f(x) = x + 2$ and $g(x) = 3x$. What is $f(g(4))$?`, type: "num", answer: 14, sol: R`<p>Inside first: $g(4) = 12$, then $f(12) = 14$. In the other order, $g(f(4)) = g(6) = 18$.</p>` },
    { id: "mr3", cat: C.mr, lvl: "Hard", title: "Geometric sequence", q: R`What is the 7th term of $2, 6, 18, \dots$?`, type: "num", answer: 1458, sol: R`<p>$a_n = a_1 r^{n-1} = 2 \cdot 3^6 = 2 \cdot 729 = 1458$.</p>` },
    // One-variable equations
    { id: "ov1", cat: C.ov, lvl: "Easy", title: "Two-step equation", q: R`Solve $5x - 7 = 18$.`, type: "num", answer: 5, sol: R`<p>Add 7: $5x = 25$. Divide by 5: $x = 5$.</p>` },
    { id: "ov2", cat: C.ov, lvl: "Medium", title: "Flip the sign", q: R`Solve $-3x + 4 > 19$.`, type: "choice", options: [R`$x > -5$`, R`$x < -5$`, R`$x > 5$`, R`$x < 5$`], answer: 1, sol: R`<p>Subtract 4: $-3x > 15$. Dividing by a negative number flips the sign: $x < -5$. Check with $x = -6$: $18 + 4 = 22 > 19$. ✓</p>` },
    { id: "ov3", cat: C.ov, lvl: "Hard", title: "Quadratic formula", q: R`What is the larger solution of $2x^2 + 3x - 2 = 0$?`, type: "num", answer: 0.5, tol: 0.001, sol: R`<p>Discriminant $9 + 16 = 25$. $x = \dfrac{-3 \pm 5}{4}$: $x = 0.5$ or $x = -2$. Factored: $(2x - 1)(x + 2)$.</p>`, code: "import numpy as np\nprint(np.roots([2, 3, -2]))" },
    // Polynomial operations
    { id: "po1", cat: C.po, lvl: "Easy", title: "Add polynomials", q: R`In $(3x^2 + 2x - 1) + (x^2 - 5x + 4)$, what is the coefficient of $x$?`, type: "num", answer: -3, sol: R`<p>Add like terms: $2x - 5x = -3x$. The sum is $4x^2 - 3x + 3$.</p>` },
    { id: "po2", cat: C.po, lvl: "Medium", title: "Multiply binomials", q: R`What is the constant term of $(x + 4)(x - 2)$?`, type: "num", answer: -8, sol: R`<p>$(x + 4)(x - 2) = x^2 + 2x - 8$. The constant term is $4 \cdot (-2) = -8$.</p>` },
    { id: "po3", cat: C.po, lvl: "Hard", title: "A cube of a binomial", q: R`What is the coefficient of $x^2$ in $(2x - 1)^3$?`, type: "num", answer: -12, sol: R`<p>$(2x - 1)^3 = 8x^3 - 12x^2 + 6x - 1$. The $x^2$ term: $3 \cdot (2x)^2 \cdot (-1) = -12x^2$.</p>`, code: "import numpy as np\nprint(np.polymul(np.polymul([2, -1], [2, -1]), [2, -1]))" },
    // Quantitative reasoning & units
    { id: "qu1", cat: C.qu, lvl: "Easy", title: "Convert time", q: "How many minutes are 3.5 hours?", type: "num", answer: 210, sol: R`<p>$3.5\ \text{h} \cdot 60\ \tfrac{\text{min}}{\text{h}} = 210$ minutes.</p>` },
    { id: "qu2", cat: C.qu, lvl: "Medium", title: "Convert a rate", q: "What is 90 km/h in metres per second?", type: "num", answer: 25, sol: R`<p>$90\ \tfrac{\text{km}}{\text{h}} \cdot \tfrac{1000\ \text{m}}{1\ \text{km}} \cdot \tfrac{1\ \text{h}}{3600\ \text{s}} = 25\ \tfrac{\text{m}}{\text{s}}$. The units cancel like fractions.</p>` },
    { id: "qu3", cat: C.qu, lvl: "Hard", title: "Sensible accuracy", q: "A board measured as 2.4 m (to the nearest 0.1 m) is cut into 3 equal pieces. Which length is reported with sensible accuracy?", type: "choice", options: ["0.8 m", "0.80000 m", "0.8000 m", "1 m"], answer: 0, sol: R`<p>The original length is only known to 0.1 m, so the answer cannot be more precise than that. Writing 0.80000 m claims an accuracy that the measurement does not have; 1 m throws away real information.</p>` },
    // Rational & irrational numbers
    { id: "ri1", cat: C.ri, lvl: "Easy", title: "Spot the irrational number", q: "Which number is irrational?", type: "choice", options: [R`$\sqrt{16}$`, "0.75", R`$\sqrt{7}$`, R`$\tfrac38$`], answer: 2, sol: R`<p>$\sqrt{16} = 4$, $0.75 = \tfrac34$ and $\tfrac38$ are fractions of whole numbers. 7 is not a perfect square, so $\sqrt7$ cannot be written as a fraction: it is irrational.</p>` },
    { id: "ri2", cat: C.ri, lvl: "Medium", title: "Product of two roots", q: R`What is $\sqrt2 \cdot \sqrt8$?`, type: "num", answer: 4, sol: R`<p>$\sqrt2 \cdot \sqrt8 = \sqrt{16} = 4$. Two irrational numbers can have a rational product.</p>` },
    { id: "ri3", cat: C.ri, lvl: "Hard", title: "Rational plus irrational", q: "A rational number plus an irrational number is…", type: "choice", options: ["always rational", "always irrational", "sometimes rational", "always a whole number"], answer: 1, sol: R`<p>If $r + x = q$ with $r$ and $q$ rational, then $x = q - r$ would be rational, which is impossible. So the sum is always irrational.</p>` },
    // Rational exponents
    { id: "re1", cat: C.re, lvl: "Easy", title: "Exponent 1/2", q: R`What is $25^{1/2}$?`, type: "num", answer: 5, sol: R`<p>An exponent of $\tfrac12$ means the square root: $25^{1/2} = \sqrt{25} = 5$.</p>` },
    { id: "re2", cat: C.re, lvl: "Medium", title: "Exponent 2/3", q: R`What is $8^{2/3}$?`, type: "num", answer: 4, sol: R`<p>$8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$.</p>` },
    { id: "re3", cat: C.re, lvl: "Hard", title: "Negative fractional exponent", q: R`What is $32^{-3/5}$? (decimal)`, type: "num", answer: 0.125, tol: 1e-6, sol: R`<p>$32^{1/5} = 2$, so $32^{3/5} = 2^3 = 8$ and $32^{-3/5} = \tfrac18 = 0.125$.</p>`, code: "print(32 ** (-3/5))" },
    // Rational expressions
    { id: "rx1", cat: C.rx, lvl: "Easy", title: "Simplify by factoring", q: R`For $x \ne 3$, $\dfrac{x^2 - 9}{x - 3} = x + k$. What is $k$?`, type: "num", answer: 3, sol: R`<p>$x^2 - 9 = (x - 3)(x + 3)$; cancel $x - 3$: the result is $x + 3$. At $x = 3$ the original expression is undefined.</p>` },
    { id: "rx2", cat: C.rx, lvl: "Medium", title: "Add two fractions", q: R`$\dfrac1x + \dfrac1{2x} = \dfrac{k}{2x}$. What is $k$?`, type: "num", answer: 3, sol: R`<p>Common denominator $2x$: $\dfrac{2}{2x} + \dfrac{1}{2x} = \dfrac{3}{2x}$.</p>` },
    { id: "rx3", cat: C.rx, lvl: "Hard", title: "Divide rational expressions", q: R`What is $\dfrac{x^2 + 5x + 6}{x + 2} \div \dfrac{x + 3}{x - 1}$ when $x = 4$?`, type: "num", answer: 3, sol: R`<p>$\dfrac{(x + 2)(x + 3)}{x + 2} \cdot \dfrac{x - 1}{x + 3} = x - 1$ (for $x \ne -2, -3, 1$). At $x = 4$: 3.</p>` },
    // Reasoning in solving equations
    { id: "rs1", cat: C.rs, lvl: "Easy", title: "Name the step", q: R`Going from $4x + 3 = 15$ to $4x = 12$ uses which step?`, type: "choice", options: ["Subtract 3 from both sides", "Divide both sides by 4", "Add 3 to both sides", "Multiply both sides by 4"], answer: 0, sol: R`<p>Subtracting 3 from both sides keeps the equation balanced and isolates $4x$. Every step must do the same to both sides.</p>` },
    { id: "rs2", cat: C.rs, lvl: "Medium", title: "Radical equation", q: R`Solve $\sqrt{x + 5} = 4$.`, type: "num", answer: 11, sol: R`<p>Square both sides: $x + 5 = 16$, so $x = 11$. Check: $\sqrt{16} = 4$ ✓. Squaring can create false solutions, so always check.</p>` },
    { id: "rs3", cat: C.rs, lvl: "Hard", title: "Rational equation", q: R`Solve $\dfrac{3}{x - 1} = \dfrac{6}{x + 2}$.`, type: "num", answer: 4, sol: R`<p>Cross-multiply: $3(x + 2) = 6(x - 1)$, so $3x + 6 = 6x - 6$ and $x = 4$. Check that no denominator is 0: $x - 1 = 3$, $x + 2 = 6$ ✓.</p>` },
    // Systems
    { id: "sy1", cat: C.sy, lvl: "Easy", title: "Add the equations", q: R`$x + y = 10$ and $x - y = 2$. What is $x$?`, type: "num", answer: 6, sol: R`<p>Add the equations: $2x = 12$, so $x = 6$ and $y = 4$. This is elimination.</p>` },
    { id: "sy2", cat: C.sy, lvl: "Medium", title: "Substitution", q: R`$y = 2x + 1$ and $3x + y = 11$. What is $y$?`, type: "num", answer: 5, sol: R`<p>Substitute: $3x + 2x + 1 = 11$, so $x = 2$ and $y = 5$.</p>`, code: "import numpy as np\nprint(np.linalg.solve([[-2, 1], [3, 1]], [1, 11]))   # [x, y]" },
    { id: "sy3", cat: C.sy, lvl: "Hard", title: "A line meets a parabola", q: R`$y = x^2$ and $y = x + 2$. What is the larger x-coordinate where they meet?`, type: "num", answer: 2, sol: R`<p>Set them equal: $x^2 = x + 2 \Rightarrow x^2 - x - 2 = 0 \Rightarrow (x - 2)(x + 1) = 0$. They meet at $(-1, 1)$ and $(2, 4)$.</p>` },
    // Zeros & factors
    { id: "zf1", cat: C.zf, lvl: "Easy", title: "Zeros from factors", q: R`What is the largest zero of $p(x) = (x - 1)(x + 2)(x - 5)$?`, type: "num", answer: 5, sol: R`<p>A product is 0 when one factor is 0: $x = 1$, $x = -2$ or $x = 5$.</p>` },
    { id: "zf2", cat: C.zf, lvl: "Medium", title: "Factor out x", q: R`How many real zeros does $x^3 - 4x$ have?`, type: "num", answer: 3, sol: R`<p>$x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2)$: zeros $0, 2, -2$.</p>` },
    { id: "zf3", cat: C.zf, lvl: "Hard", title: "One known zero", q: R`$p(x) = x^3 - 2x^2 - 2x - 3$ has $p(3) = 0$. How many real zeros does it have?`, type: "num", answer: 1, sol: R`<p>Divide by $(x - 3)$: $p(x) = (x - 3)(x^2 + x + 1)$. The quadratic has discriminant $1 - 4 = -3 < 0$, so its zeros are complex. Only $x = 3$ is real.</p>`, code: "import numpy as np\nprint(np.roots([1, -2, -2, -3]))" }
  ];

  window.LAB.register("algebra", {
    title: "Algebra Lab", crumb: ["#/m/foundations", "Algebra"], module: "foundations", prefix: "alg.",
    lead: "All 20 Algebra 1 skill areas, from functions and equations to polynomials and exponents. Move things and see what happens, write real Python, then test yourself from easy to hard.",
    EXPLORE, CODE, PROBLEMS
  });
})();
