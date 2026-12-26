import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spareQuote, quoteCsv } from '../src/data/spares-quote.ts';

const parts = Array.from({ length: 51 }, (_, n) => ({ part: 'Filter ' + n, keep: n + 1 }));

test('50 parts fit the form with their names and quantities in order', () => {
  const rows = parts.slice(0, 50);
  const params = new URL(spareQuote(rows).href, 'https://example.org').searchParams;
  assert.equal(params.get('category'), 'mixed');
  assert.deepEqual(params.getAll('line'), rows.map(item => item.part));
  assert.deepEqual(params.getAll('qty'), rows.map(item => String(item.keep)));
});

test('51 parts use the quote file without dropping the last part', () => {
  assert.equal(spareQuote(parts).href, null);
  const rows = quoteCsv(parts).split('\r\n');
  assert.equal(rows.length, 52);
  assert.equal(rows.at(-1), '"Filter 50","51"');
});

test('long encoded lists also use a file', () => {
  const long = parts.slice(0, 30).map(item => ({ ...item, part: 'ø'.repeat(100) + item.part }));
  assert.equal(spareQuote(long).href, null);
  assert.ok(quoteCsv(long).includes(long.at(-1).part));
});

test('the quote has only parts and quantities and protects spreadsheet cells', () => {
  const items = [{ part: '=A1,"A"', keep: 4, c: { price: 1250, dayCost: 4000 } }];
  assert.equal(quoteCsv(items), '\ufeff"Part","Quantity"\r\n"\'=A1,""A""","4"');
});

test('disclose zero stock exclusions or one of each when all are zero', () => {
  const zero = { part: 'Motor', keep: 0 };
  assert.equal(spareQuote([zero, ...parts]).omitted, 1);
  assert.ok(!quoteCsv([zero, ...parts]).includes('Motor'));
  assert.equal(spareQuote([zero]).priceOneEach, true);
  assert.deepEqual(spareQuote([zero]).lines, [{ part: 'Motor', quantity: 1 }]);
});
