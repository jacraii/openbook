# OpenBook

A free, open-source chess opening trainer. Build a repertoire, then drill it until the moves are automatic.
No account, no subscription, no tracking: your progress is saved in your own browser.

## What it does
- **Learn**: walk through each line of a course. The trainer plays your opponent's moves, arrows show your move, and a note explains why.
- **Practice**: spaced repetition (the FSRS algorithm) brings each line back right before you would forget it. Lines you know come back rarely; shaky lines come back soon.
- **Wrong moves are caught**: play something outside your repertoire and you're told, with a hint (first the piece, then the arrow) if you need it. A move that's in your repertoire but belongs to a different line is pointed out, not punished.
- **Your own courses**: paste a PGN (with variations and `{notes}`), open a `.pgn` file, or import a public Lichess study. Illegal moves are reported with where they happened.
- **Starter courses**: Italian Game and London System for White, Caro-Kann and Queen's Gambit Declined for Black.
- **Backup**: download all your progress as one file and restore it on another device. Download any course as PGN.
- Works on phone and laptop: click-to-move or drag, keyboard shortcuts (H hint, R restart, F flip, Enter next line).

Coming next (see [PLAN.md](PLAN.md)): Drill, Time trial, Puzzles, a move-by-move course builder, coverage scores and an Arena mode using real games from the Lichess opening explorer, and offline support.

## Run it
It's plain HTML, CSS and JavaScript with no build step.

- Easiest: open `index.html` in your browser.
- Or run the tiny local server (needs [Node.js](https://nodejs.org)):
  ```
  node serve.mjs
  ```
  then open http://localhost:4180

## Tests
```
node tests/perft.test.js
node tests/pgn.test.js
```
`perft` counts every legal move sequence from test positions and compares with well-known reference numbers, which proves castling, en passant, promotion and check rules are right. The PGN test checks that every starter course is legal and that each line ends on your own move.

## How it's built
| File | What it does |
| --- | --- |
| `js/chess.js` | Chess rules: legal moves, check, SAN notation, FEN |
| `js/pgn.js` | Reads PGN into a move tree (variations, comments, Lichess arrows) and writes it back |
| `js/srs.js` | FSRS spaced-repetition scheduler |
| `js/courses.js` | The starter courses, written as PGN |
| `js/board.js` | The board: click/drag moves, arrows, highlights, promotion picker |
| `js/trainer.js` | Learn and Practice modes |
| `js/store.js` | Saving to localStorage, backup, sound effects |
| `js/app.js` | Pages and routing |

## Contributing
Pull requests are welcome. Good first contributions:
- **Add or improve a course**: courses are plain PGN in `js/courses.js`. Write your own notes (don't paste text from books or other sites), and run `node tests/pgn.test.js` before you open the PR.
- Fix a bug or polish the design. Open an issue first for big changes.

## Credits
- Chess rules engine, board and piece artwork: written for this project, MIT licensed.
- Spaced repetition: the [FSRS algorithm](https://github.com/open-spaced-repetition/fsrs4anki) by the Open Spaced Repetition project (v4.5 formulas and default weights).
- Opening moves are standard chess theory; the notes in the starter courses were written for OpenBook.

OpenBook is an independent project and isn't affiliated with any other chess site or app.

## License
MIT. See [LICENSE](LICENSE).
