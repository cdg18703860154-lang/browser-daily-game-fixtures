const METRES_PER_POINT = 10;
const STAGE_METRES = 7000;

export function stageDistance(totalPoints) {
  if (!Number.isInteger(totalPoints) || totalPoints < 0 || totalPoints > STAGE_METRES / METRES_PER_POINT) {
    throw new RangeError('A stage score must be an integer from 0 to 700');
  }

  const coveredMetres = totalPoints * METRES_PER_POINT;
  return {
    coveredMetres,
    remainingMetres: STAGE_METRES - coveredMetres,
    finished: coveredMetres === STAGE_METRES,
  };
}
