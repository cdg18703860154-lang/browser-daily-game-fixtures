const PREVIEW_MS = 3_000;
const ANSWER_MS = 25_000;
const DEADLINE_MS = PREVIEW_MS + ANSWER_MS;

export function roundClock(elapsedMs) {
  if (!Number.isSafeInteger(elapsedMs) || elapsedMs < 0) {
    throw new RangeError('Provide whole milliseconds since the prompt appeared');
  }

  if (elapsedMs < PREVIEW_MS) {
    return { phase: 'preview', remainingMs: PREVIEW_MS - elapsedMs, inputEnabled: false };
  }

  if (elapsedMs < DEADLINE_MS) {
    return { phase: 'answer', remainingMs: DEADLINE_MS - elapsedMs, inputEnabled: true };
  }

  return { phase: 'timeout', remainingMs: 0, inputEnabled: false };
}
