// node tools/dump_steps.js <module id> [first lesson] [last lesson]
const { ctx, unique } = require('./steps_lib');
const [id, from = 1, to = 99] = process.argv.slice(2);
const plain = x => String(x).replace(/<p><b>Practice again \d+\.<\/b><\/p>/g, '').replace(/<\/(p|li|pre)>/g, ' ').replace(/<\/?[a-z][^>]*>/gi, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\n+/g, ' ⏎ ');
unique(ctx.COURSE.modules.find(m => m.id === id)).slice(from - 1, to).forEach(l => {
  l.items.forEach(([, s], i) => {
    const a = s.ask;
    console.log(`@${l.id} ${i} | ${plain(s.t)} || Q: ${plain(a.q)}${a.options ? ' ' + a.options.map((o, k) => (k === a.answer ? '*' : '') + plain(o)).join(' ; ') : ' = ' + (a.answer ?? a.tokens)}${a.template ? ' TPL: ' + plain(a.template) : ''} || ${plain(a.why || '')}`);
  });
});
