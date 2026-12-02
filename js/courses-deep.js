// OpenBook: deeper Essentials for the most popular openings, plus known mistakes.
// A move marked ? (in a variation) by the side you play is a "known mistake": you never train it,
// but if you play it, the coach explains why it's bad. Moves are standard theory; notes are our own.
(function (OB) {
  'use strict';
  const DEEP = {
    italian: `
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 (7. Kf1? {You lose the right to castle for no reason. Block the check with a piece instead.}) *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb6 {Black keeps the bishop.} 7. Nc3 {Develop. Your pawn center is huge.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Bb6 {Black waits.} 5. d4 Qe7 6. O-O d6 7. h3 {Stop ...Bg4 before it pins your knight.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d6 5. c3 Be7 6. O-O O-O 7. Re1 {Slow build: Nbd2-f1-g3 comes next.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 h6 {Stops Bg5 and Ng5.} 5. O-O d6 6. c3 Be7 7. Re1 O-O 8. Nbd2 *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 4. Nxd4 (4. Nxe5? {Takes the bait. ...Qg5 hits your knight and g2 at the same time.}) exd4 5. O-O *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 (5. Ng5? {Too early: ...O-O and your knight has nothing to do. Build the center first.}) *`,

    london: `
1. d4 d5 2. Bf4 Bf5 3. e3 e6 4. Bd3 Bxd3 5. Qxd3 {Your queen comes out with tempo on b7. Then Nf3, c3, Nbd2 and castle.} *
1. d4 d5 2. Bf4 Nf6 3. e3 Bg4 {Black pins in advance.} 4. Be2 Bxe2 5. Qxe2 e6 6. Nf3 c5 7. c3 {Same pawn triangle. Easy game.} *
1. d4 d5 2. Bf4 Nf6 3. e3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O c5 7. c3 *
1. d4 Nf6 2. Bf4 d6 3. Nf3 g6 4. e3 Bg7 5. h3 {Keep a home for the bishop on h2.} O-O 6. Be2 *
1. d4 Nf6 2. Bf4 b6 3. e3 Bb7 4. Nd2 e6 5. Ngf3 {Keep the knight route to e5 open.} *
1. d4 d5 2. Bf4 (2. e3? {This locks your c1 bishop behind the pawns. Play Bf4 first, then e3.}) *
1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 (5. Bxd6? {Trading helps Black: after ...Qxd6 Black's queen is active and their bad bishop problem is gone. Keep your bishop with Bg3.}) *`,

    caro: `
1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 Nd7 {Flexible: ...Ne7 and ...c5 next.} 6. O-O Ne7 7. Nbd2 h6 {Keep a retreat for the bishop.} *
1. e4 c6 2. d4 d5 3. e5 Bf5 (3... e6? {This locks your light-squared bishop behind the pawns. In the Caro-Kann it comes out first with ...Bf5.}) *
1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Nf3 Bg4 {Pin before ...e6.} 7. O-O e6 *
1. e4 c6 2. d4 d5 3. exd5 cxd5 (3... Qxd5? {The queen gets chased around by Nc3. Recapture with the pawn.}) *
1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. h5 Bh7 8. Nf3 Nd7 9. Bd3 Bxd3 10. Qxd3 e6 {Main line: solid, with ...Ngf6, ...Be7 and ...O-O to come.} *
1. e4 c6 2. Nc3 d5 3. Qf3 {An odd queen move.} dxe4 4. Nxe4 Nd7 {Get ready for ...Ngf6.} *
1. e4 c6 2. Nf3 d5 3. Nc3 Bg4 4. h3 Bxf3 5. Qxf3 e6 *`,

    french: `
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Be2 cxd4 7. cxd4 Nh6 {The knight heads for f5 to hit d4.} 8. Nc3 Nf5 *
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 (4... cxd4? {Releasing the tension too early. Pile up on d4 with ...Nc6 and ...Qb6 first.}) *
1. e4 e6 2. d4 d5 3. e5 c5 4. dxc5 {White gives up the center.} Nc6 5. Nf3 Bxc5 6. Bd3 f6 {Hit the e5 pawn right away.} *
1. e4 e6 2. d4 d5 3. Nd2 c5 4. Ngf3 Nc6 5. exd5 exd5 6. Bb5 Bd6 *
1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. exd5 exd5 5. Bd3 Nc6 *
1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3 dxe4 6. Qg4 Nf6 {Grab the pawn and defend g7 with the knight.} *`,

    ruy: `
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5 {The Marshall Attack: Black gives a pawn for a kingside attack.} 9. exd5 Nxd5 10. Nxe5 Nxe5 11. Rxe5 c6 12. d4 {Take the pawn, then defend carefully: Re1, Be3 and Nd2.} *
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 Na5 {Black chases the bishop right away.} 9. Bc2 c5 10. d4 Qc7 11. Nbd2 *
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 (9. d4? {Too early: ...Bg4 pins your knight and piles up on d4. That's why h3 comes first.}) *
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O b5 6. Bb3 Bb7 {The Arkhangelsk.} 7. Re1 Bc5 8. c3 d6 9. d4 Bb6 10. Be3 *
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Bc5 6. Nxe5 {The fork trick.} Nxe5 7. d4 {Fork bishop and knight: you win the piece back with a big center.} *
1. e4 e5 2. Nf3 Nc6 3. Bb5 g6 4. c3 a6 5. Ba4 d6 6. d4 *`,

    scandinavian: `
1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Bd2 c6 6. Nf3 Bf5 7. Bc4 e6 {Your standard setup again.} *
1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Nf3 Nf6 5. Bc4 Bf5 6. O-O e6 7. d3 c6 *
1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Bc4 Nf6 5. Nf3 c6 *
1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 (3... Qe5+? {Check for nothing: after Be2 the queen gets kicked again by d4 or Nf3. Go to a5 instead.}) *`,
  };

  Object.assign(DEEP, {
    qgd: `
1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. Nc3 Be7 5. Bf4 O-O 6. e3 c5 {Same plan by a different move order.} *
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. Bd3 Bb7 9. O-O Nbd7 {Classic Tartakower setup: ...c5 next.} *
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. Nf3 O-O 6. e3 h6 7. Bh4 b6 *
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. Qc2 Be7 7. e3 Nbd7 8. Bd3 O-O *
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 (4... Nxd5? {White grabs the whole center with e4. Recapture with the pawn.}) *
1. d4 d5 2. c4 e6 3. g3 Nf6 4. Bg2 Be7 5. Nf3 O-O 6. O-O dxc4 *`,

    kid: `
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. d5 {The Petrosian.} a5 8. Bg5 h6 9. Bh4 Na6 {The knight heads for c5.} *
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. dxe5 {The Exchange.} dxe5 8. Qxd8 Rxd8 9. Bg5 Re8 {Calm endgame. Nothing to fear.} *
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. Be3 Ng4 9. Bg5 f6 10. Bh4 g5 11. Bg3 Nh6 *
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Bg5 {The Averbakh.} c5 7. d5 e6 *
1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nf3 d6 6. O-O Nbd7 *
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 (6... Nxe4? {The e4 pawn is guarded by the c3 knight: you lose a piece for a pawn.}) *`,

    sicilian: `
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 Nc6 8. Qd2 O-O 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5 {The classic Dragon setup: ...Nc4 and ...Rxc3 ideas.} *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 Nc6 8. Qd2 O-O 9. O-O-O d5 {Strike the center right away.} 10. exd5 Nxd5 *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 {The Levenfish.} Nc6 7. Nxc6 bxc6 8. e5 Nd7 *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Bc4 Bg7 7. h3 O-O 8. Bb3 Nc6 *
1. e4 c5 2. Nc3 Nc6 3. g3 {The Closed Sicilian.} g6 4. Bg2 Bg7 5. d3 d6 *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 (6... Ng4? {Bb5+ and the knight gets kicked with tempo. That's why White plays f3 in this line.}) *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O (7... Ng4?? {f3 covers g4: the knight just gets taken.}) *`,

    scotch: `
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nxc6 {Trade first.} Qf6 6. Qd2 dxc6 7. Nc3 *
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Bb6 6. Nc3 *
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bb4+ 5. c3 Bc5 6. Be3 *
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 {The Steinitz: Black hits e4.} 5. Nb5 Bb4+ 6. Bd2 Qxe4+ 7. Be2 Kd8 8. O-O {Black has the pawn but no development and a stuck king.} *
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nge7 5. Bc4 *
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 (4. Qxd4? {Your queen gets kicked by ...Nc6 right away. Take with the knight.}) *`,
  });

  for (const c of OB.starterCourses) {
    if (DEEP[c.id]) c.pgn = c.pgn + '\n\n' + DEEP[c.id].trim();
  }
})(window.OB = window.OB || {});
