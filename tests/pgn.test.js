// Run: node tests/pgn.test.js
// Checks that every course parses with no illegal moves, that PGN round-trips,
// and that every line ends on the course side's own move.
globalThis.window = globalThis;
for (const f of ['chess', 'pgn', 'courses', 'courses-more', 'traps', 'courses-extra', 'courses-pack2', 'courses-pack3', 'courses-pack4']) require('../js/' + f + '.js');
const { parse, write, lines, lineKey } = globalThis.OB.pgn;

let failed = 0, totalLines = 0, essentials = 0;
const fail = msg => { failed++; console.log('FAIL', msg); };
const ids = new Set();

for (const c of globalThis.OB.starterCourses) {
  if (ids.has(c.id)) fail('duplicate id ' + c.id);
  ids.add(c.id);
  const base = parse(c.pgn);
  const full = parse(c.mastery ? c.pgn + '\n\n' + c.mastery : c.pgn);
  for (const e of [...base.errors, ...full.errors]) fail(`${c.id}: ${e}`);
  const ls = lines(full.root);
  const again = lines(parse(write(full.root)).root);
  if (ls.map(lineKey).join('\n') !== again.map(lineKey).join('\n')) fail(`${c.id}: round trip changed the lines`);
  for (const l of ls) {
    const last = l[l.length - 1];
    const sideMoved = last.fen.split(' ')[1] === 'w' ? 'b' : 'w';
    if (sideMoved !== c.color) fail(`${c.id}: line ends on the opponent's move: ${lineKey(l)}`);
  }
  const ess = lines(base.root).length;
  if (c.kind !== 'trap') { totalLines += ls.length; essentials += ess; }
  console.log(`ok   ${c.id.padEnd(22)} ${String(ess).padStart(3)} essentials, ${String(ls.length).padStart(3)} full`);
}

// illegal move inside a variation skips only that variation
const r = parse('1. e4 e5 (1... c5 2. Ke9 Nc6) 2. Nf3 *');
if (r.errors.length !== 1) fail('expected one error, got ' + r.errors.length);
if (lines(r.root).map(lineKey).join('|') !== 'e4 e5 Nf3|e4 c5') fail('skip variation: ' + lines(r.root).map(lineKey).join('|'));
// two games merge into one tree, comments and Lichess arrows kept
const m = parse('[Event "a"]\n1. e4 {center [%cal Ge2e4]} e5 *\n\n[Event "b"]\n1. e4 c5 *');
if (lines(m.root).length !== 2) fail('merge games');
if (m.root.children[0].comment !== 'center' || m.root.children[0].arrows[0] !== 'e2e4') fail('comment/arrows');

// a backslash in a course name must survive write -> parse
const bs = parse(write(parse('1. e4 e5 *').root, { Event: 'my \\ course\\' }));
if (bs.errors.length || lines(bs.root).length !== 1 || bs.headers.Event !== 'my \\ course\\') fail('backslash in header: ' + JSON.stringify(bs.headers) + ' ' + bs.errors.join(','));
// "e.p." annotations are skipped, not treated as moves
const ep = parse('1. e4 d5 2. e5 f5 3. exf6 e.p. Nxf6 *');
if (ep.errors.length || lines(ep.root)[0].length !== 6) fail('e.p. suffix: ' + ep.errors.join(','));
// a study whose first chapter is only an intro from another position still imports
const study = parse('[Event "Intro"]\n[FEN "8/8/8/4k3/8/8/8/4K3 w - - 0 1"]\n{Welcome!} *\n\n[Event "Ch 1"]\n1. e4 e5 *\n\n[Event "Ch 2"]\n1. e4 c5 *');
if (study.errors.length || lines(study.root).length !== 2) fail('study with intro chapter: ' + study.errors.join(',') + ' lines ' + lines(study.root).length);
// Essentials lines must still be whole lines once Full mastery lines are merged in
for (const c of globalThis.OB.starterCourses) {
  if (!c.mastery) continue;
  const full = new Set(lines(parse(c.pgn + '\n\n' + c.mastery).root).map(lineKey));
  for (const k of lines(parse(c.pgn).root).map(lineKey)) if (!full.has(k)) fail(`${c.id}: essential line got extended by a mastery line: ${k}`);
}

console.log(`\n${ids.size} courses, ${essentials} essential / ${totalLines} full opening lines`);
console.log(failed ? `${failed} FAILED` : 'all passed');
process.exit(failed ? 1 : 0);
