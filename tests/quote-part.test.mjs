import test from 'node:test';
import assert from 'node:assert/strict';
import { makerLookup, quotePart } from '../src/utils/quote-part.ts';
import { pastedParts } from '../src/utils/pasted-parts.ts';

const makers = ['Schneider Electric', 'Danfoss', 'ebm-papst', 'Endress+Hauser', 'Carrier'];
const lookup = (part, extra = {}) => quotePart(new URLSearchParams({ part, ...extra }), makers);

test('split known makers from a single part code without changing the suffix', () => {
  for (const maker of makers) {
    const input = '  ' + maker.toUpperCase().replace(' ', '   ') + '  Xy-009/B+1  ';
    assert.deepEqual(lookup(input), { maker, part: 'Xy-009/B+1' });
  }
});

test('leave an unknown maker, a code alone or a description intact', () => {
  for (const part of ['Other X9', 'Danfoss-X9', 'DanfossPro X9', 'Danfoss', 'X9', 'Carrier fan motor', 'Carrier 2 fans', 'Danfoss AX 25', '']) {
    assert.deepEqual(lookup(part), { maker: '', part });
  }
});

test('respect explicit maker, application and multi-item data', () => {
  const part = 'Danfoss X9';
  assert.deepEqual(lookup(part, { make: 'Other' }), { maker: 'Other', part });
  assert.deepEqual(lookup(part, { category: 'compressors' }), { maker: '', part });
  assert.deepEqual(lookup(part, { line: 'Fan' }), { maker: '', part });
  assert.deepEqual(lookup('X9', { make: 'Other', request: 'obsolete' }), { maker: 'Other', part: 'X9' });
});

test('catalogue and quick quotes recognise the same maker variants without altering codes', () => {
  const names = [...makers, 'Dräger'];
  const parse = makerLookup(names);
  for (const [label, maker] of [['Endress + Hauser', 'Endress+Hauser'], ['EBM PAPST', 'ebm-papst'],
    ['ebmpapst', 'ebm-papst'], ['Schneider-Electric', 'Schneider Electric'], ['Drager', 'Dräger']]) {
    const text = label + '  00X/b+9';
    const expected = { maker, part: '00X/b+9' };
    assert.deepEqual(parse(text), expected);
    assert.deepEqual(quotePart(new URLSearchParams({ part: text }), names), expected);
  }
});

test('preserve spaces and standalone punctuation after the maker, and leave joined codes intact', () => {
  const parse = makerLookup(makers);
  assert.deepEqual(parse('Danfoss - 009  A'), { maker: 'Danfoss', part: '- 009  A' });
  assert.deepEqual(parse('Danfoss-X9'), { maker: '', part: 'Danfoss-X9' });
  assert.deepEqual(parse('ebm - papst'), { maker: 'ebm-papst', part: '' });
  assert.deepEqual(parse('unknown + 12/b'), { maker: '', part: 'unknown + 12/b' });
});

test('spreadsheet paste preserves order, duplicates, leading zeros and code punctuation', () => {
  assert.deepEqual(pastedParts('0013-B/4\t2\r\nAC  11+X\t8\r\n0013-B/4\t3\r\n', 3), {
    rows: [{ code: '0013-B/4', qty: '2' }, { code: 'AC  11+X', qty: '8' }, { code: '0013-B/4', qty: '3' }],
    withQty: true,
  });
  assert.deepEqual(pastedParts('AB 4\n\n0123', 2), {
    rows: [{ code: 'AB 4', qty: '1' }, { code: '0123', qty: '1' }], withQty: false,
  });
});

test('invalid, ambiguous and incomplete pasted rows return no partial list', () => {
  for (const entry of ['\t2', 'X\t', 'X\t2\t3', 'A\t2\nB', 'X\t0', 'X\t-1', 'X\t2.5',
    'X\t1000000', 'X\t1e2', 'Part number\tQty', 'X,2\nY,5', '"X\nY"\t4', ' ', 'X'.repeat(201)]) {
    const result = pastedParts(entry, 50);
    assert.ok(result.error, entry);
    assert.equal(result.rows, undefined);
  }
  assert.match(pastedParts('A\t2\nB\tbad', 2).error, /row 2/);
});

test('spreadsheet paste respects the remaining quote capacity without truncation', () => {
  const list = Array(50).fill('A\t999999').join('\n');
  assert.equal(pastedParts(list, 50).rows.length, 50);
  assert.equal(pastedParts(list, 49).rows, undefined);
  assert.equal(pastedParts(list + '\nB\t1', 50).rows, undefined);
});
