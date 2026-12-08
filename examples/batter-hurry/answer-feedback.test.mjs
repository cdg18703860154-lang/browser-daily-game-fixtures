import assert from 'node:assert/strict';
import test from 'node:test';
import { createTimedRound } from './answer-feedback.mjs';

function fictionalRound() {
  return createTimedRound({ acceptedAnswer: 'paper comet', durationMs: 5000 });
}

test('blank and mismatched guesses keep the original deadline', () => {
  const round = fictionalRound();
  assert.deepEqual(round.submit('  ', 1000), {
    phase: 'open', remainingMs: 4000, feedback: 'blank',
  });
  assert.deepEqual(round.submit('tin moon', 3500), {
    phase: 'open', remainingMs: 1500, feedback: 'mismatch',
  });
  assert.deepEqual(round.tick(5000), { phase: 'expired', remainingMs: 0 });
});

test('an accepted answer just before the deadline freezes the clock', () => {
  const round = fictionalRound();
  assert.deepEqual(round.submit(' PAPER COMET ', 4999), {
    phase: 'review', remainingMs: 1, feedback: 'accepted',
  });
  assert.deepEqual(round.tick(5500), { phase: 'review', remainingMs: 1 });
  assert.deepEqual(round.submit('paper comet', 6000), {
    phase: 'review', remainingMs: 1, feedback: 'closed',
  });
});

test('timeout wins at the exact deadline regardless of event order', () => {
  const submitFirst = fictionalRound();
  const tickFirst = fictionalRound();
  assert.deepEqual(tickFirst.tick(5000), { phase: 'expired', remainingMs: 0 });

  for (const round of [submitFirst, tickFirst]) {
    assert.deepEqual(round.submit('paper comet', 5000), {
      phase: 'expired', remainingMs: 0, feedback: 'closed',
    });
    assert.deepEqual(round.tick(6000), { phase: 'expired', remainingMs: 0 });
  }
});

test('clock ticks and guesses use one monotonic timeline', () => {
  const round = fictionalRound();
  round.tick(2000);
  assert.throws(() => round.submit('paper comet', 1999), RangeError);
  assert.throws(() => round.tick(2000.5), RangeError);
  assert.deepEqual(round.tick(2000), { phase: 'open', remainingMs: 3000 });
});
