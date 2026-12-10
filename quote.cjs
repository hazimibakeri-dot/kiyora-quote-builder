'use strict';
(function (root) {
  function hundredths(raw, name, max) {
    const input = String(raw ?? '').trim();
    if (input === '') return 0;
    if (!/^\d{1,7}(?:[.,]\d{1,2})?$/.test(input)) throw new Error(name + ': masukkan nombor positif dengan maksimum dua tempat perpuluhan, tanpa pemisah ribu.');
    const [whole, fraction = ''] = input.replace(',', '.').split('.');
    const value = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
    if (value > max) throw new Error(name + ': nilai melebihi had.');
    return value;
  }
  function calculateQuote({ work, extra, domain, hosting, support, margin } = {}) {
    const amount = (x, name) => hundredths(x, name, 100000000);
    const cost = amount(work, 'Kos kerja') + amount(extra, 'Kos sekali bayar lain');
    const marginBp = hundredths(margin, 'Margin kasar (mestilah kurang daripada 100%)', 9999);
    const denominator = 10000n - BigInt(marginBp);
    const project = Number((BigInt(cost) * 10000n + denominator - 1n) / denominator);
    const annual = amount(domain, 'Domain') + amount(hosting, 'Hosting') + amount(support, 'Penyelenggaraan');
    return { cost, project, annual, firstYear: project + annual, profit: project - cost };
  }
  if (typeof module === 'object' && module.exports) module.exports = { calculateQuote };
  else root.calculateQuote = calculateQuote;
})(globalThis);
