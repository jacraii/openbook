// Run: node tests/pgn.test.js
// Checks that every starter course parses with no illegal moves, and that PGN round-trips.
require('../js/chess.js');
require('../js/pgn.js');
require('../js/courses.js');
globalThis.window = globalThis;
require('../js/courses-more.js');
require('../js/traps.js');
require('../js/courses-extra.js');
const { parse, write, lines, lineKey } = globalThis.OB.pgn;

let failed = 0;
const fail = msg => { failed++; console.log('FAIL', msg); };

for (const c of globalThis.OB.starterCourses) {
  const { root, errors } = parse(c.pgn);
  if (errors.length) fail(`${c.id}: ${errors.join(' | ')}`);
  const ls = lines(root);
  const again = parse(write(root));
  const ls2 = lines(again.root);
  if (ls.map(lineKey).join('\n') !== ls2.map(lineKey).join('\n')) fail(`${c.id}: round trip changed the lines`);
  // every line must end on the course side's move, so drills never end on an opponent move
  for (const l of ls) {
    const last = l[l.length - 1];
    const sideMoved = last.fen.split(' ')[1] === 'w' ? 'b' : 'w';
    if (sideMoved !== c.color) fail(`${c.id}: line ends on the opponent's move: ${lineKey(l)}`);
  }
  console.log(`ok   ${c.id}: ${ls.length} lines`);
}

// illegal move inside a variation skips only that variation
const r = parse('1. e4 e5 (1... c5 2. Ke9 Nc6) 2. Nf3 *');
if (r.errors.length !== 1) fail('expected one error, got ' + r.errors.length);
if (lines(r.root).map(lineKey).join('|') !== 'e4 e5 Nf3|e4 c5') fail('skip variation: ' + lines(r.root).map(lineKey).join('|'));

// two games merge into one tree, comments and Lichess arrows kept
const m = parse('[Event "a"]\n1. e4 {center [%cal Ge2e4]} e5 *\n\n[Event "b"]\n1. e4 c5 *');
if (lines(m.root).length !== 2) fail('merge games');
if (m.root.children[0].comment !== 'center' || m.root.children[0].arrows[0] !== 'e2e4') fail('comment/arrows');

console.log(failed ? `\n${failed} FAILED` : '\nall passed');
process.exit(failed ? 1 : 0);
