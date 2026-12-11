const roundLimit = 7;
const pointsForRound = new Set([0, 10, 15, 30, 60, 85, 100]);
const metresPerPoint = 10;
const targetScore = 700;

export function summarizeDive(roundPoints) {
  if (!Array.isArray(roundPoints) || roundPoints.length > roundLimit) {
    throw new RangeError('A dive can have up to seven round scores');
  }

  let score = 0;
  for (const points of roundPoints) {
    if (!pointsForRound.has(points)) {
      throw new RangeError('Round scores must be zero or a rarity tier value');
    }
    score += points;
  }

  return {
    rounds: roundPoints.length,
    score,
    depthMetres: score * metresPerPoint,
    reachedTartarus: score === targetScore,
  };
}
