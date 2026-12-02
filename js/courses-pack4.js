// OpenBook course pack 4. pgn = Essentials, mastery = Full mastery extras. Moves are standard theory; notes are our own.
(function (OB) {
  'use strict';
  const C = (id, name, color, level, blurb, vibe, pgn, mastery = '') => ({ id, name, color, level, blurb, vibe, pgn, mastery });
  const T = (id, name, color, blurb, pgn) => ({ id: 'trap-' + id, name, color, level: 'Trap', kind: 'trap', blurb, pgn });

  OB.starterCourses.push(
    C('accel-dragon', 'Accelerated Dragon', 'b', 'Intermediate',
      '1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 g6. The Dragon without the scary Yugoslav Attack.',
      'Wanted the Dragon bishop without the 30 moves of homework.',
      `{The Accelerated Dragon: ...g6 before ...d6, so you can often play ...d5 in one go.}
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. Nc3 Bg7 6. Be3 Nf6 7. Bc4 O-O 8. Bb3 d6 9. f3 Bd7 {Solid development. ...Rc8 and ...Ne5 come next.} *
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. c4 {The Maroczy Bind: White grabs d5.} Bg7 6. Be3 Nf6 7. Nc3 O-O 8. Be2 d6 9. O-O Bd7 *
1. e4 c5 2. Nf3 Nc6 3. Bb5 {The Rossolimo.} g6 4. O-O Bg7 5. Re1 Nf6 *`,
      `1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. Nxc6 bxc6 6. Qd4 Nf6 7. e5 Nd5 *`),

    C('philidor', 'Philidor Defense', 'b', 'Beginner',
      '1.e4 e5 2.Nf3 d6. Hold e5 with a pawn and build a solid wall.',
      'Plays like it is 1750 and is proud of it.',
      `{The Philidor: ...d6 holds e5. The Lion setup with ...Nf6, ...Nbd7, ...Be7 and ...c6 is solid and hard to crack.}
1. e4 e5 2. Nf3 d6 3. d4 Nf6 4. Nc3 Nbd7 {Hold e5 with a piece too.} 5. Bc4 Be7 6. O-O O-O 7. Re1 c6 {Space for your queen and a later ...b5.} *
1. e4 e5 2. Nf3 d6 3. d4 exd4 {The classical way: give up the center for free development.} 4. Nxd4 Nf6 5. Nc3 Be7 6. Bf4 O-O 7. Qd2 Re8 *`),

    C('halloween', 'Halloween Gambit', 'w', 'Spicy',
      '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Nxe5. Sacrifice a knight for a pawn storm.',
      "Gives away a knight on move 4 because the opponent looked too comfortable.",
      `{The Halloween Gambit: give a knight for two pawns and a huge center, then kick Black's knights all over the board.}
1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Nxe5 {Boo.} Nxe5 5. d4 {Hit the knight.} Ng6 6. e5 {Kick the other knight too.} Ng8 7. Bc4 {Every Black piece is back home. Yours are flying.} *
1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Nxe5 Nxe5 5. d4 Nc6 6. d5 Ne5 7. f4 Ng6 8. e5 Ng8 9. d6 {A pawn on d6 chokes Black's whole position.} *`),

    C('two-knights-white', 'Two Knights & Fried Liver', 'w', 'Spicy',
      '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5. Go straight for f7.',
      'Plays Ng5 on move four every single game. Has no regrets.',
      `{Against the Two Knights, 4.Ng5 attacks f7 twice. You need to know Black's main tries.}
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 {The best defense: hit the bishop.} 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5 Bd6 11. d4 {Keep the extra pawn and hold e5.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 {The Fried Liver.} Kxf7 7. Qf3+ Ke6 8. Nc3 *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 Bc5 {The Traxler.} 5. Bxf7+ {Take with the bishop: calmer than Nxf7.} *`,
      `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 b5 {The Ulvestad.} 6. Bf1 {The safe retreat.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nd4 {The Fritz.} 6. c3 *`),

    C('kia', "King's Indian Attack", 'w', 'Beginner',
      'Nf3, g3, Bg2, O-O, d3, Nbd2, e4. One setup against everything.',
      "Doesn't learn theory. Learns one setup and plays it against everyone.",
      `{The King's Indian Attack: the same setup against almost anything, then e5 and a kingside attack.}
1. e4 e6 2. d3 d5 3. Nd2 Nf6 4. Ngf3 c5 5. g3 Nc6 6. Bg2 Be7 7. O-O O-O 8. Re1 {Next: e5 and push on the kingside.} *
1. e4 c5 2. Nf3 e6 3. d3 Nc6 4. g3 d5 5. Nbd2 Nf6 6. Bg2 Be7 7. O-O O-O 8. Re1 *
1. e4 c6 2. d3 d5 3. Nd2 e5 4. Ngf3 Bd6 5. g3 Nf6 6. Bg2 O-O 7. O-O *`,
      `1. e4 e5 2. Nf3 Nc6 3. d3 Nf6 4. g3 d5 5. Nbd2 Be7 6. Bg2 O-O 7. O-O *`),

    T('mortimer', 'Mortimer Trap', 'b', 'In the Ruy Lopez, a quiet knight retreat sets up a queen check that wins a piece.',
      `{The Mortimer Trap: ...Ne7 looks passive, but if White grabs e5, a queen check wins the knight.}
1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d3 Ne7 {Looks like a mistake. It's bait.} 5. Nxe5? c6 {Hit the bishop.} 6. Ba4 Qa5+ {Check, and the e5 knight is attacked.} 7. c3 Qxe5 {You win a whole piece.} *`),
  );
})(window.OB = window.OB || {});
