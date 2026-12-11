// Extra guided exercises so every Math lesson has 10 questions.
// The page shows 5 at a time and shuffles which ones.
(function () {
  const N = G.num, C = G.choice;
  const P = (h, ask) => ({ t: "<p>" + h + "</p>", ask });
  const n = (h, q, a, why, hint, tol) => P(h, N(q, a, why, hint, tol, [why]));
  const c = (h, q, opts, i, why, hint) => P(h, C(q, opts, i, why, hint, [why]));
  const add = (id, items) => {
    const steps = GUIDED[id];
    if (!steps) return;
    let have = steps.filter(s => s.ask).length;
    items.forEach(it => { if (have < 10) { steps.push(it); have++; } });
  };

  add("arithmetic", [
    n("Multiply before you add.", "What is 7 + 4 × 3?", 19, "4 × 3 = 12, then 7 + 12 = 19.", "Do the × first."),
    n("Brackets win.", "What is (8 − 3) × 2?", 10, "8 − 3 = 5, then 5 × 2 = 10.", "Start inside the brackets."),
    n("Walk up the number line from a negative number.", "What is −4 + 9?", 5, "From −4, nine steps up land on 5.", "Count up from −4."),
    n("Two minus signs make a plus.", "What is (−6) × (−2)?", 12, "6 × 2 = 12, and the two minuses make it positive.", "Ignore the signs, then fix the sign."),
    n("Do the multiplication, then move left to right.", "What is 15 − 3 × 4 + 2?", 5, "3 × 4 = 12. Then 15 − 12 + 2 = 5.", "Find the × first.")
  ]);

  add("fractions-percent", [
    n("Divide the top by the bottom.", "What is 1/5 as a decimal?", 0.2, "1 ÷ 5 = 0.2.", "Divide 1 by 5."),
    n("Same idea, bigger top.", "What is 2/5 as a decimal?", 0.4, "2 ÷ 5 = 0.4.", "Divide 2 by 5."),
    n("A percent is a decimal times 100. 25% is 0.25.", "What is 25% of 80?", 20, "0.25 × 80 = 20.", "Turn 25% into 0.25."),
    n("8 of 32 visitors clicked.", "What share clicked? (decimal or percent)", 0.25, "8 ÷ 32 = 0.25, which is 25%.", "Clicks ÷ visitors."),
    n("Turn both fractions into decimals, then add.", "What is 1/2 + 1/2?", 1, "0.5 + 0.5 = 1.", "1/2 is 0.5.")
  ]);

  add("powers-roots", [
    n("A square is a number times itself.", "What is 5²?", 25, "5 × 5 = 25.", "Multiply 5 by 5."),
    n("2⁶ means six 2s multiplied.", "What is 2⁶?", 64, "2 × 2 × 2 × 2 × 2 × 2 = 64.", "Double six times."),
    n("A square root undoes a square.", "What is √36?", 6, "6 × 6 = 36.", "Which number times itself is 36?"),
    n("10³ is 1 followed by 3 zeros.", "What is 10³?", 1000, "10 × 10 × 10 = 1000.", "Count the zeros."),
    n("A cube is three copies multiplied.", "What is 4³?", 64, "4 × 4 = 16, then 16 × 4 = 64.", "Multiply 4 by itself 3 times.")
  ]);

  add("variables-equations", [
    n("Replace the letter, then calculate.", "If x = 4, what is 3x − 2?", 10, "3 × 4 − 2 = 10.", "3 times 4, then subtract 2."),
    n("Undo the +3.", "Solve x − 3 = 8. What is x?", 11, "Add 3 to both sides: x = 11.", "What minus 3 is 8?"),
    n("Undo the ×5.", "Solve 5x = 20. What is x?", 4, "20 ÷ 5 = 4.", "Divide both sides by 5."),
    n("Undo the +1, then the ×4.", "Solve 4x + 1 = 13. What is x?", 3, "4x = 12, so x = 3.", "Subtract 1 first."),
    n("Half of x, then add 1.", "If x = 6, what is x/2 + 1?", 4, "6 ÷ 2 = 3, then 3 + 1 = 4.", "Divide first."),
    n("Undo the −6, then the ×2.", "Solve 2x − 6 = 0. What is x?", 3, "2x = 6, so x = 3.", "Add 6 first.")
  ]);

  add("graphs-coordinates", [
    c("x tells left or right. y tells up or down.", "Where is the point (0, −2)?", ["2 right", "2 up", "on the y-axis, 2 down", "on the x-axis, 2 right"], 2, "x is 0, so it sits on the y-axis, 2 steps down.", "x = 0 means no left or right."),
    n("Slope is rise ÷ run.", "What is the slope from (1, 2) to (4, 8)?", 2, "Rise 6, run 3, 6 ÷ 3 = 2.", "How much y grows for each step in x."),
    n("Put the x into the line.", "On y = 3x − 1, what is y when x = 2?", 5, "3 × 2 − 1 = 5.", "Multiply by 3, then subtract 1."),
    n("The y-intercept is y when x is 0.", "Where does y = −x + 4 cross the y-axis?", 4, "When x = 0, y = 4.", "Set x to 0."),
    c("A positive slope climbs as you look right. Zero stays flat.", "A line with slope 0 goes…", ["up to the right", "down to the right", "straight across", "straight up"], 2, "No rise, so the line is horizontal.", "Rise is 0.")
  ]);

  add("functions-basics", [
    n("The input goes where x is.", "If f(x) = 3x, what is f(4)?", 12, "3 × 4 = 12.", "Multiply the input by 3."),
    n("Subtract after you put the input in.", "If g(x) = x − 7, what is g(7)?", 0, "7 − 7 = 0.", "The input is 7."),
    n("Square the input. A negative times a negative is positive.", "If h(x) = x², what is h(−4)?", 16, "(−4) × (−4) = 16.", "Square means times itself."),
    n("Start at 10 and subtract the input.", "If f(x) = 10 − x, what is f(3)?", 7, "10 − 3 = 7.", "10 minus the input."),
    c("A function takes an input and hands back one output.", "The output of a function is…", ["the name of the function", "the result it gives back", "always a whole number", "the graph paper"], 1, "You put something in, and the function gives one result back.", "What comes out?"),
    n("Divide the input by 2.", "If f(x) = x/2, what is f(8)?", 4, "8 ÷ 2 = 4.", "Half of 8.")
  ]);

  add("sums-averages", [
    n("Add, then divide by how many numbers.", "What is the average of 1, 2, 3, 4 and 5?", 3, "The sum is 15. 15 ÷ 5 = 3.", "Sum ÷ count."),
    n("Σ means add them up. i goes 1, 2, 3.", "What is the sum of i from 1 to 3?", 6, "1 + 2 + 3 = 6.", "Add 1, 2 and 3."),
    n("The mean is the average, even when values repeat.", "What is the mean of 10, 10 and 40?", 20, "(10 + 10 + 40) ÷ 3 = 20.", "Add, then divide by 3."),
    n("Two numbers this time.", "What is the average of 5 and 15?", 10, "(5 + 15) ÷ 2 = 10.", "Sum ÷ 2."),
    n("A sum does not divide.", "What is the sum of 3, 3 and 3?", 9, "3 + 3 + 3 = 9.", "Add, don't divide."),
    n("Zeros still count as numbers.", "What is the mean of 0, 0 and 6?", 2, "(0 + 0 + 6) ÷ 3 = 2.", "There are 3 numbers.")
  ]);

  add("vectors", [
    c("Add each place on its own.", "What is [1, 2] + [3, 4]?", ["[4, 6]", "[3, 8]", "[1, 3]", "[4, 2]"], 0, "1 + 3 = 4 and 2 + 4 = 6.", "First with first, second with second."),
    c("Scaling multiplies every part.", "What is 2 · [3, 1]?", ["[5, 3]", "[6, 2]", "[3, 2]", "[6, 1]"], 1, "2 × 3 = 6 and 2 × 1 = 2.", "Multiply both parts by 2."),
    n("Length is the square root of the sum of squares.", "What is the length of [6, 8]?", 10, "√(36 + 64) = √100 = 10.", "6² + 8², then the square root."),
    n("A vector along one axis has an easy length.", "What is the length of [0, 5]?", 5, "√(0 + 25) = 5.", "Only the second part is non-zero."),
    c("Subtract each place.", "What is [4, 1] − [1, 1]?", ["[3, 0]", "[5, 2]", "[3, 1]", "[4, 0]"], 0, "4 − 1 = 3 and 1 − 1 = 0.", "Part by part.")
  ]);

  add("linear-combinations", [
    c("Scale each vector, then add.", "What is 2·[1, 0] + 3·[0, 1]?", ["[2, 3]", "[5, 1]", "[3, 2]", "[6, 0]"], 0, "2·[1, 0] = [2, 0] and 3·[0, 1] = [0, 3].", "Scale, then add."),
    n("A copy column adds no new direction.", "A table has 2 columns, and they are exact copies. What is the largest possible rank?", 1, "Both columns point the same way, so the rank is 1.", "Copies don't add a direction."),
    c("A linear combination is built only from scaling and adding.", "A linear combination of vectors is…", ["their product of lengths", "sums of scaled copies of them", "only their average", "the angle between them"], 1, "You scale each vector and add the results.", "Scale and add."),
    c("The same vector scaled and subtracted.", "What is 4·[1, 1] − [1, 1]?", ["[3, 3]", "[4, 1]", "[5, 5]", "[3, 1]"], 0, "4·[1, 1] = [4, 4], then minus [1, 1] is [3, 3].", "Scale first."),
    c("In a flat plane you only have two independent directions.", "Can three vectors in 2D all be independent?", ["Yes, always", "No", "Only if they are long", "Only if one is zero"], 1, "The third one has to be a mix of the first two.", "A plane has two directions."),
    n("Drop the copy. The other columns can still be independent.", "A table has 5 columns. One is an exact copy of another. What is the largest possible rank?", 4, "The copy adds nothing, so at most 4 directions remain.", "Ignore the copy.")
  ]);

  add("dot-product", [
    n("Multiply matching parts, then add.", "What is [1, 2] · [3, 4]?", 11, "1×3 + 2×4 = 3 + 8 = 11.", "Pair them up."),
    c("A dot product of 0 means a right angle, when neither vector is zero.", "What is [2, 0] · [0, 5], and are they perpendicular?", ["10, no", "0, yes", "7, no", "0, no"], 1, "2×0 + 0×5 = 0, so they meet at a right angle.", "Multiply matching parts."),
    n("Same vector with itself.", "What is [1, 1] · [1, 1]?", 2, "1×1 + 1×1 = 2.", "Two pairs of 1."),
    c("Cosine similarity is 1 when two vectors point the same way.", "Cosine similarity of [2, 0] and [8, 0] is…", ["0", "1", "0.5", "−1"], 1, "They both point right, so the angle is 0 and the cosine is 1.", "Same direction."),
    n("The second parts are zero.", "What is [4, 0] · [1, 0]?", 4, "4×1 + 0×0 = 4.", "Only the first parts count."),
    c("Check the dot product.", "[1, −1] · [2, 2] is 0. Are the vectors perpendicular?", ["Yes", "No", "Only if they are unit length", "Only in 3D"], 0, "1×2 + (−1)×2 = 0, so yes.", "Zero dot product.")
  ]);

  add("matrices", [
    n("Rows times columns is the number of entries.", "A matrix with 2 rows and 3 columns has how many entries?", 6, "2 × 3 = 6.", "Multiply the shape."),
    c("The inner sizes must match. The outer sizes are the result.", "What is the shape of a 2×3 matrix times a 3×4 matrix?", ["2×4", "3×3", "4×2", "not defined"], 0, "2×3 and 3×4 share the 3, so the result is 2×4.", "Outside numbers stay."),
    c("The identity matrix changes nothing.", "What is the identity times the vector [3, 4]?", ["[3, 4]", "[4, 3]", "[1, 1]", "[0, 0]"], 0, "Each part stays: 3 and 4.", "Identity means leave it."),
    n("For a diagonal matrix, multiply the diagonal entries.", "What is the determinant of [[1, 0], [0, 2]]?", 2, "1 × 2 − 0 × 0 = 2.", "Main diagonal: 1 and 2.")
  ]);

  add("linear-transformations", [
    c("The identity leaves every point where it is.", "Where does the identity send [5, 7]?", ["[5, 7]", "[7, 5]", "[1, 1]", "[0, 0]"], 0, "Nothing moves.", "Identity means no change."),
    c("The diagonal says how much each axis stretches.", "Which matrix stretches vertical distances by 4 and leaves horizontal alone?", ["[[4, 0], [0, 1]]", "[[1, 0], [0, 4]]", "[[4, 4], [0, 0]]", "[[0, 4], [4, 0]]"], 1, "x stays (1), y is multiplied by 4.", "The 4 belongs on y."),
    n("The absolute value of the determinant is the area scale.", "What is the area scale of [[3, 0], [0, 2]]?", 6, "det = 3 × 2 = 6, so areas grow by 6.", "Multiply the diagonal."),
    c("A determinant of 0 flattens the plane, so there is no undo.", "A matrix with determinant 0 is…", ["a rotation", "not invertible", "always the identity", "a stretch by 2"], 1, "Flattened areas cannot be un-flattened.", "No way back."),
    c("A minus on x flips left and right.", "Where does [[−1, 0], [0, 1]] send [2, 3]?", ["[−2, 3]", "[2, −3]", "[−2, −3]", "[3, 2]"], 0, "x flips sign, y stays.", "Only the first part flips."),
    n("Area uses the size of the determinant, not the sign.", "A matrix has determinant −3. By what factor do areas change?", 3, "The minus flips orientation. The area factor is 3.", "Drop the minus for area.")
  ]);

  add("linear-systems", [
    n("From the first equation, y = 5 − x.", "x + y = 5 and x = 2. What is y?", 3, "2 + y = 5, so y = 3.", "Subtract 2 from 5."),
    c("The second equation is the first one doubled, so it adds nothing new.", "How many solutions do x + y = 3 and 2x + 2y = 6 have?", ["none", "one", "infinitely many", "two"], 2, "They are the same line.", "Is the second a copy?"),
    c("One equation with two unknowns leaves a whole line of pairs.", "x + y = 4, and nothing else. The solutions are…", ["one pair", "a line of pairs", "none", "only x = 4, y = 4"], 1, "Any x works if y = 4 − x.", "You can pick x freely."),
    c("XᵀX is square, with one row per column of X.", "If X is 200×4, what is the shape of XᵀX?", ["200×200", "4×4", "200×4", "4×200"], 1, "4 columns, so 4×4.", "The 4 stays."),
    n("Subtract the equations.", "c + t = 5 and 2c + t = 8. What is c?", 3, "Subtract: c = 3. Then t = 2.", "The t cancels."),
    c("Parallel lines that are not the same never meet.", "x + y = 1 and x + y = 4 have…", ["one solution", "no solution", "infinitely many", "x = 4"], 1, "The same left side cannot be both 1 and 4.", "Same slope, different line.")
  ]);

  add("eigen", [
    n("Av = λv. Here A just multiplies by 3.", "A = [[3, 0], [0, 3]] and v = [1, 0]. What is the eigenvalue?", 3, "A[1, 0] = [3, 0] = 3·[1, 0].", "How many times v is Av?"),
    c("On a diagonal matrix, the eigenvalues sit on the diagonal.", "Eigenvalues of [[2, 0], [0, 5]]?", ["2 and 5", "0 and 0", "7 only", "10 only"], 0, "Av for [1, 0] is 2v, and for [0, 1] is 5v.", "Read the diagonal."),
    n("Share of variance is the big eigenvalue over the total.", "Eigenvalues 9 and 1. What fraction of the variance is in the first component?", 0.9, "9 ÷ (9 + 1) = 0.9.", "Part ÷ total."),
    n("The vector stays on the x-axis and grows by 4.", "A = [[4, 0], [0, 1]]. Eigenvalue for [1, 0]?", 4, "A[1, 0] = [4, 0] = 4·[1, 0].", "Look at the first diagonal entry."),
    c("An eigenvector is a direction the matrix does not rotate.", "An eigenvector is a vector that…", ["becomes longer or shorter but keeps its direction", "must be [1, 0]", "is always longer than 1", "is the determinant"], 0, "Av is a number times v, so the direction stays.", "Direction stays.")
  ]);

  add("svd", [
    n("Each kept value stores one number per row, per column, and the value itself.", "A 200×100 matrix, keeping k = 5. How many numbers is 5·(200 + 100 + 1)?", 1505, "5 × 301 = 1505.", "200 + 100 + 1, then times 5."),
    n("The other singular values are 0, so the first one is the whole energy.", "Singular values 10, 0, 0. What fraction of energy does the first one keep?", 1, "10² is the only non-zero energy.", "The zeros add nothing."),
    c("Singular values are lengths, so they are not negative.", "A singular value can be…", ["any negative number", "zero or positive", "only 1", "only a whole number"], 1, "They measure size, so the sign is dropped.", "A length is not negative."),
    n("k = 1 keeps one row-worth, one column-worth, and one value.", "A 10×10 matrix, k = 1. How many numbers are stored?", 21, "10 + 10 + 1 = 21.", "Add the two sides and 1."),
    n("Energy uses the squares of the singular values.", "Singular values 3 and 1. What fraction of the energy does the larger one keep?", 0.9, "3² = 9 and 1² = 1. 9 ÷ 10 = 0.9.", "Square, then part ÷ total."),
    c("A larger k keeps more of the original.", "Raising k in a truncated SVD…", ["always loses detail", "keeps more of the original", "makes the matrix square", "removes the largest value"], 1, "Each extra value puts a piece back.", "More pieces, more detail."),
    n("Same storage rule, smaller picture.", "A 50×20 matrix, k = 2. How many numbers is 2·(50 + 20 + 1)?", 142, "2 × 71 = 142.", "50 + 20 + 1, then times 2.")
  ]);

  add("norms", [
    n("L1 adds the absolute values.", "What is the L1 norm of [1, 2, 3]?", 6, "1 + 2 + 3 = 6.", "Add the sizes."),
    n("L2 is ordinary length.", "What is the L2 norm of [5, 12]?", 13, "√(25 + 144) = √169 = 13.", "Square, add, square root."),
    n("L∞ keeps only the biggest size.", "What is the L∞ norm of [1, −4, 2]?", 4, "The biggest absolute value is 4.", "Ignore the minus."),
    n("Manhattan distance counts blocks, like L1.", "How many blocks from [0, 0] to [3, −2]?", 5, "|3| + |−2| = 5.", "Add the absolute changes."),
    c("L1 shrinkage drives tiny weights all the way to zero.", "You want only a few features to stay non-zero. Which penalty?", ["L2 (ridge)", "L1 (lasso)", "neither changes zeros", "the determinant"], 1, "Lasso can set weights to exactly 0.", "The one that makes zeros."),
    n("Zeros add nothing.", "What is the L1 norm of [−2, 0, 2]?", 4, "2 + 0 + 2 = 4.", "Drop the signs, then add.")
  ]);

  add("distances", [
    n("Euclidean distance is ordinary straight-line length.", "Euclidean distance from [0, 0] to [3, 4]?", 5, "√(9 + 16) = 5.", "3-4-5 triangle."),
    n("Manhattan adds the absolute gaps.", "Manhattan distance from [0, 0] to [3, 4]?", 7, "3 + 4 = 7.", "No square root."),
    c("Same direction means cosine distance 0.", "Cosine distance between [2, 0] and [6, 0]?", ["0", "1", "4", "8"], 0, "They point the same way, so the angle is 0.", "Same direction."),
    n("Jaccard is shared items ÷ all items.", "A bought {milk, bread}. B bought {bread, tea}. Jaccard similarity?", 0.333, "Shared: bread. Union: milk, bread, tea. 1/3.", "1 shared, 3 altogether.", 0.02),
    c("A huge unit swamps a small one.", "Before Euclidean distance, features in different units should be…", ["left as they are", "scaled to a similar range", "turned into text", "sorted"], 1, "Otherwise income in dollars drowns age in years.", "Put them on one scale.")
  ]);

  add("sample-space", [
    n("Each flip doubles the list.", "How many outcomes if you flip a coin 4 times?", 16, "2⁴ = 16.", "2 × 2 × 2 × 2."),
    n("One head or two heads, out of four equally likely pairs.", "Two flips. P(exactly one head)?", 0.5, "HT and TH, so 2/4 = 0.5.", "List HH, HT, TH, TT."),
    n("Pairs that add to 2: only (1, 1).", "Two 6-sided dice. P(sum is 2)?", 0.0278, "1 way out of 36.", "Only double 1s.", 0.002),
    c("Probabilities of one outcome's classes must add to 1.", "P(red) = 0.5, P(blue) = 0.4, P(green) = 0.2, and exactly one colour is true. What's wrong?", ["Nothing", "They sum to 1.1", "They must be whole numbers", "Green is too small"], 1, "0.5 + 0.4 + 0.2 = 1.1, which is more than 1.", "Add them."),
    n("Order does not matter, so divide by the arrangements.", "How many ways to choose 3 features out of 5?", 10, "5×4×3 / (3×2×1) = 10.", "The same three in any order is one way.")
  ]);

  add("event-types", [
    c("One card cannot be two suits.", "Drawing one card: 'heart' and 'diamond' are…", ["independent", "mutually exclusive", "the same event", "complements of each other"], 1, "They cannot happen together.", "One suit only."),
    n("Multiply independent chances.", "P(tails and a 1 on a die)?", 0.0833, "(1/2) × (1/6) = 1/12.", "Coin times die.", 0.002),
    c("If one happening makes the other impossible, they are not independent.", "Are 'rain' and 'no rain' this afternoon independent?", ["Yes", "No"], 1, "If it rains, P(no rain) drops to 0.", "One tells you about the other."),
    n("Easier to compute the opposite.", "A request fails with probability 0.2. Two tries. P(at least one fails)?", 0.36, "P(none fail) = 0.8² = 0.64. 1 − 0.64 = 0.36.", "Start from none failing."),
    c("Mutually exclusive is about overlap. Independent is about information.", "Two events can be mutually exclusive and independent…", ["often", "never, unless one has probability 0", "only for dice", "only for coins"], 1, "If they cannot overlap, learning one happened kills the other.", "Overlap of zero breaks independence."),
    n("Complement: the rest of the probability.", "P(A) = 0.3. What is P(not A)?", 0.7, "1 − 0.3 = 0.7.", "One minus.")
  ]);

  add("probability-rules", [
    n("Add, then subtract the overlap once.", "P(A) = 0.5, P(B) = 0.4, P(both) = 0.1. What is P(A or B)?", 0.8, "0.5 + 0.4 − 0.1 = 0.8.", "Don't count the overlap twice."),
    n("Without putting the ball back, the second chance changes.", "A bag has 4 red and 1 blue. P(two reds in a row, without replacement)?", 0.6, "(4/5) × (3/4) = 12/20 = 0.6.", "After one red, 3 of 4 are red."),
    n("Weight each case by how common it is.", "80% of mail is normal and 20% is spam. The filter flags 10% of normal and 50% of spam. What fraction is flagged?", 0.18, "0.8×0.1 + 0.2×0.5 = 0.08 + 0.10 = 0.18.", "Each rate times its share."),
    n("Whole percents are fine: 30 means 30%.", "P(A) = 30%, P(B) = 20%, P(both) = 5%. P(A or B) as a decimal?", 0.45, "0.30 + 0.20 − 0.05 = 0.45.", "Turn percents into decimals first."),
    n("Independent tries multiply.", "A try succeeds with chance 0.5, twice. P(both succeed)?", 0.25, "0.5 × 0.5 = 0.25.", "Multiply."),
    n("At least one is 1 minus none.", "Chance 0.5, two tries. P(at least one success)?", 0.75, "1 − 0.5² = 0.75.", "None is 0.25."),
    n("The overlap cannot be larger than either event.", "P(A) = 0.2 and P(B) = 0.2. The largest possible P(both) is…", 0.2, "Both can't be more likely than A itself.", "It has to fit inside A.")
  ]);

  add("conditional-probability", [
    n("Shrink the world to the condition.", "200 visitors from an ad, 40 of them bought. P(buy | ad)?", 0.2, "40 ÷ 200 = 0.2.", "Only look at the ad visitors."),
    n("Now the condition is the buyers.", "50 buyers, and 20 of them came from the ad. P(ad | buy)?", 0.4, "20 ÷ 50 = 0.4.", "Only look at the buyers."),
    c("The sentence starts from the people who already have the result.", "'Most buyers used a coupon' is about…", ["P(coupon | buy)", "P(buy | coupon)", "P(buy)", "P(coupon)"], 0, "It starts from the buyers and asks who used a coupon.", "What is given?"),
    c("Compare the conditional chance with the overall chance.", "P(buy) = 0.1 and P(buy | ad) = 0.1. Buying and the ad are…", ["independent", "mutually exclusive", "impossible", "the same event"], 0, "The ad doesn't change the buying chance.", "Equal means no news."),
    n("Definition: joint ÷ condition.", "P(A and B) = 0.2 and P(B) = 0.5. What is P(A | B)?", 0.4, "0.2 ÷ 0.5 = 0.4.", "Divide by P(B)."),
    n("Swap carefully. This one is not the same number.", "P(A and B) = 0.2 and P(A) = 0.4. What is P(B | A)?", 0.5, "0.2 ÷ 0.4 = 0.5.", "Divide by P(A).")
  ]);

  add("bayes", [
    c("A rare condition plus a false-alarm rate means most alarms are false.", "A disease is in 1% of people. The test is imperfect. A positive test means…", ["you almost surely have it", "you should still check the base rate", "the test is useless", "the prior does not matter"], 1, "Many healthy people can still outnumber the few true cases.", "How common was it to start with?"),
    n("True positives ÷ all positives.", "Imagine 8 true positives and 12 false positives. What fraction of positives are truly sick?", 0.4, "8 ÷ 20 = 0.4.", "8 out of 20."),
    c("A higher starting rate means a positive is more believable.", "If the condition becomes much more common, P(sick | positive)…", ["falls", "stays exactly 9%", "rises", "becomes 0"], 2, "More of the positives are real ones.", "The prior went up."),
    n("Numerator is how spam gets flagged. Denominator is all flagged mail.", "P(spam) = 0.5, P(flag | spam) = 0.8, P(flag) = 0.5. P(spam | flag)?", 0.8, "(0.8 × 0.5) ÷ 0.5 = 0.8.", "Prior times likelihood, over P(flag)."),
    n("Count people, not percents, if that is easier.", "1000 people, 100 are sick, 90 of those test positive, and 90 healthy people also test positive. P(sick | positive)?", 0.5, "90 true ÷ (90 + 90) = 0.5.", "True positives ÷ all positives."),
    n("If nobody healthy is flagged, every positive is real.", "False alarms are 0, and some sick people test positive. P(sick | positive)?", 1, "Every positive comes from a sick person.", "No false alarms.")
  ]);

  add("distributions", [
    n("Count the outcomes with that many heads.", "P(X = 1) for 2 fair coin flips?", 0.5, "HT and TH, so 2/4 = 0.5.", "Two flips, one head."),
    n("Each prize times its chance, then add.", "A game pays 4 with probability 0.25, else 0. Expected payout?", 1, "4 × 0.25 = 1.", "Value times chance."),
    c("A fixed number of yes/no tries is binomial. A count in a time window is Poisson.", "The number of heads in 20 coin flips is…", ["Poisson", "binomial", "a single normal curve only", "uniform"], 1, "20 independent yes/no trials.", "Fixed number of flips."),
    n("Mean of a binomial is n times p.", "50 people, each buys with probability 0.2. Expected buyers?", 10, "50 × 0.2 = 10.", "n times p."),
    n("The 68–95–99.7 rule.", "About what percent of a normal curve lies within μ ± 1σ? (whole number)", 68, "About 68%.", "The first band."),
    c("A z-score counts standard deviations from the mean.", "A value equal to the mean has z-score…", ["1", "0", "−1", "it depends on σ"], 1, "(mean − mean) / σ = 0.", "No distance from the centre.")
  ]);

  add("descriptive-statistics", [
    n("Add, then divide by how many.", "Salaries 10, 20 and 30. What is the mean?", 20, "(10 + 20 + 30) ÷ 3 = 20.", "Sum ÷ 3."),
    n("The median is the middle after sorting.", "What is the median of 4, 1, 9?", 4, "Sorted: 1, 4, 9. The middle is 4.", "Sort first."),
    c("Spread is how far the numbers sit from each other.", "Which list has the larger spread?", ["[5, 5, 5]", "[1, 5, 9]", "they are equal", "spread needs a graph"], 1, "1 and 9 sit far from 5. The other list does not move.", "Which one wanders?"),
    n("Sample standard deviation uses n − 1.", "Values 1, 2, 3. The squared gaps from the mean 2 are 1, 0, 1. What is s? (divide by n − 1)", 1, "Sum of squares is 2. 2 ÷ 2 = 1, and √1 = 1.", "Divide by 2, then square root."),
    n("The upper fence is Q3 + 1.5 × IQR.", "Q1 = 10, Q3 = 20. Above what value is a point an outlier?", 35, "IQR = 10. 20 + 1.5 × 10 = 35.", "One and a half gaps above Q3.")
  ]);

  add("inferential-statistics", [
    c("More data, less wobble.", "A bigger sample usually makes the estimate of the mean…", ["less accurate", "more accurate", "exactly equal to one person", "useless"], 1, "The average of more people sits closer to the true mean.", "Noise averages out."),
    n("Standard error is σ ÷ √n.", "σ = 20 and n = 16. What is the standard error?", 5, "√16 = 4. 20 ÷ 4 = 5.", "Divide by the square root of n."),
    n("The standard error shrinks with √n, so quartering it needs 16 times the data.", "To make the standard error one quarter of what it is, you need how many times more data?", 16, "√16 = 4, so the error is divided by 4.", "You need a square."),
    c("The histogram of many sample means settles into a bell.", "As n grows, that histogram becomes…", ["wider and flat", "bell-shaped and narrower", "a single bar", "uniform"], 1, "The centre stays, and the wobble shrinks.", "Tighter bell."),
    n("A sample mean is the total divided by n.", "Ten people, total of their ages is 300. Sample mean?", 30, "300 ÷ 10 = 30.", "Total ÷ n."),
    c("The population is everyone you care about. The sample is who you actually measured.", "A sample is…", ["always the whole population", "the people you actually measured", "the standard error", "the hypothesis"], 1, "You rarely measure everyone.", "Who did you measure?")
  ]);

  add("confidence-intervals", [
    n("Margin is the critical value times the standard error.", "SE = 2. What is 1.96 × SE, to 2 decimals?", 3.92, "1.96 × 2 = 3.92.", "Almost 2 times the SE."),
    c("More data shrinks the interval. A higher confidence widens it.", "Which change makes a 95% interval narrower?", ["ask for 99% instead", "collect more data", "use a smaller sample", "ignore the mean"], 1, "A bigger n makes the standard error smaller.", "More measurements."),
    n("Half the width is the margin.", "An interval runs from 10 to 14. What is the margin of error?", 2, "The centre is 12, and 14 − 12 = 2.", "Half of 4."),
    c("The interval is random. The true mean is not.", "A 95% confidence interval means…", ["the true mean has a 95% chance of moving", "95% of intervals built this way would contain the true mean", "95% of the data lie inside it", "the sample mean is wrong 5% of the time"], 1, "Repeat the study and 95% of those intervals would cover the truth.", "It's about the method."),
    n("The interval is mean ± margin.", "Mean 50, margin 3. What is the upper end?", 53, "50 + 3 = 53.", "Add the margin."),
    n("And the lower end.", "Mean 50, margin 3. What is the lower end?", 47, "50 − 3 = 47.", "Subtract the margin.")
  ]);

  add("skewness-kurtosis", [
    c("A long tail to the right pulls the mean past the median.", "In a right-skewed list, usually…", ["mean < median", "mean > median", "mean = 0", "there is no median"], 1, "A few huge values drag the average up.", "The tail pulls the mean."),
    c("A pile at the high end and a tail to the low end is left skew.", "Most scores are 90–100 and a few are near 0. The shape is…", ["right-skewed", "left-skewed", "perfectly flat", "a binomial"], 1, "The tail points left, toward the low scores.", "Where is the long tail?"),
    c("High kurtosis means heavy tails: rare extremes happen more often.", "Excess kurtosis well above 0 means…", ["no outliers", "extremes are more common than a normal curve", "the mean is 0", "the data are a straight line"], 1, "The shoulders are thin and the tails are fat.", "Crashes and spikes."),
    n("log10(10) = 1, log10(100) = 2, log10(1000) = 3.", "What is log10(10) + log10(1000)?", 4, "1 + 3 = 4.", "Count the zeros."),
    c("Skew near 0 means the two sides match.", "A skewness of about 0 means the data are…", ["a long tail to the right", "roughly symmetric", "all equal to 0", "missing"], 1, "Neither side sticks out.", "Balanced."),
    n("A log pulls huge numbers in.", "log10(100) is…", 2, "10² = 100, so the log is 2.", "How many zeros after 1?")
  ]);

  add("hypothesis-testing", [
    n("Count the extreme outcomes and divide by all of them.", "P(10 heads in 10 fair flips) = 1/1024. As a decimal to 4 places?", 0.001, "1 ÷ 1024 ≈ 0.0010.", "One outcome out of 1024.", 0.0002),
    c("A tiny p-value is a poor fit to the fair-coin story.", "p = 0.001, and you used the usual 5% line. You…", ["keep the fair-coin claim", "reject the fair-coin claim", "need p above 1", "ignore the data"], 1, "0.001 is far below 0.05.", "Smaller than 5%."),
    c("The p-value assumes the null is true, then asks how surprising the data are.", "p = 0.20 means…", ["the null is 20% true", "data at least this extreme would happen 20% of the time if the null were true", "you must reject", "the effect is 20%"], 1, "It is a chance under the null, not the chance the null is true.", "Assume the null first."),
    c("A false alarm is rejecting a null that was actually true.", "You declare a winner, but the two versions are really the same. That is a…", ["Type I error", "Type II error", "a correct decision", "a sampling frame"], 0, "Type I is a false positive.", "You rejected a true null."),
    n("Each test has a 5% chance of a false alarm, and the tests are separate.", "20 independent tests, each at α = 0.05, and every null is true. How many false positives do you expect?", 1, "20 × 0.05 = 1.", "Count times the rate.")
  ]);

  add("statistical-tests", [
    c("Two separate groups, comparing averages.", "Average spend of new customers versus returning customers:", ["paired t-test", "two-sample t-test", "a single coin flip", "only a picture"], 1, "The people are different, so the groups are independent.", "Not the same people twice."),
    c("The same people, measured twice.", "Weight of 15 people before and after a diet:", ["two-sample t-test on different people", "paired t-test", "chi-square", "only the mean of day 1"], 1, "Each person is their own pair.", "Same people."),
    n("t is (mean − claim) ÷ (s / √n).", "Mean 20, claim 16, s = 8, n = 16. What is t?", 2, "SE = 8/4 = 2. (20 − 16) ÷ 2 = 2.", "Standard error first."),
    c("Counts in categories, two groupings.", "Does transport (bus, car, bike) differ by city (4 cities)?", ["a paired t-test", "chi-square test of independence", "a correlation of two numbers", "an eigenvalue"], 1, "Both variables are categories.", "A table of counts."),
    n("Each term is (observed − expected)² ÷ expected.", "Compute (30 − 20)² / 20.", 5, "10² = 100. 100 ÷ 20 = 5.", "Square the gap, then divide.")
  ]);

  add("correlation", [
    c("The sign says the direction. The size says the strength.", "r = 0.9 means…", ["a weak downward line", "a strong upward line", "no pattern", "a perfect curve"], 1, "Close to 1, and positive.", "Near +1."),
    n("r² is the share of variance lined up with the other variable.", "If r = 0.5, what share of variance is explained?", 0.25, "0.5² = 0.25.", "Square r."),
    c("A perfect curve can still have Pearson r near 0 if it is not a straight line.", "Points lie on a U-shape. Pearson r is often…", ["exactly 1", "near 0", "exactly −1", "bigger than 2"], 1, "Pearson only sees straight lines.", "A U is not a line."),
    c("Spearman uses ranks, so any strict increase gets ρ = 1.", "For y = x³, with x increasing, Spearman ρ is…", ["0", "exactly 1", "−1", "undefined"], 1, "The ranks stay in the same order.", "Ranks, not the raw curve."),
    c("A third thing can move both.", "Ice cream sales and sunburn rise together. The careful reading is…", ["ice cream causes sunburn", "a third factor, the weather, can drive both", "r must be 0", "they are the same variable"], 1, "Hot days lift both.", "Look for a hidden cause.")
  ]);

  add("linear-regression", [
    n("Put the size into the line.", "Price = 20 + 2 × size. What price for size 10?", 40, "20 + 20 = 40.", "2 × 10, then add 20."),
    n("Residual is actual minus predicted.", "The line says 40 and the sale was 45. Residual?", 5, "45 − 40 = 5.", "Actual minus line."),
    n("R² is 1 − SSres / SStot.", "SSres = 25 and SStot = 100. What is R²?", 0.75, "25/100 = 0.25, and 1 − 0.25 = 0.75.", "One minus the leftover share.")
  ]);

  add("test-assumptions", [
    c("The classic two-sample t-test wants independent groups, roughly bell-shaped data, and similar spreads.", "Which is not required?", ["independent groups", "both groups the same size exactly", "a numeric outcome", "roughly similar spreads, or use Welch"], 1, "The groups can have different sizes.", "Equal size is convenient, not required."),
    c("Before and after on the same person is a pair.", "You treat paired measurements as two independent groups. What went wrong?", ["the samples are paired, not independent", "the mean does not exist", "you need categories", "nothing"], 0, "Each person's two scores travel together.", "Same person twice."),
    c("Unequal spreads: don't pool them.", "The two groups have very different spreads. A better default is…", ["a paired test", "Welch's t-test", "to delete the larger group", "a chi-square"], 1, "Welch does not assume equal spreads.", "Don't force one shared spread."),
    n("Expected count is row total × column total ÷ grand total.", "Row total 40, column total 25, grand total 200. Expected count?", 5, "40 × 25 / 200 = 5.", "Multiply the totals, then divide.")
  ]);

  add("sampling", [
    c("Only the people who feel like answering show up.", "A link posted once, answered by whoever wants to, suffers from…", ["a perfect census", "voluntary-response bias", "too much stratification", "an eigenvalue"], 1, "The keen and the angry answer. Others stay quiet.", "Who bothers to click?"),
    n("Keep the same mix as the population.", "90% free, 10% premium. A stratified sample of 200. How many premium users?", 20, "0.10 × 200 = 20.", "Ten percent of 200."),
    c("stratify=y keeps the class mix in both the train and the test cut.", "A rare class keeps disappearing from the test cut. In scikit-learn you can set…", ["shuffle=False only", "stratify=y", "test size to 0", "the random seed to the label"], 1, "Each cut keeps the same share of each class.", "Ask the split to respect y."),
    c("Time runs forward. The test should be the future.", "Forecasting next month, you should…", ["shuffle every day into train and test", "train on earlier months and test on later months", "test on a random half of today", "drop the dates"], 1, "A random mix lets the model peek at the future.", "Past predicts future."),
    n("A simple random sample gives everyone the same chance.", "Population of 1000, sample of 100. Each person's chance of being picked?", 0.1, "100 ÷ 1000 = 0.1.", "Sample ÷ population."),
    c("A convenience sample is whoever is easy to reach.", "Surveying only your friends is…", ["a stratified sample", "a convenience sample", "a census", "a paired test"], 1, "Easy, and not the whole population.", "Whoever is nearby.")
  ]);

  add("nonparametric", [
    n("Sort, then number from 1.", "Values 8, 1, 4. What rank does 8 get (smallest = 1)?", 3, "Sorted: 1, 4, 8. The 8 is third.", "Sort first."),
    c("Several groups, and the scores are ranks or very skewed.", "Star ratings for 3 different menus:", ["a plain average only", "Kruskal–Wallis", "a coin flip", "linear regression of the stars on nothing"], 1, "Kruskal–Wallis compares ranks across several groups.", "More than two groups, ranked."),
    n("The p-value is the share of shuffles at least as extreme.", "400 of 10,000 shuffles were at least as extreme. p-value?", 0.04, "400 ÷ 10000 = 0.04.", "Extreme shuffles ÷ all shuffles."),
    c("Ranks throw away the exact gaps, which protects you from one huge number.", "A rank test is useful when…", ["one outlier would wreck the mean", "every value is already a perfect bell", "you need the exact mean", "the data are names of cities only"], 0, "A giant value becomes just 'the biggest', not a huge pull.", "Tame the outlier."),
    n("Average the two middle ranks when the count is even.", "Values 2 and 9. What is the median?", 5.5, "(2 + 9) ÷ 2 = 5.5.", "Halfway between them."),
    c("The sign test only asks which of a pair is larger.", "A sign test uses…", ["the exact size of each gap", "only which value in a pair is larger", "the normal table only", "the determinant"], 1, "Each pair is a plus or a minus.", "Direction, not size."),
    n("Tied values share the average of the ranks they cover.", "Two values tie for ranks 2 and 3. What rank does each get?", 2.5, "(2 + 3) ÷ 2 = 2.5.", "Average the ranks they share.")
  ]);

  add("derivatives", [
    n("Average speed is distance gained ÷ time taken.", "From t = 1 to t = 3, position goes from 4 to 10. Average speed?", 3, "(10 − 4) ÷ 2 = 3.", "Change in position ÷ change in time."),
    n("The derivative is the speed at one instant.", "f(x) = 4x. What is f′(x)?", 4, "Each step in x adds 4, so the slope is 4.", "A straight line's slope."),
    c("Bring the power down, then reduce it by 1.", "Derivative of x³?", ["3x²", "x²", "3x", "x³"], 0, "The 3 comes down, and the power becomes 2.", "Power rule."),
    n("The smallest point of a smooth bowl has slope 0.", "f(x) = x² − 4x. At what x is f smallest?", 2, "f′(x) = 2x − 4 = 0, so x = 2.", "Set the derivative to 0."),
    n("The best constant guess of a list is the mean.", "Loss is the average of (value − c)² for values 2, 4 and 6. Which c minimizes it?", 4, "The mean is 4.", "Use the average.")
  ]);

  add("partial-derivatives", [
    c("A partial derivative holds the other letters still.", "To compute ∂/∂x of x²y, treat y as…", ["another x", "a constant", "zero always", "the derivative itself"], 1, "y is a number you are not changing.", "Only x moves."),
    c("y comes along as a multiplier.", "What is ∂/∂x of x²y?", ["2xy", "x²", "2x", "y"], 0, "Derivative of x² is 2x, and y stays.", "Power rule on x."),
    n("Put the numbers in after the derivative.", "∂/∂y of 3xy at x = 2, y = 5?", 6, "∂/∂y = 3x, and 3 × 2 = 6.", "Treat x as constant."),
    n("Chain: the outside slope times the inside slope.", "L = (w − 4)². At w = 6, what is dL/dw?", 4, "2(w − 4) = 2 × 2 = 4.", "2 times the inside."),
    n("Hold b still.", "f = 2w + b. What is ∂f/∂w?", 2, "w's multiplier is 2. b is constant.", "The coefficient of w."),
    c("The other partial holds w still.", "f = 2w + b. What is ∂f/∂b?", ["2", "1", "0", "w"], 1, "b appears once, with multiplier 1.", "Coefficient of b.")
  ]);

  add("gradient", [
    c("The gradient is the list of partial derivatives.", "f(x, y) = x² + y². ∇f is…", ["[2x, 2y]", "[x, y]", "[2, 2]", "[x², y²]"], 0, "∂f/∂x = 2x and ∂f/∂y = 2y.", "One partial each."),
    c("Put the point into the gradient.", "∇f at (3, 1) for that f is…", ["[6, 2]", "[9, 1]", "[2, 2]", "[3, 1]"], 0, "2×3 = 6 and 2×1 = 2.", "Use the point."),
    c("Downhill is the opposite of the gradient.", "To decrease f fastest, step…", ["along ∇f", "along −∇f", "along the x-axis only", "at random"], 1, "The gradient points uphill.", "Flip it."),
    n("At a smooth minimum the slope is zero in every direction.", "At a minimum, the length of the gradient is…", 0, "Every partial is 0, so the length is 0.", "No slope left."),
    n("Length of a gradient uses the usual square root.", "∇f = [0, 6]. What is its length?", 6, "√(0 + 36) = 6.", "Only one part."),
    c("A zero gradient is a flat point. It might be a min, a max, or a saddle.", "∇f = [0, 0] means the point is…", ["always a minimum", "a critical point", "always a maximum", "outside the function"], 1, "You need a second test to know which kind.", "Flat, but which kind?")
  ]);

  add("gradient-descent", [
    n("One step: subtract learning rate times slope.", "L = θ², start at θ = 6, learning rate 0.25. Where are you after one step?", 3, "Slope is 2θ = 12. 6 − 0.25 × 12 = 3.", "New = old − rate × slope."),
    n("Same rule again from the new spot.", "From θ = 3, same loss and rate. After one more step?", 1.5, "Slope is 6. 3 − 0.25 × 6 = 1.5.", "Slope at 3 is 6."),
    c("A huge step jumps past the valley and can fly off.", "A learning rate that is too large…", ["always stops in one step", "can overshoot and diverge", "makes the loss a constant", "removes the data"], 1, "The update is too violent.", "Too big a step."),
    c("Rate 1 on θ² flips the sign and keeps the size.", "L = θ², rate 1, start at 3. The next value is…", ["0", "−3", "6", "1"], 1, "Slope is 6. 3 − 6 = −3. Then it flips back.", "It bounces."),
    n("An epoch is one pass. Steps are data ÷ batch.", "20,000 rows, batch size 200. How many steps in one epoch?", 100, "20000 ÷ 200 = 100.", "Rows ÷ batch.")
  ]);

  add("chain-rule", [
    c("Outside derivative times inside derivative.", "Derivative of (2x + 1)²?", ["2(2x + 1)", "4(2x + 1)", "(2x + 1)", "4x"], 1, "Outside: 2(2x+1). Inside: 2. Together 4(2x+1).", "Outside times inside."),
    n("Put x in after the derivative.", "y = (2x + 1)². dy/dx at x = 1?", 12, "4(2×1 + 1) = 4 × 3 = 12.", "Use the derivative, then the point."),
    n("σ′(z) = σ(z)(1 − σ(z)).", "σ(0) = 0.5. What is σ′(2)? You are told σ(2) = 0.88.", 0.1056, "0.88 × 0.12 = 0.1056.", "p times (1 − p).", 0.01),
    n("Eight factors of 1/2.", "Each of 8 layers multiplies the gradient by at most 1/2. Largest possible product? (0.0039 is close enough)", 0.00390625, "(1/2)⁸ = 1/256 ≈ 0.0039.", "Halve eight times.", 0.0005),
    c("The chain rule is why backpropagation can cross many layers.", "Backprop uses the chain rule to…", ["skip the loss", "send a derivative back through each layer", "delete the weights", "sort the data"], 1, "Each layer contributes a factor.", "Multiply the local slopes."),
    n("A sum inside, then a square.", "Derivative of (x + x)² at x = 1?", 8, "Inside is 2x, so (2x)² = 4x², derivative 8x, at 1 is 8.", "Simplify first.")
  ]);

  add("jacobian-hessian", [
    c("Rows are outputs. Columns are inputs.", "f goes from R⁴ to R². Jacobian shape?", ["4×2", "2×4", "4×4", "2×2"], 1, "2 outputs, 4 inputs.", "Outputs by inputs."),
    c("Each entry is one partial.", "f(x, y) = [x + y, x]. The Jacobian is…", ["[[1, 1], [1, 0]]", "[[1, 0], [0, 1]]", "[[x, y], [1, 0]]", "a single number"], 0, "First output: 1 and 1. Second: 1 and 0.", "One row per output."),
    n("Differentiate the first derivative again.", "f = 3y². What is f_yy?", 6, "First ∂/∂y is 6y, then 6.", "Power rule twice."),
    c("Eigenvalues of both signs mean a saddle.", "Hessian eigenvalues 3 and −1. The point is…", ["a minimum", "a maximum", "a saddle", "not a critical point"], 2, "One direction bends up, the other bends down.", "Mixed signs."),
    n("A square function in one variable has a 1×1 Hessian.", "f(x) = 5x². The second derivative is…", 10, "First derivative 10x, second is 10.", "Power rule twice."),
    c("The Hessian is always square.", "The Hessian of a function with 3 inputs has shape…", ["3×1", "1×3", "3×3", "2×3"], 2, "One second derivative for every pair of inputs.", "Inputs by inputs.")
  ]);

  add("integrals-auc", [
    n("The antiderivative of x² is x³/3.", "∫ from 0 to 3 of x² dx, as a decimal?", 9, "3³/3 − 0 = 9.", "Plug in the ends."),
    n("The antiderivative of 2x is x².", "∫ from 0 to 4 of 2x dx?", 16, "4² − 0 = 16.", "x² at 4."),
    n("A flat density of height 0.1 from 0 to 10.", "P(between 1 and 4)?", 0.3, "Width 3 times height 0.1 = 0.3.", "Area of the slice."),
    c("AUC is a ranking score, not a threshold.", "AUC = 0.5 means…", ["a perfect ranker", "no better than chance", "every positive is caught", "the model always says yes"], 1, "A random positive outranks a random negative half the time.", "A coin flip."),
    n("Add the slice areas.", "Two slices, areas 0.2 and 0.5. Total area?", 0.7, "0.2 + 0.5 = 0.7.", "Add."),
    c("More slices of a curve make the trapezoid estimate tighter.", "Using more trapezoids usually…", ["increases the error", "decreases the error", "changes the true area", "removes the function"], 1, "The pieces hug the curve more closely.", "Thinner slices.")
  ]);
})();
