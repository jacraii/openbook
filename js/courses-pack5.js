// OpenBook course pack 5. pgn = Essentials, mastery = Full mastery extras. Moves are standard theory; notes are our own.
(function (OB) {
  'use strict';
  const C = (id, name, color, level, blurb, vibe, pgn, mastery = '') => ({ id, name, color, level, blurb, vibe, pgn, mastery });

  OB.starterCourses.push(
    C('budapest', 'Budapest Gambit', 'b', 'Spicy',
      '1.d4 Nf6 2.c4 e5. Throw a pawn at 1.d4 players and win it back with interest.',
      'Did not study the Queen\'s Gambit. Made the opponent study the Budapest instead.',
      `{The Budapest: give the e-pawn, then hunt it down with ...Ng4, ...Nc6 and ...Qe7. Most 1.d4 players have never seen it.}
1. d4 Nf6 2. c4 e5 3. dxe5 Ng4 4. Bf4 Nc6 5. Nf3 Bb4+ 6. Nbd2 Qe7 7. a3 Ngxe5 8. Nxe5 (8. axb4?? {Grabs the bishop and walks into mate. The e2 pawn is pinned by your queen.} Nd3#) Nxe5 9. e3 Bxd2+ 10. Qxd2 d6 {Pawn back, safe king, easy game.} *
1. d4 Nf6 2. c4 e5 3. dxe5 Ng4 4. Nf3 Bc5 {Aim at f2 first.} 5. e3 Nc6 6. Be2 Ngxe5 7. Nxe5 Nxe5 8. O-O O-O 9. Nc3 Re8 {The rook joins. ...Re6-h6 ideas later.} *
1. d4 Nf6 2. c4 e5 3. dxe5 Ng4 4. e4 {White gives the pawn back for the center.} Nxe5 5. f4 Nec6 6. Be3 Bb4+ 7. Nc3 Qe7 8. Bd3 Bxc3+ {Give the bishop to wreck the pawns.} 9. bxc3 Na6 {The knight heads to c5 and hits d3 and e4.} *`,
      `1. d4 Nf6 2. c4 e5 3. dxe5 Ng4 4. Bf4 Nc6 5. Nf3 Bb4+ 6. Nbd2 Qe7 7. e3 Ngxe5 8. Nxe5 Nxe5 9. Be2 O-O 10. O-O d6 *`),

    C('benko', 'Benko Gambit', 'b', 'Advanced',
      '1.d4 Nf6 2.c4 c5 3.d5 b5. A pawn for open lines on the queenside that last all game.',
      'Down a pawn on move 5 and somehow it is the opponent who is sweating.',
      `{The Benko: give the b-pawn, put rooks on a8 and b8, and push on the open files. Even endgames are nice for Black.}
1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. bxa6 Bxa6 6. Nc3 d6 7. e4 Bxf1 {Trade the bishop so White's king can't castle.} 8. Kxf1 g6 9. g3 Bg7 10. Kg2 O-O 11. Nf3 Nbd7 {Next: ...Qa5, ...Rfb8. The a- and b-files are yours.} *
1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. b6 {White gives the pawn back.} e6 6. Nc3 Nxd5 7. Nxd5 exd5 8. Qxd5 Nc6 {You are behind in pawns for a moment, ahead in development for good.} *
1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. e3 g6 6. Nc3 Bg7 7. a4 O-O *`),

    C('sveshnikov', 'Sicilian Sveshnikov', 'b', 'Advanced',
      '1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5. Kick the knight, take space, fight.',
      'Accepted a hole on d5 because the engine said it was fine.',
      `{The Sveshnikov: ...e5 kicks the d4 knight. You get a hole on d5 but a lot of space and active pieces.}
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 6. Ndb5 d6 7. Bg5 a6 8. Na3 b5 9. Bxf6 gxf6 {Ugly pawns, two bishops, open g-file.} 10. Nd5 f5 11. Bd3 Be6 *
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 6. Ndb5 d6 7. Bg5 a6 8. Na3 b5 9. Nd5 Be7 10. Bxf6 Bxf6 11. c3 O-O 12. Nc2 Bg5 {The bad bishop becomes a good one on g5.} *
1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 6. Ndb5 d6 7. Nd5 Nxd5 8. exd5 Ne7 9. c4 Ng6 {Then ...a6 kicks the b5 knight.} *
1. e4 c5 2. Nf3 Nc6 3. Bb5 {The Rossolimo dodges the main line.} g6 4. Bxc6 dxc6 5. d3 Bg7 6. h3 Nf6 7. Nc3 O-O 8. Be3 b6 *`),

    C('modern', 'Modern Defense', 'b', 'Intermediate',
      '1.e4 g6 2.d4 Bg7. Let White take the center, then hit it from the side.',
      'Fianchettoes on move one. Has never been in book past move three. Does not care.',
      `{The Modern: no ...Nf6 yet, so you keep options like ...c6, ...a6-b5 or ...e5. The g7 bishop does the heavy lifting.}
1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 {The plan: ...b5, ...Bb7, ...Nd7 and hit e4.} 5. Qd2 b5 6. f3 Nd7 *
1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f4 a6 5. Nf3 b5 6. Bd3 Bb7 *
1. e4 g6 2. d4 Bg7 3. c4 d6 4. Nc3 Nc6 5. Be3 e5 6. d5 Nce7 {Closed center: ...f5 is your break.} *
1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. Be2 Nf6 5. O-O O-O 6. c3 c6 *`),

    C('queens-indian', "Queen's Indian Defense", 'b', 'Intermediate',
      '1.d4 Nf6 2.c4 e6 3.Nf3 b6. Control e4 with a bishop from far away.',
      'Plays for a draw with white and black and is happy about both.',
      `{The Queen's Indian: ...b6 and a bishop on b7 or a6. Solid, tidy, and hard to beat.}
1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3 Ba6 {Hit c4 so White has to spend a move.} 5. b3 Bb4+ 6. Bd2 Be7 7. Bg2 c6 8. Bc3 d5 9. Ne5 Nfd7 10. Nxd7 Nxd7 11. Nd2 O-O *
1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3 Bb7 5. Bg2 Be7 6. O-O O-O 7. Nc3 Ne4 {Trade a pair and the position gets easy.} *
1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. a3 Bb7 5. Nc3 d5 6. cxd5 Nxd5 7. Qc2 Nxc3 8. bxc3 Be7 9. e4 O-O 10. Bd3 c5 {Hit the center right away.} *
1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. e3 Bb7 5. Bd3 Be7 6. O-O O-O 7. Nc3 d5 *`),

    C('grand-prix', 'Grand Prix Attack', 'w', 'Spicy',
      '1.e4 c5 2.Nc3 and 3.f4. Skip the Sicilian theory and go for the king.',
      'Did not learn 40 moves of Najdorf. Pushed the f-pawn instead.',
      `{The Grand Prix: f4, Nf3, Bc4 or Bb5, castle, then Qe1-h4 and f5. A direct attack with little theory.}
1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4 e6 6. f5 {Open the f-file right away.} Nge7 7. fxe6 dxe6 8. d3 O-O 9. O-O *
1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4 d6 6. O-O Nf6 7. d3 O-O 8. Qe1 {The queen swings to h4 next.} *
1. e4 c5 2. Nc3 d6 3. f4 Nf6 4. Nf3 g6 5. Bc4 Bg7 6. d3 O-O 7. O-O *
1. e4 c5 2. Nc3 e6 3. f4 d5 4. Nf3 dxe4 5. Nxe4 {Your pieces come out fast.} *`),

    C('bird', "Bird's Opening", 'w', 'Beginner',
      '1.f4. Grab e5 from the side and build a kingside attack.',
      'Opened 1.f4 to make the opponent think for themselves.',
      `{The Bird: f4, Nf3, e3, b3 and Bb2. The b2 bishop and the f4 pawn both point at e5.}
1. f4 d5 2. Nf3 Nf6 3. e3 g6 4. b3 Bg7 5. Bb2 O-O 6. Be2 c5 7. O-O *
1. f4 e5 {From's Gambit: Black throws a pawn at you.} 2. fxe5 d6 3. exd6 Bxd6 4. Nf3 (4. Nc3? {Now ...Qh4+ 5.g3 Bxg3+ 6.hxg3 Qxg3 is mate. Nf3 is the move: it guards h4.}) g5 5. d4 g4 6. Ne5 {Block the bishop and keep the pawn.} *
1. f4 Nf6 2. Nf3 g6 3. e3 Bg7 4. Be2 O-O 5. O-O d6 6. d3 *
1. f4 d5 2. Nf3 g6 3. e3 Bg7 4. d4 Nf6 5. Bd3 O-O 6. O-O c5 7. c3 *`),

    C('stonewall', 'Stonewall Attack', 'w', 'Beginner',
      '1.d4, e3, Bd3, f4 and Ne5. One setup, then a straight attack on the king.',
      'Same four moves every game. 60% win rate under 1200.',
      `{The Stonewall: pawns on c3, d4, e3, f4. Knight to e5, then Qf3 or Rf3-h3 at the king.}
1. d4 d5 2. e3 Nf6 3. Bd3 e6 4. f4 c5 5. c3 Nc6 6. Nf3 Bd6 7. O-O O-O 8. Ne5 {The knight lands on e5 for the whole game.} *
1. d4 d5 2. e3 Nf6 3. Bd3 c5 4. c3 Nc6 5. f4 Bg4 6. Nf3 e6 7. O-O Bd6 8. h3 {Ask the pinning bishop right away. ...Bxf3 gives you the bishop pair.} *
1. d4 d5 2. e3 Bf5 {Black stops Bd3.} 3. Bd3 Bxd3 4. Qxd3 e6 5. Qb5+ {Check, and b7 is loose.} Nd7 6. Qxb7 {A free pawn. Black gets some play on the b-file, but you are just up material.} *
1. d4 Nf6 2. e3 g6 3. Bd3 Bg7 4. f4 d6 5. Nf3 O-O 6. O-O *`)
  );
})(window.OB = window.OB || {});
