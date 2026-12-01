// Run: node tests/perft.test.js
// perft counts every legal move sequence to a given depth. The expected numbers are
// well-known reference values, so matching them means castling, en passant, promotion
// and check rules are all correct.
require('../js/chess.js');
const { parseFen, perft, START, Game } = globalThis.OB.chess;

const cases = [
  ['start position', START, [20, 400, 8902, 197281]],
  ['kiwipete (castling, pins, en passant)', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
  ['position 3 (en passant edge cases)', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
  ['position 4 (promotions)', 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467]],
  ['position 5', 'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379]],
];

let failed = 0;
for (const [name, fen, expect] of cases) {
  expect.forEach((n, i) => {
    const got = perft(parseFen(fen), i + 1);
    const ok = got === n;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} depth ${i + 1}: ${got}${ok ? '' : ' (want ' + n + ')'}`);
  });
}

// SAN round trip on a short game with disambiguation, castling and checks
const g = new Game();
for (const s of ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O']) {
  const m = g.move(s);
  if (!m || m.san !== s) { failed++; console.log('FAIL san', s, m && m.san); }
}
const g2 = new Game('4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1');
const sans = g2.moves().map(m => m.san);
for (const s of ['O-O', 'O-O-O', 'Ra8+']) if (!sans.includes(s)) { failed++; console.log('FAIL missing', s); }
const g4 = new Game('4k3/8/8/8/8/8/4K3/R6R w - - 0 1');
const sans4 = g4.moves().map(m => m.san);
for (const s of ['Rad1', 'Rhd1', 'Rab1', 'Rhb1']) if (!sans4.includes(s)) { failed++; console.log('FAIL missing', s); }
const g5 = new Game('4k3/8/8/R7/8/8/4K3/R7 w - - 0 1');
const sans5 = g5.moves().map(m => m.san);
for (const s of ['R5a3', 'R1a3']) if (!sans5.includes(s)) { failed++; console.log('FAIL missing', s); }
const g3 = new Game('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1');
if (!g3.moves().some(m => m.san === 'Ra8#')) { failed++; console.log('FAIL mate suffix'); }

console.log(failed ? `\n${failed} FAILED` : '\nall passed');
process.exit(failed ? 1 : 0);
