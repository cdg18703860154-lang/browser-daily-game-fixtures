# Score two separate encore duos

This example finds up to two disjoint pairs in an invented festival lineup. Each duo uses two booked performers and is worth 20 points. A performer can score in one duo. Try each eligible duo before settling on a score. The first pair on the list can block two other pairs that would earn 40 points together.

Call `scoreEncores(lineup, collaborations)` with the booked names and a list of two-name collaborations. It returns the selected pairs and their points. The tests use invented names and collaborations.

From this directory, run `node --test encores.test.mjs`.

The game describes its encore playlist, distinct performers, and the best score available from the booked acts. [Raptrillion Rap Draft rules](https://raptrillion.com/how-to-play/#draft)
