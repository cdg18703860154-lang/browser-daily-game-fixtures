# Fixed points and missing source coverage

Keep the list of covered places separate from the answer's point table. For one question, the fictional Lake Republic earns 70 points. Another question assigns it 25 points. Each question keeps its own value across repeated attempts. A known place without a matching answer earns zero. A place with no source coverage stays unjudged so the player can try a different choice.

`scoreChoice(question, country)` expects a list of covered places and a map from correct answers to their fixed points. The examples use invented places and point tables.

From this directory, run `node --test scoring.test.mjs`.

The game documents these three cases and explains how the Timed clock behaves when a source value is missing. [Krillion Farflung scoring rules](https://krillionfarflung.org/scoring)
