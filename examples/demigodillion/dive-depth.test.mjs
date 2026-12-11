import assert from 'node:assert/strict';
import { test } from 'node:test';
import { summarizeDive } from './dive-depth.mjs';

test('a scoreless round counts toward the dive and adds no depth', () => {
  assert.deepEqual(summarizeDive([100, 85, 0]), {
    rounds: 3,
    score: 185,
    depthMetres: 1850,
    reachedTartarus: false,
  });
});

test('seven top-tier answers reach 7,000 metres', () => {
  assert.deepEqual(summarizeDive(Array(7).fill(100)), {
    rounds: 7,
    score: 700,
    depthMetres: 7000,
    reachedTartarus: true,
  });
});

test('a complete dive can finish short of Tartarus', () => {
  const result = summarizeDive([...Array(6).fill(100), 85]);
  assert.equal(result.depthMetres, 6850);
  assert.equal(result.reachedTartarus, false);
});

test('an invalid tier or an eighth result cannot affect the summary', () => {
  assert.throws(() => summarizeDive([25]), RangeError);
  assert.throws(() => summarizeDive(Array(8).fill(100)), RangeError);
});
