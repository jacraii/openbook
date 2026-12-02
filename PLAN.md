# OpenBook build plan

Goal: a free, open-source opening trainer with the same *ideas* as the paid trainers
(play the moves yourself, notes on every move, spaced repetition, several game modes),
with no subscription, no account, and no copied logos, text, art or courses.

## How the paid trainers work (the concepts we rebuild)
- **Courses**: an opening repertoire is a tree of moves, with a note on each move.
- **Learn**: walk through each line. The opponent's moves play automatically, you play yours, and the note explains why.
- **Practice**: spaced repetition (FSRS) brings each line back just before you would forget it.
- **Drill / Time trial / Puzzles**: the same lines, tested in different ways (random lines, against the clock, from the middle of a line).
- **Arena**: the opponent plays what real players at your rating play (Lichess opening explorer).
- **Course creator**: paste a PGN or import a Lichess study; a coverage score shows the gaps you'll meet most.
- Works on phone and laptop, offline.

## What we do differently
- Free forever, MIT licensed, no account: progress lives in your browser, with a backup file you can export and import.
- Our own starter courses, with notes we wrote ourselves.
- Our own chess rules engine and our own SVG pieces, so there are no outside files to license.

## Phases (one at a time)
1. **Core** (done): rules engine (tested with perft), board, PGN import, starter courses, Learn, Practice (FSRS), backup.
2. **Modes** (done): Drill, Time trial, Puzzles, trap pack, 13 openings, opening of the day, Board style.
3. **Builder** (done): build a course by playing moves on the board and typing notes; PGN export.
4. **Lichess** (done, needs a Lichess sign-in): import a study, coverage score, Arena mode against real-player moves.
5. **Redesign** (done): Night/Day themes, mini boards, coach with moods, Essentials/Full mastery, counter courses.
6. **Next**: offline (PWA), hosting on GitHub Pages, more openings.
