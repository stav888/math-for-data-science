// Shared by the dump and build tools: loads the course and lists the unique questions of each lesson.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { console, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {} } };
ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="(js\/[^"?]+)/g)].map(m => m[1])
  .filter(s => /course\.js|content\/|guided\/|explanations|plain|paths|solution-steps\.js/.test(s) && !/sql-|py-course/.test(s));
vm.runInContext(srcs.map(s => fs.readFileSync(path.join(root, s), 'utf8')).join('\n;\n'), ctx);
exports.ctx = ctx;
exports.unique = m => m.lessons.map(l => {
  const seen = new Map();
  for (const s of ctx.GUIDED[l.id] || l.guided || []) if (s.ask) { const k = ctx.solKey(s); if (!seen.has(k)) seen.set(k, s); }
  return { id: l.id, items: [...seen] };
});
