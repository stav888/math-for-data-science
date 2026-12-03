# Review: js/paths.js

Scope: read-only review of the 46 practice tasks in `js/paths.js`. No js/css/html was edited.

## Bugs in the practice checks

**None.** I ran every task through the same pipeline the page uses (source + `"\n"` + `check`,
executed as Python), and:

- all 46 starters fail (exit 1), so no task is solved by its own stub;
- all 46 solutions pass (exit 0), so no check contradicts its shipped answer;
- no duplicate task ids, no task missing `title`/`prompt`/`starter`/`check`/`solution`.

There are also no prompt/check contradictions I could construct: every case where a prompt names a
boundary (18/65 in `ft-bin`, `n_test == 0` in `ml-split`, strict `>` in `ch-above`, tie goes to the
first index in `ch-peak`, `'total' not in row` in `ft-total`) is asserted in its check.

## Weak checks (provable, but not broken)

These are not failures — a correct solution still passes — but a **wrong** solution passes too, so
the check cannot tell the two apart. Each one below is a runnable implementation that violates the
prompt and still exits 0.

1. **`sp-vowels` — case is never tested.** The prompt says "Upper and lower case both count", but no
   check contains an uppercase vowel. This passes all three asserts:

   ```python
   def count_vowels(text):
       return sum(ch in 'aeiou' for ch in text)   # no .lower()
   ```

   `'Data'` still yields 2 (both `a`s are lowercase) and `'Queue'` yields 4. Missing:
   `assert count_vowels('AEIOU') == 5`.

2. **`cl-num` — return type is not pinned.** The prompt says `'12'` becomes `12`, but `12.0 == 12`
   in Python, so this passes:

   ```python
   def to_number(s):
       try:
           return float(s)
       except (TypeError, ValueError):
           return None
   ```

   Missing: `assert type(to_number('12')) is int`.

3. **`cl-fill` — "rounded to 1 decimal" is never exercised.** Both check means (25.0 and 4.0) are
   exact, so dropping the `round` passes:

   ```python
   def fill_mean(nums):
       known = [n for n in nums if n is not None]
       m = sum(known) / len(known)          # no round(..., 1)
       return [m if n is None else n for n in nums]
   ```

   Missing a case with a repeating mean: `fill_mean([1, None, 2, 2]) == [1, 1.7, 2, 2]` (5/3 =
   1.666…, which only the rounded version reports as 1.7).

4. **`ch-bar` — rounding is never exercised.** All heights in both checks are exact integers, so
   truncation passes:

   ```python
   def bar_heights(values, max_h):
       top = max(values)
       if top == 0:
           return [0 for _ in values]
       return [int(v / top * max_h) for v in values]   # int(), not round()
   ```

   Missing: `assert bar_heights([2, 3], 10) == [7, 10]` — the correct version gives 7 for the 6.67
   bar, the truncating one gives 6.

5. **`an-share` — same issue.** `75.0` and `0.0` are exact, so the un-rounded version passes:

   ```python
   def share(labels, label):
       return 100 * labels.count(label) / len(labels)
   ```

   Missing: `assert share(['a', 'b', 'c'], 'a') == 33.3`.

6. **`ft-bin` — the 18 boundary is untested.** The prompt says "From 18 up to but not including 65",
   but no check uses 18, so this passes:

   ```python
   def bin_age(age):
       if age <= 18:
           return 'child'
       if age < 65:
           return 'adult'
       return 'senior'
   ```

   Missing: `assert bin_age(18) == 'adult'`. (`bin_age(65) == 'senior'` is already covered, so the
   task does test one of its two boundaries — just not both.)

Two non-bug notes: `an-rate` and `ft-ratio` are the same exercise with different names
(`rate`/`safe_ratio`), and `sp-words` promises space separation while `str.split()` also splits on
tabs and newlines — the check cannot distinguish the two readings, so it is harmless as written.

---

# Four tasks: Majority class and confusion

Course: **Majority class and confusion** (pure Python, no imports). Each starter fails; each
solution passes its check. All four were executed to confirm.

## 1. The majority class

**Prompt.** `labels` is a non-empty list of class labels. Write `majority(labels)` that returns the
label that appears most often. When two or more labels tie for the highest count, return the one
that appears first in `labels`. This is the prediction of a model that always answers with the
biggest class.

**Starter.**

```python
def majority(labels):
    return None
```

**Check.**

```python
assert majority(['cat', 'dog', 'cat']) == 'cat'
assert majority(['b', 'a', 'a', 'b']) == 'b'
assert majority(['x']) == 'x'
```

**Solution.**

```python
def majority(labels):
    best, best_n = None, 0
    for x in labels:
        n = labels.count(x)
        if n > best_n:
            best, best_n = x, n
    return best
```

## 2. The score to beat

**Prompt.** Write `baseline_accuracy(labels)`. A model that always predicts the most common label is
right on exactly the rows that carry that label. Return that share as a percent, rounded to 1
decimal. This number is the score any real model has to beat before it is useful.

**Starter.**

```python
def baseline_accuracy(labels):
    return None
```

**Check.**

```python
assert baseline_accuracy(['a', 'a', 'b', 'b']) == 50.0
assert baseline_accuracy(['yes', 'yes', 'yes', 'no']) == 75.0
assert baseline_accuracy(['a', 'a', 'b']) == 66.7
assert baseline_accuracy(['k']) == 100.0
```

**Solution.**

```python
def baseline_accuracy(labels):
    top = max(labels.count(x) for x in labels)
    return round(100 * top / len(labels), 1)
```

## 3. One label, four boxes

**Prompt.** `ys` are the true labels and `preds` the predicted labels, same length, position by
position. Write `confusion(ys, preds, label)`. Treat `label` as the positive class and return a dict
with four counts:

- `tp`: truth is `label` and prediction is `label`
- `fp`: prediction is `label` but truth is not
- `fn`: truth is `label` but prediction is not
- `tn`: neither is `label`

**Starter.**

```python
def confusion(ys, preds, label):
    return None
```

**Check.**

```python
assert confusion(['spam', 'ham', 'spam', 'ham'], ['spam', 'spam', 'ham', 'ham'], 'spam') == {'tp': 1, 'fp': 1, 'fn': 1, 'tn': 1}
assert confusion(['a', 'a'], ['a', 'a'], 'a') == {'tp': 2, 'fp': 0, 'fn': 0, 'tn': 0}
assert confusion(['a', 'b'], ['b', 'b'], 'a') == {'tp': 0, 'fp': 0, 'fn': 1, 'tn': 1}
```

**Solution.**

```python
def confusion(ys, preds, label):
    tp = fp = fn = tn = 0
    for y, p in zip(ys, preds):
        if y == label and p == label:
            tp += 1
        elif p == label:
            fp += 1
        elif y == label:
            fn += 1
        else:
            tn += 1
    return {'tp': tp, 'fp': fp, 'fn': fn, 'tn': tn}
```

## 4. Precision and recall, without dividing by zero

**Prompt.** Write `precision_recall(ys, preds, label)` returning the pair `(precision, recall)`,
each rounded to 3 decimals. Precision is `tp / (tp + fp)`: of the rows called `label`, how many
were. Recall is `tp / (tp + fn)`: of the rows that were `label`, how many were found. When a
denominator is 0, that score is `0.0` — not an error, and not `1.0`. A model that never predicts
the positive class has recall 0 even though its accuracy can look high, which is the point of
looking past accuracy.

**Starter.**

```python
def precision_recall(ys, preds, label):
    return None
```

**Check.**

```python
assert precision_recall(['spam', 'spam', 'ham'], ['spam', 'ham', 'ham'], 'spam') == (1.0, 0.5)
assert precision_recall(['a', 'b'], ['b', 'b'], 'a') == (0.0, 0.0)
assert precision_recall(['a'], ['a'], 'a') == (1.0, 1.0)
```

**Solution.**

```python
def precision_recall(ys, preds, label):
    tp = sum(1 for y, p in zip(ys, preds) if y == label and p == label)
    fp = sum(1 for y, p in zip(ys, preds) if y != label and p == label)
    fn = sum(1 for y, p in zip(ys, preds) if y == label and p != label)
    precision = 0.0 if tp + fp == 0 else round(tp / (tp + fp), 3)
    recall = 0.0 if tp + fn == 0 else round(tp / (tp + fn), 3)
    return (precision, recall)
```

Note on the second check: it is the majority-class trap in one line. The model never says `a`, so
precision and recall are both 0.0, yet accuracy on those two rows is 0.5 — the baseline number from
task 2.
