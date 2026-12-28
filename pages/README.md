# Pages

Every page in Pomeo, in the order it is played. One file for each, with its source, edition, challenge, fact and any changes.

**15 pages:** 9 classic, 5 raunchy, 1 interesting. They repeat after 15 days.

| No. | Book | Author | Year | Kind | Words | Challenge | Source |
|---|---|---|---|---|---|---|---|
| 1 | [Moby-Dick](01-moby-dick.md) | Herman Melville | 1851 | Classic | 96 | Use ten words or fewer | [2701](https://www.gutenberg.org/ebooks/2701) |
| 2 | [Alice in Wonderland](02-alice-in-wonderland.md) | Lewis Carroll | 1865 | Classic | 112 | End on the word "eyes" | [28885](https://www.gutenberg.org/ebooks/28885) |
| 3 | [Pride and Prejudice](03-pride-and-prejudice.md) | Jane Austen | 1813 | Classic | 71 | Do not use the word "man" | [42671](https://www.gutenberg.org/ebooks/42671) |
| 4 | [Romeo and Juliet](04-romeo-and-juliet.md) | William Shakespeare | 1597 | Classic | 110 | Use exactly seven words | [1513](https://www.gutenberg.org/ebooks/1513) |
| 5 | [A Tale of Two Cities](05-a-tale-of-two-cities.md) | Charles Dickens | 1859 | Classic | 85 | Use the word "winter" | [98](https://www.gutenberg.org/ebooks/98) |
| 6 | [Frankenstein](06-frankenstein.md) | Mary Shelley | 1818 | Classic | 98 | Use the word "spark" | [41445](https://www.gutenberg.org/ebooks/41445) |
| 7 | [Dracula](07-dracula.md) | Bram Stoker | 1897 | Raunchy | 89 | Do not use the word "lips" | [345](https://www.gutenberg.org/ebooks/345) |
| 8 | [Venus and Adonis](08-venus-and-adonis.md) | William Shakespeare | 1593 | Raunchy | 99 | Use exactly five words | [1045](https://www.gutenberg.org/ebooks/1045) |
| 9 | [Carmilla](09-carmilla.md) | Sheridan Le Fanu | 1872 | Raunchy | 108 | End on the word "mine" | [37174](https://www.gutenberg.org/ebooks/37174) |
| 10 | [Ulysses](10-ulysses.md) | James Joyce | 1922 | Raunchy | 74 | Use the word "yes" three times or more | [4300](https://www.gutenberg.org/ebooks/4300) |
| 11 | [Wuthering Heights](11-wuthering-heights.md) | Emily Brontë | 1847 | Classic | 107 | Do not use the word "love" | [768](https://www.gutenberg.org/ebooks/768) |
| 12 | [The Picture of Dorian Gray](12-the-picture-of-dorian-gray.md) | Oscar Wilde | 1891 | Interesting | 78 | Use eight words or fewer | [174](https://www.gutenberg.org/ebooks/174) |
| 13 | [The Hound of the Baskervilles](13-the-hound-of-the-baskervilles.md) | Arthur Conan Doyle | 1902 | Classic | 79 | Start on the word "fire" | [2852](https://www.gutenberg.org/ebooks/2852) |
| 14 | [The Great Gatsby](14-the-great-gatsby.md) | F. Scott Fitzgerald | 1925 | Classic | 52 | Use exactly six words | [64317](https://www.gutenberg.org/ebooks/64317) |
| 15 | [Moll Flanders](15-moll-flanders.md) | Daniel Defoe | 1722 | Raunchy | 59 | Use the word "honest" | [370](https://www.gutenberg.org/ebooks/370) |

## How pages are kept accurate

- Passages are copied by script from Project Gutenberg, never typed from memory.
- Any word that differs from the source is listed under Changes, with the reason.
- Spacing around long dashes, curly quotes, italics, line breaks and printed line numbers are tidied for the game. Nothing else is.
- If a passage stops partway through a sentence, no full stop is added.
- Anything not yet confirmed is listed under Still to check.

## Public domain

Every author died more than 70 years ago and every book came out before 1931, which covers the UK and the United States. Check other countries before launching there.

## Adding a page

1. Pick a passage of roughly 45 to 115 words from a public domain book.
2. Copy it from the source, then add a file here with the next number and a row above.
3. Add it to the **end** of `data.js`. Moving pages changes which one falls on which day, including past days.
4. Write five sample poems using words on the page, in order.
5. Run `node pages/check.js`. It checks that the files here match the game.
6. Raise the `?v=` number in `index.html`.
