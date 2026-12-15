"""Python topic notebooks: regroups the exercises of py_notebooks.py by topic and
adds new ones, so every topic has at least 10 exercises per level.
Exports PY_FULL and PY_BEGINNER (module id -> (title, items))."""
import re

import py_notebooks as base
from py_notebooks import ex, PD, SALES

NEW_F, NEW_B = {}, {}

NEW_F["python"] = [
    ex("Logic with and / or", "A loan is approved when income is at least 8000 **and** debt is under 2000. Store the decision as True or False.",
       "income, debt = 9500, 1200", "approved = None", "approved = income >= 8000 and debt < 2000", 'check("approved", approved, True)'),
    ex("range with a step", "Add up every multiple of 5 from 5 to 50 (5, 10, ... 50), using `range` with a step.",
       "", "total = None", "total = sum(range(5, 51, 5))", 'check("total", total, 275)'),
    ex("Counting in a loop", "Count how many of the numbers from 1 to 100 are divisible by 7.",
       "", "count = 0\nfor n in range(1, 101):\n    pass   # replace pass", "count = 0\nfor n in range(1, 101):\n    if n % 7 == 0:\n        count += 1",
       'check("multiples of 7", count, 14)'),
    ex("Float comparison", "The calculation `0.1 + 0.2` is not exactly 0.3 because of float precision. Use `math.isclose` to check whether it is close to 0.3.",
       "import math\nvalue = 0.1 + 0.2", "same = None", "same = math.isclose(value, 0.3)",
       'check("same", same, True)'),
    ex("Rounding for display", "Round the price to 2 decimal places for display.",
       "price = 19.9876", "shown = None", "shown = round(price, 2)", 'check("shown", shown, 19.99)'),
    ex("Importing a module", "Import `math` and use it to compute the square root of 144.",
       "", "root = None", "import math\nroot = math.sqrt(144)", 'check("root", root, 12.0)'),
    ex("Importing with from and as", "Import `floor` directly from `math`, and import `math` as `m`. Store `floor(3.7)` and `m.ceil(3.2)`.",
       "", "down = None\nup = None", "from math import floor\nimport math as m\ndown = floor(3.7)\nup = m.ceil(3.2)",
       'check("down", down, 3)\ncheck("up", up, 4)'),
]
NEW_F["py-text"] = [
    ex("Slicing text", "Take the year (first 4 characters) and the month (characters 5-6) from the date string, as ints.",
       'date = "2024-07-15"', "year = None\nmonth = None", "year = int(date[:4])\nmonth = int(date[5:7])",
       'check("year", year, 2024)\ncheck("month", month, 7)'),
    ex("Counting words", "How many words are in the sentence, and how many times does \"the\" appear (any case)?",
       'text = "The cat saw the dog and THE bird"', "n_words = None\nn_the = None",
       'n_words = len(text.split())\nn_the = text.lower().split().count("the")', 'check("words", n_words, 8)\ncheck("the", n_the, 3)'),
    ex("Formatting numbers", "Show the price with exactly two decimals, like `Price: 3.50`, using an f-string with `:.2f`.",
       "price = 3.5", "label = None", 'label = f"Price: {price:.2f}"', 'check("label", label, "Price: 3.50")'),
    ex("Initials", "Build the initials of the full name in capitals, like `DL`.",
       'full = "dana levi"', "initials = None", 'initials = "".join(w[0].upper() for w in full.split())', 'check("initials", initials, "DL")'),
    ex("Regex: emails", "Find every email address in the text with `re.findall`.",
       'import re\ntext = "Write to dana@mail.com or avi@site.org today"', "emails = None",
       'emails = re.findall(r"[\\w.]+@[\\w.]+\\w", text)', 'check("emails", emails, ["dana@mail.com", "avi@site.org"])'),
]
NEW_F["py-collections"] = [
    ex("Slicing a list", "Take the three largest scores: sort from big to small, then slice the first three.",
       "scores = [72, 95, 58, 88, 91]", "top3 = None", "top3 = sorted(scores, reverse=True)[:3]", 'check("top 3", top3, [95, 91, 88])'),
    ex("A list comprehension with a filter", "Make a list of the squares of the even numbers from 1 to 10.",
       "", "squares = None", "squares = [n * n for n in range(1, 11) if n % 2 == 0]", 'check("squares", squares, [4, 16, 36, 64, 100])'),
    ex("A dict comprehension", "Map each word to its length.",
       'words = ["data", "ml", "python"]', "lengths = None", "lengths = {w: len(w) for w in words}",
       'check("lengths", lengths, {"data": 4, "ml": 2, "python": 6})'),
]
NEW_F["py-funcs"] = [
    ex("Return two values", "Write `stats(nums)` that returns the minimum and the maximum as a tuple.",
       "", "def stats(nums):\n    return None", "def stats(nums):\n    return min(nums), max(nums)", 'check("stats", stats([4, 9, 1]), (1, 9))'),
    ex("A function that calls a function", "`bmi(w, h)` is given. Write `label(w, h)` that returns \"high\" when the BMI is over 25, else \"ok\".",
       "def bmi(w, h):\n    return w / h ** 2", "def label(w, h):\n    return None",
       'def label(w, h):\n    return "high" if bmi(w, h) > 25 else "ok"', 'check("label(90, 1.8)", label(90, 1.8), "high")\ncheck("label(60, 1.7)", label(60, 1.7), "ok")'),
    ex("A lambda", "Store a lambda in `to_f` that turns Celsius into Fahrenheit: c × 9 / 5 + 32.",
       "", "to_f = None", "to_f = lambda c: c * 9 / 5 + 32", 'check("to_f(100)", None if to_f is None else to_f(100), 212)'),
    ex("map and filter", "Keep only the positive numbers, then double them, using `filter` and `map`.",
       "nums = [3, -1, 4, -5, 2]", "result = None", "result = list(map(lambda x: x * 2, filter(lambda x: x > 0, nums)))",
       'check("result", result, [6, 8, 4])'),
    ex("A generator", "Write `squares(n)` that yields 1², 2², ... n².",
       "", "def squares(n):\n    for i in range(1, n + 1):\n        yield None", "def squares(n):\n    for i in range(1, n + 1):\n        yield i * i",
       'check("list(squares(4))", list(squares(4)), [1, 4, 9, 16])'),
    ex("A docstring", "Write `area(r)` for a circle (π r², use `math.pi`), rounded to 2 places. Keep the docstring.",
       "", 'def area(r):\n    """Area of a circle with radius r."""\n    return None',
       'def area(r):\n    """Area of a circle with radius r."""\n    return round(math.pi * r ** 2, 2)',
       'check("area(2)", area(2), 12.57)'),
]
NEW_F["py-oop"] = [
    ex("__repr__", "Give `Point` a `__repr__` that returns `Point(3, 4)` for x = 3, y = 4.",
       "", 'class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return None',
       'class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f"Point({self.x}, {self.y})"',
       'check("repr", Point(3, 4).__repr__(), "Point(3, 4)")'),
    ex("A class with a list", "Finish `Cart`: `add(price)` stores a price, and `total()` returns their sum.",
       "", "class Cart:\n    def __init__(self):\n        self.items = []\n\n    def add(self, price):\n        pass   # replace pass\n\n    def total(self):\n        return sum(self.items)",
       "class Cart:\n    def __init__(self):\n        self.items = []\n\n    def add(self, price):\n        self.items.append(price)\n\n    def total(self):\n        return sum(self.items)",
       'c = Cart()\nc.add(10)\nc.add(25)\ncheck("total", c.total(), 35)'),
    ex("A dataclass", "`Item` is a dataclass with `name` and `price`. Make `with_tax()` return price × 1.17.",
       "from dataclasses import dataclass",
       "@dataclass\nclass Item:\n    name: str\n    price: float\n\n    def with_tax(self):\n        return None",
       "@dataclass\nclass Item:\n    name: str\n    price: float\n\n    def with_tax(self):\n        return self.price * 1.17",
       'check("with_tax", Item("pen", 10).with_tax(), 11.7)'),
    ex("raise", "Make `set_age` raise a ValueError when the age is negative, and return it otherwise.",
       "", "def set_age(age):\n    if age < 0:\n        pass   # replace pass: raise ValueError(...)\n    return age",
       'def set_age(age):\n    if age < 0:\n        raise ValueError("age can\'t be negative")\n    return age',
       'try:\n    set_age(-1)\n    raised = False\nexcept ValueError:\n    raised = True\ncheck("raises on -1", raised, True)'),
    ex("Catching a KeyError", "Return the price, or 0 when the item is missing.",
       'prices = {"tea": 12}', "def price(item):\n    try:\n        return prices[item]\n    except KeyError:\n        return None",
       "def price(item):\n    try:\n        return prices[item]\n    except KeyError:\n        return 0", 'check("cake (missing)", price("cake"), 0)'),
    ex("Inheritance and super()", "`Dog` builds on `Animal`. Make `speak()` return the parent's text plus \" Woof\".",
       'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return self.name + " says"',
       "class Dog(Animal):\n    def speak(self):\n        return None", 'class Dog(Animal):\n    def speak(self):\n        return super().speak() + " Woof"',
       'check("speak", Dog("Rex").speak(), "Rex says Woof")'),
]
NEW_F["py-io"] = [
    ex("Write and read a file", "Write the lines `a`, `b`, `c` to `letters.txt`, then read them back as a list without newlines.",
       'with open("letters.txt", "w") as f:\n    f.write("a\\nb\\nc\\n")', "lines = None",
       'lines = open("letters.txt").read().splitlines()', 'check("lines", lines, ["a", "b", "c"])'),
    ex("Append to a file", "Add the line `d` with mode \"a\", then count the lines.",
       'with open("letters.txt", "w") as f:\n    f.write("a\\nb\\nc\\n")\nwith open("letters.txt", "a") as f:\n    f.write("d\\n")', "n_lines = None",
       'n_lines = len(open("letters.txt").readlines())', 'check("lines", n_lines, 4)'),
    ex("Parse key=value lines", "Turn the config text into a dictionary of key → value.",
       'text = "host=localhost\\nport=8080\\nmode=test"', "config = None", 'config = dict(line.split("=") for line in text.splitlines())',
       'check("config", config, {"host": "localhost", "port": "8080", "mode": "test"})'),
    ex("Write CSV", "Write the rows with `csv.writer` into the StringIO `buf`, then count the lines of the text.",
       'import csv, io\nrows = [["name", "score"], ["Dana", 91], ["Avi", 78]]\nbuf = io.StringIO()\ncsv.writer(buf).writerows(rows)', "n_lines = None",
       "n_lines = len(buf.getvalue().splitlines())", 'check("lines", n_lines, 3)'),
    ex("Average from CSV", "Read the CSV with `csv.DictReader` and compute the average score.",
       'import csv, io\ntext = "name,score\\nDana,91\\nAvi,78\\nNoa,85"', "avg = None",
       'rows = list(csv.DictReader(io.StringIO(text)))\navg = sum(int(r["score"]) for r in rows) / len(rows)', 'check("average", avg, 84.67)'),
    ex("Nested JSON", "Get the city of the second user.",
       'import json\ntext = \'{"users": [{"name": "Dana", "city": "Haifa"}, {"name": "Avi", "city": "Eilat"}]}\'', "city = None",
       'city = json.loads(text)["users"][1]["city"]', 'check("city", city, "Eilat")'),
    ex("Python to JSON and back", "Turn the dictionary into JSON text with `json.dumps`, then back with `json.loads`.",
       'import json\ndata = {"a": [1, 2], "ok": True}', "text = None\nback = None", "text = json.dumps(data)\nback = json.loads(text)",
       'check("is text", isinstance(text, str), True)\ncheck("round trip", back == data, True)'),
]
NEW_F["numpy"] = [
    ex("linspace", "Make 5 evenly spaced points from 0 to 1.", "", "pts = None", "pts = np.linspace(0, 1, 5)", 'check("points", pts, [0, 0.25, 0.5, 0.75, 1])'),
    ex("A boolean mask on a table", "Make a copy of the table where every value above 6 is replaced by 0. Use `np.where`.",
       "m = np.arange(1, 10).reshape(3, 3)", "m2 = None", "m2 = np.where(m > 6, 0, m)", 'check("m2", m2, [[1, 2, 3], [4, 5, 6], [0, 0, 0]])'),
    ex("Transpose", "Flip rows and columns with `.T` and read the new shape.",
       "m = np.zeros((2, 5))", "shape = None", "shape = m.T.shape", 'check("shape", shape, (5, 2))'),
    ex("Labels with np.where", "Label each value 1 when positive and 0 otherwise.",
       "x = np.array([-2, 5, 0, 3])", "labels = None", "labels = np.where(x > 0, 1, 0)", 'check("labels", labels, [0, 1, 0, 1])'),
    ex("Row totals", "Total each row (one number per row) and find which row is largest.",
       "m = np.array([[1, 2, 3], [9, 0, 1], [4, 4, 4]])", "totals = None\nbiggest = None", "totals = m.sum(axis=1)\nbiggest = totals.argmax()",
       'check("row totals", totals, [6, 10, 12])\ncheck("biggest row", biggest, 2)'),
    ex("Random numbers with a seed", "Draw 1000 values from a normal distribution (mean 50, std 5) and round their mean to a whole number.",
       "rng = np.random.default_rng(0)", "sample = None\nm = None", "sample = rng.normal(50, 5, 1000)\nm = round(sample.mean())", 'check("mean", m, 50)'),
]
NEW_F["pandas"] = [
    ex("Read CSV from text", "Read the CSV text with `io.StringIO` and `pd.read_csv`, then compute the mean sales.",
       'import io\n' + PD + 'csv_text = "name,sales\\nDana,120\\nAvi,90\\nNoa,150\\n"',
       "avg = None",
       'df = pd.read_csv(io.StringIO(csv_text))\navg = df["sales"].mean()',
       'check("mean sales", avg, 120.0)'),
    ex("Read JSON from text", "Read the JSON text into a DataFrame and get the list of names.",
       'import io\n' + PD + 'json_text = \'[{"name":"Dana","city":"Haifa"},{"name":"Avi","city":"Eilat"}]\'',
       "names = None",
       'df = pd.read_json(io.StringIO(json_text))\nnames = df["name"].tolist()',
       'check("names", names, ["Dana", "Avi"])'),
    ex("Write CSV text", "Turn the DataFrame into CSV text without the index. Check that it has 3 lines (header + 2 rows).",
       PD + 'df = pd.DataFrame({"product": ["tea", "coffee"], "price": [12, 15]})',
       "n_lines = None",
       'csv_out = df.to_csv(index=False)\nn_lines = len(csv_out.strip().splitlines())',
       'check("lines", n_lines, 3)'),
    ex("loc with a column", "Get the names of the people older than 30, using `loc` with a condition and a column name.",
       PD + SALES, "names = None", 'names = df.loc[df["age"] > 30, "name"].tolist()', 'check("names", names, ["Dana", "Noa", "Tom"])'),
    ex("Sorting", "Sort by sales from high to low and read the top name.",
       PD + SALES, "top = None", 'top = df.sort_values("sales", ascending=False).iloc[0]["name"]', 'check("top", top, "Noa")'),
    ex("One-hot encoding", "One-hot encode the city column with `pd.get_dummies` and count the new columns that start with `city_`.",
       PD + SALES, "n_city_cols = None", 'enc = pd.get_dummies(df, columns=["city"])\nn_city_cols = sum(c.startswith("city_") for c in enc.columns)',
       'check("city columns", n_city_cols, 3)'),
    ex("A text column", "Clean the names: strip the spaces and title-case them, as a list.",
       PD + 's = pd.Series(["  dana ", "AVI", "noa  "])', "clean = None", "clean = s.str.strip().str.title().tolist()",
       'check("clean", clean, ["Dana", "Avi", "Noa"])'),
]

NEW_B["python"] = [
    ex("Subtracting", "Python subtracts like a calculator.", "", "result = None   # hint: 50 - 8", "result = 50 - 8", 'check("50 - 8", result, 42)'),
    ex("The remainder", "`%` gives what is left after dividing.", "", "left = None   # hint: 17 % 5", "left = 17 % 5", 'check("17 % 5", left, 2)'),
    ex("An if statement", "Age is 20, so the if block runs. Set the label there.", "age = 20",
       'label = "child"\nif age >= 18:\n    label = None   # hint: "adult"', 'label = "child"\nif age >= 18:\n    label = "adult"', 'check("label", label, "adult")'),
    ex("A loop total", "Add the numbers 1 to 5. Fill in the line inside the loop.", "",
       "total = 0\nfor n in range(1, 6):\n    total = None   # hint: total + n", "total = 0\nfor n in range(1, 6):\n    total = total + n", 'check("total", total, 15)'),
    ex("A float surprise", "Add 0.1 and 0.2. The result is very close to 0.3, but not exactly equal. Check it with `math.isclose`.",
       "import math\nvalue = 0.1 + 0.2", "same = None   # hint: math.isclose(value, 0.3)", "same = math.isclose(value, 0.3)", 'check("same", same, True)'),
    ex("Round a number", "Round 3.14159 to 2 decimal places.", "", "answer = None   # hint: round(3.14159, 2)", "answer = round(3.14159, 2)", 'check("rounded", answer, 3.14)'),
    ex("Use math.sqrt", "Import math and get the square root of 25.", "", "import math\nroot = None   # hint: math.sqrt(25)", "import math\nroot = math.sqrt(25)", 'check("root", root, 5.0)'),
    ex("Import one name", "Import `floor` from `math` and use it on 4.9.", "", "from math import floor\nanswer = None   # hint: floor(4.9)", "from math import floor\nanswer = floor(4.9)", 'check("floor", answer, 4)'),
]
NEW_B["py-text"] = [
    ex("Upper case", "`upper()` makes capital letters.", 'word = "data"', "big = None   # hint: word.upper()", "big = word.upper()", 'check("big", big, "DATA")'),
    ex("First letter", "Position 0 is the first character.", 'word = "python"', "first = None   # hint: word[0]", "first = word[0]", 'check("first", first, "p")'),
    ex("An f-string", "Put the name inside the braces.", 'name = "Noa"', 'msg = None   # hint: f"Hi {name}"', 'msg = f"Hi {name}"', 'check("msg", msg, "Hi Noa")'),
    ex("Is it inside?", "`in` checks whether text contains other text.", 'text = "machine learning"', 'answer = None   # hint: "learn" in text',
       'answer = "learn" in text', 'check("contains learn", answer, True)'),
]
NEW_B["py-collections"] = [
    ex("Last item of a list", "Position -1 is the last item.", "nums = [4, 8, 15, 16]", "last = None   # hint: nums[-1]", "last = nums[-1]", 'check("last", last, 16)'),
]
NEW_B["py-funcs"] = [
    ex("A default value", "Call the function with only the price; tax uses its default.", "def total(price, tax=10):\n    return price + tax",
       "result = None   # hint: total(50)", "result = total(50)", 'check("total(50)", result, 60)'),
    ex("Calling by name", "Pass the arguments by name.", "def box(w, h):\n    return w * h", "result = None   # hint: box(w=3, h=4)",
       "result = box(w=3, h=4)", 'check("box", result, 12)'),
    ex("Return a value", "Make the function return double its input.", "", "def double(x):\n    return None   # hint: x * 2",
       "def double(x):\n    return x * 2", 'check("double(7)", double(7), 14)'),
    ex("sorted with a key", "Sort the words by length.", 'words = ["kiwi", "fig", "banana"]', "s = None   # hint: sorted(words, key=len)",
       "s = sorted(words, key=len)", 'check("sorted", s, ["fig", "kiwi", "banana"])'),
    ex("max with a key", "Find the longest word.", 'words = ["kiwi", "fig", "banana"]', "longest = None   # hint: max(words, key=len)",
       "longest = max(words, key=len)", 'check("longest", longest, "banana")'),
    ex("A generator expression", "Add up the squares of 1, 2, 3.", "", "total = None   # hint: sum(x * x for x in [1, 2, 3])",
       "total = sum(x * x for x in [1, 2, 3])", 'check("total", total, 14)'),
]
NEW_B["py-oop"] = [
    ex("Change an attribute", "Set the dog's age to 5.", "class Dog:\n    def __init__(self):\n        self.age = 1\nd = Dog()",
       "d.age = None   # hint: 5", "d.age = 5", 'check("age", d.age, 5)'),
    ex("A method with an argument", "`c.add(3)` adds 3 to the counter. Read `c.n` afterwards.",
       "class Counter:\n    def __init__(self):\n        self.n = 0\n    def add(self, k):\n        self.n += k\nc = Counter()\nc.add(3)",
       "result = None   # hint: c.n", "result = c.n", 'check("n", result, 3)'),
    ex("Two objects", "Each object keeps its own data. Add the two balances.", "class Acc:\n    def __init__(self, b):\n        self.b = b\na = Acc(100)\nb = Acc(50)",
       "total = None   # hint: a.b + b.b", "total = a.b + b.b", 'check("total", total, 150)'),
    ex("An inherited method", "`Puppy` inherits `speak` from `Dog`. Call it.", 'class Dog:\n    def speak(self):\n        return "Woof"\nclass Puppy(Dog):\n    pass\np = Puppy()',
       "sound = None   # hint: p.speak()", "sound = p.speak()", 'check("sound", sound, "Woof")'),
    ex("Catch an error", "Dividing by zero fails, so the except block runs. Set the result there.", "",
       "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    result = None   # hint: 0", "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    result = 0",
       'check("result", result, 0)'),
    ex("Which error?", "Store, as text, the name of the error that `int(\"abc\")` raises.", "",
       'name = None   # hint: "ValueError"', 'name = "ValueError"', 'try:\n    int("abc")\nexcept Exception as e:\n    real = type(e).__name__\ncheck("error name", name, real)'),
    ex("isinstance", "`isinstance(obj, Class)` checks an object's type.", "class Cat:\n    pass\nc = Cat()",
       "answer = None   # hint: isinstance(c, Cat)", "answer = isinstance(c, Cat)", 'check("is a Cat", answer, True)'),
]
NEW_B["py-io"] = [
    ex("Write a file", "Write the text \"hello\" into `hi.txt`. The check reads the file back.", "",
       'text = None   # hint: "hello"\nwith open("hi.txt", "w") as f:\n    f.write(text or "")',
       'text = "hello"\nwith open("hi.txt", "w") as f:\n    f.write(text or "")', 'check("file text", open("hi.txt").read() or None, "hello")'),
    ex("Read a file", "Read the whole file into `text`.", 'with open("hi.txt", "w") as f:\n    f.write("hello")', 'text = None   # hint: open("hi.txt").read()',
       'text = open("hi.txt").read()', 'check("text", text, "hello")'),
    ex("Lines of text", "`splitlines()` cuts text into lines.", 'text = "a\\nb\\nc"', "lines = None   # hint: text.splitlines()",
       "lines = text.splitlines()", 'check("lines", lines, ["a", "b", "c"])'),
    ex("Count lines", "How many lines does the text have?", 'text = "x\\ny\\nz\\nw"', "n = None   # hint: len(text.splitlines())",
       "n = len(text.splitlines())", 'check("lines", n, 4)'),
    ex("A number from a line", "Split the line and turn the second part into an int.", 'line = "pears 5"', "qty = None   # hint: int(line.split()[1])",
       "qty = int(line.split()[1])", 'check("qty", qty, 5)'),
    ex("Python to JSON", "`json.dumps` turns a dictionary into JSON text.", 'import json\ndata = {"a": 1}', "text = None   # hint: json.dumps(data)",
       "text = json.dumps(data)", 'check("text", text, \'{"a": 1}\')'),
    ex("A list in JSON", "Get the length of the list inside the JSON.", 'import json\ntext = \'{"tags": ["a", "b", "c"]}\'',
       'n = None   # hint: len(json.loads(text)["tags"])', 'n = len(json.loads(text)["tags"])', 'check("tags", n, 3)'),
    ex("CSV rows", "`csv.reader` gives each row as a list.", 'import csv, io\ntext = "a,b\\n1,2"', "rows = None   # hint: list(csv.reader(io.StringIO(text)))",
       "rows = list(csv.reader(io.StringIO(text)))", 'check("rows", rows, [["a", "b"], ["1", "2"]])'),
]
NEW_B["numpy"] = [
    ex("An array from a list", "`np.array` turns a list into an array.", "", "a = None   # hint: np.array([1, 2, 3])", "a = np.array([1, 2, 3])", 'check("a", a, [1, 2, 3])'),
    ex("The sum", "`.sum()` adds every value.", "a = np.array([5, 10, 15])", "total = None   # hint: a.sum()", "total = a.sum()", 'check("total", total, 30)'),
    ex("arange", "`np.arange(5)` is like range(5).", "", "a = None   # hint: np.arange(5)", "a = np.arange(5)", 'check("a", a, [0, 1, 2, 3, 4])'),
    ex("Reshape", "Turn 6 values into 2 rows and 3 columns.", "a = np.arange(6)", "m = None   # hint: a.reshape(2, 3)", "m = a.reshape(2, 3)",
       'check("shape", None if m is None else m.shape, (2, 3))'),
    ex("One value from a table", "`m[row, col]`, counting from 0.", "m = np.array([[1, 2], [3, 4]])", "v = None   # hint: m[1, 0]", "v = m[1, 0]", 'check("m[1, 0]", v, 3)'),
    ex("Two arrays", "Add two arrays item by item.", "a = np.array([1, 2])\nb = np.array([10, 20])", "c = None   # hint: a + b", "c = a + b", 'check("a + b", c, [11, 22])'),
]
NEW_B["pandas"] = [
    ex("Read CSV text", "Read the CSV text into a DataFrame with `pd.read_csv(io.StringIO(csv_text))`.",
       'import io\n' + PD + 'csv_text = "name,score\\nDana,91\\nAvi,78\\n"',
       'df = None   # hint: pd.read_csv(io.StringIO(csv_text))',
       'df = pd.read_csv(io.StringIO(csv_text))',
       'check("rows", None if df is None else len(df), 2)'),
    ex("Average from CSV", "After reading the CSV, compute the average score.",
       'import io\n' + PD + 'csv_text = "name,score\\nDana,91\\nAvi,78\\nNoa,85\\n"\ndf = pd.read_csv(io.StringIO(csv_text))',
       'avg = None   # hint: df["score"].mean()',
       'avg = df["score"].mean()',
       'check("average", avg, 84.6667)'),
    ex("Inline DataFrame", "Build a small DataFrame from a dictionary.",
       PD,
       'df = None   # hint: pd.DataFrame({"city": ["Haifa", "Eilat"], "sales": [120, 80]})',
       'df = pd.DataFrame({"city": ["Haifa", "Eilat"], "sales": [120, 80]})',
       'check("rows", None if df is None else len(df), 2)'),
    ex("Column mean", "`.mean()` averages a column.", PD + SALES, 'avg_age = None   # hint: df["age"].mean()', 'avg_age = df["age"].mean()', 'check("mean age", avg_age, 31.8)'),
    ex("Column names", "`list(df.columns)` lists the column names.", PD + SALES, "cols = None   # hint: list(df.columns)", "cols = list(df.columns)",
       'check("columns", cols, ["name", "city", "age", "sales"])'),
    ex("A new column", "A new column holds sales times 2. Read its first value.", PD + SALES + 'df["double"] = df["sales"] * 2',
       'first = None   # hint: df["double"][0]', 'first = df["double"][0]', 'check("first", first, 240)'),
    ex("Group totals", "Total sales per city; read Eilat.", PD + SALES + 'totals = df.groupby("city")["sales"].sum()',
       'eilat = None   # hint: totals["Eilat"]', 'eilat = totals["Eilat"]', 'check("Eilat", eilat, 210)'),
]


# ---- topics added after comparing with the "Learn X in Y minutes" Python page (js/content/python-lxm.js)
NEW_F["python"] += [
    ex("Hours and minutes", "Turn 135 minutes into whole hours and the minutes that are left, using `//` and `%`.",
       "minutes = 135", "hours = None\nleft = None", "hours = minutes // 60\nleft = minutes % 60",
       'check("hours", hours, 2)\ncheck("left", left, 15)'),
    ex("Chained comparison", "Is the temperature at least 18 and below 26? Write it as one chained comparison.",
       "temp = 22", "comfortable = None", "comfortable = 18 <= temp < 26", 'check("comfortable", comfortable, True)'),
    ex("A one-line decision", "Set `label` to \"pass\" when the score is 60 or more, otherwise \"fail\", in a single line.",
       "score = 58", "label = None", 'label = "pass" if score >= 60 else "fail"', 'check("label", label, "fail")'),
    ex("match and case", "Write `kind(code)` with `match`: 200 gives \"ok\", 404 gives \"missing\", anything else gives \"other\".",
       "", "def kind(code):\n    return None",
       'def kind(code):\n    match code:\n        case 200:\n            return "ok"\n        case 404:\n            return "missing"\n        case _:\n            return "other"',
       'check("200", kind(200), "ok")\ncheck("404", kind(404), "missing")\ncheck("500", kind(500), "other")'),
]
NEW_B["python"] += [
    ex("Whole hours", "How many whole hours are in 135 minutes? Use `//` (division without the fraction).",
       "minutes = 135", "hours = None", "hours = minutes // 60", 'check("hours", hours, 2)'),
    ex("The remainder", "How many minutes are left over? `%` gives the remainder.",
       "minutes = 135", "left = None", "left = minutes % 60", 'check("left", left, 15)'),
]
NEW_F["py-collections"] += [
    ex("Slice with a step", "Take every second item of the list, starting from the first.",
       "days = [1, 2, 3, 4, 5, 6, 7]", "picked = None", "picked = days[::2]", 'check("picked", picked, [1, 3, 5, 7])'),
    ex("A real copy", "Make a separate copy of `a`, add 9 to the copy, and make sure `a` did not change.",
       "a = [1, 2, 3]", "b = None", "b = a.copy()\nb.append(9)", 'check("a", a, [1, 2, 3])\ncheck("b", b, [1, 2, 3, 9])'),
    ex("Star unpacking", "Split the list into the first item, the last item, and everything in between.",
       "values = [4, 8, 15, 16, 23]", "first = None\nlast = None\nmiddle = None", "first, *middle, last = values",
       'check("first", first, 4)\ncheck("last", last, 23)\ncheck("middle", middle, [8, 15, 16])'),
    ex("Group with setdefault", "Group the words by their first letter, using `setdefault`.",
       'words = ["tea", "toast", "cake", "coffee"]', "groups = None",
       "groups = {}\nfor w in words:\n    groups.setdefault(w[0], []).append(w)",
       'check("groups", groups, {"t": ["tea", "toast"], "c": ["cake", "coffee"]})'),
    ex("Set operations", "Find the names that came on both days, and the names that came on only one of them.",
       'mon = {"dana", "avi", "noa"}\ntue = {"avi", "noa", "lior"}', "both = None\nonly_one = None", "both = mon & tue\nonly_one = mon ^ tue",
       'check("both", both, {"avi", "noa"})\ncheck("only one", only_one, {"dana", "lior"})'),
]
NEW_B["py-collections"] += [
    ex("Slice a list", "Take the middle three items (positions 1, 2 and 3).",
       "nums = [10, 20, 30, 40, 50]", "middle = None   # hint: nums[1:4]", "middle = nums[1:4]", 'check("middle", middle, [20, 30, 40])'),
    ex("A safe lookup", "Read the price of \"plum\" and use 0 when it is missing.",
       'prices = {"apple": 3, "pear": 4}', 'price = None   # hint: prices.get("plum", 0)', 'price = prices.get("plum", 0)', 'check("price", price, 0)'),
]
NEW_F["py-funcs"] += [
    ex("zip and dict", "Build a dictionary from the two lists with `zip`.",
       'names = ["Dana", "Avi"]\nages = [31, 27]', "people = None", "people = dict(zip(names, ages))", 'check("people", people, {"Dana": 31, "Avi": 27})'),
    ex("any and all", "Is any temperature above 30, and are all of them above 15?",
       "temps = [18, 22, 31, 25]", "hot = None\nwarm = None", "hot = any(t > 30 for t in temps)\nwarm = all(t > 15 for t in temps)",
       'check("hot", hot, True)\ncheck("warm", warm, True)'),
    ex("A closure", "Write `make_adder(n)` that returns a function adding `n` to its input.",
       "", "def make_adder(n):\n    return None", "def make_adder(n):\n    def add(x):\n        return x + n\n    return add",
       'add5 = make_adder(5)\ncheck("add5(10)", add5(10) if callable(add5) else None, 15)'),
    ex("A decorator", "Write a decorator `double_it` that doubles the result of the function it wraps.",
       "", "def double_it(func):\n    return None",
       "def double_it(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs) * 2\n    return wrapper",
       'def seven():\n    return 7\n\nwrapped = double_it(seven)\ncheck("wrapped()", wrapped() if callable(wrapped) else None, 14)'),
]
NEW_B["py-funcs"] += [
    ex("Pair two lists", "Pair each name with its age using `zip`, then turn the result into a list.",
       'names = ["Dana", "Avi"]\nages = [31, 27]', 'pairs = None   # hint: list(zip(names, ages))', "pairs = list(zip(names, ages))",
       'check("pairs", pairs, [("Dana", 31), ("Avi", 27)])'),
]
NEW_F["py-oop"] += [
    ex("A property", "Add a property `area` to the class that returns width times height.",
       "", "class Rect:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    @property\n    def area(self):\n        return None",
       "class Rect:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    @property\n    def area(self):\n        return self.w * self.h",
       'check("area", Rect(3, 4).area, 12)'),
    ex("Special methods", "Make `len(basket)` work by writing `__len__`.",
       "", "class Basket:\n    def __init__(self, items):\n        self.items = items\n\n    def __len__(self):\n        return None",
       "class Basket:\n    def __init__(self, items):\n        self.items = items\n\n    def __len__(self):\n        return len(self.items)",
       'try:\n    n = len(Basket(["a", "b", "c"]))\nexcept TypeError:\n    n = None\ncheck("len", n, 3)'),
    ex("super()", "`Dog` should say what `Animal` says, plus \" woof\". Use `super()`.",
       "class Animal:\n    def speak(self):\n        return \"sound\"", "class Dog(Animal):\n    def speak(self):\n        return None",
       "class Dog(Animal):\n    def speak(self):\n        return super().speak() + \" woof\"", 'check("speak", Dog().speak(), "sound woof")'),
]
NEW_B["py-oop"] += [
    ex("Class attribute", "Every `Car` shares the same wheels value. Read it from the class.",
       "class Car:\n    wheels = 4", "n = None   # hint: Car.wheels", "n = Car.wheels", 'check("wheels", n, 4)'),
]
NEW_F["py-io"] += [
    ex("with and files", "Write two lines to a file with `with`, then read them back into a list.",
       "import os, tempfile\npath = os.path.join(tempfile.mkdtemp(), \"t.txt\")", "lines = None",
       'with open(path, "w") as f:\n    f.write("a\\nb\\n")\nwith open(path) as f:\n    lines = f.read().split()',
       'check("lines", lines, ["a", "b"])'),
    ex("assert", "`safe_mean` must stop with an AssertionError for an empty list. Add an `assert`.",
       "", "def safe_mean(nums):\n    return sum(nums) / len(nums)",
       "def safe_mean(nums):\n    assert len(nums) > 0\n    return sum(nums) / len(nums)",
       'try:\n    safe_mean([])\n    stopped = False\nexcept Exception as err:\n    stopped = isinstance(err, AssertionError)\ncheck("stops on empty", stopped, True)\ncheck("mean", safe_mean([2, 4]), 3)'),
]
NEW_B["py-io"] += [
    ex("Read with with", "Read the whole text of the file inside a `with` block.",
       "import os, tempfile\npath = os.path.join(tempfile.mkdtemp(), \"t.txt\")\nwith open(path, \"w\") as f:\n    f.write(\"hello\")",
       'text = None', 'with open(path) as f:\n    text = f.read()', 'check("text", text, "hello")'),
]


def _renumber(items):
    out = []
    for k, it in enumerate(items, 1):
        head = re.sub(r"^\d+\.\s*", "", it[1])
        out.append((it[0], f"{k}. {head}") + tuple(it[2:]))
    return out


_F, _B = base.PY_FULL, base.PY_BEGINNER
_TOPICS = {
    # module id: (title, [(old notebook, indexes)] full, [(old notebook, indexes)] beginner)
    "python": ("Python Basics", [("python", [0, 1, 4, 5, 6, 8, 9])], [("python", [0, 1, 2, 5, 6, 8])]),
    "py-text": ("Strings & Regex", [("python", [2, 3]), ("py-more", [6, 7, 8])], [("python", [3, 4]), ("py-more", [3, 4, 7, 8])]),
    "py-collections": ("Lists, Tuples, Sets & Dictionaries", [("python", [7]), ("py-core", [0, 1, 2, 3, 4, 5])],
                       [("python", [7, 9]), ("py-core", [0, 1, 2, 3, 4, 5, 8])]),
    "py-funcs": ("Functions", [("py-core", [6, 7, 8]), ("py-more", [9])], [("py-core", [6, 7, 9]), ("py-more", [9])]),
    "py-oop": ("Classes & Errors", [("py-more", [0, 1, 2]), ("py-core", [9])], [("py-more", [0, 1, 2])]),
    "py-io": ("Files, CSV & JSON", [("py-more", [3, 4, 5])], [("py-more", [5, 6])]),
    "numpy": ("NumPy", [("py-data", [0, 1, 2, 3])], [("py-data", [0, 1, 2, 3])]),
    "pandas": ("pandas", [("py-data", [4, 5, 6, 7, 8, 9])], [("py-data", [4, 5, 6, 7, 8, 9])]),
}

PY_FULL = {}
PY_BEGINNER = {}
for _mid, (_title, _fsrc, _bsrc) in _TOPICS.items():
    _f = [it for src, idx in _fsrc for i, it in enumerate(_F[src][1]) if i in idx] + NEW_F.get(_mid, [])
    _b = [it for src, idx in _bsrc for i, it in enumerate(_B[src][1]) if i in idx] + NEW_B.get(_mid, [])
    PY_FULL[_mid] = (_title, _renumber(_f))
    PY_BEGINNER[_mid] = (_title, _renumber(_b))
PY_FULL["py-algo"] = _F["py-algo"]
PY_BEGINNER["py-algo"] = _B["py-algo"]
