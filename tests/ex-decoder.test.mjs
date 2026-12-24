import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decode, compare } from '../src/scripts/ex-decoder.ts';

test('reads a current gas marking', () => {
  const r = decode('Ex db eb IIC T4 Gb');
  assert.deepEqual(r.lines.map((l) => l.code), ['Ex', 'db', 'eb', 'IIC', 'T4', 'Gb']);
  assert.equal(r.zones, 'Zone 1 and Zone 2');
  assert.equal(r.assumed, false);
  assert.deepEqual(r.unknown, []);
});

test('reads ATEX category, dust temperature, IP code and certificate', () => {
  const r = decode('II 2 D Ex tb IIIC T85°C Db IP66 IECEx XXX 24.0001X');
  const codes = r.lines.map((l) => l.code);
  for (const c of ['II 2 D', 'Ex', 'tb', 'IIIC', 'T85 °C', 'Db', 'IP66']) assert.ok(codes.includes(c), c);
  assert.ok(r.lines.some((l) => l.name === 'Certificate number' && /special conditions/i.test(l.text)));
  assert.equal(r.level, 'Db');
});

test('uses the lowest type when the level is missing', () => {
  assert.equal(decode('Ex d IIB T3').level, 'Gb');
  assert.equal(decode('Ex d nA IIC T4').level, 'Gc');
  assert.equal(decode('Ex d IIB T3').assumed, true);
});

test('accepts capitals', () => {
  const r = decode('EX DB EB IIC T4 GB');
  assert.deepEqual(r.lines.map((l) => l.code), ['EX', 'db', 'eb', 'IIC', 'T4', 'Gb']);
  assert.equal(r.level, 'Gb');
});

test('compares with an area', () => {
  const r = decode('Ex db IIB T3 Gb');
  assert.deepEqual(compare(r, { zone: '1', group: 'IIA', temp: 'T3' }).map((c) => c.ok), [true, true, true]);
  assert.deepEqual(compare(r, { zone: '0', group: 'IIC', temp: 'T4' }).map((c) => c.ok), [false, false, false]);
  assert.equal(compare(decode('Ex h'), { zone: '1', group: '', temp: '' })[0].ok, null);
});

test('reports text it does not know', () => {
  assert.deepEqual(decode('Ex db IIC T6 Gb Zebra').unknown, ['Zebra']);
});
