// Beginner -> Expert: algorithms and data structures (own wording).
(function () {
const R = String.raw, C = G.choice;
const N = (q, answer, explain, hint, tol) => G.num(q, answer, explain, hint, tol);

LV("algo-bigo", {
  b: { h: "How does work grow with data?", t: R`
    <p>Big-O describes how the number of steps grows as the input gets bigger, ignoring small details. Looping once over n items is <b>O(n)</b>. Looping inside a loop is <b>O(n²)</b>. Grabbing one item by position is <b>O(1)</b>.</p>`,
    q: C("A loop inside another loop, both over n items, is…", ["O(1)", "O(n)", "O(n²)", "O(log n)"], 2, "n × n steps.") },
  a: { h: "Common growth rates", t: R`
    <p>From fast to slow: O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ).</p>
    <ul><li>Halving the problem each step (binary search) → O(log n).</li><li>Good sorting → O(n log n).</li><li>Drop constants and smaller terms: 3n² + 5n → O(n²).</li><li>Memory counts too (space complexity).</li></ul>`,
    q: N("Binary search on 1,024 sorted items needs at most about how many halvings (log₂ 1024)?", 10, "2¹⁰ = 1024.", "How many times can you halve 1024 to reach 1?") },
  e: { h: "Worst, average, amortised and reality", t: R`
    <p>Big-O is an <b>upper bound</b> on growth; Θ is a tight bound; Ω a lower bound. Distinguish worst case (quicksort O(n²)), average case (O(n log n)) and <b>amortised</b> cost (a dynamic array append is O(1) on average although a resize copies everything).</p>
    <p>Constants and caches matter for real sizes: an O(n log n) algorithm with heavy overhead can lose to a simple O(n²) one for small n, and memory locality often decides speed. Measure with a profiler on realistic data, but use complexity to predict how things scale (10× data → ~100× time for O(n²)).</p>
    <p>Typical lower bound: comparison sorting needs Ω(n log n) comparisons.</p>`,
    q: C("Appending to a Python list is described as…", ["Amortised O(1)", "Always O(n)", "O(log n)", "O(n²)"], 0, "Occasional resizes are spread over many appends.") }
});

LV("algo-hashing", {
  b: { h: "Instant look-up by key", t: R`
    <p>A <b>hash table</b> (Python dict or set) turns a key into a position using a hash function, so finding a value takes about the same time whether you store 10 or 10 million items.</p>
    <pre><code>ages = {"Dana": 30, "Omer": 25}
print(ages["Dana"])   # 30</code></pre>`,
    q: C("Average time to look up a dict key is…", ["O(1)", "O(n)", "O(n²)", "O(log n) always"], 0, "Hashing jumps almost directly to the slot.") },
  a: { h: "Collisions and good keys", t: R`
    <ul><li>A <b>collision</b> is two keys landing in the same slot; tables handle it by chaining or probing.</li><li>Keys must be <b>hashable</b> (immutable): strings, numbers, tuples, not lists.</li><li>Use a set or dict for membership tests (<code>x in s</code> is O(1), but on a list it is O(n)).</li><li>Counting with a dict: <code>counts[w] = counts.get(w, 0) + 1</code> or <code>collections.Counter</code>.</li></ul>`,
    q: C("Which can be a dict key?", ["[1, 2]", "(1, 2)", "{1, 2}", "{'a': 1}"], 1, "Tuples are immutable and hashable.") },
  e: { h: "Load factor, worst case and hashing uses", t: R`
    <p>Tables resize when the <b>load factor</b> (items ÷ slots) gets high, keeping chains short; that is why inserts are amortised O(1). With many collisions (or adversarial keys) operations degrade to O(n); randomised hash seeds defend against this.</p>
    <p><b>Cryptographic vs ordinary hashes:</b> dict hashes are fast and not secure; SHA-256 is collision-resistant for integrity checks and signatures. <b>Applications:</b> deduplication, caching/memoisation, Bloom filters (space-efficient "probably present"), consistent hashing for distributing data across servers, and feature hashing in ML. Hash order must never be relied on for meaning.</p>`,
    q: C("A Bloom filter can give…", ["False positives but no false negatives", "False negatives but no false positives", "Neither", "Both always"], 0, "It may say 'maybe present' wrongly, never 'absent' wrongly.") }
});

LV("algo-search", {
  b: { h: "Finding things", t: R`
    <p><b>Linear search</b> checks items one by one. <b>Binary search</b> works on a <i>sorted</i> list: look at the middle, discard the half that cannot contain the target, repeat. It is much faster on big lists.</p>`,
    q: C("Binary search requires the data to be…", ["Sorted", "Unique", "Numbers only", "Short"], 0, "Order tells which half to discard.") },
  a: { h: "Binary search step by step", t: R`
    <pre><code>def bsearch(a, x):
    lo, hi = 0, len(a) - 1
    while lo &lt;= hi:
        mid = (lo + hi) // 2
        if a[mid] == x: return mid
        if a[mid] &lt; x: lo = mid + 1
        else: hi = mid - 1
    return -1</code></pre>
    <p>Each step halves the range: O(log n). The standard library offers <code>bisect</code> to find insertion points.</p>`,
    q: N("In [1,3,5,7,9] searching 7: lo=0, hi=4, mid = ?", 2, "(0 + 4) // 2 = 2, value 5 < 7 so go right.", "Integer division.") },
  e: { h: "Variations and off-by-one safety", t: R`
    <p>Binary search also finds the <b>first/last occurrence</b>, the insertion point (<code>bisect_left/right</code>), or the smallest value satisfying a monotone condition ("binary search on the answer", e.g. minimum capacity that works). Loop invariants (<i>the answer, if present, lies in [lo, hi]</i>) prevent off-by-one bugs.</p>
    <p>In fixed-width languages <code>(lo + hi) / 2</code> can overflow; use <code>lo + (hi - lo) / 2</code>. For floats iterate a fixed number of times instead of testing equality. If you search many times, sorting once (O(n log n)) or hashing can beat repeated linear scans.</p>`,
    q: C("'Binary search on the answer' works when the condition is…", ["Monotone (false…false then true…true)", "Random", "Periodic", "Unsorted"], 0, "A monotone predicate lets you discard half the range.") }
});

LV("algo-sort", {
  b: { h: "Putting things in order", t: R`
    <p>Sorting arranges items from small to large. In Python use <code>sorted(a)</code> (new list) or <code>a.sort()</code> (in place). Simple hand-made sorts like bubble sort compare neighbours repeatedly and are slow (O(n²)).</p>`,
    q: C("Which returns a new sorted list without changing the original?", ["sorted(a)", "a.sort()", "a.reverse()", "a.pop()"], 0, "sorted creates a new list.") },
  a: { h: "Fast sorts and key functions", t: R`
    <ul><li><b>Merge sort:</b> split in half, sort each, merge. O(n log n), stable, needs extra memory.</li><li><b>Quick sort:</b> pick a pivot, partition smaller/larger, recurse. Average O(n log n), worst O(n²).</li><li><b>Stable</b> sorts keep equal items in original order.</li><li>Python's sort (Timsort) is stable and fast on partly ordered data; <code>sorted(rows, key=lambda r: r["age"], reverse=True)</code>.</li></ul>`,
    q: C("A stable sort…", ["Keeps equal items in their original order", "Never changes data", "Is always fastest", "Uses no memory"], 0, "Useful for sorting by several keys in turn.") },
  e: { h: "Lower bounds and non-comparison sorts", t: R`
    <p>Any comparison-based sort needs Ω(n log n) comparisons (a decision tree with n! leaves has height ≥ log₂ n!). To beat it, avoid comparisons: <b>counting sort</b> and <b>radix sort</b> run in O(n + k) for small integer ranges.</p>
    <p><b>Practice:</b> randomised or median-of-three pivots avoid quicksort's worst case; introsort switches to heapsort if recursion gets deep. External merge sort handles data bigger than memory. For "top-k" use a heap (O(n log k)) or <code>heapq.nlargest</code> rather than sorting everything. Sorting floats with NaN gives unpredictable order; handle NaN first.</p>`,
    q: C("To get only the 10 largest of 10 million numbers, a better approach than full sort is…", ["A heap of size 10", "Bubble sort", "Sorting twice", "Binary search"], 0, "O(n log 10) instead of O(n log n).") }
});

LV("algo-recursion", {
  b: { h: "A function that calls itself", t: R`
    <p>Recursion solves a problem by solving a smaller copy of it. Every recursive function needs a <b>base case</b> (when to stop) and a <b>recursive step</b>.</p>
    <pre><code>def fact(n):
    if n &lt;= 1: return 1
    return n * fact(n - 1)</code></pre>`,
    q: N("fact(4) = 4 × 3 × 2 × 1 = ?", 24, "4·3·2·1.", "Multiply down to 1.") },
  a: { h: "Overlapping work and memoisation", t: R`
    <ul><li>The call stack stores each pending call; very deep recursion hits Python's limit (about 1000 by default).</li><li>Naive Fibonacci recomputes the same values exponentially often. <b>Memoisation</b> stores results: <code>@functools.lru_cache</code> makes it O(n).</li><li>Many problems fit: factorial, power, tree walking, permutations, divide and conquer.</li><li>Any recursion can be turned into a loop with your own stack.</li></ul>`,
    q: C("What fixes the repeated work in naive recursive Fibonacci?", ["Memoisation (caching results)", "More recursion", "Deleting the base case", "Using floats"], 0, "Each subproblem is solved once.") },
  e: { h: "Recurrences, tail calls and dynamic programming", t: R`
    <p>Running time follows a <b>recurrence</b>: merge sort T(n) = 2T(n/2) + O(n) → O(n log n) (master theorem); naive Fibonacci T(n) = T(n−1) + T(n−2) → exponential.</p>
    <p><b>Dynamic programming</b> = recursion with overlapping subproblems and optimal substructure, solved top-down (memo) or bottom-up (table): knapsack, edit distance, shortest paths. Bottom-up avoids stack limits and often reduces memory to a rolling row.</p>
    <p>Python does not optimise tail calls, so convert deep recursion to iteration. Backtracking (recursion plus undo) explores choices with pruning for puzzles and search.</p>`,
    q: C("Dynamic programming is useful when a problem has…", ["Overlapping subproblems and optimal substructure", "No structure", "Only one step", "Random answers"], 0, "Reuse solutions to repeated subproblems.") }
});

LV("algo-stack-queue", {
  b: { h: "Two ways to wait in line", t: R`
    <p>A <b>stack</b> is last-in, first-out (a pile of plates). A <b>queue</b> is first-in, first-out (a line at a shop).</p>
    <pre><code>stack = []; stack.append(1); stack.append(2); stack.pop()   # 2
from collections import deque
q = deque(); q.append(1); q.append(2); q.popleft()          # 1</code></pre>`,
    q: C("Which structure is last-in, first-out?", ["Stack", "Queue", "Set", "Dict"], 0, "The newest item leaves first.") },
  a: { h: "Where they are used", t: R`
    <ul><li><b>Stack:</b> undo history, matching brackets, depth-first search, function calls.</li><li><b>Queue:</b> task scheduling, breadth-first search, buffering messages.</li><li>Use <code>collections.deque</code> for queues: <code>list.pop(0)</code> is O(n) while <code>deque.popleft()</code> is O(1).</li><li><b>Priority queue</b> (<code>heapq</code>): always removes the smallest item.</li></ul>`,
    q: C("For an efficient queue in Python use…", ["collections.deque", "list.pop(0) always", "A string", "A tuple"], 0, "popleft is O(1).") },
  e: { h: "Monotonic stacks, heaps and concurrency", t: R`
    <p><b>Monotonic stack</b> keeps items in sorted order to answer "next greater element" or "largest rectangle" queries in O(n) total, since each item is pushed and popped once. <b>Deque</b> supports sliding-window maximum in O(n).</p>
    <p><b>Heaps</b> implement priority queues with O(log n) push/pop; Dijkstra's algorithm and event simulation depend on them. In concurrent programs use thread-safe queues (<code>queue.Queue</code>) and bounded sizes for back-pressure; unbounded queues hide overload until memory runs out.</p>`,
    q: C("A priority queue (heap) push or pop costs…", ["O(log n)", "O(1) always", "O(n²)", "O(n)"], 0, "Items move up or down a tree of height log n.") }
});

LV("algo-linked-list", {
  b: { h: "A chain of boxes", t: R`
    <p>A <b>linked list</b> stores items in nodes; each node holds a value and a pointer to the next node. You cannot jump to item 5 directly; you follow the chain.</p>
    <pre><code>class Node:
    def __init__(self, val, nxt=None):
        self.val, self.nxt = val, nxt</code></pre>`,
    q: C("In a singly linked list, to reach the 5th item you…", ["Follow the links from the head", "Index directly", "Hash the position", "Sort first"], 0, "There is no direct index.") },
  a: { h: "Lists versus arrays", t: R`
    <ul><li>Insert or delete after a known node: O(1) (just change pointers). Access by index: O(n).</li><li>Array/list: access O(1), insert in the middle O(n).</li><li>Doubly linked lists store a <code>prev</code> pointer too, allowing removal from both ends.</li><li>Typical tasks: reverse a list, find the middle (slow/fast pointers), detect a cycle.</li></ul>`,
    q: C("Inserting after a known node in a linked list costs…", ["O(1)", "O(n)", "O(n²)", "O(log n)"], 0, "Only two pointers change.") },
  e: { h: "Pointer techniques and why arrays usually win", t: R`
    <p><b>Floyd's cycle detection:</b> a slow pointer (1 step) and fast pointer (2 steps) meet if a cycle exists, in O(n) time and O(1) memory. Reverse in place with three pointers (prev, cur, next). Merge sorted lists with a dummy head node to simplify edge cases.</p>
    <p>On real hardware, arrays are contiguous and cache-friendly, so they usually beat linked lists even for inserts at moderate sizes; linked lists shine when you hold node references and need many O(1) splices (LRU cache = hash map + doubly linked list). Always handle empty list, single node and head changes.</p>`,
    q: C("An LRU cache is commonly built from…", ["A hash map and a doubly linked list", "A single string", "A sorted array only", "A stack only"], 0, "O(1) lookup plus O(1) reordering.") }
});

LV("algo-trees", {
  b: { h: "Data in branches", t: R`
    <p>A <b>tree</b> has a root, and each node can have children. A <b>binary tree</b> has at most two children. A <b>binary search tree</b> keeps smaller values on the left and larger on the right, so searching is like binary search.</p>`,
    q: C("In a binary search tree, values smaller than a node are on its…", ["Left", "Right", "Top only", "Anywhere"], 0, "Left subtree holds smaller values.") },
  a: { h: "Traversals and balance", t: R`
    <ul><li><b>In-order</b> (left, node, right) on a BST gives sorted order. <b>Pre-order</b> and <b>post-order</b> differ in when the node is visited.</li><li>Level-order uses a queue (breadth first).</li><li><b>Height</b> decides speed: balanced tree O(log n), degenerate (a chain) O(n).</li><li>Self-balancing trees (AVL, red-black) keep height logarithmic; databases use B-trees.</li></ul>`,
    q: C("In-order traversal of a BST yields values…", ["In sorted order", "Random", "Reversed only", "By level"], 0, "Left < node < right.") },
  e: { h: "Heaps, tries and decision trees", t: R`
    <p>A <b>heap</b> is a complete binary tree stored in an array (children of i at 2i+1, 2i+2) keeping the min at the root. A <b>trie</b> stores strings by shared prefixes for autocomplete in O(length). <b>B-trees</b> have wide nodes to minimise disk reads. <b>Segment/Fenwick trees</b> answer range queries and updates in O(log n).</p>
    <p>Connection to ML: decision trees and random forests are trees of splits; their depth controls overfitting. Recursive tree code is short but can hit recursion limits on skewed trees, so use iteration with an explicit stack when depth may be large.</p>`,
    q: C("A trie is best for…", ["Prefix searches like autocomplete", "Sorting numbers", "Matrix products", "Hashing passwords"], 0, "Words with the same prefix share a path.") }
});

LV("algo-graphs", {
  b: { h: "Things and their connections", t: R`
    <p>A <b>graph</b> has <b>nodes</b> (people, cities) and <b>edges</b> (friendships, roads). Store it as an adjacency list: a dict from each node to its neighbours.</p>
    <pre><code>g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}</code></pre>`,
    q: C("In a graph, an edge represents…", ["A connection between two nodes", "A node's value", "A loop in code", "A sort order"], 0, "Edges link nodes.") },
  a: { h: "BFS, DFS and shortest paths", t: R`
    <ul><li><b>BFS</b> (queue) explores level by level and finds the fewest-edges path in an unweighted graph.</li><li><b>DFS</b> (stack or recursion) goes deep first: connected components, cycle detection, topological order.</li><li>Keep a <code>visited</code> set so cycles do not loop forever.</li><li>Weighted edges: <b>Dijkstra</b> (non-negative weights, priority queue).</li></ul>`,
    q: C("Which finds the fewest steps in an unweighted graph?", ["BFS", "DFS", "Sorting", "Hashing"], 0, "BFS reaches nodes in order of distance.") },
  e: { h: "Complexity, algorithms and ML links", t: R`
    <p>BFS/DFS cost O(V + E). Dijkstra with a heap: O((V + E) log V); negative edges need Bellman-Ford (O(VE)); all pairs: Floyd-Warshall O(V³). <b>Topological sort</b> orders a DAG (task dependencies). <b>Minimum spanning tree</b>: Kruskal/Prim. <b>Union-Find</b> tracks connected components in nearly O(1) per operation.</p>
    <p>Dense graphs fit adjacency matrices (O(V²) memory); sparse graphs fit lists. Graph ideas power PageRank, recommendation, fraud rings, knowledge graphs and graph neural networks. Beware of huge graphs: sample, partition, or use approximate methods.</p>`,
    q: C("Dijkstra's algorithm requires edge weights to be…", ["Non-negative", "All equal", "Integers only", "Negative"], 0, "A negative edge can break its greedy assumption.") }
});
})();
