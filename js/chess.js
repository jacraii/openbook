// OpenBook chess rules: legal moves, SAN, FEN.
// Squares are 0..63: 0 = a8, 7 = h8, 56 = a1, 63 = h1 (row 0 is rank 8).
// Pieces are two-letter strings: 'wP', 'bN', ... or null for empty.
(function (OB) {
  'use strict';

  const FILES = 'abcdefgh';
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const KING = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const ROOK = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const BISHOP = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

  const sqName = i => FILES[i & 7] + (8 - (i >> 3));
  const sqIndex = n => (8 - parseInt(n[1], 10)) * 8 + FILES.indexOf(n[0]);
  const at = (r, f) => (r >= 0 && r < 8 && f >= 0 && f < 8 ? r * 8 + f : -1);
  const other = c => (c === 'w' ? 'b' : 'w');

  // ---------- positions (plain objects, never mutated) ----------

  function parseFen(fen) {
    const [placement, turn, castling, ep, half, full] = fen.trim().split(/\s+/);
    const b = new Array(64).fill(null);
    let i = 0;
    for (const ch of placement) {
      if (ch === '/') continue;
      if (/\d/.test(ch)) { i += +ch; continue; }
      b[i++] = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase();
    }
    if (i !== 64) throw new Error('Bad FEN: ' + fen);
    return {
      b,
      turn: turn === 'b' ? 'b' : 'w',
      cas: castling && castling !== '-' ? castling : '',
      ep: ep && ep !== '-' ? sqIndex(ep) : -1,
      half: +half || 0,
      full: +full || 1,
    };
  }

  function toFen(st) {
    let s = '';
    for (let r = 0; r < 8; r++) {
      let empty = 0;
      for (let f = 0; f < 8; f++) {
        const p = st.b[r * 8 + f];
        if (!p) { empty++; continue; }
        if (empty) { s += empty; empty = 0; }
        s += p[0] === 'w' ? p[1] : p[1].toLowerCase();
      }
      if (empty) s += empty;
      if (r < 7) s += '/';
    }
    return `${s} ${st.turn} ${st.cas || '-'} ${st.ep >= 0 ? sqName(st.ep) : '-'} ${st.half} ${st.full}`;
  }

  // The part of the FEN that identifies a position for repertoire lookups (no move counters).
  const posKey = st => toFen(st).split(' ').slice(0, 4).join(' ');

  // ---------- attacks and move generation ----------

  function attacked(b, sq, by) {
    const r = sq >> 3, f = sq & 7;
    const pr = by === 'w' ? r + 1 : r - 1; // a white pawn attacks from the row below
    for (const df of [-1, 1]) { const s = at(pr, f + df); if (s >= 0 && b[s] === by + 'P') return true; }
    for (const [dr, df] of KNIGHT) { const s = at(r + dr, f + df); if (s >= 0 && b[s] === by + 'N') return true; }
    for (const [dr, df] of KING) { const s = at(r + dr, f + df); if (s >= 0 && b[s] === by + 'K') return true; }
    const slide = (dirs, a, c) => {
      for (const [dr, df] of dirs) {
        let rr = r + dr, ff = f + df;
        for (;;) {
          const s = at(rr, ff);
          if (s < 0) break;
          const p = b[s];
          if (p) { if (p[0] === by && (p[1] === a || p[1] === c)) return true; break; }
          rr += dr; ff += df;
        }
      }
      return false;
    };
    return slide(ROOK, 'R', 'Q') || slide(BISHOP, 'B', 'Q');
  }

  const kingSquare = (b, c) => b.indexOf(c + 'K');
  const inCheck = st => attacked(st.b, kingSquare(st.b, st.turn), other(st.turn));

  function pseudoMoves(st) {
    const { b, turn: c } = st;
    const o = other(c);
    const out = [];
    const add = (from, to, flags, promo) => out.push({ from, to, piece: b[from][1], captured: flags === 'e' ? 'P' : b[to] ? b[to][1] : null, flags, promo: promo || null });
    for (let sq = 0; sq < 64; sq++) {
      const p = b[sq];
      if (!p || p[0] !== c) continue;
      const r = sq >> 3, f = sq & 7, t = p[1];
      if (t === 'P') {
        const dir = c === 'w' ? -1 : 1;
        const startRow = c === 'w' ? 6 : 1;
        const lastRow = c === 'w' ? 0 : 7;
        const push = (to, flags) => {
          if ((to >> 3) === lastRow) for (const q of 'QRBN') add(sq, to, flags, q);
          else add(sq, to, flags);
        };
        const one = at(r + dir, f);
        if (one >= 0 && !b[one]) {
          push(one, 'n');
          const two = at(r + 2 * dir, f);
          if (r === startRow && !b[two]) add(sq, two, 'b');
        }
        for (const df of [-1, 1]) {
          const to = at(r + dir, f + df);
          if (to < 0) continue;
          if (b[to] && b[to][0] === o) push(to, 'c');
          else if (to === st.ep) add(sq, to, 'e');
        }
      } else if (t === 'N' || t === 'K') {
        for (const [dr, df] of t === 'N' ? KNIGHT : KING) {
          const to = at(r + dr, f + df);
          if (to >= 0 && (!b[to] || b[to][0] === o)) add(sq, to, b[to] ? 'c' : 'n');
        }
      } else {
        const dirs = t === 'R' ? ROOK : t === 'B' ? BISHOP : ROOK.concat(BISHOP);
        for (const [dr, df] of dirs) {
          let rr = r + dr, ff = f + df;
          for (;;) {
            const to = at(rr, ff);
            if (to < 0) break;
            if (b[to]) { if (b[to][0] === o) add(sq, to, 'c'); break; }
            add(sq, to, 'n');
            rr += dr; ff += df;
          }
        }
      }
    }
    // castling: king and rook on their squares, path empty, king not passing through check
    const home = c === 'w' ? 60 : 4;
    if (b[home] === c + 'K' && !attacked(b, home, o)) {
      const [k, q] = c === 'w' ? ['K', 'Q'] : ['k', 'q'];
      if (st.cas.includes(k) && b[home + 3] === c + 'R' && !b[home + 1] && !b[home + 2] &&
          !attacked(b, home + 1, o) && !attacked(b, home + 2, o)) add(home, home + 2, 'k');
      if (st.cas.includes(q) && b[home - 4] === c + 'R' && !b[home - 1] && !b[home - 2] && !b[home - 3] &&
          !attacked(b, home - 1, o) && !attacked(b, home - 2, o)) add(home, home - 2, 'q');
    }
    return out;
  }

  function applyMove(st, m) {
    const b = st.b.slice();
    const c = st.turn;
    const p = b[m.from];
    b[m.to] = m.promo ? c + m.promo : p;
    b[m.from] = null;
    if (m.flags === 'e') b[m.to + (c === 'w' ? 8 : -8)] = null;
    if (m.flags === 'k') { b[m.from + 1] = b[m.from + 3]; b[m.from + 3] = null; }
    if (m.flags === 'q') { b[m.from - 1] = b[m.from - 4]; b[m.from - 4] = null; }
    let cas = st.cas;
    if (p[1] === 'K') cas = cas.replace(c === 'w' ? /[KQ]/g : /[kq]/g, '');
    for (const [sq, ch] of [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']]) {
      if (m.from === sq || m.to === sq) cas = cas.replace(ch, '');
    }
    return {
      b,
      turn: other(c),
      cas,
      ep: m.flags === 'b' ? (m.from + m.to) / 2 : -1,
      half: p[1] === 'P' || m.captured ? 0 : st.half + 1,
      full: c === 'b' ? st.full + 1 : st.full,
    };
  }

  function legalMoves(st) {
    return pseudoMoves(st).filter(m => {
      const nx = applyMove(st, m);
      return !attacked(nx.b, kingSquare(nx.b, st.turn), nx.turn);
    });
  }

  // ---------- SAN (the move notation people write: Nf3, exd5, O-O, e8=Q+) ----------

  function toSan(st, m, legal) {
    let s;
    if (m.flags === 'k') s = 'O-O';
    else if (m.flags === 'q') s = 'O-O-O';
    else if (m.piece === 'P') {
      s = (m.captured ? FILES[m.from & 7] + 'x' : '') + sqName(m.to) + (m.promo ? '=' + m.promo : '');
    } else {
      s = m.piece;
      const rivals = legal.filter(x => x.to === m.to && x.from !== m.from && x.piece === m.piece);
      if (rivals.length) {
        const sameFile = rivals.some(x => (x.from & 7) === (m.from & 7));
        const sameRank = rivals.some(x => (x.from >> 3) === (m.from >> 3));
        if (!sameFile) s += FILES[m.from & 7];
        else if (!sameRank) s += sqName(m.from)[1];
        else s += sqName(m.from);
      }
      if (m.captured) s += 'x';
      s += sqName(m.to);
    }
    const nx = applyMove(st, m);
    if (inCheck(nx)) s += legalMoves(nx).length ? '+' : '#';
    return s;
  }

  const cleanSan = s => s.replace(/[+#?!]+$/g, '').replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O').replace(/=/, '');

  // Find the legal move a SAN string means (lenient about +, #, !, ?, '=' and 0-0).
  function moveFromSan(st, san) {
    const want = cleanSan(san.trim());
    const legal = legalMoves(st);
    for (const m of legal) {
      const s = toSan(st, m, legal);
      if (cleanSan(s) === want) return { ...m, san: s };
    }
    // also accept long algebraic like e2e4 or e7e8q
    const lan = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/i.exec(want);
    if (lan) {
      const from = sqIndex(lan[1].toLowerCase()), to = sqIndex(lan[2].toLowerCase());
      const promo = lan[3] ? lan[3].toUpperCase() : null;
      const m = legal.find(x => x.from === from && x.to === to && (x.promo || null) === (x.promo ? promo || 'Q' : null));
      if (m) return { ...m, san: toSan(st, m, legal) };
    }
    return null;
  }

  // ---------- a small game object for the UI ----------

  class Game {
    constructor(fen = START) {
      this.st = parseFen(fen);
      this.history = []; // [{move, before}]
    }
    fen() { return toFen(this.st); }
    key() { return posKey(this.st); }
    turn() { return this.st.turn; }
    get(sq) { return this.st.b[typeof sq === 'string' ? sqIndex(sq) : sq]; }
    board() { return this.st.b.slice(); }
    inCheck() { return inCheck(this.st); }
    moves() {
      const legal = legalMoves(this.st);
      return legal.map(m => ({ ...m, san: toSan(this.st, m, legal) }));
    }
    // move('Nf3') or move({ from, to, promo }) -> the move played, or null if illegal
    move(x) {
      let m;
      if (typeof x === 'string') m = moveFromSan(this.st, x);
      else m = this.moves().find(y => y.from === x.from && y.to === x.to && (!y.promo || y.promo === (x.promo || 'Q')));
      if (!m) return null;
      this.history.push({ move: m, before: this.st });
      this.st = applyMove(this.st, m);
      return m;
    }
    undo() {
      const h = this.history.pop();
      if (!h) return null;
      this.st = h.before;
      return h.move;
    }
    isGameOver() { return legalMoves(this.st).length === 0; }
  }

  // perft: counts move-tree leaves to a depth. Used by tests to prove the rules are right.
  function perft(st, depth) {
    if (depth === 0) return 1;
    const ms = legalMoves(st);
    if (depth === 1) return ms.length;
    let n = 0;
    for (const m of ms) n += perft(applyMove(st, m), depth - 1);
    return n;
  }

  OB.chess = { START, FILES, Game, parseFen, toFen, posKey, legalMoves, applyMove, toSan, moveFromSan, sqName, sqIndex, perft, inCheck };
})(typeof window !== 'undefined' ? (window.OB = window.OB || {}) : (globalThis.OB = globalThis.OB || {}));
