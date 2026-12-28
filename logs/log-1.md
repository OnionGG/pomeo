# Log number one

Monday 28 December 2026, 00:01 (UK time)

Pomeo design notes: what it is, what we have decided so far and why. Read this before changing anything.

## The idea

A daily blackout poetry game. Everyone gets the same page from a classic book, keeps a few words and blacks out the rest. What is left is their Pomeo. The name plays on Romeo.

It should have the "I need to play this every day" pull of Wordle without being a trivia or word-guessing game.

Play it: https://oniongg.github.io/pomeo/

## Decided

**The game**
- Pure blackout. Words stay in the page's order. Reordering was considered and turned down: the page's order is the constraint, and it means the blacked-out page itself reads as the poem.
- One page and one poem a day.
- Each day has an optional challenge, such as "use exactly seven words". Meeting it multiplies your roses by 1.5. Ignoring it is fine.
- Players judge each other by giving one, two or three roses. Nobody has to judge by hand.
- You write your own poem before you can see or vote on others. Names stay hidden until you vote, and the order is shuffled, so early or popular players do not soak up the votes.
- Yesterday's best Pomeo goes on the front page.
- Books must be in the public domain.

**The look**
- Chunky pixel art. One art pixel is three screen pixels. Balatro is the reference for pixel size, flat colour, hard shadows and wobble, but nothing is copied from it.
- A wooden table seen from above, covered in loose eggshell pages full of writing.
- Logo: a gold P on a green hardback, then "omeo" in parchment. The feet of the M are flat. No inkpot or quill.
- Light lettering is parchment, not pure white.
- The avatar is a small, grinning, stylised bard with his eyes blacked out and a red quill behind his ear. He is his own character, not the Joker.
- Designed for a normal iPhone screen first.

**The flow**
1. Pages scatter onto the table around yesterday's best Pomeo.
2. Tap to play: the pages fly off and the menu appears on the bare table. No blur.
3. Play: the green book lands, opens, and shows the day's page.
4. Tap words, black out the rest, finish.

**Sound**
- Paper swishes, book thud, cover, word taps, marker strokes, and a lute-like flourish at the end. All generated in code.
- Browsers block sound until the first tap, so the first scatter is silent.

## Tried and dropped

- A moonlit balcony with London behind it. No buildings: that was Project One's style, not Pomeo's.
- A detailed, realistic Shakespeare.
- An R with its leg inked out in the logo. It just read as "Romeo".
- "Po" on the book, with the last "o" as an inkpot holding a quill. It crowded the logo.
- An all black and white, paper and ink version. The colour came back.
- A blurred table behind the menu.

## How it is built

Plain HTML, CSS and JavaScript. Nothing to install or build.

- `index.html`: the page itself
- `style.css`: layout, colours, and the book and menu animations
- `art.js`: draws the table, pages, logo, avatar and small icons in code
- `sound.js`: makes every sound
- `data.js`: the daily pages, their challenges and the sample poems
- `app.js`: the front page, menu, game, voting, and saving

Good to know:
- Day 1 was 24 December 2026. The page is picked from the player's own date, so a new one arrives at their midnight.
- Everything saves on the device, under the `pomeo` key in localStorage. Keep that key and its shape, or convert it, so players do not lose poems.
- Sample poems must use words that are on their page, in order.
- Changing the number or order of pages in `data.js` changes which page falls on which day, including past days.
- `icon.png` and `icon-192.png` are drawn by `Art.icon()`.
- GitHub Pages serves the `main` branch, so a push to `main` goes live a minute or two later.

## Where it stands

**Works:** the daily game, challenges, streak, pen name, saved poems, copy to share, sound on and off.

**Pretend for now:** the other players, their poems and roses, the leaderboard and the friends list. Votes only save on the player's own device.

**Known gaps**
- Only five book pages, so they repeat every five days.
- The front page does not say that yesterday's best Pomeo is a sample. The other screens do.
- The copied result and the friends invitation do not include a link to the game.
- The sounds have only been checked for timing, not by ear.

**Later, with accounts and a server:** shared poems and votes, a real leaderboard and friends, and a way to report poems. Server code and keys must stay out of this public repository.

## Next

Agree the list of things to build before multiplayer and accounts.
