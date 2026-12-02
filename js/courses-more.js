// OpenBook: more openings. Moves are standard theory; notes and "vibe" lines are our own.
(function (OB) {
  'use strict';
  OB.starterCourses.push(
    {
      id: 'scotch',
      name: 'Scotch Game',
      color: 'w',
      level: 'Beginner',
      blurb: '1.e4 e5 2.Nf3 Nc6 3.d4. Blow the center open on move three.',
      vibe: 'Refuses to wait. Opens the center before the opponent has finished their coffee.',
      pgn: `{The Scotch: open the center at once with d4. Clear plans, open lines, fast development.}
1. e4 e5 2. Nf3 Nc6 3. d4 {Challenge e5 right now instead of building up slowly.} exd4
4. Nxd4 {Your knight sits in the center. Black has to decide how to fight it.} Bc5
  (4... Nf6 {Black counterattacks e4.} 5. Nxc6 {Trade first so the knight can't come back to c6 later.} bxc6 6. e5 {Kick the f6 knight.} Qe7 {Pinning your e5 pawn to the queen.} 7. Qe2 {Unpin. Now e5 is safe.} Nd5 8. c4 {Kick the knight again and grab space.})
  (4... Nxd4 5. Qxd4 {Your queen is centralized and hard to chase. Develop next with Nc3 and Be3.})
5. Be3 {Defend the knight and develop.} Qf6 {Black piles up on d4.}
6. c3 {Now d4 is rock solid.} Nge7
7. Bc4 {Every piece comes out to its best square. Castle next.} *`,
    },
    {
      id: 'vienna',
      name: 'Vienna Game',
      color: 'w',
      level: 'Intermediate',
      blurb: '1.e4 e5 2.Nc3. A sneaky knight move that sets up an f4 punch.',
      vibe: 'Looks innocent, then plays f4 out of nowhere. Has a secret playlist called "gambits".',
      pgn: `{The Vienna: Nc3 first, then f4 to attack e5. You get King's Gambit energy with less risk.}
1. e4 e5 2. Nc3 {Protect e4 and keep the f-pawn free to push.} Nf6
  (2... Nc6 3. Bc4 {Aim at f7.} Nf6 4. d3 {Solid: protect e4.} Bc5 5. f4 {The Vienna push. Open the f-file toward Black's king.} d6 6. Nf3)
  (2... Bc5 3. Nf3 {Develop and hit e5.} d6 4. d4 {Take the center.} exd4 5. Nxd4)
3. f4 {The Vienna Gambit. Hit e5 with a pawn.} d5 {Best: strike back in the center.}
  (3... exf4 4. e5 {Kick the knight away. It has to go back home.} Ng8 5. Nf3 {Develop. You'll win back the f4 pawn later with d4 and Bxf4.})
4. fxe5 Nxe4 5. Nf3 {Develop and protect e5.} Be7
6. d4 {Big center.} O-O 7. Bd3 {Aim at h7 and challenge the e4 knight.} *`,
    },
    {
      id: 'ruy',
      name: 'Ruy Lopez',
      color: 'w',
      level: 'Intermediate',
      blurb: '1.e4 e5 2.Nf3 Nc6 3.Bb5. The oldest, deepest 1.e4 e5 opening.',
      vibe: 'Plays the long game. Will squeeze you for 60 moves and call it fun.',
      pgn: `{The Ruy Lopez (or Spanish): pressure the knight that defends e5, then build slowly with c3 and d4.}
1. e4 e5 2. Nf3 Nc6 3. Bb5 {Attack the defender of e5.} a6
  (3... Nf6 {The Berlin: Black counterattacks e4.} 4. O-O {Castle. e4 is "hanging", but you get it back.} Nxe4 5. d4 {Hit the center while Black's king is still home.} Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ {The famous Berlin endgame: queens are gone, and you have the better pawn structure.})
  (3... Bc5 4. c3 {Prepare d4 with tempo on the c5 bishop.} Nf6 5. d4)
  (3... d6 4. d4 {Take the center: Black's setup is passive.} Bd7 5. Nc3 Nf6 6. O-O)
4. Ba4 {Keep the pin. Taking on c6 is fine too, but this keeps the tension.} Nf6
5. O-O {Castle first. Don't worry about e4 yet.} Be7
  (5... Nxe4 {The Open Ruy Lopez.} 6. d4 {Hit back in the center.} b5 7. Bb3 d5 8. dxe5 Be6 9. c3 {Give the bishop a retreat square and keep everything protected.})
6. Re1 {Now e4 is protected.} b5 7. Bb3 d6 8. c3 {Prepare d4 and keep a home for the bishop on c2.} O-O
9. h3 {Stop ...Bg4 before playing d4. This is the main line of the Closed Ruy Lopez.} *`,
    },
    {
      id: 'kings-gambit',
      name: "King's Gambit",
      color: 'w',
      level: 'Spicy',
      blurb: '1.e4 e5 2.f4. Give a pawn on move two and go for the king.',
      vibe: 'Main character energy. Sacrifices first, asks questions never.',
      pgn: `{The King's Gambit: offer the f-pawn to open the f-file and grab the center with d4.}
1. e4 e5 2. f4 {Offer a pawn to blow open the f-file.} exf4
  (2... Bc5 {Declined: the bishop stops you from castling.} 3. Nf3 {Develop and hit e5.} d6 4. c3 {Prepare d4 to kick the bishop.})
  (2... d5 {The Falkbeer: Black hits back in the center.} 3. exd5 exf4 4. Nf3 {Develop and stop ...Qh4+.})
3. Nf3 {Most important: stop ...Qh4+.} g5
  (3... d6 4. d4 {Take the center. You'll win f4 back with Bxf4.})
4. h4 {Hit the g5 pawn before Black can keep it with ...Bg7 and ...h6.} g4
5. Ne5 {The Kieseritzky Gambit. The knight jumps to the center.} Nf6
6. d4 d6 7. Nd3 Nxe4 8. Bxf4 {You've won your pawn back and your pieces are flying.} *`,
    },
    {
      id: 'english',
      name: 'English Opening',
      color: 'w',
      level: 'Intermediate',
      blurb: '1.c4. Control d5 from the side and outplay them slowly.',
      vibe: 'Drinks tea during the game. Refuses to play 1.e4 on principle.',
      pgn: `{The English: 1.c4, then g3, Bg2 and Nc3. You fight for the light squares, especially d5.}
1. c4 {Control d5 from the side.} e5
  (1... Nf6 2. Nc3 g6 3. g3 Bg7 4. Bg2 O-O 5. Nf3 {Calm setup. Castle and decide your pawn plan later.})
  (1... c5 {The Symmetrical English.} 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nf3 {Same setup on both sides. Your extra move matters.})
  (1... e6 2. Nc3 d5 3. d4 {Now it's a Queen's Gambit position.})
2. Nc3 Nf6 3. g3 {Prepare Bg2 to aim down the long diagonal.} d5
4. cxd5 Nxd5 5. Bg2 {Hit the d5 knight.} Nb6 6. Nf3 Nc6 7. O-O {A Sicilian Dragon with colors reversed, and you have an extra move.} *`,
    },
    {
      id: 'sicilian',
      name: 'Sicilian Dragon',
      color: 'b',
      level: 'Spicy',
      blurb: '1.e4 c5 with ...g6 and a fianchettoed bishop breathing fire on the long diagonal.',
      vibe: 'Chaos enjoyer. Castles kingside and dares you to attack.',
      pgn: `{The Sicilian Dragon: ...c5, ...d6, ...g6 and ...Bg7. Your bishop on g7 is the dragon.}
1. e4 c5 {Fight for d4 without copying White.}
2. Nf3
  (2. c3 {The Alapin.} Nf6 {Hit e4 right away.} 3. e5 Nd5 4. d4 cxd4 5. Nf3 Nc6 {Pressure on d4 and easy development.})
  (2. d4 {The Smith-Morra Gambit.} cxd4 3. c3 Nf6 {Take the free pawn calmly and hit e4.} 4. e5 Nd5 {The knight is safe in the center.})
  (2. Nc3 {Grand Prix setups.} Nc6 3. f4 g6 4. Nf3 Bg7 {Dragon bishop anyway.})
2... d6
3. d4
  (3. Bb5+ Bd7 4. Bxd7+ Qxd7 {Simple trade. Develop and play ...Nc6 and ...Nf6.})
3... cxd4 4. Nxd4 Nf6 {Hit e4 so White has to defend it.} 5. Nc3 g6 {The Dragon!}
6. Be3
  (6. Be2 Bg7 7. O-O O-O 8. Be3 Nc6 {Calm lines: develop and get ready for ...d5.})
6... Bg7 7. f3 {The Yugoslav Attack: White wants to castle long and push the h-pawn.} O-O 8. Qd2 Nc6 {Pile up on d4 and get ready for ...d5 or a queenside attack.} *`,
    },
    {
      id: 'french',
      name: 'French Defense',
      color: 'b',
      level: 'Beginner',
      blurb: '1.e4 e6. Solid pawn chain, counterattack with ...c5.',
      vibe: 'Patient. Likes locked positions and hitting the base of the pawn chain.',
      pgn: `{The French: ...e6 and ...d5. Solid, with one clear plan: attack White's pawn chain with ...c5 and ...f6.}
1. e4 e6 2. d4 d5 3. e5
  (3. exd5 {The Exchange: symmetrical and calm.} exd5 4. Nf3 Nf6 5. Bd3 Bd6 6. O-O O-O {Develop and play for ...Bg4 and ...Re8.})
  (3. Nd2 {The Tarrasch.} c5 {Hit the center right away.} 4. exd5 Qxd5 5. Ngf3 cxd4 6. Bc4 Qd6 {The queen is safe, and you have open lines.})
  (3. Nc3 Bb4 {The Winawer: pin the knight.} 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 {You've damaged White's pawns. Next: ...Qc7 and ...Nbc6.})
3... c5 {Attack the base of the pawn chain.}
4. c3 Nc6 5. Nf3 Qb6 {Three pieces on d4 already.} 6. a3 c4 {Lock the queenside and stop b4 tricks.} *`,
    },
    {
      id: 'scandinavian',
      name: 'Scandinavian Defense',
      color: 'b',
      level: 'Beginner',
      blurb: '1.e4 d5. Hit e4 on move one, then develop fast.',
      vibe: 'Speedrunner. Gets the queen out early and somehow gets away with it.',
      pgn: `{The Scandinavian: ...d5 right away. Your queen comes out early, but it has safe squares, and your bishop gets out to f5 or g4.}
1. e4 d5 2. exd5 Qxd5
3. Nc3 {Gaining time on your queen.}
  (3. Nf3 Bg4 4. Be2 Nc6 5. d4 O-O-O {Castle queenside: your rook joins the attack on d4 at once.})
  (3. d4 Nf6 4. Nf3 Bf5 5. Be2 e6 {Classic setup: bishop out first, then ...e6.})
3... Qa5 {A safe square that also pins the c3 knight.}
4. d4 Nf6 5. Nf3 Bf5 {Bishop out before ...e6.} 6. Bc4 e6 7. Bd2 c6 {Give your queen a retreat on c7 and make your position solid.} *`,
    },
    {
      id: 'kid',
      name: "King's Indian Defense",
      color: 'b',
      level: 'Intermediate',
      blurb: '1.d4 Nf6 2.c4 g6. Let White take the center, then attack it.',
      vibe: 'Gives you the center, then storms your king with every pawn they own.',
      pgn: `{The King's Indian: fianchetto, castle, then hit the center with ...e5 or ...c5. Sharp and full of attacking chances.}
1. d4 Nf6 2. c4
  (2. Nf3 g6 3. Bf4 Bg7 4. e3 d6 5. h3 O-O {Same setup against the London. Next: ...Nbd7 and ...e5.})
2... g6 3. Nc3 Bg7 4. e4 d6
5. Nf3
  (5. f3 {The Sämisch.} O-O 6. Be3 e5 {Hit the center right away.})
  (5. f4 {The Four Pawns Attack.} O-O 6. Nf3 c5 {Undermine the big center before it rolls you over.})
5... O-O 6. Be2 e5 {Claim your share of the center.} 7. O-O Nc6 8. d5 Ne7 {The main line. Next: ...Nd7 or ...Ne8, then ...f5 and attack the kingside.} *`,
    },
  );
})(window.OB = window.OB || {});
