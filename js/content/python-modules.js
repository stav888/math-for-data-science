(function () {
// Groups the Python lesson pool (python.js, python-core.js, python-data.js,
// python-algo.js) into the modules of the "Python for Data Science" category.
const pool = {};
(window.PY_POOL || []).forEach(l => { pool[l.id] = l; });
const mod = (id, title, icon, desc, ids) => COURSE.modules.push({
  id, track: "python", title, icon, desc,
  lessons: ids.map(i => { if (!pool[i]) throw new Error("Missing Python lesson " + i); return pool[i]; })
});

mod("python", "Python Basics", "code",
  "Start from zero: print, variables, text, types, decisions, lists and loops.",
  ["python-basics", "py-strings", "py-types", "py-if", "python-lists", "py-loops", "py-while"]);

mod("py-core", "Collections & Functions", "box",
  "Tuples, sets and dictionaries, loop patterns, functions, lambda and handling errors.",
  ["py-tuples-sets", "py-dicts", "py-loop-patterns", "py-functions", "py-func-args", "py-comprehensions", "py-lambda", "py-errors"]);

mod("py-more", "Classes, Files & Text", "file",
  "Your own classes, reading and writing files, CSV and JSON, regular expressions and generators.",
  ["py-classes", "py-files", "py-json-csv", "py-regex", "py-generators"]);

mod("py-data", "NumPy & pandas", "table",
  "Arrays and tables: select, clean, transform, group, merge, and work with text and dates.",
  ["py-numpy", "np-arrays", "np-broadcast", "py-pandas", "pd-select", "pd-clean", "pd-transform", "pd-groupby", "pd-merge", "pd-text-dates"]);

mod("py-algo", "Algorithms & Data Structures", "tree",
  "Big-O, hash maps, searching, sorting, recursion, stacks, queues, linked lists, trees and graphs.",
  ["algo-bigo", "algo-hashing", "algo-search", "algo-sort", "algo-recursion", "algo-stack-queue", "algo-linked-list", "algo-trees", "algo-graphs"]);
})();
