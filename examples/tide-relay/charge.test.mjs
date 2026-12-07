import assert from 'node:assert/strict';
import test from 'node:test';

import { connectStation } from './charge.mjs';

const freshRound = { linked: [], charge: 5, status: 'playing' };

test('a third successful link can use the last charge and win', () => {
  const first = connectStation(freshRound, 1, 'standard');
  const second = connectStation(first, 2, 'standard');
  assert.deepEqual(first, { linked: [1], charge: 3, status: 'playing' });
  assert.deepEqual(second, { linked: [1, 2], charge: 1, status: 'playing' });
  assert.deepEqual(connectStation(second, 3, 'precision'), { linked: [1, 2, 3], charge: 0, status: 'won' });
  assert.deepEqual(freshRound.linked, []);
});

test('standard is unavailable when only one unit remains', () => {
  const lowCharge = { linked: [1, 2], charge: 1, status: 'playing' };
  assert.equal(connectStation(lowCharge, 3, 'standard'), lowCharge);
});

test('a linked station cannot spend charge a second time', () => {
  const first = connectStation(freshRound, 1, 'precision');
  assert.equal(connectStation(first, 1, 'standard'), first);
});

test('spending the last unit before the third link exhausts the round', () => {
  const lowCharge = { linked: [2], charge: 1, status: 'playing' };
  const exhausted = connectStation(lowCharge, 3, 'precision');
  assert.deepEqual(exhausted, { linked: [2, 3], charge: 0, status: 'out-of-charge' });
  assert.equal(connectStation(exhausted, 1, 'precision'), exhausted);
});
