// Print every Python code block in the lesson content as JSON: {lessonId: [code, ...]}
const path = require("path");
const root = path.join(__dirname, "..");
global.window = global;
require(path.join(root, "js/course.js"));
for (const f of ["foundations", "python", "python-core", "python-data", "python-algo", "python-modules", "linear-algebra", "probability", "statistics", "calculus"]) require(path.join(root, "js/content", f + ".js"));
const unesc = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const out = {};
for (const m of window.COURSE.modules) for (const l of m.lessons) {
  const html = Object.values(l).filter(v => typeof v === "string").join("\n");
  const blocks = [...html.matchAll(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)].map(x => unesc(x[1]));
  if (blocks.length) out[l.id] = blocks;
}
process.stdout.write(JSON.stringify(out));
