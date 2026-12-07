export function scoreChoice(question, country) {
  if (!question.sourceCountries.includes(country)) {
    return { status: 'unavailable', points: null };
  }

  if (!question.pointsByCountry.has(country)) {
    return { status: 'incorrect', points: 0 };
  }

  return { status: 'correct', points: question.pointsByCountry.get(country) };
}
