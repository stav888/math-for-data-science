# Pickle review — `js/paths.js` + practice runner

Scope: review only. Read `js/paths.js` and `js/app.js` `practiceView` (lines 307-382, with supporting helpers). No JS/CSS/HTML edited.

## Bugs I can prove

1. **Failed-attempt penalty persists across Reset and later passes in the same view** (`js/app.js:334-377`). `failed` is a closure variable set to `true` on any caught error (line 367) and never cleared. `Reset code` (lines 334-338) restores `t.starter` and clears output, but does not reset `failed` or `attempt`. A successful run after any failure scores `0.5` because of `const score = failed ? 0.5 : 1;` (line 361), even if the user reset and solved cleanly. Navigating away and back recreates the view with `failed = false`, so the same solution can record different scores depending on view history.

2. **Practice "solved" indicator in the header is stale after a passing run** (`js/app.js:316,362`). The header renders `practiceDone(t.id) ? " · solved" : ""` at view render time. On success, the runner calls `savePractice(t.id)` and updates the status/out elements, but it does not update the already-rendered path-meta text. A previously unsolved task still shows no "· solved" in the header until the view is re-rendered.

No other provable bugs found in the reviewed `paths.js` task data / `practiceView` runner logic. (I did not treat Pyodide API/environment behavior as provable from source alone.)

## Original string-cleaning tasks (not already in `paths.js`)

These are new; existing cleaning strings cover blank-to-None, numeric parse, name casing/space collapse, and digit extraction. Starters return `None` so checks fail; solutions pass the included checks.

### 1) Squish whitespace

- **title:** Squish whitespace
- **prompt:** `Write squish(s). Trim the ends and replace any run of whitespace (spaces, tabs, newlines) with a single space.`
- **starter:**
```python
def squish(s):
    return None
```
- **check:**
```python
assert squish('  too   much   space ') == 'too much space'
assert squish('line1\n\tline2') == 'line1 line2'
assert squish('already clean') == 'already clean'
```
- **solution:**
```python
def squish(s):
    return ' '.join(s.split())
```

### 2) Normalize yes/no

- **title:** Normalize yes/no
- **prompt:** `Write normalize_yes_no(s). Strip spaces and ignore case. Return 'yes' for yes/y/true/1, 'no' for no/n/false/0, and None for anything else.`
- **starter:**
```python
def normalize_yes_no(s):
    return None
```
- **check:**
```python
assert normalize_yes_no('  YES ') == 'yes'
assert normalize_yes_no('n') == 'no'
assert normalize_yes_no('True') == 'yes'
assert normalize_yes_no('0') == 'no'
assert normalize_yes_no('maybe') is None
```
- **solution:**
```python
def normalize_yes_no(s):
    v = s.strip().lower()
    if v in {'yes', 'y', 'true', '1'}:
        return 'yes'
    if v in {'no', 'n', 'false', '0'}:
        return 'no'
    return None
```

### 3) Strip matching quotes

- **title:** Strip matching quotes
- **prompt:** `Write strip_matching_quotes(s). Strip outer spaces first. If the remaining text starts and ends with the same quote character, either ' or ", remove that one pair and strip spaces again. Otherwise return the trimmed text unchanged.`
- **starter:**
```python
def strip_matching_quotes(s):
    return None
```
- **check:**
```python
assert strip_matching_quotes('  "Ada Lovelace"  ') == 'Ada Lovelace'
assert strip_matching_quotes("'  data  '") == 'data'
assert strip_matching_quotes('"mismatched\'') == '"mismatched\''
assert strip_matching_quotes('plain') == 'plain'
```
- **solution:**
```python
def strip_matching_quotes(s):
    t = s.strip()
    if len(t) >= 2 and t[0] == t[-1] and t[0] in '"\'':
        return t[1:-1].strip()
    return t
```

### 4) Clean tag

- **title:** Clean a tag
- **prompt:** `Write clean_tag(s). Make a simple tag: lowercase, trim ends, keep only letters, digits, and spaces, collapse whitespace to single hyphens, and remove leading/trailing hyphens.`
- **starter:**
```python
def clean_tag(s):
    return None
```
- **check:**
```python
assert clean_tag('  Data  Science!! ') == 'data-science'
assert clean_tag('Python3: Basics') == 'python3-basics'
assert clean_tag('  ---  ') == ''
```
- **solution:**
```python
def clean_tag(s):
    cleaned = ''.join(ch.lower() if ch.isalnum() or ch.isspace() else ' ' for ch in s)
    return '-'.join(cleaned.split())
```
