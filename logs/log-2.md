# Log number two

Monday 28 December 2026, 00:21 (UK time)

## Temporary test button

**Added:** Monday 28 December 2026, 00:21 (UK time)

**Remove:** before Pomeo is launched or shared with the public. No date is set yet.

**What it does:** "Test: start fresh on the next book" sits at the bottom of the menu and the result screen. It clears everything, moves to the next of the five books and goes back to the front page, as if you had never played. After the fifth book it loops round to today's.

**Why:** the game only allows one poem a day, which makes it hard to test.

**Good to know**
- It uses its own save (`pomeo-test` and `pomeo-test-save` in localStorage). Real poems and streaks are not touched, and come back once the button is removed.
- Once pressed, that device stays in test mode, even after a refresh.
- Day numbers run ahead while testing, for example Number 6 on day 5. That is expected.

**How to remove it:** delete the parts marked TEST in `app.js` and `style.css`, put the save key back to `pomeo`, and take `testButton` and `shift` out of the places that use them. Then raise the `?v=` number in `index.html`.

## Also changed since log one

- **Logo:** the legs of the M now end on one flat line. They were uneven because of a bug. There is a small gap between the book's shadow and the first O.
- **Bard:** redrawn as "the classic", with a tall bald head, curls, a white ruff and a burgundy doublet. No quill. Nothing shows through the black bar over his eyes: his eyebrows and mouth do all the acting. This replaces the avatar described in log one. Kept for now, and may change again.
- **File versions:** links to the game's files carry a `?v=` number, so browsers pick up new versions sooner.
