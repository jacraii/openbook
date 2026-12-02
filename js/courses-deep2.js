// OpenBook: deeper Essentials, round 2 (the courses that had the fewest lines).
// Same rules as courses-deep.js: a ? move by your side is a known mistake, never a line to learn.
(function (OB) {
  'use strict';
  const DEEP = {
    philidor: `
1. e4 e5 2. Nf3 d6 3. Bc4 Be7 (3... Bg4? {Looks like a pin, but 4.Nxe5! dxe5 5.Qxg4 and White wins a pawn.}) 4. d4 exd4 5. Nxd4 Nf6 6. Nc3 O-O 7. O-O Re8 *
1. e4 e5 2. Nf3 d6 3. d4 Nf6 4. dxe5 {White's most testing try.} Nxe4 (4... dxe5? {5.Qxd8+ Kxd8 6.Nxe5 and you are a pawn down with no castling.}) 5. Qd5 Nc5 6. Bg5 Be7 7. exd6 Qxd6 *
1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Qxd4 Nc6 {Kick the queen right away.} 5. Bb5 Bd7 6. Bxc6 Bxc6 7. Nc3 Nf6 *`,

    'counter-french': `
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. a3 Nh6 7. b4 cxd4 8. cxd4 Nf5 9. Bb2 {d4 is safe and you have space on both wings.} *
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Nh6 6. Bd3 cxd4 7. cxd4 Nf5 8. Bxf5 exf5 9. Nc3 {Black's f5 pawn blocks their own bishop.} *
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 cxd4 5. cxd4 Bb4+ 6. Nc3 Nc6 7. Nf3 *
1. e4 e6 2. d4 d5 3. e5 b6 {Black wants to trade the bad bishop.} 4. c3 Qd7 5. Nf3 Ba6 6. Bxa6 Nxa6 7. O-O *`,

    'accel-dragon': `
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. Nc3 Bg7 6. Be3 Nf6 7. Be2 O-O 8. O-O d5 {The point of the Accelerated: ...d5 in one move.} *
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. Nc3 Bg7 6. Nb3 Nf6 7. Be2 O-O 8. O-O d6 *`,

    dutch: `
1. d4 f5 2. g3 Nf6 3. Bg2 e6 4. Nf3 d5 {The Stonewall setup: pawns on c6, d5, e6, f5.} 5. O-O Bd6 6. c4 c6 *
1. d4 f5 2. Nf3 Nf6 3. g3 g6 4. Bg2 Bg7 5. O-O O-O 6. c4 d6 *
1. d4 f5 2. g3 Nf6 3. Bg2 g6 4. Nh3 Bg7 5. O-O O-O 6. c4 d6 *`,

    alekhine: `
1. e4 Nf6 2. e5 Nd5 (2... Ne4? {3.d3 and the knight has to go back. d5 is its only good square.}) 3. d4 d6 4. Nf3 dxe5 5. Nxe5 c6 6. Be2 Bf5 7. O-O Nd7 *
1. e4 Nf6 2. e5 Nd5 3. Bc4 Nb6 4. Bb3 c5 5. d3 Nc6 *`,

    catalan: `
1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 c6 5. Nf3 Nbd7 6. O-O Bd6 7. Qc2 *
1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Bb4+ 5. Bd2 Be7 6. Nf3 O-O 7. O-O *
1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3 Be7 5. Bg2 O-O 6. O-O dxc4 7. Qc2 *
1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Qc2 dxc4 5. Qxc4 Bf5 6. g3 e6 7. Bg2 *
1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 c5 6. O-O *`,

    colle: `
1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 Bd6 5. b3 O-O 6. O-O b6 7. Bb2 Bb7 8. Nbd2 *
1. d4 d5 2. Nf3 c5 3. e3 Nc6 4. b3 Bg4 5. Be2 e6 6. Bb2 Nf6 7. O-O *
1. d4 e6 2. Nf3 c5 3. e3 Nf6 4. Bd3 d5 5. b3 *
1. d4 Nf6 2. Nf3 e6 3. e3 b6 4. Bd3 Bb7 5. O-O c5 6. b3 *`,

    jobava: `
1. d4 d5 2. Nc3 Nf6 3. Bf4 a6 4. e3 Bf5 5. Bd3 *
1. d4 d5 2. Nc3 Bf5 3. Bf4 e6 4. Nb5 Na6 5. e3 *
1. d4 d5 2. Nc3 Nf6 3. Bf4 c5 4. e3 cxd4 5. exd4 a6 6. Nf3 *
1. d4 e6 2. Nc3 d5 3. Bf4 Nf6 4. Nb5 Na6 5. e3 *`,

    evans: `
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Bc5 6. d4 exd4 7. O-O dxc3 8. Qb3 Qf6 9. e5 Qg6 10. Nxc3 {Two pawns down, but every piece is in the attack.} *`,

    danish: `
1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 cxb2 5. Bxb2 Bb4+ 6. Nc3 Nf6 7. Qb3 {Hit the b4 bishop and f7 at the same time.} *
1. e4 e5 2. d4 exd4 3. c3 Nf6 4. e5 Nd5 5. cxd4 d6 6. Nf3 *`,
  };

  for (const c of OB.starterCourses) {
    if (DEEP[c.id]) c.pgn = c.pgn + '\n\n' + DEEP[c.id].trim();
  }
})(window.OB = window.OB || {});
