// Run: node tests/core.test.js
// Uses synthetic data only: no real meter data in this repository.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.split('<script id="core">')[1].split('</script>')[0];
const mod = { exports: {} };
new Function('module', src)(mod);
const CORE = mod.exports;

const p = n => String(n).padStart(2, '0');
const head = 'Van (datum);Van (tijdstip);Tot (datum);Tot (tijdstip);EAN-code;Meter;Metertype;Register;Volume;Eenheid;Validatiestatus;Omschrijving';
const rows = [head];
for (let d = 20; d <= 31; d++) {
  for (let i = 0; i < 96; i++) {
    const h = Math.floor(i / 4), m = (i % 4) * 15, night = h < 7 || h >= 22;
    let v = 0.08;
    if (d % 3 === 0 && h >= 1 && h < 5) v = 2.7; // 10.8 kW for 4 h on days 21, 24, 27, 30
    const ds = `${p(d)}-10-2026`;
    rows.push(`${ds};${p(h)}:${p(m)}:00;${ds};x;="541400000000000000";M;Digitale meter;Afname ${night ? 'Nacht' : 'Dag'};${v.toFixed(3).replace('.', ',')};kWh;Uitgelezen;`);
    rows.push(`${ds};${p(h)}:${p(m)}:00;${ds};x;="541400000000000000";M;Digitale meter;Injectie ${night ? 'Nacht' : 'Dag'};0,000;kWh;Uitgelezen;`);
  }
}
// a day that is not read out yet (empty volume) must be skipped
rows.push('01-11-2026;00:00:00;01-11-2026;00:15:00;="541400000000000000";M;Digitale meter;Afname Nacht;;kWh;Geen verbruik;');

const days = CORE.parse('﻿' + rows.join('\r\n'));
assert.strictEqual(Object.keys(days).length, 12, '12 days parsed');
assert.strictEqual(CORE.ean, '541400000000000000', 'EAN read');

const r = CORE.analyse(days, 3, 0.5);
assert.strictEqual(r.ses.length, 4, '4 sessions');
assert.ok(Math.abs(r.base - 0.32) < 1e-9, 'baseline 0.32 kW');
const net = r.ses.reduce((a, s) => a + s.net, 0);
assert.ok(Math.abs(net - 167.68) < 1e-6, 'net kWh ' + net);
assert.strictEqual(CORE.qk('2026-11-05'), '2026-Q4');

assert.throws(() => CORE.parse('a;b;c\n1;2;3'), /Fluvius/);
console.log('ok: 4 sessies, ' + net.toFixed(2) + ' kWh netto');
