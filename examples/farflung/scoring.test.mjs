import assert from 'node:assert/strict';
import { test } from 'node:test';
import { scoreChoice } from './scoring.mjs';

const firstQuestion = {
  sourceCountries: ['Lake Republic', 'Harbor Union'],
  pointsByCountry: new Map([['Lake Republic', 70]]),
};

test('points belong to the particular question, independent of actual choices', () => {
  const secondQuestion = {
    sourceCountries: ['Lake Republic', 'Harbor Union'],
    pointsByCountry: new Map([['Lake Republic', 25], ['Harbor Union', 90]]),
  };
  assert.deepEqual(scoreChoice(firstQuestion, 'Lake Republic'), { status: 'correct', points: 70 });
  scoreChoice(secondQuestion, 'Harbor Union');
  assert.deepEqual(scoreChoice(secondQuestion, 'Lake Republic'), { status: 'correct', points: 25 });
  assert.deepEqual(scoreChoice(firstQuestion, 'Lake Republic'), { status: 'correct', points: 70 });
});

test('a source-backed mismatch scores zero', () => {
  assert.deepEqual(scoreChoice(firstQuestion, 'Harbor Union'), { status: 'incorrect', points: 0 });
});

test('missing source coverage leaves the answer unjudged', () => {
  assert.deepEqual(scoreChoice(firstQuestion, 'Pine Islands'), { status: 'unavailable', points: null });
});
