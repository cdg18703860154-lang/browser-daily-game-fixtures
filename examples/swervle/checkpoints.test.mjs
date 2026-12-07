import assert from 'node:assert/strict';
import test from 'node:test';
import { finishTime } from './checkpoints.mjs';

function cross(checkpoint, elapsedMs, forward = true) {
  return { checkpoint, elapsedMs, forward };
}

test('three forward checkpoints in order produce a finish time', () => {
  assert.equal(finishTime([cross(1, 6000), cross(2, 9000), cross(3, 16000)]), 16000);
});

test('a shortcut or reverse crossing cannot count as a checkpoint', () => {
  assert.equal(finishTime([cross(2, 3000), cross(1, 6000), cross(3, 9000)]), null);
  assert.equal(finishTime([cross(1, 6000, false), cross(2, 9000), cross(3, 16000)]), null);
  assert.equal(
    finishTime([cross(1, 3000, false), cross(1, 6000), cross(2, 9000), cross(3, 16000)]),
    16000,
  );
});

test('the third crossing must arrive within two minutes of green', () => {
  assert.equal(finishTime([cross(1, 20000), cross(2, 85000), cross(3, 120000)]), 120000);
  assert.equal(finishTime([cross(1, 20000), cross(2, 85000), cross(3, 120001)]), null);
});

test('crossing events must be chronological', () => {
  assert.throws(() => finishTime([cross(1, 8000), cross(2, 7000)]), RangeError);
});
