export function countLadderMoves(ladder, wordList) {
  if (ladder.length === 0) throw new RangeError('A ladder needs a starting word');

  for (const [index, word] of ladder.entries()) {
    if (typeof word !== 'string' || !/^[a-z]{4}$/.test(word) || !wordList.has(word)) {
      throw new RangeError(`Rung ${index + 1} must be a listed four-letter word`);
    }
    if (index === 0) continue;

    const previous = ladder[index - 1];
    const changes = [...word].filter((letter, position) => letter !== previous[position]).length;
    if (changes !== 1) throw new RangeError(`Rung ${index + 1} must change exactly one letter`);
  }

  return ladder.length - 1;
}
