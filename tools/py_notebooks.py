"""Exercise notebooks for the Python category: 10 exercises per module, at the
Full level (PY_FULL) and the Beginner level (PY_BEGINNER).
Each item: ("ex", heading, prompt, starter, solution). Used by build_notebooks.py."""

PD = "import pandas as pd\n"
SALES = ('df = pd.DataFrame({\n'
         '    "name":  ["Dana", "Avi", "Noa", "Tom", "Lia"],\n'
         '    "city":  ["Haifa", "Eilat", "Haifa", "Acre", "Eilat"],\n'
         '    "age":   [31, 25, 40, 35, 28],\n'
         '    "sales": [120, 80, 150, 90, 130],\n'
         '})\n')


import re

_TRAILING = re.compile(r"^(\s*)(.*=\s*None(?:\s*,\s*None)*)\s+#\s*(.*)$")


def _hint_above(code):
    """Put a hint comment that follows "= None" on its own line above it, so a
    double-click on None selects only the word."""
    out = []
    for line in code.split("\n"):
        m = _TRAILING.match(line)
        out += [f"{m.group(1)}# {m.group(3)}", m.group(1) + m.group(2)] if m else [line]
    return "\n".join(out)


def ex(head, prompt, given, answer_lines, solution_lines, checks):
    """Build starter and solution from the same parts, so they never drift apart.
    Both get the Given / Your turn (or Answer) / Check headers, separated by blank lines."""
    if "None" in answer_lines:
        turn = "# Your turn: replace each None"
    else:
        turn = "# Your turn: replace pass with your code"
    g = ["# Given\n" + given] if given else []
    starter = "\n\n".join(g + [turn + "\n" + _hint_above(answer_lines), "# Check\n" + checks])
    solution = "\n\n".join(g + ["# Answer\n" + solution_lines, "# Check\n" + checks])
    return ("ex", head, prompt, starter, solution)


PY_FULL = {}
PY_BEGINNER = {}

# ---------------------------------------------------------------- Python Basics
PY_FULL["python"] = ("Python Basics", [
    ex("1. Python as a calculator", "A meal costs 84 and is split between 4 friends, plus a tip of 6 each. How much does each friend pay?",
       "", "each = None", "each = 84 / 4 + 6", 'check("each pays", each, 27)'),
    ex("2. Variables", "A rectangle is 7 wide and 3 high. Store its area and its perimeter.",
       "width, height = 7, 3", "area = None\nperimeter = None", "area = width * height\nperimeter = 2 * (width + height)",
       'check("area", area, 21)\ncheck("perimeter", perimeter, 20)'),
    ex("3. An f-string", "Build the sentence `3 items cost 60` with an f-string. Put `qty * price` inside the braces.",
       "qty, price = 3, 20", "message = None", 'message = f"{qty} items cost {qty * price}"', 'check("message", message, "3 items cost 60")'),
    ex("4. String methods", "Clean the name: remove the spaces around it and make it title case (`Dana Levi`).",
       'raw = "   dana levi  "', "clean = None", "clean = raw.strip().title()", 'check("clean", clean, "Dana Levi")'),
    ex("5. Converting types", "Both values came from a form as text. Add them as numbers.",
       'a, b = "12", "30"', "total = None", "total = int(a) + int(b)", 'check("total", total, 42)'),
    ex("6. Whole division and remainder", "200 minutes is how many full hours, and how many minutes are left over?",
       "minutes = 200", "hours = None\nleft = None", "hours = minutes // 60\nleft = minutes % 60",
       'check("hours", hours, 3)\ncheck("minutes left", left, 20)'),
    ex("7. if / elif / else", "Finish `grade`: 90 or more gives \"A\", 70 or more gives \"B\", anything else gives \"C\".",
       "", "def grade(score):\n    if score >= 90:\n        return None\n    elif score >= 70:\n        return None\n    else:\n        return None",
       'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 70:\n        return "B"\n    else:\n        return "C"',
       'check("grade(95)", grade(95), "A")\ncheck("grade(75)", grade(75), "B")\ncheck("grade(50)", grade(50), "C")'),
    ex("8. Lists", "Add 40 to the end of the list, then store the first value, the last value and the length.",
       "temps = [21, 25, 19, 30]", "temps.append(None)\nfirst = None\nlast = None\nn = None",
       "temps.append(40)\nfirst = temps[0]\nlast = temps[-1]\nn = len(temps)",
       'check("first", first, 21)\ncheck("last", last, 40)\ncheck("length", n, 5)'),
    ex("9. A for loop", "Add up the even numbers from 1 to 20 with a loop.",
       "", "total = 0\nfor n in range(1, 21):\n    pass   # replace pass: add n when it is even",
       "total = 0\nfor n in range(1, 21):\n    if n % 2 == 0:\n        total += n", 'check("sum of evens", total, 110)'),
    ex("10. A while loop", "Money grows by 5% a year. How many years until 1000 becomes at least 1500?",
       "money = 1000\nyears = 0", "while None:   # replace None with the condition\n    money *= 1.05\n    years += 1",
       "while money < 1500:\n    money *= 1.05\n    years += 1", 'check("years", years, 9)'),
])

PY_BEGINNER["python"] = ("Python Basics", [
    ex("1. Adding", "Python can add like a calculator.", "", "result = None   # hint: 15 + 27", "result = 15 + 27", 'check("15 + 27", result, 42)'),
    ex("2. A variable", "Store the number 5 in a variable called `apples`.", "", "apples = None   # hint: 5", "apples = 5", 'check("apples", apples, 5)'),
    ex("3. Using a variable", "Double the price.", "price = 12", "double = None   # hint: price * 2", "double = price * 2", 'check("double", double, 24)'),
    ex("4. Joining text", "Join \"Hello, \" and the name with `+`.", 'name = "Dana"', 'greeting = None   # hint: "Hello, " + name',
       'greeting = "Hello, " + name', 'check("greeting", greeting, "Hello, Dana")'),
    ex("5. Length of a word", "`len` counts the characters in a string.", "", 'length = None   # hint: len("python")',
       'length = len("python")', 'check("length", length, 6)'),
    ex("6. Text to a number", "`int` turns text into a whole number.", 'text = "41"', "number = None   # hint: int(text) + 1",
       "number = int(text) + 1", 'check("number", number, 42)'),
    ex("7. True or False", "A comparison gives True or False. Is 7 bigger than 5?", "", "answer = None   # hint: 7 > 5", "answer = 7 > 5", 'check("7 > 5", answer, True)'),
    ex("8. First item of a list", "Positions start at 0.", 'fruits = ["apple", "pear", "fig"]', "first = None   # hint: fruits[0]",
       "first = fruits[0]", 'check("first", first, "apple")'),
    ex("9. Counting with range", "`list(range(5))` makes the numbers from 0 up to (not including) 5.", "", "numbers = None   # hint: list(range(5))",
       "numbers = list(range(5))", 'check("numbers", numbers, [0, 1, 2, 3, 4])'),
    ex("10. Adding up a list", "`sum` adds every number in a list.", "scores = [4, 8, 6]", "total = None   # hint: sum(scores)",
       "total = sum(scores)", 'check("total", total, 18)'),
])

# ------------------------------------------------------- Collections & Functions
PY_FULL["py-core"] = ("Collections & Functions", [
    ex("1. Tuple unpacking", "Unpack the point into `x` and `y`, then compute its distance from (0, 0).",
       "point = (6, 8)", "x, y = None, None\ndist = None", "x, y = point\ndist = (x ** 2 + y ** 2) ** 0.5", 'check("distance", dist, 10)'),
    ex("2. Unique values", "How many different cities are in the list?",
       'cities = ["Haifa", "Eilat", "Haifa", "Acre", "Eilat", "Haifa"]', "n_unique = None", "n_unique = len(set(cities))", 'check("unique cities", n_unique, 3)'),
    ex("3. Set operations", "Which skills do both candidates have? Store them as a sorted list.",
       'a = {"python", "sql", "excel", "stats"}\nb = {"python", "r", "stats"}', "both = None", "both = sorted(a & b)", 'check("both", both, ["python", "stats"])'),
    ex("4. Counting with a dictionary", "Count how many times each word appears. Use `counts.get(w, 0) + 1`.",
       'words = ["a", "b", "a", "c", "a"]', "counts = {}\nfor w in words:\n    pass   # replace pass",
       "counts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1", 'check("counts", counts, {"a": 3, "b": 1, "c": 1})'),
    ex("5. Find the best", "Which product sold the most? Loop over the dictionary and keep the best so far.",
       'sold = {"tea": 40, "coffee": 75, "juice": 60}', "best = None", "best = max(sold, key=sold.get)", 'check("best seller", best, "coffee")'),
    ex("6. zip", "Compute the total bill: quantity times price for each item, added up.",
       "qty = [2, 1, 3]\nprice = [10, 50, 4]", "bill = None", "bill = sum(q * p for q, p in zip(qty, price))", 'check("bill", bill, 82)'),
    ex("7. A function with a default", "Write `price_with_tax(price, tax=0.17)` that returns the price plus tax, rounded to 2 places.",
       "", "def price_with_tax(price, tax=0.17):\n    return None",
       "def price_with_tax(price, tax=0.17):\n    return round(price * (1 + tax), 2)",
       'check("default tax", price_with_tax(100), 117)\ncheck("5% tax", price_with_tax(100, 0.05), 105)'),
    ex("8. *args", "Write `average(*args)` that returns the mean of any number of values.",
       "", "def average(*args):\n    return None", "def average(*args):\n    return sum(args) / len(args)",
       'check("average(4, 8, 6)", average(4, 8, 6), 6)\ncheck("average(10, 20)", average(10, 20), 15)'),
    ex("9. sorted with a key", "Sort the people from oldest to youngest and keep only the names.",
       'people = [("Dana", 31), ("Avi", 25), ("Noa", 40)]', "names = None",
       "names = [p[0] for p in sorted(people, key=lambda p: p[1], reverse=True)]", 'check("names", names, ["Noa", "Dana", "Avi"])'),
    ex("10. try / except", "Convert each value to an int and skip the ones that fail.",
       'raw = ["12", "7", "", "abc", "30"]', "clean = []\nfor r in raw:\n    pass   # replace pass: try int(r), skip on ValueError",
       "clean = []\nfor r in raw:\n    try:\n        clean.append(int(r))\n    except ValueError:\n        pass",
       'check("clean", clean, [12, 7, 30])'),
])

PY_BEGINNER["py-core"] = ("Collections & Functions", [
    ex("1. A tuple", "Get the second value of the tuple (position 1).", "point = (3, 4)", "y = None   # hint: point[1]", "y = point[1]", 'check("y", y, 4)'),
    ex("2. Unpacking", "Give each value its own name.", "size = (5, 2)", "w, h = None, None   # hint: w, h = size", "w, h = size",
       'check("w", w, 5)\ncheck("h", h, 2)'),
    ex("3. A set removes repeats", "How many different numbers are there?", "nums = [1, 2, 2, 3, 3, 3]", "n = None   # hint: len(set(nums))",
       "n = len(set(nums))", 'check("different numbers", n, 3)'),
    ex("4. Is it in the set?", "`in` checks membership.", 'colors = {"red", "green"}', 'answer = None   # hint: "red" in colors',
       'answer = "red" in colors', 'check("red in colors", answer, True)'),
    ex("5. Looking up in a dictionary", "Get the price of a pear.", 'prices = {"apple": 3, "pear": 5}', 'pear_price = None   # hint: prices["pear"]',
       'pear_price = prices["pear"]', 'check("pear price", pear_price, 5)'),
    ex("6. Adding a key", "Add a banana that costs 2, then count the items.", 'prices = {"apple": 3, "pear": 5}\nprices["banana"] = 2',
       "n_items = None   # hint: len(prices)", "n_items = len(prices)", 'check("items", n_items, 3)'),
    ex("7. Using a function", "`square` is already written. Call it with 4.", "def square(x):\n    return x * x", "result = None   # hint: square(4)",
       "result = square(4)", 'check("square(4)", result, 16)'),
    ex("8. Writing a function", "Make the function return its input plus 10.", "",
       "def add_ten(x):\n    return None   # hint: x + 10", "def add_ten(x):\n    return x + 10", 'check("add_ten(5)", add_ten(5), 15)'),
    ex("9. A list comprehension", "Double every number in one line.", "nums = [1, 2, 3]", "doubled = None   # hint: [n * 2 for n in nums]",
       "doubled = [n * 2 for n in nums]", 'check("doubled", doubled, [2, 4, 6])'),
    ex("10. A lambda", "A lambda is a tiny function. Call it with 3.", "plus_one = lambda x: x + 1", "result = None   # hint: plus_one(3)",
       "result = plus_one(3)", 'check("plus_one(3)", result, 4)'),
])

# ------------------------------------------------------- Classes, Files & Text
PY_FULL["py-more"] = ("Classes, Files & Text", [
    ex("1. A class", "Finish `Rectangle`: store `w` and `h`, and make `area()` return their product.",
       "", "class Rectangle:\n    def __init__(self, w, h):\n        self.w = None\n        self.h = None\n\n    def area(self):\n        return None",
       "class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h",
       'check("Rectangle(3, 5).area()", Rectangle(3, 5).area(), 15)'),
    ex("2. A method that changes the object", "Make `deposit` add the amount to the balance.",
       "", "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        pass   # replace pass\n\nacc = Account(100)\nacc.deposit(50)\nacc.deposit(25)",
       "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\nacc = Account(100)\nacc.deposit(50)\nacc.deposit(25)",
       'check("balance", acc.balance, 175)'),
    ex("3. Inheritance", "`Square` builds on `Rectangle` from exercise 1. Make its `__init__` call the parent with the same side twice.",
       "class Rectangle:\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    def area(self):\n        return self.w * self.h",
       "class Square(Rectangle):\n    def __init__(self, side):\n        pass   # replace pass: super().__init__(..., ...)",
       "class Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)",
       'check("Square(4).area()", Square(4).area() if hasattr(Square(4), "w") else None, 16)'),
    ex("4. Parsing lines", "Each line is `name quantity`. Add up the quantities.",
       'text = "apples 3\\npears 5\\nplums 2\\n"', "total = 0\nfor line in text.splitlines():\n    pass   # replace pass",
       "total = 0\nfor line in text.splitlines():\n    name, qty = line.split()\n    total += int(qty)", 'check("total", total, 10)'),
    ex("5. Reading CSV", "Read the CSV with `csv.DictReader` and total the sales column (convert to int).",
       'import csv, io\ntext = "name,sales\\nDana,120\\nAvi,80\\nNoa,150"', "rows = list(csv.DictReader(io.StringIO(text)))\ntotal = None",
       'rows = list(csv.DictReader(io.StringIO(text)))\ntotal = sum(int(r["sales"]) for r in rows)', 'check("total sales", total, 350)'),
    ex("6. JSON", "Parse the JSON text and get the number of tags and the user name.",
       'import json\ntext = \'{"user": "dana", "tags": ["ml", "sql", "python"]}\'', "data = None\nn_tags = None\nuser = None",
       'data = json.loads(text)\nn_tags = len(data["tags"])\nuser = data["user"]', 'check("tags", n_tags, 3)\ncheck("user", user, "dana")'),
    ex("7. Regex: find all numbers", "Pull every whole number out of the text as ints.",
       'import re\ntext = "Order 17 shipped 3 boxes, 250 kg"', "numbers = None",
       'numbers = [int(n) for n in re.findall(r"\\d+", text)]', 'check("numbers", numbers, [17, 3, 250])'),
    ex("8. Regex: a group", "Find the date and pull out the year as an int.",
       'import re\ntext = "Signed on 2024-05-01 in Haifa"', "year = None",
       'm = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", text)\nyear = int(m.group(1))', 'check("year", year, 2024)'),
    ex("9. Regex: clean up", "Keep only the digits of the phone number.",
       'import re\nphone = "+972 (54) 123-4567"', "digits = None", 'digits = re.sub(r"\\D", "", phone)', 'check("digits", digits, "972541234567")'),
    ex("10. A generator", "Finish `evens(n)` so it yields the first n even numbers: 0, 2, 4 …",
       "", "def evens(n):\n    for i in range(n):\n        yield None", "def evens(n):\n    for i in range(n):\n        yield 2 * i",
       'check("list(evens(5))", list(evens(5)), [0, 2, 4, 6, 8])'),
])

PY_BEGINNER["py-more"] = ("Classes, Files & Text", [
    ex("1. Make an object", "The class is ready. Make a Dog called Rex.",
       "class Dog:\n    def __init__(self, name):\n        self.name = name", 'rex = None   # hint: Dog("Rex")', 'rex = Dog("Rex")',
       'check("name", None if rex is None else rex.name, "Rex")'),
    ex("2. Read an attribute", "Read the dog's age.",
       "class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\nd = Dog(\"Rex\", 4)", "age = None   # hint: d.age",
       "age = d.age", 'check("age", age, 4)'),
    ex("3. Call a method", "Call the method `area()`.",
       "class Square:\n    def __init__(self, side):\n        self.side = side\n    def area(self):\n        return self.side ** 2\ns = Square(6)",
       "a = None   # hint: s.area()", "a = s.area()", 'check("area", a, 36)'),
    ex("4. Split a line", "`split()` cuts text at the spaces.", 'line = "pears 5"', "parts = None   # hint: line.split()",
       "parts = line.split()", 'check("parts", parts, ["pears", "5"])'),
    ex("5. Strip spaces", "`strip()` removes spaces at both ends.", 'raw = "   hi   "', "clean = None   # hint: raw.strip()",
       "clean = raw.strip()", 'check("clean", clean, "hi")'),
    ex("6. Split by comma", "Cut the CSV line at the commas.", 'line = "Dana,31,Haifa"', 'fields = None   # hint: line.split(",")',
       'fields = line.split(",")', 'check("fields", fields, ["Dana", "31", "Haifa"])'),
    ex("7. JSON to Python", "`json.loads` turns JSON text into a dictionary.", "import json\ntext = '{\"city\": \"Haifa\"}'",
       'city = None   # hint: json.loads(text)["city"]', 'city = json.loads(text)["city"]', 'check("city", city, "Haifa")'),
    ex("8. Find digits", "`re.findall(r\"\\d+\", text)` finds every number in the text.", 'import re\ntext = "3 cats and 12 dogs"',
       'found = None   # hint: re.findall(r"\\d+", text)', 'found = re.findall(r"\\d+", text)', 'check("found", found, ["3", "12"])'),
    ex("9. Replace text", "`replace` swaps one piece of text for another.", 'text = "I like tea"', 'new = None   # hint: text.replace("tea", "coffee")',
       'new = text.replace("tea", "coffee")', 'check("new", new, "I like coffee")'),
    ex("10. A generator", "`list()` collects everything a generator yields.", "def three():\n    yield 1\n    yield 2\n    yield 3",
       "values = None   # hint: list(three())", "values = list(three())", 'check("values", values, [1, 2, 3])'),
])

# ------------------------------------------------------------- NumPy & pandas
PY_FULL["py-data"] = ("NumPy & pandas", [
    ex("1. Filtering a NumPy array", "Keep only the temperatures above 30, then count them.",
       "temps = np.array([18, 25, 31, 22, 35])", "hot = None\nn_hot = None", "hot = temps[temps > 30]\nn_hot = len(hot)",
       'check("hot days", hot, [31, 35])\ncheck("how many", n_hot, 2)'),
    ex("2. Reshape and slice", "Make a 3 × 4 table of 1 to 12, then take its last column.",
       "", "m = None\nlast_col = None", "m = np.arange(1, 13).reshape(3, 4)\nlast_col = m[:, -1]", 'check("last column", last_col, [4, 8, 12])'),
    ex("3. Averages along an axis", "Each row is a student, each column a test. Average each test, and find the best student's row number.",
       "scores = np.array([[80, 90, 70],\n                   [60, 75, 90],\n                   [95, 85, 80]])",
       "test_means = None\nbest_student = None", "test_means = scores.mean(axis=0)\nbest_student = scores.mean(axis=1).argmax()",
       'check("test means", test_means, [78.33, 83.33, 80])\ncheck("best student", best_student, 2)'),
    ex("4. Standardize with broadcasting", "Subtract each column's mean and divide by its standard deviation.",
       "X = np.array([[1.0, 200], [2.0, 400], [3.0, 600]])", "Z = None", "Z = (X - X.mean(axis=0)) / X.std(axis=0)",
       'check("column means after", None if Z is None else Z.mean(axis=0), [0, 0])\ncheck("column std after", None if Z is None else Z.std(axis=0), [1, 1])'),
    ex("5. A pandas column", "Average the `sales` column, and count the rows with sales above 100.",
       PD + SALES, "mean_sales = None\nn_big = None", 'mean_sales = df["sales"].mean()\nn_big = len(df[df["sales"] > 100])',
       'check("mean sales", mean_sales, 114)\ncheck("rows above 100", n_big, 3)'),
    ex("6. Two conditions", "Names of the people in Haifa or Eilat who are under 30.",
       PD + SALES, "names = None", 'names = df[(df["city"].isin(["Haifa", "Eilat"])) & (df["age"] < 30)]["name"].tolist()',
       'check("names", names, ["Avi", "Lia"])'),
    ex("7. Missing values", "Fill the missing ages with the mean age, then sum the column.",
       PD + 'ages = pd.Series([30, None, 40, None, 50])', "filled = None", "filled = ages.fillna(ages.mean())",
       'check("sum after filling", None if filled is None else filled.sum(), 200)'),
    ex("8. groupby", "Total sales per city, then read the Haifa total.",
       PD + SALES, "totals = None", 'totals = df.groupby("city")["sales"].sum()',
       'check("Haifa total", None if totals is None else totals["Haifa"], 270)'),
    ex("9. merge", "Join the orders to the customers (inner), then total the amounts per name.",
       PD + 'orders = pd.DataFrame({"cust": [10, 20, 10, 30], "amount": [50, 20, 70, 40]})\n'
            'customers = pd.DataFrame({"cust": [10, 20], "name": ["Dana", "Avi"]})',
       "full = None\nper_name = None", 'full = pd.merge(orders, customers, on="cust")\nper_name = full.groupby("name")["amount"].sum()',
       'check("rows after merge", None if full is None else len(full), 3)\ncheck("Dana total", None if per_name is None else per_name["Dana"], 120)'),
    ex("10. Dates", "Convert the dates, then total the sales per month (a Series indexed by month number).",
       PD + 'df = pd.DataFrame({"date": ["2024-01-05", "2024-01-20", "2024-02-03", "2024-03-15"],\n'
            '                   "sales": [100, 150, 120, 90]})',
       "df[\"date\"] = None\nper_month = None",
       'df["date"] = pd.to_datetime(df["date"])\nper_month = df.groupby(df["date"].dt.month)["sales"].sum()',
       'check("January", None if per_month is None else per_month[1], 250)'),
])

PY_BEGINNER["py-data"] = ("NumPy & pandas", [
    ex("1. Math on a NumPy array", "Multiply the whole array by 2 at once.", "a = np.array([1, 2, 3])", "doubled = None   # hint: a * 2",
       "doubled = a * 2", 'check("a * 2", doubled, [2, 4, 6])'),
    ex("2. The mean of an array", "`.mean()` averages the values.", "a = np.array([2, 4, 9])", "avg = None   # hint: a.mean()",
       "avg = a.mean()", 'check("mean", avg, 5)'),
    ex("3. The shape", "`.shape` says rows and columns.", "m = np.array([[1, 2, 3], [4, 5, 6]])", "s = None   # hint: m.shape",
       "s = m.shape", 'check("shape", s, (2, 3))'),
    ex("4. Pick by condition", "Keep the values above 5.", "a = np.array([3, 8, 1, 9])", "big = None   # hint: a[a > 5]",
       "big = a[a > 5]", 'check("big", big, [8, 9])'),
    ex("5. A DataFrame column", "Get the sales column as a list.", PD + SALES, 'sales = None   # hint: df["sales"].tolist()',
       'sales = df["sales"].tolist()', 'check("sales", sales, [120, 80, 150, 90, 130])'),
    ex("6. Number of rows", "`len(df)` counts the rows.", PD + SALES, "n = None   # hint: len(df)", "n = len(df)", 'check("rows", n, 5)'),
    ex("7. Column maximum", "`.max()` finds the largest value.", PD + SALES, 'top = None   # hint: df["sales"].max()',
       'top = df["sales"].max()', 'check("top sale", top, 150)'),
    ex("8. Filter rows", "Keep the rows where the city is Haifa, then count them.", PD + SALES,
       'n_haifa = None   # hint: len(df[df["city"] == "Haifa"])', 'n_haifa = len(df[df["city"] == "Haifa"])', 'check("Haifa rows", n_haifa, 2)'),
    ex("9. Count missing values", "`.isna().sum()` counts the gaps.", PD + "s = pd.Series([1, None, 3, None])",
       "gaps = None   # hint: s.isna().sum()", "gaps = s.isna().sum()", 'check("gaps", gaps, 2)'),
    ex("10. Count per city", "`value_counts()` counts rows per value.", PD + SALES, 'counts = df["city"].value_counts()\neilat = None   # hint: counts["Eilat"]',
       'counts = df["city"].value_counts()\neilat = counts["Eilat"]', 'check("Eilat rows", eilat, 2)'),
])

# -------------------------------------------------- Algorithms & Data Structures
PY_FULL["py-algo"] = ("Algorithms & Data Structures", [
    ex("1. Count with Counter", "Find the most common word and how often it appears.",
       'from collections import Counter\nwords = "the cat and the hat and the bat".split()', "word, times = None, None",
       "word, times = Counter(words).most_common(1)[0]", 'check("word", word, "the")\ncheck("times", times, 3)'),
    ex("2. Two sum", "Return the positions of the two numbers that add up to the target, in one pass with a dictionary.",
       "", "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        pass   # replace pass\n    return None",
       "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n    return None",
       'check("two_sum([2, 7, 11, 15], 9)", two_sum([2, 7, 11, 15], 9), [0, 1])\ncheck("two_sum([3, 2, 4], 6)", two_sum([3, 2, 4], 6), [1, 2])'),
    ex("3. Binary search", "Finish binary search: return the index of the target, or -1.",
       "", "def binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == target:\n            return mid\n        # True when the target is bigger than a[mid]\n        go_right = None\n        if go_right is None:\n            return None\n        if go_right:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1",
       "def binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == target:\n            return mid\n        # True when the target is bigger than a[mid]\n        go_right = a[mid] < target\n        if go_right is None:\n            return None\n        if go_right:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1",
       'a = [2, 5, 8, 12, 16, 23, 38]\ncheck("find 23", binary_search(a, 23), 5)\ncheck("find 7", binary_search(a, 7), -1)'),
    ex("4. Insertion sort", "Insertion sort places each new value into an already sorted list. Finish `insert_sorted`: find the first value bigger than x and put x there.",
       "", "def insert_sorted(a, x):\n    pos = len(a)\n    for i, v in enumerate(a):\n        pass   # replace pass: if v > x, set pos = i and break\n    return a[:pos] + [x] + a[pos:]\n\ndef insertion_sort(values):\n    out = []\n    for x in values:\n        out = insert_sorted(out, x)\n    return out",
       "def insert_sorted(a, x):\n    pos = len(a)\n    for i, v in enumerate(a):\n        if v > x:\n            pos = i\n            break\n    return a[:pos] + [x] + a[pos:]\n\ndef insertion_sort(values):\n    out = []\n    for x in values:\n        out = insert_sorted(out, x)\n    return out",
       'check("sorted", insertion_sort([5, 2, 9, 1, 6]), [1, 2, 5, 6, 9])'),
    ex("5. Merge two sorted lists", "Merge by repeatedly taking the smaller front item.",
       "", "def merge(left, right):\n    out, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if None:   # replace None: when is the left front item the smaller one?\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    return out + left[i:] + right[j:]",
       "def merge(left, right):\n    out, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    return out + left[i:] + right[j:]",
       'check("merged", merge([1, 4, 9], [2, 3, 10]), [1, 2, 3, 4, 9, 10])'),
    ex("6. Recursion", "Write `power(b, n)` recursively: b⁰ = 1, and bⁿ = b × bⁿ⁻¹.",
       "", "def power(b, n):\n    if n == 0:\n        return None\n    return None",
       "def power(b, n):\n    if n == 0:\n        return 1\n    return b * power(b, n - 1)", 'check("power(2, 10)", power(2, 10), 1024)'),
    ex("7. Balanced brackets", "Use a stack: push opening brackets, pop and compare on closing ones.",
       "", "def balanced(text):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in text:\n        pass   # replace pass\n    return None",
       "def balanced(text):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in text:\n        if ch in '([{':\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack",
       'check("f(a[1], {b: 2})", balanced("f(a[1], {b: 2})"), True)\ncheck("([)]", balanced("([)]"), False)\ncheck("((", balanced("(("), False)'),
    ex("8. Reverse a linked list", "Turn each `next` link around as you walk.",
       "class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\n\ndef to_list(h):\n    out = []\n    while h:\n        out.append(h.value); h = h.next\n    return out",
       "def reverse(head):\n    prev = None\n    while head:\n        nxt = head.next\n        head.next = None   # replace None: point this node back at prev\n        prev = head\n        head = nxt\n    return prev",
       "def reverse(head):\n    prev = None\n    while head:\n        nxt = head.next\n        head.next = prev\n        prev = head\n        head = nxt\n    return prev",
       'check("reversed", to_list(reverse(Node(1, Node(2, Node(3))))), [3, 2, 1])'),
    ex("9. Heap: the k smallest", "Use `heapq` to get the 3 smallest values, smallest first.",
       "import heapq\nvalues = [9, 4, 7, 1, 8, 2]", "smallest = None", "smallest = heapq.nsmallest(3, values)", 'check("3 smallest", smallest, [1, 2, 4])'),
    ex("10. BFS distances", "Finish BFS: give each newly reached neighbour a distance one more than the current node.",
       'from collections import deque\ngraph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D", "E"],\n         "D": ["B", "C", "F"], "E": ["C", "F"], "F": ["D", "E"]}',
       "def bfs(start):\n    dist = {start: 0}\n    q = deque([start])\n    while q:\n        node = q.popleft()\n        for nb in graph[node]:\n            pass   # replace pass\n    return dist",
       "def bfs(start):\n    dist = {start: 0}\n    q = deque([start])\n    while q:\n        node = q.popleft()\n        for nb in graph[node]:\n            if nb not in dist:\n                dist[nb] = dist[node] + 1\n                q.append(nb)\n    return dist",
       'check("A to F", bfs("A").get("F"), 3)\ncheck("nodes reached", len(bfs("A")), 6)'),
])

PY_BEGINNER["py-algo"] = ("Algorithms & Data Structures", [
    ex("1. Fast lookups", "Make a set from the list, so checking membership is fast.", "ids = [5, 9, 2, 7]", "id_set = None   # hint: set(ids)",
       "id_set = set(ids)", 'check("9 in id_set", None if id_set is None else 9 in id_set, True)'),
    ex("2. Count letters", "`Counter` counts each item.", 'from collections import Counter\nc = Counter("banana")', 'a_count = None   # hint: c["a"]',
       'a_count = c["a"]', 'check("a", a_count, 3)'),
    ex("3. Find a position", "`.index(x)` gives the position of x in a list.", "a = [4, 8, 15, 16]", "pos = None   # hint: a.index(15)",
       "pos = a.index(15)", 'check("position of 15", pos, 2)'),
    ex("4. The middle index", "Binary search starts in the middle: `(lo + hi) // 2`.", "lo, hi = 0, 10", "mid = None   # hint: (lo + hi) // 2",
       "mid = (lo + hi) // 2", 'check("mid", mid, 5)'),
    ex("5. Sort a list", "`sorted` returns a new sorted list.", "a = [5, 2, 9, 1]", "s = None   # hint: sorted(a)", "s = sorted(a)",
       'check("sorted", s, [1, 2, 5, 9])'),
    ex("6. Sort backwards", "`reverse=True` sorts from big to small.", "a = [5, 2, 9, 1]", "s = None   # hint: sorted(a, reverse=True)",
       "s = sorted(a, reverse=True)", 'check("sorted", s, [9, 5, 2, 1])'),
    ex("7. A stack", "`pop()` takes the last item added.", "stack = [1, 2, 3]", "top = None   # hint: stack.pop()", "top = stack.pop()",
       'check("popped", top, 3)'),
    ex("8. A queue", "`popleft()` takes the first item added.", "from collections import deque\nq = deque([1, 2, 3])",
       "first = None   # hint: q.popleft()", "first = q.popleft()", 'check("first out", first, 1)'),
    ex("9. Recursion", "The function is written. Call it with 5.",
       "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)", "result = None   # hint: factorial(5)",
       "result = factorial(5)", 'check("factorial(5)", result, 120)'),
    ex("10. Neighbours in a graph", "A graph as a dictionary: each node maps to its neighbours.", 'graph = {"A": ["B", "C"], "B": ["A"], "C": ["A"]}',
       'n = None   # hint: len(graph["A"])', 'n = len(graph["A"])', 'check("neighbours of A", n, 2)'),
])
