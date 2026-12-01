// OpenBook pieces: original flat SVG pieces drawn for this project (MIT, like the rest of the code).
// viewBox 0 0 100 100. Colors come from CSS variables so themes can restyle them.
(function (OB) {
  'use strict';

  const BASE = '<rect x="24" y="78" width="52" height="10" rx="3"/>';
  const SHAPES = {
    P: `<circle cx="50" cy="31" r="12"/><path d="M40 45h20l-3 7c7 6 11 15 12 26H31c1-11 5-20 12-26z"/>${BASE}`,
    R: `<path d="M27 44V20h11v8h7v-8h10v8h7v-8h11v24z"/><path d="M33 78l3-34h28l3 34z"/>${BASE}<path class="ln" d="M34 50h32"/>`,
    B: `<circle cx="50" cy="15" r="6"/><path d="M50 22c12 9 17 18 15 27-1 4-4 7-7 9l5 20H37l5-20c-3-2-6-5-7-9-2-9 3-18 15-27z"/>${BASE}<path class="ln" d="M55 32l-9 12M40 60h20"/>`,
    N: `<path d="M34 78c0-14 6-21 13-28-8 4-14 5-20 1-4-3-4-9 0-13l15-14 2-10 7 8c16 1 27 15 27 33 0 8-2 15-4 23z"/>${BASE}<circle class="eye" cx="44" cy="31" r="3"/><path class="ln" d="M62 28c5 6 7 14 6 22"/>`,
    Q: `<path d="M29 52l-6-26 14 13 7-20 6 19 6-19 7 20 14-13-6 26z"/><circle cx="23" cy="24" r="4.5"/><circle cx="44" cy="17" r="4.5"/><circle cx="56" cy="17" r="4.5"/><circle cx="77" cy="24" r="4.5"/><path d="M31 78l4-26h30l4 26z"/>${BASE}<path class="ln" d="M33 60h34"/>`,
    K: `<path d="M46 6h8v8h8v8h-8v10h-8V22h-8v-8h8z"/><path d="M29 54c-6-10-2-20 9-20 6 0 10 4 12 9 2-5 6-9 12-9 11 0 15 10 9 20z"/><path d="M31 78l4-24h30l4 24z"/>${BASE}<path class="ln" d="M34 62h32"/>`,
  };

  const cache = {};
  // svg('wN') -> markup string
  OB.pieceSvg = function (code) {
    if (!cache[code]) {
      const side = code[0] === 'w' ? 'white' : 'black';
      cache[code] = `<svg class="pc-svg ${side}" viewBox="0 0 100 100" aria-hidden="true">${SHAPES[code[1]]}</svg>`;
    }
    return cache[code];
  };

  OB.pieceNames = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
})(window.OB = window.OB || {});
