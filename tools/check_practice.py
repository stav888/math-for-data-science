"""Run every practice question in js/guided/python-practice.js and compare the
printed output with the stored answer. Also checks that every Python lesson has
at least 10 guided questions.  Run:  python tools/check_practice.py"""
import contextlib
import io
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = r"""
global.window = global;
require('./js/course.js');
for (const f of ['foundations', 'python', 'python-more', 'python-extra', 'python-rl', 'python-lxm', 'python-build', 'python-practice']) require('./js/guided/' + f + '.js');
const ids = """ + "%s" + r""";
const counts = Object.fromEntries(ids.map(i => [i, (GUIDED[i] || []).length]));
const builds = [];
Object.keys(GUIDED).forEach(id => GUIDED[id].forEach(s => { if (s.ask && s.ask.type === 'build') builds.push({ id, a: s.ask }); }));
process.stdout.write(JSON.stringify({ practice: PY_PRACTICE, counts, builds }));
"""


def main():
    ids = json.dumps([
        "python-basics", "py-strings", "py-types", "py-if", "python-lists", "py-loops", "py-while",
        "py-tuples-sets", "py-dicts", "py-loop-patterns", "py-functions", "py-func-args", "py-comprehensions",
        "py-lambda", "py-errors", "py-classes", "py-files", "py-json-csv", "py-regex", "py-generators",
        "py-numpy", "np-arrays", "np-broadcast", "py-pandas", "pd-select", "pd-clean", "pd-transform",
        "pd-groupby", "pd-merge", "pd-text-dates", "algo-bigo", "algo-hashing", "algo-search", "algo-sort",
        "algo-recursion", "algo-stack-queue", "algo-linked-list", "algo-trees", "algo-graphs",
        "viz-first", "viz-dist", "viz-seaborn", "sql-select", "sql-group", "sql-join", "sql-more", "ml-first", "ml-regression", "ml-classify", "ml-trees", "ml-pipeline", "ml-cluster", "nn-neuron", "nn-learning", "nn-train", "rl-intro", "rl-bandit", "rl-mdp", "rl-values", "rl-qlearning", "rl-deep", "rl-policy", "rl-ppo", "rl-grpo", "py-operators", "py-match", "py-slicing", "py-dict-set", "py-iterators", "py-closures", "py-oop-more", "py-with", "pa-metrics", "pa-cohorts", "pa-abtest"])
    out = subprocess.run(["node", "-e", JS % ids], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if out.returncode:
        sys.exit(out.stderr)
    data = json.loads(out.stdout)
    os.chdir(tempfile.mkdtemp())
    import numpy as np
    import pandas as pd
    bad, n = 0, 0
    for lesson, items in data["practice"].items():
        for k, it in enumerate(items):
            if it[0] == "q":
                if not 0 <= it[3] < len(it[2]):
                    print(f"BAD INDEX {lesson} #{k}"); bad += 1
                continue
            n += 1
            buf = io.StringIO()
            try:
                with contextlib.redirect_stdout(buf):
                    exec(it[1], {"np": np, "pd": pd})
            except Exception as e:
                print(f"ERROR {lesson} #{k}: {type(e).__name__}: {e}"); bad += 1
                continue
            got = buf.getvalue().rstrip("\n")
            if it[0] == "p":
                try:
                    ok = abs(float(got) - float(it[2])) < 1e-9
                except ValueError:
                    ok = False
                want = it[2]
            else:
                want = it[2][it[3]]
                ok = got == want
            if not ok:
                print(f"WRONG {lesson} #{k}: printed {got!r}, answer {want!r}"); bad += 1
    for b in data["builds"]:
        a = b["a"]; n += 1
        parts = a["template"].split("___")
        if len(parts) - 1 != len(a["answer"]) or any(t not in a["tokens"] for t in a["answer"]) or len(set(a["tokens"])) != len(a["tokens"]):
            print(f"BAD BUILD {b['id']}: {a['template'][:40]!r}"); bad += 1; continue
        code = parts[0] + "".join(t + p for t, p in zip(a["answer"], parts[1:]))
        buf = io.StringIO()
        try:
            with contextlib.redirect_stdout(buf):
                exec(code, {})
        except Exception as e:
            print(f"ERROR build {b['id']}: {type(e).__name__}: {e}"); bad += 1; continue
        if buf.getvalue().strip() != a["out"].strip():
            print(f"WRONG build {b['id']}: printed {buf.getvalue()!r}, expected {a['out']!r}"); bad += 1
    short = {k: v for k, v in data["counts"].items() if v < 10}
    print(f"checked {n} code questions, {bad} problems; lessons under 10 questions: {short or 'none'}")
    sys.exit(1 if bad or short else 0)


if __name__ == "__main__":
    main()
