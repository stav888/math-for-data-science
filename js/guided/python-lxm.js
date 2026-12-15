// Guided steps and extra practice for the lessons in js/content/python-lxm.js.
(function () {
const R = String.raw, C = G.choice, N = G.num;
const ask = (text, q) => ({ t: text, ask: q });
const Q = (q, answer, explain, hint, route, tol) => N(q, answer, explain, hint, tol, route);
const CQ = (q, options, answer, explain, hint, route) => C(q, options, answer, explain, hint, route);
const code = s => "<pre><code>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</code></pre>";

Object.assign(GUIDED, {
"py-operators": [
  ask(code("seconds = 200\nprint(seconds // 60)"),
    Q("What does it print?", 3, "200 divided by 60 is 3.33, and // drops the fraction.", "How many whole minutes fit in 200 seconds?", ["60 × 3 = 180.", "60 × 4 = 240 is too much."])),
  ask(code("print(23 % 5)"),
    Q("What does it print?", 3, "23 = 4 × 5 + 3. The remainder is 3.", "Take away as many 5s as you can.", ["4 × 5 = 20.", "23 − 20 = 3."])),
  ask(code("x = 7\nprint(1 < x < 5)"),
    CQ("What does it print?", ["True", "False", "7", "an error"], 1, "7 is not below 5, so the chain fails.", "Both parts must be true.", ["1 < 7 is true.", "7 < 5 is false."])),
  ask(code('name = ""\nprint(name or "guest")'),
    CQ("What does it print?", ["guest", "an empty line", "False", "name"], 0, "Empty text counts as False, so or picks the second value.", "Is an empty string true or false?", ["Empty text is False.", "or then returns the right side."]))
],
"py-match": [
  ask(code('code = 404\nmatch code:\n    case 200:\n        print("a")\n    case 404:\n        print("b")\n    case _:\n        print("c")'),
    CQ("Which letter is printed?", ["a", "b", "c", "none"], 1, "404 fits the second case.", "Cases are checked from the top.", ["200 does not fit.", "404 fits."])),
  ask(code('day = "Sun"\nmatch day:\n    case "Sat" | "Sun":\n        print("rest")\n    case _:\n        print("work")'),
    CQ("What is printed?", ["rest", "work", "Sun", "nothing"], 0, "The | means either value fits the case.", "Is Sun one of the two?", ["Sun is in the first case."])),
  ask(code('cmd = ["take", "key", "map"]\nmatch cmd:\n    case ["take", *items]:\n        print(len(items))'),
    Q("What is printed?", 2, "The star collects key and map.", "How many items come after take?", ["items = [key, map].", "Two things."])),
  ask("<p>A <code>match</code> has no case that fits and no <code>case _</code>.</p>",
    CQ("What happens?", ["nothing, it just moves on", "an error", "the last case runs", "the first case runs"], 0, "Without a catch-all the match simply does nothing.", "Is there an error for no match?", ["Python skips the block."]))
],
"py-slicing": [
  ask(code("nums = [5, 6, 7, 8, 9]\nprint(nums[1:3])"),
    CQ("What does it print?", ["[6, 7]", "[6, 7, 8]", "[5, 6]", "[5, 6, 7]"], 0, "Positions 1 and 2. The stop is not included.", "Where does the slice stop?", ["Start at position 1.", "Stop before position 3."])),
  ask(code("nums = [5, 6, 7, 8, 9]\nprint(nums[::2])"),
    CQ("What does it print?", ["[5, 7, 9]", "[6, 8]", "[5, 6]", "[9, 7, 5]"], 0, "Every second item from the start.", "The step is 2.", ["Take 5, skip 6, take 7, skip 8, take 9."])),
  ask(code("a = [1, 2]\nb = a\na.append(3)\nprint(len(b))"),
    Q("What does it print?", 3, "b is another name for the same list.", "Did the line b = a make a copy?", ["No, both names share one list.", "It has 3 items."])),
  ask(code("head, *rest = [10, 20, 30, 40]\nprint(len(rest))"),
    Q("What does it print?", 3, "head takes 10 and rest gets the other three.", "How many are left after the first?", ["4 items in total.", "One goes to head."]))
],
"py-dict-set": [
  ask(code('d = {"x": 5}\nprint(d.get("y", 0))'),
    Q("What does it print?", 0, "y is missing, so get returns the default 0.", "What is the second argument for?", ["There is no key y.", "The default is used."])),
  ask(code("a = {1, 2, 3}\nb = {3, 4}\nprint(len(a & b))"),
    Q("What does it print?", 1, "Only 3 is in both.", "& means in both.", ["Common values: 3.", "That is one value."])),
  ask(code("a = {1, 2, 3}\nb = {3, 4}\nprint(len(a | b))"),
    Q("What does it print?", 4, "The union is 1, 2, 3, 4.", "Each value is counted once.", ["Together: 1, 2, 3, 3, 4.", "3 appears once in a set."])),
  ask(code('d = {"a": 1, "b": 2}\nd.update({"b": 9, "c": 3})\nprint(d["b"])'),
    Q("What does it print?", 9, "update replaces the old value of b.", "Which value wins?", ["The new dictionary overrides b."]))
],
"py-iterators": [
  ask(code("it = iter([4, 5, 6])\nnext(it)\nprint(next(it))"),
    Q("What does it print?", 5, "The first next took 4, the second gives 5.", "Count how many times next is called.", ["First call: 4.", "Second call: 5."])),
  ask(code('print(next(iter([]), "empty"))'),
    CQ("What does it print?", ["empty", "None", "an error", "[]"], 0, "The second value is used when nothing is left.", "What is the second argument of next?", ["There is nothing to take.", "The default is used."])),
  ask(code('print(len(list(zip("abc", [1, 2]))))'),
    Q("What does it print?", 2, "zip stops at the shortest input.", "Which input is shorter?", ["The list has 2.", "The text has 3."])),
  ask(code("print(all([3, 5, 0]))"),
    CQ("What does it print?", ["False", "True", "0", "an error"], 0, "The 0 counts as False, so not everything is true.", "Is 0 true?", ["0 is False."]))
],
"py-closures": [
  ask(code("def make(n):\n    def add(x):\n        return x + n\n    return add\n\nprint(make(10)(5))"),
    Q("What does it print?", 15, "The inner function remembers n = 10.", "What is n?", ["make(10) returns add with n = 10.", "Then 5 is passed in."])),
  ask(code("def counter():\n    c = 0\n    def tick():\n        nonlocal c\n        c += 1\n        return c\n    return tick\n\nt = counter()\nt()\nprint(t())"),
    Q("What does it print?", 2, "The count lives on between calls.", "How many times is t called?", ["First call: 1.", "Second call: 2."])),
  ask("<p>You write <code>@shout</code> above <code>def hi():</code>.</p>",
    CQ("This does the same as…", ["hi = shout(hi)", "shout = hi(shout)", "hi = shout", "shout(hi())"], 0, "A decorator receives the function and returns a new one.", "Which one calls shout with hi?", ["The result replaces the name hi."])),
  ask("<p>A decorator wrapper is missing <code>@wraps(func)</code>.</p>",
    CQ("What changes?", ["the function loses its original name", "the function runs twice", "nothing can be called", "an error is raised at once"], 0, "The name would show as wrapper.", "What does wraps copy?", ["It copies the name and docstring."]))
],
"py-oop-more": [
  ask(code('class A:\n    kind = "tool"\n\nx = A()\ny = A()\nprint(x.kind == y.kind)'),
    CQ("What does it print?", ["True", "False", "tool", "an error"], 0, "A class attribute is shared by all objects.", "Where was kind defined?", ["It is in the class body."])),
  ask(code("class Box:\n    def __init__(self, items):\n        self.items = items\n    def __len__(self):\n        return len(self.items)\n\nprint(len(Box([1, 2, 3])))"),
    Q("What does it print?", 3, "len() calls the special method __len__.", "What does __len__ return?", ["It returns the length of items.", "There are 3 items."])),
  ask("<p>A method should build an object from a different kind of input, like <code>Temp.from_fahrenheit(212)</code>.</p>",
    CQ("Which decorator fits?", ["@classmethod", "@staticmethod", "@property", "@wraps"], 0, "A class method receives the class and can build a new object.", "Which one gets cls?", ["It builds an instance of the class."])),
  ask("<p>class Duck(Swimmer, Walker). Both parents have <code>move()</code>.</p>",
    CQ("Whose move() does Duck use?", ["Swimmer's", "Walker's", "both", "neither"], 0, "Python searches the parents in the listed order.", "Which parent is first?", ["Swimmer comes first."]))
],
"py-with": [
  ask("<p><code>with open(\"a.txt\") as f:</code> and then the block ends.</p>",
    CQ("What happens to the file?", ["it is closed", "it is deleted", "it stays open", "it is copied"], 0, "with closes it for you.", "What is the point of with?", ["Cleanup is automatic."])),
  ask(code('print(__name__)  # in a file you run directly'),
    CQ("What does it print?", ["__main__", "main", "script", "an error"], 0, "A directly run file has the name __main__.", "What is it when imported?", ["It is the special name __main__."])),
  ask(code("def f(n):\n    assert n > 0\n    return n\n\nprint(f(3))"),
    Q("What does it print?", 3, "The check passes, so the function returns 3.", "Is 3 greater than 0?", ["assert passes silently.", "It returns n."])),
  ask("<p>A <code>@contextmanager</code> function has <code>try: yield finally: print(\"end\")</code>.</p>",
    CQ("When does \"end\" print?", ["always, even after an error", "only without an error", "never", "before the block"], 0, "finally runs in every case.", "What does finally promise?", ["It runs after the block, success or failure."]))
]
});

const q = (text, options, explain) => ["q", text, options, 0, explain];   // first option is the right one; the site shuffles
const p = (src, answer, explain) => ["p", src, answer, explain];

window.PY_EXTRA_PRACTICE = Object.assign(window.PY_EXTRA_PRACTICE || {}, {
"py-operators": [
  p(R`print(135 // 60 * 100 + 135 % 60)`, 215, "2 whole hours, 15 left: 200 + 15."),
  p(R`print(2 ** 3 ** 2)`, 512, "Powers go right to left: 3 ** 2 = 9, then 2 ** 9."),
  p(R`print(sum(1 for n in range(1, 21) if n % 3 == 0))`, 6, "3, 6, 9, 12, 15, 18."),
  p(R`age = 40
print(int(18 <= age < 65))`, 1, "The chain is true, and int(True) is 1."),
  q("Which one tests that a value is None?", ["x is None", "x == None()", "x = None", "None in x"], "is None is the standard test."),
  q("Which of these counts as False?", ["an empty list", "the text \"0\"", "the number 5", "the text \"False\""], "Only empty containers, 0, and None are false.")
],
"py-match": [
  p(R`def f(c):
    match c:
        case 1 | 2:
            return 10
        case _:
            return 0
print(f(2) + f(7))`, 10, "2 fits the first case, 7 falls to the catch-all."),
  p(R`def f(v):
    match v:
        case [a, b]:
            return a + b
        case _:
            return -1
print(f([3, 4]) + f([1]))`, 6, "7 from the pair and -1 for the single item."),
  p(R`def f(v):
    match v:
        case [x, *rest]:
            return len(rest)
        case _:
            return -1
print(f([9, 8, 7, 6]))`, 3, "The star keeps the three items after the first."),
  p(R`def f(n):
    match n:
        case int() if n > 5:
            return 1
        case int():
            return 2
        case _:
            return 3
print(f(9) * 100 + f(2) * 10 + f("a"))`, 123, "1, then 2, then 3."),
  q("Which line is the catch-all in a match?", ["case _:", "case else:", "default:", "case *:"], "The underscore matches anything."),
  q("When is match a better fit than if / elif?", ["many options or a list shape", "a single yes / no check", "a loop", "reading files"], "It is made for many branches and patterns.")
],
"py-slicing": [
  p(R`print(sum([1, 2, 3, 4, 5, 6][1::2]))`, 12, "Positions 1, 3, 5 hold 2, 4, 6."),
  p(R`a = [1, 2, 3]
b = a[:]
b.append(4)
print(len(a) + len(b))`, 7, "The copy is separate: 3 + 4."),
  p(R`t = ["a", "b", "c", "d"]
t.insert(1, "x")
t.remove("c")
print(len(t) * 10 + t.index("d"))`, 43, "t is a, x, b, d. Four items, d sits at 3."),
  p(R`first, *middle, last = [4, 9, 6, 2, 8]
print(sum(middle))`, 17, "9 + 6 + 2."),
  q("What does \"python\"[::-1] give?", ["nohtyp", "python", "pytho", "p"], "A negative step walks backwards."),
  q("Which method adds several items to the end of a list?", ["extend", "append", "insert", "add"], "append takes just one item.")
],
"py-dict-set": [
  p(R`d = {"a": 3}
print(d.get("a", 0) + d.get("b", 10))`, 13, "3 plus the default 10."),
  p(R`groups = {}
for w in ["ant", "bee", "ape", "bat", "cat"]:
    groups.setdefault(w[0], []).append(w)
print(len(groups["a"]) * 10 + len(groups["b"]))`, 22, "Two a-words and two b-words."),
  p(R`x = {1, 2, 3, 4}
y = {3, 4, 5}
print(len(x - y) * 10 + len(x ^ y))`, 23, "x - y has 2 values, x ^ y has 3."),
  p(R`m = {**{"a": 1, "b": 2}, **{"b": 5, "c": 7}}
print(sum(m.values()))`, 13, "a=1, b=5, c=7."),
  q("How do you check that a key exists in a dictionary d?", ["\"k\" in d", "d.has(\"k\")", "d[\"k\"] is True", "d.exists(\"k\")"], "in checks the keys."),
  q("Why turn a long list into a set before many lookups?", ["lookups are much faster", "it sorts the list", "it keeps duplicates", "it allows indexing"], "A set finds a value without scanning.")
],
"py-iterators": [
  p(R`it = iter(range(5, 10))
next(it); next(it)
print(next(it))`, 7, "5, 6, then 7."),
  p(R`print(sum(a * b for a, b in zip([1, 2, 3], [4, 5, 6])))`, 32, "4 + 10 + 18."),
  p(R`for i, ch in enumerate("hello", start=1):
    if ch == "l":
        print(i)
        break`, 3, "The first l is the third letter."),
  p(R`temps = [12, 25, 31, 18]
print(sum(t > 20 for t in temps))`, 2, "25 and 31."),
  q("What does any([]) return?", ["False", "True", "None", "an error"], "No item is true."),
  q("A zip object can be walked…", ["once", "twice", "as often as you like", "never"], "It is lazy and is used up after one pass.")
],
"py-closures": [
  p(R`def maker(k):
    return lambda x: x * k
triple = maker(3)
print(triple(14))`, 42, "The lambda remembers k = 3."),
  p(R`def acc():
    total = 0
    def add(n):
        nonlocal total
        total += n
        return total
    return add
a = acc()
a(5); a(10)
print(a(1))`, 16, "5, 15, then 16."),
  p(R`def twice(f):
    def w(x):
        return f(f(x))
    return w
@twice
def inc(n):
    return n + 4
print(inc(1))`, 9, "1 + 4 + 4."),
  p(R`from functools import wraps
def keep(f):
    @wraps(f)
    def w(*a, **k):
        return f(*a, **k)
    return w
@keep
def hello():
    return 1
print(len(hello.__name__))`, 5, "wraps keeps the name hello."),
  q("What is a closure?", ["a function that remembers outer variables", "a function without a name", "a loop that ends", "a closed file"], "The inner function keeps access to its surroundings."),
  q("What does @decorator above a function do?", ["replaces it with decorator(function)", "deletes it", "runs it twice", "makes it private"], "It is shorthand for f = decorator(f).")
],
"py-oop-more": [
  p(R`class C:
    n = 0
    def __init__(self):
        C.n += 1
C(); C(); C()
print(C.n)`, 3, "The class attribute is shared by every object."),
  p(R`class R:
    def __init__(self, w, h):
        self.w, self.h = w, h
    @property
    def area(self):
        return self.w * self.h
print(R(6, 7).area)`, 42, "A property is used without brackets."),
  p(R`class V:
    def __init__(self, x):
        self.x = x
    def __add__(self, o):
        return V(self.x + o.x)
print((V(20) + V(22)).x)`, 42, "+ calls __add__."),
  p(R`class P:
    def hi(self):
        return 1
class K(P):
    def hi(self):
        return super().hi() + 10
print(K().hi())`, 11, "super() reaches the parent's version."),
  q("Which method type needs no self and no cls?", ["static method", "class method", "normal method", "__init__"], "@staticmethod is just a function inside the class."),
  q("Which special method controls str(obj) and print(obj)?", ["__str__", "__len__", "__eq__", "__init__"], "print uses __str__.")
],
"py-with": [
  p(R`import os, tempfile
path = os.path.join(tempfile.mkdtemp(), "t.txt")
with open(path, "w") as f:
    f.write("a\nb\nc\n")
with open(path) as f:
    print(len(f.readlines()))`, 3, "Three lines were written."),
  p(R`from contextlib import contextmanager
log = []
@contextmanager
def tag():
    log.append("in")
    try:
        yield
    finally:
        log.append("out")
try:
    with tag():
        raise ValueError
except ValueError:
    pass
print(len(log))`, 2, "finally still runs after the error."),
  p(R`def avg(n):
    assert len(n) > 0, "empty"
    return sum(n) / len(n)
try:
    avg([])
except AssertionError:
    print(1)`, 1, "The failed assert raised AssertionError."),
  p(R`def safe_div(a, b):
    assert b != 0, "b must not be zero"
    return a / b
total = 0
for b in [2, 0, 5]:
    try:
        total += safe_div(10, b)
    except AssertionError:
        total += 100
print(total)`, 107, "5 + 100 + 2."),
  q("Why use with for a file?", ["it closes the file even after an error", "it makes reading faster", "it encrypts the file", "it sorts the lines"], "Cleanup is automatic."),
  q("What is the point of the __name__ check?", ["code runs only when the file is run, not imported", "it names the file", "it speeds up imports", "it hides functions"], "Imports leave the script part untouched.")
]
});
})();
