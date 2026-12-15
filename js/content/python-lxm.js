(function () {
const R = String.raw;
// Extra Python lessons that fill the gaps found when the Python topics were compared with the
// "Learn X in Y minutes" Python page: operators, match, slicing, dict and set methods, iterators,
// closures and decorators, class features, and the with statement.
// Grouped into the existing modules by js/content/python-modules.js. All text, data and code are this site's own.
const L = (id, title, summary, tags, body, quiz) => ({
  id, title, summary, tags: ["python"].concat(tags), body,
  quiz: quiz.map(([q, options, answer, explain]) => ({ q, options, answer, explain }))
});

window.PY_POOL = (window.PY_POOL || []).concat([

L("py-operators", "Operators and Conditions in Detail", "Floor division, modulo, powers, chained comparisons, is versus ==, and the one-line if.",
["operators", "modulo", "comparison", "is", "ternary", "walrus"], R`
<h2>Arithmetic you will use all the time</h2>
<p>Besides <code>+ - * /</code> Python has three more. <code>//</code> divides and drops the fraction, <code>%</code> gives the remainder, and <code>**</code> is the power.</p>
<pre><code>minutes = 135
hours = minutes // 60       # whole hours
left = minutes % 60         # minutes that remain
print(hours, left)
print(2 ** 10)
print(-7 // 2, -7 % 2)      # floor division rounds down, not toward zero</code></pre>
<p>A handy use of <code>%</code>: a number is even when <code>n % 2 == 0</code>. With <code>divmod(a, b)</code> you get both results at once.</p>
<pre><code>print(divmod(135, 60))</code></pre>

<h2>Precedence: who goes first</h2>
<p>Powers first, then multiply and divide, then add and subtract, and <code>not</code> before <code>and</code> before <code>or</code>. When in doubt, add brackets. They cost nothing and make the code easier to read.</p>
<pre><code>print(2 + 3 * 4 ** 2)
print((2 + 3) * 4 ** 2)
print(True or False and False)</code></pre>

<h2>Chained comparisons</h2>
<p>Python lets you write a range check the way you would on paper.</p>
<pre><code>age = 34
print(18 <= age < 65)       # same as 18 <= age and age < 65
print(1 < 5 < 3)</code></pre>

<h2><code>==</code> or <code>is</code>?</h2>
<p><code>==</code> asks "do these have the same <b>value</b>?". <code>is</code> asks "are these the very same <b>object</b> in memory?". Use <code>==</code> for numbers, text and lists. Keep <code>is</code> for <code>None</code>.</p>
<pre><code>a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b, a is c)

result = None
print(result is None)</code></pre>

<h2>What <code>and</code> / <code>or</code> really return</h2>
<p>They do not only return True or False. They return one of the two values, and they stop as soon as the answer is known. This gives a short way to set a default.</p>
<pre><code>name = ""
shown = name or "guest"      # empty text counts as False
print(shown)
print(0 or 5, 3 and 7, 0 and 7)</code></pre>
<p>Values that count as False: <code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>, <code>()</code>, <code>set()</code> and <code>None</code>. Everything else counts as True.</p>

<h2>A decision in one line</h2>
<pre><code>score = 71
grade = "pass" if score >= 60 else "fail"
print(grade)</code></pre>
<p>Read it as: <i>value if condition else other value</i>. Use it for simple choices only. If it gets long, write a normal <code>if</code>.</p>

<h2>Assign and test in one go</h2>
<p>The walrus operator <code>:=</code> stores a value and lets you use it right away. It saves repeating a calculation.</p>
<pre><code>readings = [3, 9, 4, 12]
if (n := len(readings)) > 3:
    print("many readings:", n)</code></pre>`, [
["What does <code>17 % 5</code> give?", ["3", "2", "3.4", "12"], 1, "17 = 3 × 5 + 2, so the remainder is 2."],
["Which is the best check that <code>x</code> is missing?", ["x == None", "x is None", "x = None", "not x == 0"], 1, "<code>is None</code> is the usual way."],
["What does <code>0 or 8</code> give?", ["0", "True", "8", "False"], 2, "<code>or</code> returns the first value that counts as True, here 8."]
]),

L("py-match", "Choosing with match", "Replace a long chain of elif with match and case, including patterns for lists and a catch-all.",
["match", "case", "pattern", "elif"], R`
<h2>Many branches, one tidy block</h2>
<p>Since Python 3.10 there is <code>match</code>. It compares one value against several <code>case</code> patterns, from the top, and runs the first one that fits. The underscore <code>_</code> matches anything and works as "otherwise".</p>
<pre><code>def describe(code):
    match code:
        case 200:
            return "ok"
        case 404:
            return "not found"
        case 500:
            return "server error"
        case _:
            return "unknown"

print(describe(404), describe(302))</code></pre>

<h2>Several values in one case</h2>
<p>Use <code>|</code> to say "this or that".</p>
<pre><code>def day_type(day):
    match day:
        case "Sat" | "Sun":
            return "weekend"
        case _:
            return "work day"

print(day_type("Sun"), day_type("Tue"))</code></pre>

<h2>Looking inside a list</h2>
<p>A case can describe the <b>shape</b> of a list and give names to the parts.</p>
<pre><code>def read(command):
    match command:
        case ["go", direction]:
            return "walking " + direction
        case ["take", *items]:
            return "taking " + str(len(items)) + " things"
        case []:
            return "nothing to do"
        case _:
            return "?"

print(read(["go", "north"]))
print(read(["take", "key", "map", "lamp"]))
print(read([]))</code></pre>
<p><code>*items</code> collects everything that is left into a list.</p>

<h2>Add a condition with <code>if</code></h2>
<pre><code>def size(n):
    match n:
        case int() if n < 0:
            return "negative"
        case int() if n < 10:
            return "small"
        case int():
            return "big"
        case _:
            return "not a whole number"

print(size(-4), size(7), size(70), size("a"))</code></pre>
<p>When there are only two branches, a plain <code>if</code> is simpler. <code>match</code> shines when you have many cases or a list shape to take apart.</p>`, [
["Which pattern means 'anything else'?", ["case *", "case _", "case else", "case None"], 1, "The underscore matches any value."],
["Which symbol joins two options in one case?", ["+", "&", "|", ","], 2, "<code>case 'Sat' | 'Sun'</code>."],
["In <code>case ['take', *items]</code>, what is <code>items</code> for <code>['take', 'a', 'b']</code>?", ["<code>'a'</code>", "<code>['a', 'b']</code>", "<code>2</code>", "<code>['take']</code>"], 1, "The star collects the rest into a list."]
]),

L("py-slicing", "Slicing and Editing Lists", "Take pieces with start, stop and step, copy a list safely, and add, remove, find and unpack items.",
["slice", "copy", "insert", "remove", "unpack", "del"], R`
<h2>Slices: start, stop, step</h2>
<p><code>items[start:stop:step]</code> takes a piece. The stop position is <b>not</b> included. Every part is optional, and negative numbers count from the end.</p>
<pre><code>nums = [10, 20, 30, 40, 50, 60, 70]
print(nums[2:5])       # positions 2, 3, 4
print(nums[:3])        # the first three
print(nums[-2:])       # the last two
print(nums[::2])       # every second item
print(nums[::-1])      # reversed</code></pre>
<p>The same works on text: <code>"python"[::-1]</code> gives <code>"nohtyp"</code>.</p>

<h2>A slice is a copy</h2>
<p>Writing <code>b = a</code> does not copy a list. Both names point at the same list. A full slice makes a new one.</p>
<pre><code>a = [1, 2, 3]
alias = a
copy = a[:]            # or a.copy()
a.append(4)
print(alias)           # changed too
print(copy)            # not changed</code></pre>
<p>This copy is <i>shallow</i>: a list inside the list is still shared.</p>

<h2>Change the list</h2>
<pre><code>tasks = ["write", "test", "ship"]
tasks.insert(1, "review")     # put at position 1
tasks.extend(["celebrate", "rest"])
tasks.remove("test")          # removes the first match
last = tasks.pop()            # takes off and returns the last item
del tasks[0]                  # delete by position
print(tasks, last)
print(tasks.index("ship"))    # where is it?
print("ship" in tasks)</code></pre>
<p><code>append</code> adds one item. <code>extend</code> adds many. <code>remove</code> asks for a value, <code>pop</code> and <code>del</code> work with a position.</p>

<h2>Unpacking</h2>
<p>Split a list or tuple into names in one line. A star takes whatever is left.</p>
<pre><code>first, second = [5, 8]
head, *middle, tail = [1, 2, 3, 4, 5]
print(first, second)
print(head, middle, tail)

a, b = 1, 2
a, b = b, a                   # swap without a temporary variable
print(a, b)</code></pre>`, [
["What is <code>[1, 2, 3, 4, 5][1:4]</code>?", ["[1, 2, 3, 4]", "[2, 3, 4]", "[2, 3, 4, 5]", "[2, 3]"], 1, "Positions 1, 2, 3. The stop is not included."],
["After <code>b = a</code> and <code>a.append(9)</code>, what happens to <code>b</code>?", ["nothing", "it also shows the 9", "an error", "it becomes empty"], 1, "Both names point at the same list."],
["What does <code>head, *rest = [4, 5, 6]</code> make <code>rest</code>?", ["4", "[5, 6]", "[4, 5]", "6"], 1, "The star collects the remaining items."]
]),

L("py-dict-set", "Dictionary and Set Tools", "Safe lookups with get, setdefault, items and merging, plus set operations for comparing groups.",
["dict", "get", "setdefault", "set", "union", "items"], R`
<h2>Reading a dictionary safely</h2>
<p><code>d["key"]</code> raises an error when the key is missing. <code>d.get("key", default)</code> gives the default instead.</p>
<pre><code>stock = {"apple": 4, "pear": 0}
print(stock.get("apple", 0))
print(stock.get("plum", 0))
print("pear" in stock)          # checks the keys</code></pre>

<h2>Looping with keys and values</h2>
<pre><code>stock = {"apple": 4, "pear": 0}
for fruit, count in stock.items():
    print(fruit, count)
print(list(stock.keys()), list(stock.values()))</code></pre>

<h2>Counting with setdefault</h2>
<p><code>setdefault(key, start)</code> adds the key with a starting value when it is missing, and returns what is stored. It is perfect for grouping.</p>
<pre><code>words = ["tea", "toast", "coffee", "cake", "tart"]
by_letter = {}
for w in words:
    by_letter.setdefault(w[0], []).append(w)
print(by_letter)</code></pre>

<h2>Update, merge, delete</h2>
<pre><code>base = {"a": 1, "b": 2}
extra = {"b": 20, "c": 3}
merged = {**base, **extra}      # later values win
print(merged)
base.update(extra)
print(base)
removed = base.pop("a")
print(removed, base)</code></pre>

<h2>Sets compare groups</h2>
<p>A set keeps each value once and has no order. Its operators answer "who is in both?" questions at once.</p>
<pre><code>mon = {"dana", "avi", "noa"}
tue = {"avi", "noa", "lior"}
print(mon & tue)      # in both
print(mon | tue)      # in either
print(mon - tue)      # only on Monday
print(mon ^ tue)      # in exactly one
print({"avi"} <= mon) # is it a subset?</code></pre>
<p>Looking up a value in a set is very fast, so turn a long list into a set when you check "is it in there?" many times. Remember that an empty set is written <code>set()</code>, because <code>{}</code> is an empty dictionary.</p>`, [
["What does <code>{'a': 1}.get('z', 0)</code> return?", ["an error", "None", "0", "1"], 2, "A missing key gives the default."],
["Which set operator gives items in both sets?", ["|", "&", "-", "^"], 1, "<code>&</code> is the intersection."],
["How do you write an empty set?", ["{}", "[]", "set()", "()"], 2, "<code>{}</code> would be an empty dictionary."]
]),

L("py-iterators", "Iterators and zip", "What a for loop does behind the scenes: iter, next, StopIteration, and the helpers zip, enumerate, reversed and any / all.",
["iterator", "next", "iter", "zip", "enumerate", "any", "all"], R`
<h2>Iterable and iterator</h2>
<p>A list, a string and a dictionary are <b>iterable</b>: you can loop over them. An <b>iterator</b> is the little object that remembers where you are. Ask for one with <code>iter()</code> and take the next value with <code>next()</code>.</p>
<pre><code>it = iter(["red", "green", "blue"])
print(next(it))
print(next(it))
print(next(it))
# next(it) now would raise StopIteration</code></pre>
<p>A <code>for</code> loop does exactly this for you and stops quietly when <code>StopIteration</code> arrives. You can give <code>next</code> a second value to use instead of the error.</p>
<pre><code>it = iter([1])
print(next(it, "done"))
print(next(it, "done"))</code></pre>

<h2>One pass only</h2>
<p><code>range</code>, <code>zip</code>, <code>map</code> and generators are lazy: they produce values on demand and you can walk them once.</p>
<pre><code>pairs = zip(["a", "b"], [1, 2])
print(list(pairs))
print(list(pairs))     # already used up</code></pre>

<h2>Handy helpers</h2>
<pre><code>names = ["Dana", "Avi", "Noa"]
ages = [31, 27, 40]

for place, name in enumerate(names, start=1):
    print(place, name)

for name, age in zip(names, ages):
    print(name, age)

print(dict(zip(names, ages)))
print(list(reversed(names)))</code></pre>

<h2>Is any or every item true?</h2>
<pre><code>temps = [18, 22, 31, 25]
print(any(t > 30 for t in temps))
print(all(t > 15 for t in temps))
print(sum(t > 20 for t in temps))   # True counts as 1</code></pre>
<p><code>zip</code> stops at the shortest input. <code>any</code> and <code>all</code> also stop as soon as the answer is clear.</p>`, [
["What does <code>next(it)</code> raise when nothing is left?", ["IndexError", "KeyError", "StopIteration", "ValueError"], 2, "That is how an iterator says it is finished."],
["What is <code>list(zip('ab', [1, 2, 3]))</code>?", ["[('a', 1), ('b', 2)]", "[('a', 1), ('b', 2), (None, 3)]", "an error", "[('a', 'b')]"], 0, "zip stops at the shortest input."],
["What does <code>all([])</code> return?", ["False", "True", "None", "an error"], 1, "No item is false, so all of them are true."]
]),

L("py-closures", "Closures and Decorators", "A function that remembers, functions inside functions, nonlocal, and wrapping a function with a decorator.",
["closure", "nonlocal", "decorator", "wraps", "higher-order"], R`
<h2>Functions are values</h2>
<p>You can pass a function to another function, return it, or keep it in a list.</p>
<pre><code>def twice(f, x):
    return f(f(x))

print(twice(lambda n: n + 3, 10))</code></pre>

<h2>A function that remembers</h2>
<p>A function defined inside another one can use the outer variables, even after the outer function has finished. This is a <b>closure</b>.</p>
<pre><code>def make_tax(rate):
    def add_tax(price):
        return round(price * (1 + rate), 2)
    return add_tax

vat = make_tax(0.17)
print(vat(100))
print(make_tax(0.5)(10))</code></pre>

<h2>Changing the remembered value: nonlocal</h2>
<p>Reading an outer variable works by itself. To <b>assign</b> to it you must say <code>nonlocal</code>.</p>
<pre><code>def counter():
    count = 0
    def tick():
        nonlocal count
        count += 1
        return count
    return tick

c = counter()
print(c(), c(), c())</code></pre>

<h2>Decorators</h2>
<p>A decorator is a function that takes a function and returns an improved one. The line <code>@name</code> above a definition is a short way to apply it.</p>
<pre><code>def shout(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper() + "!"
    return wrapper

@shout
def greet(name):
    return "hello " + name

print(greet("dana"))</code></pre>
<p>It is the same as writing <code>greet = shout(greet)</code>.</p>

<h2>Keep the original name with wraps</h2>
<p>After decorating, <code>greet.__name__</code> would be "wrapper". The helper <code>functools.wraps</code> copies the name and docstring back.</p>
<pre><code>from functools import wraps

def count_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def square(n):
    return n * n

square(3); square(4)
print(square.__name__, square.calls)</code></pre>`, [
["What does a closure do?", ["runs a function twice", "remembers variables of the function around it", "closes a file", "stops a loop"], 1, "The inner function keeps access to the outer variables."],
["Which word lets an inner function assign to an outer variable?", ["global", "outer", "nonlocal", "static"], 2, "<code>nonlocal count</code>."],
["<code>@shout</code> above <code>def greet</code> is the same as…", ["greet = shout", "greet = shout(greet)", "shout = greet(shout)", "shout(greet())"], 1, "The decorator receives the function and returns a new one."]
]),

L("py-oop-more", "More About Classes", "Class and instance attributes, class and static methods, properties, super, several parents, and special methods.",
["class", "property", "classmethod", "staticmethod", "super", "dunder", "mro"], R`
<h2>Class attributes and instance attributes</h2>
<p>A variable set inside <code>__init__</code> belongs to one object. A variable set in the class body is shared by all objects.</p>
<pre><code>class Account:
    bank = "Pierogi Bank"          # shared by every account

    def __init__(self, owner, balance=0):
        self.owner = owner         # different for each object
        self.balance = balance

a = Account("Dana", 50)
b = Account("Avi")
print(a.bank, b.bank, a.owner, b.owner)</code></pre>

<h2>Three kinds of method</h2>
<pre><code>class Temp:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, f):      # builds an object another way
        return cls((f - 32) * 5 / 9)

    @staticmethod
    def is_valid(c):                  # needs no object at all
        return c >= -273.15

    @property
    def kelvin(self):                 # used like an attribute, no brackets
        return self.celsius + 273.15

t = Temp.from_fahrenheit(212)
print(t.celsius, t.kelvin, Temp.is_valid(-300))</code></pre>
<p>A normal method receives <code>self</code>, a class method receives the class, a static method receives nothing extra.</p>

<h2>Special methods</h2>
<p>Names with double underscores let your class work with Python's own syntax.</p>
<pre><code>class Basket:
    def __init__(self, items):
        self.items = list(items)

    def __len__(self):
        return len(self.items)

    def __str__(self):
        return "Basket of " + ", ".join(self.items)

    def __eq__(self, other):
        return sorted(self.items) == sorted(other.items)

    def __add__(self, other):
        return Basket(self.items + other.items)

x = Basket(["tea", "jam"])
y = Basket(["jam", "tea"])
print(len(x), x == y)
print(x + Basket(["bread"]))</code></pre>

<h2>Inheritance and super</h2>
<p>A child class can reuse its parent. <code>super()</code> calls the parent's version of a method.</p>
<pre><code>class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return self.name + " makes a sound"

class Dog(Animal):
    def __init__(self, name, trick):
        super().__init__(name)
        self.trick = trick
    def speak(self):
        return super().speak() + ": woof"

d = Dog("Rex", "roll")
print(d.speak(), isinstance(d, Animal))</code></pre>

<h2>More than one parent</h2>
<p>A class may list several parents. Python looks for a method in a fixed order, shown by <code>__mro__</code>.</p>
<pre><code>class Swimmer:
    def move(self):
        return "swim"

class Walker:
    def move(self):
        return "walk"

class Duck(Swimmer, Walker):
    pass

print(Duck().move())
print([c.__name__ for c in Duck.__mro__])</code></pre>
<p>The first parent in the list wins. Use several parents with care, since they can make code confusing.</p>`, [
["Which method receives the class itself as its first argument?", ["a normal method", "a class method", "a static method", "__init__"], 1, "<code>@classmethod</code> gives you <code>cls</code>."],
["What does <code>@property</code> let you do?", ["read a method like an attribute", "delete a class", "make a method private", "run code twice"], 0, "You write <code>obj.kelvin</code> without brackets."],
["Which special method makes <code>len(obj)</code> work?", ["__size__", "__len__", "__count__", "__str__"], 1, "<code>len()</code> calls <code>__len__</code>."]
]),

L("py-with", "The with Statement and Scripts", "Open and close things safely with with, write your own context manager, and use if __name__ == \"__main__\".",
["with", "context manager", "__main__", "script", "assert"], R`
<h2>Cleaning up automatically</h2>
<p>Files, database connections and locks must be closed when you finish, even if an error happens in the middle. The <code>with</code> statement does that for you.</p>
<pre><code>with open("notes.txt", "w") as f:
    f.write("first line\n")
    f.write("second line\n")

with open("notes.txt") as f:
    for line in f:
        print(line.strip())
# here the file is closed already
print(f.closed)</code></pre>

<h2>Your own: contextlib</h2>
<p>You can build a <code>with</code> block from a generator. The code before <code>yield</code> runs on entry and the code after it runs on exit.</p>
<pre><code>from contextlib import contextmanager

@contextmanager
def announce(task):
    print("start", task)
    try:
        yield
    finally:
        print("end", task)

with announce("cleaning"):
    print("working")</code></pre>
<p>Because of <code>finally</code>, the "end" line prints even when the work inside fails.</p>

<h2>assert: a check while developing</h2>
<p><code>assert</code> stops with an error if a condition is false. It is a quick way to catch a wrong assumption.</p>
<pre><code>def average(nums):
    assert len(nums) > 0, "the list is empty"
    return sum(nums) / len(nums)

print(average([2, 4, 9]))</code></pre>

<h2>Run or import?</h2>
<p>Every file has a variable <code>__name__</code>. When you run the file directly it is <code>"__main__"</code>. When another file imports it, it holds the module name. This lets one file be both a tool and a script.</p>
<pre><code>def main():
    print("running as a script")

if __name__ == "__main__":
    main()</code></pre>
<p>Put your functions at the top and the "start here" code under this check. Then you can import the functions in a notebook or in tests without anything running by accident.</p>`, [
["What does <code>with open(...) as f:</code> guarantee?", ["the file is read twice", "the file is closed at the end", "the file is deleted", "the file is sorted"], 1, "It closes the file even after an error."],
["When is <code>__name__</code> equal to <code>'__main__'</code>?", ["when the file is imported", "when the file is run directly", "never", "inside a class"], 1, "Running the file directly sets it."],
["What does a failing <code>assert</code> raise?", ["AssertionError", "ValueError", "KeyError", "nothing"], 0, "It raises AssertionError with your message."]
])
]);

// "About this topic" boxes for the guided lessons (merged by js/py-explain.js).
const P = (what, eg) => ({ what, why: "You meet it in everyday life. " + eg });
window.PY_EXTRA_ABOUT = Object.assign(window.PY_EXTRA_ABOUT || {}, {
  "py-operators": P("Do the small calculations and yes-or-no checks that every program needs.", "Turning 135 minutes into 2 hours and 15 minutes."),
  "py-match": P("Pick one of many options without a long ladder of elif.", "A phone menu: press 1 for sales, 2 for support."),
  "py-slicing": P("Cut pieces out of a list and edit it safely.", "Taking the last three photos from an album."),
  "py-dict-set": P("Look things up by name and compare groups of items.", "Which friends came on Monday and also on Tuesday."),
  "py-iterators": P("Walk through items one at a time, and pair lists together.", "Reading a queue of people one by one."),
  "py-closures": P("Make functions that remember settings, and add behaviour around other functions.", "A price calculator that remembers today's tax rate."),
  "py-oop-more": P("Give your own types real-world behaviour, like adding or comparing them.", "Two shopping baskets that you can add together."),
  "py-with": P("Open something, use it, and be sure it is closed again.", "Opening a fridge, taking the milk, closing the door.")
});
})();
