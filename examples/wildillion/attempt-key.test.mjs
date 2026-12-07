import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rankedAttemptKey } from './attempt-key.mjs';

test('the winter reset waits for New York midnight after UTC changes day', () => {
  assert.equal(rankedAttemptKey('animal-quiz', '2027-01-01T04:59:59Z'), '2026-12-31/animal-quiz');
  assert.equal(rankedAttemptKey('animal-quiz', '2027-01-01T05:00:00Z'), '2027-01-01/animal-quiz');
});

test('summer midnight uses the daylight-saving offset', () => {
  assert.equal(rankedAttemptKey('expedition', '2027-07-01T03:59:59Z'), '2027-06-30/expedition');
  assert.equal(rankedAttemptKey('expedition', '2027-07-01T04:00:00Z'), '2027-07-01/expedition');
});

test('each mode has its own ranked key and practice has none', () => {
  const instant = '2027-07-12T13:00:00Z';
  assert.equal(rankedAttemptKey('wild-balance', instant), '2027-07-12/wild-balance');
  assert.equal(rankedAttemptKey('animal-quiz', instant), '2027-07-12/animal-quiz');
  assert.equal(rankedAttemptKey('wild-balance', instant, { practice: true }), null);
});
