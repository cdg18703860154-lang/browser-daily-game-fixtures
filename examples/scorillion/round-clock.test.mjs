import assert from 'node:assert/strict';
import test from 'node:test';
import { roundClock } from './round-clock.mjs';

test('the answer field opens with 25 seconds left when the reading preview ends', () => {
  assert.deepEqual(roundClock(0), { phase: 'preview', remainingMs: 3000, inputEnabled: false });
  assert.deepEqual(roundClock(2999), { phase: 'preview', remainingMs: 1, inputEnabled: false });
  assert.deepEqual(roundClock(3000), { phase: 'answer', remainingMs: 25000, inputEnabled: true });
});

test('a late first update subtracts the time already spent in the answer phase', () => {
  assert.deepEqual(roundClock(3250), { phase: 'answer', remainingMs: 24750, inputEnabled: true });
});

test('the input closes at the fixed deadline and stays closed', () => {
  assert.deepEqual(roundClock(27999), { phase: 'answer', remainingMs: 1, inputEnabled: true });
  for (const elapsed of [28000, 30000]) {
    assert.deepEqual(roundClock(elapsed), { phase: 'timeout', remainingMs: 0, inputEnabled: false });
  }
});

test('elapsed time must be a nonnegative whole number of milliseconds', () => {
  for (const elapsed of [-1, 1000.5, Infinity]) {
    assert.throws(() => roundClock(elapsed), RangeError);
  }
});
