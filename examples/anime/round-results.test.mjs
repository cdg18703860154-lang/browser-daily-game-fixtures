import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeDaily } from './round-results.mjs';

test('seven correct rounds unlock the milestone even at low rarity', () => {
  assert.deepEqual(summarizeDaily([10, 10, 10, 10, 10, 10, 10]), {
    correctRounds: 7,
    totalPoints: 70,
    unlocked: true,
  });
});

test('a high score with one miss does not unlock the milestone', () => {
  assert.deepEqual(summarizeDaily([100, 100, 0, 100, 100, 100, 100]), {
    correctRounds: 6,
    totalPoints: 600,
    unlocked: false,
  });
});

test('incomplete results and invalid points are rejected', () => {
  assert.throws(() => summarizeDaily([0, 0]), RangeError);
  assert.throws(() => summarizeDaily([10, 10, 10, 10, 10, 10, 101]), RangeError);
  assert.throws(() => summarizeDaily([10, 10, 10, 10, 10, 10, 9]), RangeError);
});
