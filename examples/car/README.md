# Converting a stage score to distance

A 7,000-metre stage advances ten metres per point. Feed the stage's running score to this example to render distance travelled, distance remaining and whether the finish has been reached. Convert from total points each time to keep the stage marker and score in sync.

```js
import { stageDistance } from './stage-distance.mjs';

stageDistance(60);
// { coveredMetres: 600, remainingMetres: 6400, finished: false }
```

Run `node --test stage-distance.test.mjs` from this directory. The tests use synthetic stage scores.

The public scoring tutorial explains the point-to-distance rule and the perfect stage distance. [Krillion Car rarity and distance](https://krillioncar.org/tutorials/scoring-and-rarity)
