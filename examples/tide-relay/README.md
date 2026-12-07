# Track charge for successful station links

Three fictional stations share five units of charge. A successful Standard link costs two units and a successful Precision link costs one. Reject a route that exceeds the balance. Linking the last open station wins even if the balance reaches zero.

`connectStation` takes a round, a station number, and a route. Pass in links that have already been accepted by your puzzle's word checker. The event model covers charge, completed stations, and the round outcome. Sample stations use numbers and contain no puzzle words.

Run `node --test charge.test.mjs` with Node.js 18 or newer.

The Tide Relay guide describes the five-unit budget, the two route costs, and winning on the last unit. [Tide Relay rules](https://strandedgame.org/guide/)
