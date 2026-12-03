# OpenBook

A free, open-source chess opening trainer. Build a repertoire, then drill it until the moves are automatic.
No account, no subscription, no tracking: your progress is saved in your own browser.

## What it does
- **Learn**: walk through each line of a course. The trainer plays your opponent's moves and you find yours: nothing is shown in advance. Miss once and the piece lights up, miss twice and you get the arrow. After each move, a note explains why it's good.
- **Practice**: spaced repetition (the FSRS algorithm) brings each line back right before you would forget it. Lines you know come back rarely; shaky lines come back soon.
- **Drill**: random lines with no help. Keep a perfect-line streak alive.
- **Time trial**: 60 seconds, a point per correct move, and a wrong move costs 5 seconds.
- **Puzzles**: jump into the middle of a line and finish it. 10 per round.
- **Trap pack**: 9 famous traps to spring on your friends, from Légal's Mate to the Lasker Trap's knight underpromotion.
- **Opening of the day**: a daily series through every opening, plus a "what it says about you" line for each.
- **Arena**: your opponent plays the moves real Lichess players at your rating play. When they leave your course, you see which move it was and how often it's played. Each course keeps its own Arena rating.
- **Coverage**: how often real opponents stay inside your course, and the biggest gaps to fix.
- **Board builder**: build a course by playing moves on a board, with a note on any move. It edits the same PGN as the text box.
- **A coach with a face**: a Wojak meme guy talks to you in chat bubbles, and his mood follows what you just did (smug on a streak, crying on a blunder, sunglasses on a clean line). Chess-annotation badges (!!, ??, #) pop on the square.
- **Night and Day themes**: warm dark (default) or cream and wood. Sun/moon button in the header.
- **Known mistakes explained**: play a classic mistake (marked `?` in a course's PGN) and the coach tells you exactly why it's bad.
- **Wrong moves are caught**: play something outside your repertoire and you're told, with a hint (first the piece, then the arrow) if you need it. A move that's in your repertoire but belongs to a different line is pointed out, not punished.
- **Your own courses**: paste a PGN (with variations and `{notes}`), open a `.pgn` file, or import a public Lichess study. Illegal moves are reported with where they happened.
- **49 opening courses and 13 traps: 210 Essentials lines, 321 with Full mastery.** Pick your depth per course: *Essentials* (the lines most players need) or *Full mastery* (every sideline).
  - White: Italian, London, Scotch, Scotch Four Knights, Vienna, Ruy Lopez, King's Gambit, Danish Gambit, Halloween Gambit, Two Knights & Fried Liver, King's Indian Attack, Bishop's Opening, English, Queen's Gambit, Colle-Zukertort, Alapin, Smith-Morra, Evans Gambit, Jobava London, Trompowsky, Catalan, Réti.
  - Black: Caro-Kann, Queen's Gambit Declined, Slav, Nimzo-Indian, Sicilian Dragon, Accelerated Dragon, Sicilian Najdorf, French, Philidor, Scandinavian, King's Indian, Dutch, Pirc, Petroff, Alekhine, Grünfeld, Modern Benoni, Tarrasch, QGA, Traxler, 1...e5 for Black.
  - Counter courses: Counter the London, Caro-Kann, Scandinavian, French, Vienna and English.
- **Backup**: download all your progress as one file and restore it on another device. Download any course as PGN.
- **Install it like an app**: on your phone, open the site and use Add to Home Screen. Training works offline.
- Works on phone and laptop: click-to-move or drag, keyboard shortcuts (H hint, R restart, F flip, Enter next line).

Arena and coverage use the [Lichess opening explorer](https://lichess.org/api#tag/Opening-Explorer), which needs a free Lichess account. OpenBook signs in with "Sign in with Lichess" (OAuth with PKCE, no server, no permissions requested), and the token stays in your browser.

**Play it:** https://jacraii.github.io/openbook/

Coming next (see [PLAN.md](PLAN.md)): offline support, deeper courses.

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
| `js/courses.js`, `js/courses-more.js` | The opening courses, written as PGN |
| `js/traps.js` | The trap pack |
| `js/board.js` | The board: click/drag moves, arrows, highlights, promotion picker |
| `js/trainer.js` | All game modes: Learn, Practice, Drill, Time trial, Puzzles, Arena |
| `js/lichess.js` | Sign in with Lichess, opening explorer, coverage |
| `js/builder.js` | Board builder for courses |
| `js/faces.js` | Picks the Wojak meme image for each coach mood |
| `js/courses-extra.js` | Full mastery lines for the first 13 courses |
| `js/courses-pack2.js` | Counter courses and 14 more openings |
| `js/courses-pack3.js`, `courses-pack4.js`, `courses-pack5.js` | More openings and traps (pack 5: Budapest, Benko, Sveshnikov, Modern, Queen's Indian, Grand Prix, Bird, Stonewall) |
| `js/courses-deep.js`, `courses-deep2.js` | Extra Essentials lines and known mistakes for existing courses |
| `js/courses-deep3.js` | Deep lines generated from data by `tools/deepen.mjs`: masters replies (Lichess masters DB), engine answers (Lichess cloud eval) |
| `tools/check-lines.mjs` | Fails if new content would wipe progress on an existing line (compares to `tools/lines-snapshot.json`) |
| `css/style.css`, `css/theme-board.css` | Neon style (base) and Board style |
| `js/store.js` | Saving to localStorage, backup, sound effects |
| `js/app.js` | Pages and routing |

## Contributing
Pull requests are welcome. Good first contributions:
- **Add or improve a course**: courses are plain PGN in `js/courses.js`, `js/courses-more.js` and `js/traps.js`. Write your own notes (don't paste text from books or other sites), and run `node tests/pgn.test.js` before you open the PR.
- Fix a bug or polish the design. Open an issue first for big changes.

## Credits
- Chess rules engine, board and piece artwork: written for this project, MIT licensed.
- Wojak meme images in `assets/memes/`: classic third-party internet memes, **not** covered by the MIT license. Sources are listed in [assets/memes/SOURCES.md](assets/memes/SOURCES.md).
- Real-player move data: the [Lichess opening explorer](https://lichess.org) (free and open source).
- Spaced repetition: the [FSRS algorithm](https://github.com/open-spaced-repetition/fsrs4anki) by the Open Spaced Repetition project (v4.5 formulas and default weights).
- Opening moves are standard chess theory; the notes in the starter courses were written for OpenBook.

OpenBook is an independent project and isn't affiliated with any other chess site or app.

## License
MIT. See [LICENSE](LICENSE).
