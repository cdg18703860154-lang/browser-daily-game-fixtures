# Unlocking a milestone after seven correct rounds

Keep correct rounds and total points separate. A seven-round result can unlock a milestone with 70 points, while a result with 600 points and one miss leaves it locked. This example takes completed round scores, with zero for a miss and 10–100 for an answer already scored by your game.

```js
import { summarizeDaily } from './round-results.mjs';

summarizeDaily([10, 10, 10, 10, 10, 10, 10]);
// { correctRounds: 7, totalPoints: 70, unlocked: true }
```

Run `node --test round-results.test.mjs` from this directory. The tests use synthetic scores.

The public game guide describes how correct answers unlock the milestone and rarity affects points. [Krillion Anime game guide](https://krillionanime.org/tutorials)
