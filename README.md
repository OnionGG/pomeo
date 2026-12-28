# Pomeo

A daily blackout poetry game. One page from a classic book each day: keep a few words, black out the rest.

Open `index.html` in a browser. There is nothing to install or build. It is laid out for iPhone first.

The look is chunky pixel art: a wooden table, eggshell pages, parchment lettering and a green book with a gold P.

- `art.js` draws the table, logo, avatar and icons in code
- `sound.js` makes every sound
- `data.js` holds the daily pages, challenges and sample poems
- `app.js` runs the front page, menu and game
- `icon.png` and `icon-192.png` are drawn by `Art.icon()`

Poems are saved on the device. Other players, votes and friends are samples until there is a server.
The wording of every page was checked against Project Gutenberg.

Design notes and decisions are in `logs/`, newest number last. Start with `logs/log-1.md`.

When any file changes, raise the `?v=` number in `index.html` so browsers fetch the new copy.
