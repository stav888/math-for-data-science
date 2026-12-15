// Site-wide search: topics and lessons of both categories, matching titles, summaries, tags and lesson text.
(function () {
  const input = document.getElementById("gsearch"), box = document.getElementById("gresults");
  if (!input || !box || !window.COURSE) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let index = null, items = [], active = -1;

  function build() {
    index = [];
    COURSE.modules.forEach(m => {
      const cat = m.track === "python" ? "Python" : m.track === "sql" ? "SQL" : "Math";
      index.push({ kind: "Topic", cat, title: m.title, href: "#/m/" + m.id, text: m.desc || "", tags: "", mod: "" });
      (m.lessons || []).forEach(l => {
        const body = String(l.body || "").replace(/<[^>]*>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/[$\{}]/g, "").replace(/\s+/g, " ");
        index.push({ kind: "Lesson", cat, title: l.title, href: "#/l/" + l.id, text: (l.summary || "").replace(/<[^>]*>/g, ""), tags: (l.tags || []).join(" "), mod: m.title, body });
      });
    });
    index.forEach(x => { x.t = x.title.toLowerCase(); x.s = x.text.toLowerCase(); x.g = x.tags.toLowerCase(); x.m = (x.mod || "").toLowerCase(); x.b = (x.body || "").toLowerCase(); });
  }

  function search(q) {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const out = [];
    index.forEach(x => {
      let score = 0;
      for (const t of terms) {
        const sc = (x.t.includes(t) ? (x.t.startsWith(t) ? 12 : 10) : 0) + (x.g.includes(t) ? 5 : 0) + (x.s.includes(t) ? 4 : 0) + (x.m.includes(t) ? 3 : 0) + (x.b.includes(t) ? 1 : 0);
        if (!sc) return;
        score += sc;
      }
      if (x.kind === "Topic") score += 2;
      out.push({ x, score });
    });
    return out.sort((a, b) => b.score - a.score).slice(0, 12).map(o => o.x);
  }

  const mark = (s, terms) => {
    let h = esc(s);
    terms.forEach(t => { if (t) h = h.replace(new RegExp("(" + esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"); });
    return h;
  };
  function snippet(x, terms) {
    if (terms.some(t => x.t.includes(t) || x.s.includes(t))) return x.text;
    const i = x.b ? x.b.indexOf(terms[0]) : -1;
    if (i < 0) return x.text;
    const from = Math.max(0, i - 40);
    return (from ? "… " : "") + x.body.slice(from, from + 120) + " …";
  }

  function render() {
    const q = input.value.trim();
    if (!q) { close(); return; }
    if (!index) build();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    items = search(q); active = items.length ? 0 : -1;
    box.innerHTML = items.length ? items.map((x, i) => `<a role="option" id="gr${i}" class="gr${i === 0 ? " on" : ""}" aria-selected="${i === 0}" href="${x.href}">
        <span class="gr-badge ${x.cat === "Python" ? "py" : x.cat === "SQL" ? "sql" : "mt"}">${x.cat}</span>
        <span class="gr-main"><b>${mark(x.title, terms)}</b>${x.mod ? `<i> in ${esc(x.mod)}</i>` : ""}<small>${mark(snippet(x, terms), terms)}</small></span>
        <span class="gr-kind">${x.kind}</span></a>`).join("")
      : `<p class="gr-none">No results for "${esc(q)}". Try a shorter word.</p>`;
    box.hidden = false; input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-activedescendant", items.length ? "gr0" : "");
  }
  function close() { box.hidden = true; box.innerHTML = ""; items = []; active = -1; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); }
  function move(d) {
    if (!items.length) return;
    active = (active + d + items.length) % items.length;
    box.querySelectorAll("a").forEach((a, i) => { a.classList.toggle("on", i === active); a.setAttribute("aria-selected", i === active ? "true" : "false"); });
    input.setAttribute("aria-activedescendant", "gr" + active);
    box.querySelectorAll("a")[active].scrollIntoView({ block: "nearest" });
  }
  function go() {
    if (active < 0 || !items[active]) return;
    location.hash = items[active].href.slice(1);
    input.value = ""; close(); input.blur();
  }

  input.addEventListener("input", render);
  input.addEventListener("focus", () => { if (input.value.trim()) render(); });
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") { e.preventDefault(); go(); }
    else if (e.key === "Escape") { input.value = ""; close(); input.blur(); }
  });
  box.addEventListener("click", e => { if (e.target.closest("a")) { input.value = ""; close(); } });
  document.addEventListener("click", e => { if (!e.target.closest(".gsearch")) close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); input.focus(); }
  });
})();
