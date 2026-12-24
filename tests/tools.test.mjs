// Run with: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { boltCircle, findFlange, flangeStandards } from '../src/data/flanges.ts';
import { findThread, insideOf, threadFamilies } from '../src/data/threads.ts';
import { readIp, waterCovers } from '../src/data/ip.ts';
import { bearingRows, decodeBearing, findBearing } from '../src/data/bearings.ts';
import { about, examples, often, onOrder, sparePlan, spareRow, timeline, verdict } from '../src/data/spares.ts';

const names = (r) => r.map((m) => `${(m.std ?? m.family).name} ${m.row[0]}`);

test('flange finder: Table D and E at DN100 differ by the number of holes', () => {
  assert.equal(names(findFlange({ holes: 8, pcd: 178 }))[0], 'Table E 100');
  assert.equal(names(findFlange({ holes: 4, pcd: 178, od: 215 }))[0], 'Table D 100');
});
test('flange finder: PN16 and Table E at DN100 are both listed, the better fit first', () => {
  const r = names(findFlange({ holes: 8, pcd: 180 }));
  assert.equal(r[0], 'PN16 100');
  assert.ok(r.includes('Table E 100'));
});
test('flange finder: Class 150 and bad input', () => {
  assert.equal(names(findFlange({ holes: 8, pcd: 190.5, od: 230 }))[0], 'Class 150 100');
  assert.equal(findFlange({ holes: 24, pcd: 100 }).length, 0);
  assert.equal(names(findFlange({ holes: 4, pcd: 145, od: 185 }))[0], 'PN16 65');
});
test('bolt circle from two neighbouring holes', () => {
  assert.ok(Math.abs(boltCircle(125.86, 4) - 178) < 0.05);
  assert.ok(Math.abs(boltCircle(68.12, 8) - 178) < 0.05);
});
test('flange tables: sizes rise, holes are a multiple of four and fit inside the flange', () => {
  for (const s of flangeStandards) {
    s.rows.forEach(([dn, od, pcd, n, h], i) => {
      assert.equal(n % 4, 0, `${s.name} DN${dn}`);
      assert.ok(pcd + h < od && pcd > dn, `${s.name} DN${dn}`);
      if (i) assert.ok(od >= s.rows[i - 1][1] && pcd > s.rows[i - 1][2], `${s.name} DN${dn}`);
    });
  }
});

test('thread finder: BSP and NPT', () => {
  assert.equal(names(findThread({ size: 20.8, tpi: 14 }))[0], 'BSP 1/2');
  assert.equal(names(findThread({ size: 21.3, tpi: 14 }))[0], 'NPT 1/2');
  assert.equal(names(findThread({ size: 13.1, tpi: 19 }))[0], 'BSP 1/4');
  assert.equal(names(findThread({ size: 18.6, inside: true, tpi: 14 }))[0], 'BSP 1/2');
});
test('thread finder: JIC and ORFS share a thread, metric by pitch', () => {
  const r = names(findThread({ size: 14.2, tpi: 18 }));
  assert.ok(r.includes('JIC -6') && r.includes('ORFS -4'));
  assert.equal(names(findThread({ size: 21.9, pitch: 1.5 }))[0], 'Metric M22 x 1.5');
});
test('BSP female diameters agree with the formula', () => {
  const bsp = threadFamilies.find((f) => f.id === 'bsp');
  for (const r of bsp.rows) assert.ok(Math.abs(insideOf(bsp, r) - Number(r[4])) < 0.07, r[0]);
});

const names2 = (s) => decodeBearing(s).lines.map((l) => l.name);
test('bearing decoder: common numbers', () => {
  assert.deepEqual(decodeBearing('6205-2RS1/C3').size, { d: 25, D: 52, B: 15 });
  assert.ok(names2('6205-2RS1/C3').includes('Rubber seal on both sides') && names2('6205-2RS1/C3').includes('Clearance C3'));
  assert.deepEqual(decodeBearing('6308 ZZ C3').size, { d: 40, D: 90, B: 23 });
  assert.deepEqual(decodeBearing('22220 EK/C3').size, { d: 100, D: 180, B: 46 });
  assert.ok(names2('22220 CCK/W33 C3').includes('Groove and three oil holes in the outer ring'));
  assert.deepEqual(decodeBearing('NU 2210 ECP').size, { d: 50, D: 90, B: 23 });
  assert.equal(decodeBearing('UCP205').size.d, 25);
  assert.equal(decodeBearing('608 2RS').size.d, 8);
  assert.equal(decodeBearing('6203').size.d, 17);
  assert.equal(decodeBearing('230/500 CA/W33').size.d, 500);
  assert.equal(decodeBearing('SKF 7310 BEP').type, 'Angular contact ball bearing');
  assert.equal(decodeBearing('30207').size.D, 72);
});
test('bearing decoder: nothing is guessed', () => {
  assert.deepEqual(decodeBearing('hello').lines, []);
  assert.deepEqual(decodeBearing('6205 XYZ9').unknown, ['XYZ9']);
  for (const s of ['6205-2RS1/C3', '6308 ZZ C3', '22220 EK/C3', '22220 CCK/W33 C3', 'NU 2210 ECP', '7310 BEP', '22318 E/VA405', '6316 M/C3VL0241', '6206 LLU C3', '6309 DDU CM', '22220CAKW33C3', '6316MC3', '22320 EMW33W800C4', '22216-E1-XL-K', '30207 J2/Q', '7310 BEGAP', '6204ZC3']) assert.deepEqual(decodeBearing(s).unknown, [], s);
});
test('bearing sizes rise with the bore', () => {
  bearingRows.forEach((r, i) => {
    const [, d, D0, B0, D2, B2, D3, B3, B22, B23] = r;
    assert.ok(d < D0 && D0 < D2 && D2 < D3 && B0 <= B2 && B2 < B3, String(d));
    if (B22) assert.ok(B22 > B2, String(d));
    if (B23) assert.ok(B23 > B3, String(d));
    if (i) for (const k of [2, 3, 4, 5, 6, 7]) assert.ok(r[k] >= bearingRows[i - 1][k], `${d} column ${k}`);
  });
});
test('bearing size search', () => {
  assert.deepEqual(findBearing(40, 80, 23)[0].numbers, ['22208', '2208', 'NU 2208']);
  assert.deepEqual(findBearing(24.9, 52.1, 15)[0].numbers, ['6205', '7205', 'NU 205']);
  assert.equal(findBearing(33, 80, 23).length, 0);
});
test('IP ratings: reading', () => {
  assert.deepEqual(readIp('ip 66'), { solid: 6, water: [6], extra: [], text: 'IP66' });
  assert.deepEqual(readIp('IP66/67').water, [6, 7]);
  assert.deepEqual(readIp('IP66/IP68').water, [6, 8]);
  assert.deepEqual(readIp('IPX7'), { solid: null, water: [7], extra: [], text: 'IPX7' });
  assert.deepEqual(readIp('IP20C').extra, ['C']);
  assert.deepEqual(readIp('IP69K').water, [9]);
  for (const bad of ['', 'IP', 'IP77', 'IP6', 'hello', 'IP6A']) assert.equal(readIp(bad), null, bad);
});
test('IP ratings: immersion does not include jets', () => {
  assert.equal(waterCovers([7], 6), false);
  assert.equal(waterCovers([7], 5), false);
  assert.equal(waterCovers([7], 4), true);
  assert.equal(waterCovers([6], 5), true);
  assert.equal(waterCovers([6], 7), false);
  assert.equal(waterCovers([6, 7], 6), true);
  assert.equal(waterCovers([8], 7), true);
  assert.equal(waterCovers([9], 6), false);
  assert.equal(waterCovers([null], 1), false);
});

test('critical spares: the shelf-empty chance agrees with the hand calculation', () => {
  const c = { installed: 4, years: 1.5, weeks: 6, days: 4, dayCost: 12000, price: 1400, holding: 0.2 };
  const m = onOrder(c);
  assert.ok(Math.abs(m - 0.3077) < 0.0001);
  assert.equal(spareRow(c, 0).empty, 1);
  assert.ok(Math.abs(spareRow(c, 1).empty - m / (1 + m)) < 1e-12);
  assert.ok(Math.abs(spareRow(c, 3).empty - (m ** 3 / 6) / (1 + m + m ** 2 / 2 + m ** 3 / 6)) < 1e-12);
});
test('critical spares: the shelf-empty chance agrees with a simulation of 400,000 failures', () => {
  let seed = 7;
  const random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const c = { installed: 10, years: 1, weeks: 8, days: 1, dayCost: 1, price: 1, holding: 0 };
  const keep = 3, lead = c.weeks / 52;
  let t = 0, empty = 0;
  let orders = [];
  for (let i = 0; i < 400000; i++) {
    t += -Math.log(random()) * (c.years / c.installed);
    orders = orders.filter((d) => d > t);
    if (orders.length >= keep) empty++; else orders.push(t + lead);
  }
  assert.ok(Math.abs(empty / 400000 - spareRow(c, keep).empty) < 0.004, `${empty / 400000} and ${spareRow(c, keep).empty}`);
});
test('critical spares: the plan has the lowest total of all numbers', () => {
  for (const { c, name } of examples) {
    const p = sparePlan(c);
    for (let s = 0; s < 40; s++) assert.ok(spareRow(c, s).total > p.best.total - 1, `${name} ${s}`);
    assert.ok(p.rows.includes(p.best) && p.rows.length <= 7, name);
    for (const a of timeline(c).at) assert.ok(a.x >= 0 && a.x + a.w < 1.0001, name);
  }
  assert.equal(sparePlan({ installed: 1, years: 5, weeks: 1, days: 1, dayCost: 100, price: 900, holding: 0.2 }).best.keep, 0);
});
test('critical spares: the text fits the numbers', () => {
  assert.match(verdict(examples[0].c).text, /With 3 the cost is about/);
  assert.match(verdict({ installed: 300, years: 3, weeks: 26, days: 1, dayCost: 100, price: 900, holding: 0.2 }).text, /saves little/);
  assert.doesNotMatch(verdict(examples[1].c).text, /fair choice/);
});
test('critical spares: numbers in words', () => {
  assert.deepEqual([about(0), about(0.3), about(7), about(1234), about(268000)], ['0', 'under 1', '7', '1,200', '270,000']);
  assert.deepEqual([often(2.667), often(2), often(1), often(0.125), often(0.001)], ['2.7 times a year', 'twice a year', 'once a year', 'once in 8 years', 'once in 200+ years']);
});

test('first quote lists: every industry has four parts, and every part has a real product family', async () => {
  const { sendLines } = await import('../src/data/send-lists.ts');
  const { industries } = await import('../src/data/industries.ts');
  const { categories } = await import('../src/data/products.ts');
  const slugs = new Set(categories.map((c) => c.slug));
  for (const i of industries) {
    const lines = sendLines(i.slug);
    assert.equal(lines.length, 4, i.slug);
    for (const l of lines) assert.ok(slugs.has(l.category), `${i.slug}: ${l.category}`);
  }
});
