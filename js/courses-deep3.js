// OpenBook: deep lines built from data by tools/deepen.mjs (don't edit by hand; rerun the tool).
// Opponent replies: moves masters play (Lichess masters database). Your answers: engine best moves
// (Lichess cloud eval), preferring the one masters play most. Lines only branch off existing lines.
(function (OB) {
  'use strict';
  const GEN = {
 "italian": {
  "essentials": [
   "1. e4 e5 2. Nf3 d5 3. exd5 Bd6 {Masters play this 41% of the time here.} 4. d4 e4 5. Ne5 Nf6 6. Bb5+ Bd7 7. Nxd7 *",
   "1. e4 e5 2. Nf3 f5 3. Nxe5 Nc6 {Masters play this 16% of the time here.} 4. Qh5+ *",
   "1. e4 e5 2. Nf3 d6 3. d4 Nf6 {Masters play this 18% of the time here.} 4. Nc3 Nbd7 5. h3 c6 6. a4 Be7 7. Bc4 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 Nf6 {Masters play this 30% of the time here.} 5. Nc3 Bg4 6. d5 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 Bg4 {Masters play this 20% of the time here.} 5. c3 Qd7 6. Be3 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 d6 {Masters play this 69% of the time here.} 5. dxe5 dxe5 6. Qxd8+ Bxd8 7. Nc3 Nf6 8. Be3 *"
  ],
  "mastery": [
   "1. e4 e5 2. Nf3 f5 3. Nxe5 Nf6 {Masters play this 12% of the time here.} 4. Bc4 Qe7 5. d4 Nc6 6. O-O fxe4 7. Bf4 *",
   "1. e4 e5 2. Nf3 d6 3. d4 Nd7 {Masters play this 13% of the time here.} 4. Bc4 c6 5. O-O Be7 6. dxe5 dxe5 7. Ng5 *",
   "1. e4 e5 2. Nf3 d5 3. exd5 e4 4. Qe2 Qe7 {Masters play this 11% of the time here.} 5. Nd4 *",
   "1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 g6 {Masters play this 12% of the time here.} 5. Nc3 Bg7 6. Be3 Nf6 7. Qd2 O-O 8. O-O-O *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 Be7 {Masters play this 11% of the time here.} 5. dxe5 dxe5 6. Qxd8+ Bxd8 7. Nc3 Nf6 8. Be3 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 exd4 5. Nxd4 g6 {Masters play this 34% of the time here.} 6. Nc3 Bg7 7. Be3 Nf6 8. Qd2 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 exd4 5. Nxd4 Nxd4 {Masters play this 10% of the time here.} 6. Qxd4 Qf6 7. Qd3 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. d4 exd4 5. Nxd4 Be7 {Masters play this 9% of the time here.} 6. O-O Nf6 7. Nc3 O-O 8. h3 Re8 9. Nxc6 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 exd4 5. Nxd4 d6 {Masters play this 73% of the time here.} 6. O-O Nf6 7. Nc3 O-O 8. h3 Re8 9. Nxc6 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 4. d4 exd4 5. Nxd4 Ne5 {Masters play this 8% of the time here.} 6. Be2 *"
  ]
 },
 "london": {
  "essentials": [
   "1. d4 c5 2. d5 e5 {Masters play this 35% of the time here.} 3. e4 d6 4. Nc3 Be7 5. Nf3 Bg4 6. h3 *",
   "1. d4 c5 2. d5 Nf6 {Masters play this 24% of the time here.} 3. c4 b5 4. cxb5 a6 5. bxa6 g6 6. Nc3 *",
   "1. d4 e6 2. Bf4 Nf6 {Masters play this 36% of the time here.} 3. e3 c5 4. c3 Nc6 5. Nd2 d5 6. Ngf3 *",
   "1. d4 Nf6 2. Bf4 d5 {Masters play this 32% of the time here.} 3. e3 c5 4. Nf3 Nc6 5. Nbd2 Qb6 6. dxc5 *",
   "1. d4 f5 2. Bf4 Nf6 3. e3 d6 {Masters play this 32% of the time here.} 4. Nc3 e6 5. h3 Nc6 6. g4 *",
   "1. d4 f5 2. Bf4 Nf6 3. e3 g6 {Masters play this 23% of the time here.} 4. h4 h6 5. Nc3 d6 6. Qf3 Bg7 7. Qg3 *",
   "1. d4 e6 2. Bf4 c5 3. e3 Qb6 {Masters play this 38% of the time here.} 4. Nc3 Nf6 5. a3 d5 6. Nb5 *",
   "1. d4 e6 2. Bf4 c5 3. e3 Nf6 {Masters play this 35% of the time here.} 4. c3 Nc6 5. Nd2 d5 6. Ngf3 Bd6 7. Bg3 *"
  ],
  "mastery": [
   "1. d4 c5 2. d5 g6 {Masters play this 13% of the time here.} 3. c4 Bg7 4. e4 d6 5. Nf3 e6 6. Nc3 *",
   "1. d4 e6 2. Bf4 d5 {Masters play this 14% of the time here.} 3. e3 Bd6 4. Nf3 Bxf4 5. exf4 Qd6 6. Qd2 *",
   "1. d4 e6 2. Bf4 f5 {Masters play this 14% of the time here.} 3. e3 Nf6 4. Nf3 b6 5. Bd3 Bb7 6. O-O *",
   "1. d4 g6 2. Bf4 Bg7 3. e3 Nf6 {Masters play this 10% of the time here.} 4. Nf3 O-O 5. Be2 d6 6. h3 c5 7. O-O *",
   "1. d4 c5 2. d5 e6 3. e4 Nf6 {Masters play this 13% of the time here.} 4. Nc3 d6 5. Nf3 exd5 6. exd5 Be7 7. Be2 *",
   "1. d4 c5 2. d5 e6 3. e4 d6 {Masters play this 10% of the time here.} 4. Nf3 *",
   "1. d4 e6 2. Bf4 c5 3. e3 cxd4 {Masters play this 12% of the time here.} 4. exd4 *",
   "1. d4 Nf6 2. Bf4 c5 3. e3 d5 {Masters play this 14% of the time here.} 4. Nf3 Nc6 5. Nbd2 Qb6 6. dxc5 Qxb2 7. Rb1 *",
   "1. d4 Nf6 2. Bf4 c5 3. e3 g6 {Masters play this 13% of the time here.} 4. c3 Bg7 5. Nf3 b6 6. Nbd2 Bb7 7. h3 *",
   "1. d4 Nf6 2. Bf4 c5 3. e3 Nd5 {Masters play this 12% of the time here.} 4. Bg3 Qb6 5. b3 cxd4 6. exd4 Nc6 7. c3 *"
  ]
 },
 "caro": {
  "essentials": [
   "1. e4 c6 2. c4 d5 3. cxd5 {Masters play this 27% of the time here.} cxd5 4. exd5 Nf6 5. Nc3 Nxd5 6. Nf3 Nc6 *",
   "1. e4 c6 2. Nf3 d5 3. d3 {Masters play this 29% of the time here.} dxe4 4. dxe4 Qxd1+ 5. Kxd1 Nf6 6. Nbd2 g6 *",
   "1. e4 c6 2. c4 d5 3. exd5 cxd5 4. d4 {Masters play this 40% of the time here.} Nf6 5. Nc3 e6 6. Nf3 Bb4 7. cxd5 Nxd5 *",
   "1. e4 c6 2. c4 d5 3. exd5 cxd5 4. cxd5 Nf6 5. Bb5+ {Masters play this 18% of the time here.} Nbd7 6. Nc3 a6 7. Qa4 Rb8 8. Bxd7+ Qxd7 *",
   "1. e4 c6 2. c4 d5 3. exd5 cxd5 4. cxd5 Nf6 5. Qa4+ {Masters play this 18% of the time here.} Nbd7 6. Nc3 g6 7. Nf3 Bg7 8. Bc4 O-O *",
   "1. e4 c6 2. d4 d5 3. e5 Bf5 4. h4 h5 5. c4 {Masters play this 37% of the time here.} e6 6. Nc3 Ne7 7. Nge2 Nd7 8. Ng3 Bg6 *"
  ],
  "mastery": [
   "1. e4 c6 2. Nf3 d5 3. exd5 {Masters play this 13% of the time here.} cxd5 4. Ne5 Nc6 5. d4 e6 6. Bb5 Bd7 *",
   "1. e4 c6 2. Nc3 d5 3. d4 {Masters play this 9% of the time here.} dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 *",
   "1. e4 c6 2. d4 d5 3. f3 e6 4. Be3 {Masters play this 8% of the time here.} dxe4 5. Nd2 exf3 6. Ngxf3 Nf6 7. Bd3 Nd5 *",
   "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nd2 {Masters play this 8% of the time here.} e6 5. Nb3 Nd7 6. Nf3 Qc7 7. Be2 c5 *",
   "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. Nf3 {Masters play this 18% of the time here.} Nd7 7. h4 h6 8. h5 Bh7 9. Bd3 Bxd3 *",
   "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. h3 {Masters play this 24% of the time here.} g6 7. Nf3 Bf5 8. O-O Bxd3 9. Qxd3 e6 *",
   "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3 {Masters play this 74% of the time here.} cxd4 7. Nxd4 Ne7 8. Nd2 Nbc6 9. N2f3 Be4 *",
   "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. c3 {Masters play this 8% of the time here.} Nc6 7. O-O Bg6 8. a3 cxd4 9. cxd4 Nge7 *",
   "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Nf3 Bg4 7. h3 {Masters play this 33% of the time here.} Bh5 8. Bf4 e6 9. Nbd2 Bd6 10. Bxd6 Qxd6 *",
   "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Nf3 Bg4 7. Bf4 {Masters play this 17% of the time here.} e6 8. Nbd2 Bd6 9. Bxd6 Qxd6 10. O-O O-O *",
   "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Nf3 Bg4 7. Nbd2 {Masters play this 11% of the time here.} e6 8. Qa4 Bd6 *",
   "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 Nd7 6. O-O Ne7 7. Nh4 {Masters play this 21% of the time here.} c5 8. c3 Be4 9. Nd2 Nc6 10. Nxe4 dxe4 *"
  ]
 },
 "sicilian": {
  "essentials": [
   "1. e4 c5 2. Nc3 Nc6 3. Bb5 {Masters play this 22% of the time here.} Nd4 4. Bc4 e6 5. Nge2 Nf6 6. O-O a6 *",
   "1. e4 c5 2. Nc3 Nc6 3. Nf3 {Masters play this 17% of the time here.} e5 4. Bc4 Be7 5. d3 d6 6. Nd2 Nf6 *",
   "1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 {Masters play this 36% of the time here.} Nc6 5. Bc4 Nb6 6. Bb3 c4 7. Bc2 d6 *",
   "1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. cxd4 {Masters play this 20% of the time here.} d6 6. Nf3 Nc6 7. Bc4 Nb6 8. Bb5 dxe5 *"
  ],
  "mastery": [
   "1. e4 c5 2. Nc3 Nc6 3. Nge2 {Masters play this 14% of the time here.} Nf6 4. d4 cxd4 5. Nxd4 e5 6. Ndb5 d6 *",
   "1. e4 c5 2. d4 cxd4 3. Nf3 {Masters play this 12% of the time here.} d6 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 *",
   "1. e4 c5 2. d4 cxd4 3. Qxd4 {Masters play this 8% of the time here.} Nc6 4. Qd3 Nf6 5. Nc3 g6 6. Nf3 Bg7 *",
   "1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. c4 {Masters play this 7% of the time here.} Nf6 5. Nc3 a6 6. Bxd7+ Nbxd7 7. O-O e6 *",
   "1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. d4 cxd4 5. Qxd4 {Masters play this 9% of the time here.} e6 6. Nf3 Nc6 7. Qe4 f5 8. Qe2 b5 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 Nc6 5. Qe3 {Masters play this 12% of the time here.} g6 6. Be2 Bg7 7. O-O Nf6 8. h3 O-O *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. g3 Nc6 7. Bg2 {Masters play this 41% of the time here.} Nxd4 8. Qxd4 Bg7 9. O-O O-O 10. Qb4 Qc7 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Bc4 Bg7 7. O-O {Masters play this 47% of the time here.} O-O 8. Re1 Nc6 9. Bb3 Nxd4 10. Qxd4 Bd7 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Bc4 Bg7 7. Bb3 {Masters play this 7% of the time here.} Nc6 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Bc4 Bg7 7. f3 {Masters play this 7% of the time here.} Nc6 8. Be3 O-O 9. Qd2 Bd7 10. O-O-O Rc8 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 Nc6 7. Nf3 {Masters play this 29% of the time here.} Bg7 8. Bd3 O-O 9. O-O b5 10. Qe1 b4 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 Nc6 7. Be2 {Masters play this 18% of the time here.} Bg7 8. Be3 O-O 9. Nb3 Be6 10. g4 Rc8 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. f4 Nc6 7. Be3 {Masters play this 6% of the time here.} Bg7 8. Be2 O-O 9. Nb3 Be6 10. g4 Rc8 *",
   "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be2 Bg7 7. Be3 {Masters play this 13% of the time here.} O-O 8. O-O Nc6 9. Nb3 Be6 10. f4 Rc8 *"
  ]
 },
 "french": {
  "essentials": [
   "1. e4 e6 2. Nf3 d5 3. e5 {Masters play this 33% of the time here.} c5 4. b4 cxb4 5. a3 bxa3 6. d4 Nc6 *",
   "1. e4 e6 2. d3 d5 3. Qe2 {Masters play this 20% of the time here.} Nf6 4. Nf3 Be7 5. g3 c5 6. Bg2 Nc6 *",
   "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Bd3 {Masters play this 28% of the time here.} Bd6 5. Ne2 Nf6 6. Bf4 O-O 7. O-O Bg4 *",
   "1. e4 e6 2. d4 d5 3. Nd2 c5 4. Ngf3 Nc6 5. Bb5 {Masters play this 16% of the time here.} cxd4 6. Nxd4 Bd7 7. Nxc6 bxc6 8. Bd3 Bd6 *",
   "1. e4 e6 2. d4 d5 3. Nd2 c5 4. exd5 Qxd5 5. dxc5 {Masters play this 15% of the time here.} Bxc5 6. Ngf3 Nf6 7. Bc4 Qc6 8. Qe2 O-O *"
  ],
  "mastery": [
   "1. e4 e6 2. Nf3 d5 3. exd5 {Masters play this 11% of the time here.} exd5 4. d4 Nf6 5. Bd3 Be7 6. O-O O-O *",
   "1. e4 e6 2. d3 d5 3. Nd2 Nf6 4. g3 {Masters play this 11% of the time here.} dxe4 5. dxe4 e5 6. Ngf3 Bc5 7. Bg2 Nc6 *",
   "1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. Ne2 {Masters play this 8% of the time here.} dxe4 5. a3 Be7 6. Nxe4 Nf6 7. Qd3 Nbd7 *",
   "1. e4 e6 2. d4 d5 3. exd5 exd5 4. c4 {Masters play this 10% of the time here.} Nf6 5. Nc3 Be7 6. Nf3 O-O 7. Be2 dxc4 *",
   "1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. Bd2 {Masters play this 9% of the time here.} Ne7 6. Nb5 Bxd2+ 7. Qxd2 O-O 8. f4 a6 *",
   "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nf3 Nf6 5. c4 {Masters play this 11% of the time here.} Bb4+ 6. Nc3 O-O 7. Be2 dxc4 8. Bxc4 Bg4 *",
   "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nf3 Nf6 5. Bg5 {Masters play this 9% of the time here.} Bd6 6. Bd3 O-O *",
   "1. e4 e6 2. d4 d5 3. e5 c5 4. Nf3 Nc6 5. c3 {Masters play this 13% of the time here.} Bd7 6. Be2 Nge7 7. Na3 cxd4 8. cxd4 Nf5 *",
   "1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3 dxe4 6. f3 {Masters play this 16% of the time here.} c5 7. Rb1 Nc6 *",
   "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nf3 Nf6 5. Bd3 Bd6 6. Qe2+ {Masters play this 30% of the time here.} Qe7 7. Qxe7+ Kxe7 8. O-O Nc6 9. Re1+ Kf8 *",
   "1. e4 e6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. Nf3 Bxc5 6. a3 {Masters play this 9% of the time here.} Qb6 *",
   "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. O-O {Masters play this 57% of the time here.} Bd7 8. Re1 Nge7 9. h4 h6 10. h5 Rc8 *"
  ]
 },
 "ruy": {
  "essentials": [
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 exd4 {Masters play this 29% of the time here.} 5. Nxd4 Bd7 6. Nc3 g6 7. Be3 Bg7 8. Qd2 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. c3 f5 {Masters play this 27% of the time here.} 5. d4 fxe4 6. Bxc6 dxc6 7. Nxe5 Bd6 8. Qh5+ *"
  ],
  "mastery": [
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 f5 4. d3 Nf6 {Masters play this 9% of the time here.} 5. O-O fxe4 6. dxe4 Bc5 7. Bxc6 bxc6 8. Nxe5 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 g6 4. c3 Bg7 {Masters play this 13% of the time here.} 5. d4 exd4 6. cxd4 a6 7. Ba4 b5 8. Bb3 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 g6 4. c3 d6 {Masters play this 12% of the time here.} 5. d4 Bd7 6. O-O Bg7 7. Re1 Nge7 8. dxe5 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 g6 4. c3 Nge7 {Masters play this 9% of the time here.} 5. d4 exd4 6. cxd4 d5 7. exd5 Nxd5 8. O-O *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. c3 Nge7 {Masters play this 9% of the time here.} 5. O-O Bb6 6. d4 exd4 7. cxd4 d5 8. exd5 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. c3 Qf6 {Masters play this 8% of the time here.} 5. d4 exd4 6. e5 Qg6 7. cxd4 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 g6 4. c3 a6 5. Ba4 Bg7 {Masters play this 33% of the time here.} 6. d4 exd4 7. cxd4 b5 8. Bb3 Nge7 9. O-O *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Nc3 exd4 {Masters play this 51% of the time here.} 6. Nxd4 g6 7. Be3 Bg7 8. Qd2 Nf6 9. Bxc6 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4 Bd7 5. Nc3 Nge7 {Masters play this 11% of the time here.} 6. O-O Ng6 7. Nd5 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 d6 5. c3 f5 {Masters play this 24% of the time here.} 6. exf5 Bxf5 7. O-O Bd3 8. Re1 Be7 9. Bc2 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O b5 6. Bb3 Bc5 {Masters play this 41% of the time here.} 7. a4 Rb8 8. c3 d6 9. d4 Bb6 10. a5 *",
   "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O b5 6. Bb3 Be7 {Masters play this 19% of the time here.} 7. Re1 d6 8. c3 O-O 9. h3 Na5 10. Bc2 *"
  ]
 },
 "queens-gambit": {
  "essentials": [
   "1. d4 d5 2. c4 Nf6 3. cxd5 c6 {Masters play this 20% of the time here.} 4. dxc6 Nxc6 5. Nf3 e5 6. dxe5 Qxd1+ 7. Kxd1 *",
   "1. d4 d5 2. c4 dxc4 3. e3 e5 {Masters play this 26% of the time here.} 4. Bxc4 exd4 5. exd4 Nf6 6. Nf3 Bd6 7. O-O *",
   "1. d4 d5 2. c4 e6 3. Nc3 c6 {Masters play this 22% of the time here.} 4. e3 Nf6 5. Nf3 Nbd7 6. Qc2 Bd6 7. Bd3 *",
   "1. d4 d5 2. c4 Nf6 3. cxd5 Nxd5 4. e4 Nb6 {Masters play this 35% of the time here.} 5. Nc3 g6 6. Be3 Bg7 7. h3 O-O 8. Nf3 *",
   "1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 cxd4 {Masters play this 20% of the time here.} 5. Qa4+ Bd7 6. Qxd4 exd5 7. Qxd5 Nc6 8. Nf3 *"
  ],
  "mastery": [
   "1. d4 d5 2. c4 Nc6 3. Nf3 e5 {Masters play this 9% of the time here.} 4. dxe5 Bb4+ 5. Bd2 dxc4 6. e3 Be6 7. Qc2 *",
   "1. d4 d5 2. c4 Nf6 3. cxd5 g6 {Masters play this 13% of the time here.} 4. Qa4+ c6 5. dxc6 *",
   "1. d4 d5 2. c4 Nf6 3. cxd5 Qxd5 {Masters play this 7% of the time here.} 4. Nc3 Qa5 5. Bd2 *",
   "1. d4 d5 2. c4 c6 3. Nf3 e6 {Masters play this 7% of the time here.} 4. e3 Nf6 5. Bd3 Nbd7 6. O-O Bd6 7. Nc3 *",
   "1. d4 d5 2. c4 dxc4 3. e3 e6 {Masters play this 10% of the time here.} 4. Bxc4 Nf6 5. Nf3 c5 6. O-O a6 7. dxc5 *",
   "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 c6 {Masters play this 8% of the time here.} 5. e3 Nbd7 6. Nf3 Qa5 7. Nd2 Bb4 8. Qc2 *",
   "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 5. e3 Bf5 {Masters play this 15% of the time here.} 6. Qb3 Ra7 7. Nh4 Bc8 8. a4 *",
   "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 5. e3 e6 {Masters play this 14% of the time here.} 6. b3 Bb4 7. Bd2 Nbd7 8. Bd3 O-O 9. O-O *",
   "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 e6 {Masters play this 8% of the time here.} 6. e3 c5 7. Bxc4 Nc6 8. O-O cxd4 9. exd4 *",
   "1. d4 d5 2. c4 dxc4 3. e3 Nf6 4. Bxc4 e6 5. Nf3 a6 {Masters play this 27% of the time here.} 6. O-O c5 7. dxc5 Bxc5 8. Qxd8+ Kxd8 9. Be2 *",
   "1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3 Nf6 {Masters play this 7% of the time here.} 6. g3 Nc6 7. Bg2 Be7 8. O-O O-O 9. Bg5 *",
   "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 h6 {Masters play this 31% of the time here.} 6. Bh4 O-O 7. Nf3 b6 8. Be2 Bb7 9. Bxf6 *",
   "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 Nbd7 {Masters play this 10% of the time here.} 6. Nf3 O-O 7. Rc1 c6 8. Qc2 Re8 9. Bd3 *",
   "1. d4 d5 2. c4 Nc6 3. Nf3 Bg4 4. cxd5 Bxf3 5. gxf3 Qxd5 6. e3 e6 {Masters play this 18% of the time here.} 7. Nc3 Qh5 8. Bd2 O-O-O 9. f4 *",
   "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3 Bd6 {Masters play this 10% of the time here.} 7. O-O O-O 8. e4 dxc4 9. Bxc4 e5 10. Bg5 *",
   "1. d4 d5 2. c4 dxc4 3. e3 Nf6 4. Bxc4 e6 5. Nf3 c5 6. O-O Nc6 {Masters play this 13% of the time here.} 7. Qe2 cxd4 8. Rd1 Be7 9. exd4 O-O 10. Nc3 *",
   "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 {Masters play this 53% of the time here.} 7. Bh4 b6 8. Be2 Bb7 9. Bxf6 Bxf6 10. cxd5 *",
   "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 b6 {Masters play this 7% of the time here.} 7. cxd5 exd5 8. Bd3 Bb7 9. O-O Nbd7 10. Rc1 *"
  ]
 },
 "kid": {
  "essentials": [
   "1. d4 Nf6 2. Nf3 g6 3. c4 {Masters play this 43% of the time here.} Bg7 4. Nc3 O-O 5. e4 d6 6. Be2 e5 *",
   "1. d4 Nf6 2. Nf3 g6 3. g3 {Masters play this 21% of the time here.} Bg7 4. Bg2 O-O 5. O-O d5 6. c4 dxc4 *",
   "1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. Nc3 {Masters play this 51% of the time here.} O-O 5. e4 d6 6. Be2 e5 7. O-O Na6 *",
   "1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 d6 5. Be2 {Masters play this 22% of the time here.} O-O 6. h3 c5 7. c3 Qb6 8. Qb3 Be6 *",
   "1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nc3 {Masters play this 77% of the time here.} d6 6. Nf3 c6 7. O-O Bf5 8. Ne1 Be6 *"
  ],
  "mastery": [
   "1. d4 Nf6 2. Bg5 Ne4 3. h4 {Masters play this 10% of the time here.} c5 4. dxc5 Na6 5. Qd4 Naxc5 *",
   "1. d4 Nf6 2. Bg5 Ne4 3. Bh4 {Masters play this 10% of the time here.} c5 4. f3 g5 5. fxe4 gxh4 6. e3 Bh6 *",
   "1. d4 Nf6 2. Nf3 g6 3. Bg5 {Masters play this 14% of the time here.} Bg7 4. Nbd2 O-O 5. c3 d6 6. e4 c5 *",
   "1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. c3 {Masters play this 7% of the time here.} O-O 5. e3 b6 6. h3 Bb7 7. Be2 d6 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. h3 {Masters play this 8% of the time here.} O-O 6. Be3 c5 7. Nf3 cxd4 8. Nxd4 Nc6 *",
   "1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 d6 6. Nc3 {Masters play this 27% of the time here.} c6 7. O-O Bf5 8. Ne1 Be6 9. d5 cxd5 *",
   "1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nf3 d6 6. Nc3 {Masters play this 27% of the time here.} c6 7. O-O Bf5 8. Ne1 Be6 9. d5 cxd5 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Nf3 {Masters play this 47% of the time here.} e5 7. O-O Na6 8. Be3 c6 9. d5 Ng4 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Be3 {Masters play this 15% of the time here.} c5 7. d5 e6 8. Nf3 exd5 9. cxd5 Bg4 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Bg5 {Masters play this 17% of the time here.} c5 7. d5 e6 8. Qd2 exd5 9. cxd5 a6 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Nge2 {Masters play this 15% of the time here.} c5 7. d5 e6 8. Ng3 exd5 9. cxd5 a6 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Bg5 c5 7. dxc5 {Masters play this 10% of the time here.} Qa5 8. Bd2 Qxc5 9. Nf3 Bg4 10. Be3 Qa5 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. h3 e5 7. dxe5 {Masters play this 8% of the time here.} dxe5 8. Qxd8 Rxd8 9. Bg5 c6 10. Nxe5 Re8 *",
   "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. Be3 {Masters play this 14% of the time here.} exd4 8. Nxd4 Re8 9. f3 c6 10. Bf2 d5 *"
  ]
 }
};
  for (const c of OB.starterCourses) {
    const g = GEN[c.id];
    if (!g) continue;
    if (g.essentials.length) c.pgn = c.pgn + '\n\n' + g.essentials.join('\n');
    if (g.mastery.length) c.mastery = (c.mastery ? c.mastery + '\n\n' : '') + g.mastery.join('\n');
  }
})(window.OB = window.OB || {});
