export function createAnswerRound(acceptedScores, spellingSuggestions) {
  const scores = new Map(acceptedScores);
  const suggestions = new Map(spellingSuggestions);
  let pendingAnswer;
  let scored = false;

  function score(answer) {
    scored = true;
    pendingAnswer = undefined;
    return { status: 'accepted', points: scores.get(answer) };
  }

  return {
    submit(guess) {
      if (scored) return { status: 'already-scored', points: 0 };

      const answer = guess.trim().toLowerCase();
      pendingAnswer = undefined;
      if (scores.has(answer)) return score(answer);

      const suggestion = suggestions.get(answer);
      if (suggestion !== undefined && scores.has(suggestion)) {
        pendingAnswer = suggestion;
        return { status: 'confirmation-required', suggestion, points: 0 };
      }
      return { status: 'unrecognized', points: 0 };
    },

    confirm() {
      if (scored) return { status: 'already-scored', points: 0 };
      if (pendingAnswer === undefined) return { status: 'unrecognized', points: 0 };
      return score(pendingAnswer);
    },
  };
}
