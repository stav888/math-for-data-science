// Beginner -> Advanced -> Expert explanations: number theory (own wording).
// Inspired by common factorization / irrational-number syllabi; all text and examples original.
(function () {
  const R = String.raw, C = G.choice;
  const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

  LV("factorization", {
    page: R`
      <section class="lvp-sec lvp-hero">
        <h2>Break a number into its building blocks</h2>
        <p>Every whole number above 1 is either prime or a product of primes. A factor tree pulls it apart until only primes are left. That one idea makes divisibility, HCF and LCM quick.</p>
        <div class="lvw" data-lvw="factorTree"></div>
      </section>
      <section class="lvp-sec">
        <h2>Divisibility shortcuts</h2>
        <p>You do not need to divide to know whether a number is a multiple of 2, 3, 5 or 9. Look at the last digit, or add the digits. Click a chip to see why.</p>
        <div class="lvw" data-lvw="divisibility"></div>
      </section>
      <section class="lvp-sec">
        <h2>Highest common factor and lowest common multiple</h2>
        <p>HCF is the biggest number that divides both. LCM is the smallest number both divide into. With prime factors you read both straight off the tree.</p>
        <div class="lvw" data-lvw="hcfLcm"></div>
      </section>
      <section class="lvp-sec">
        <h2>Where you will meet this</h2>
        <p>Simplifying a fraction uses the HCF: $\frac{18}{24}$ becomes $\frac{3}{4}$ because the HCF is 6. Adding fractions uses the LCM as the common bottom. Splitting data into equal groups uses factors too.</p>
      </section>
      <section class="lvp-sec">
        <h2>Keep these four</h2>
        <ol class="lvp-recap">
          <li>A prime has exactly two factors: 1 and itself.</li>
          <li>Every number above 1 is a unique product of primes.</li>
          <li>Divisibility rules save you the long division.</li>
          <li>HCF divides both; LCM both divide into it.</li>
        </ol>
      </section>`,
    b: { h: "Factors, multiples and prime numbers", steps: [
      { h: "Factors come in pairs", t: R`
        <p>A <b>factor</b> divides a number exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12, because each divides 12 with no remainder. They pair up: $1\times12$, $2\times6$, $3\times4$.</p>
        <p>A <b>multiple</b> of 12 is what you get when you multiply 12 by a whole number: 12, 24, 36, 48…</p>`,
        q: N("How many factors does 12 have?", 6, "The factors are 1, 2, 3, 4, 6 and 12, so 6 in total.", "List the factor pairs: 1×12, 2×6, 3×4.") },
      { h: "Prime or composite", t: R`
        <p>A <b>prime</b> number has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13… A <b>composite</b> number has more. The number 1 is neither.</p>
        <p>Prime numbers are the building blocks of every other whole number.</p>`,
        q: C("Which of these is prime?", ["9", "15", "17", "21"], 2, "17 has only the factors 1 and 17. The others divide further.", "Try dividing by 2, 3 and 5.") },
      { h: "A factor tree", t: R`
        <p>Split a number into any two factors, then keep splitting until every leaf is prime. For 48: $48 = 6 \times 8 = (2\times3)\times(2\times4) = 2\times3\times2\times2\times2$. So $48 = 2^4 \times 3$.</p>
        <div class="lvw" data-lvw="factorTree"></div>`,
        q: C("What is 48 written as a product of primes?", ["$2^4 \times 3$", "$2^3 \times 6$", "$4 \times 12$", "$2^2 \times 3^2$"], 0, "48 = 2 × 2 × 2 × 2 × 3 = 2^4 × 3.", "Keep splitting until every factor is prime.") },
      { h: "Divisibility without dividing", t: R`
        <ul>
          <li><b>2:</b> last digit is even.</li>
          <li><b>3:</b> the digits add to a multiple of 3.</li>
          <li><b>5:</b> last digit is 0 or 5.</li>
          <li><b>9:</b> the digits add to a multiple of 9.</li>
          <li><b>10:</b> last digit is 0.</li>
        </ul>
        <div class="lvw" data-lvw="divisibility"></div>`,
        q: C("Is 132 divisible by 3?", ["No, it is odd", "Yes, because 1+3+2 = 6", "No, because it ends in 2", "Only if it ends in 0"], 1, "1 + 3 + 2 = 6, a multiple of 3, so 132 is divisible by 3.", "Add the digits.") },
      { h: "Practice that never runs out", t: R`
        <p>Make another factor tree. A wrong answer gives a hint; the full solution is one click away.</p>
        <div class="lvw" data-lvw="factorTree"></div>`,
        q: N("What is the smallest prime factor of 91?", 7, "91 = 7 × 13, so the smallest prime factor is 7.", "Try 2, 3, 5, then 7.") }
    ] },
    a: { h: "HCF, LCM and simplifying fractions", steps: [
      { h: "Highest common factor", t: R`
        <p>The <b>HCF</b> (or GCD) is the largest number that divides two numbers exactly. For 24 and 36: $24 = 2^3\times3$, $36 = 2^2\times3^2$. Take the smaller power of each prime: $2^2\times3 = 12$.</p>
        <div class="lvw" data-lvw="hcfLcm"></div>`,
        q: N("What is the HCF of 24 and 36?", 12, "The common prime factors give 2² × 3 = 12.", "Take the lowest power of each shared prime.") },
      { h: "Lowest common multiple", t: R`
        <p>The <b>LCM</b> is the smallest number that both divide into. Take the larger power of each prime: for 24 and 36, $2^3\times3^2 = 72$.</p>`,
        q: N("What is the LCM of 24 and 36?", 72, "2³ × 3² = 8 × 9 = 72.", "Take the highest power of each prime.") },
      { h: "Simplifying a fraction", t: R`
        <p>Divide the top and bottom by their HCF. $\frac{18}{24}$: HCF is 6, so it becomes $\frac{3}{4}$. A fraction is in lowest terms when the HCF of top and bottom is 1.</p>`,
        q: C("Simplify 18/24 to lowest terms.", ["9/12", "3/4", "6/8", "2/3"], 1, "Divide both by their HCF, 6: 18/6 = 3 and 24/6 = 4.", "What is the biggest number dividing 18 and 24?") },
      { h: "Adding fractions needs the LCM", t: R`
        <p>$\frac{1}{6} + \frac{1}{8}$: the LCM of 6 and 8 is 24. Rewrite as $\frac{4}{24} + \frac{3}{24} = \frac{7}{24}$. The LCM gives the smallest common bottom.</p>`,
        q: N("What is 1/6 + 1/8? Give the numerator of the answer over 24.", 7, "LCM of 6 and 8 is 24. 1/6 = 4/24 and 1/8 = 3/24, so the sum is 7/24.", "Convert both to twenty-fourths.") }
    ] },
    e: { h: "Unique factorization and the sieve", steps: [
      { h: "The fundamental theorem of arithmetic", t: R`
        <p>Every whole number above 1 has <b>exactly one</b> prime factorization, apart from the order of the factors. $60 = 2^2\times3\times5$, and no other primes give 60. This is why factor trees always end at the same leaves.</p>`,
        q: C("Why does every factor tree for 60 end at the same primes?", ["Because the tree has a fixed height", "Prime factorization is unique", "Because 60 is even", "It does not; it depends on the first split"], 1, "The fundamental theorem of arithmetic guarantees a unique product of primes.", "Order can change, the primes cannot.") },
      { h: "The sieve of Eratosthenes", t: R`
        <p>To find all primes up to 30, cross out multiples of 2, then 3, then 5. What survives is prime. You only need to test divisors up to $\sqrt{n}$: a factor larger than that has a partner smaller than it.</p>`,
        q: C("When testing whether 97 is prime, up to which number must you check divisors?", ["48", "9", "96", "97"], 1, "√97 is about 9.8, so checking primes up to 9 is enough.", "You only need divisors up to the square root.") },
      { h: "Why divisibility rules work", t: R`
        <p>The rule for 3 works because $10 \equiv 1 \pmod 3$, so a number and the sum of its digits have the same remainder on division by 3. The rule for 4 looks at the last two digits because 100 is divisible by 4.</p>`,
        q: C("Why does the divisibility rule for 3 work?", ["Because 10 leaves remainder 1 when divided by 3", "Because 10 is divisible by 3", "Because numbers ending in 3 are divisible by 3", "It only works for even numbers"], 0, "Since 10 ≡ 1 mod 3, each digit contributes its face value to the remainder.", "Think about what 10 leaves behind.") },
      { h: "Practice that never runs out", t: R`
        <p>Find the HCF and LCM of a new pair. Notice how HCF × LCM = the product of the two numbers.</p>
        <div class="lvw" data-lvw="hcfLcm"></div>`,
        q: N("If two numbers have HCF 6 and LCM 72, and one of them is 24, what is the other?", 18, "HCF × LCM = product, so 6 × 72 = 24 × other, giving other = 18.", "HCF × LCM equals the product of the numbers.") }
    ] }
  });

  LV("irrational-numbers", {
    page: R`
      <section class="lvp-sec lvp-hero">
        <h2>Numbers that never settle into a repeating pattern</h2>
        <p>A rational number is a fraction. Its decimal either stops or repeats forever. An irrational number is not a fraction: its decimal goes on forever without a repeating block. Enter a fraction and watch which kind you get.</p>
        <div class="lvw" data-lvw="decimal"></div>
      </section>
      <section class="lvp-sec">
        <h2>Turning a fraction into a decimal</h2>
        <p>Divide the top by the bottom. $\frac{1}{4} = 0.25$ stops; $\frac{1}{3} = 0.333\ldots$ repeats. Both are rational because both are fractions.</p>
        <div class="lvw" data-lvw="decimal"></div>
      </section>
      <section class="lvp-sec">
        <h2>Famous irrational numbers</h2>
        <p>$\sqrt{2}$, $\sqrt{3}$ and $\pi$ are irrational. A square root of a whole number is either a whole number or irrational, never a neat fraction in between.</p>
        <div class="lvw" data-lvw="bracket"></div>
      </section>
      <section class="lvp-sec">
        <h2>Where you will meet this</h2>
        <p>Data is often rounded to a few decimals. Knowing that a value cannot be written exactly as a fraction explains why floating-point arithmetic leaves tiny differences. It also explains why $\sqrt{2}$ in a distance formula never lands on a tidy decimal.</p>
      </section>
      <section class="lvp-sec">
        <h2>Keep these four</h2>
        <ol class="lvp-recap">
          <li>Rational = a fraction; its decimal stops or repeats.</li>
          <li>Irrational = not a fraction; its decimal never repeats.</li>
          <li>A long decimal is not automatically irrational: check for a repeating block.</li>
          <li>$\sqrt{n}$ is rational only when n is a perfect square.</li>
        </ol>
      </section>`,
    b: { h: "Rational numbers and decimals", steps: [
      { h: "Three ways to write one number", t: R`
        <p>A rational number can be written as a fraction $\frac{a}{b}$ with whole numbers on top and bottom. The same number can be a decimal or a percent: $\frac{1}{2} = 0.5 = 50\%$.</p>`,
        q: C("Which of these is a rational number?", ["$\\sqrt{2}$", "$\\pi$", "$\\frac{3}{7}$", "A decimal that never repeats"], 2, "3/7 is a fraction, so it is rational.", "Look for a fraction of two whole numbers.") },
      { h: "Stops or repeats", t: R`
        <p>Divide the top by the bottom. $\frac{1}{4} = 0.25$ stops. $\frac{2}{3} = 0.666\ldots$ repeats. Either way it is rational, because it came from a fraction.</p>
        <div class="lvw" data-lvw="decimal"></div>`,
        q: C("The decimal 0.121212… is…", ["irrational", "rational", "a whole number", "not a real number"], 1, "It repeats the block 12, so it can be written as a fraction (4/33).", "A repeating decimal is always rational.") },
      { h: "Which fractions stop?", t: R`
        <p>After reducing, a fraction stops exactly when its bottom has no prime factors except 2 and 5. So $\frac{3}{8}$ stops (8 = 2³) but $\frac{1}{6}$ repeats (6 has a factor 3).</p>`,
        q: C("Which fraction has a terminating decimal?", ["$\\frac{1}{6}$", "$\\frac{1}{7}$", "$\\frac{3}{8}$", "$\\frac{2}{9}$"], 2, "The denominator 8 = 2³ uses only 2s, so 3/8 = 0.375 stops.", "Look at the prime factors of the bottom.") },
      { h: "Practice that never runs out", t: R`
        <p>Try more fractions and watch the decimal. Look for the repeating block.</p>
        <div class="lvw" data-lvw="decimal"></div>`,
        q: N("What is 1/4 as a decimal?", 0.25, "1 divided by 4 is 0.25, which stops.", "Divide 1 by 4.") }
    ] },
    a: { h: "Irrational numbers and square roots", steps: [
      { h: "Numbers that are not fractions", t: R`
        <p>An <b>irrational</b> number cannot be written as a fraction of two whole numbers. Its decimal never stops and never repeats. $\sqrt{2} = 1.41421\ldots$ and $\pi = 3.14159\ldots$ are irrational.</p>`,
        q: C("What makes a number irrational?", ["It is very large", "Its decimal never stops or repeats", "It has a square root", "It is negative"], 1, "An irrational decimal goes on forever with no repeating block.", "Think about the decimal, not the size.") },
      { h: "Square roots of whole numbers", t: R`
        <p>For a whole number n, $\sqrt{n}$ is either a whole number (when n is a perfect square) or irrational. There is no in-between. $\sqrt{49} = 7$, but $\sqrt{20}$ is irrational.</p>
        <div class="lvw" data-lvw="bracket"></div>`,
        q: C("Which of these is irrational?", ["$\\sqrt{36}$", "$\\sqrt{49}$", "$\\sqrt{20}$", "$\\sqrt{100}$"], 2, "20 is not a perfect square, so √20 is irrational. The others are 6, 7 and 10.", "Which number is not a perfect square?") },
      { h: "Bracketing a root", t: R`
        <p>To place $\sqrt{20}$, compare squares: $4^2 = 16$ and $5^2 = 25$. Since 20 lies between them, $\sqrt{20}$ lies between 4 and 5.</p>
        <div class="lvw" data-lvw="bracket"></div>`,
        q: N("Between which two whole numbers does √50 lie? Give the smaller one.", 7, "7² = 49 and 8² = 64, so √50 is between 7 and 8.", "Find the perfect squares around 50.") },
      { h: "A long decimal is not proof", t: R`
        <p>Seeing many decimal places is not enough to call a number irrational. $\frac{1}{17}$ has a long repeating block but is rational. You must prove no fraction exists, as the Greeks did for $\sqrt{2}$.</p>`,
        q: C("A decimal shows 50 digits with no obvious pattern. Is it certainly irrational?", ["Yes, long means irrational", "No, the repeating block may be longer than 50 digits", "Yes, unless it is π", "Only if it is negative"], 1, "A rational fraction can have a very long repeating block. No finite peek proves irrationality.", "Think of 1/17 with its long repeat.") }
    ] },
    e: { h: "Why √2 is irrational and the real line", steps: [
      { h: "A proof by contradiction", t: R`
        <p>Suppose $\sqrt{2} = \frac{a}{b}$ in lowest terms. Then $a^2 = 2b^2$, so $a$ is even: $a = 2k$. Substituting gives $4k^2 = 2b^2$, so $b^2 = 2k^2$ and $b$ is even too. Both even contradicts "lowest terms". So no such fraction exists.</p>`,
        q: C("In the proof that √2 is irrational, what contradiction is reached?", ["That 2 is not a number", "That a and b are both even though the fraction was lowest terms", "That a must equal b", "That the decimal stops"], 1, "Both a and b turn out even, which cannot happen if a/b was reduced.", "Track the evenness from a to b.") },
      { h: "Rational numbers are dense", t: R`
        <p>Between any two rational numbers there is another rational: take their average. Yet the irrationals fill the gaps. The real line is made of both kinds, with irrationals actually being far more numerous.</p>`,
        q: C("Which number lies between 1/3 and 1/2?", ["$\\frac{5}{12}$", "$\\frac{2}{5}$", "$\\frac{3}{5}$", "$\\frac{1}{4}$"], 0, "The average of 1/3 and 1/2 is 5/12, which lies between them.", "Average the two fractions.") },
      { h: "Floating point in a computer", t: R`
        <p>A computer stores only finitely many binary digits, so even a rational like 0.1 is stored approximately. That is why $0.1 + 0.2$ may show as 0.30000000000000004. Irrational numbers can never be stored exactly at all.</p>`,
        q: C("Why can a computer not store √2 exactly?", ["It is negative", "It needs infinitely many non-repeating digits", "Computers only store integers", "Because it is a fraction"], 1, "An infinite non-repeating decimal cannot fit in finitely many digits.", "Think about how many digits it would need.") },
      { h: "Practice that never runs out", t: R`
        <p>Keep bracketing roots. The skill is finding the two perfect squares around a number.</p>
        <div class="lvw" data-lvw="bracket"></div>`,
        q: N("What is the smallest whole number greater than √120?", 11, "10² = 100 and 11² = 121, so √120 is just under 11. The smallest whole number above it is 11.", "Which perfect square is just above 120?") }
    ] }
  });
})();
