// OpenBook course pack 3: more openings and traps.
// pgn = Essentials, mastery = extra lines for Full mastery. Moves are standard theory; notes are our own.
(function (OB) {
  'use strict';
  const C = (id, name, color, level, blurb, vibe, pgn, mastery = '') => ({ id, name, color, level, blurb, vibe, pgn, mastery });
  const T = (id, name, color, blurb, pgn) => ({ id: 'trap-' + id, name, color, level: 'Trap', kind: 'trap', blurb, pgn });

  OB.starterCourses.push(
    // ---------------- white ----------------
    C('four-knights', 'Scotch Four Knights', 'w', 'Beginner',
      '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4. Knights out, center open.',
      'Develops everything before doing anything. Somehow it works every time.',
      `{The Scotch Four Knights: bring both knights out, then open the center with d4.}
1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 {Open the center.} exd4 5. Nxd4 Bb4 6. Nxc6 bxc6 7. Bd3 {Protect e4.} d5 8. exd5 cxd5 9. O-O O-O 10. Bg5 {Pin the knight and pressure d5.} *
1. e4 e5 2. Nf3 Nc6 3. Nc3 Bc5 {Natural, but there's a trick.} 4. Nxe5 {The fork trick.} Nxe5 5. d4 {Fork the bishop and knight. You win the piece back with a great center.} *
1. e4 e5 2. Nf3 Nc6 3. Nc3 g6 4. d4 exd4 5. Nd5 {Jump in before the bishop reaches g7.} *`,
      `1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4 5. Nxd4 Bc5 6. Be3 Bb6 7. Nxc6 bxc6 8. Bd3 *
1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 Bb4 5. d5 {Kick the knight.} Ne7 6. Nxe5 *`),

    C('bishops-opening', "Bishop's Opening", 'w', 'Beginner',
      '1.e4 e5 2.Bc4. Aim at f7 before anything else.',
      "Skips the knight move because f7 isn't going to attack itself.",
      `{The Bishop's Opening: Bc4 first keeps f2-f4 and the Vienna ideas open.}
1. e4 e5 2. Bc4 Nf6 3. d3 {Solid: protect e4.} c6 4. Nf3 d5 5. Bb3 Bd6 6. Nc3 *
1. e4 e5 2. Bc4 Bc5 3. Nf3 d6 4. c3 {Prepare d4.} Nf6 5. d4 *
1. e4 e5 2. Bc4 Nc6 3. Nf3 {Back in the Italian.} *`,
      `1. e4 e5 2. Bc4 Nf6 3. d3 d5 4. exd5 Nxd5 5. Nf3 Nc6 6. O-O *`),

    C('danish', 'Danish Gambit', 'w', 'Spicy',
      '1.e4 e5 2.d4 exd4 3.c3. Two pawns for two bishops aiming at the king.',
      'Throws pawns at you like confetti. Will mate you or lose trying.',
      `{The Danish: give up two pawns for a huge lead in development and two raking bishops.}
1. e4 e5 2. d4 exd4 3. c3 dxc3 4. Bc4 {Offer a second pawn.} cxb2 5. Bxb2 {Two bishops aimed at f7 and g7.} d5 {The calm defense: give one pawn back.} 6. Bxd5 Nf6 7. Bxf7+ Kxf7 8. Qxd8 Bb4+ 9. Qd2 Bxd2+ 10. Nxd2 {An endgame where your pieces are active.} *
1. e4 e5 2. d4 exd4 3. c3 d5 {Black declines.} 4. exd5 Qxd5 5. cxd4 Nc6 6. Nf3 Bg4 7. Be2 *`),

    C('colle', 'Colle-Zukertort', 'w', 'Beginner',
      'd4, Nf3, e3, Bd3, b3, Bb2. One setup, a big kingside attack.',
      'Has played the same first eight moves since 2019 and is proud of it.',
      `{The Colle-Zukertort: build the setup, then attack with Ne5 and f4.}
1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. b3 Nc6 6. O-O Bd6 7. Bb2 O-O 8. Nbd2 {Next: Ne5 and f4.} *
1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. Bd3 O-O 5. O-O d6 6. Nbd2 *
1. d4 d5 2. Nf3 Bf5 3. e3 e6 4. Bd3 Bxd3 5. cxd3 {Recapture toward the center.} *`),

    C('queens-gambit', "Queen's Gambit", 'w', 'Intermediate',
      '1.d4 d5 2.c4. The classic. Answers to the QGD, QGA, Slav, Chigorin and Albin.',
      'Watched the show. Bought the board. Actually got good.',
      `{The Queen's Gambit: offer the c-pawn to pull Black's d-pawn away from the center.}
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 Nbd7 7. Rc1 c6 8. Bd3 {Classic setup. Castle and look for the minority attack.} *
1. d4 d5 2. c4 dxc4 3. e3 {Calm: win the pawn back with the bishop.} Nf6 4. Bxc4 e6 5. Nf3 c5 6. O-O a6 7. a4 {Stop ...b5 and keep your bishop on c4.} *
1. d4 d5 2. c4 c6 {The Slav.} 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 {Stop ...b5.} Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O *`,
      `1. d4 d5 2. c4 Nc6 {The Chigorin.} 3. Nf3 Bg4 4. cxd5 Bxf3 5. gxf3 Qxd5 6. e3 e5 7. Nc3 Bb4 8. Bd2 *
1. d4 d5 2. c4 e5 {The Albin Countergambit.} 3. dxe5 d4 4. Nf3 Nc6 5. g3 {Fianchetto. Don't play e3: that's the Lasker Trap.} *`),

    // ---------------- black ----------------
    C('slav', 'Slav Defense', 'b', 'Intermediate',
      '1.d4 d5 2.c4 c6. Solid like the QGD, but your light bishop stays free.',
      'Rock solid and slightly smug about it.',
      `{The Slav: support d5 with the c-pawn so your c8 bishop can still come out to f5.}
1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 {Bishop out first.} 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O *
1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Nh4 Bg6 {Keep the bishop. If Nxg6, recapture toward the center.} *
1. d4 d5 2. c4 c6 3. cxd5 cxd5 {The Exchange Slav.} 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5 *`,
      `1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 Bf5 5. cxd5 cxd5 6. Qb3 Nc6 {If Qxb7, then ...Bd7 and the queen is in trouble.} *
1. d4 d5 2. Bf4 Bf5 3. e3 e6 4. Bd3 Bxd3 5. Qxd3 Nf6 *`),

    C('nimzo', 'Nimzo-Indian Defense', 'b', 'Advanced',
      '1.d4 Nf6 2.c4 e6 3.Nc3 Bb4. Pin the knight, fight for e4.',
      'Plays like a grandmaster in the opening. Plays like a human after move 15.',
      `{The Nimzo-Indian: pin the c3 knight so White can't easily play e4. Often you trade bishop for knight and damage White's pawns.}
1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O Nc6 *
1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 {Avoid doubled pawns.} O-O 5. a3 Bxc3+ 6. Qxc3 d5 7. Nf3 dxc4 8. Qxc4 b6 {Bishop to b7 next.} *
1. d4 Nf6 2. c4 e6 3. Nf3 b6 {Against 3.Nf3: the Queen's Indian.} 4. g3 Ba6 {Hit c4.} 5. b3 Bb4+ 6. Bd2 Be7 *`,
      `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. f3 d5 5. a3 Bxc3+ 6. bxc3 c5 *
1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3 c5 6. e3 Nc6 *
1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O *`),

    C('dutch', 'Dutch Defense', 'b', 'Spicy',
      '1.d4 f5. Grab e4 and go for the kingside.',
      'Opens with a pawn move most coaches tell you not to make. Wins anyway.',
      `{The Leningrad Dutch: ...f5, ...g6, ...Bg7 and castle, then push ...e5 and attack.}
1. d4 f5 2. g3 Nf6 3. Bg2 g6 4. Nf3 Bg7 5. O-O O-O 6. c4 d6 7. Nc3 Qe8 {Prepare ...e5.} *
1. d4 f5 2. Nc3 Nf6 3. Bg5 d5 4. Bxf6 exf6 5. e3 c6 {Solid structure.} *
1. d4 f5 2. e4 {The Staunton Gambit.} fxe4 3. Nc3 Nf6 4. Bg5 Nc6 {Hit d4.} *`,
      `1. d4 f5 2. c4 Nf6 3. Nc3 g6 *
1. d4 f5 2. Bg5 h6 3. Bh4 g5 4. Bg3 Nf6 *`),

    C('pirc', 'Pirc Defense', 'b', 'Intermediate',
      '1.e4 d6 2.d4 Nf6 3.Nc3 g6. Let White take the center, then hit it.',
      "Doesn't believe in the center. Believes in counterattacks.",
      `{The Pirc: fianchetto, castle, then hit the center with ...e5 or ...c5.}
1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 {The Austrian Attack.} Bg7 5. Nf3 O-O 6. Bd3 Na6 {Head for c5 or b4.} *
1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2 b5 {Queenside play first.} *
1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O c6 *`,
      `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Bg5 Bg7 5. Qd2 h6 *`),

    C('najdorf', 'Sicilian Najdorf', 'b', 'Advanced',
      '1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6. The world champion favorite.',
      'Has seen every engine line. Still blunders on move 20, but stylishly.',
      `{The Najdorf: ...a6 is a flexible waiting move. Next comes ...e5 or ...e6 depending on White's setup.}
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 {The English Attack: race to attack first.} *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 e6 7. f4 Be7 8. Qf3 Qc7 9. O-O-O Nbd7 *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be2 e5 7. Nb3 Be7 8. O-O O-O *`,
      `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bc4 e6 7. Bb3 b5 8. O-O Be7 *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. f3 e5 7. Nb3 Be6 8. Be3 Be7 *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. h3 e5 7. Nde2 h5 *
1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Qxd7 *
1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 Nc6 *`),

    C('counter-english', 'Counter the English', 'b', 'Intermediate',
      'Meet 1.c4 with 1...e5: a reversed Sicilian with an extra tempo for White, and you know the plans.',
      "Sees 1.c4 and doesn't panic.",
      `{Against the English, 1...e5 takes the center. Treat it like a Sicilian with the colors reversed.}
1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2 Nb6 6. Nf3 Nc6 7. O-O Be7 *
1. c4 e5 2. g3 Nf6 3. Bg2 d5 4. cxd5 Nxd5 5. Nc3 Nb6 *
1. c4 e5 2. Nf3 e4 {Kick the knight.} 3. Nd4 Nc6 *`),

    // ---------------- traps ----------------
    T('stafford', 'Stafford Gambit Trap', 'b', 'Give up a pawn, then mate the king on e2 if White grabs your queen.',
      `{The Stafford Gambit is a trap-filled reply to the Petrov. Here White pins your knight and walks into mate.}
1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6!? {The gambit.} 4. Nxc6 dxc6 5. d3 Bc5 6. Bg5?? {Looks natural: it pins the knight to your queen.} Nxe4! {Ignore the pin.}
7. Bxd8 {White takes your queen...} Bxf2+ 8. Ke2 Bg4# {...and gets mated by two bishops and a knight.} *`),
    T('kieninger', 'Kieninger Trap', 'b', 'The Budapest Gambit trap: a knight check that ends in mate.',
      `{In the Budapest Gambit, if White grabs your bishop on b4 at the wrong moment, a knight lands on d3 with mate.}
1. d4 Nf6 2. c4 e5 {The Budapest Gambit.} 3. dxe5 Ng4 4. Bf4 Nc6 5. Nf3 Bb4+ 6. Nbd2 Qe7 7. a3 Ngxe5 {Win the pawn back.} 8. axb4?? Nd3# {Smothered by White's own pieces.} *`),
    T('siberian', 'Siberian Trap', 'b', 'In the Smith-Morra, a knight jump wins the queen or mates.',
      `{A famous trap against the Smith-Morra Gambit. If White kicks your knight with h3, ...Nd4 hits the queen and threatens mate on h2.}
1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Qc7 7. O-O Nf6 8. Qe2 Ng4 {Eyes h2 with the queen.} 9. h3?? Nd4! {Hit the queen. If it moves, ...Qh2 is mate.} *`),
  );
})(window.OB = window.OB || {});
