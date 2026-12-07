import assert from 'node:assert/strict';
import test from 'node:test';
import { flightProgress } from './flight-progress.mjs';

test('different clue scores earn the same height per correct clue', () => {
  const common = flightProgress([{ clue: 1, state: 'correct', points: 10 }]);
  const rare = flightProgress([{ clue: 1, state: 'correct', points: 100 }]);
  assert.equal(common.heightMetres, 1000);
  assert.equal(rare.heightMetres, common.heightMetres);
  assert.equal(common.rarityScore, 10);
  assert.equal(rare.rarityScore, 100);
});

test('a rejected entry or unconfirmed suggestion keeps the clue open', () => {
  const attempts = [{ clue: 1, state: 'rejected' }, { clue: 1, state: 'suggested' }];
  assert.deepEqual(flightProgress(attempts), {
    resolvedClues: 0,
    correctClues: 0,
    heightMetres: 0,
    rarityScore: 0,
    dailyComplete: false,
  });
  const final = flightProgress([...attempts, { clue: 1, state: 'correct', points: 45 }]);
  assert.equal(final.resolvedClues, 1);
  assert.equal(final.rarityScore, 45);
  assert.equal(final.heightMetres, 1000);
});

test('replaying a settled clue does not grant a second height increase', () => {
  const clueOne = { clue: 1, state: 'correct', points: 25 };
  const clueTwo = { clue: 2, state: 'correct', points: 45 };
  assert.deepEqual(flightProgress([clueTwo, clueOne, clueOne]), {
    resolvedClues: 2,
    correctClues: 2,
    heightMetres: 2000,
    rarityScore: 70,
    dailyComplete: false,
  });
  assert.throws(() => flightProgress([clueOne, { clue: 1, state: 'missed' }]), /Conflicting results/);
});

test('seven settled clues complete the Daily and only seven correct clues reach 7000 metres', () => {
  const firstSix = Array.from({ length: 6 }, (_, index) => ({
    clue: index + 1,
    state: 'correct',
    points: 10,
  }));
  assert.equal(flightProgress(firstSix).dailyComplete, false);
  const withMiss = flightProgress([...firstSix, { clue: 7, state: 'missed' }]);
  assert.equal(withMiss.dailyComplete, true);
  assert.equal(withMiss.heightMetres, 6000);
  const perfect = flightProgress([...firstSix, { clue: 7, state: 'correct', points: 10 }]);
  assert.equal(perfect.heightMetres, 7000);
  assert.equal(perfect.rarityScore, 70);
});

test('invalid clue numbers and scoring on open events fail before changing the summary', () => {
  assert.throws(() => flightProgress([{ clue: 8, state: 'correct', points: 100 }]), /clue number/);
  assert.throws(() => flightProgress([{ clue: 1, state: 'suggested', points: 20 }]), /Only a correct result/);
  assert.throws(() => flightProgress([{ clue: 1, state: 'correct', points: 0 }]), /integer score/);
});
