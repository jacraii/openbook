// OpenBook course pack 2: counter courses and more openings.
// pgn = Essentials, mastery = extra lines for Full mastery. Moves are standard theory; notes are our own.
(function (OB) {
  'use strict';
  const C = (id, name, color, level, blurb, vibe, pgn, mastery = '') => ({ id, name, color, level, blurb, vibe, pgn, mastery });

  OB.starterCourses.push(
    // ---------------- counter courses ----------------
    C('counter-london', 'Counter the London', 'b', 'Beginner',
      'Your plan against 1.d4 and 2.Bf4: hit d4 with ...c5 and develop fast.',
      'Tired of facing the same setup every game. Came with a plan.',
      `{Against the London, strike the center with ...c5 and get your pieces out before White's setup is complete.}
1. d4 d5 2. Bf4 Nf6 3. e3 c5 {Hit d4 right away.} 4. c3 Nc6 5. Nd2 e6 6. Ngf3 Bd6 {Offer the bishop trade.} 7. Bg3 O-O 8. Bd3 b6 {Your light bishop goes to b7, and ...Qc7 or ...Ne7 come next.} *
1. d4 d5 2. Bf4 Nf6 3. Nf3 c5 4. e3 Nc6 5. c3 e6 6. Nbd2 Bd6 7. Bg3 O-O {Same setup, same plan.} *
1. d4 Nf6 2. Bf4 g6 {A King's Indian setup works great too.} 3. e3 Bg7 4. Nf3 O-O 5. Be2 d6 6. h3 c5 {Hit d4 once you're castled.} *`,
      `1. d4 d5 2. Bf4 Nf6 3. e3 c5 4. Nf3 Nc6 5. Nbd2 cxd4 6. exd4 Bf5 {Copy the bishop move. White's e-pawn is gone, so this is fine.} *
1. d4 d5 2. Bf4 Nf6 3. Nc3 e6 {Against the Jobava setup: solid.} 4. e3 Bd6 5. Bg3 O-O *`),

    C('counter-caro', 'Counter the Caro-Kann', 'w', 'Intermediate',
      'Beat 1...c6 with the Advance: grab space and squeeze.',
      'Refuses to let the Caro-Kann player have a calm life.',
      `{The Advance Variation: push e5, take space, develop calmly and use your extra room.}
1. e4 c6 2. d4 d5 3. e5 {Grab space and lock the center.} Bf5 4. Nf3 {The calm Short Variation.} e6 5. Be2 c5 6. Be3 {Defend d4 with a piece.} Nd7 7. O-O *
1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 Ne7 6. O-O c5 7. c3 {Keep the chain solid.} *
1. e4 c6 2. d4 d5 3. e5 c5 {Black hits back at once.} 4. dxc5 {Take it and develop fast.} Nc6 5. Nf3 Bg4 6. Bb5 {Pin and pressure.} *`,
      `1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 Nd7 6. O-O h6 7. Nbd2 {Head for Nb3 or c4.} *
1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3 cxd4 7. Nxd4 {Your knight jumps to the center and eyes the f5 bishop.} *`),

    C('counter-scandinavian', 'Counter the Scandinavian', 'w', 'Beginner',
      '1.e4 d5 2.exd5: take the pawn and chase the queen with tempo.',
      'Sees the queen come out early and says thank you.',
      `{Against the Scandinavian, develop with tempo on Black's queen and build a big center.}
1. e4 d5 2. exd5 Qxd5 3. Nc3 {Develop and hit the queen.} Qa5 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Bd2 {Unpin the knight.} c6 8. Qe2 {Next: O-O-O and attack.} *
1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd6 4. d4 Nf6 5. Nf3 a6 6. g3 {Fianchetto: the bishop on g2 is perfect against this setup.} *
1. e4 d5 2. exd5 Nf6 {Black wants the pawn back with the knight.} 3. d4 Nxd5 4. Nf3 g6 5. c4 {Kick the knight and take the center.} Nb6 6. Nc3 *`,
      `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd8 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Qe2 {Castle long next.} *
1. e4 d5 2. exd5 Nf6 3. d4 Bg4 {The Portuguese Gambit.} 4. f3 Bf5 5. c4 {Keep the pawn and take space.} *`),

    C('counter-french', 'Counter the French', 'w', 'Intermediate',
      'The Advance French: push e5 and fight for d4.',
      'Takes all the space on the board and dares the French player to do something about it.',
      `{Against the French, the Advance gains space. Your whole game is about holding d4 and e5.}
1. e4 e6 2. d4 d5 3. e5 {Grab space.} c5 4. c3 {Support d4 with a pawn.} Nc6 5. Nf3 Qb6 6. a3 {Prepare b4 to grab queenside space.} c4 7. Nbd2 {Head for Nf1 and a kingside setup.} *
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Bd7 6. a3 {Same idea: b4 next.} *`,
      `1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Bd7 6. Be2 {Calm: castle, then decide.} *`),

    C('counter-vienna', 'Counter the Vienna', 'b', 'Intermediate',
      '1.e4 e5 2.Nc3 Nf6: meet the Vienna head on.',
      'Knows exactly what f4 is coming, and has a counterpunch ready.',
      `{Against the Vienna, ...Nf6 and ...d5 at the right moment is the cleanest answer.}
1. e4 e5 2. Nc3 Nf6 3. f4 d5 {Strike the center: best against the Vienna Gambit.} 4. fxe5 Nxe4 5. Nf3 Be7 6. d4 O-O 7. Bd3 f5 {Support your centralized knight.} 8. exf6 Bxf6 *
1. e4 e5 2. Nc3 Nf6 3. g3 d5 {Same punch.} 4. exd5 Nxd5 5. Bg2 Nxc3 6. bxc3 Bd6 *
1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 {Take the pawn: the fork trick.} 4. Qh5 Nd6 5. Bb3 Nc6 6. Nb5 g6 7. Qf3 f5 8. Qd5 Qe7 9. Nxc7+ Kd8 10. Nxa8 b6 {The wild Frankenstein-Dracula: you'll trap the a8 knight and get great play.} *`,
      `1. e4 e5 2. Nc3 Nf6 3. Nf3 Nc6 {Four Knights.} 4. Bb5 Bb4 5. O-O O-O 6. d3 d6 *`),

    C('counter-e4-e5', '1...e5 for Black', 'b', 'Intermediate',
      'A full 1.e4 e5 repertoire: Two Knights, Berlin and more.',
      'Plays classical chess and has an answer for every gambit you know.',
      `{A complete answer to 1.e4 with 1...e5. Develop knights early and hit e4.}
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 {The Two Knights: counterattack e4.} 4. d3 Be7 5. O-O O-O 6. Re1 d6 7. c3 Na5 {Chase the bishop off its best diagonal.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 {Don't take with the knight! Hit the bishop instead.} 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5 Bd6 {You're a pawn down, but your pieces are flying.} *
1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 {The Berlin.} 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8 {The Berlin endgame: famously hard to crack.} *
1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Nb6 *`,
      `1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Nf3 Be7 *
1. e4 e5 2. f4 exf4 3. Nf3 d5 {The modern way against the King's Gambit.} 4. exd5 Nf6 *
1. e4 e5 2. Bc4 Nf6 3. d3 c6 4. Nf3 d5 {Take the center.} *
1. e4 e5 2. d4 exd4 3. Qxd4 Nc6 {Kick the queen.} 4. Qe3 Nf6 *`),

    // ---------------- white openings ----------------
    C('alapin', 'Alapin Sicilian', 'w', 'Beginner',
      '1.e4 c5 2.c3. The no-theory way to play against the Sicilian.',
      "Doesn't want to learn 40 moves of Najdorf theory. Respect.",
      `{The Alapin: 2.c3 prepares d4 so you get a big pawn center against the Sicilian.}
1. e4 c5 2. c3 {Prepare d4.} Nf6 3. e5 Nd5 4. d4 cxd4 5. Nf3 Nc6 6. cxd4 d6 7. Bc4 Nb6 8. Bb5 {Pin and keep the center.} *
1. e4 c5 2. c3 d5 3. exd5 Qxd5 4. d4 Nf6 5. Nf3 Bg4 6. Be2 e6 7. O-O Nc6 8. h3 {Ask the bishop.} *
1. e4 c5 2. c3 e6 3. d4 d5 4. exd5 exd5 5. Nf3 Nc6 6. Bb5 *`,
      `1. e4 c5 2. c3 d6 3. d4 Nf6 4. Bd3 {Protect e4 and keep the center.} *
1. e4 c5 2. c3 Nc6 3. d4 d5 4. exd5 Qxd5 5. Nf3 Bg4 6. Be2 cxd4 7. cxd4 e6 8. Nc3 {Develop with tempo on the queen.} *
1. e4 c5 2. c3 g6 3. d4 cxd4 4. cxd4 d5 5. e5 {Grab space.} *
1. e4 c5 2. c3 e5 3. Nf3 Nc6 4. Bc4 {The d5 square is weak now.} *`),

    C('smith-morra', 'Smith-Morra Gambit', 'w', 'Spicy',
      '1.e4 c5 2.d4 cxd4 3.c3. Give a pawn, get a lead in development.',
      'Will sacrifice a pawn on move three just to make you uncomfortable.',
      `{The Smith-Morra: give the c-pawn for fast development and open lines.}
1. e4 c5 2. d4 cxd4 3. c3 {Offer the pawn.} dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O Nf6 8. Qe2 Be7 9. Rd1 {Rooks on the open files. Black's d6 pawn is a target.} *
1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 e6 5. Nf3 a6 6. Bc4 b5 7. Bb3 {Keep the bishop on the long diagonal.} *
1. e4 c5 2. d4 cxd4 3. c3 Nf6 {Declined.} 4. e5 Nd5 5. Qxd4 e6 6. Nf3 *`,
      `1. e4 c5 2. d4 cxd4 3. c3 d5 4. exd5 Qxd5 5. cxd4 Nc6 6. Nf3 *
1. e4 c5 2. d4 cxd4 3. c3 d3 {Black gives the pawn back.} 4. Bxd3 Nc6 5. Nf3 *`),

    C('evans', 'Evans Gambit', 'w', 'Spicy',
      '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4. The Italian with rocket boosters.',
      "Thinks the Italian is too slow and fixed it with a pawn sacrifice.",
      `{The Evans: give the b-pawn to gain time for c3 and d4.}
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 {Offer the pawn.} Bxb4 5. c3 {Kick the bishop and prepare d4.} Ba5 6. d4 exd4 7. O-O {Your development and center are worth more than the pawn.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 d6 7. Qb3 {Pressure on f7.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bb6 {Declined.} 5. a4 a6 6. Nc3 *`,
      `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Be7 6. d4 *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Bc5 6. d4 exd4 7. O-O d6 8. cxd4 Bb6 9. Nc3 *`),

    C('jobava', 'Jobava London', 'w', 'Intermediate',
      '1.d4 d5 2.Nc3 and 3.Bf4. The London, but with attitude.',
      'The London player who started going to the gym.',
      `{The Jobava: Nc3 and Bf4. Ideas like Nb5 and a kingside pawn storm come fast.}
1. d4 d5 2. Nc3 Nf6 3. Bf4 e6 4. Nb5 {Hit c7.} Na6 5. e3 *
1. d4 d5 2. Nc3 Nf6 3. Bf4 Bf5 4. f3 {Prepare g4.} e6 5. g4 Bg6 6. h4 {Go after the bishop.} *
1. d4 d5 2. Nc3 Nf6 3. Bf4 c6 4. e3 Bf5 5. f3 *`,
      `1. d4 Nf6 2. Nc3 g6 3. Bf4 Bg7 4. e3 d6 5. Qd2 {Castle long and attack.} *`),

    C('trompowsky', 'Trompowsky Attack', 'w', 'Intermediate',
      '1.d4 Nf6 2.Bg5. Annoy them on move two.',
      'Pins your knight before you finish saying good luck.',
      `{The Trompowsky: 2.Bg5 takes the opponent out of their usual theory right away.}
1. d4 Nf6 2. Bg5 Ne4 3. Bf4 c5 4. f3 Qa5+ 5. c3 Nf6 6. d5 {Grab space.} *
1. d4 Nf6 2. Bg5 Ne4 3. Bf4 d5 4. e3 c5 5. Bd3 Nf6 6. c3 *
1. d4 Nf6 2. Bg5 e6 3. e4 h6 4. Bxf6 Qxf6 5. Nc3 {A big center for the bishop.} *
1. d4 Nf6 2. Bg5 d5 3. Bxf6 exf6 4. e3 {Black's pawns are doubled.} *`,
      `1. d4 Nf6 2. Bg5 c5 3. Bxf6 gxf6 4. d5 Qb6 5. Qc1 {Hold b2.} *
1. d4 Nf6 2. Bg5 g6 3. Bxf6 exf6 4. e3 *`),

    C('catalan', 'Catalan', 'w', 'Advanced',
      '1.d4 Nf6 2.c4 e6 3.g3. Long-diagonal pressure, world-champion style.',
      'Plays for a microscopic edge and wins anyway.',
      `{The Catalan: d4, c4 and a bishop on g2 that pressures the queenside for the whole game.}
1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O dxc4 7. Qc2 {Win back c4.} a6 8. Qxc4 b5 9. Qc2 Bb7 10. Bd2 *
1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 c5 6. O-O Nc6 7. Qa4 *
1. d4 Nf6 2. c4 e6 3. g3 Bb4+ 4. Bd2 Be7 5. Bg2 d5 6. Nf3 O-O 7. O-O *`,
      `1. d4 Nf6 2. c4 e6 3. g3 c5 4. d5 exd5 5. cxd5 d6 6. Nc3 g6 7. Bg2 *
1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nf3 d6 6. O-O *`),

    C('reti', 'Réti Opening', 'w', 'Intermediate',
      '1.Nf3 and 2.c4. Flexible, sneaky, hypermodern.',
      'Never commits to anything. Not in chess, not in life.',
      `{The Réti: Nf3, c4, g3 and Bg2. You attack the center from the sides.}
1. Nf3 d5 2. c4 {Hit d5 from the side.} d4 3. e3 Nc6 4. exd4 Nxd4 5. Nxd4 Qxd4 6. Nc3 {Develop with tempo.} *
1. Nf3 d5 2. c4 e6 3. g3 Nf6 4. Bg2 Be7 5. O-O O-O 6. b3 {Both bishops on long diagonals.} *
1. Nf3 d5 2. c4 c6 3. b3 Nf6 4. g3 Bf5 5. Bg2 e6 6. O-O *`,
      `1. Nf3 d5 2. c4 dxc4 3. e3 Nf6 4. Bxc4 e6 5. O-O *
1. Nf3 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. O-O *
1. Nf3 c5 2. c4 Nc6 3. g3 *`),

    // ---------------- black openings ----------------
    C('petroff', 'Petroff Defense', 'b', 'Intermediate',
      '1.e4 e5 2.Nf3 Nf6. The solid wall against 1.e4.',
      'Draws on purpose. Wins by accident.',
      `{The Petroff: answer 2.Nf3 by hitting e4 right back. Very solid.}
1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 {Kick the knight first! Taking on e4 now runs into Qe2.} 4. Nf3 Nxe4 5. d4 d5 6. Bd3 Nc6 7. O-O Be7 8. c4 Nb4 9. Be2 O-O *
1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. Nc3 Nxc3 6. dxc3 Be7 7. Be3 Nc6 8. Qd2 Be6 9. O-O-O Qd7 *
1. e4 e5 2. Nf3 Nf6 3. d4 Nxe4 4. Bd3 d5 5. Nxe5 Nd7 6. Nxd7 Bxd7 7. O-O Bd6 *`,
      `1. e4 e5 2. Nf3 Nf6 3. Nc3 Nc6 4. Bb5 Bb4 5. O-O O-O 6. d3 d6 *
1. e4 e5 2. Nf3 Nf6 3. Bc4 Nxe4 4. Nc3 Nxc3 5. dxc3 f6 {Shut out the c4 bishop's target on f7.} *`),

    C('alekhine', 'Alekhine Defense', 'b', 'Spicy',
      '1.e4 Nf6. Bait the pawns forward, then attack them.',
      "Lets you build a huge center just to watch it fall over.",
      `{The Alekhine: provoke White's pawns forward, then undermine them.}
1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. Nf3 Bg4 5. Be2 e6 6. O-O Be7 7. h3 Bh5 8. c4 Nb6 *
1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4 Nb6 5. f4 {The Four Pawns Attack.} dxe5 6. fxe5 Nc6 7. Be3 Bf5 8. Nc3 e6 *
1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4 Nb6 5. exd6 exd6 6. Nc3 Be7 *`,
      `1. e4 Nf6 2. e5 Nd5 3. c4 Nb6 4. c5 Nd5 5. Bc4 e6 *
1. e4 Nf6 2. Nc3 d5 3. exd5 Nxd5 4. Bc4 Nb6 5. Bb3 c5 6. d3 Nc6 *`),

    C('grunfeld', 'Grünfeld Defense', 'b', 'Advanced',
      '1.d4 Nf6 2.c4 g6 3.Nc3 d5. Let them build a center, then smash it.',
      'Computer brain. Gives up the center on purpose and somehow wins it back.',
      `{The Grünfeld: ...d5 invites White to build a big center, then your g7 bishop and ...c5 attack it.}
1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 {Pressure on d4.} *
1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7 5. e3 c5 6. dxc5 Qa5 7. Rc1 dxc4 8. Bxc4 O-O *
1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6 *`,
      `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4 Qa5+ 11. Bd2 Qxa2 12. O-O Bg4 *
1. d4 Nf6 2. c4 g6 3. f3 d5 4. cxd5 Nxd5 5. e4 Nb6 6. Nc3 Bg7 *
1. d4 Nf6 2. c4 g6 3. g3 c6 4. Bg2 d5 5. cxd5 cxd5 6. Nc3 Bg7 *`),

    C('benoni', 'Modern Benoni', 'b', 'Spicy',
      '1.d4 Nf6 2.c4 c5 3.d5 e6. Unbalance everything.',
      'Hates draws. Will make the position messy on purpose.',
      `{The Modern Benoni: an unbalanced pawn structure, a queenside majority and a monster bishop on g7.}
1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. Nf3 Bg7 8. Be2 O-O 9. O-O Re8 {Pressure on e4.} *
1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. Nf3 g6 7. g3 Bg7 8. Bg2 O-O 9. O-O Re8 *
1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. f4 Bg7 8. Bb5+ Nfd7 {The right knight: keep the other one for c6 or a6.} *`,
      `1. d4 Nf6 2. c4 c5 3. Nf3 cxd4 4. Nxd4 e6 5. Nc3 Bb4 *
1. d4 Nf6 2. Nf3 c5 3. d5 e6 4. c4 exd5 5. cxd5 d6 6. Nc3 g6 *`),

    C('tarrasch', 'Tarrasch Defense', 'b', 'Intermediate',
      '1.d4 d5 2.c4 e6 3.Nc3 c5. Free pieces in exchange for an isolated pawn.',
      'Believes active pieces beat a perfect pawn structure. Usually right.',
      `{The Tarrasch: ...c5 gives you free development. You may get an isolated d-pawn, but your pieces are active.}
1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3 Nc6 6. g3 Nf6 7. Bg2 Be7 8. O-O O-O 9. Bg5 cxd4 10. Nxd4 h6 *
1. d4 d5 2. c4 e6 3. Nc3 c5 4. e3 Nf6 5. Nf3 Nc6 *
1. d4 d5 2. c4 e6 3. Nf3 c5 4. cxd5 exd5 5. g3 Nc6 6. Bg2 Nf6 7. O-O Be7 *`),

    C('qga', "Queen's Gambit Accepted", 'b', 'Beginner',
      '1.d4 d5 2.c4 dxc4. Take the pawn, give it back, develop freely.',
      'Takes the free pawn every time. No regrets.',
      `{The QGA: take on c4, then develop and hit the center with ...c5. Don't try to keep the pawn at all costs.}
1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 c5 6. O-O a6 7. dxc5 Bxc5 8. Qxd8+ Kxd8 {Queens off, and your king is fine in the middle.} *
1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 c5 6. O-O a6 7. a4 Nc6 8. Qe2 cxd4 9. Rd1 Be7 10. exd4 O-O *
1. d4 d5 2. c4 dxc4 3. e4 e5 {Hit back in the center.} 4. Nf3 exd4 5. Bxc4 Nc6 6. O-O Be6 *`,
      `1. d4 d5 2. c4 dxc4 3. e3 Nf6 4. Bxc4 e6 5. Nf3 c5 6. O-O a6 *`),

    C('traxler', 'Traxler Counterattack', 'b', 'Spicy',
      'Two Knights with 4...Bc5!? Ignore the fork and attack the king.',
      'Sees a fork on f7 and responds by attacking the king. Absolute chaos.',
      `{The Traxler: when White plays Ng5, you ignore the threat on f7 and go straight for the king.}
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 Bc5 {Ignore the threat!} 5. Nxf7 Bxf2+ {Counter-sacrifice.} 6. Kxf2 Nxe4+ {The king is dragged out.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 Bc5 5. Bxf7+ Ke7 {Your king is safe enough, and the bishop on f7 gets kicked.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 Bc5 5. d4 d5 {Strike back in the center.} *`),
  );
})(window.OB = window.OB || {});
