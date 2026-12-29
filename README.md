# The reading thread

A reading list you can walk around in: 160 books on 14 bookcases in a round library at night, joined in order by one red thread.

**[Open the library](https://sahilmittal-policy.github.io/reading-thread/)**

![The reading room](docs/room.jpg)

## What is in it

1. **Before kings and states** (13 books)
2. **How capitalism was made** (12 books)
3. **Marx and after** (13 books)
4. **Empire and who paid** (15 books)
5. **Revolts and revolutions** (9 books)
6. **Women, race and work** (8 books)
7. **Power, media and ideas** (11 books)
8. **Growth and nature** (8 books)
9. **Machines and data** (5 books)
10. **India: land and state** (17 books)
11. **Caste and its enemies** (8 books)
12. **The story of Indian thought** (13 books)
13. **South India** (18 books)
14. **Punjab and Partition** (10 books)

Dense books come with easier ones to read first. *Capital*, for example, has three steps leading up to it.

## Getting around

- Drag to look around, and click a bookcase to step up to it.
- Click a book to open it. The arrow keys turn to the next one.
- The brass globe opens a star chart of the whole list.
- The moth sits by the next book to read. Finished books get a lit candle.

## How saving works

| What | Where it is kept |
|---|---|
| Reading status | In the browser at once, then in `progress.json` once the browser is connected |
| Margin notes | Only in the browser. They are never sent here |

To connect a browser, open **Saving** in the toolbar and paste a [fine-grained token](https://github.com/settings/personal-access-tokens/new) limited to this repository, with **Contents: read and write**. If two devices changed the same book, the later change wins. Each save is a commit, so the history doubles as a reading log.

The token is stored in that browser. Never commit it. If a device is lost, revoke the token on GitHub.

Visitors can mark books too, but their changes stay in their own browser.

## Changing the list

Books are in `data/books.json`, in reading order. `t` is the thread number, counting from 0. `pre`, `bridges` and `next` point to books by position in the list, also from 0, so adding a book in the middle shifts them. Changing a book's text is always safe. Do not change an `id`, because saved progress uses it.

## Running it locally

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly will not work, because browsers block it from loading the book data.

The page saves commits here itself, so run `git pull` before you edit files on your computer.

Picture, font and code credits are in [CREDITS.md](CREDITS.md).
