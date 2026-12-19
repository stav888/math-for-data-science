// Beginner -> Expert: Python core part 2 (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("py-errors", {
  b: { h: "When code goes wrong", t: R`
    <p>An <b>exception</b> is Python's way of saying something failed, such as dividing by zero or converting "abc" to a number. <code>try/except</code> lets you handle it instead of crashing.</p>
    <pre><code>try:
    n = int("abc")
except ValueError:
    n = 0
print(n)   # 0</code></pre>`,
    q: N('try: n = int("abc") except ValueError: n = 0. What is n?', 0, "int('abc') fails, so the except branch sets n to 0.", "Which branch runs?") },
  a: { h: "Specific exceptions, finally and raise", t: R`
    <ul><li>Catch the <i>specific</i> error you expect (<code>ValueError</code>, <code>KeyError</code>, <code>FileNotFoundError</code>), not a bare <code>except:</code>.</li><li><code>else</code> runs if nothing failed; <code>finally</code> always runs (cleanup).</li><li><code>raise ValueError("age must be positive")</code> signals bad input yourself.</li><li>Read the traceback from the bottom: the last line names the error, lines above show where.</li></ul>`,
    q: C("Which line runs whether or not an error occurred?", ["except", "else", "finally", "raise"], 2, "finally is for cleanup that must always happen.") },
  e: { h: "Error design and debugging strategy", t: R`
    <p><b>Easier to ask forgiveness (EAFP):</b> try the operation and handle failure, instead of many pre-checks that can race with reality. Don't swallow exceptions silently; log them with context (<code>logging.exception</code>). Chain with <code>raise NewError(...) from err</code> to keep the cause.</p>
    <p><b>Custom exception classes</b> let callers handle your library's failures precisely. Validate inputs at the boundary, fail fast with clear messages.</p>
    <p><b>Debugging:</b> reproduce, shrink the input, print or log intermediate values, use <code>pdb</code>/<code>breakpoint()</code>, write a test that captures the bug. In data pipelines decide per case: drop the bad row, fix, or stop everything, and count what you dropped.</p>`,
    q: C("Why avoid a bare 'except:'?", ["It is slower", "It hides real bugs and even Ctrl+C", "It is not allowed", "It only catches ValueError"], 1, "It catches everything, including errors you did not expect.") }
});

LV("py-classes", {
  b: { h: "Bundling data and actions", t: R`
    <p>A <b>class</b> is a blueprint; an <b>object</b> is one thing built from it. Objects hold data (<b>attributes</b>) and actions (<b>methods</b>).</p>
    <pre><code>class Dog:
    def __init__(self, name):
        self.name = name
    def bark(self):
        return self.name + " says woof"

d = Dog("Rex")
print(d.bark())</code></pre>`,
    q: C("In the Dog class above, what does d.bark() return for Dog('Rex')?", ['"woof"', '"Rex says woof"', '"Rex"', "Error"], 1, "It joins the stored name with the text.") },
  a: { h: "self, __init__ and inheritance", t: R`
    <ul><li><code>__init__</code> runs when the object is created; <code>self</code> is the object itself.</li><li>Attributes belong to each object (<code>self.x</code>); class attributes are shared.</li><li><b>Inheritance:</b> <code>class Puppy(Dog):</code> reuses Dog's code and can override methods; <code>super().__init__(name)</code> calls the parent.</li><li><code>__str__</code> / <code>__repr__</code> control how an object prints.</li></ul>`,
    q: C("What does self refer to inside a method?", ["The class", "The current object", "The module", "The parent"], 1, "It is the instance on which the method was called.") },
  e: { h: "Composition, dataclasses and design", t: R`
    <p><b>Prefer composition</b> ("has a") over deep inheritance ("is a"): a <code>Model</code> that holds a <code>Scaler</code> is easier to change than a long family tree. Keep classes small with one responsibility.</p>
    <p><code>@dataclass</code> generates <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for data-holding classes (<code>frozen=True</code> makes them immutable). <code>@property</code> exposes computed attributes safely. Dunder methods (<code>__len__</code>, <code>__getitem__</code>, <code>__add__</code>) make your objects feel built-in.</p>
    <p>scikit-learn follows a convention you can copy: <code>fit</code>, <code>predict</code>, <code>transform</code>. Not everything needs a class: a plain function is often simpler.</p>`,
    q: C("A decorator that auto-writes __init__ and __repr__ for a data class is…", ["@staticmethod", "@dataclass", "@property", "@lru_cache"], 1, "dataclass generates that boilerplate.") }
});

LV("py-files", {
  b: { h: "Reading and writing files", t: R`
    <p>Open a file with <code>open()</code>. Use <code>with</code> so it closes automatically.</p>
    <pre><code>with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("hello\n")

with open("notes.txt", encoding="utf-8") as f:
    print(f.read())</code></pre>`,
    q: C("Mode 'w' in open(...) means…", ["Read only", "Write (overwrites the file)", "Append", "Binary read"], 1, "Writing with 'w' replaces existing contents.") },
  a: { h: "Modes, line-by-line and pathlib", t: R`
    <ul><li>Modes: <code>"r"</code> read, <code>"w"</code> write (erases), <code>"a"</code> append, add <code>"b"</code> for binary.</li><li>Read big files line by line: <code>for line in f:</code>; <code>f.readlines()</code> loads everything.</li><li><code>pathlib.Path("data") / "file.csv"</code> builds paths that work on any OS; <code>.exists()</code>, <code>.read_text()</code>, <code>.glob("*.csv")</code>.</li></ul>
    <p>Always state <code>encoding="utf-8"</code> and handle <code>FileNotFoundError</code>.</p>`,
    q: C("To add to the end of a file without erasing it, use mode…", ["'r'", "'w'", "'a'", "'x'"], 2, "a means append.") },
  e: { h: "Streaming, atomic writes and formats", t: R`
    <p><b>Streaming:</b> iterate over a file or use pandas <code>chunksize</code> so memory stays constant on huge inputs. For repeated numeric reads use binary formats (Parquet, Feather, NumPy <code>.npy</code>) that are far smaller and faster than CSV and keep types.</p>
    <p><b>Safe writes:</b> write to a temporary file and rename it so a crash never leaves a half-written file. <b>Never trust paths from users</b> (path traversal) and never <code>pickle.load</code> untrusted files, because it can run code.</p>
    <p>Mind newlines and encoding differences across Windows/Linux (<code>newline=""</code> for CSV). Keep raw data read-only and write outputs elsewhere.</p>`,
    q: C("Which is a safer way to load data from an unknown source?", ["pickle.load", "Parsing JSON or CSV", "eval()", "exec()"], 1, "Plain data formats cannot execute code.") }
});

LV("py-json-csv", {
  b: { h: "Two common data formats", t: R`
    <p><b>CSV</b> is a table in text: one row per line, values separated by commas. <b>JSON</b> stores nested data using lists and dictionaries, and is the standard format of web APIs.</p>
    <pre><code>import json
data = json.loads('{"name": "Dana", "age": 30}')
print(data["age"])   # 30</code></pre>`,
    q: N('json.loads(\'{"name": "Dana", "age": 30}\')["age"] = ?', 30, "JSON objects become dicts.", "Look up the key age.") },
  a: { h: "Reading, writing and converting", t: R`
    <ul><li><code>json.load(f)</code> / <code>json.dump(obj, f, indent=2)</code> for files; <code>loads</code>/<code>dumps</code> for strings.</li><li><code>csv.DictReader(f)</code> gives each row as a dict; <code>csv.writer</code> writes rows. Or simply <code>pd.read_csv</code>.</li><li>JSON has no dates or sets: convert them yourself. Numbers in CSV come back as text.</li></ul>
    <p>Flatten nested JSON for analysis with <code>pd.json_normalize(data)</code>.</p>`,
    q: C("In JSON loaded into Python, a JSON object becomes a…", ["list", "dict", "set", "tuple"], 1, "Key-value pairs map to a dict.") },
  e: { h: "Schemas, missing data and big inputs", t: R`
    <p><b>Validate</b> external data: check required keys, types and ranges (pydantic or jsonschema). Real APIs return missing fields, nulls and surprise formats; code defensively with <code>.get</code> and explicit defaults.</p>
    <p><b>CSV pitfalls:</b> commas and quotes inside fields (use the proper reader), different delimiters and decimal commas, leading zeros lost by type guessing (read IDs as strings), encodings with BOM (<code>utf-8-sig</code>), and dates parsed ambiguously.</p>
    <p>For large JSON use JSON Lines (one object per line) so you can stream. Prefer Parquet for analytics. Never put secrets (API keys) in files you commit.</p>`,
    q: C("A column of ZIP codes like 02134 loses its leading zero after read_csv. Fix?", ["Ignore it", "Read it with dtype=str", "Convert to float", "Delete the column"], 1, "Treat identifiers as text, not numbers.") }
});

LV("py-regex", {
  b: { h: "Finding patterns in text", t: R`
    <p>A <b>regular expression</b> describes a text pattern. Python's <code>re</code> module uses it.</p>
    <ul><li><code>\d</code> a digit, <code>\w</code> a letter/digit, <code>.</code> any character.</li><li><code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional.</li></ul>
    <pre><code>import re
print(re.findall(r"\d+", "a12 b345"))   # ['12', '345']</code></pre>`,
    q: N('How many matches does re.findall(r"\\d+", "a12 b345 c6") return?', 3, "12, 345 and 6.", "Count the digit groups.") },
  a: { h: "Groups, anchors and common functions", t: R`
    <ul><li><code>re.search</code> first match anywhere; <code>re.match</code> only at the start; <code>re.fullmatch</code> whole string; <code>re.sub(pattern, repl, text)</code> replace; <code>re.split</code>.</li><li>Parentheses capture groups: <code>re.search(r"(\d+)-(\d+)", "10-20").group(2)</code> gives <code>'20'</code>.</li><li>Anchors: <code>^</code> start, <code>$</code> end. Classes: <code>[a-z]</code>, <code>[^0-9]</code>. Counts: <code>{2,4}</code>.</li></ul>
    <p>Write patterns as raw strings (<code>r"..."</code>) so backslashes are kept.</p>`,
    q: C('re.sub(r"\\s+", " ", "a   b    c") returns…', ['"abc"', '"a b c"', '"a   b    c"', '"a-b-c"'], 1, "Runs of whitespace collapse to one space.") },
  e: { h: "Greedy vs lazy, performance and limits", t: R`
    <p><b>Greedy</b> quantifiers (<code>.*</code>) take as much as possible; <b>lazy</b> ones (<code>.*?</code>) as little as possible. On <code>"&lt;a&gt;&lt;b&gt;"</code>, <code>&lt;.*&gt;</code> matches the whole thing but <code>&lt;.*?&gt;</code> matches <code>&lt;a&gt;</code>.</p>
    <p><b>Catastrophic backtracking:</b> nested quantifiers like <code>(a+)+b</code> can take exponential time on bad input; avoid them on untrusted text. Compile reused patterns with <code>re.compile</code>. Named groups <code>(?P&lt;year&gt;\d{4})</code> make code readable. Use <code>re.VERBOSE</code> to comment long patterns.</p>
    <p><b>Limits:</b> regex cannot parse nested structures such as HTML; use a parser. For data cleaning in pandas use <code>.str.extract</code> and <code>.str.replace</code>. Test patterns on tricky examples, including empty strings.</p>`,
    q: C("Which pattern is lazy?", [".*", ".+", ".*?", "\\d"], 2, "A trailing ? after a quantifier makes it lazy.") }
});

LV("py-generators", {
  b: { h: "Producing values one at a time", t: R`
    <p>A <b>generator</b> is a function that uses <code>yield</code> to hand out values one by one, remembering where it stopped. It does not build the full list in memory.</p>
    <pre><code>def count_up(n):
    for i in range(1, n + 1):
        yield i

print(list(count_up(3)))   # [1, 2, 3]</code></pre>`,
    q: N("How many items are in list(count_up(3))?", 3, "It yields 1, 2, 3.", "Count what is yielded.") },
  a: { h: "Laziness and pipelines", t: R`
    <ul><li>Values are computed <b>on demand</b>, so even infinite sequences are possible.</li><li>A generator can be used once; after it is exhausted it gives nothing.</li><li>Generator expression: <code>(x*x for x in range(10**6))</code>.</li><li>Chain steps: read lines → filter → transform, each lazily, using almost no memory.</li></ul>
    <p><code>next(gen)</code> pulls one value; <code>yield from other</code> delegates to another iterable.</p>`,
    q: C("A generator that has already been fully consumed, when iterated again, gives…", ["The same values again", "Nothing", "An error", "Doubles"], 1, "It is exhausted; create a new one to restart.") },
  e: { h: "Coroutines, send and data pipelines", t: R`
    <p>Generators are <b>coroutines</b> in disguise: <code>gen.send(value)</code> pushes data in at the <code>yield</code> point, and <code>gen.close()</code> triggers cleanup. This evolved into <code>async/await</code> for concurrent I/O.</p>
    <p><b>Pipelines</b> of generators process terabyte logs with constant memory. <code>itertools</code> (<code>islice</code>, <code>chain</code>, <code>tee</code>, <code>groupby</code>) composes them. ML data loaders are generators that yield batches so the full dataset never sits in RAM.</p>
    <p><b>Gotchas:</b> a generator hides errors until it is consumed; you cannot call <code>len()</code> or index it; <code>tee</code> buffers values. Use a list when you need to reuse or random-access the data.</p>`,
    q: C("Why do ML data loaders often yield batches?", ["To avoid holding all data in memory", "To make training slower", "Because lists are banned", "To remove labels"], 0, "Lazy batches keep memory use bounded.") }
});

LV("py-operators", {
  b: { h: "Symbols that do work", t: R`
    <p>Operators combine values: arithmetic (<code>+ - * / // % **</code>), comparison (<code>== != &lt; &gt;</code>), logic (<code>and or not</code>) and assignment shortcuts (<code>x += 1</code>).</p>
    <p>Example: <code>2 ** 3</code> is <code>8</code>, <code>7 // 2</code> is <code>3</code>.</p>`,
    q: N("What is 2 ** 3?", 8, "2 × 2 × 2.", "** is power.") },
  a: { h: "Precedence and membership", t: R`
    <p>Order (high → low): <code>**</code>, unary <code>-</code>, <code>* / // %</code>, <code>+ -</code>, comparisons, <code>not</code>, <code>and</code>, <code>or</code>. So <code>-2 ** 2</code> is <code>-4</code>, and <code>1 + 2 * 3</code> is <code>7</code>. Use brackets when unsure.</p>
    <ul><li><code>in</code> / <code>not in</code>: membership. <code>is</code>: same object. Chained comparison: <code>1 &lt; x &lt; 5</code>.</li><li>Operators on sequences: <code>[1] + [2]</code>, <code>"ab" * 3</code>.</li></ul>`,
    q: N("What is -2 ** 2 in Python?", -4, "** binds tighter than the minus sign.", "Power first.") },
  e: { h: "Operator overloading and bitwise tricks", t: R`
    <p>Classes can define what operators mean via dunder methods: <code>__add__</code>, <code>__eq__</code>, <code>__lt__</code>, <code>__getitem__</code>. That is why <code>+</code> adds numbers, joins lists, and adds NumPy arrays element-wise, and why <code>@</code> is matrix multiplication (<code>__matmul__</code>).</p>
    <p><b>Bitwise</b> operators <code>&amp; | ^ ~ &lt;&lt; &gt;&gt;</code> work on bits; in pandas/NumPy <code>&amp;</code> and <code>|</code> combine boolean masks (with parentheses: <code>(a &gt; 1) &amp; (b &lt; 3)</code>), since <code>and</code>/<code>or</code> cannot work element-wise.</p>
    <p><code>functools.total_ordering</code> fills in comparison methods. Return <code>NotImplemented</code> (not an error) when you cannot handle another type.</p>`,
    q: C("Combining two boolean masks in pandas needs…", ["and", "&  with parentheses", "or only", "+ only"], 1, "Element-wise logic uses & and |.") }
});

LV("py-match", {
  b: { h: "Choosing between many cases", t: R`
    <p>The <code>match</code> statement (Python 3.10+) compares a value against several patterns, like a tidier chain of <code>if/elif</code>.</p>
    <pre><code>match status:
    case 200:
        print("ok")
    case 404:
        print("not found")
    case _:
        print("other")</code></pre>`,
    q: C("In match, what does case _ mean?", ["Matches only 0", "A default that matches anything", "An error", "Skip the match"], 1, "The underscore is the catch-all pattern.") },
  a: { h: "Destructuring patterns", t: R`
    <ul><li>Match structure: <code>case (x, y):</code> binds <code>x</code> and <code>y</code> from a pair.</li><li>Alternatives: <code>case 401 | 403:</code>.</li><li>Guards: <code>case n if n &gt; 100:</code>.</li><li>Dicts and classes: <code>case {"type": "circle", "r": r}:</code>.</li></ul>
    <p>Great for parsing commands or event records where the shape of data decides the action.</p>`,
    q: C("case 401 | 403: matches…", ["Only 401", "Either 401 or 403", "Both together", "Neither"], 1, "The pipe separates alternatives.") },
  e: { h: "When match beats if, and compatibility", t: R`
    <p>Structural pattern matching shines on nested data (ASTs, JSON events, command tuples), where it replaces many <code>isinstance</code> and index checks, and the checker can warn about missing cases in typed code.</p>
    <p>Patterns bind names, so a bare name in a case captures rather than compares: to compare with a constant use a dotted name (<code>Color.RED</code>) or a literal. Order matters: the first matching case wins.</p>
    <p>For simple value-to-value mapping a dict lookup is shorter. If you must support Python &lt; 3.10, use <code>if/elif</code> or dispatch tables (dict of functions).</p>`,
    q: C("For a simple mapping from code to message, the simplest option is often…", ["A giant match", "A dictionary lookup", "Regex", "A class hierarchy"], 1, "Dict lookup is short and fast.") }
});

LV("py-slicing", {
  b: { h: "Cutting out a piece", t: R`
    <p>A slice <code>seq[start:stop]</code> takes items from <code>start</code> up to but not including <code>stop</code>. Works on lists, strings and tuples.</p>
    <pre><code>s = "python"
print(s[0:3])   # pyt
print(s[2:])    # thon</code></pre>`,
    q: C('"python"[0:3] gives…', ['"pyt"', '"pyth"', '"yth"', '"pyt" and more'], 0, "Indexes 0, 1, 2.") },
  a: { h: "Negative indexes and steps", t: R`
    <ul><li><code>s[-1]</code> last item; <code>s[-3:]</code> last three.</li><li><code>s[::2]</code> every second item; <code>s[::-1]</code> reversed.</li><li>Omitting start or stop means "from the beginning" / "to the end".</li><li>A slice gives a new object (a copy), so <code>lst[:]</code> copies a list (shallowly).</li></ul>
    <p>Slices never raise an index error; out-of-range ends are clipped.</p>`,
    q: N("len([0,1,2,3,4,5,6,7,8,9][2:8:2])", 3, "Indexes 2, 4, 6.", "List the indexes picked.") },
  e: { h: "Slice objects, views and NumPy", t: R`
    <p>A slice is an object: <code>slice(2, 8, 2)</code>, handy to name or reuse. Assigning to a slice replaces a segment: <code>lst[1:3] = [9, 9, 9]</code> (length may change).</p>
    <p><b>NumPy slices are views</b> (no copy): changing the slice changes the original array; use <code>.copy()</code> when you need independence. Multi-dimensional: <code>A[1:3, :2]</code>; boolean masks and fancy indexing create copies. In pandas prefer <code>.loc</code> (labels, end inclusive) and <code>.iloc</code> (positions, end exclusive), and avoid chained indexing that triggers <code>SettingWithCopy</code> warnings.</p>
    <p>Off-by-one errors vanish if you remember: length of <code>s[a:b]</code> is <code>b - a</code>.</p>`,
    q: C("A NumPy slice a[1:3] is…", ["A copy", "A view sharing memory with a", "A new dtype", "Always a list"], 1, "Modifying the view modifies a.") }
});

LV("py-dict-set", {
  b: { h: "Dicts and sets together", t: R`
    <p>Dicts and sets both use <b>hashing</b>, so looking up an item is fast even in huge collections. Use a dict when you need a value for each key, a set when you only need to know whether something is present.</p>`,
    q: C("To record 'have we seen this user ID?', the best structure is…", ["list", "set", "tuple", "string"], 1, "A set gives fast membership checks.") },
  a: { h: "Counting, grouping and set logic", t: R`
    <ul><li><code>Counter(words).most_common(3)</code> counts items.</li><li>Group: <code>d.setdefault(k, []).append(v)</code> or <code>defaultdict(list)</code>.</li><li>Invert a dict: <code>{v: k for k, v in d.items()}</code> (values must be unique).</li><li>Common keys: <code>d1.keys() &amp; d2.keys()</code>.</li></ul>
    <p>Dict views reflect the dict live; wrap them in <code>list()</code> if you modify the dict while looping.</p>`,
    q: N('Counter("banana")["a"] = ?', 3, "banana has three a's.", "Count the a's.") },
  e: { h: "Complexity and memory trade-offs", t: R`
    <p>Average $O(1)$ lookup comes with memory overhead (hash tables keep spare room) and worst-case $O(n)$ if many keys collide. Replace "for each A, scan B" ($O(nm)$) with "build a dict from B, look up each A" ($O(n+m)$): the heart of joins and deduplication.</p>
    <p>For very large sets of IDs consider Bloom filters (approximate, tiny memory) or sorted arrays with binary search. Dict ordering is insertion order; <code>OrderedDict</code> adds extra operations like <code>move_to_end</code> (LRU caches).</p>
    <p>Hash randomisation changes <code>set</code> iteration order between runs for strings, so never depend on it in tests.</p>`,
    q: C("Replacing a nested loop with a dict lookup typically changes complexity from…", ["O(n) to O(n²)", "O(n²) to O(n)", "O(1) to O(n)", "No change"], 1, "Each lookup is about O(1).") }
});

LV("py-iterators", {
  b: { h: "Things you can loop over", t: R`
    <p>An <b>iterable</b> is anything a <code>for</code> loop can walk through: lists, strings, dicts, files, <code>range</code>. An <b>iterator</b> is the object that remembers the position and gives the next item.</p>
    <pre><code>it = iter([10, 20])
print(next(it))   # 10
print(next(it))   # 20</code></pre>`,
    q: N("it = iter([10, 20]); next(it); what does the second next(it) give?", 20, "The second item.", "It remembers its position.") },
  a: { h: "Iterator protocol and itertools", t: R`
    <ul><li>Protocol: <code>__iter__()</code> returns the iterator; <code>__next__()</code> returns the next value or raises <code>StopIteration</code>.</li><li>Iterators are single-use; iterables can be restarted.</li><li><code>itertools</code>: <code>count</code>, <code>cycle</code>, <code>islice</code>, <code>chain</code>, <code>zip_longest</code>, <code>product</code>, <code>combinations</code>, <code>groupby</code> (needs sorted input).</li></ul>`,
    q: N("How many items are in list(itertools.combinations([1,2,3,4], 2))?", 6, "C(4,2) = 6.", "Pairs from four items.") },
  e: { h: "Writing your own and lazy design", t: R`
    <p>A class becomes iterable by implementing <code>__iter__</code>, often simply as a generator method with <code>yield</code>. Keep iteration state in the iterator, not the container, so several loops don't interfere.</p>
    <p><b>Lazy composition:</b> <code>map</code>, <code>filter</code>, <code>zip</code>, <code>enumerate</code>, <code>reversed</code> are lazy in Python 3. <code>zip(strict=True)</code> (3.10+) raises if lengths differ. <code>itertools.batched</code> (3.12) chunks a stream.</p>
    <p>Memory-safe code reads, transforms and writes in a stream; accidentally calling <code>list()</code> on a huge iterator defeats the purpose. Beware iterating a dict while changing its size.</p>`,
    q: C("Which statement is true?", ["Iterators can be reused indefinitely", "An iterator is typically exhausted after one pass", "range returns a list", "Strings cannot be iterated"], 1, "A used-up iterator yields nothing more.") }
});

LV("py-closures", {
  b: { h: "Functions that remember", t: R`
    <p>A <b>closure</b> is a function that remembers variables from the place where it was created.</p>
    <pre><code>def make_adder(n):
    def add(x):
        return x + n
    return add

add5 = make_adder(5)
print(add5(3))   # 8</code></pre>`,
    q: N("add5 = make_adder(5). What is add5(3)?", 8, "It remembers n = 5.", "Add 3 to the remembered 5.") },
  a: { h: "nonlocal, factories and decorators", t: R`
    <ul><li><code>nonlocal</code> lets an inner function change the outer variable (a counter).</li><li><b>Function factories:</b> make configured functions (<code>make_multiplier(3)</code>).</li><li><b>Decorators</b> wrap a function: <code>@timer</code> above <code>def f</code> means <code>f = timer(f)</code>; use <code>functools.wraps</code> to keep the name and docstring.</li></ul>`,
    q: C("What does @decorator above a function definition do?", ["Deletes the function", "Replaces the function with decorator(function)", "Makes it private", "Runs it twice"], 1, "It is shorthand for f = decorator(f).") },
  e: { h: "Late binding, caching and state", t: R`
    <p>Closures capture <b>variables</b>, not values: loop variables are looked up when the inner function runs (see the lambda trap). Bind with a default argument or <code>functools.partial</code>.</p>
    <p><b>Handy decorators:</b> <code>functools.lru_cache</code> (memoise pure functions: fib(80) goes from impossible to instant), <code>@cache</code>, retries with back-off, logging, timing. Decorators with arguments need one more nested level.</p>
    <p><b>Closure vs class:</b> a closure suits one behaviour with a little state; use a class when you need several methods or inspectable state. Hidden state makes testing harder, so keep it small and explicit. Memoising a function with side effects or mutable arguments gives wrong results.</p>`,
    q: C("Which tool caches results of a pure function automatically?", ["functools.lru_cache", "itertools.cycle", "copy.deepcopy", "re.compile"], 0, "It stores results keyed by arguments.") }
});

LV("py-oop-more", {
  b: { h: "More tools for classes", t: R`
    <p>Beyond the basics, classes can have <b>class methods</b> (work on the class, not one object), <b>static methods</b> (just a function placed inside), and <b>properties</b> (an attribute that is calculated).</p>
    <p>Example: a <code>Circle</code> with <code>radius</code> and a property <code>area</code> that computes it each time.</p>`,
    q: C("A @property lets you…", ["Make an attribute that is computed when accessed", "Delete the class", "Run code at import", "Speed up loops"], 0, "It looks like an attribute but runs a method.") },
  a: { h: "Dunder methods and polymorphism", t: R`
    <ul><li><code>@classmethod</code> alternative constructors: <code>Date.from_string("2026-12-19")</code>.</li><li><code>__eq__</code>, <code>__lt__</code>, <code>__len__</code>, <code>__repr__</code>, <code>__iter__</code> make objects behave naturally.</li><li><b>Polymorphism:</b> different classes with the same method name can be used the same way (<code>shape.area()</code>).</li><li>Mark internal names with a leading underscore: <code>_cache</code>.</li></ul>`,
    q: C("Which method decides what print(obj) shows?", ["__init__", "__str__", "__len__", "__del__"], 1, "__str__ returns the readable text.") },
  e: { h: "Abstract classes, slots and design principles", t: R`
    <p><b>Abstract base classes</b> (<code>abc.ABC</code> with <code>@abstractmethod</code>) define an interface that subclasses must implement. <b>Protocols</b> (<code>typing.Protocol</code>) describe it structurally, without inheritance.</p>
    <p><code>__slots__</code> saves memory for millions of small objects. Multiple inheritance follows the method resolution order (<code>Class.__mro__</code>); mixins add small reusable behaviours.</p>
    <p><b>Principles:</b> single responsibility, favour composition, program to an interface, keep objects valid after construction. In data science, many tasks are better as functions plus dataclasses; use classes when state and behaviour belong together (a model, a pipeline step).</p>`,
    q: C("What is __slots__ mainly used for?", ["Faster network calls", "Reducing memory of many small objects", "Encrypting data", "Adding methods"], 1, "It avoids a per-instance dictionary.") }
});

LV("py-with", {
  b: { h: "Automatic clean-up", t: R`
    <p>The <code>with</code> statement sets something up and guarantees it is cleaned up, even if an error happens. The classic case is files: it closes them for you.</p>
    <pre><code>with open("data.txt") as f:
    text = f.read()
# file is closed here</code></pre>`,
    q: C("Why use 'with open(...)'?", ["The file is closed automatically", "It reads faster", "It encrypts the file", "It sorts the lines"], 0, "Cleanup is guaranteed.") },
  a: { h: "Context managers", t: R`
    <ul><li>Any object with <code>__enter__</code> and <code>__exit__</code> works in <code>with</code>.</li><li>Easy way to write one: <code>@contextlib.contextmanager</code> around a generator with one <code>yield</code>.</li><li>Typical uses: files, locks, database transactions (commit or rollback), temporary directories, timers, <code>torch.no_grad()</code>.</li><li>Several at once: <code>with open(a) as f, open(b, "w") as g:</code>.</li></ul>`,
    q: C("Which fits a context manager?", ["Opening and closing a database transaction", "Adding two numbers", "Sorting a list", "Defining a constant"], 0, "Setup and teardown around a block.") },
  e: { h: "Exception handling inside __exit__ and resource safety", t: R`
    <p><code>__exit__(self, exc_type, exc, tb)</code> receives the exception, if any; returning <code>True</code> suppresses it (use rarely, e.g. <code>contextlib.suppress(FileNotFoundError)</code>). Nested contexts unwind in reverse order. <code>ExitStack</code> manages a dynamic number of contexts.</p>
    <p><b>Why it matters:</b> leaks of files, sockets and locks cause hard-to-find bugs under load. In ML, contexts toggle behaviour: <code>torch.no_grad()</code>, <code>model.eval()</code> scopes, temporary seeds, and timing blocks.</p>
    <p>Async code has <code>async with</code>. Always pair resource acquisition with release in one visible place.</p>`,
    q: C("contextlib.suppress(FileNotFoundError) inside with…", ["Ignores that specific error", "Ignores every error", "Raises it again", "Logs it"], 0, "It swallows only the named exception type.") }
});

LV("py-nlp", {
  b: { h: "Turning text into numbers", t: R`
    <p>Computers cannot compare words directly. <b>NLP</b> (natural-language processing) first cleans the text, splits it into <b>tokens</b> (words), then counts them. A simple model: <b>bag of words</b>, a count of each word per document.</p>
    <p>"the cat sat" → {the: 1, cat: 1, sat: 1}.</p>`,
    q: N('How many tokens are in "the cat sat on the mat"?', 6, "Six words.", "Count the words.") },
  a: { h: "Cleaning, stop words and TF-IDF", t: R`
    <ul><li>Clean: lower-case, remove punctuation, optionally remove <b>stop words</b> (the, is, of) and reduce words to stems/lemmas (running → run).</li><li><b>TF-IDF</b> weights a word high if it is frequent in this document but rare across all documents: $\text{tfidf}=\text{tf}\times\ln\frac{N}{df}$.</li><li>Then feed the vectors to a classifier (spam, sentiment, topic) or compare documents by cosine similarity.</li></ul>`,
    q: C("TF-IDF gives a high weight to a word that is…", ["Frequent in many documents", "Frequent in one document but rare overall", "Short", "A stop word"], 1, "That is what makes it distinctive.") },
  e: { h: "Embeddings, transformers and evaluation", t: R`
    <p>Bag-of-words ignores order and meaning. <b>Embeddings</b> (word2vec, then contextual transformers like BERT) map words and sentences to dense vectors where similar meaning means a small angle. Modern pipelines tokenise into <b>sub-words</b> (BPE) to handle rare words and typos.</p>
    <p><b>Evaluation:</b> accuracy hides class imbalance; use precision/recall/F1 and look at errors by hand. Beware leakage: split by document or by time before building vocabularies. Biases in training text appear in the model.</p>
    <p>For production think about languages, privacy, cost and latency; sometimes a TF-IDF + logistic regression baseline is hard to beat and is fast and explainable.</p>`,
    q: C("Why start with a TF-IDF + logistic regression baseline?", ["It is fast, simple and often strong", "It always wins", "Transformers cannot be tested", "It needs no data"], 0, "A baseline tells you whether complexity is worth it.") }
});

LV("py-numpy", {
  b: { h: "Fast arrays of numbers", t: R`
    <p><b>NumPy</b> provides arrays: grids of numbers of one type, with fast maths on the whole array at once.</p>
    <pre><code>import numpy as np
a = np.array([1, 2, 3])
print(a * 2)     # [2 4 6]
print(a.mean())  # 2.0</code></pre>`,
    q: N("a = np.array([1, 2, 3]); what is (a * 2).sum()?", 12, "[2, 4, 6] sums to 12.", "Double, then add.") },
  a: { h: "Shapes, masks and axes", t: R`
    <ul><li><code>shape</code> tells the dimensions: a 3×4 array has 3 rows, 4 columns. <code>reshape</code> rearranges without changing data.</li><li><b>Boolean mask:</b> <code>a[a &gt; 1]</code> picks matching items.</li><li><code>axis</code>: <code>A.sum(axis=0)</code> sums down columns, <code>axis=1</code> along rows.</li><li>Creation: <code>zeros</code>, <code>ones</code>, <code>arange</code>, <code>linspace</code>, <code>random.default_rng(0).normal(...)</code>.</li></ul>`,
    q: N("A = np.array([[1,2],[3,4]]); A.sum(axis=0)[1] = ?", 6, "Second column: 2 + 4.", "axis=0 sums down the columns.") },
  e: { h: "Memory, dtypes and performance", t: R`
    <p>An array is one contiguous block with a dtype, so operations run in compiled loops (SIMD, cache friendly). Python lists hold pointers to separate objects. Typical speed-up: 10-100×.</p>
    <p><b>Dtypes</b> decide precision and memory (<code>float32</code> vs <code>float64</code>); integer overflow wraps silently. <b>Views vs copies:</b> slices are views, fancy indexing copies. Use <code>np.einsum</code>, <code>@</code> (BLAS) and in-place ops (<code>out=</code>) to avoid temporaries.</p>
    <p><b>Habits:</b> avoid Python loops over elements; set a seed through a <code>Generator</code>; use <code>np.isclose</code> for float comparison; handle <code>nan</code> with <code>nanmean</code>. For bigger-than-memory or GPU work move to Dask, JAX or PyTorch with the same ideas.</p>`,
    q: C("Why is NumPy faster than a Python loop over a list?", ["It runs compiled loops on contiguous typed memory", "It uses fewer numbers", "It skips elements", "It uses the internet"], 0, "Vectorised operations avoid per-element interpreter overhead.") }
});

LV("py-pandas", {
  b: { h: "Tables in Python", t: R`
    <p><b>pandas</b> gives you the <b>DataFrame</b>: a table with named columns. Load a CSV, look at the top rows, and pick a column.</p>
    <pre><code>import pandas as pd
df = pd.DataFrame({"city": ["A", "B"], "sales": [10, 20]})
print(df["sales"].mean())   # 15.0</code></pre>`,
    q: N('df = DataFrame({"sales": [10, 20]}). What is df["sales"].mean()?', 15, "(10 + 20) / 2.", "Average the column.") },
  a: { h: "Selecting, filtering and grouping", t: R`
    <ul><li>Filter rows: <code>df[df["sales"] &gt; 15]</code>. Select columns: <code>df[["city", "sales"]]</code>.</li><li><code>.loc[row_label, col]</code> (labels) vs <code>.iloc[pos]</code> (positions).</li><li>New column: <code>df["tax"] = df["sales"] * 0.17</code>.</li><li>Group: <code>df.groupby("city")["sales"].sum()</code>.</li><li>First look: <code>head()</code>, <code>info()</code>, <code>describe()</code>, <code>isna().sum()</code>.</li></ul>`,
    q: C("Which expression keeps rows where sales exceeds 15?", ["df['sales'] > 15", "df[df['sales'] > 15]", "df.sales = 15", "df.keep(15)"], 1, "A boolean mask inside brackets filters rows.") },
  e: { h: "Vectorisation, index alignment and memory", t: R`
    <p>Operations <b>align on the index</b>: adding two Series matches labels, giving <code>NaN</code> where one is missing. Reset or set the index consciously. Avoid <code>iterrows</code>/<code>apply(axis=1)</code> on big data; use vectorised column maths, <code>np.where</code> and <code>.str</code>/<code>.dt</code> accessors.</p>
    <p><b>Copy semantics:</b> chained indexing (<code>df[a][b] = ...</code>) may modify a copy; use <code>.loc[mask, col] = value</code>. Copy-on-write in recent versions makes this safer.</p>
    <p><b>Memory:</b> convert text with few values to <code>category</code>, downcast numerics, read only needed columns, process by chunks or switch to Parquet/Polars/DuckDB for large data. Always keep a tidy shape: one row per observation, one column per variable.</p>`,
    q: C("Adding two Series with different indexes gives NaN where…", ["Labels do not match", "Values are zero", "They are floats", "Never"], 0, "pandas aligns by index label.") }
});
})();
