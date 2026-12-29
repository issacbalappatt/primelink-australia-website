import test from 'node:test';
import assert from 'node:assert/strict';
import { quotePart } from '../src/utils/quote-part.ts';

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
