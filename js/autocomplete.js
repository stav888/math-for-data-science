// Word completion for code editors (Playground). Works on a plain <textarea>.
// window.AUTOCOMPLETE.attach(textarea, { isSql: () => boolean })
(function () {
  const PY_KW = "False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");
  const PY_BUILTIN = "abs all any bool dict dir enumerate filter float format frozenset getattr hasattr input int isinstance len list map max min next object open print range repr reversed round set setattr sorted str sum super tuple type zip".split(" ");
  const MODULES = "numpy pandas matplotlib.pyplot seaborn scipy sklearn statsmodels sympy nltk math random statistics itertools collections functools json re os sqlite3 datetime csv io".split(" ");
  const ATTR = {
    np: "array arange linspace zeros ones eye empty full random.rand random.randn random.randint random.seed random.choice mean median std var sum prod min max argmin argmax sort argsort unique where dot matmul linalg.inv linalg.det linalg.eig linalg.solve linalg.norm reshape concatenate vstack hstack cumsum diff exp log sqrt abs round clip percentile corrcoef cov pi e nan isnan allclose".split(" "),
    pd: "DataFrame Series read_csv read_json concat merge to_datetime get_dummies cut qcut crosstab pivot_table date_range isna notna unique".split(" "),
    plt: "plot scatter hist bar barh boxplot pie show figure subplots subplot title xlabel ylabel legend grid xlim ylim savefig tight_layout axhline axvline fill_between imshow colorbar text annotate".split(" "),
    sns: "heatmap histplot scatterplot lineplot barplot boxplot violinplot pairplot countplot regplot kdeplot load_dataset set_theme".split(" "),
    math: "sqrt pow exp log log2 log10 sin cos tan asin acos atan pi e factorial comb perm gcd floor ceil isclose fabs".split(" "),
    random: "random randint choice choices shuffle sample seed uniform gauss".split(" "),
    sp: "stats optimize linalg integrate".split(" "),
    stats: "norm t chi2 f binom poisson expon uniform ttest_1samp ttest_ind ttest_rel chi2_contingency pearsonr spearmanr describe zscore".split(" "),
    nltk: "download word_tokenize sent_tokenize pos_tag FreqDist corpus stem".split(" ")
  };
  const DF = "head tail describe info shape columns index dtypes values loc iloc groupby agg apply merge join sort_values sort_index drop dropna fillna isna rename reset_index set_index pivot_table value_counts unique nunique mean median std sum min max count corr copy query astype to_csv plot hist".split(" ");
  const STR = "append extend insert remove pop sort reverse copy clear keys values items get update join split strip lower upper replace startswith endswith find format count index".split(" ");
  const SQL_KW = "SELECT FROM WHERE GROUP BY ORDER HAVING LIMIT OFFSET JOIN LEFT INNER ON AS AND OR NOT IN IS NULL LIKE BETWEEN DISTINCT COUNT SUM AVG MIN MAX CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE UNION ASC DESC WITH".split(" ");
  const SQL_SCHEMA = "products orders id name category price product_id quantity customer order_date".split(" ");

  function candidates(ta, sql) {
    const pos = ta.selectionStart, before = ta.value.slice(0, pos);
    const m = before.match(/([A-Za-z_][\w]*\.)*([A-Za-z_]\w*)?$/);
    const full = m ? m[0] : "";
    if (!full) return null;
    const dot = full.lastIndexOf(".");
    const obj = dot >= 0 ? full.slice(0, dot) : "";
    const word = dot >= 0 ? full.slice(dot + 1) : full;
    if (!obj && word.length < 1) return null;
    let pool = [];
    if (sql) {
      pool = SQL_KW.concat(ta._acWords || SQL_SCHEMA);
    } else if (obj) {
      const alias = {};
      ta.value.replace(/^\s*import\s+([\w.]+)\s+as\s+(\w+)/gm, (_, mod, a) => { alias[a] = mod; });
      ta.value.replace(/^\s*from\s+([\w.]+)\s+import\s+(\w+)\s+as\s+(\w+)/gm, (_, mod, n, a) => { alias[a] = n; });
      const root = obj.split(".")[0];
      const key = ATTR[root] ? root : (alias[root] === "scipy" ? "sp" : alias[root] === "scipy.stats" ? "stats" : alias[root] && ATTR[alias[root]] ? alias[root] : "");
      if (obj === "sp.stats" || obj === "scipy.stats") pool = ATTR.stats;
      else if (key) {
        const sub = obj.split(".").slice(1).join(".");
        pool = sub ? ATTR[key].filter(w => w.startsWith(sub + ".")).map(w => w.slice(sub.length + 1))
                   : ATTR[key].map(w => w.split(".")[0]);
      }
      else pool = DF.concat(STR);
    } else {
      const own = (ta.value.match(/[A-Za-z_]\w{2,}/g) || []);
      pool = PY_KW.concat(PY_BUILTIN, MODULES, Object.keys(ATTR), own);
    }
    const low = word.toLowerCase();
    const seen = new Set(), out = [];
    // For dotted pools such as "random.rand", offer the first segment only when it is still a prefix.
    for (const w of pool) {
      if (seen.has(w) || w === word) continue;
      if (!w.toLowerCase().startsWith(low)) continue;
      seen.add(w); out.push(w);
    }
    out.sort((a, b) => a.length - b.length || a.localeCompare(b));
    return out.length ? { word, items: out.slice(0, 8).map(n => ({ n })), start: pos - word.length } : null;
  }

  // Whole-line predictions shown as grey text after the caret (like Colab). Tab accepts.
  const SNIPPETS = [
    "import numpy as np", "import pandas as pd", "import matplotlib.pyplot as plt", "import seaborn as sns",
    "from scipy import stats", "import statsmodels.api as sm", "import sqlite3", "import math", "import random",
    "from sklearn.model_selection import train_test_split", "from sklearn.linear_model import LinearRegression",
    "from sklearn.linear_model import LogisticRegression", "from sklearn.preprocessing import StandardScaler",
    "from sklearn.metrics import mean_squared_error", "from sklearn.metrics import accuracy_score",
    "from sklearn.cluster import KMeans", "from sklearn.ensemble import RandomForestClassifier",
    "df = pd.read_csv(", "df.head()", "df.describe()", "df.info()", "plt.show()", "plt.figure(figsize=(8, 4))",
    "for i in range(", "if __name__ == \"__main__\":", "print(", "def "
  ];
  // A comment on the line above predicts the code below it, like Colab.
  const COMMENT_RULES = [
    [/read.*csv|load.*(csv|data)/, 'df = pd.read_csv("data.csv")'],
    [/histogram|distribution/, "plt.hist(data, bins=10)\nplt.show()"],
    [/scatter/, "plt.scatter(x, y)\nplt.show()"],
    [/bar (chart|plot)/, "plt.bar(labels, values)\nplt.show()"],
    [/heat ?map/, "sns.heatmap(df.corr(), annot=True)\nplt.show()"],
    [/plot|chart|graph|draw/, "plt.plot(x, y)\nplt.show()"],
    [/train.*test|split/, "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)"],
    [/regression|linear model/, "model = LinearRegression()\nmodel.fit(X_train, y_train)"],
    [/predict/, "y_pred = model.predict(X_test)"],
    [/cluster|kmeans/, "kmeans = KMeans(n_clusters=3, random_state=0)\nkmeans.fit(X)"],
    [/missing|null|nan/, "df.isna().sum()"],
    [/group/, 'df.groupby("column").mean()'],
    [/sort/, 'df.sort_values("column")'],
    [/correlat/, "df.corr()"],
    [/summary|describe|statistics/, "df.describe()"],
    [/mean|average/, "np.mean(data)"],
    [/standard deviation|std/, "np.std(data)"],
    [/random/, "np.random.rand(5)"],
    [/loop|iterate/, "for i in range(10):\n    print(i)"],
    [/function/, "def my_function(x):\n    return x"],
    [/connect.*(db|database)|sqlite/, 'conn = sqlite3.connect(":memory:")'],
    [/print|hello/, 'print("Hello, world!")']
  ];
  // While you write a comment, the grey text finishes the sentence.
  const COMMENT_PHRASES = [
    "read a csv file into a dataframe", "load the data", "plot a histogram of the data", "plot a scatter plot of x and y",
    "plot a bar chart", "plot a line chart", "plot a heatmap of the correlations", "split the data into train and test sets",
    "train a linear regression model", "train a model on the training data", "predict on the test data", "evaluate the model",
    "cluster the data with kmeans", "count the missing values", "drop rows with missing values", "fill missing values with the mean",
    "group by a column and compute the mean", "sort the values", "compute the correlation between the columns",
    "show a summary of the data", "calculate the mean of the data", "calculate the standard deviation", "create a random array",
    "loop over the items", "define a function that returns", "connect to the database", "print the result", "import the libraries",
    "create a dataframe", "select the columns", "filter the rows", "merge two dataframes", "add a new column", "show the first rows"
  ];
  function commentTextGhost(typed) {
    const body = typed.replace(/^#+\s*/, "");
    if (body.length < 2) return null;
    const low = body.toLowerCase();
    const hit = COMMENT_PHRASES.find(p => p.startsWith(low) && p.length > low.length);
    return hit ? { rest: hit.slice(low.length), extra: "" } : null;
  }
  // Rules that use the variable names found in the code itself ($ = the DataFrame variable).
  const DF_RULES = [
    [/sort|order by/, '$ = $.sort_values("column")'],
    [/new column|add.*column|create.*column/, '$["new_column"] = 0'],
    [/filter|select.*rows|where/, '$[$["column"] > 0]'],
    [/select.*column/, '$[["column"]]'],
    [/mean|average/, '$["column"].mean()'],
    [/group/, '$.groupby("column").mean()'],
    [/describe|summary|statistics/, "$.describe()"],
    [/reset.*index/, "$_reset = $.reset_index()"],
    [/set.*index/, '$_indexed = $.set_index("column")'],
    [/rename/, '$ = $.rename(columns={"old": "new"})'],
    [/duplicate/, "$ = $.drop_duplicates()"],
    [/drop.*(column|col)/, '$ = $.drop(columns=["column"])'],
    [/drop.*(missing|null|nan|na)\b/, "$ = $.dropna()"],
    [/fill.*(missing|null|nan|na)\b/, "$ = $.fillna(0)"],
    [/first.*rows|head|top rows|last.*rows|tail/, "$.head()"],
    [/info|dtypes|data types/, "$.info()"],
    [/shape|how many rows|size/, "$.shape"],
    [/unique|value counts|count each/, '$["column"].value_counts()'],
    [/transpose/, "$.T"],
    [/pivot/, '$.pivot_table(index="column", values="value", aggfunc="mean")'],
    [/melt|unpivot/, "$.melt()"],
    [/apply/, '$["column"] = $["column"].apply(lambda x: x)'],
    [/merge|join/, '$ = $.merge(other, on="key")'],
    [/concat|append|stack/, "$ = pd.concat([$, other])"],
    [/save|export|to csv/, '$.to_csv("output.csv", index=False)'],
    [/flatten|columns.*multi|multi.*level/, "$.columns = [\"_\".join(map(str, c)) for c in $.columns]"]
  ];
  // The DataFrame variable of this code: the last name assigned from pandas, else df.
  function dfVar(v) {
    const re = /^(\w+)\s*=\s*(?:pd\.|pandas\.)\w+/gm; let m, last = "";
    while ((m = re.exec(v))) last = m[1];
    if (!last) { const m2 = v.match(/^(\w+)\s*=\s*\1\.\w+\(/m); last = m2 ? m2[1] : ""; }
    return last || "df";
  }
  function commentGhost(v, pos) {
    const lineStart = v.lastIndexOf("\n", pos - 1) + 1;
    if (lineStart === 0 || v.slice(lineStart, pos).trim() !== "") return null;
    const prevStart = v.lastIndexOf("\n", lineStart - 2) + 1, prev = v.slice(prevStart, lineStart - 1).trim();
    if (!prev.startsWith("#")) return null;
    const text = prev.replace(/^#+\s*/, "").toLowerCase();
    const name = dfVar(v);
    const dyn = /\bpd\.|pandas|\bdf\b/.test(v) ? DF_RULES.find(r => r[0].test(text)) : null;
    const hit = dyn ? [0, dyn[1].split("$").join(name)] : COMMENT_RULES.find(r => r[0].test(text));
    if (!hit) return null;
    const code = dyn ? hit[1] : hit[1].replace(/\bdf\b/g, name);
    const indent = v.slice(lineStart, pos);
    return { rest: code.split("\n").join("\n" + indent), extra: "" };
  }
  // "df_reset =" predicts the right side from the variable name and the DataFrame in the code.
  const NAME_HINTS = {
    reset: "reset_index()", indexed: 'set_index("column")', sorted: 'sort_values("column")', sort: 'sort_values("column")',
    clean: "dropna()", cleaned: "dropna()", dropped: "dropna()", filled: "fillna(0)", unique: "drop_duplicates()",
    dedup: "drop_duplicates()", grouped: 'groupby("column").mean()', group: 'groupby("column").mean()',
    copy: "copy()", renamed: 'rename(columns={"old": "new"})', pivot: 'pivot_table(index="column", values="value", aggfunc="mean")',
    melted: "melt()", head: "head()", tail: "tail()", desc: "describe()", summary: "describe()", corr: "corr()", t: "T"
  };
  function assignGhost(typed, v) {
    const m = typed.match(/^(\w+)\s*=\s*(\S*)$/);
    if (!m) return null;
    const base = dfVar(v), name = m[1];
    const parts = name.split("_");
    if (parts.length < 2 || !NAME_HINTS[parts[parts.length - 1]]) return null;
    if (!(name.startsWith(base + "_") || /\bpd\.|\bdf\b/.test(v))) return null;
    const expr = base + (parts[parts.length - 1] === "t" ? "." : ".") + NAME_HINTS[parts[parts.length - 1]];
    const rhs = m[2];
    if (!expr.startsWith(rhs) || expr === rhs) return null;
    const gap = /=\s$/.test(typed) || rhs ? "" : (/=$/.test(typed) ? " " : "");
    return { rest: gap + expr.slice(rhs.length), extra: "" };
  }
  function ghostFor(ta, sql) {
    if (sql || ta.selectionStart !== ta.selectionEnd) return null;
    const pos = ta.selectionStart, v = ta.value;
    const lineEnd = v.indexOf("\n", pos); if ((lineEnd < 0 ? v.length : lineEnd) !== pos) return null;
    const lineStart = v.lastIndexOf("\n", pos - 1) + 1, line = v.slice(lineStart, pos);
    const typed = line.trimStart();
    if (typed === "") return commentGhost(v, pos);
    if (typed.startsWith("#")) return commentTextGhost(typed);
    const ag = assignGhost(typed, v); if (ag) return ag;
    if (typed.length < 3) return null;
    const have = new Set(v.split("\n").map(l => l.trim()));
    const hits = SNIPPETS.filter(sn => sn.startsWith(typed) && sn.length > typed.length && !have.has(sn));
    if (!hits.length) return null;
    // A second suggestion on the next line: another import that is not in the code yet.
    const extra = /^(import|from)\b/.test(typed)
      ? SNIPPETS.filter(sn => /^(import|from)\b/.test(sn) && sn !== hits[0] && !have.has(sn))[0] : "";
    return { rest: hits[0].slice(typed.length), extra: extra || "" };
  }

  // Pixel position of the caret inside the textarea, using a hidden mirror element.
  function caretXY(ta) {
    const cs = getComputedStyle(ta), d = document.createElement("div");
    ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "tabSize", "paddingTop", "paddingLeft", "paddingRight", "paddingBottom", "borderLeftWidth", "borderTopWidth", "boxSizing"]
      .forEach(p => { d.style[p] = cs[p]; });
    d.style.cssText += ";position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:break-word;top:0;left:-9999px;width:" + ta.clientWidth + "px";
    d.textContent = ta.value.slice(0, ta.selectionStart);
    const s = document.createElement("span"); s.textContent = "​"; d.appendChild(s);
    document.body.appendChild(d);
    const r = { x: s.offsetLeft, y: s.offsetTop, h: parseFloat(cs.lineHeight) || 20 };
    d.remove();
    return r;
  }

  function attach(ta, opts) {
    opts = opts || {};
    const pop = document.createElement("div");
    pop.className = "ac-pop"; pop.hidden = true; pop.setAttribute("role", "listbox");
    document.body.appendChild(pop);
    let state = null, sel = 0, token = 0;
    const close = () => { pop.hidden = true; state = null; token++; };
    function accept(i) {
      if (!state) return;
      const w = state.items[i].n;
      ta.setRangeText(w, state.start, ta.selectionStart, "end");
      close();
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
    function paint() {
      pop.innerHTML = "";
      state.items.forEach((it, i) => {
        const b = document.createElement("div");
        b.className = "ac-item" + (i === sel ? " on" : "");
        b.setAttribute("role", "option");
        const w = it.n;
        b.innerHTML = "<b></b>"; b.firstChild.textContent = w.slice(0, state.word.length);
        b.append(w.slice(state.word.length));
        if (it.t) { const t = document.createElement("span"); t.className = "ac-type"; t.textContent = it.t; b.appendChild(t); }
        b.addEventListener("mousedown", e => { e.preventDefault(); accept(i); });
        pop.appendChild(b);
      });
      const on = pop.querySelector(".ac-item.on"); if (on) on.scrollIntoView({ block: "nearest" });
    }
    function show() {
      if (opts.enabled && !opts.enabled()) return close();
      if (ta.selectionStart !== ta.selectionEnd) return close();
      const sql = opts.isSql ? opts.isSql() : false;
      const c = candidates(ta, sql);
      if (c) { state = c; sel = 0; paint(); place(); } else close();
      if (sql || !opts.remote) return;
      // Real suggestions from the libraries (Jedi), like Colab. They replace the quick list when ready.
      const before = ta.value.slice(0, ta.selectionStart), tag = ++token, pos = ta.selectionStart;
      const hasDot = /\.\w*$/.test(before), word = (before.match(/[A-Za-z_]\w*$/) || [""])[0];
      if (!hasDot && !word) return;
      const lines = before.split("\n");
      opts.remote(ta.value, lines.length, lines[lines.length - 1].length).then(list => {
        if (tag !== token || ta.selectionStart !== pos || !list) return;
        // Do not offer the word that is already typed in full.
        list = list.filter(it => it.n !== word);
        // Names left over from an earlier run are not in this code: do not offer them.
        if (!hasDot) {
          const inCode = n => new RegExp("\\b" + n + "\\b").test(ta.value);
          list = list.filter(it => !["instance", "statement", "function", "class"].includes(it.t) || inCode(it.n) || PY_BUILTIN.includes(it.n) || PY_KW.includes(it.n));
        }
        if (!list.length) return close();
        state = { word, start: pos - word.length, items: list.slice(0, 60) };
        sel = 0; paint(); place();
      }).catch(() => {});
    }
    function place() {
      pop.hidden = false;
      const r = ta.getBoundingClientRect(), p = caretXY(ta);
      const x = r.left + p.x - ta.scrollLeft, y = r.top + p.y + p.h - ta.scrollTop;
      pop.style.left = Math.max(4, Math.min(x, window.innerWidth - 260)) + "px";
      pop.style.top = y + "px";
    }
    // Grey prediction text, drawn over the editor.
    const ghost = document.createElement("div");
    ghost.className = "ac-ghost"; ghost.setAttribute("aria-hidden", "true"); ghost.hidden = true;
    ta.parentNode.appendChild(ghost);
    let ghostRest = "", ghostAt = -1, chain = null;
    function hideGhost() { ghost.hidden = true; ghostRest = ""; }
    function showGhost() {
      if (opts.enabled && !opts.enabled()) return hideGhost();
      let g = null;
      const at = ta.selectionStart, nx = ta.value[at] || "\n";
      if (chain && ta.selectionStart === ta.selectionEnd && nx === "\n" && ta.value.slice(0, at) === chain.prefix) g = { rest: chain.rest, extra: "" };
      else { chain = null; g = ghostFor(ta, opts.isSql ? opts.isSql() : false); }
      if (!g) return hideGhost();
      const cs = getComputedStyle(ta), p = caretXY(ta);
      ghostRest = g.rest; ghostAt = ta.selectionStart;
      ghost.style.font = cs.font; ghost.style.lineHeight = cs.lineHeight; ghost.style.letterSpacing = cs.letterSpacing;
      ghost.innerHTML = "";
      const a = document.createElement("span"); a.className = "g1"; a.textContent = g.rest;
      a.style.left = (ta.offsetLeft + p.x - ta.scrollLeft) + "px"; a.style.top = (ta.offsetTop + p.y - ta.scrollTop) + "px";
      ghost.appendChild(a);
      if (g.extra) {
        const b = document.createElement("span"); b.className = "g2"; b.textContent = g.extra;
        b.style.left = (ta.offsetLeft + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth || 0)) + "px";
        b.style.top = (ta.offsetTop + p.y + p.h - ta.scrollTop) + "px";
        ghost.appendChild(b);
      }
      ghost.hidden = false;
    }
    ta.addEventListener("input", () => { showGhost(); if (ghostRest) { close(); return; } show(); });
    ta.addEventListener("blur", hideGhost);
    ta.addEventListener("blur", () => setTimeout(close, 120));
    ta.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    ta.addEventListener("keydown", e => {
      // The caret moved (arrows, Home, End) since the suggestion was made: drop it, so Enter/Tab act normally.
      const caret = ta.selectionStart, single = ta.selectionEnd === caret;
      if (ghostRest && (!single || caret !== ghostAt)) hideGhost();
      if (state && !pop.hidden && (!single || caret !== state.start + state.word.length)) close();
      if (ghostRest && e.key === "Tab" && !e.shiftKey) {
        e.preventDefault(); e.stopImmediatePropagation();
        ta.setRangeText(ghostRest, ta.selectionStart, ta.selectionStart, "end"); hideGhost();
        ta.dispatchEvent(new Event("input", { bubbles: true })); return;
      }
      if (ghostRest && e.key === "Escape") { hideGhost(); return; }
      // Ctrl + Right arrow: take the prediction one word at a time.
      if (ghostRest && e.key === "ArrowRight" && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        e.preventDefault(); e.stopImmediatePropagation();
        const chunk = (ghostRest.match(/^(\s*\w+|\s*[^\w\s]+|\s+)/) || [ghostRest])[0];
        const rest = ghostRest.slice(chunk.length);
        ta.setRangeText(chunk, ta.selectionStart, ta.selectionStart, "end");
        chain = rest ? { prefix: ta.value.slice(0, ta.selectionStart), rest } : null;
        ta.dispatchEvent(new Event("input", { bubbles: true })); return;
      }
      if (!state || pop.hidden) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); e.stopImmediatePropagation();
        sel = (sel + (e.key === "ArrowDown" ? 1 : state.items.length - 1)) % state.items.length; paint();
      } else if ((e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey) || e.key === "Tab") {
        e.preventDefault(); e.stopImmediatePropagation(); accept(sel);
      } else if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    }, true);
  }

  window.AUTOCOMPLETE = { attach };
})();
