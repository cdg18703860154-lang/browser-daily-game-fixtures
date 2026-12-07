const slotLimit = 3;

function foldAnswer(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function acceptAnswer(acceptedIds, input, entries) {
  if (acceptedIds.length >= slotLimit) return acceptedIds;

  const answer = foldAnswer(input);
  if (!answer) return acceptedIds;

  const entry = entries.find(({ names }) => names.some(name => foldAnswer(name) === answer));
  if (!entry || acceptedIds.includes(entry.id)) return acceptedIds;

  return [...acceptedIds, entry.id];
}
