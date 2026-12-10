const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8');
const marker = '/* INJECT_QUOTE_LOGIC */';
const template = read('page.html');
if(template.split(marker).length !== 2) throw new Error('Templat binaan tidak sah.');
fs.writeFileSync(path.join(__dirname,'index.html'),template.replace(marker,()=>read('quote.cjs')));
