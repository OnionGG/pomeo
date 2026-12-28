# Pomeo

A daily blackout poetry game. One page from a classic book each day: keep a few words, black out the rest.

Open `index.html` in a browser. There is nothing to install or build. It is laid out for iPhone first.

The look is chunky pixel art: a wooden table, eggshell pages, parchment lettering and a green book with a gold P.

- `art.js` draws the table, logo, avatar and icons in code
- `sound.js` makes every sound
- `harpsichord.js` holds ten notes recorded from a real harpsichord, from the public domain [Versilian Community Sample Library](https://github.com/sgossner/VCSL)
- `data.js` holds the daily pages, challenges and sample poems
- `pages/` has a record of every page: its source, edition, fact and any changes. Start with `pages/README.md`
- `app.js` runs the front page, menu and game
- `icon.png` and `icon-192.png` are drawn by `Art.icon()`

Poems are saved on the device. Other players, votes and friends are samples until there is a server.
The wording of every page is taken from Project Gutenberg. Run `node pages/check.js` after changing one.

Design notes and decisions are in `logs/`, in a folder for each day. For the latest state, read the final recap in the newest folder: `logs/2026-12-28/final-recap.md`.

When any file changes, raise the `?v=` number in `index.html` so browsers fetch the new copy.
