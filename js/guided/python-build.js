// "Build the code" exercises: tap the pieces to fill the gaps in a short program.
// Added to the guided lessons (the page shows 5 of each lesson's exercises at a time and shuffles them).
(function () {
const B = (id, intro, template, tokens, answer, explain, hint, out) => {
  const steps = GUIDED[id];
  if (!steps) throw new Error("build exercise: no guided lesson " + id);
  const ask = G.build("Tap the pieces to fill the gaps.", template, tokens, answer, explain, hint, [explain]);
  ask.out = out;   // what the finished program prints (checked by tools/check_practice.py)
  steps.push({ t: "<p><b>Build the code.</b> " + intro + "</p>", ask });
};

B("python-basics", "Print the total price of 3 shirts that cost 20 each.",
  "price = 20\ncount = 3\n___(price ___ count)",
  ["*", "print", "+", "input"], ["print", "*"], "print shows a value and * multiplies.", "Which word shows a value on screen?", "60");
B("python-basics", "Store your name in a variable and show it.",
  "name = ___\nprint(___)",
  ["\"Dana\"", "name", "Dana", "\"name\""], ["\"Dana\"", "name"], "Text goes in quotes. The variable name is used without quotes.", "Text needs quotes.", "Dana");
B("py-if", "Print \"adult\" when the age is 18 or more.",
  "age = 25\n___ age ___ 18:\n    print(\"adult\")",
  ["if", ">=", "for", "=", "<"], ["if", ">="], "if starts a decision and >= means at least.", "Which word starts a decision?", "adult");
B("py-loops", "Add up the numbers 1 to 4 with a loop.",
  "total = 0\nfor n in ___(1, ___):\n    total += n\nprint(total)",
  ["5", "range", "4", "len"], ["range", "5"], "range stops before its end value, so the end is 5.", "The end of range is not included.", "10");
B("python-lists", "Add an item to the end of a list and print how many items there are.",
  "tasks = [\"read\", \"write\"]\ntasks.___(\"test\")\nprint(___(tasks))",
  ["append", "len", "add", "count"], ["append", "len"], "append adds one item and len counts them.", "Which method adds to the end?", "3");
B("py-dicts", "Read the price of tea from a dictionary, with 0 if it is missing.",
  "prices = {\"tea\": 7}\nprint(prices.___(\"tea\", ___))",
  ["get", "0", "find", "None"], ["get", "0"], "get returns the default when the key is missing.", "Which method has a default value?", "7");
B("py-functions", "Write a function that doubles a number.",
  "def double(n):\n    ___ n * ___\n\nprint(double(21))",
  ["return", "2", "print", "3"], ["return", "2"], "return sends the result back to the caller.", "How does a function hand back a value?", "42");
B("py-comprehensions", "Build a list of the squares of 1 to 4.",
  "squares = [n ___ 2 for n in ___(1, 5)]\nprint(squares)",
  ["**", "range", "*", "len"], ["**", "range"], "** is the power, range(1, 5) gives 1 to 4.", "Which operator is the power?", "[1, 4, 9, 16]");
B("py-strings", "Show a greeting with an f-string.",
  "name = \"Noa\"\nprint(___\"Hello, {___}!\")",
  ["f", "name", "r", "\"name\""], ["f", "name"], "An f before the quotes lets you put a variable inside braces.", "Which letter starts an f-string?", "Hello, Noa!");

B("py-operators", "Turn 135 minutes into whole hours and the minutes that are left.",
  "minutes = 135\nprint(minutes ___ 60, minutes ___ 60)",
  ["//", "%", "/", "**"], ["//", "%"], "// gives the whole hours (2) and % gives the remainder (15).", "One drops the fraction, one gives the remainder.", "2 15");
B("py-operators", "Use a one-line decision to label a score.",
  "score = 71\nlabel = \"pass\" ___ score >= 60 ___ \"fail\"\nprint(label)",
  ["if", "else", "elif", "or"], ["if", "else"], "value if condition else other value.", "Read it as: pass if the score is high, else fail.", "pass");
B("py-match", "Pick a message for a status code with match.",
  "code = 404\n___ code:\n    case 200:\n        print(\"ok\")\n    case 404:\n        print(\"missing\")\n    case ___:\n        print(\"other\")",
  ["match", "_", "switch", "else"], ["match", "_"], "match starts the block and _ catches everything else.", "The catch-all is a single underscore.", "missing");
B("py-slicing", "Take the last two items of a list.",
  "nums = [10, 20, 30, 40]\nprint(nums[___:])\nnums.___(0)\nprint(nums)",
  ["-2", "reverse", "2", "pop"], ["-2", "pop"], "-2: starts two from the end, and pop(0) removes the first item.", "Negative numbers count from the end.", "[30, 40]\n[20, 30, 40]");
B("py-slicing", "Split a list into the first item and the rest.",
  "head, ___rest = [4, 5, 6]\nprint(___)",
  ["*", "rest", "head", "&"], ["*", "rest"], "The star collects whatever is left into a list.", "Which symbol collects the rest?", "[5, 6]");
B("py-dict-set", "Find the names that came on both days.",
  "mon = {\"dana\", \"avi\"}\ntue = {\"avi\", \"lior\"}\nprint(mon ___ tue)",
  ["&", "|", "-", "+"], ["&"], "& keeps only what is in both sets.", "Which symbol means in both?", "{'avi'}");
B("py-dict-set", "Group words by their first letter.",
  "groups = {}\nfor w in [\"tea\", \"toast\"]:\n    groups.___(w[0], []).___(w)\nprint(groups)",
  ["setdefault", "append", "get", "add"], ["setdefault", "append"], "setdefault creates the empty list once, append adds to it.", "First make sure the list exists.", "{'t': ['tea', 'toast']}");
B("py-iterators", "Take the next value from an iterator.",
  "it = ___([7, 8, 9])\n___(it)\nprint(next(it))",
  ["iter", "next", "list", "range"], ["iter", "next"], "iter makes the iterator and next takes a value from it.", "Which function starts an iterator?", "8");
B("py-iterators", "Pair names with ages.",
  "names = [\"Dana\", \"Avi\"]\nages = [31, 27]\nprint(dict(___(names, ___)))",
  ["zip", "ages", "names", "enumerate"], ["zip", "ages"], "zip pairs the two lists item by item.", "Which function pairs two lists?", "{'Dana': 31, 'Avi': 27}");
B("py-closures", "Make a function that remembers a multiplier.",
  "def maker(k):\n    def mult(x):\n        return x * ___\n    ___ mult\n\nprint(maker(3)(5))",
  ["k", "return", "x", "print"], ["k", "return"], "The inner function remembers k, and the outer returns it.", "What does the inner function remember?", "15");
B("py-closures", "Count calls with a closure.",
  "def counter():\n    n = 0\n    def tick():\n        ___ n\n        n += 1\n        return n\n    return tick\n\nt = counter()\nt()\nprint(t())",
  ["nonlocal", "global", "local", "def"], ["nonlocal"], "nonlocal lets the inner function change the outer variable.", "Which word reaches the outer variable?", "2");
B("py-oop-more", "Add a property that works like an attribute.",
  "class Rect:\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n\n    ___\n    def area(self):\n        return self.w ___ self.h\n\nprint(Rect(6, 7).area)",
  ["@property", "*", "@classmethod", "+"], ["@property", "*"], "@property lets you read area without brackets.", "No brackets when reading, so which decorator?", "42");
B("py-oop-more", "Call the parent's method from a child class.",
  "class A:\n    def hi(self):\n        return 1\n\nclass B(A):\n    def hi(self):\n        return ___.hi() + ___\n\nprint(B().hi())",
  ["super()", "10", "self", "A.B"], ["super()", "10"], "super() reaches the parent's version of the method.", "Which call gives you the parent?", "11");
B("py-with", "Read a file and close it automatically.",
  "path = \"notes.txt\"\nopen(path, \"w\").write(\"hi\")\n___ open(path) ___ f:\n    print(f.read())",
  ["with", "as", "for", "in"], ["with", "as"], "with ... as f closes the file when the block ends.", "Which two words open a managed block?", "hi");
B("py-with", "Stop a program when an assumption is wrong.",
  "def avg(nums):\n    ___ len(nums) > 0\n    return sum(nums) / ___(nums)\n\nprint(avg([2, 4]))",
  ["assert", "len", "if", "max"], ["assert", "len"], "assert raises an error when the check is false.", "Which keyword checks an assumption?", "3.0");
})();
