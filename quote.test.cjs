const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculateQuote: q } = require('./quote.cjs');
test('tiada input',()=>assert.deepEqual(q(),{cost:0,project:0,annual:0,firstYear:0,profit:0}));
test('margin kasar, bukan markup',()=>assert.equal(q({work:'900',extra:'100',margin:'20'}).project,125000));
test('domain, hosting dan servis tidak dikenakan margin',()=>assert.deepEqual(q({work:'1000',margin:'20',domain:'60',hosting:'180',support:'120'}),{cost:100000,project:125000,annual:36000,firstYear:161000,profit:25000}));
test('pembundaran naik ke sen',()=>assert.equal(q({work:'10.00',margin:'30'}).project,1429));
test('kos dalam sen kekal tepat',()=>assert.equal(q({work:'0.10',extra:'0.20'}).cost,30));
test('koma perpuluhan dan ruang dibenarkan',()=>assert.equal(q({work:' 42,5 '}).project,4250));
test('margin sifar: harga ikut kos',()=>assert.equal(q({work:'950.34',extra:'0.03',margin:'0'}).project,95037));
test('margin maksimum 99.99 tanpa ralat apung',()=>assert.equal(q({work:'1',margin:'99.99'}).project,1000000));
test('kos maksimum disokong',()=>assert.equal(q({work:'1000000'}).cost,100000000));
for (const [name, input] of [
['margin 100%', {margin:'100'}],['kos negatif',{work:'-1'}],['wang melebihi had',{domain:'1000001'}],
['pecahan melebihi sen',{hosting:'10.005'}],['nombor eksponen',{support:'1e4'}],['pemisah ribu',{extra:'1,250.00'}]
]) test('tolak '+name,()=>assert.throws(()=>q(input)));
