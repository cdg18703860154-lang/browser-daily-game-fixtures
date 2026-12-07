# Tracking Daily flight progress and rarity score

Count settled clue results separately from score. The Daily has seven clues. Each correct clue adds 1,000 metres and its own fixed rarity points. A rejected entry can be retried while time remains. A suggestion must be confirmed before it can count as correct.

This example consumes synthetic clue events after answer validation. It reports completion once all seven clues are settled, including misses. A duplicate settled event is counted once. If two settled events disagree about the same clue, the example surfaces the conflict before displaying a result.

```js
import { flightProgress } from './flight-progress.mjs';

flightProgress([
  { clue: 1, state: 'correct', points: 10 },
  { clue: 2, state: 'correct', points: 100 },
  { clue: 3, state: 'suggested' },
]);
// {
//   resolvedClues: 2,
//   correctClues: 2,
//   heightMetres: 2000,
//   rarityScore: 110,
//   dailyComplete: false
// }
```

Run `node --test flight-progress.test.mjs` from this directory.

[Official guide to answer matching, height, and points](https://harrypotterkrillion.org/tutorials/answer-matching-and-points) · [Daily and Unlimited modes](https://harrypotterkrillion.org/tutorials/play-daily-and-unlimited) · [About the seven-clue Daily](https://harrypotterkrillion.org/about)
