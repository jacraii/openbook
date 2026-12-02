// OpenBook starter courses. Moves are standard opening theory; every note is our own.
// A course is plain PGN, so anyone can read, fix or extend it in a pull request.
(function (OB) {
  'use strict';

  OB.starterCourses = [
    {
      id: 'italian',
      name: 'Italian Game',
      color: 'w',
      level: 'Beginner',
      blurb: '1.e4 e5 2.Nf3 Nc6 3.Bc4. Fast development, pressure on f7, castle early.',
      vibe: "Classic taste. Goes for f7 every game and isn't sorry about it.",
      pgn: `{The Italian: e4, Nf3, Bc4. You develop fast, aim a bishop at f7 and castle early. These lines cover the replies you will meet most.}
1. e4 {Take the center and open lines for your queen and light-squared bishop.} e5
2. Nf3 {Develop with a threat: the e5 pawn is attacked.} Nc6
  (2... d6 {The Philidor. Black defends e5 but blocks their own dark-squared bishop.} 3. d4 {Hit the center while Black is cramped.} exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Bc4 {Same bishop, same target: f7.} O-O 7. O-O {Castle and enjoy the extra space.})
3. Bc4 {The Italian bishop. It eyes f7, the weakest square next to Black's king.} Bc5
  (3... Nf6 {The Two Knights. Black counterattacks e4.} 4. d3 {The calm answer: protect e4 and skip the wild Fried Liver lines for now.} Bc5
    (4... Be7 5. O-O O-O 6. Re1 d6 7. c3 {Same plan as always: c3 first, then d4 when you are ready.})
  5. c3 {Prepare d4 and give your bishop a safe square on c2 later.} d6 6. O-O O-O 7. Re1 a6 8. Bb3 {Tuck the bishop away before ...b5 or ...Na5 can hit it.})
  (3... Be7 {The Hungarian Defense: solid but passive.} 4. d4 {Against a passive setup, take the center right away.} exd4 5. Nxd4 Nf6 6. Nc3 O-O 7. O-O {Easy development and more space for you.})
4. c3 {Prepare d4 to build a big pawn center.} Nf6
5. d4 {Strike now, while Black's king is still in the middle.} exd4
6. cxd4 Bb4+ {Black gives a check to gain time.}
7. Bd2 {Simplest: offer a bishop trade and keep your center.} Bxd2+
  (7... Nxe4 {Grabbing the pawn walks into a trick.} 8. Bxb4 Nxb4 9. Bxf7+ {The bishop takes on f7 with check: this is why it sits on c4.} Kxf7 10. Qb3+ d5 11. Ne5+ {Another check, so Black has no time to save the knight.} Ke6 12. Qxb4 {You win the piece back, and Black's king is stuck in the middle.})
8. Nbxd2 d5 {Black hits back in the center: the critical try.}
9. exd5 Nxd5
10. Qb3 {Pressure on the d5 knight and the b7 pawn at once. Castle next and push in the center.} *`,
    },
    {
      id: 'london',
      name: 'London System',
      color: 'w',
      level: 'Beginner',
      blurb: '1.d4 and 2.Bf4 against almost everything. One setup, plans you can learn fast.',
      vibe: 'Same setup every game. Has never been surprised in the opening, and never will be.',
      pgn: `{The London: d4, Bf4, e3, Nf3, c3, Nbd2, Bd3. The same setup against nearly everything, so you learn plans instead of long theory.}
1. d4 {Take the center. The c1 bishop will come out before you play e3.} d5
  (1... Nf6 2. Bf4 {Same move, same plan.} g6 {A King's Indian setup.} 3. e3 Bg7 4. Nf3 O-O 5. Be2 d6 6. h3 {Gives the f4 bishop a retreat on h2 if Black plays ...Nh5.})
2. Bf4 {The London bishop: develop it outside the pawn chain before e3 shuts it in.} Nf6
  (2... c5 {The sharpest try: Black hits d4 at once.} 3. e3 {Stay calm and defend d4.} Nc6 4. c3 {Your c3-d4-e3 pawn triangle is rock solid.} Qb6 {Black eyes b2.} 5. Qb3 {Offer a queen trade. If Black trades, you get the open a-file.} c4 6. Qc2 {The queen is safe, and Black has given up pressure on d4.})
3. e3 {Now e3 is fine: your bishop is already out.} c5
  (3... e6 4. Nf3 Bd6 {Black offers a bishop trade.} 5. Bg3 {Keep the bishop. If Black takes on g3, your h-pawn recaptures and the h-file opens.} O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 {Setup complete. Castle and look for Ne5.})
4. c3 {Support d4 again.} Nc6
5. Nd2 {Knight to d2, not c3: it backs up e4 later and keeps your c-pawn free.} e6
6. Ngf3 Bd6 7. Bg3 {Answer ...Bd6 by dropping back, keeping your good bishop.} O-O
8. Bd3 {Classic London formation. Next: O-O, Qe2 and Ne5.} *`,
    },
    {
      id: 'caro',
      name: 'Caro-Kann Defense',
      color: 'b',
      level: 'Beginner',
      blurb: '1.e4 c6. A rock-solid answer to 1.e4 with a free light-squared bishop.',
      vibe: 'Unbothered. Lets you attack, then wins the endgame an hour later.',
      pgn: `{The Caro-Kann: ...c6 and ...d5. Solid like the French, but your light-squared bishop gets out before ...e6.}
1. e4 c6 {Prepare ...d5 with a pawn behind it.}
2. d4
  (2. Nc3 d5 3. Nf3 {The Two Knights.} Bg4 {Pin the knight and get your bishop out.} 4. h3 Bxf3 5. Qxf3 e6 {Solid. You gave up the bishop pair for an easy, safe position.})
2... d5 {Now challenge e4.}
3. e5 {The Advance Variation: White grabs space.}
  (3. exd5 {The Exchange.} cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 {Develop the bishop actively before ...e6 locks it in.})
  (3. Nc3 dxe4 4. Nxe4 Bf5 {The Classical: hit the knight and develop the bishop outside your pawn chain.} 5. Ng3 Bg6 6. h4 h6 {Make room, so h5 can't trap your bishop.} 7. Nf3 Nd7 {Stop Ne5 and get ready for ...Ngf6.})
3... Bf5 {The key move: the bishop comes out before ...e6.}
4. Nf3
  (4. Nc3 e6 5. g4 {White chases the bishop.} Bg6 6. Nge2 c5 {Strike at the base of White's pawn chain.})
4... e6 5. Be2 c5 {Hit d4, the base of the chain. This is your main plan in the Advance.}
6. O-O Nc6 7. c3 Qb6 {Pile up on d4 and eye b2. Next come ...Nge7 and ...Nf5, hitting d4 a third time.} *`,
    },
    {
      id: 'qgd',
      name: "Queen's Gambit Declined",
      color: 'b',
      level: 'Intermediate',
      blurb: '1.d4 d5 2.c4 e6. Classical, solid, trusted by world champions.',
      vibe: 'Trusts the classics. Owns a tweed jacket, at least in spirit.',
      pgn: `{The Queen's Gambit Declined: hold d5 with ...e6, develop, castle, then free your game with ...c5 or ...b6.}
1. d4 d5 2. c4 e6 {Support d5 with a pawn instead of taking on c4.}
3. Nc3
  (3. Nf3 Nf6 4. g3 {A Catalan setup: White's bishop will aim at your queenside from g2.} Be7 5. Bg2 O-O 6. O-O dxc4 {Take the pawn. You can often keep it, or give it back for quick development.})
3... Nf6
4. Bg5 {The classical pin.}
  (4. cxd5 {The Exchange Variation.} exd5 {Recapture with the e-pawn: your c8 bishop now has an open diagonal.} 5. Bg5 c6 6. e3 Be7 7. Bd3 Nbd7 8. Qc2 O-O {Solid. Watch for White's minority attack with b4-b5 later.})
  (4. Nf3 Be7 5. Bf4 O-O 6. e3 c5 {Hit back in the center right away.})
4... Be7 {Unpin calmly.}
5. e3 O-O 6. Nf3 h6 {Ask the bishop a question.}
7. Bh4 b6 {The Tartakower: fianchetto your problem bishop on b7.}
8. cxd5 Nxd5 {Trade pieces to free your position.} *`,
    },
  ];
})(typeof window !== 'undefined' ? (window.OB = window.OB || {}) : (globalThis.OB = globalThis.OB || {}));
