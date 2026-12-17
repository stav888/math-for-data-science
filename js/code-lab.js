// A live picture beside a lesson's code cell. It runs the code as written (in Pyodide),
// records every new value of the grid V, and draws it. Editing the code redraws it.
(function () {
  const TRACER = `
import sys, io, json, contextlib
import numpy as np

def _lab_run(code):
    ns = {"__name__": "__main__"}
    swaps, changes = [], []
    last = {"obj": None, "bytes": None, "steps": 0}

    def grab(frame):
        v = frame.f_locals.get("V", frame.f_globals.get("V"))
        if not (isinstance(v, np.ndarray) and v.ndim == 2 and v.dtype.kind in "biuf" and 0 < v.size <= 64):
            return
        key = (v.shape, v.tobytes())
        if v is not last["obj"] and len(swaps) <= 2000:
            swaps.append(v.astype(float))
        if key != last["bytes"] and len(changes) <= 2000:
            changes.append(v.astype(float))
        last["obj"], last["bytes"] = v, key

    def trace(frame, event, arg):
        if frame.f_code.co_filename != "<lab>":
            return None
        if event in ("line", "return"):
            last["steps"] += 1
            if last["steps"] > 600000:
                raise RuntimeError("Too many steps. Is there an endless loop?")
            grab(frame)
        return trace

    out = io.StringIO()
    error = None
    with contextlib.redirect_stdout(out):
        try:
            program = compile(code, "<lab>", "exec")
            sys.settrace(trace)
            exec(program, ns)
        except BaseException as e:
            line = getattr(e, "lineno", None)
            tb = e.__traceback__
            while tb:
                if tb.tb_frame.f_code.co_filename == "<lab>":
                    line = tb.tb_lineno
                tb = tb.tb_next
            error = type(e).__name__ + (f" on line {line}" if line else "") + f": {getattr(e, 'msg', e)}"
        finally:
            sys.settrace(None)

    frames = swaps if len(swaps) > 1 else changes
    if error or not frames:
        return json.dumps({"error": error or "No grid found. Keep the values in a 2D NumPy array called V."})
    shape = frames[-1].shape
    frames = [f for f in frames if f.shape == shape]
    rows, cols = shape
    inside = lambda p: 0 <= p[0] < rows and 0 <= p[1] < cols

    exits = []
    e = ns.get("EXIT")
    try:
        items = [e] if isinstance(e, tuple) and np.isscalar(e[0]) else list(e or [])
        exits = [[int(a), int(b)] for a, b in items if inside((a, b))]
    except Exception:
        pass

    next_to = None
    try:
        move, moves = ns["move"], ns["MOVES"]
        next_to = {}
        for r in range(rows):
            for c in range(cols):
                found = []
                for m in moves:
                    p = move(r, c, *m)
                    if inside(p):
                        found.append([int(m[0]), int(m[1]), int(p[0]), int(p[1])])
                next_to[f"{r},{c}"] = found
    except Exception:
        next_to = None

    clean = lambda f: [[round(float(x), 4) if np.isfinite(x) else None for x in row] for row in f]
    return json.dumps({"frames": [clean(f) for f in frames], "exits": exits, "next": next_to, "printed": out.getvalue()[:600]})
`;

  const ARROWS = { "-1,0": "↑ up", "1,0": "↓ down", "0,-1": "← left", "0,1": "→ right" };
  const show = v => v === null ? "∞" : (Math.round(v * 10) / 10).toFixed(1);
  const fine = v => v === null ? "∞" : String(Math.round(v * 1000) / 1000);

  function mount(cell) {
    const ta = cell.querySelector("textarea");
    const lab = document.createElement("div");
    lab.className = "vlab";
    const panel = document.createElement("section");
    panel.className = "vlab-panel";
    panel.setAttribute("aria-label", "Live picture of the code");
    panel.innerHTML = `
      <h3>Watch V change</h3>
      <p class="vlab-status" role="status">Loading Python in your browser (first time only, a few seconds)...</p>
      <div class="vlab-body" hidden>
        <p class="vlab-sweep">Sweep <b data-n>0</b> <span data-of></span></p>
        <input type="range" min="0" value="0" aria-label="Sweep number">
        <div class="vlab-buttons">
          <button type="button" data-play>▶ Play</button><button type="button" data-step="1">+1 sweep</button>
          <button type="button" data-step="-1">−1</button><button type="button" data-reset-sweep>Reset</button>
        </div>
        <div class="vlab-grid"></div>
        <div class="vlab-detail"></div>
        <details class="vlab-more"><summary>How much the values still move</summary>
        <p class="vlab-note">Largest change in one sweep (log scale). Near 0 means the values have settled.</p>
        <div class="vlab-bars"></div></details>
      </div>`;
    cell.replaceWith(lab);
    lab.append(cell, panel);

    const $ = q => panel.querySelector(q);
    const status = $(".vlab-status"), body = $(".vlab-body"), slider = $("input"), grid = $(".vlab-grid");
    let data = null, at = 0, pick = [0, 0], timer = 0, wait = 0, py = null, ran = null;

    const stop = () => { clearInterval(timer); timer = 0; $("[data-play]").textContent = "▶ Play"; };
    const change = i => i < 1 ? 0 : Math.max(...data.frames[i].flatMap((row, r) => row.map((v, c) => Math.abs(v - data.frames[i - 1][r][c]) || 0)));
    const isExit = (r, c) => data.exits.some(e => e[0] === r && e[1] === c);

    function draw() {
      const f = data.frames[at], rows = f.length, cols = f[0].length;
      const low = Math.min(0, ...data.frames[data.frames.length - 1].flat().filter(v => v !== null));
      const high = Math.max(0, ...data.frames[data.frames.length - 1].flat().filter(v => v !== null));
      const span = Math.max(Math.abs(low), Math.abs(high)) || 1;
      if (pick[0] >= rows || pick[1] >= cols) pick = [0, 0];
      $("[data-n]").textContent = at;
      $("[data-of]").textContent = "of " + (data.frames.length - 1) + (at === 0 ? " · start" : "");
      slider.value = at;
      grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      grid.innerHTML = f.map((row, r) => row.map((v, c) => {
        const exit = isExit(r, c), share = Math.min(1, Math.abs(v || 0) / span);
        const tint = exit ? "" : ` style="--share:${Math.round(share * 55)}%;--hue:${v > 0 ? "#22b8a6" : "#f56565"}"`;
        return `<button type="button" class="vlab-cell${exit ? " exit" : ""}${pick[0] === r && pick[1] === c ? " on" : ""}" data-r="${r}" data-c="${c}"${tint} aria-label="Square ${r},${c}: ${exit ? "exit, " : ""}${show(v)}">
          <small>(${r},${c})${exit ? " exit" : ""}</small><b>${show(v)}</b></button>`;
      }).join("")).join("");
      detail();
      panel.querySelectorAll(".vlab-bar").forEach(b => b.classList.toggle("on", +b.dataset.i === at));
    }

    function detail() {
      const [r, c] = pick, box = $(".vlab-detail"), now = data.frames[at][r][c];
      const title = `<h4>Square (${r},${c})</h4>`;
      if (isExit(r, c)) { box.innerHTML = title + `<p>This is the exit. The code skips it, so it stays ${fine(now)}.</p>`; return; }
      if (at === 0) { box.innerHTML = title + `<p>Before the first sweep it is ${fine(now)}. Press <b>+1 sweep</b>.</p>`; return; }
      const before = data.frames[at - 1], next = data.next && data.next[r + "," + c];
      box.innerHTML = title + (next ? `<p>Values it looked at (from sweep ${at - 1}):</p><ul>${next.map(([dr, dc, a, b]) =>
        `<li><span>${ARROWS[dr + "," + dc] || `(${dr},${dc})`}</span> V(${a},${b}) = ${fine(before[a][b])}</li>`).join("")}</ul>` : "") +
        `<p>Your code turned them into <b>${fine(now)}</b> (was ${fine(before[r][c])}).</p>`;
    }

    function bars() {
      const last = data.frames.length - 1;
      const marks = [...new Set([1, 2, 3, 4, 5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 500, 1000, last])].filter(i => i >= 1 && i <= last);
      const values = marks.map(change);
      const top = Math.log10(Math.max(1, ...values)), bottom = -4;
      $(".vlab-bars").innerHTML = marks.map((i, k) => {
        const w = values[k] > 0 ? Math.max(1, Math.min(100, (Math.log10(values[k]) - bottom) / (top - bottom) * 100)) : 0;
        const label = values[k] === 0 ? "0" : values[k] < 0.001 ? values[k].toExponential(0) : values[k].toFixed(3);
        return `<button type="button" class="vlab-bar" data-i="${i}" aria-label="Sweep ${i}: change ${label}"><span>${i}</span><i><b style="width:${w}%"></b></i><em>${label}</em></button>`;
      }).join("");
    }

    async function run() {
      const code = ta.value;
      if (code === ran) return;
      try {
        if (!py) {
          py = await window.NOTEBOOK.loadPython();
          await py.loadPackage("numpy");
          py.runPython(TRACER);
        }
        await window.NOTEBOOK.loadImports(py, code, () => {});
      } catch (e) { status.hidden = false; status.className = "vlab-status err"; status.textContent = "Python could not load: " + e.message; return; }
      if (!document.body.contains(panel) || code !== ta.value) return;
      const fn = py.globals.get("_lab_run");
      const result = JSON.parse(fn(code));
      fn.destroy();
      ran = code;
      stop();
      if (result.error) {
        status.hidden = false; status.className = "vlab-status err";
        status.textContent = result.error + (data ? " The picture shows the last version that worked." : "");
        return;
      }
      const first = !data;
      data = result;
      at = first ? 0 : data.frames.length - 1;
      slider.max = data.frames.length - 1;
      status.hidden = true;
      body.hidden = false;
      bars();
      draw();
    }

    const later = () => { clearTimeout(wait); wait = setTimeout(run, 800); };
    ta.addEventListener("input", later);
    cell.addEventListener("click", e => { if (e.target.closest("[data-reset]")) later(); });
    slider.addEventListener("input", () => { stop(); at = +slider.value; draw(); });
    panel.addEventListener("click", e => {
      if (!data) return;
      const square = e.target.closest(".vlab-cell"), bar = e.target.closest(".vlab-bar"), step = e.target.closest("[data-step]");
      const last = data.frames.length - 1;
      if (square) pick = [+square.dataset.r, +square.dataset.c];
      else if (bar) { stop(); at = +bar.dataset.i; }
      else if (step) { stop(); at = Math.max(0, Math.min(last, at + +step.dataset.step)); }
      else if (e.target.closest("[data-reset-sweep]")) { stop(); at = 0; }
      else if (e.target.closest("[data-play]")) {
        if (timer) { stop(); return; }
        if (at >= last) at = 0;
        $("[data-play]").textContent = "❚❚ Pause";
        timer = setInterval(() => {
          if (!document.body.contains(panel) || at >= last) { stop(); return; }
          at = Math.min(last, at + Math.max(1, Math.round(last / 60)));
          draw();
        }, 250);
      } else return;
      draw();
    });
    run();
  }

  // lesson id -> which code cell of the lesson gets the picture
  const LABS = { "rl-values": 0 };
  window.CODE_LAB = {
    attach(id, root) {
      if (!(id in LABS) || !root) return;
      const cell = root.querySelectorAll(".lesson-cell")[LABS[id]];
      if (cell) mount(cell);
    },
  };
})();
