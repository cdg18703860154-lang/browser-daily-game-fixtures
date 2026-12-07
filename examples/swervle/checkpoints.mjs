const FINISH_CHECKPOINT = 3;
const LIMIT_MS = 120_000;

export function finishTime(crossings) {
  let nextCheckpoint = 1;
  let previousTime = 0;

  for (const { checkpoint, elapsedMs, forward } of crossings) {
    if (!Number.isSafeInteger(elapsedMs) || elapsedMs < previousTime) {
      throw new RangeError('Provide chronological elapsed milliseconds');
    }
    if (elapsedMs > LIMIT_MS) return null;
    previousTime = elapsedMs;

    if (checkpoint !== nextCheckpoint || forward !== true) continue;
    if (checkpoint === FINISH_CHECKPOINT) return elapsedMs;
    nextCheckpoint += 1;
  }

  return null;
}
