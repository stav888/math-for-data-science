// Extra practice questions for the Python guided lessons, so each lesson has at least 10.
// Items: ["p", code, number, explain]              "What is printed?" with a number answer
//        ["c", code, [options], index, explain]    "What is printed?" with choices
//        ["q", question, [options], index, explain] a question without code
// In the code, numpy is np and pandas is pd. tools/check_practice.py runs every "p" and "c" item.
(function () {
const R = String.raw;
window.PY_PRACTICE = {

"python-basics": [
  ["p", R`print(12 - 4 * 2)`, 4, "Multiplication first: 4 × 2 = 8, then 12 − 8 = 4."],
  ["p", R`print((12 - 4) * 2)`, 16, "Brackets first: 12 − 4 = 8, then 8 × 2 = 16."],
  ["p", R`a = 5
b = a + 3
a = 10
print(b)`, 8, "b was calculated when a was 5. Changing a later does not change b."],
  ["p", R`x = 4
x = x * 3
print(x)`, 12, "The right side uses the old x: 4 × 3 = 12."],
  ["p", R`print(2 ** 5)`, 32, "** is a power: 2 × 2 × 2 × 2 × 2 = 32."],
  ["p", R`apples = 7
pears = 5
print(apples + pears * 2)`, 17, "5 × 2 = 10 first, then 7 + 10 = 17."]
],

"py-strings": [
  ["c", R`print("ab" * 3)`, ["ababab", "ab3", "6", "an error"], 0, "A string times a number repeats it."],
  ["p", R`print(len("data science"))`, 12, "The space counts too: 4 + 1 + 7 = 12."],
  ["c", R`word = "python"
print(word[0] + word[-1])`, ["pn", "py", "on", "p n"], 0, "word[0] is p, word[-1] (the last) is n."],
  ["c", R`print("Hello".upper())`, ["HELLO", "hello", "Hello", "H"], 0, "upper() makes every letter a capital."],
  ["c", R`s = "  hi  "
print(len(s.strip()))`, ["2", "6", "4", "0"], 0, "strip() removes the spaces at both ends, leaving \"hi\"."],
  ["c", R`name = "Noa"
age = 30
print(f"{name} is {age + 1}")`, ["Noa is 31", "Noa is 30", "{name} is {age + 1}", "Noa is age + 1"], 0, "Inside the braces, age + 1 is calculated: 31."],
  ["c", R`print("a,b,c".split(","))`, ["['a', 'b', 'c']", "abc", "a b c", "['a,b,c']"], 0, "split(\",\") cuts at each comma and returns a list."]
],

"py-types": [
  ["p", R`print(9 // 2)`, 4, "// keeps the whole part: 4.5 → 4."],
  ["p", R`print(9 % 2)`, 1, "9 = 4 × 2 + 1, so the remainder is 1."],
  ["p", R`print(9 / 2)`, 4.5, "/ always gives the exact decimal."],
  ["c", R`print(type(3 / 1).__name__)`, ["float", "int", "str", "bool"], 0, "/ always returns a float, even 3 / 1 = 3.0."],
  ["c", R`print("3" + str(4))`, ["34", "7", "an error", "3 4"], 0, "str(4) is text \"4\", and text + text joins: \"34\"."],
  ["p", R`print(round(7.856, 1))`, 7.9, "Round to one decimal place: 7.856 → 7.9."]
],

"py-floats": [
  ["c", R`print(0.1 + 0.2 == 0.3)`, ["True", "False", "0.3", "an error"], 1, "Floating-point representation makes 0.1 + 0.2 slightly different from 0.3."],
  ["p", R`print(round(0.1 + 0.2, 1))`, 0.3, "Rounding to one decimal place gives 0.3."],
  ["c", R`import math
print(math.isclose(0.1 + 0.2, 0.3))`, ["True", "False", "0.3", "None"], 0, "math.isclose compares with a tolerance, so it returns True."],
  ["c", R`from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))`, ["True", "False", "Decimal('0.30')", "an error"], 0, "Decimal stores decimal values exactly when created from strings."],
  ["q", "Which is safest for comparing two float calculation results?", ["a == b", "math.isclose(a, b)", "str(a) == str(b)", "round(a) == round(b) always"], 1, "isclose allows for tiny floating-point representation errors."],
  ["c", R`import math
print(math.isclose(100.0, 100.5, rel_tol=0.01))`, ["True", "False", "100.5", "an error"], 0, "The difference is 0.5, which is within 1% of 100."]
],

"py-imports": [
  ["p", R`import math
print(int(math.sqrt(81)))`, 9, "math.sqrt(81) is 9.0."],
  ["p", R`from math import floor
print(floor(7.9))`, 7, "floor rounds down to 7."],
  ["p", R`import math as m
print(m.ceil(4.2))`, 5, "ceil rounds up to 5."],
  ["c", R`from math import sqrt
print(sqrt(25))`, ["5.0", "25", "5", "an error"], 0, "sqrt returns a float: 5.0."],
  ["q", "Which module is part of Python's standard library?", ["numpy", "pandas", "math", "matplotlib"], 2, "math comes with Python; the others are separate packages."],
  ["q", "After `import numpy as np`, which name refers to numpy?", ["numpy only", "np only in that file", "np everywhere in Python", "nump"], 1, "as creates an alias in the current module/file."]
],

"py-if": [
  ["c", R`x = 0
if x:
    print("yes")
else:
    print("no")`, ["no", "yes", "0", "nothing"], 0, "0 counts as False, so the else block runs."],
  ["c", R`t = 25
if t > 30:
    print("hot")
elif t > 20:
    print("warm")
else:
    print("cold")`, ["warm", "hot", "cold", "hot warm"], 0, "25 > 30 is False; 25 > 20 is True → warm."],
  ["c", R`print(5 != 5)`, ["False", "True", "5", "0"], 0, "!= asks \"not equal?\". 5 equals 5, so False."],
  ["c", R`a = 7
print(a > 3 and a < 5)`, ["False", "True"], 0, "7 > 3 is True, but 7 < 5 is False; and needs both."],
  ["c", R`a = 7
print(a < 3 or a > 5)`, ["True", "False"], 0, "7 > 5 is True; or needs only one."],
  ["c", R`n = 14
if n % 2 == 0:
    print("even")
else:
    print("odd")`, ["even", "odd"], 0, "14 % 2 is 0, so 14 is even."]
],

"python-lists": [
  ["p", R`a = [4, 7, 1, 9]
print(a[1])`, 7, "Positions start at 0, so a[1] is the second item: 7."],
  ["c", R`a = [4, 7, 1, 9]
print(a[1:3])`, ["[7, 1]", "[4, 7, 1]", "[7, 1, 9]", "[4, 7]"], 0, "The slice takes positions 1 and 2, stopping before 3."],
  ["p", R`a = [3, 6]
a.append(9)
print(len(a))`, 3, "append adds one item: [3, 6, 9]."],
  ["p", R`a = [5, 2, 8]
print(max(a) - min(a))`, 6, "8 − 2 = 6."],
  ["c", R`print(sorted([3, 1, 2]))`, ["[1, 2, 3]", "[3, 2, 1]", "[3, 1, 2]", "6"], 0, "sorted returns the values in increasing order."]
],

"py-loops": [
  ["p", R`n = 0
for i in range(10):
    n += 1
print(n)`, 10, "range(10) gives 10 numbers, so the body runs 10 times."],
  ["p", R`print(len(list(range(2, 8))))`, 6, "2, 3, 4, 5, 6, 7: six numbers."],
  ["c", R`print(list(range(0, 10, 3)))`, ["[0, 3, 6, 9]", "[0, 3, 6]", "[3, 6, 9]", "[0, 3, 6, 9, 12]"], 0, "Start at 0, jump by 3, stop before 10."],
  ["p", R`total = 0
for x in [2, 4, 6]:
    total += x * x
print(total)`, 56, "4 + 16 + 36 = 56."],
  ["p", R`count = 0
for ch in "banana":
    if ch == "a":
        count += 1
print(count)`, 3, "b-a-n-a-n-a has three a's."],
  ["p", R`p = 1
for i in range(1, 5):
    p *= i
print(p)`, 24, "1 × 2 × 3 × 4 = 24."]
],

"py-while": [
  ["p", R`n = 100
while n > 10:
    n = n // 2
print(n)`, 6, "100 → 50 → 25 → 12 → 6. Now 6 > 10 is False."],
  ["p", R`i = 0
while i < 5:
    i += 2
print(i)`, 6, "0 → 2 → 4 → 6. At 6 the condition fails."],
  ["p", R`count = 0
n = 1
while n < 50:
    n *= 3
    count += 1
print(count)`, 4, "1 → 3 → 9 → 27 → 81: four rounds."],
  ["p", R`for n in range(1, 100):
    if n * n > 50:
        break
print(n)`, 8, "7 × 7 = 49 is not above 50; 8 × 8 = 64 is, so the loop breaks at 8."],
  ["p", R`total = 0
for n in range(1, 11):
    if n % 3 != 0:
        continue
    total += n
print(total)`, 18, "Only multiples of 3 are added: 3 + 6 + 9 = 18."],
  ["p", R`x = 50
x -= 8
x *= 2
print(x)`, 84, "50 − 8 = 42, then 42 × 2 = 84."],
  ["q", "Which loop fits \"keep asking until the input is valid\"?", ["for i in range(3)", "while not valid", "for x in a_list", "no loop is needed"], 1, "You don't know how many tries it will take, so a while loop fits."]
],

"py-tuples-sets": [
  ["p", R`t = (10, 20, 30)
print(t[1] + t[-1])`, 50, "t[1] is 20 and t[-1] is 30."],
  ["c", R`a, b = 1, 2
a, b = b, a
print(a, b)`, ["2 1", "1 2", "2 2", "1 1"], 0, "a, b = b, a swaps the two values."],
  ["p", R`print(len({1, 2, 2, 3, 3, 3}))`, 3, "A set keeps 1, 2 and 3 once each."],
  ["c", R`print(sorted({3, 1, 2} | {4}))`, ["[1, 2, 3, 4]", "[4]", "[1, 2, 3]", "[3, 1, 2, 4]"], 0, "| joins both sets; sorted lists them in order."],
  ["c", R`print(sorted({"a", "b", "c"} - {"b"}))`, ["['a', 'c']", "['b']", "['a', 'b', 'c']", "[]"], 0, "- removes what is in the second set."],
  ["c", R`print(5 in {1, 5, 9})`, ["True", "False"], 0, "5 is in the set."],
  ["q", "Why use a tuple instead of a list?", ["it is longer", "its values should not change", "it sorts itself", "it removes duplicates"], 1, "A tuple is fixed: good for values that belong together, like a point (x, y)."]
],

"py-dicts": [
  ["p", R`d = {"a": 1, "b": 2}
d["c"] = 3
print(len(d))`, 3, "Adding the key c makes three keys."],
  ["p", R`d = {"a": 1, "b": 2}
d["a"] = 10
print(d["a"] + d["b"])`, 12, "Assigning to an existing key replaces its value: 10 + 2."],
  ["p", R`d = {"x": 5}
print(d.get("y", 0))`, 0, "y is missing, so get returns the default 0."],
  ["c", R`d = {"tea": 12, "coffee": 15}
print(list(d.keys()))`, ["['tea', 'coffee']", "[12, 15]", "['tea', 12]", "2"], 0, "keys() gives the keys, in the order they were added."],
  ["p", R`d = {"tea": 12, "coffee": 15, "juice": 10}
print(sum(d.values()))`, 37, "12 + 15 + 10 = 37."],
  ["c", R`print("tea" in {"tea": 12})`, ["True", "False"], 0, "in checks the keys of a dictionary."]
],

"py-comprehensions": [
  ["c", R`print([x + 1 for x in [1, 2, 3]])`, ["[2, 3, 4]", "[1, 2, 3, 1]", "[1, 2, 3]", "7"], 0, "Add 1 to each item."],
  ["c", R`print([x for x in range(10) if x > 6])`, ["[7, 8, 9]", "[6, 7, 8, 9]", "[7, 8, 9, 10]", "3"], 0, "Keep only the values above 6."],
  ["p", R`print(len([w for w in ["hi", "hello", "hey"] if w.startswith("he")]))`, 2, "\"hello\" and \"hey\" start with he."],
  ["p", R`print(sum([n * 2 for n in range(4)]))`, 12, "0 + 2 + 4 + 6 = 12."],
  ["c", R`print({w: len(w) for w in ["ab", "abc"]})`, ["{'ab': 2, 'abc': 3}", "[2, 3]", "{2: 'ab', 3: 'abc'}", "5"], 0, "A dict comprehension: each word maps to its length."],
  ["c", R`print([c.upper() for c in "abc"])`, ["['A', 'B', 'C']", "ABC", "['abc']", "['A', 'b', 'c']"], 0, "Loop over each character and upper-case it."]
],

"py-loop-patterns": [
  ["p", R`best = 0
for x in [3, 9, 4]:
    if x > best:
        best = x
print(best)`, 9, "The best-so-far ends at the largest value."],
  ["p", R`n = 0
for x in [12, 5, 30, 8]:
    if x >= 10:
        n += 1
print(n)`, 2, "12 and 30 are at least 10."],
  ["c", R`out = []
for x in [1, 2, 3]:
    out.append(x * 10)
print(out)`, ["[10, 20, 30]", "[1, 2, 3]", "60", "[10]"], 0, "Build a new list from each old value."],
  ["c", R`for i, ch in enumerate("ab"):
    print(i, ch)`, ["0 a\n1 b", "1 a\n2 b", "a 0\nb 1", "0 1"], 0, "enumerate gives the position (from 0) with each item."],
  ["p", R`total = 0
for a, b in zip([1, 2, 3], [4, 5, 6]):
    total += a * b
print(total)`, 32, "1×4 + 2×5 + 3×6 = 4 + 10 + 18 = 32."],
  ["p", R`n = 0
for i in range(3):
    for j in range(i):
        n += 1
print(n)`, 3, "The inner loop runs 0, then 1, then 2 times: 3 in total."]
],

"py-functions": [
  ["p", R`def double(x):
    return x * 2

print(double(double(3)))`, 12, "double(3) = 6, then double(6) = 12."],
  ["c", R`def f(x):
    x * 2

print(f(5))`, ["None", "10", "5", "an error"], 0, "Without return, the function gives back None."],
  ["p", R`def area(w, h):
    return w * h

print(area(3, 4) + area(1, 2))`, 14, "12 + 2 = 14."],
  ["c", R`def greet(name):
    return "Hi " + name

print(greet("Avi"))`, ["Hi Avi", "Hi name", "Avi", "None"], 0, "name takes the value \"Avi\"."],
  ["p", R`def f(n):
    if n > 0:
        return 1
    return -1

print(f(-5))`, -1, "-5 > 0 is False, so the second return runs."],
  ["p", R`def total(nums):
    s = 0
    for n in nums:
        s += n
    return s

print(total([4, 5, 6]))`, 15, "The loop adds 4 + 5 + 6."]
],

"py-func-args": [
  ["p", R`def f(a, b=10):
    return a + b

print(f(1))`, 11, "b uses its default, 10."],
  ["p", R`def f(a, b=10):
    return a + b

print(f(1, 2))`, 3, "The second argument replaces the default."],
  ["p", R`def f(a, b):
    return a - b

print(f(b=1, a=9))`, 8, "Matched by name: a = 9, b = 1."],
  ["p", R`def f(*args):
    return sum(args)

print(f(1, 2, 3, 4))`, 10, "args = (1, 2, 3, 4), and their sum is 10."],
  ["p", R`x = 5
def f():
    x = 100
    return x

f()
print(x)`, 5, "The x inside f is local. The outer x is still 5."],
  ["c", R`def f(*args):
    return args

print(f(7, 8))`, ["(7, 8)", "[7, 8]", "15", "7"], 0, "*args collects the values into a tuple."],
  ["q", "Where does a variable created inside a function exist?", ["everywhere", "only inside that function while it runs", "only in the next function", "until the program ends"], 1, "It is local: it disappears when the function returns."]
],

"py-lambda": [
  ["p", R`f = lambda a, b: a * b
print(f(4, 5))`, 20, "The lambda multiplies its two arguments."],
  ["c", R`print(sorted([3, -5, 1], key=abs))`, ["[1, 3, -5]", "[-5, 1, 3]", "[1, -5, 3]", "[3, 1, -5]"], 0, "Sorted by size without the sign: 1, 3, 5."],
  ["c", R`print(list(map(str, [1, 2])))`, ["['1', '2']", "[1, 2]", "'12'", "3"], 0, "map applies str to each number."],
  ["c", R`print(max(["kiwi", "fig", "banana"], key=len))`, ["banana", "kiwi", "fig", "6"], 0, "The longest word wins."],
  ["c", R`print(any(x > 10 for x in [3, 12, 5]))`, ["True", "False"], 0, "12 > 10, so at least one is True."],
  ["c", R`print(all(x > 2 for x in [3, 12, 5]))`, ["True", "False"], 0, "Every value is above 2."],
  ["c", R`pairs = [("b", 2), ("a", 9), ("c", 5)]
print(sorted(pairs, key=lambda p: p[1])[-1])`, ["('a', 9)", "('c', 5)", "('b', 2)", "9"], 0, "Sorted by the number, the last is the largest: ('a', 9)."]
],

"py-errors": [
  ["q", R`Which error does <code>[1, 2, 3][5]</code> raise?`, ["KeyError", "IndexError", "ValueError", "TypeError"], 1, "Position 5 doesn't exist in a list of 3: IndexError."],
  ["q", R`Which error does <code>{"a": 1}["b"]</code> raise?`, ["KeyError", "IndexError", "NameError", "ValueError"], 0, "The key b is missing: KeyError."],
  ["q", R`Which error does <code>"5" + 5</code> raise?`, ["ValueError", "TypeError", "SyntaxError", "None"], 1, "Text and a number can't be added: TypeError."],
  ["c", R`try:
    x = 1 / 0
except ZeroDivisionError:
    x = "inf"
print(x)`, ["inf", "0", "an error", "1"], 0, "The division fails, so the except block sets x."],
  ["c", R`try:
    print("a")
except ValueError:
    print("b")
finally:
    print("c")`, ["a\nc", "a\nb\nc", "c", "a"], 0, "No error: try runs, except is skipped, finally always runs."],
  ["p", R`def safe_int(s):
    try:
        return int(s)
    except ValueError:
        return 0

print(safe_int("7") + safe_int("x"))`, 7, "7 + 0 = 7."],
  ["c", R`try:
    raise ValueError("bad age")
except ValueError as e:
    print(e)`, ["bad age", "ValueError", "an error", "e"], 0, "The message given to raise is printed."]
],

"py-classes": [
  ["p", R`class P:
    def __init__(self, x):
        self.x = x

a = P(3)
b = P(4)
print(a.x + b.x)`, 7, "Each object has its own x: 3 and 4."],
  ["p", R`class C:
    def __init__(self):
        self.n = 10
    def half(self):
        return self.n / 2

print(C().half())`, 5, "10 / 2 = 5.0."],
  ["p", R`class Acc:
    def __init__(self, b):
        self.b = b
    def take(self, x):
        self.b -= x

a = Acc(100)
a.take(30)
a.take(20)
print(a.b)`, 50, "100 − 30 − 20 = 50."],
  ["c", R`class A:
    def hi(self):
        return "A"

class B(A):
    def hi(self):
        return "B"

print(B().hi())`, ["B", "A", "AB", "an error"], 0, "B overrides hi, so its own version runs."],
  ["c", R`class Pt:
    def __init__(self, x):
        self.x = x
    def __repr__(self):
        return f"Pt({self.x})"

print(Pt(5))`, ["Pt(5)", "5", "Pt", "<Pt object>"], 0, "__repr__ decides how the object is printed."],
  ["c", R`from dataclasses import dataclass

@dataclass
class Item:
    name: str
    qty: int

print(Item("tea", 2))`, ["Item(name='tea', qty=2)", "tea 2", "Item", "('tea', 2)"], 0, "A dataclass writes __repr__ for you."],
  ["q", R`What is <code>self</code> inside a method?`, ["the class", "the object the method was called on", "the first number", "a global variable"], 1, "a.take(30) passes a as self."]
],

"py-files": [
  ["q", R`Which mode adds to the end of a file without deleting it?`, ["\"r\"", "\"w\"", "\"a\"", "\"x\""], 2, "\"a\" means append."],
  ["c", R`print("apples 3\n".strip().split())`, ["['apples', '3']", "['apples 3']", "apples 3", "['apples', '3\\n']"], 0, "strip removes the newline; split cuts at the space."],
  ["p", R`text = "a\nb\nc\n"
print(len(text.splitlines()))`, 3, "Three lines: a, b, c."],
  ["p", R`with open("t.txt", "w") as f:
    f.write("5\n7\n")
with open("t.txt") as f:
    print(sum(int(line) for line in f))`, 12, "The file holds 5 and 7: 12."],
  ["p", R`with open("t.txt", "w") as f:
    f.write("one\n")
with open("t.txt", "a") as f:
    f.write("two\n")
print(len(open("t.txt").readlines()))`, 2, "\"a\" kept the first line and added the second."],
  ["c", R`print("-".join(["2024", "05", "01"]))`, ["2024-05-01", "['2024', '05', '01']", "20240501", "2024 05 01"], 0, "join puts the separator between items."],
  ["c", R`print("report.csv".endswith(".csv"))`, ["True", "False"], 0, "The name ends with .csv."]
],

"py-json-csv": [
  ["p", R`import json
d = json.loads('{"a": 1, "b": [2, 3]}')
print(d["b"][1])`, 3, "d[\"b\"] is [2, 3]; position 1 is 3."],
  ["c", R`import json
print(json.dumps({"ok": True}))`, ["{\"ok\": true}", "{'ok': True}", "ok", "true"], 0, "JSON writes true in lower case, with double quotes."],
  ["c", R`import json
print(json.loads("null"))`, ["None", "null", "0", "False"], 0, "JSON null becomes Python None."],
  ["p", R`import csv, io
rows = list(csv.reader(io.StringIO("a,b\n1,2\n3,4")))
print(len(rows))`, 3, "The header plus two data rows."],
  ["p", R`import csv, io
rows = list(csv.DictReader(io.StringIO("x,y\n1,2\n3,4")))
print(sum(int(r["y"]) for r in rows))`, 6, "The y column holds 2 and 4."],
  ["c", R`import csv, io
rows = list(csv.DictReader(io.StringIO("x\n5")))
print(type(rows[0]["x"]).__name__)`, ["str", "int", "float", "dict"], 0, "The csv module always gives text."],
  ["p", R`import json
data = json.loads('[{"n": 2}, {"n": 5}, {"n": 1}]')
print(max(item["n"] for item in data))`, 5, "A list of dictionaries; the largest n is 5."]
],

"py-regex": [
  ["p", R`import re
print(len(re.findall(r"\d", "a1b22c333")))`, 6, "\\d without + matches each digit on its own: 1+2+3 = 6."],
  ["c", R`import re
print(re.findall(r"[aeiou]", "data"))`, ["['a', 'a']", "['d', 't']", "['data']", "2"], 0, "[aeiou] matches any one vowel."],
  ["c", R`import re
print(re.sub(r"\d", "#", "a1b2"))`, ["a#b#", "ab", "a1b2", "##"], 0, "Each digit is replaced by #."],
  ["c", R`import re
print(bool(re.fullmatch(r"\d{3}", "1234")))`, ["False", "True"], 0, "fullmatch needs exactly 3 digits; 1234 has 4."],
  ["c", R`import re
m = re.search(r"(\w+)@(\w+)", "mail dana@site now")
print(m.group(2))`, ["site", "dana", "dana@site", "mail"], 0, "Group 2 is the part after @."],
  ["c", R`import re
print(re.findall(r"colou?r", "color colour"))`, ["['color', 'colour']", "['colour']", "['color']", "[]"], 0, "u? makes the u optional."],
  ["p", R`import re
print(len(re.findall(r"cat", "Cat cat CAT", flags=re.IGNORECASE)))`, 3, "IGNORECASE matches all three."]
],

"py-generators": [
  ["c", R`def g():
    yield "a"
    yield "b"

print(list(g()))`, ["['a', 'b']", "a b", "ab", "['a']"], 0, "list() collects every yielded value."],
  ["p", R`def g(n):
    for i in range(n):
        yield i * i

print(sum(g(4)))`, 14, "0 + 1 + 4 + 9 = 14."],
  ["p", R`it = iter([7, 8, 9])
next(it)
print(next(it))`, 8, "The first next gives 7, the second 8."],
  ["c", R`print(list(x for x in "hey" if x != "e"))`, ["['h', 'y']", "['h', 'e', 'y']", "hy", "['e']"], 0, "A generator expression with a filter."],
  ["p", R`def nat():
    n = 1
    while True:
        yield n
        n += 1

g = nat()
print([next(g) for _ in range(4)][-1])`, 4, "Values 1, 2, 3, 4: the last is 4."],
  ["p", R`import itertools
print(len(list(itertools.combinations("abcd", 2))))`, 6, "Pairs from 4 items: ab, ac, ad, bc, bd, cd."],
  ["q", "Why use a generator instead of a list for a huge file?", ["it sorts the lines", "it keeps only one value in memory at a time", "it is shorter to type", "it removes empty lines"], 1, "Values are made on demand, so memory stays small."]
],

"py-numpy": [
  ["c", R`a = np.array([1, 2, 3])
print(a + 10)`, ["[11 12 13]", "[1, 2, 3, 10]", "16", "an error"], 0, "10 is added to every element."],
  ["p", R`a = np.array([2, 4, 6])
print(a.sum())`, 12, "2 + 4 + 6 = 12."],
  ["c", R`a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
print(a * b)`, ["[ 4 10 18]", "32", "[5 7 9]", "an error"], 0, "Multiplied item by item."],
  ["p", R`a = np.array([5, 15, 25, 35])
print(a[a > 10].mean())`, 25, "Values above 10: 15, 25, 35; their mean is 25."],
  ["p", R`a = np.array([3, 8, 1, 9])
print((a > 2).sum())`, 3, "True counts as 1: 3, 8, 9 pass."],
  ["p", R`a = np.array([[1, 2], [3, 4]])
print(a.max())`, 4, "max looks at every element."]
],

"np-arrays": [
  ["c", R`print(np.arange(5))`, ["[0 1 2 3 4]", "[1 2 3 4 5]", "[0 1 2 3 4 5]", "5"], 0, "Like range(5)."],
  ["p", R`print(np.zeros((3, 4)).size)`, 12, "3 × 4 = 12 elements."],
  ["c", R`print(np.arange(6).reshape(3, 2).shape)`, ["(3, 2)", "(2, 3)", "(6,)", "6"], 0, "3 rows, 2 columns."],
  ["p", R`m = np.arange(12).reshape(3, 4)
print(m[2, 1])`, 9, "Row 2 is [8 9 10 11]; column 1 is 9."],
  ["c", R`m = np.arange(12).reshape(3, 4)
print(m[0])`, ["[0 1 2 3]", "[0 4 8]", "0", "[[0 1 2 3]]"], 0, "One index picks a whole row."],
  ["c", R`m = np.arange(12).reshape(3, 4)
print(m[:, 3])`, ["[ 3  7 11]", "[0 1 2 3]", "[3]", "11"], 0, "Column 3 from every row."],
  ["p", R`m = np.arange(12).reshape(3, 4)
print(m[1:, 2:].sum())`, 34, "Rows 1-2, columns 2-3: 6 + 7 + 10 + 11 = 34."]
],

"np-broadcast": [
  ["c", R`m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.sum(axis=1))`, ["[ 6 15]", "[5 7 9]", "21", "[1 4]"], 0, "axis=1 adds across each row."],
  ["c", R`m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.max(axis=0))`, ["[4 5 6]", "[3 6]", "6", "[1 2 3]"], 0, "axis=0 works down each column."],
  ["c", R`m = np.array([[1, 2], [3, 4]])
print(m * np.array([[10], [100]]))`, ["[[ 10  20]\n [300 400]]", "[[ 10 200]\n [ 30 400]]", "an error", "[[10 20]]"], 0, "A column of values is applied to each row: row 1 × 10, row 2 × 100."],
  ["c", R`print(np.where(np.array([1, -2, 3]) > 0, 1, 0))`, ["[1 0 1]", "[1 -2 3]", "[0 1 0]", "2"], 0, "1 where positive, 0 elsewhere."],
  ["c", R`print(np.cumsum([2, 2, 2]))`, ["[2 4 6]", "6", "[2 2 2]", "[0 2 4]"], 0, "A running total."],
  ["c", R`print(np.clip(np.array([-5, 3, 12]), 0, 10))`, ["[ 0  3 10]", "[-5  3 12]", "[0 3 12]", "[3]"], 0, "Values below 0 become 0; above 10 become 10."],
  ["p", R`x = np.array([2.0, 4.0, 6.0])
z = (x - x.mean()) / x.std()
print(round(z.mean(), 6))`, 0, "After standardizing, the mean is 0."]
],

"py-pandas": [
  ["p", R`df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
print(df.shape[0])`, 3, "shape is (rows, columns): 3 rows."],
  ["p", R`df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
print(df["b"].sum())`, 15, "4 + 5 + 6 = 15."],
  ["p", R`df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6]})
print(len(df[df["a"] > 1]))`, 2, "Rows where a is 2 or 3."],
  ["p", R`df = pd.DataFrame({"a": [1, 2, 3]})
df["c"] = df["a"] * 10
print(df["c"].max())`, 30, "The new column is 10, 20, 30."],
  ["c", R`df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
print(list(df.columns))`, ["['a', 'b']", "[1, 2]", "2", "['a']"], 0, "columns lists the column names."],
  ["p", R`df = pd.DataFrame({"g": ["x", "y", "x"], "v": [1, 2, 3]})
print(df.groupby("g")["v"].sum()["x"])`, 4, "Rows with x: 1 + 3 = 4."]
],

"pd-select": [
  ["p", R`df = pd.DataFrame({"n": [5, 6, 7, 8]})
print(df.iloc[2]["n"])`, 7, "iloc[2] is the third row."],
  ["p", R`df = pd.DataFrame({"n": [5, 6, 7, 8]})
print(df.iloc[-1]["n"])`, 8, "iloc[-1] is the last row."],
  ["p", R`df = pd.DataFrame({"a": [1, 5, 9], "b": [2, 2, 3]})
print(len(df[(df["a"] > 2) & (df["b"] == 2)]))`, 1, "Only the row a = 5, b = 2 passes both."],
  ["p", R`df = pd.DataFrame({"a": [1, 5, 9], "b": [2, 2, 3]})
print(len(df[(df["a"] > 6) | (df["b"] == 2)]))`, 3, "Every row passes one side or the other."],
  ["p", R`df = pd.DataFrame({"c": ["x", "y", "z", "x"]})
print(df["c"].isin(["x", "z"]).sum())`, 3, "x, z, x are in the list."],
  ["p", R`df = pd.DataFrame({"s": [30, 10, 20]})
print(df.sort_values("s").iloc[0]["s"])`, 10, "Ascending order puts 10 first."],
  ["p", R`df = pd.DataFrame({"s": [30, 10, 20, 50]})
print(df.nlargest(2, "s")["s"].sum())`, 80, "The top two are 50 and 30."]
],

"pd-clean": [
  ["p", R`s = pd.Series([1, None, 3])
print(s.dropna().sum())`, 4, "Drop the gap and add 1 + 3."],
  ["p", R`s = pd.Series([1, None, 3])
print(s.fillna(0).sum())`, 4, "The gap becomes 0: 1 + 0 + 3."],
  ["p", R`s = pd.Series([2, None, 4])
print(s.mean())`, 3, "mean() skips missing values: (2 + 4) / 2."],
  ["p", R`df = pd.DataFrame({"a": [1, 1, 2], "b": [5, 5, 6]})
print(len(df.drop_duplicates()))`, 2, "The second row repeats the first."],
  ["p", R`s = pd.Series(["10", "20"])
print(s.astype(int).sum())`, 30, "Converted to numbers before adding."],
  ["p", R`s = pd.to_numeric(pd.Series(["1", "x", "3"]), errors="coerce")
print(s.isna().sum())`, 1, "\"x\" can't be read and becomes NaN."],
  ["p", R`df = pd.DataFrame({"a": [1, None], "b": [None, None]})
print(df.isna().sum().sum())`, 3, "One gap in a, two in b."]
],

"pd-transform": [
  ["p", R`s = pd.Series([1, 2, 3, 4, 5, 6, 7, 8])
print(s.quantile(0.75) - s.quantile(0.25))`, 3.5, "Q3 = 6.25, Q1 = 2.75, so the IQR is 3.5."],
  ["p", R`x = pd.Series([0, 5, 10])
print(((x - x.min()) / (x.max() - x.min()))[1])`, 0.5, "5 is halfway between 0 and 10."],
  ["p", R`x = pd.Series([10, 20, 30])
print((x - x.mean())[0])`, -10, "The mean is 20; 10 − 20 = −10."],
  ["c", R`print(pd.cut(pd.Series([5, 25]), bins=[0, 10, 30], labels=["low", "high"]).tolist())`, ["['low', 'high']", "['high', 'low']", "[0, 1]", "['low', 'low']"], 0, "5 is in (0, 10], 25 is in (10, 30]."],
  ["p", R`df = pd.DataFrame({"c": ["a", "b", "a", "c"]})
print(pd.get_dummies(df, columns=["c"]).shape[1])`, 3, "One column for each of a, b, c."],
  ["c", R`print(pd.Series(["S", "M"]).map({"S": 1, "M": 2, "L": 3}).tolist())`, ["[1, 2]", "['S', 'M']", "[1, 2, 3]", "[2, 1]"], 0, "map replaces each label with its number."],
  ["p", R`df = pd.DataFrame({"v": [50, 150, 200]})
df["big"] = df["v"].apply(lambda x: 1 if x > 100 else 0)
print(df["big"].sum())`, 2, "150 and 200 are above 100."]
],

"pd-groupby": [
  ["p", R`df = pd.DataFrame({"g": ["a", "b", "a"], "v": [1, 2, 3]})
print(df.groupby("g")["v"].mean()["a"])`, 2, "a's values: 1 and 3, mean 2."],
  ["p", R`df = pd.DataFrame({"g": ["a", "b", "a"], "v": [1, 2, 3]})
print(df.groupby("g")["v"].count()["a"])`, 2, "Group a has 2 rows."],
  ["p", R`df = pd.DataFrame({"g": ["a", "b", "a"], "v": [1, 2, 3]})
print(df.groupby("g")["v"].max()["b"])`, 2, "Group b has only 2."],
  ["p", R`print(pd.Series(["x", "y", "x", "x"]).value_counts()["x"])`, 3, "x appears 3 times."],
  ["p", R`df = pd.DataFrame({"g": ["a", "a", "b"], "h": ["x", "y", "x"], "v": [1, 2, 3]})
pt = df.pivot_table(index="g", columns="h", values="v", aggfunc="sum", fill_value=0)
print(pt.loc["b", "y"])`, 0, "b never has y, so fill_value gives 0."],
  ["p", R`df = pd.DataFrame({"g": ["a", "a", "b"], "v": [1, 3, 5]})
df["share"] = df["v"] / df.groupby("g")["v"].transform("sum")
print(df["share"][1])`, 0.75, "Row 1 has 3 of a's total 4."],
  ["p", R`df = pd.DataFrame({"g": ["a", "b", "c", "a"], "v": [1, 2, 3, 4]})
print(df["g"].nunique())`, 3, "Three different groups."]
],

"pd-merge": [
  ["p", R`a = pd.DataFrame({"k": [1, 2, 3], "x": [10, 20, 30]})
b = pd.DataFrame({"k": [2, 3, 4], "y": [5, 6, 7]})
print(len(pd.merge(a, b, on="k")))`, 2, "Keys 2 and 3 are in both."],
  ["p", R`a = pd.DataFrame({"k": [1, 2, 3], "x": [10, 20, 30]})
b = pd.DataFrame({"k": [2, 3, 4], "y": [5, 6, 7]})
print(len(pd.merge(a, b, on="k", how="left")))`, 3, "Every row of a is kept."],
  ["p", R`a = pd.DataFrame({"k": [1, 2, 3], "x": [10, 20, 30]})
b = pd.DataFrame({"k": [2, 3, 4], "y": [5, 6, 7]})
print(len(pd.merge(a, b, on="k", how="outer")))`, 4, "Keys 1, 2, 3, 4."],
  ["p", R`a = pd.DataFrame({"k": [1, 2, 3], "x": [10, 20, 30]})
b = pd.DataFrame({"k": [2, 3, 4], "y": [5, 6, 7]})
print(pd.merge(a, b, on="k", how="left")["y"].isna().sum())`, 1, "Key 1 has no match in b."],
  ["p", R`a = pd.DataFrame({"v": [1, 2]})
b = pd.DataFrame({"v": [3, 4, 5]})
print(len(pd.concat([a, b])))`, 5, "2 + 3 rows stacked."],
  ["p", R`a = pd.DataFrame({"id": [1, 2], "x": [7, 8]})
b = pd.DataFrame({"cust": [2], "y": [9]})
m = pd.merge(a, b, left_on="id", right_on="cust")
print(m["x"][0])`, 8, "id 2 matches cust 2, where x is 8."],
  ["q", "Orders has 10 rows; 2 of them have a customer that is not in the customers table. How many rows does an inner merge give?", ["10", "8", "12", "2"], 1, "Inner drops the 2 unmatched orders."]
],

"pd-read-csv": [
  ["p", R`import io
df = pd.read_csv(io.StringIO("name,score\nDana,91\nAvi,78\nNoa,85\n"))
print(df.shape[0])`, 3, "Three data rows are loaded."],
  ["p", R`import io
df = pd.read_csv(io.StringIO("name,score\nDana,91\nAvi,78\nNoa,85\n"))
print(int(df["score"].mean()))`, 84, "(91 + 78 + 85) / 3 = 84.666..., int gives 84."],
  ["c", R`import io
df = pd.read_csv(io.StringIO("city,sales\nHaifa,120\nEilat,80\n"))
print(list(df.columns))`, ["['city', 'sales']", "['Haifa', 'Eilat']", "[120, 80]", "['city']"], 0, "read_csv uses the first row as column names."],
  ["p", R`df = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
print(len(df.to_csv(index=False).strip().splitlines()))`, 3, "One header line plus two data lines."],
  ["c", R`import io
df = pd.read_json(io.StringIO('[{"x":1},{"x":2},{"x":3}]'))
print(int(df["x"].sum()))`, ["6", "3", "[1, 2, 3]", "an error"], 0, "read_json loads the rows; 1 + 2 + 3 = 6."],
  ["q", "Why is io.StringIO useful in browser pandas examples?", ["It installs pandas", "It makes a string behave like a file", "It converts CSV to JSON automatically", "It replaces DataFrames"], 1, "read_csv can read from a file-like object, so StringIO lets you pass CSV text directly."]
],

"pd-text-dates": [
  ["c", R`print(pd.Series(["ab", "cd"]).str.upper().tolist())`, ["['AB', 'CD']", "['ab', 'cd']", "AB CD", "['Ab', 'Cd']"], 0, ".str.upper() on every value."],
  ["p", R`print(pd.Series(["tea", "green tea", "coffee"]).str.contains("tea").sum())`, 2, "Two values contain \"tea\"."],
  ["c", R`print(pd.Series(["a-1", "b-2"]).str.split("-").str[1].tolist())`, ["['1', '2']", "['a', 'b']", "[1, 2]", "['a-1', 'b-2']"], 0, "Split at -, then take part 1."],
  ["p", R`d = pd.to_datetime(pd.Series(["2024-07-04"]))
print(d.dt.day[0])`, 4, "The day part is 04."],
  ["c", R`d = pd.to_datetime(pd.Series(["2024-07-04"]))
print(d.dt.day_name()[0])`, ["Thursday", "Monday", "Friday", "Sunday"], 0, "4 July 2024 was a Thursday."],
  ["p", R`d = pd.to_datetime(pd.Series(["2024-01-01", "2024-01-11"]))
print((d[1] - d[0]).days)`, 10, "11 − 1 = 10 days."],
  ["p", R`df = pd.DataFrame({"d": pd.to_datetime(["2024-01-05", "2024-02-05", "2024-02-20"]), "v": [1, 2, 3]})
print(df.groupby(df["d"].dt.month)["v"].sum()[2])`, 5, "February: 2 + 3 = 5."]
],

"algo-bigo": [
  ["q", "What is the Big-O of reading a[5] from a list?", ["O(1)", "O(n)", "O(log n)", "O(n²)"], 0, "Jumping to a position takes the same time for any size."],
  ["q", "What is the Big-O of max(a) on an unsorted list?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "Every item must be looked at once."],
  ["q", "What is the usual Big-O of sorted(a)?", ["O(n)", "O(n log n)", "O(n²)", "O(1)"], 1, "Good comparison sorts are O(n log n)."],
  ["p", R`n = 0
for i in range(10):
    for j in range(10):
        n += 1
print(n)`, 100, "10 × 10 = 100 steps: quadratic."],
  ["p", R`n, steps = 64, 0
while n > 1:
    n //= 2
    steps += 1
print(steps)`, 6, "Halving 64 to 1 takes 6 steps: log₂(64) = 6."],
  ["q", "If the input doubles, roughly how much longer does an O(n²) algorithm take?", ["the same", "2 times", "4 times", "8 times"], 2, "(2n)² = 4n²."],
  ["q", "If the input doubles, roughly how much longer does an O(n) algorithm take?", ["the same", "2 times", "4 times", "10 times"], 1, "Linear work grows in step with n."]
],

"algo-hashing": [
  ["p", R`from collections import Counter
print(Counter([1, 1, 2, 1, 3])[1])`, 3, "1 appears three times."],
  ["c", R`from collections import Counter
print(Counter("aabbbc").most_common(1))`, ["[('b', 3)]", "[('a', 2)]", "b", "[('c', 1)]"], 0, "b is the most common."],
  ["p", R`from collections import defaultdict
d = defaultdict(int)
for w in ["x", "y", "x"]:
    d[w] += 1
print(d["x"])`, 2, "A missing key starts at 0."],
  ["c", R`from collections import defaultdict
g = defaultdict(list)
for w in ["ant", "bee", "ape"]:
    g[w[0]].append(w)
print(g["a"])`, ["['ant', 'ape']", "['ant']", "['bee']", "2"], 0, "Grouped by first letter."],
  ["p", R`seen, dup = set(), None
for x in [4, 2, 7, 2, 4]:
    if x in seen:
        dup = x
        break
    seen.add(x)
print(dup)`, 2, "2 is the first value seen twice."],
  ["p", R`print(len(set([1, 2, 3]) & set([2, 3, 4])))`, 2, "2 and 3 are common."],
  ["p", R`nums, target = [1, 4, 6, 9], 10
seen = {}
for i, x in enumerate(nums):
    if target - x in seen:
        print(seen[target - x] + i)
        break
    seen[x] = i`, 3, "4 + 6 = 10 at positions 1 and 2: 1 + 2 = 3."]
],

"algo-search": [
  ["p", R`a = [9, 4, 7, 1]
print(a.index(7))`, 2, "Linear search finds 7 at position 2."],
  ["p", R`a = [1, 3, 5, 7, 9, 11, 13]
lo, hi = 0, len(a) - 1
mid = (lo + hi) // 2
print(a[mid])`, 7, "mid = 3, a[3] = 7."],
  ["p", R`import bisect
print(bisect.bisect_left([10, 20, 30], 25))`, 2, "25 would go between 20 and 30, at position 2."],
  ["p", R`import bisect
print(bisect.bisect_right([10, 20, 20, 30], 20))`, 3, "bisect_right goes after the existing 20s."],
  ["q", "Binary search on [8, 3, 5, 1] (not sorted) is…", ["fine", "wrong: the list must be sorted", "faster than usual", "the same as linear search"], 1, "Throwing away half only works on sorted data."],
  ["q", "About how many steps does binary search need for 1,000,000 items?", ["20", "1000", "500000", "1000000"], 0, "2²⁰ ≈ 1,000,000."],
  ["p", R`def find(a, t):
    for i, x in enumerate(a):
        if x == t:
            return i
    return -1

print(find([5, 6], 9))`, -1, "9 is not there, so -1."]
],

"algo-sort": [
  ["c", R`print(sorted([3, 1, 2], reverse=True))`, ["[3, 2, 1]", "[1, 2, 3]", "[2, 1, 3]", "None"], 0, "reverse=True sorts from big to small."],
  ["c", R`a = [3, 1, 2]
print(a.sort())`, ["None", "[1, 2, 3]", "[3, 1, 2]", "an error"], 0, ".sort() returns None."],
  ["c", R`print(sorted(["b", "A", "a"]))`, ["['A', 'a', 'b']", "['a', 'A', 'b']", "['b', 'a', 'A']", "['a', 'b', 'A']"], 0, "Capital letters come before small ones."],
  ["c", R`print(sorted([(2, "b"), (1, "z"), (2, "a")]))`, ["[(1, 'z'), (2, 'a'), (2, 'b')]", "[(2, 'b'), (1, 'z'), (2, 'a')]", "[(1, 'z'), (2, 'b'), (2, 'a')]", "an error"], 0, "Tuples sort by the first value, then the second."],
  ["p", R`swaps = 0
a = [3, 2, 1]
for i in range(len(a)):
    for j in range(len(a) - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
            swaps += 1
print(swaps)`, 3, "Bubble sort on a reversed list of 3 swaps 3 times."],
  ["q", "Merge sort splits the list until each part has…", ["one item", "two items", "half the items", "no items"], 0, "One item is already sorted; then the merging starts."],
  ["q", "Which is O(n log n)?", ["insertion sort on random data", "merge sort", "checking every pair", "a single loop"], 1, "Merge sort splits log n times and merges n items each level."]
],

"algo-recursion": [
  ["p", R`def f(n):
    if n == 0:
        return 0
    return 2 + f(n - 1)

print(f(5))`, 10, "Adds 2 five times."],
  ["p", R`def p(b, n):
    if n == 0:
        return 1
    return b * p(b, n - 1)

print(p(3, 3))`, 27, "3 × 3 × 3 = 27."],
  ["p", R`def count(a):
    if not a:
        return 0
    return 1 + count(a[1:])

print(count([7, 7, 7, 7]))`, 4, "One for each item."],
  ["p", R`def digits(n):
    if n < 10:
        return 1
    return 1 + digits(n // 10)

print(digits(12345))`, 5, "Each call removes one digit."],
  ["p", R`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(12))`, 144, "0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144."],
  ["c", R`def flat(x):
    if not isinstance(x, list):
        return [x]
    return [y for item in x for y in flat(item)]

print(flat([1, [2, [3]]]))`, ["[1, 2, 3]", "[1, [2, [3]]]", "[[1, 2, 3]]", "6"], 0, "Each nested list is flattened by the same function."],
  ["q", "What stops a recursive function?", ["the base case", "a for loop", "print", "return None at the top"], 0, "The base case answers directly, without calling itself."]
],

"algo-stack-queue": [
  ["c", R`s = []
s.append("a"); s.append("b")
s.pop()
s.append("c")
print(s)`, ["['a', 'c']", "['a', 'b', 'c']", "['c']", "['b', 'c']"], 0, "b is popped, then c is pushed."],
  ["c", R`from collections import deque
q = deque()
q.append("a"); q.append("b"); q.append("c")
q.popleft()
print(list(q))`, ["['b', 'c']", "['a', 'b']", "['c']", "['a', 'c']"], 0, "The first in (a) leaves first."],
  ["p", R`from collections import deque
w = deque(maxlen=2)
for x in [5, 6, 7]:
    w.append(x)
print(sum(w))`, 13, "Only the last two stay: 6 + 7."],
  ["c", R`def ok(t):
    st = []
    for ch in t:
        if ch == "(":
            st.append(ch)
        elif ch == ")":
            if not st:
                return False
            st.pop()
    return not st

print(ok("(()"), ok("()()"))`, ["False True", "True True", "True False", "False False"], 0, "\"(()\" leaves one ( open."],
  ["p", R`s = [1, 2, 3, 4]
out = []
while s:
    out.append(s.pop())
print(out[0])`, 4, "Popping a stack reverses it: the first out is 4."],
  ["q", "Which structure does the browser's Back button act like?", ["queue", "stack", "set", "heap"], 1, "The most recent page comes back first: last in, first out."],
  ["q", "Which structure fits a printer handling jobs in the order they arrived?", ["stack", "queue", "set", "tree"], 1, "First come, first served: a queue."]
],

"algo-linked-list": [
  ["p", R`class Node:
    def __init__(self, v, nxt=None):
        self.v, self.nxt = v, nxt

h = Node(3, Node(6, Node(9)))
print(h.nxt.nxt.v)`, 9, "Two links from the head reach 9."],
  ["p", R`class Node:
    def __init__(self, v, nxt=None):
        self.v, self.nxt = v, nxt

h = Node(3, Node(6, Node(9)))
total = 0
while h:
    total += h.v
    h = h.nxt
print(total)`, 18, "3 + 6 + 9 = 18."],
  ["p", R`class Node:
    def __init__(self, v, nxt=None):
        self.v, self.nxt = v, nxt

h = Node(3)
h = Node(1, h)
print(h.v)`, 1, "The new node is now the head."],
  ["c", R`class Node:
    def __init__(self, v, nxt=None):
        self.v, self.nxt = v, nxt

h = Node(3, Node(6))
print(h.nxt.nxt)`, ["None", "6", "3", "an error"], 0, "The last node's link is None."],
  ["p", R`class Node:
    def __init__(self, v, nxt=None):
        self.v, self.nxt = v, nxt

h = Node(1, Node(2, Node(3, Node(4))))
n = 0
while h:
    n += 1
    h = h.nxt
print(n)`, 4, "Counting nodes by walking the chain."],
  ["q", "Which is faster in a linked list than in a Python list?", ["reading item 500", "adding at the front", "sorting", "finding the max"], 1, "Adding at the front is one step; a Python list must shift every item."],
  ["q", "What does the last node of a linked list point to?", ["the head", "None", "itself", "the middle"], 1, "Its next link is None: the end of the chain."]
],

"algo-trees": [
  ["q", "In a BST built from 8, 3, 10, where does 1 go?", ["right of 8", "left of 3", "right of 3", "left of 10"], 1, "1 < 8 → left to 3; 1 < 3 → left."],
  ["q", "In a BST built from 8, 3, 10, where does 9 go?", ["left of 10", "right of 10", "left of 3", "right of 3"], 0, "9 > 8 → right to 10; 9 < 10 → left."],
  ["p", R`import heapq
h = []
for x in [5, 2, 8, 1]:
    heapq.heappush(h, x)
print(h[0])`, 1, "The smallest is always at h[0]."],
  ["c", R`import heapq
print(heapq.nlargest(2, [4, 9, 1, 7]))`, ["[9, 7]", "[7, 9]", "[1, 4]", "9"], 0, "The two largest, biggest first."],
  ["p", R`class T:
    def __init__(self, v, l=None, r=None):
        self.v, self.l, self.r = v, l, r

def size(t):
    return 0 if t is None else 1 + size(t.l) + size(t.r)

print(size(T(1, T(2, T(4)), T(3))))`, 4, "Four nodes: 1, 2, 4, 3."],
  ["p", R`class T:
    def __init__(self, v, l=None, r=None):
        self.v, self.l, self.r = v, l, r

def height(t):
    return 0 if t is None else 1 + max(height(t.l), height(t.r))

print(height(T(1, T(2, T(4)), T(3))))`, 3, "The longest path is 1 → 2 → 4."],
  ["c", R`class T:
    def __init__(self, v, l=None, r=None):
        self.v, self.l, self.r = v, l, r

def ino(t):
    return [] if t is None else ino(t.l) + [t.v] + ino(t.r)

print(ino(T(5, T(2), T(9))))`, ["[2, 5, 9]", "[5, 2, 9]", "[9, 5, 2]", "[2, 9, 5]"], 0, "Left, node, right gives sorted order."]
],

"algo-graphs": [
  ["p", R`g = {"A": ["B", "C"], "B": ["C"], "C": []}
print(sum(len(v) for v in g.values()))`, 3, "Edges A→B, A→C, B→C."],
  ["p", R`from collections import deque
g = {1: [2, 3], 2: [4], 3: [4], 4: [5], 5: []}
dist = {1: 0}
q = deque([1])
while q:
    n = q.popleft()
    for m in g[n]:
        if m not in dist:
            dist[m] = dist[n] + 1
            q.append(m)
print(dist[5])`, 3, "1 → 2 → 4 → 5: three edges."],
  ["c", R`g = {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}
seen = []
def dfs(n):
    seen.append(n)
    for m in g[n]:
        dfs(m)
dfs("A")
print(seen)`, ["['A', 'B', 'D', 'C']", "['A', 'B', 'C', 'D']", "['A', 'C', 'B', 'D']", "['D', 'B', 'C', 'A']"], 0, "DFS goes deep through B to D before trying C."],
  ["c", R`from collections import deque
g = {"A": ["B", "C"], "B": ["D"], "C": [], "D": []}
order, q, seen = [], deque(["A"]), {"A"}
while q:
    n = q.popleft()
    order.append(n)
    for m in g[n]:
        if m not in seen:
            seen.add(m)
            q.append(m)
print(order)`, ["['A', 'B', 'C', 'D']", "['A', 'B', 'D', 'C']", "['D', 'C', 'B', 'A']", "['A', 'C', 'B', 'D']"], 0, "BFS visits level by level: A, then B and C, then D."],
  ["p", R`g = {"x": ["y"], "y": ["x"], "z": []}
def reach(s):
    seen, stack = {s}, [s]
    while stack:
        for m in g[stack.pop()]:
            if m not in seen:
                seen.add(m)
                stack.append(m)
    return seen
print(len(reach("x")))`, 2, "From x you reach x and y; z is cut off."],
  ["q", "What happens in a graph with a cycle if you don't track visited nodes?", ["nothing", "the search may loop forever", "it finds a shorter path", "it skips the start"], 1, "You would keep going around the cycle."],
  ["q", "Which search finds the fewest-edges path between two stations?", ["DFS", "BFS", "binary search", "sorting"], 1, "BFS reaches every node first by its shortest route."]
]
};

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const codeOpt = o => `<code>${esc(String(o)).replace(/\n/g, "<br>")}</code>`;
const hash = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
// The same item always gets the same order, but the right answer is not always first.
function shuffle(opts, answer, seed) {
  const idx = opts.map((_, i) => i);
  let h = seed >>> 0;
  const rand = () => {   // mulberry32: small, well-mixed pseudo-random numbers
    h = (h + 0x6D2B79F5) >>> 0;
    let x = Math.imul(h ^ (h >>> 15), 1 | h);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return [idx.map(i => opts[i]), idx.indexOf(answer)];
}
// Wrong-but-close options for a number answer.
function numberOptions(a) {
  const r = x => Math.round(x * 10000) / 10000;
  const cand = [a + 1, a - 1, a * 2, a + 2, a - 2, a + 10, a / 2].map(r).filter((x, i, all) => x !== a && all.indexOf(x) === i);
  return [a, ...cand.slice(0, 3)];
}

Object.assign(window.PY_PRACTICE, window.PY_EXTRA_PRACTICE || {});   // js/guided/python-extra.js

// 1) Guided lessons: add the items after each lesson's own questions.
const own = {};
Object.keys(window.PY_PRACTICE).forEach(id => {
  const steps = GUIDED[id];
  if (!steps) return;
  own[id] = steps.slice();
  window.PY_PRACTICE[id].forEach(it => {
    const n = steps.length + 1;
    const head = `<p class="g-practice"><b>Practice ${n}.</b> ${it[0] === "q" ? "Think it through." : "Read the code and work out the output."}</p>`;
    if (it[0] === "p") { steps.push({ t: head + `<pre><code>${esc(it[1])}</code></pre>`, ask: G.num("What is printed?", it[2], it[3], null, undefined, [it[3]]) }); return; }
    const [opts, ans] = shuffle(it[2], it[3], hash(it[1]));
    if (it[0] === "c") steps.push({ t: head + `<pre><code>${esc(it[1])}</code></pre>`, ask: G.choice("What is printed?", opts.map(codeOpt), ans, it[4], null, [it[4]]) });
    else steps.push({ t: head, ask: G.choice(it[1], opts, ans, it[4], null, [it[4]]) });
  });
});

// 2) "Check yourself" quiz in the full notes: top it up to 10 questions.
const lessons = {};
COURSE.modules.forEach(m => m.lessons.forEach(l => { lessons[l.id] = l; }));
Object.keys(window.PY_PRACTICE).forEach(id => {
  const l = lessons[id];
  if (!l) return;
  l.quiz = l.quiz || [];
  const items = window.PY_PRACTICE[id];
  for (let k = items.length - 1; k >= 0 && l.quiz.length < 10; k--) {   // last items first: less overlap with the guided start
    const it = items[k], seed = hash(it[1] + k);
    if (it[0] === "q") {
      const [opts, ans] = shuffle(it[2], it[3], seed);
      l.quiz.push({ q: it[1], options: opts, answer: ans, explain: it[4] });
    } else {
      const raw = it[0] === "p" ? numberOptions(it[2]) : it[2];
      const [opts, ans] = shuffle(raw, it[0] === "p" ? 0 : it[3], seed);
      l.quiz.push({ q: `What does this code print?<pre><code>${esc(it[1])}</code></pre>`, options: opts.map(codeOpt), answer: ans, explain: it[it[0] === "p" ? 3 : 4] });
    }
  }
  // Still short? Use the lesson's own guided questions, with their code.
  (own[id] || []).forEach((s, k) => {
    if (l.quiz.length >= 10 || !s.ask || s.ask.type === "build") return;
    const a = s.ask, pre = (s.t.match(/<pre>[\s\S]*?<\/pre>/) || [""])[0];
    const ctx = ((window.QUIZ_CTX || {})[id] || {})[a.q], q = (ctx ? ctx + " " : "") + a.q + pre;
    if (a.type === "choice") l.quiz.push({ q, options: a.options, answer: a.answer, explain: a.explain });
    else {
      const [opts, ans] = shuffle(numberOptions(a.answer), 0, hash(a.q + k));
      l.quiz.push({ q, options: opts.map(String), answer: ans, explain: a.explain });
    }
  });
});
})();
