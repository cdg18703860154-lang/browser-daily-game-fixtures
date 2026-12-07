# Validate a proposed four-letter ladder

Every rung must appear in the supplied word list and differ from its predecessor at exactly one position. The starting word costs zero moves. `countLadderMoves` validates a proposed path of lowercase four-letter entries, then returns its move count.

The test dictionary contains only invented labels. For example, `zeph → zoph → zoqh → zoqt` makes three moves. Reject any step that skips a required letter change, repeats a rung immediately, or leaves the supplied dictionary.

Run `node --test ladder.test.mjs` with Node.js 18 or newer.

The Feetle guide describes the four-letter dictionary and one-letter move rule. [Feetle rules](https://feetlegame.org/guide/)
