import assert from 'node:assert/strict';
import test from 'node:test';
import { stageDistance } from './stage-distance.mjs';

test('a 60-point answer covers 600 metres from the starting grid', () => {
  assert.deepEqual(stageDistance(60), {
    coveredMetres: 600,
    remainingMetres: 6400,
    finished: false,
  });
});

test('only the full 7,000 metres reaches the finish', () => {
  assert.equal(stageDistance(685).finished, false);
  assert.deepEqual(stageDistance(700), {
    coveredMetres: 7000,
    remainingMetres: 0,
    finished: true,
  });
});

test('zero points leave the car at the grid and out-of-range scores fail', () => {
  assert.equal(stageDistance(0).coveredMetres, 0);
  for (const score of [-1, 701, 60.5, '60']) {
    assert.throws(() => stageDistance(score), RangeError);
  }
});
