(function () {
const R = String.raw;
// Algorithms and data structures. Grouped into modules by js/content/python-modules.js.
window.PY_POOL = (window.PY_POOL || []).concat([
{
  id: "algo-bigo",
  title: "How Fast Is My Code? (Big-O)",
  summary: "Count the steps an algorithm takes as the input grows.",
  tags: ["python", "algorithms", "big-o", "complexity", "time complexity"],
  body: R`
<p>Two programs can give the same answer, but one takes a second and the other a day. <b>Big-O</b> describes how the number of steps grows when the input grows to size $n$.</p>
<ul>
  <li><b>O(1)</b>, constant: the same work for any size. Reading <code>a[5]</code>, looking up a dictionary key.</li>
  <li><b>O(log n)</b>: halve the problem each step. Binary search.</li>
  <li><b>O(n)</b>, linear: look at each item once. A single loop, <code>max(a)</code>, <code>x in a_list</code>.</li>
  <li><b>O(n log n)</b>: good sorting algorithms, <code>sorted()</code>.</li>
  <li><b>O(n²)</b>, quadratic: a loop inside a loop over the same data.</li>
</ul>

<h2>Counting steps</h2>
<pre><code>def has_duplicate_slow(a):          # O(n²): compares every pair
    steps = 0
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            steps += 1
            if a[i] == a[j]:
                return True, steps
    return False, steps

def has_duplicate_fast(a):          # O(n): one pass with a set
    seen = set()
    for steps, x in enumerate(a, 1):
        if x in seen:
            return True, steps
        seen.add(x)
    return False, len(a)

data = list(range(2000))
print(has_duplicate_slow(data))     # (False, 1999000)
print(has_duplicate_fast(data))     # (False, 2000)</code></pre>

<h2>Timing it</h2>
<pre><code>import time
big = list(range(200_000))
big_set = set(big)

t = time.perf_counter(); _ = 199_999 in big;     t_list = time.perf_counter() - t
t = time.perf_counter(); _ = 199_999 in big_set; t_set = time.perf_counter() - t
print(f"list: {t_list:.6f}s   set: {t_set:.6f}s")</code></pre>
<p>Searching a list checks items one by one (O(n)). A set jumps straight to the answer (O(1) on average). Choosing the right data structure is often the biggest speed-up.</p>`,
  quiz: [
    { q: "A loop over n items with another loop over n items inside it is…", options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"], answer: 3, explain: "n inner steps for each of n outer steps: n × n." },
    { q: "Which check is fastest for a big collection?", options: ["x in a_list", "x in a_set", "they are the same", "a loop with ==" ], answer: 1, explain: "Sets (and dictionaries) find a value in about one step; a list may check every item." }
  ]
},
{
  id: "algo-hashing",
  title: "Hash Maps: Dictionaries & Sets in Algorithms",
  summary: "Solve counting and lookup problems in one pass with dict, set, Counter and defaultdict.",
  tags: ["python", "algorithms", "hashing", "dictionary", "set", "Counter", "defaultdict", "two sum"],
  body: R`
<p>Dictionaries and sets are built on <b>hashing</b>: Python turns each key into a number that says where to store it, so finding it again is almost instant. Many interview problems become easy once you think "store what I've seen in a dict".</p>

<h2>Counting</h2>
<pre><code>from collections import Counter

words = "the cat and the hat and the bat".split()
counts = Counter(words)
print(counts["the"])             # 3
print(counts.most_common(2))     # [('the', 3), ('and', 2)]</code></pre>

<h2>Grouping with defaultdict</h2>
<p>A <code>defaultdict</code> creates a missing key with a starting value, so you can append right away.</p>
<pre><code>from collections import defaultdict

by_letter = defaultdict(list)
for w in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    by_letter[w[0]].append(w)
print(dict(by_letter))     # {'a': [...], 'b': [...], 'c': ['cherry']}</code></pre>

<h2>Two sum</h2>
<p>Find two numbers that add up to a target. Checking every pair is O(n²). With a dictionary of "numbers seen so far", one pass is enough.</p>
<pre><code>def two_sum(nums, target):
    seen = {}                       # value -> position
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return seen[need], i
        seen[x] = i
    return None

print(two_sum([2, 7, 11, 15], 9))   # (0, 1): 2 + 7</code></pre>

<h2>First repeated item, common items</h2>
<pre><code>def first_repeat(items):
    seen = set()
    for x in items:
        if x in seen:
            return x
        seen.add(x)

print(first_repeat([3, 1, 4, 1, 5, 3]))    # 1
print(set([1, 2, 3, 4]) & set([3, 4, 5]))  # {3, 4}</code></pre>`,
  quiz: [
    { q: "What does <code>Counter(\"banana\")[\"a\"]</code> give?", options: ["1", "2", "3", "6"], answer: 2, explain: "Counter counts each letter: b 1, a 3, n 2." },
    { q: "Why is the dictionary version of two-sum faster?", options: ["it sorts the list", "it checks 'have I seen the number I need?' in one step", "it uses less memory", "it skips half the numbers"], answer: 1, explain: "Looking up a key is about one step, so the whole search is one pass: O(n)." }
  ]
},
{
  id: "algo-search",
  title: "Searching: Linear & Binary Search",
  summary: "Look through items one by one, or halve a sorted list each step.",
  tags: ["python", "algorithms", "search", "binary search", "bisect"],
  body: R`
<h2>Linear search</h2>
<p>Check each item until you find it. Works on any list; O(n).</p>
<pre><code>def linear_search(a, target):
    for i, x in enumerate(a):
        if x == target:
            return i
    return -1

print(linear_search([7, 3, 9, 4], 9))    # 2</code></pre>

<h2>Binary search</h2>
<p>If the list is <b>sorted</b>, look at the middle. If the target is bigger, throw away the left half; if smaller, the right half. Each step halves what is left, so a million items need only about 20 steps: O(log n).</p>
<pre><code>def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    steps = 0
    while lo &lt;= hi:
        steps += 1
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid, steps
        if a[mid] &lt; target:
            lo = mid + 1          # target is to the right
        else:
            hi = mid - 1          # target is to the left
    return -1, steps

nums = list(range(0, 2_000_000, 2))     # a million sorted even numbers
print(binary_search(nums, 1_234_566))   # found in about 20 steps</code></pre>

<h2>The ready-made version: bisect</h2>
<pre><code>import bisect
grades = [60, 70, 80, 90]
score = 85
pos = bisect.bisect_right(grades, score)   # where 85 would go
print(pos, "FDCBA"[pos])                    # 3 B</code></pre>
<p>Binary search also answers "where would this value go?", which is how lookup tables like grade boundaries or tax brackets work.</p>`,
  quiz: [
    { q: "What must be true before you can use binary search?", options: ["the list has no duplicates", "the list is sorted", "the list is short", "the values are positive"], answer: 1, explain: "Throwing away half only works if smaller values are on one side and bigger on the other." },
    { q: "About how many steps does binary search need for 1,000 items?", options: ["10", "100", "500", "1000"], answer: 0, explain: "2¹⁰ = 1024, so about 10 halvings." }
  ]
},
{
  id: "algo-sort",
  title: "Sorting Algorithms",
  summary: "How insertion sort and merge sort work, and how to sort anything with sorted().",
  tags: ["python", "algorithms", "sorting", "insertion sort", "merge sort", "sorted"],
  body: R`
<h2>Insertion sort: like sorting cards in your hand</h2>
<p>Take the next card and slide it left until it sits in the right place. Simple, but O(n²) on large lists.</p>
<pre><code>def insertion_sort(a):
    a = a[:]                          # work on a copy
    for i in range(1, len(a)):
        current = a[i]
        j = i - 1
        while j >= 0 and a[j] > current:
            a[j + 1] = a[j]           # shift bigger values right
            j -= 1
        a[j + 1] = current
    return a

print(insertion_sort([5, 2, 9, 1, 6]))    # [1, 2, 5, 6, 9]</code></pre>

<h2>Merge sort: divide and conquer</h2>
<p>Split the list in half, sort each half (the same way), then <b>merge</b> the two sorted halves by repeatedly taking the smaller front item. O(n log n).</p>
<pre><code>def merge(left, right):
    out, i, j = [], 0, 0
    while i &lt; len(left) and j &lt; len(right):
        if left[i] &lt;= right[j]:
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

def merge_sort(a):
    if len(a) &lt;= 1:
        return a
    mid = len(a) // 2
    return merge(merge_sort(a[:mid]), merge_sort(a[mid:]))

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))</code></pre>

<h2>In practice: sorted() and .sort()</h2>
<p>Python's built-in sort is a fast, tested O(n log n). Use it; write your own only to learn.</p>
<pre><code>nums = [5, 2, 9, 1]
print(sorted(nums))                 # a new sorted list
nums.sort(reverse=True)             # sorts the list itself
print(nums)

people = [("Dana", 31), ("Avi", 25), ("Noa", 31)]
print(sorted(people, key=lambda p: (-p[1], p[0])))   # oldest first, then by name</code></pre>`,
  quiz: [
    { q: "What is the main step of merge sort after the halves are sorted?", options: ["swap neighbours", "merge the two sorted halves", "pick a random pivot", "binary search"], answer: 1, explain: "Merging two sorted lists takes one pass, comparing their front items." },
    { q: "What is the difference between <code>sorted(a)</code> and <code>a.sort()</code>?", options: ["none", "sorted returns a new list; a.sort() changes a itself", "a.sort() is slower", "sorted only works on numbers"], answer: 1, explain: "sorted() leaves the original alone; .sort() reorders the list in place and returns None." }
  ]
},
{
  id: "algo-recursion",
  title: "Recursion & Memoization",
  summary: "Functions that call themselves, and how caching makes them fast.",
  tags: ["python", "algorithms", "recursion", "memoization", "lru_cache", "fibonacci"],
  body: R`
<p>A <b>recursive</b> function solves a problem by calling itself on a smaller version of the same problem. It needs two parts:</p>
<ul>
  <li>a <b>base case</b>: a small input with a direct answer (this stops the calls);</li>
  <li>a <b>recursive case</b>: shrink the problem and call itself.</li>
</ul>
<pre><code>def factorial(n):
    if n &lt;= 1:                      # base case
        return 1
    return n * factorial(n - 1)    # recursive case

print(factorial(5))    # 5 × 4 × 3 × 2 × 1 = 120</code></pre>

<h2>Recursion on lists and nesting</h2>
<pre><code>def total(a):
    if not a:
        return 0
    return a[0] + total(a[1:])

def flatten(x):
    if not isinstance(x, list):
        return [x]
    out = []
    for item in x:
        out += flatten(item)
    return out

print(total([3, 4, 5]))                 # 12
print(flatten([1, [2, [3, 4]], 5]))     # [1, 2, 3, 4, 5]</code></pre>

<h2>The repeated-work trap</h2>
<p>Fibonacci: each number is the sum of the two before it. The plain recursive version recomputes the same values again and again.</p>
<pre><code>calls = 0
def fib(n):
    global calls
    calls += 1
    if n &lt; 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20), calls)      # 6765, and 21891 calls!</code></pre>

<h2>Memoization: remember answers</h2>
<pre><code>from functools import lru_cache

@lru_cache(maxsize=None)
def fib_fast(n):
    if n &lt; 2:
        return n
    return fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(100))       # instant: each n is computed once</code></pre>
<p>Python stops very deep recursion (about 1000 levels) so the call stack doesn't overflow and crash. For long chains, a loop is often the safer choice.</p>`,
  quiz: [
    { q: "What happens if a recursive function has no base case?", options: ["it returns 0", "it calls itself until Python stops it with an error", "it runs once", "it becomes a loop"], answer: 1, explain: "Without a stopping point it recurses until it hits the recursion limit (RecursionError)." },
    { q: "What does <code>@lru_cache</code> do?", options: ["makes the function recursive", "remembers results for inputs already seen", "deletes old variables", "runs the function in parallel"], answer: 1, explain: "It caches return values, so repeated calls with the same input are instant." }
  ]
},
{
  id: "algo-stack-queue",
  title: "Stacks & Queues",
  summary: "Last-in-first-out and first-in-first-out, with list and deque.",
  tags: ["python", "data structures", "stack", "queue", "deque", "LIFO", "FIFO"],
  body: R`
<h2>Stack: last in, first out (LIFO)</h2>
<p>Like a pile of plates: you add to the top and take from the top. A Python list does this with <code>append</code> and <code>pop</code>.</p>
<pre><code>stack = []
stack.append("a")
stack.append("b")
stack.append("c")
print(stack.pop())    # c, the last one added
print(stack)          # ['a', 'b']</code></pre>
<p>"Undo" in an editor, the back button in a browser and Python's own function calls all work like a stack.</p>

<h2>Classic use: balanced brackets</h2>
<pre><code>def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("f(a[1], {b: 2})"))   # True
print(balanced("(]"))                # False</code></pre>

<h2>Queue: first in, first out (FIFO)</h2>
<p>Like a line at a shop. <code>list.pop(0)</code> is slow on long lists, so use <code>collections.deque</code>, which is fast at both ends.</p>
<pre><code>from collections import deque

q = deque()
q.append("customer 1")
q.append("customer 2")
q.append("customer 3")
print(q.popleft())    # customer 1, first come first served
print(len(q))         # 2</code></pre>

<h2>A sliding window with deque</h2>
<pre><code>window = deque(maxlen=3)       # keeps only the last 3 values
for price in [10, 12, 11, 15, 14]:
    window.append(price)
    print(list(window), sum(window) / len(window))   # moving average</code></pre>`,
  quiz: [
    { q: "You push 1, 2, 3 onto a stack and pop once. What comes out?", options: ["1", "2", "3", "nothing"], answer: 2, explain: "A stack is last in, first out: 3." },
    { q: "Which is the right tool for a fast queue in Python?", options: ["list.pop(0)", "collections.deque", "a set", "a tuple"], answer: 1, explain: "deque.popleft() is fast; list.pop(0) has to shift every other item." }
  ]
},
{
  id: "algo-linked-list",
  title: "Linked Lists",
  summary: "A chain of nodes, each pointing to the next.",
  tags: ["python", "data structures", "linked list", "node", "class"],
  body: R`
<p>A <b>linked list</b> stores items in separate <b>nodes</b>. Each node holds a value and a link to the next node. The list only remembers the first node, the <b>head</b>.</p>
<pre><code>class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

# 1 -> 2 -> 3
head = Node(1, Node(2, Node(3)))

node = head
while node:                 # walk the chain
    print(node.value)
    node = node.next</code></pre>

<h2>Why use one?</h2>
<ul>
  <li>Adding at the front is O(1): make a new node that points at the old head.</li>
  <li>Reaching item number k is O(k): you must walk from the head. A Python list jumps straight there.</li>
</ul>
<pre><code>def to_list(head):
    out = []
    while head:
        out.append(head.value)
        head = head.next
    return out

head = Node(0, head)        # add at the front
print(to_list(head))        # [0, 1, 2, 3]</code></pre>

<h2>Reversing a linked list</h2>
<p>A classic exercise: turn each arrow around as you walk.</p>
<pre><code>def reverse(head):
    prev = None
    while head:
        nxt = head.next      # remember the rest
        head.next = prev     # turn the arrow around
        prev = head
        head = nxt
    return prev

print(to_list(reverse(head)))    # [3, 2, 1, 0]</code></pre>
<p>You rarely build linked lists in data science, but they show how links (references) work, and they are the base of trees and graphs.</p>`,
  quiz: [
    { q: "What does each node in a linked list hold?", options: ["only a value", "a value and a link to the next node", "the whole list", "an index number"], answer: 1, explain: "Value + next pointer. The last node's next is None." },
    { q: "How long does it take to reach the 1000th item of a linked list?", options: ["one step", "about 1000 steps", "about 10 steps", "it is not possible"], answer: 1, explain: "You walk from the head, one link at a time: O(n)." }
  ]
},
{
  id: "algo-trees",
  title: "Trees & Heaps",
  summary: "Binary search trees, tree walks, and heapq for the smallest item fast.",
  tags: ["python", "data structures", "tree", "binary search tree", "BST", "heap", "heapq", "traversal"],
  body: R`
<p>A <b>tree</b> is nodes with links downward. The top node is the <b>root</b>; nodes with no children are <b>leaves</b>. Folders on a disk, an HTML page and a decision tree model are all trees.</p>

<h2>A binary search tree (BST)</h2>
<p>Each node has up to two children. Everything in the <b>left</b> subtree is smaller, everything in the <b>right</b> is bigger or equal. So searching goes left or right at each node, like binary search.</p>
<pre><code>class Tree:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None

def insert(node, value):
    if node is None:
        return Tree(value)
    if value &lt; node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def contains(node, value):
    while node:
        if value == node.value:
            return True
        node = node.left if value &lt; node.value else node.right
    return False

root = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, v)
print(contains(root, 60), contains(root, 65))   # True False</code></pre>

<h2>Walking a tree</h2>
<p>An <b>in-order</b> walk (left, node, right) visits a BST's values in sorted order.</p>
<pre><code>def in_order(node):
    if node is None:
        return []
    return in_order(node.left) + [node.value] + in_order(node.right)

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

print(in_order(root))    # [20, 30, 40, 50, 60, 70, 80]
print(height(root))      # 3</code></pre>

<h2>Heaps: the smallest item, fast</h2>
<p>A <b>heap</b> keeps the smallest value on top. Adding and removing take O(log n). Python's <code>heapq</code> works on a plain list.</p>
<pre><code>import heapq

tasks = []
heapq.heappush(tasks, (3, "write report"))
heapq.heappush(tasks, (1, "fix bug"))
heapq.heappush(tasks, (2, "reply to email"))
print(heapq.heappop(tasks))          # (1, 'fix bug'): lowest number first

print(heapq.nlargest(3, [5, 1, 9, 7, 3, 8]))   # [9, 8, 7]</code></pre>`,
  quiz: [
    { q: "In a BST, where are the values smaller than a node?", options: ["in its right subtree", "in its left subtree", "anywhere", "only in the leaves"], answer: 1, explain: "Smaller to the left, bigger to the right, at every node." },
    { q: "What does <code>heapq.heappop</code> return?", options: ["the newest item", "the largest item", "the smallest item", "a random item"], answer: 2, explain: "heapq is a min-heap: the smallest item is always on top." }
  ]
},
{
  id: "algo-graphs",
  title: "Graphs: BFS & DFS",
  summary: "Nodes and edges, stored as a dictionary, explored level by level or path by path.",
  tags: ["python", "data structures", "graph", "BFS", "DFS", "adjacency list", "shortest path"],
  body: R`
<p>A <b>graph</b> is a set of <b>nodes</b> joined by <b>edges</b>: people and friendships, cities and roads, web pages and links. The usual way to store one in Python is an <b>adjacency list</b>: a dictionary from each node to its neighbours.</p>
<pre><code>graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D", "E"],
    "D": ["B", "C", "F"],
    "E": ["C", "F"],
    "F": ["D", "E"],
}
print(len(graph["C"]))     # C has 3 neighbours</code></pre>

<h2>Breadth-first search (BFS)</h2>
<p>Visit the start, then all its neighbours, then their neighbours: level by level, with a queue. BFS finds the <b>shortest path</b> (fewest edges).</p>
<pre><code>from collections import deque

def bfs_distance(graph, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        node = q.popleft()
        for nb in graph[node]:
            if nb not in dist:
                dist[nb] = dist[node] + 1
                q.append(nb)
    return dist

print(bfs_distance(graph, "A"))   # F is 3 steps from A</code></pre>

<h2>Depth-first search (DFS)</h2>
<p>Follow one path as deep as it goes, then back up and try the next. A stack, or recursion, does the backing up.</p>
<pre><code>def dfs(graph, node, seen=None):
    if seen is None:
        seen = []
    seen.append(node)
    for nb in graph[node]:
        if nb not in seen:
            dfs(graph, nb, seen)
    return seen

print(dfs(graph, "A"))     # ['A', 'B', 'D', 'C', 'E', 'F']</code></pre>

<h2>Is everything connected?</h2>
<pre><code>graph2 = {"x": ["y"], "y": ["x"], "z": []}
reached = bfs_distance(graph2, "x")
print(len(reached) == len(graph2))   # False: z can't be reached</code></pre>
<p>Remember the <code>seen</code> set or dictionary: without it, a graph with a cycle would loop forever.</p>`,
  quiz: [
    { q: "Which search finds the path with the fewest edges?", options: ["DFS", "BFS", "binary search", "both always"], answer: 1, explain: "BFS explores in rings of distance 1, 2, 3 …, so the first time it reaches a node is the shortest way." },
    { q: "What does BFS use to decide which node to visit next?", options: ["a stack", "a queue", "a heap", "a sorted list"], answer: 1, explain: "A queue: first discovered, first visited." }
  ]
}
]);
})();
