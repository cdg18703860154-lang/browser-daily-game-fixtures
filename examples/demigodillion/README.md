# A seven-round depth summary

Demigodillion is a free browser trivia game based on the Percy Jackson books. Each Daily dive has seven questions. The game's six rarity tiers award 10, 15, 30, 60, 85, or 100 points for a correct answer. Each point adds 10 metres of depth. The full 700 points reach Tartarus at 7,000 metres.

`summarizeDive(roundPoints)` models the depth display for a partial or complete dive. The input is a list of fictional round scores, where zero represents a scoreless round. For example, `[100, 85, 0]` gives 185 points and 1,850 metres after three rounds. Six 100-point rounds and an 85-point round finish at 6,850 metres, just short of the goal.

From this directory, run `node --test dive-depth.test.mjs`.

This example was written separately from the game. The game builds on the MIT-licensed OpenKrillion template via Scorillion. [Play Demigodillion](https://demigodillion.org/)
