const DAILY_CLUES = 7;
const METRES_PER_CORRECT_CLUE = 1000;

// Unconfirmed suggestions and rejected entries are zero-point events that leave the clue open.
const OPEN_STATES = new Set(['suggested', 'rejected']);

export function flightProgress(events) {
  const settledPoints = new Map();

  for (const { clue, state, points = 0 } of events) {
    if (!Number.isInteger(clue) || clue < 1 || clue > DAILY_CLUES) {
      throw new RangeError('Expected a clue number from 1 to 7');
    }

    if (state === 'correct') {
      if (!Number.isSafeInteger(points) || points < 1) {
        throw new RangeError('A correct result needs a positive integer score');
      }
    } else if ((state !== 'missed' && !OPEN_STATES.has(state)) || points !== 0) {
      throw new RangeError('Only a correct result can award points');
    }

    if (OPEN_STATES.has(state)) continue;

    if (settledPoints.has(clue) && settledPoints.get(clue) !== points) {
      throw new Error(`Conflicting results for clue ${clue}`);
    }
    settledPoints.set(clue, points);
  }

  const scores = [...settledPoints.values()];
  const correctClues = scores.filter(points => points > 0).length;
  const rarityScore = scores.reduce((total, points) => total + points, 0);
  if (!Number.isSafeInteger(rarityScore)) throw new RangeError('Round score exceeds the safe integer range');

  return {
    resolvedClues: settledPoints.size,
    correctClues,
    heightMetres: correctClues * METRES_PER_CORRECT_CLUE,
    rarityScore,
    dailyComplete: settledPoints.size === DAILY_CLUES,
  };
}
