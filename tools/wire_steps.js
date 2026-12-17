const fs=require('fs');let s=fs.readFileSync('index.html','utf8');const e=s.includes('\r\n')?'\r\n':'\n';
const have=n=>s.includes(`js/steps/${n}.js`);
const add=process.argv.slice(2).filter(n=>!have(n));
const all=[...s.matchAll(/<script src="js\/steps\/[\w-]+\.js\?v=\d+"><\/script>/g)];const last=all[all.length-1];
const at=last.index+last[0].length;
s=s.slice(0,at)+add.map(n=>e+`<script src="js/steps/${n}.js?v=1"></script>`).join('')+s.slice(at);
fs.writeFileSync('index.html',s)
