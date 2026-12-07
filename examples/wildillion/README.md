# Track ranked attempts by local date and mode

One ranked attempt belongs to a game mode and a New York calendar day. Build the key from both values so a quiz attempt keeps the other modes available. Use `America/New_York` with the standard calendar formatter so midnight tracks the changing daylight-saving offset. A practice session returns no ranked key.

Call `rankedAttemptKey(mode, timestamp)` with a mode ID and an ISO timestamp with its UTC offset. Set `{ practice: true }` as the third argument for repeatable practice. The tests cover winter, summer, and two modes on the same day.

From this directory, run `node --test attempt-key.test.mjs`.

The rules describe the New York reset, one ranked attempt per mode, and separate repeatable practice. [About Wildillion](https://wildillion.org/about)
