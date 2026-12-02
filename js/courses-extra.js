// OpenBook: extra lines for every opening, so each course covers the replies you actually meet.
// Each entry is one or more PGN games; they merge into the course's move tree (shared moves are reused).
// Notes go only on new moves. Moves are standard theory; notes are our own.
(function (OB) {
  'use strict';
  const EXTRA = {
    italian: `
1. e4 e5 2. Nf3 Nf6 {The Petrov: Black copies you and hits e4.} 3. Nxe5 d6 {Black must kick your knight first. Taking on e4 right away is a known trap.} 4. Nf3 Nxe4 5. d4 {Take the center.} d5 6. Bd3 {Challenge the e4 knight and get ready to castle.} *
1. e4 e5 2. Nf3 f5 {The Latvian Gambit: risky for Black.} 3. Nxe5 {Grab the center pawn.} Qf6 4. d4 d6 5. Nc4 {Retreat with a hit on nothing, but safe.} fxe4 6. Nc3 {Develop and pile up on e4.} *
1. e4 e5 2. Nf3 d5 {The Elephant Gambit.} 3. exd5 {Take it.} e4 4. Qe2 {Pin the e4 pawn and win it later.} Nf6 5. d3 {Open the e-file while your queen is already on it.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 d6 5. d4 exd4 6. cxd4 Bb6 7. Nc3 {Big center, easy development.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Qe7 5. d4 Bb6 6. O-O {Castle; d5 is coming.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 {The Blackburne Shilling. Don't take on e5!} 4. Nxd4 {Just trade.} exd4 5. O-O {Castle. The d4 pawn will fall later.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 {Passive.} 4. d4 exd4 5. Nxd4 Nf6 6. Nc3 {Free development and a space edge.} *
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d5 {Black opens the center early.} 5. exd5 Nxd5 6. O-O {Castle. The d5 knight will become a target.} *`,

    london: `
1. d4 d5 2. Bf4 Bf5 {Black copies your bishop.} 3. e3 e6 4. Bd3 {Offer the bishop trade.} Bxd3 5. Qxd3 {Your queen comes out with tempo, eyeing b7.} *
1. d4 d5 2. Bf4 e6 3. e3 Nf6 4. Nf3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 {Same setup, same answer to ...Bd6.} *
1. d4 e6 2. Bf4 c5 3. e3 Nc6 4. c3 {The pawn triangle again.} *
1. d4 c5 {Black hits d4 at once.} 2. d5 {Grab space.} e6 3. e4 exd5 4. exd5 d6 5. Nc3 {A big space edge.} *
1. d4 g6 2. Bf4 Bg7 3. e3 d6 4. Nf3 {Calm London setup against the fianchetto.} *
1. d4 f5 {The Dutch.} 2. Bf4 Nf6 3. e3 e6 4. Nf3 {Same setup. Watch for Ne5 and h3.} *
1. d4 Nf6 2. Bf4 e6 3. e3 c5 4. c3 {Solid center, nothing to fear.} *
1. d4 Nf6 2. Bf4 c5 3. e3 Qb6 {Black eyes b2.} 4. Nc3 {Defend with development. If ...Qxb2, Nb5 hits c7.} *`,

    caro: `
1. e4 c6 2. d4 d5 3. e5 Bf5 4. h4 {White chases the bishop.} h5 {Stop the h-pawn in its tracks.} 5. Bd3 Bxd3 6. Qxd3 e6 {Good-bishop problems solved.} *
1. e4 c6 2. d4 d5 3. f3 {The Fantasy Variation.} e6 4. Nc3 Bb4 {Pin and pressure e4.} *
1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 {The Panov Attack.} Nf6 5. Nc3 e6 6. Nf3 Be7 {Solid. Castle next.} *
1. e4 c6 2. c4 d5 3. exd5 cxd5 4. cxd5 Nf6 5. Nc3 Nxd5 {Win the pawn back with a fine position.} *
1. e4 c6 2. d3 d5 3. Nd2 e5 {Take the center.} 4. Ngf3 Bd6 *
1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 *`,

    qgd: `
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bg5 h6 6. Bh4 O-O 7. e3 b6 {The Tartakower again.} *
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bxf6 Bxf6 {You get the bishop pair.} *
1. d4 d5 2. Bf4 {The London.} Nf6 3. e3 c5 {Hit d4.} 4. c3 Nc6 5. Nd2 e6 {Solid, and ready for ...Bd6.} *
1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. b3 Nc6 {Natural development against the Colle.} *
1. d4 d5 2. Nf3 Nf6 3. c4 e6 {Back in the Queen's Gambit Declined.} *
1. d4 d5 2. e4 {The Blackmar-Diemer Gambit.} dxe4 3. Nc3 Nf6 4. f3 exf3 5. Nxf3 e6 {Take the pawn and stay solid.} *`,

    scotch: `
1. e4 e5 2. Nf3 Nc6 3. d4 Nxd4 4. Nxd4 exd4 5. Qxd4 {Your queen dominates the center.} *
1. e4 e5 2. Nf3 Nc6 3. d4 d6 4. Bb5 {Pin and pressure e5.} Bd7 5. Nc3 Nf6 6. O-O {Castle. Black is cramped.} *
1. e4 e5 2. Nf3 Nf6 {The Petrov.} 3. Nxe5 d6 4. Nf3 Nxe4 5. d4 d5 6. Bd3 *
1. e4 e5 2. Nf3 d6 {The Philidor.} 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Be2 O-O 7. O-O {More space and easy play.} *`,

    vienna: `
1. e4 e5 2. Nc3 Nf6 3. f4 d6 {Black keeps e5 protected.} 4. Nf3 Nc6 5. Bc4 Be7 6. O-O {Development first, then d3 and Qe1.} *
1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Nf3 Bg4 {Pin the knight.} 6. Qe2 {Unpin and hit the e4 knight.} *`,

    ruy: `
1. e4 e5 2. Nf3 Nc6 3. Bb5 f5 {The Schliemann: a counter-gambit.} 4. d3 {Calm and strong: protect e4.} fxe4 5. dxe4 Nf6 6. O-O *
1. e4 e5 2. Nf3 Nc6 3. Bb5 Nd4 {Bird's Defense.} 4. Nxd4 exd4 5. O-O *
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 d6 {The Steinitz Deferred.} 5. c3 Bd7 6. d4 *`,

    'kings-gambit': `
1. e4 e5 2. f4 exf4 3. Nf3 Nf6 4. e5 {Kick the knight.} Nh5 5. d4 {Take the center. You'll win back f4 later.} *
1. e4 e5 2. f4 Nc6 3. Nf3 {Develop and stop ...Qh4+.} *`,

    english: `
1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 {The Closed English: slow buildup, then Rb1 and b4.} *
1. c4 g6 2. Nc3 Bg7 3. g3 c5 4. Bg2 Nc6 5. Nf3 {Same setup, same plans.} *`,

    sicilian: `
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 {The Chekhover.} Nc6 {Hit the queen.} 5. Bb5 Bd7 {Break the pin. Next ...Nf6 and ...g6.} *
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. g3 Nc6 7. Nde2 Bg7 {Normal Dragon development.} *`,

    french: `
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4 Bd7 {Don't grab d4 yet: it's a trap. Develop first.} *
1. e4 e6 2. d4 d5 3. e5 c5 4. Nf3 Nc6 5. Bd3 cxd4 6. O-O {A gambit. Stay solid.} Nge7 {Develop and head for ...Ng6 to hit e5.} *
1. e4 e6 2. d3 {King's Indian Attack.} d5 3. Nd2 Nf6 4. Ngf3 c5 5. g3 Nc6 6. Bg2 Be7 {Grab space on the queenside.} *
1. e4 e6 2. Nf3 d5 3. Nc3 Nf6 4. e5 Nfd7 5. d4 c5 {Hit the chain.} *`,

    scandinavian: `
1. e4 d5 2. e5 {White avoids the trade.} Bf5 {Bishop out first.} 3. d4 e6 *
1. e4 d5 2. Nc3 d4 {Gain space with tempo.} 3. Nce2 e5 4. Ng3 Be6 *
1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Bc4 c6 6. Nf3 Bf5 {Same setup as always.} *`,

    kid: `
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. h3 e5 7. d5 a5 {Stop b4 before going for ...Na6-c5.} *
1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 d6 6. O-O Nbd7 {The Fianchetto line: aim for ...e5.} *
1. d4 Nf6 2. Bg5 {The Trompowsky.} Ne4 {Hit the bishop.} 3. Bf4 c5 {Strike d4.} *`,
  };

  for (const c of OB.starterCourses) {
    // extra lines are "Full mastery" lines; the course's own PGN is the "Essentials"
    if (EXTRA[c.id]) c.mastery = ((c.mastery || '') + '\n\n' + EXTRA[c.id].trim()).trim();
  }
})(window.OB = window.OB || {});
