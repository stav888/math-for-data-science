// "Show Steps" for the Explore challenges of the Statistics Lab and the Algebra Lab, keyed by challenge id.
// Each step is [text, display math (optional)].
(function () {
  const R = String.raw;
  window.LAB_STEPS = {
    outlier: [
      ["Sort the seven values. Only the last one moves, and it stays at the end.", R`12, 14, 15, \mathbf{15}, 16, 18, x`],
      ["The median is the middle value, the 4th of 7."],
      ["Drag the last value to 100. The 4th value is still 15, so the median stays at 15.", R`\text{median} = 15`]
    ],
    spread: [
      ["The five values are 50, and 50 moved by one or two spreads k.", R`50-2k,\; 50-k,\; 50,\; 50+k,\; 50+2k`],
      ["Square the distances from the mean, add them and divide by 4.", R`s^2 = \frac{4k^2 + k^2 + 0 + k^2 + 4k^2}{4} = 2.5k^2`],
      ["Take the square root.", R`s = \sqrt{2.5}\,k \approx 1.58k`],
      ["Ask for s = 10 and solve for k.", R`k = \frac{10}{1.58} \approx 6.3`],
      ["Set the Spread slider to 6.3 and press Check."]
    ],
    fitline: [
      ["Find the mean of the hours and the mean of the scores.", R`\bar{x} = 3, \quad \bar{y} = \frac{351}{5} = 70.2`],
      ["The best slope compares how x and y move together with how x moves.", R`b_1 = \frac{\sum (x-\bar{x})(y-\bar{y})}{\sum (x-\bar{x})^2} = \frac{92}{10} = 9.2`],
      ["The best line passes through the two means, which gives the intercept.", R`b_0 = 70.2 - 9.2 \cdot 3 = 42.6`],
      ["Set Slope to 9.2 and Intercept to 42.6. The sum of squares is then well below 5."]
    ],
    ci: [
      ["Each interval is built by a method that succeeds 95% of the time.", R`95\% \text{ of intervals contain the true mean}`],
      ["The rest miss it.", R`100\% - 95\% = 5\%`],
      ["Draw a few hundred intervals and watch the share of red ones settle near 5 out of 100.", R`\text{answer} = 5`]
    ],
    pvalue: [
      ["Start from a fair coin. The p-value adds the chances of your number of heads or more.", R`p = P(X \ge k), \quad X \sim \text{Bin}(20, 0.5)`],
      ["Try 14 heads. The p-value is still not below 0.05.", R`P(X \ge 14) \approx 0.058`],
      ["Try 15 heads. Now it is below 0.05.", R`P(X \ge 15) \approx 0.021`],
      ["So 15 is the smallest number that works. Set the slider to 15."]
    ],
    residplot: [
      ["In a residual plot, look at how far the dots spread up and down from the zero line."],
      ["Plot A keeps about the same height everywhere: equal variance."],
      ["Plot B bends in a U shape. That is a curve problem, not a spread problem."],
      ["Plot C starts narrow and gets wider, like a funnel. That is unequal variance, so choose C."]
    ],
    line2pts: [
      ["Find the slope from the two points (1, 1) and (3, 5).", R`m = \frac{5-1}{3-1} = 2`],
      ["Put the point (1, 1) into the line to find b.", R`1 = 2 \cdot 1 + b \;\Rightarrow\; b = -1`],
      ["Check the second point.", R`2 \cdot 3 - 1 = 5`],
      ["Set Slope m to 2 and Intercept b to −1."]
    ],
    vertex: [
      ["The vertex sits halfway between the two crossing points.", R`h = \frac{1+5}{2} = 3`],
      ["The lowest point is at height −4.", R`k = -4`],
      ["Use the crossing point (1, 0) to find a.", R`0 = a(1-3)^2 - 4 \;\Rightarrow\; a = 1`],
      ["Set a = 1, h = 3 and k = −4."]
    ],
    linexp: [
      ["Write a rule for each plan, with d for the day.", R`A(d) = 50 + 10d, \quad B(d) = 5 \cdot 1.3^d`],
      ["On day 13, Plan A is still ahead.", R`A = 180, \quad B \approx 151`],
      ["On day 14, Plan B passes it.", R`A = 190, \quad B \approx 197`],
      ["So the first day with Plan B ahead is 14.", R`\text{answer} = 14`]
    ],
    system: [
      ["Find the point of the fixed line at x = 2.", R`y = 2 \cdot 2 - 3 = 1`],
      ["The second line must pass through the same point (2, 1).", R`1 = -2 + b`],
      ["Solve for b.", R`b = 3`],
      ["Set the slider to 3."]
    ],
    inequality: [
      ["The inequality uses <, which means strictly less than.", R`y < -\tfrac{1}{2}x + 2`],
      ["A point on the line makes both sides equal. Try (0, 2).", R`2 < 2 \quad \text{is false}`],
      ["So points on the line are not solutions, and the dashed line shows that. Choose the first answer."]
    ],
    avgrate: [
      ["Write the average rate of change for x².", R`\frac{b^2 - a^2}{b - a}`],
      ["Factor the top and cancel.", R`\frac{(b-a)(b+a)}{b-a} = a + b`],
      ["So you need two different values that add up to 6.", R`a + b = 6`],
      ["For example set a = 2 and b = 4."]
    ],
    discriminant: [
      ["Exactly one real solution means the discriminant is 0.", R`b^2 - 4ac = 0`],
      ["Here the first coefficient is 1 and the second is 4.", R`16 - 4c = 0`],
      ["Solve for c.", R`c = 4`],
      ["Set the slider to 4: the parabola just touches the x-axis."]
    ],
    sequences: [
      ["Find the 8th term of the arithmetic sequence.", R`2 + 7 \cdot 3 = 23`],
      ["The geometric 8th term multiplies by r seven times.", R`2r^7 > 23`],
      ["Try r = 1.4. It is not enough.", R`2 \cdot 1.4^7 \approx 21.1`],
      ["Try r = 1.5. It passes 23, so set the slider to 1.5.", R`2 \cdot 1.5^7 \approx 34.2`]
    ]
  };
})();
