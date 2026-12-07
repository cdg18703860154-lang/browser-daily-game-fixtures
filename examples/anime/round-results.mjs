const DAILY_ROUNDS = 7;

export function summarizeDaily(pointsByRound) {
  if (!Array.isArray(pointsByRound) || pointsByRound.length !== DAILY_ROUNDS) {
    throw new RangeError('Supply points for seven completed rounds');
  }

  let totalPoints = 0;
  let correctRounds = 0;
  for (const points of pointsByRound) {
    if (!Number.isInteger(points) || points < 0 || points > 100 || (points > 0 && points < 10)) {
      throw new RangeError('A round needs zero points or an integer from 10 to 100');
    }
    totalPoints += points;
    if (points > 0) correctRounds += 1;
  }

  return { correctRounds, totalPoints, unlocked: correctRounds === DAILY_ROUNDS };
}
