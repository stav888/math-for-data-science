// Step-by-step solutions (3-7 steps). Keyed by lesson id, then by the question text.
// Each step is [text, optional display math]. Other modules are generated into js/steps/.
// Stable id of a question: its text and prompt, ignoring the "Practice again N." label of repeats.
window.solKey = s => {
  const x = String(s.t).replace(/<p><b>Practice again \d+\.<\/b><\/p>/g, "") + "|" + s.ask.q + "|" + (s.ask.template || "");
  let h = 5381;
  for (let i = 0; i < x.length; i++) h = (h * 33 ^ x.charCodeAt(i)) >>> 0;
  return "q" + h.toString(36);
};
(() => {
  const R = String.raw;
  window.SOLUTION_STEPS = {
    "linear-systems": {
      "What is x (the price of a coffee)?": [
        ["Write down the two equations:", R`2x + y = 7, \qquad x + y = 5`],
        ["Subtract the second equation from the first to eliminate $y$:", R`(2x + y) - (x + y) = 7 - 5`],
        ["Simplify both sides:", R`x = 2`],
        ["Put $x = 2$ into the second equation to find $y$:", R`2 + y = 5 \;\Rightarrow\; y = 3`],
        ["Check in the first equation. A coffee costs $2$:", R`2 \cdot 2 + 3 = 7`]
      ],
      "How many solutions does $x + y = 2$, $\\;2x + 2y = 5$ have?": [
        ["Multiply the first equation by $2$:", R`2x + 2y = 4`],
        ["Compare it with the second equation:", R`2x + 2y = 5`],
        ["Subtract one from the other:", R`0 = 1`],
        ["This is impossible, so there is no solution: the two lines are parallel."]
      ],
      "Points (0, 1), (1, 2), (2, 4). Which line fits them exactly?": [
        ["Use the first two points to find the line. The slope is $2 - 1 = 1$ and the line starts at $1$:", R`y = x + 1`],
        ["Test the third point, $x = 2$:", R`y = 2 + 1 = 3`],
        ["The third point has $y = 4$, not $3$:", R`3 \ne 4`],
        ["So no single line goes through all three points."]
      ],
      "If $X$ is $1000\\times3$, what's the shape of $X^TX$?": [
        ["Start with the shape of $X$:", R`1000 \times 3`],
        ["Transposing swaps rows and columns, so $X^T$ is:", R`3 \times 1000`],
        ["Multiply the shapes. The inner numbers ($1000$) must match:", R`(3 \times 1000)(1000 \times 3)`],
        ["The outer numbers give the shape of the result:", R`3 \times 3`]
      ],
      "x + y = 5 and x = 2. What is y?": [
        ["Put $x = 2$ into the first equation:", R`2 + y = 5`],
        ["Subtract $2$ from both sides:", R`y = 5 - 2`],
        ["Simplify:", R`y = 3`],
        ["Check:", R`2 + 3 = 5`]
      ],
      "How many solutions do x + y = 3 and 2x + 2y = 6 have?": [
        ["Multiply the first equation by $2$:", R`2x + 2y = 6`],
        ["It is exactly the second equation, so both describe the same line."],
        ["Every point on that line works, for example:", R`(0, 3),\; (1, 2),\; (2, 1)`],
        ["So there are infinitely many solutions."]
      ],
      "x + y = 4, and nothing else. The solutions are…": [
        ["There is one equation but two unknowns:", R`x + y = 4`],
        ["Solve for $y$:", R`y = 4 - x`],
        ["Any $x$ gives a matching $y$:", R`(0, 4),\; (1, 3),\; (5, -1)`],
        ["So the solutions form a whole line of pairs."]
      ],
      "If X is 200×4, what is the shape of XᵀX?": [
        ["Start with the shape of $X$:", R`200 \times 4`],
        ["Transposing swaps rows and columns, so $X^T$ is:", R`4 \times 200`],
        ["Multiply the shapes. The inner numbers ($200$) must match:", R`(4 \times 200)(200 \times 4)`],
        ["The outer numbers give the shape of the result:", R`4 \times 4`]
      ],
      "c + t = 5 and 2c + t = 8. What is c?": [
        ["Write down the two equations:", R`c + t = 5, \qquad 2c + t = 8`],
        ["Subtract the first equation from the second to eliminate $t$:", R`(2c + t) - (c + t) = 8 - 5`],
        ["Simplify both sides:", R`c = 3`],
        ["Put $c = 3$ into the first equation to find $t$:", R`3 + t = 5 \;\Rightarrow\; t = 2`],
        ["Check in the second equation:", R`2 \cdot 3 + 2 = 8`]
      ],
      "x + y = 1 and x + y = 4 have…": [
        ["Both equations have the same left side:", R`x + y = 1, \qquad x + y = 4`],
        ["Subtract the first from the second:", R`0 = 3`],
        ["This is impossible: $x + y$ cannot be both $1$ and $4$."],
        ["So there is no solution: the lines are parallel."]
      ]
    }
  };
})();
