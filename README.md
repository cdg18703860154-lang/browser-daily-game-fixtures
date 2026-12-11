# Daily browser game fixtures

These small JavaScript examples make daily-game rules easy to test in isolation. Each folder explains the rule it models, uses fictional inputs, and links to the relevant game's public rules. The examples use Node's built-in test runner.

Run them with Node.js 20 or newer:

```sh
node --test examples/*/*.test.mjs
```

| Example | What it verifies |
| --- | --- |
| [Play Seldom](examples/playseldom) | Invalid and repeated guesses leave accepted-answer slots available. |
| [Tide Relay](examples/tide-relay) | A maximum charge and a per-station minimum constrain route completion. |
| [Feetle](examples/feetle) | A ladder uses listed four-letter words and changes exactly one letter per move. |
| [Farflung](examples/farflung) | Unavailable question data stays distinct from a scored incorrect answer. |
| [Rap Draft](examples/raptrillion) | Encore scoring chooses the best two disjoint duos. |
| [Wildillion](examples/wildillion) | A ranked attempt is keyed by its New York calendar date and mode. |
| [Krillion Anime](examples/anime) | A completion milestone uses the accepted-answer count independently of score. |
| [Krillion Car](examples/car) | Integer score converts directly into distance on a themed stage. |
| [Krillion Marvel](examples/marvel) | A suggested correction requires confirmation before it scores. |
| [Swervle](examples/swervle) | A timed run validates directional checkpoints in order. |
| [Seeker Training](examples/seeker-training) | Correct answers determine height, while rarity and duplicate events follow separate rules. |
| [Batter Hurry!](examples/batter-hurry) | Failed guesses keep the deadline, while a timely accepted answer stops the clock. |
| [Scorillion](examples/scorillion) | A three-second reading preview gives way to a fixed 25-second answer window. |
| [mlbkrillion.org](examples/mlbkrillion) | Replaying the Daily uses the same question order and preserves the original score. |
| [Demigodillion](examples/demigodillion) | Seven rounds turn rarity points into a dive with a 7,000-metre goal. |

The fixtures contain no live answer data, third-party artwork, or code from the games.
