// Plain-English help for the Python errors beginners meet most.
// Used by the Lab (js/lab.js) and the in-browser notebooks (js/notebook.js).
// The same text lives in the notebooks' setup cell (tools/build_notebooks.py) for Jupyter and Colab.
window.ERR_HELP = (function () {
  "use strict";
  const H = {
    SyntaxError: ["Python cannot read this line, so none of the code ran.", "Look for a missing colon (:), a bracket or quote that is not closed, or = where you meant ==. The real mistake is often on the line above."],
    IndentationError: ["The spaces at the start of this line do not match the block around it.", "After a line ending in a colon, indent the next lines. Lines in the same block start at the same place. Do not mix tabs and spaces."],
    NameError: ["Python does not know this name.", "Check the spelling and capital letters, that the variable is created above this line (in a notebook: in a cell you already ran), that text is inside quotes, and that you imported the library."],
    TypeError: ["This operation does not work on this type of value, or the function got the wrong number of arguments.", "Are you adding text to a number? Is one of the values still None? How many arguments does the function take?"],
    AttributeError: ["This value has no method or attribute with that name.", "Check the spelling of the method and the type of the value, for example print(type(x)). If the type is NoneType, the variable is still None."],
    KeyError: ["There is no key or column with this name.", "Check the exact spelling and capital letters. Print df.columns or d.keys() to see what exists."],
    IndexError: ["You asked for a position that does not exist in the list or array.", "Positions start at 0 and the last one is len(x) - 1. Is the list empty?"],
    ValueError: ["The type is right, but this value cannot be used here.", "Read the message: for example int('3.5') fails, or two arrays have different lengths."],
    ZeroDivisionError: ["You divided by zero.", "Which variable is 0 on this line, and why?"],
    ModuleNotFoundError: ["This library is not available here, or its name is misspelled.", "Use only the libraries the exercise imports, such as numpy, pandas and scipy."]
  };
  H.TabError = H.IndentationError;
  H.ImportError = H.ModuleNotFoundError;
  const fallback = ["The code stopped because of an error.", "Read the last line of the error message and the line it points to."];
  const get = type => H[type] || fallback;
  // Find the error type in a Python traceback text, e.g. "NameError: name 'x' is not defined".
  const typeOf = text => { const m = String(text).match(/(?:^|\n)\s*(\w+(?:Error|Exception))\b[^\n]*\s*$/); return m ? m[1] : null; };
  const asText = type => { const h = get(type); return `What it means: ${h[0]}\nWhat to check: ${h[1]}`; };
  return { get, typeOf, asText, TABLE: H };
})();
