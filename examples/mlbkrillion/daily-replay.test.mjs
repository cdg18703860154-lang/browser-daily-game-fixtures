import assert from 'node:assert/strict';
import test from 'node:test';
import { replayDaily } from './daily-replay.mjs';

function fictionalDaily() {
  return { runId: 'fictional-run', mode: 'daily', complete: true, questionIds: ['alpha', 'beta'], score: 40 };
}

test('practice starts at zero and advances through the original question order', () => {
  const replay = replayDaily(fictionalDaily());
  assert.deepEqual(replay.practiceStatus(), { mode: 'practice', questionId: 'alpha', score: 0, complete: false });
  assert.deepEqual(replay.settleRound(20), { mode: 'practice', questionId: 'beta', score: 20, complete: false });
  assert.deepEqual(replay.settleRound(30), { mode: 'practice', questionId: null, score: 50, complete: true });
  assert.throws(() => replay.settleRound(10), /complete/);
});

test('returning to Daily restores its original run ID, score and question order', () => {
  const daily = fictionalDaily();
  const replay = replayDaily(daily);
  daily.questionIds.reverse();
  const firstView = replay.backToDailyResults();
  firstView.questionIds.pop();
  replay.settleRound(50);

  assert.deepEqual(replay.backToDailyResults(), fictionalDaily());
  assert.equal(replay.practiceStatus().questionId, 'beta');
});

test('an unfinished Daily or a practice run cannot start a Daily replay', () => {
  assert.throws(() => replayDaily({ ...fictionalDaily(), complete: false }), TypeError);
  assert.throws(() => replayDaily({ ...fictionalDaily(), mode: 'practice' }), TypeError);
});

test('invalid points leave the current practice question and score unchanged', () => {
  const replay = replayDaily(fictionalDaily());
  assert.throws(() => replay.settleRound(-1), RangeError);
  assert.deepEqual(replay.practiceStatus(), { mode: 'practice', questionId: 'alpha', score: 0, complete: false });
});
