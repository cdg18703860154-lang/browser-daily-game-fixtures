import assert from 'node:assert/strict';
import test from 'node:test';

import { acceptAnswer } from './answer-slots.mjs';

const entries = [
  { id: 'niva', names: ['Níval Arc', 'Paper Ring'] },
  { id: 'zemu', names: ['Zemu Lantern'] },
  { id: 'tavi', names: ['Tavi Cone'] },
  { id: 'miru', names: ['Miru Disk'] },
];

test('a listed name is accepted after folding case, accents and spaces', () => {
  const previous = [];
  assert.deepEqual(acceptAnswer(previous, '  nival   ARC ', entries), ['niva']);
  assert.deepEqual(previous, []);
});

test('an alternate name for an accepted entry consumes no extra slot', () => {
  const accepted = acceptAnswer([], 'Paper Ring', entries);
  assert.equal(acceptAnswer(accepted, 'Níval Arc', entries), accepted);
});

test('blank and unlisted submissions leave the round unchanged', () => {
  const accepted = ['niva'];
  assert.equal(acceptAnswer(accepted, '\t ', entries), accepted);
  assert.equal(acceptAnswer(accepted, 'Unlisted Chime', entries), accepted);
});

test('the third distinct accepted entry completes the round', () => {
  const full = acceptAnswer(['niva', 'zemu'], 'Tavi Cone', entries);
  assert.deepEqual(full, ['niva', 'zemu', 'tavi']);
  assert.equal(acceptAnswer(full, 'Miru Disk', entries), full);
});
