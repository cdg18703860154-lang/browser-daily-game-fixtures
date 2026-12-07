import assert from 'node:assert/strict';
import { test } from 'node:test';
import { scoreEncores } from './encores.mjs';

const lineup = ['Juniper', 'Atlas', 'Cove', 'Flint', 'Wren'];

test('two disjoint collaborations can beat the first eligible pair', () => {
  assert.deepEqual(scoreEncores(lineup, [
    ['Juniper', 'Atlas'],
    ['Juniper', 'Cove'],
    ['Atlas', 'Flint'],
  ]), { duos: [['Juniper', 'Cove'], ['Atlas', 'Flint']], points: 40 });
});

test('a repeated performer cannot score twice', () => {
  assert.deepEqual(scoreEncores(lineup, [
    ['Juniper', 'Atlas'],
    ['Atlas', 'Juniper'],
    ['Juniper', 'Cove'],
  ]), { duos: [['Juniper', 'Atlas']], points: 20 });
});

test('collaborations with unbooked performers do not score', () => {
  assert.deepEqual(scoreEncores(lineup, [['Juniper', 'Reed']]), { duos: [], points: 0 });
});
