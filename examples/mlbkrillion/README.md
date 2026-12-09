# Replaying a Daily in practice

A player can replay a completed mlbkrillion.org Daily from question one with zero points. The replay keeps the original question order and accumulates its own practice score. Returning to Daily results restores the original run and score, so the leaderboard flow can use that result.

```js
import { replayDaily } from './daily-replay.mjs';

const replay = replayDaily({
  runId: 'fictional-run', mode: 'daily', complete: true, questionIds: ['alpha', 'beta'], score: 40,
});
replay.settleRound(20);
// { mode: 'practice', questionId: 'beta', score: 20, complete: false }
replay.backToDailyResults().score;
// 40
```

Run `node --test daily-replay.test.mjs` from this directory. The model uses fictional identifiers and scores and works offline. [Play mlbkrillion.org](https://mlbkrillion.org/)
