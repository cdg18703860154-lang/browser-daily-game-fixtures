# Reading preview and answer clock

A Scorillion round gives the player three seconds to read the prompt before the answer field opens for 25 seconds. This example derives both phases from elapsed time on one clock. If a timer callback arrives late, it immediately reflects the correct phase and time remaining. The input closes at the deadline so the caller can run its timeout handler.

```js
import { roundClock } from './round-clock.mjs';

roundClock(2999);
// { phase: 'preview', remainingMs: 1, inputEnabled: false }
roundClock(3250);
// { phase: 'answer', remainingMs: 24750, inputEnabled: true }
```

Run `node --test round-clock.test.mjs` from this directory. The fixture models the clock before a round settles and uses synthetic timestamps throughout. [Play Scorillion](https://scorillion.org/)
