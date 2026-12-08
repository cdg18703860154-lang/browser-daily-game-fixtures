export function createTimedRound({ acceptedAnswer, durationMs }) {
  if (!Number.isSafeInteger(durationMs) || durationMs <= 0) {
    throw new RangeError('Provide a positive duration in milliseconds');
  }
  const answer = acceptedAnswer.trim().toLowerCase();
  if (!answer) throw new TypeError('Provide a nonblank accepted answer');

  let phase = 'open';
  let remainingMs = durationMs;
  let lastElapsedMs = 0;

  function advanceClock(elapsedMs) {
    if (!Number.isSafeInteger(elapsedMs) || elapsedMs < lastElapsedMs) {
      throw new RangeError('Provide chronological elapsed milliseconds');
    }
    lastElapsedMs = elapsedMs;
    if (phase !== 'open') return;

    remainingMs = Math.max(0, durationMs - elapsedMs);
    if (remainingMs === 0) phase = 'expired';
  }

  return {
    tick(elapsedMs) {
      advanceClock(elapsedMs);
      return { phase, remainingMs };
    },

    submit(guess, elapsedMs) {
      const input = guess.trim().toLowerCase();
      advanceClock(elapsedMs);
      if (phase !== 'open') return { phase, remainingMs, feedback: 'closed' };
      if (!input) return { phase, remainingMs, feedback: 'blank' };
      if (input !== answer) return { phase, remainingMs, feedback: 'mismatch' };

      phase = 'review';
      return { phase, remainingMs, feedback: 'accepted' };
    },
  };
}
