export function replayDaily({ runId, mode, complete, questionIds, score }) {
  if (mode !== 'daily' || !complete || questionIds.length === 0) {
    throw new TypeError('Start from a completed Daily with at least one question');
  }

  const rounds = [...questionIds];
  let roundIndex = 0;
  let practiceScore = 0;

  function practiceStatus() {
    return {
      mode: 'practice',
      questionId: rounds[roundIndex] ?? null,
      score: practiceScore,
      complete: roundIndex === rounds.length,
    };
  }

  return {
    practiceStatus,
    settleRound(points) {
      if (roundIndex === rounds.length) throw new Error('The practice replay is complete');
      if (!Number.isSafeInteger(points) || points < 0 || !Number.isSafeInteger(practiceScore + points)) {
        throw new RangeError('Provide points that keep the score a nonnegative safe integer');
      }
      practiceScore += points;
      roundIndex += 1;
      return practiceStatus();
    },
    backToDailyResults() {
      return { runId, mode, complete, questionIds: [...rounds], score };
    },
  };
}
