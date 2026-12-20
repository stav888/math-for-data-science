// Exercises inside the Beginner / Advanced / Expert tiers. Own wording.
// LVX[lesson][tier] = list of generators. Each returns { h, t, parts: [{ q, a, why, hint, o?, tol? }] }:
// h = title, t = the task (HTML), parts = the steps. A part with o (options) is multiple choice and a = index of the right one.
(function () {
  const M = "\u2212";
  const num = (v) => { const s = String(Number(v.toFixed(2))); return (s === "-0" ? "0" : s).replace("-", M); };
  const par = (v) => v < 0 ? "(" + num(v) + ")" : num(v);
  const vec = (...v) => "(" + v.map(num).join(", ") + ")";
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[rnd(0, a.length - 1)];
  const sgn = () => Math.random() < 0.5 ? -1 : 1;
  const nz = (a, b) => { let v; do { v = rnd(a, b); } while (!v); return v; };
  const P = (q, a, why, hint) => ({ q, a, why, hint });
  const O = (q, o, a, why, hint) => ({ q, o, a, why, hint });
  const eq = (s) => `<span class="lvx-eq">${s}</span>`;
  const table = (head, rows) => `<div class="lvw-scroll"><table class="lvx-table"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${typeof c === "number" ? num(c) : c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];

  const X = window.LVX = window.LVX || {};

  // ---- Numbers & Order of Operations -------------------------------------------------
  X.arithmetic = {
    b: [
      () => {
        const n = rnd(3, 7), p = rnd(3, 9), c = rnd(4, 15), bill = n * p + c, pay = bill < 50 ? 50 : 100;
        return { h: "A shop bill", t: `You buy ${n} notebooks at ${p} dollars each and one bag for ${c} dollars. You pay with ${pay} dollars.`, parts: [
          P("How much do the notebooks cost together?", n * p, `${n} × ${p} = ${n * p}`, "Number of notebooks times the price of one."),
          P("How much is the whole bill?", bill, `${n * p} + ${c} = ${bill}`, "The bag is bought once, so add it once."),
          P("How much change do you get?", pay - bill, `${pay} ${M} ${bill} = ${pay - bill}`, "What you paid minus the bill.")] };
      },
      () => {
        const b = rnd(2, 8), c = rnd(2, 6), a = rnd(3, 15), d = rnd(1, 9);
        return { h: "One line, one step at a time", t: `Work out ${eq(`${a} + ${b} × ${c} ${M} ${d}`)}`, parts: [
          O("Which operation goes first?", [`${a} + ${b}`, `${b} × ${c}`, `${c} ${M} ${d}`], 1, "Multiply goes before add and subtract.", "Look for × or ÷ before + and " + M + "."),
          P("What does that first operation give?", b * c, `${b} × ${c} = ${b * c}`, "Work out only that piece."),
          P("What is the value of the whole line?", a + b * c - d, `${a} + ${b * c} ${M} ${d} = ${a + b * c - d}`, "Put the piece back, then go left to right.")] };
      },
      () => {
        const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 6);
        return { h: "What brackets change", t: `Same numbers, two lines: ${eq(`(${a} + ${b}) × ${c}`)} and ${eq(`${a} + ${b} × ${c}`)}`, parts: [
          P("The line with brackets?", (a + b) * c, `${a} + ${b} = ${a + b}, then ${a + b} × ${c} = ${(a + b) * c}`, "Finish the bracket first."),
          P("The line without brackets?", a + b * c, `${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${a + b * c}`, "Multiply first, then add."),
          P("How much bigger is the first one?", a * (c - 1), `${(a + b) * c} ${M} ${a + b * c} = ${a * (c - 1)}. The brackets multiply the ${a} as well.`, "Subtract the second answer from the first.")] };
      }
    ],
    a: [
      () => {
        const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = rnd(2, 9);
        return { h: "Two products with signs", t: `Work out ${eq(`(${M}${a}) × ${b} + (${M}${c}) × (${M}${d})`)}`, parts: [
          P(`What is (${M}${a}) × ${b}?`, -a * b, `Different signs give minus: ${num(-a * b)}`, "One minus sign, so the result is negative."),
          P(`What is (${M}${c}) × (${M}${d})?`, c * d, `Same signs give plus: ${c * d}`, "Two minus signs cancel."),
          P("What is the whole line?", c * d - a * b, `${num(-a * b)} + ${c * d} = ${num(c * d - a * b)}`, "Add the two results. Keep the sign of the first.")] };
      },
      () => {
        const n = rnd(2, 6), k = rnd(2, 4);
        return { h: "A minus and a power", t: `Work out ${eq(`${M}${n}² + (${M}${n})² × ${k}`)}`, parts: [
          P(`What is ${M}${n}²?`, -n * n, `The power goes first: ${n}² = ${n * n}, then the minus: ${num(-n * n)}`, "The minus is not inside brackets, so it waits."),
          P(`What is (${M}${n})²?`, n * n, `(${M}${n}) × (${M}${n}) = ${n * n}`, "Here the minus is squared too."),
          P("What is the whole line?", n * n * (k - 1), `${num(-n * n)} + ${n * n} × ${k} = ${num(-n * n)} + ${n * n * k} = ${n * n * (k - 1)}`, "Multiply before you add.")] };
      },
      () => {
        const bot = rnd(2, 5), q = rnd(2, 6), top = bot * q, a = rnd(1, top - 1), d = rnd(1, 6), e = rnd(2, 5);
        return { h: "The hidden bracket", t: `In code: ${eq(`(${a} + ${top - a}) / (${bot + d} ${M} ${d}) * ${e}`)}`, parts: [
          P("What is the top of the fraction?", top, `${a} + ${top - a} = ${top}`, "Finish the first bracket."),
          P("What is the bottom?", bot, `${bot + d} ${M} ${d} = ${bot}`, "Finish the second bracket."),
          P("What does the whole line give?", q * e, `${top} ÷ ${bot} = ${q}, then ${q} × ${e} = ${q * e}`, "Divide and multiply go left to right.")] };
      }
    ],
    e: [
      () => {
        const b = rnd(3, 7), k = rnd(1, 4), r = rnd(1, b - 1), a = b * k + r, q = -(k + 1), m = b - r;
        return { h: "Floor division below zero", t: `Python runs ${eq(`divmod(${M}${a}, ${b})`)}. It returns the quotient and the remainder.`, parts: [
          P("What is the quotient?", q, `${M}${a} ÷ ${b} is between ${num(q)} and ${num(q + 1)}. Python rounds down: ${num(q)}`, "Round down, away from zero here."),
          P("What is the remainder?", m, `${M}${a} ${M} ${b} × (${num(q)}) = ${M}${a} + ${b * (k + 1)} = ${m}`, "Number minus divisor times quotient. It is never negative when the divisor is positive."),
          P(`Check it: what is ${b} × quotient + remainder?`, -a, `${b} × (${num(q)}) + ${m} = ${num(-a)}, the number you started with`, "It has to give back the original number.")] };
      },
      () => {
        const k = rnd(3, 9), g = rnd(1, 4), f = 100 - g;
        return { h: "A fast product", t: `Work out ${eq(`${k} × ${f}`)} in your head with the distributive law.`, parts: [
          P(`${f} = 100 ${M} ?`, g, `${f} = 100 ${M} ${g}`, "How far is it from 100?"),
          P(`What is ${k} × 100, and what do you take away from it? Type the part you take away.`, k * g, `${k} × ${g} = ${k * g}`, `The ${k} multiplies the small number too.`),
          P("What is the product?", k * f, `${k * 100} ${M} ${k * g} = ${k * f}`, "Hundreds first, then subtract.")] };
      },
      () => {
        const root = rnd(2, 5), se = rnd(1, 4), z = pick([-3, -2.5, -2, -1.5, 1.5, 2, 2.5, 3]), mu = rnd(20, 60), x = mu + z * se;
        return { h: "A z-score, inside out", t: `Work out ${eq(`(${num(x)} ${M} ${mu}) / (${root * se} / √${root * root})`)}. This is how far a sample mean is from the expected one, in standard errors.`, parts: [
          P("What is the top?", x - mu, `${num(x)} ${M} ${mu} = ${num(x - mu)}`, "Sample mean minus expected mean. Keep the sign."),
          P("What is the bottom?", se, `√${root * root} = ${root}, then ${root * se} ÷ ${root} = ${se}`, "Take the root first, then divide."),
          P("What is the z-score?", z, `${num(x - mu)} ÷ ${se} = ${num(z)}`, "Top divided by bottom.")] };
      }
    ]
  };

  // ---- Vectors ---------------------------------------------------------------------------
  X.vectors = {
    b: [
      () => {
        const a = [rnd(2, 9), rnd(1, 8)], b = [rnd(2, 9), rnd(1, 8)], k = rnd(2, 4);
        return { h: "Two days at the café", t: `An order is (coffees, cakes). Monday was ${vec(...a)} and Tuesday was ${vec(...b)}.`, parts: [
          P("How many coffees on both days together?", a[0] + b[0], `First entries: ${a[0]} + ${b[0]} = ${a[0] + b[0]}`, "Coffees are the first entry of each vector."),
          P("How many cakes together?", a[1] + b[1], `Second entries: ${a[1]} + ${b[1]} = ${a[1] + b[1]}`, "Cakes are the second entry."),
          P(`Friday is ${k} times Monday. How many cakes?`, k * a[1], `${k} × ${vec(...a)} = ${vec(k * a[0], k * a[1])}, so ${k * a[1]} cakes`, "The number in front multiplies every entry.")] };
      },
      () => {
        const a = [nz(-6, 6), nz(-6, 6)], b = [nz(-4, 4), nz(-4, 4)], k = rnd(2, 4);
        return { h: "Scale, then add", t: `a = ${vec(...a)} and b = ${vec(...b)}. Work out ${eq(`a + ${k}b`)}`, parts: [
          P(`First entry of ${k}b?`, k * b[0], `${k} × ${par(b[0])} = ${num(k * b[0])}`, "Scale b before you add."),
          P(`Second entry of ${k}b?`, k * b[1], `${k} × ${par(b[1])} = ${num(k * b[1])}`, "The same number multiplies both entries."),
          P(`First entry of a + ${k}b?`, a[0] + k * b[0], `${num(a[0])} + ${par(k * b[0])} = ${num(a[0] + k * b[0])}`, "First with first."),
          P(`Second entry of a + ${k}b?`, a[1] + k * b[1], `${num(a[1])} + ${par(k * b[1])} = ${num(a[1] + k * b[1])}`, "Second with second.")] };
      },
      () => {
        const a = [rnd(-5, 5), rnd(-5, 5)], d = [nz(-6, 6), nz(-6, 6)], b = [a[0] + d[0], a[1] + d[1]];
        return { h: "The walk from A to B", t: `You stand at A = ${vec(...a)} and want to reach B = ${vec(...b)}. The walk is ${eq(`B ${M} A`)}`, parts: [
          P("How far do you move across? (first entry)", d[0], `${num(b[0])} ${M} ${par(a[0])} = ${num(d[0])}`, "End minus start."),
          P("How far do you move up? (second entry)", d[1], `${num(b[1])} ${M} ${par(a[1])} = ${num(d[1])}`, "End minus start again. Minus means down."),
          P("And the first entry of the walk back, from B to A?", -d[0], `The opposite walk flips the sign: ${num(-d[0])}`, "Same distance, opposite direction.")] };
      }
    ],
    a: [
      () => {
        const t = pick(TRI), x = t[0] * sgn(), y = t[1] * sgn();
        return { h: "Length in three steps", t: `Find the length of v = ${vec(x, y)}`, parts: [
          P("First entry squared?", x * x, `${par(x)}² = ${x * x}`, "A square is never negative."),
          P("Both squares added together?", x * x + y * y, `${x * x} + ${y * y} = ${x * x + y * y}`, "Square the second entry too, then add."),
          P("The length?", t[2], `√${x * x + y * y} = ${t[2]}`, "Take the square root of the sum.")] };
      },
      () => {
        const k = rnd(1, 4), sw = Math.random() < 0.5, x = (sw ? 4 : 3) * k * sgn(), y = (sw ? 3 : 4) * k * sgn(), L = 5 * k;
        return { h: "Shrink it to length 1", t: `Turn v = ${vec(x, y)} into a unit vector: same direction, length 1.`, parts: [
          P("What is the length of v?", L, `√(${x * x} + ${y * y}) = √${L * L} = ${L}`, "Square, add, root."),
          P("First entry of the unit vector?", x / L, `${num(x)} ÷ ${L} = ${num(x / L)}`, "Divide the first entry by the length. Keep the sign."),
          P("Second entry?", y / L, `${num(y)} ÷ ${L} = ${num(y / L)}`, "Divide the second entry by the same length."),
          P("What is the length of the new vector?", 1, `√(${num((x / L) ** 2)} + ${num((y / L) ** 2)}) = √1 = 1`, "That was the whole point.")] };
      },
      () => {
        const a = pick(TRI), b = pick(TRI.filter(t => t[2] !== a[2])), n = [rnd(13, 20), rnd(13, 20)];
        const A = [n[0] + a[0] * sgn(), n[1] + a[1] * sgn()], B = [n[0] + b[0] * sgn(), n[1] + b[1] * sgn()];
        return { h: "Who is most alike?", t: `Customers as (visits, orders): New = ${vec(...n)}, Ana = ${vec(...A)}, Ben = ${vec(...B)}`, parts: [
          P("Distance from New to Ana?", a[2], `Difference ${vec(A[0] - n[0], A[1] - n[1])}, length √(${a[0] ** 2} + ${a[1] ** 2}) = ${a[2]}`, "Subtract entry by entry, then take the length."),
          P("Distance from New to Ben?", b[2], `Difference ${vec(B[0] - n[0], B[1] - n[1])}, length √(${b[0] ** 2} + ${b[1] ** 2}) = ${b[2]}`, "The same two steps."),
          O("Who behaves more like New?", ["Ana", "Ben"], a[2] < b[2] ? 0 : 1, `${Math.min(a[2], b[2])} is the smaller distance.`, "A small distance means alike.")] };
      }
    ],
    e: [
      () => {
        const p = rnd(2, 5), q = rnd(2, 5), w = [nz(-4, 4), nz(-4, 4)], d = p * w[0] + q * w[1], k = nz(-3, 3);
        return { h: "A test for right angles", t: `The dot product multiplies matching entries and adds the results. It is 0 exactly when two non-zero vectors are perpendicular. Take u = ${vec(p, q)} and w = ${vec(...w)}.`, parts: [
          P("What is u · w?", d, `${p} × ${par(w[0])} + ${q} × ${par(w[1])} = ${num(p * w[0])} + ${par(q * w[1])} = ${num(d)}`, "First times first, second times second, then add."),
          O("What does that say about the angle between them?", ["Less than 90°", "Exactly 90°", "More than 90°"], d > 0 ? 0 : d === 0 ? 1 : 2, d > 0 ? "Positive: they point partly the same way." : d === 0 ? "Zero: a right angle." : "Negative: they point partly opposite ways.", "Positive, zero or negative?"),
          P(`(${num(q * k)}, y) is perpendicular to u. What is y?`, -p * k, `${p} × ${par(q * k)} + ${q} × y = 0, so y = ${num(-p * q * k)} ÷ ${q} = ${num(-p * k)}`, "Write the dot product, set it to 0, solve for y.")] };
      },
      () => {
        const t = pick([[1, 1, 1, 1, 2], [2, 2, 2, 2, 4], [1, 1, 3, 5, 6], [2, 2, 4, 5, 7], [2, 4, 5, 6, 9], [1, 3, 3, 9, 10], [1, 1, 7, 7, 10]]);
        const v = t.slice(0, 4).map(a => a * sgn()).sort(() => Math.random() - 0.5), k = rnd(2, 5);
        return { h: "Length in four dimensions", t: `You cannot draw v = ${vec(...v)}, but you can measure it.`, parts: [
          P("What do the four squares add up to?", t[4] ** 2, `${v.map(a => a * a).join(" + ")} = ${t[4] ** 2}`, "Every square is positive."),
          P("What is the length of v?", t[4], `√${t[4] ** 2} = ${t[4]}`, "The same root as in two dimensions."),
          P(`What is the length of ${M}${k}v?`, k * t[4], `Length scales by the size of the number: ${k} × ${t[4]} = ${k * t[4]}`, "The minus flips the arrow. Can a length be negative?")] };
      },
      () => {
        const t = pick(TRI.slice(0, 4)), a = [rnd(2, 9), rnd(3, 9) * 100], b = [a[0] + t[0], a[1] + t[1] * 100];
        return { h: "When one column shouts", t: `Two customers as (visits, yearly spending): ${vec(...a)} and ${vec(...b)}.`, parts: [
          O("Which column decides the raw distance?", ["Visits", "Spending", "Both equally"], 1, `${t[1] * 100} against ${t[0]}: spending drowns out the visits.`, "Compare the two differences."),
          P("Now count spending in hundreds. What is the spending difference?", t[1], `${t[1] * 100} ÷ 100 = ${t[1]}`, "Divide the spending difference by 100."),
          P("What is the distance after that change?", t[2], `√(${t[0]}² + ${t[1]}²) = √${t[2] ** 2} = ${t[2]}. Now both columns count.`, "Visits difference and the new spending difference: square, add, root.")] };
      }
    ]
  };

  // ---- Linear Regression ------------------------------------------------------------------
  const ln = (b0, b1, x) => `${num(b0)} ${b1 < 0 ? M : "+"} ${num(Math.abs(b1))}${x || "x"}`;
  X["linear-regression"] = {
    b: [
      () => {
        const b0 = rnd(5, 20), b1 = rnd(2, 6), x = rnd(3, 9), k = rnd(2, 5);
        return { h: "Delivery time", t: `A shop fitted this line: ${eq(`minutes = ${b0} + ${b1} × km`)}`, parts: [
          P(`How many minutes does it predict for ${x} km?`, b0 + b1 * x, `${b0} + ${b1} × ${x} = ${b0} + ${b1 * x} = ${b0 + b1 * x}`, "Put the km into the line. Multiply first."),
          P("What is the intercept, the prediction at 0 km?", b0, `${b0} + ${b1} × 0 = ${b0}. It stands for the time before driving starts.`, "What is left when km is 0?"),
          P(`One address is ${k} km further than another. How many more minutes?`, b1 * k, `${k} × ${b1} = ${b1 * k}. The ${b0} is in both predictions, so it cancels.`, "Only the slope matters for a difference.")] };
      },
      () => {
        const b0 = rnd(2, 20), b1 = nz(-4, 6), x1 = rnd(1, 3), dx = rnd(2, 4), x2 = x1 + dx, x3 = x2 + rnd(1, 4), f = (x) => b0 + b1 * x;
        return { h: "From two points to a line", t: `A line goes through ${vec(x1, f(x1))} and ${vec(x2, f(x2))}.`, parts: [
          P("What is the slope?", b1, `(${num(f(x2))} ${M} ${par(f(x1))}) ÷ (${x2} ${M} ${x1}) = ${num(b1 * dx)} ÷ ${dx} = ${num(b1)}`, "Change in y divided by change in x."),
          P("What is the intercept?", b0, `${num(f(x1))} ${M} ${par(b1)} × ${x1} = ${b0}`, "Walk back from the first point to x = 0."),
          P(`What does the line predict at x = ${x3}?`, f(x3), `${ln(b0, b1)} at ${x3} gives ${num(f(x3))}`, "Intercept plus slope times x.")] };
      },
      () => {
        const b0 = rnd(30, 45), b1 = rnd(4, 8), x = rnd(2, 5), e = nz(-9, 9), p = b0 + b1 * x;
        return { h: "Above or below the line?", t: `The line is ${eq(`score = ${b0} + ${b1} × hours`)} Maya studied ${x} hours and scored ${p + e}.`, parts: [
          P("What score did the line predict?", p, `${b0} + ${b1} × ${x} = ${p}`, "Put the hours into the line."),
          P("What is Maya's residual?", e, `${p + e} ${M} ${p} = ${num(e)}`, "Actual minus predicted, in that order."),
          O("Where is Maya's point?", ["Above the line", "Below the line"], e > 0 ? 0 : 1, e > 0 ? "A positive residual means above." : "A negative residual means below.", "Look at the sign of the residual.")] };
      }
    ],
    a: [
      () => {
        const b0 = rnd(2, 9), b1 = rnd(2, 5), e = [nz(-4, 4), nz(-4, 4), nz(-4, 4)], ys = e.map((v, i) => b0 + b1 * (i + 1) + v), s = e.reduce((a, v) => a + v * v, 0);
        return { h: "Score a line", t: `How good is ${eq(`ŷ = ${b0} + ${b1}x`)} for these points?` + table(["x", "actual y"], ys.map((y, i) => [i + 1, y])), parts: [
          ...e.map((v, i) => P(`Residual at x = ${i + 1}?`, v, `Predicted ${b0 + b1 * (i + 1)}, so ${num(ys[i])} ${M} ${b0 + b1 * (i + 1)} = ${num(v)}`, "Actual minus predicted.")),
          P("What is the sum of the squared residuals?", s, `${e.map(v => v * v).join(" + ")} = ${s}`, "Square each residual, then add. No square is negative.")] };
      },
      () => {
        const b0 = rnd(1, 9), b1 = rnd(2, 6), e = nz(-2, 2), ys = [b0 + b1 + e, b0 + 2 * b1 - 2 * e, b0 + 3 * b1 + e], m = b0 + 2 * b1;
        return { h: "Fit the best line yourself", t: "Three points, nothing but a pencil. The mean of x is 2." + table(["x", `x ${M} mean`, "y"], ys.map((y, i) => [i + 1, i - 1, y])), parts: [
          P("What is the mean of y?", m, `(${ys.map(par).join(" + ")}) ÷ 3 = ${m}`, "Add the three values, divide by 3."),
          P(`Multiply each (x ${M} mean) by its (y ${M} mean) and add. What do you get?`, 2 * b1, `(${M}1) × ${par(ys[0] - m)} + 0 × ${par(ys[1] - m)} + 1 × ${par(ys[2] - m)} = ${2 * b1}`, "The middle row gives 0."),
          P(`The squares of (x ${M} mean) add up to 2. What is the slope?`, b1, `${2 * b1} ÷ 2 = ${b1}`, "Sum of products divided by sum of squares."),
          P("What is the intercept?", b0, `${m} ${M} ${b1} × 2 = ${b0}`, "Mean of y minus slope times mean of x.")] };
      },
      () => {
        const b0 = rnd(1, 9), b1 = rnd(2, 5), e = sgn(), pr = [1, 2, 3].map(x => b0 + b1 * x), ys = [pr[0] + e, pr[1] - 2 * e, pr[2] + e], m = pr[1], tot = 2 * b1 * b1 + 6, r = 1 - 6 / tot;
        return { h: "R² from a small table", t: `The average of the actual values is ${m}.` + table(["actual", "line predicts"], ys.map((y, i) => [y, pr[i]])), parts: [
          P("Squared misses from the line, added up?", 6, `${ys.map((y, i) => (y - pr[i]) ** 2).join(" + ")} = 6`, `Actual ${M} predicted in each row, square, add.`),
          P(`Squared misses from the average ${m}, added up?`, tot, `${ys.map(y => (y - m) ** 2).join(" + ")} = ${tot}`, `Now use ${m} as the guess in every row.`),
          P("What is R²? Round to 2 decimals.", r, `1 ${M} 6 ÷ ${tot} ≈ ${num(r)}`, `1 ${M} (line ÷ average).`)] };
      }
    ],
    e: [
      () => {
        const tot = pick([100, 200, 400]), ra = pick([70, 75, 80]), rb = pick([40, 45, 50, 55]), ta = ra + rnd(2, 5), tb = rnd(96, 99);
        return { h: "Training score or held-out score?", t: `Model A has 3 features, model B has 40. Both were tested on rows they had not seen. Guessing the average there gives ${tot} in squared misses.` + table(["model", "R² in training", "squared misses on new rows"], [["A", ta / 100, tot * (100 - ra) / 100], ["B", tb / 100, tot * (100 - rb) / 100]]), parts: [
          P("R² of model A on the new rows?", ra / 100, `1 ${M} ${num(tot * (100 - ra) / 100)} ÷ ${tot} = ${num(ra / 100)}`, `1 ${M} (misses of the model ÷ misses of the average).`),
          P("R² of model B on the new rows?", rb / 100, `1 ${M} ${num(tot * (100 - rb) / 100)} ÷ ${tot} = ${num(rb / 100)}`, "The same formula with B's misses."),
          O("What happened to model B?", ["It is the better model", "It memorised noise in the training rows", "It needs more features"], 1, `${num(tb / 100)} in training and ${num(rb / 100)} on new rows is a large drop: overfitting.`, "Compare its two scores.")] };
      },
      () => {
        const s = rnd(2, 8) * 5, b = rnd(1, 4) * 4 * sgn(), k = pick([1, 3]);
        return { h: "What ridge does to a slope", t: `With one centred feature, ridge gives ${eq("slope = products ÷ (squares + λ)")} Here the products add up to ${num(s * b)} and the squares to ${s}.`, parts: [
          P("What is the ordinary slope, with λ = 0?", b, `${num(s * b)} ÷ ${s} = ${num(b)}`, "Without a penalty it is plain least squares."),
          P(`What is the slope with λ = ${s * k}?`, b / (1 + k), `${num(s * b)} ÷ (${s} + ${s * k}) = ${num(s * b)} ÷ ${s * (1 + k)} = ${num(b / (1 + k))}`, "Add λ to the bottom, then divide."),
          O("What happens when λ gets very large?", ["The slope grows without limit", "The slope shrinks toward 0", "The slope flips its sign"], 1, "The bottom keeps growing, so the slope is pulled toward 0 but does not reach it. Lasso can make it exactly 0.", "What does a huge bottom do to a fraction?")] };
      },
      () => {
        const b0 = rnd(20, 60), b1 = rnd(2, 5), b2 = -rnd(2, 6), x1 = rnd(5, 9), x2 = rnd(1, 4), k = rnd(2, 4), y = b0 + b1 * x1 + b2 * x2;
        return { h: "Two features at once", t: `${eq(`score = ${b0} + ${b1} × hours ${M} ${-b2} × absences`)}`, parts: [
          P(`What is the prediction for ${x1} hours and ${x2} absence${x2 === 1 ? "" : "s"}?`, y, `${b0} + ${b1 * x1} ${M} ${-b2 * x2} = ${y}`, "Work out both products first."),
          P(`Absences stay the same and hours go up by ${k}. By how much does the prediction change?`, b1 * k, `${k} × ${b1} = ${b1 * k}. Nothing else moves.`, "Hold the other feature fixed: only the hours part changes."),
          O("The two coefficients have different sizes. Does the larger one matter more?", ["Yes, always", "Only after both features are put on the same scale", "No, coefficients never say anything"], 1, "Hours and absences have different units and spreads. Standardise them first, then compare.", "Would the number change if hours were given in minutes?")] };
      }
    ]
  };

  // ---- rendering ------------------------------------------------------------------------------
  const read = (s) => { const t = String(s).replace(/\u2212/g, "-").replace(",", ".").replace(/\s+/g, ""), f = t.match(/^(-?[\d.]+)\/(-?[\d.]+)$/); return t === "" ? NaN : f ? Number(f[1]) / Number(f[2]) : Number(t); };
  function mountOne(box, gen, no) {
    let ex, left;
    const draw = (focus) => {
      ex = gen(); left = new Set(ex.parts.map((_, i) => i));
      box.innerHTML = `<h4 class="lvx-h"><span class="lvx-no">Exercise ${no}</span> ${ex.h}</h4>
        <div class="lvx-task">${ex.t}</div>
        <ol class="lvx-parts">${ex.parts.map((p, i) => `<li data-i="${i}"><p class="lvx-q" id="">${p.q}</p>
          ${p.o || typeof p.a === "string" ? `<div class="lvw-chips" role="group">${(p.o || [p.a]).map((o, k) => `<button type="button" class="lvw-chip" data-k="${k}">${o}</button>`).join("")}</div>`
            : `<div class="lvx-row"><input class="lv-input" type="text" inputmode="text" autocomplete="off" aria-label="Exercise ${no}, part ${i + 1}"><button type="button" class="btn small lvx-chk">Check</button></div>`}
          <p class="lvx-fb" aria-live="polite" hidden></p></li>`).join("")}</ol>
        <div class="lvx-foot"><button type="button" class="btn small ghost lvx-sol">Show solution</button>${ex.fixed ? "" : `<button type="button" class="btn small ghost lvx-new">New numbers</button>`}<span class="lvx-state" aria-live="polite"></span></div>`;
      box.querySelectorAll(".lvx-q").forEach(q => q.removeAttribute("id"));
      state(); wire();
      if (focus) { const f = box.querySelector(".lvx-parts input, .lvx-parts button"); if (f) f.focus({ preventScroll: true }); }
    };
    const state = () => { const n = ex.parts.length, d = n - left.size; box.querySelector(".lvx-state").textContent = d === n ? "All parts done" : `${d} of ${n} parts done`; };
    const say = (li, cls, html) => { const fb = li.querySelector(".lvx-fb"); fb.hidden = false; fb.className = "lvx-fb " + cls; fb.innerHTML = html; };
    const solve = (li, i, shown) => {
      const p = ex.parts[i]; left.delete(i); li.classList.add("is-done");
      say(li, shown ? "shown" : "good", (shown ? "" : "<b>Correct.</b> ") + p.why);
      li.querySelectorAll("input, button").forEach(b => { b.disabled = true; });
      state();
    };
    const wire = () => {
      box.querySelectorAll(".lvx-parts > li").forEach(li => {
        const i = +li.dataset.i, p = ex.parts[i];
        const bad = () => say(li, "bad", `<b>Not yet.</b> Hint: ${p.hint}`);
        if (p.o || typeof p.a === "string") li.querySelectorAll(".lvw-chip").forEach(c => c.addEventListener("click", () => {
          li.querySelectorAll(".lvw-chip").forEach(x => x.classList.toggle("on", x === c));
          const k = +c.dataset.k;
          if (p.o ? k === p.a : String((p.o || [p.a])[k]) === String(p.a)) solve(li, i); else bad();
        }));
        else {
          const inp = li.querySelector("input"), go = () => {
            if (!left.has(i)) return;
            const v = read(inp.value);
            if (!Number.isFinite(v)) return say(li, "bad", "Type a number.");
            const whole = Math.abs(p.a * 100 - Math.round(p.a * 100)) < 1e-6;
            if (Math.abs(v - p.a) <= (whole ? 1e-6 : 0.0051)) {
              const next = box.querySelector(`li[data-i="${i + 1}"] input`); solve(li, i); if (next && !next.disabled) next.focus({ preventScroll: true });
            } else bad();
          };
          li.querySelector(".lvx-chk").addEventListener("click", go);
          inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(); } });
        }
      });
      box.querySelector(".lvx-sol").addEventListener("click", () => box.querySelectorAll(".lvx-parts > li").forEach(li => {
        const i = +li.dataset.i, p = ex.parts[i]; if (!left.has(i)) return;
        if (p.o || typeof p.a === "string") li.querySelectorAll(".lvw-chip").forEach((c, k) => c.classList.toggle("on", k === p.a || String(p.o[k]) === String(p.a))); else li.querySelector("input").value = num(p.a);
        solve(li, i, true);
      }));
      const fresh = box.querySelector(".lvx-new"); if (fresh) fresh.addEventListener("click", () => draw(true));
    };
    draw();
  }
  // Adds the exercises of one tier to the end of its card. Does nothing for lessons without exercises.
  window.mountLvExercises = function (card, id, tier) {
    const list = (X[id] || {})[tier]; if (!list) return;
    const s = document.createElement("section"); s.className = "lvx";
    s.innerHTML = `<h3 class="lvx-title">Exercises</h3><p class="lvx-lead">Each exercise goes one step at a time. Stuck? A wrong answer gives a hint, and the full solution is always one click away.</p>${list.map(() => `<div class="lvx-card"></div>`).join("")}`;
    card.appendChild(s);
    s.querySelectorAll(".lvx-card").forEach((b, i) => mountOne(b, list[i], i + 1));
  };
})();
