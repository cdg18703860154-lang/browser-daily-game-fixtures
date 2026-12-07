# Confirming an answer correction before awarding points

A spelling suggestion is a separate step in the answer flow. Show the proposed correction when the system recognizes a typo, then apply the score after the player confirms. A later guess clears the pending suggestion, and the round awards points once.

```js
import { createAnswerRound } from './answer-confirmation.mjs';

const round = createAnswerRound(
  new Map([['paper lantern', 60]]),
  new Map([['paper lantrn', 'paper lantern']]),
);

round.submit('paper lantrn'); // confirmation-required, 0 points
round.confirm(); // accepted, 60 points
```

Run `node --test answer-confirmation.test.mjs` from this directory. The example uses invented answers and an explicit typo map with lowercase keys.

The public tutorial describes confirming a suggested spelling with a second action. [Krillion Marvel names and scoring](https://krillionmarvel.org/tutorials/answer-matching-and-points)
