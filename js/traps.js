// OpenBook trap pack: famous opening traps. Each trap is a tiny course with one line.
// You play the trap side; the "victim" falls for it. Notes are our own.
(function (OB) {
  'use strict';
  const trap = (id, name, color, blurb, pgn) => ({ id: 'trap-' + id, name, color, level: 'Trap', kind: 'trap', blurb, pgn });

  OB.starterCourses.push(
    trap('legal', "Légal's Mate", 'w', 'Give up your queen, then mate with three minor pieces.',
      `{A 260-year-old trap. If Black pins your knight with ...Bg4 and then plays a careless move, the pin isn't real.}
1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 {The pin on your knight.} 4. Nc3 g6?? {Too slow. Now the "pin" is fake.}
5. Nxe5!! {Ignore the pin! Your queen is hanging, and that's the bait.} Bxd1?? {Greedy.}
6. Bxf7+ Ke7 7. Nd5# {Checkmate with a bishop and two knights. Your queen was a bargain.} *`),
    trap('fried-liver', 'Fried Liver Attack', 'w', 'Sacrifice a knight on f7 and drag the king into the open.',
      `{If Black recaptures on d5 with the knight, f7 is weak and the king gets hunted.}
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 {Two pieces aim at f7.} d5 5. exd5 Nxd5?! {Natural, but risky.}
6. Nxf7!? {The Fried Liver sacrifice.} Kxf7 7. Qf3+ {Check, and the d5 knight is attacked twice.} Ke6 {The only way to keep the knight.}
8. Nc3 {Pile up on the pinned d5 knight. Black's king is stuck in the middle of the board.} *`),
    trap('caro-smother', 'Caro-Kann Smothered Mate', 'w', 'Mate on move six with a single knight.',
      `{A trap in the Caro-Kann. Black's own pieces box in their king.}
1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Qe2 {Looks quiet. It pins the e7 pawn to the king if the e-file opens.} Ngf6?? {Natural, and losing.}
6. Nd6# {Smothered mate! The e7 pawn can't take: it's pinned by your queen.} *`),
    trap('qga', "Queen's Gambit pawn grab", 'w', 'Punish ...b5 and win a whole rook.',
      `{In the Queen's Gambit Accepted, Black sometimes tries to keep the extra pawn with ...b5. It doesn't work.}
1. d4 d5 2. c4 dxc4 3. e3 b5?! {Trying to hold on to c4.} 4. a4 {Attack the b5 support.} c6 5. axb5 cxb5?? {Opens the long diagonal.}
6. Qf3 {Fork! The a8 rook is attacked down the long diagonal, and it can't be saved without losing material.} *`),
    trap('blackburne', 'Blackburne Shilling Gambit', 'b', 'Leave e5 hanging, then smother the king with a knight.',
      `{A cheeky trap: ...Nd4 looks like a mistake that drops the e5 pawn. If White grabs it, the counterattack is deadly.}
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4!? {Bait.} 4. Nxe5? {Taking the bait.} Qg5! {Hit the knight and g2 at once.}
5. Nxf7? {Going for the fork.} Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# {Smothered mate. White's own pieces block every escape.} *`),
    trap('englund', 'Englund Gambit Trap', 'b', '1.d4 e5!? and a queen raid that ends in mate.',
      `{A gambit against 1.d4. If White develops naturally but carelessly, your queen raids the queenside.}
1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 {Pressure on e5.} 4. Bf4? Qb4+! {Check, and the b2 pawn is attacked.} 5. Bd2 Qxb2
6. Bc3? Bb4! {Pin the bishop.} 7. Qd2 Bxc3 8. Qxc3 Qc1# {Checkmate on the back rank.} *`),
    trap('elephant', 'Elephant Trap', 'b', 'White grabs a pawn on d5 and loses a piece.',
      `{A classic in the Queen's Gambit Declined. The d5 pawn looks loose, but taking it walks into a pin trick.}
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 {This sets the trap.} 5. cxd5 exd5 6. Nxd5?? {Grabbing the pawn.} Nxd5!
7. Bxd8 {White takes your queen...} Bb4+! {...but you get it back with interest.} 8. Qd2 Bxd2+ 9. Kxd2 Kxd8 {You're a whole piece up.} *`),
    trap('lasker', 'Lasker Trap', 'b', 'The Albin Countergambit trap with an underpromotion to a knight.',
      `{A famous trap with a rare underpromotion. White's greed on b4 lets your pawn run all the way to g1.}
1. d4 d5 2. c4 e5 {The Albin Countergambit.} 3. dxe5 d4 4. e3? Bb4+ 5. Bd2 dxe3! 6. Bxb4?? {Taking the bishop loses.} exf2+ 7. Ke2
fxg1=N+! {Promote to a knight, with check! A queen would just get taken.}
8. Ke1 (8. Rxg1 Bg4+ {Wins White's queen.}) 8... Qh4+ {Your attack crashes through.} *`),
    trap('fishing-pole', 'Fishing Pole Trap', 'b', 'If White takes the bait on g4, the h-file opens for mate.',
      `{Against the Ruy Lopez. Your knight sits on g4 as bait. If White takes it, the h-file opens.}
1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Ng4!? {The bait.} 5. h3 h5! {Leave the knight there.} 6. hxg4? hxg4 {The h-file is open.}
7. Ne1 Qh4 {Threat: Qh1 or Qh2 mate.} 8. f3 g3 {Mate on h2 is coming and White can't stop it.} 9. d4 Qh2# *`),
  );
})(window.OB = window.OB || {});
