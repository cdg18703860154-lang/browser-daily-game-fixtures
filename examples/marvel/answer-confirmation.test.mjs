import assert from 'node:assert/strict';
import test from 'node:test';
import { createAnswerRound } from './answer-confirmation.mjs';

function fictionalRound() {
  return createAnswerRound(
    new Map([['paper lantern', 60], ['blue ribbon', 10]]),
    new Map([['paper lantrn', 'paper lantern']]),
  );
}

test('a suggested correction scores only after confirmation', () => {
  const round = fictionalRound();
  assert.deepEqual(round.submit(' PAPER LANTRN '), {
    status: 'confirmation-required',
    suggestion: 'paper lantern',
    points: 0,
  });
  assert.deepEqual(round.confirm(), { status: 'accepted', points: 60 });
  assert.deepEqual(round.confirm(), { status: 'already-scored', points: 0 });
});

test('the player can type a different accepted answer instead', () => {
  const round = fictionalRound();
  round.submit('paper lantrn');
  assert.deepEqual(round.submit('blue ribbon'), { status: 'accepted', points: 10 });
  assert.deepEqual(round.submit('paper lantern'), { status: 'already-scored', points: 0 });
});

test('an unrelated resubmission clears a pending suggestion', () => {
  const round = fictionalRound();
  assert.deepEqual(round.confirm(), { status: 'unrecognized', points: 0 });
  round.submit('paper lantrn');
  assert.deepEqual(round.submit('green scarf'), { status: 'unrecognized', points: 0 });
  assert.deepEqual(round.confirm(), { status: 'unrecognized', points: 0 });
});
