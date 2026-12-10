const assert = require('node:assert/strict');
const {test} = require('node:test');
const vm = require('node:vm');
const html= require('node:fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
function load(clipboard) {
  const [,script]=/<script>([\s\S]*?)<\/script>/.exec(html);
  const dom=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(match=>[match[1],{
    value:'',textContent:'',hidden:false,events:{}, focus(){this.focused=true},select(){this.selected=true},
    addEventListener(type,callback){this.events[type]=callback;}
  }]));
  vm.runInNewContext(script,{document:{getElementById:id=>dom[id]},navigator:{clipboard}});
  return dom;
}
test('contoh: harga, pembaharuan dan jumlah tahun pertama, tanpa kebocoran kos',()=>{
 const d=load(); d.example.events.click();
 assert.equal(d.first.textContent,'RM1,490.00'); assert.equal(d.oneoff.textContent,'RM1,250.00');
 assert.equal(d.renew.textContent,'RM240.00'); assert.equal(d.profit.textContent,'RM250.00');
 assert.match(d.customer.value,/Laman web syarikat/);
 assert.doesNotMatch(d.customer.value,/RM250\.00|RM900\.00|margin|untung/i);
});
test('edit atau kosongkan borang membuang hasil lama',()=>{
 const d=load(); d.example.events.click(); d.quote.events.input(); assert.ok(d.result.hidden); assert.equal(d.customer.value,'');
 d.example.events.click(); d.quote.events.reset(); assert.equal(d.customer.value,'');
});
test('input margin tidak sah menyembunyikan hasil dan memaparkan ralat',()=>{
 const d=load(); d.example.events.click(); d.margin.value='100';
 d.quote.events.submit({preventDefault(){}}); assert.ok(d.result.hidden); assert.match(d.error.textContent,/100%/);
});
test('salin teks apabila API papan klip tersedia',async()=>{
 let text; const d=load({async writeText(t){text=t;}}); d.example.events.click();
 await d.copy.events.click(); assert.equal(text,d.customer.value); assert.match(d.status.textContent,/disalin/);
});
test('pilih teks jika papan klip disekat',async()=>{
 const d=load(); d.example.events.click(); await d.copy.events.click(); assert.ok(d.customer.focused&&d.customer.selected);
});
