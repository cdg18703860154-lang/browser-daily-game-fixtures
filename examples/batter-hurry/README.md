# Keeping a timed question open after a missed answer

This fictional one-question model uses one clock for timer updates and answer submissions. An empty guess or a mismatch leaves the question open with its original deadline. A match before the deadline freezes the time remaining and moves the question to review. At the deadline, the model expires the question even if the matching answer arrives before the timer callback.

```js
import { createTimedRound } from './answer-feedback.mjs';

const round = createTimedRound({ acceptedAnswer: 'paper comet', durationMs: 5000 });
round.submit('tin moon', 1000);
// { phase: 'open', remainingMs: 4000, feedback: 'mismatch' }
round.submit('paper comet', 4300);
// { phase: 'review', remainingMs: 700, feedback: 'accepted' }
round.tick(5000);
// { phase: 'review', remainingMs: 700 }
```

Run `node --test answer-feedback.test.mjs` from this directory. The duration, words and exact-deadline policy belong to this example. Pass whole milliseconds elapsed since the start of the question in order.

The playable game shows the cooking progress and the feedback for each attempt. [Play Batter Hurry!](https://webgamesdaily.com/batter-hurry)
