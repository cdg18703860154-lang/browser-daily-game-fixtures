import assert from 'node:assert/strict';
import test from 'node:test';

import { countLadderMoves } from './ladder.mjs';

const words = new Set(['zeph', 'zoph', 'zoqh', 'zoqt']);

test('counts moves between adjacent synthetic dictionary entries', () => {
  assert.equal(countLadderMoves(['zeph', 'zoph', 'zoqh', 'zoqt'], words), 3);
});

test('one listed word is a zero-move ladder', () => {
  assert.equal(countLadderMoves(['zoqt'], words), 0);
});

test('rejects an unlisted word even if one letter differs', () => {
  assert.throws(() => countLadderMoves(['zeph', 'zeqh'], words), /Rung 2 must be a listed four-letter word/);
});

test('rejects repeated entries and a jump that changes two letters', () => {
  assert.throws(() => countLadderMoves(['zeph', 'zeph'], words), /change exactly one letter/);
  assert.throws(() => countLadderMoves(['zeph', 'zoqh'], words), /change exactly one letter/);
});

test('rejects missing starts and entries with the wrong length', () => {
  assert.throws(() => countLadderMoves([], words), /needs a starting word/);
  assert.throws(() => countLadderMoves(['zepho'], new Set(['zepho'])), /listed four-letter word/);
});
