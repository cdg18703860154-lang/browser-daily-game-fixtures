# Keep answer slots for distinct entries

This example fills at most three slots using a fictional answer pool. Case, accents, and extra spaces are folded before matching. Alternate names point to the same entry ID, so submitting both names fills one slot. Blank and unlisted answers leave the round unchanged.

`acceptAnswer` returns the next array of accepted IDs. Use the returned array on each submission. The sample assumes each normalized name resolves to one entry and uses invented labels throughout.

Run `node --test answer-slots.test.mjs` with Node.js 18 or newer.

The Play Seldom guide describes a round ending after three different accepted entries and explains how alternate names are matched. [Play Seldom rules](https://playseldom.org/how-to-play/)
