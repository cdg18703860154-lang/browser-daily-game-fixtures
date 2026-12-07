# Checking a three-checkpoint race

Feed a local replay's checkpoint crossings in timestamp order, using milliseconds elapsed since green. The race advances on a forward crossing of the next numbered checkpoint. Crossing checkpoint three within two minutes returns a finish time. An incomplete or expired replay returns `null`.

```js
import { finishTime } from './checkpoints.mjs';

finishTime([
  { checkpoint: 1, elapsedMs: 6000, forward: true },
  { checkpoint: 2, elapsedMs: 9000, forward: true },
  { checkpoint: 3, elapsedMs: 16000, forward: true },
]); // 16000
```

Run `node --test checkpoints.test.mjs` from this directory. The tests use synthetic crossing events and timestamps.

The public driving guide describes the crossing order, direction and time limit. [Swervle driving guide](https://swervlegame.org/how-to-play/)
