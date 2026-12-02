// OpenBook board: draws a position, lets you move by click or drag, shows arrows and highlights.
// It doesn't know the rules itself; it asks a Game (js/chess.js) for the legal moves.
(function (OB) {
  'use strict';
  const { sqName, FILES } = OB.chess;

  class Board {
    // opts: { orientation: 'w'|'b', onMove: (move) => boolean|Promise<boolean> }
    constructor(el, opts = {}) {
      this.el = el;
      this.orientation = opts.orientation || 'w';
      this.onMove = opts.onMove || (() => true);
      this.game = null;
      this.movable = null; // color allowed to move, or null
      this.selected = -1;
      this.lastMove = null;
      this.arrows = [];
      this.marks = {}; // sq -> class
      this.build();
    }

    build() {
      this.el.classList.add('board');
      this.el.innerHTML = '<div class="b-squares"></div><div class="b-pieces"></div><svg class="b-arrows" viewBox="0 0 8 8"></svg><div class="b-promo" hidden></div>';
      this.sqLayer = this.el.querySelector('.b-squares');
      this.pcLayer = this.el.querySelector('.b-pieces');
      this.arrowLayer = this.el.querySelector('.b-arrows');
      this.promoLayer = this.el.querySelector('.b-promo');
      for (let i = 0; i < 64; i++) {
        const d = document.createElement('div');
        this.sqLayer.appendChild(d);
      }
      this.el.addEventListener('pointerdown', e => this.down(e));
      this._onMove = e => this.moveDrag(e);
      this._onUp = e => this.up(e);
      this._onCancel = () => { if (this.drag) { this.drag = null; this.render(); } };
      window.addEventListener('pointermove', this._onMove);
      window.addEventListener('pointerup', this._onUp);
      window.addEventListener('pointercancel', this._onCancel);
      this.el.addEventListener('contextmenu', e => e.preventDefault());
    }

    // screen cell (0..63, top-left first) <-> board square
    cellToSq(cell) { return this.orientation === 'w' ? cell : 63 - cell; }
    sqToXY(sq) {
      const c = this.orientation === 'w' ? sq : 63 - sq;
      return [c & 7, c >> 3];
    }

    destroy() {
      window.removeEventListener('pointermove', this._onMove);
      window.removeEventListener('pointerup', this._onUp);
      window.removeEventListener('pointercancel', this._onCancel);
      this.cancelPromotion();
    }

    cancelPromotion() {
      if (!this.promoLayer.hidden) { this.promoLayer.hidden = true; if (this._promoResolve) this._promoResolve(null); }
      this._promoResolve = null;
    }

    setGame(game, { lastMove = null, animate = null } = {}) {
      this.cancelPromotion();
      this.drag = null;
      this.game = game;
      this.lastMove = lastMove;
      this.selected = -1;
      this.render(animate);
    }

    flip(color) {
      this.orientation = color || (this.orientation === 'w' ? 'b' : 'w');
      this.render();
    }

    setArrows(list) { this.arrows = list || []; this.drawArrows(); }
    mark(sq, cls, ms) {
      this.marks[sq] = cls;
      this.renderSquares();
      if (ms) setTimeout(() => { if (this.marks[sq] === cls) { delete this.marks[sq]; this.renderSquares(); } }, ms);
    }
    clearMarks() { this.marks = {}; this.renderSquares(); }

    render(animate) {
      this.renderSquares();
      this.renderPieces(animate);
      this.drawArrows();
    }

    renderSquares() {
      const cells = this.sqLayer.children;
      const legalTargets = new Set();
      const captureTargets = new Set();
      if (this.selected >= 0 && this.game) {
        for (const m of this.game.moves()) if (m.from === this.selected) (m.captured ? captureTargets : legalTargets).add(m.to);
      }
      const b = this.game ? this.game.board() : [];
      const checkSq = this.game && this.game.inCheck() ? b.indexOf(this.game.turn() + 'K') : -1;
      for (let cell = 0; cell < 64; cell++) {
        const sq = this.cellToSq(cell);
        const r = sq >> 3, f = sq & 7;
        const cls = ['sq', (r + f) % 2 ? 'dark' : 'light'];
        if (this.lastMove && (sq === this.lastMove.from || sq === this.lastMove.to)) cls.push('last');
        if (sq === this.selected) cls.push('sel');
        if (legalTargets.has(sq)) cls.push('dot');
        if (captureTargets.has(sq)) cls.push('ring');
        if (sq === checkSq) cls.push('check');
        if (this.marks[sq]) cls.push(this.marks[sq]);
        const d = cells[cell];
        d.className = cls.join(' ');
        // coordinates on the bottom row and left column
        const x = cell & 7, y = cell >> 3;
        let label = '';
        if (y === 7) label += `<span class="co f">${FILES[f]}</span>`;
        if (x === 0) label += `<span class="co r">${8 - r}</span>`;
        if (d._label !== label) { d.innerHTML = label; d._label = label; }
      }
    }

    renderPieces(animate) {
      const b = this.game ? this.game.board() : [];
      this.pcLayer.innerHTML = '';
      this.pieceEls = {};
      for (let sq = 0; sq < 64; sq++) {
        if (!b[sq]) continue;
        const el = document.createElement('div');
        el.className = 'pc';
        el.innerHTML = OB.pieceSvg(b[sq]);
        const [x, y] = this.sqToXY(sq);
        el.style.transform = `translate(${x * 100}%, ${y * 100}%)`;
        this.pcLayer.appendChild(el);
        this.pieceEls[sq] = el;
      }
      // slide the piece that just moved from its old square
      if (animate && this.pieceEls[animate.to]) {
        const el = this.pieceEls[animate.to];
        const [fx, fy] = this.sqToXY(animate.from);
        const [tx, ty] = this.sqToXY(animate.to);
        el.style.transition = 'none';
        el.style.transform = `translate(${fx * 100}%, ${fy * 100}%)`;
        el.getBoundingClientRect(); // apply the start position before transitioning
        el.style.transition = '';
        el.style.transform = `translate(${tx * 100}%, ${ty * 100}%)`;
      }
    }

    drawArrows() {
      const parts = [];
      for (const a of this.arrows) {
        const from = typeof a.from === 'string' ? OB.chess.sqIndex(a.from) : a.from;
        const to = typeof a.to === 'string' ? OB.chess.sqIndex(a.to) : a.to;
        const [x1, y1] = this.sqToXY(from), [x2, y2] = this.sqToXY(to);
        const cx1 = x1 + 0.5, cy1 = y1 + 0.5, cx2 = x2 + 0.5, cy2 = y2 + 0.5;
        const dx = cx2 - cx1, dy = cy2 - cy1, len = Math.hypot(dx, dy);
        const ux = dx / len, uy = dy / len;
        const head = 0.32, w = 0.11;
        const ex = cx2 - ux * head, ey = cy2 - uy * head;
        const sx = cx1 + ux * 0.28, sy = cy1 + uy * 0.28;
        const px = -uy, py = ux;
        const pts = [
          [sx + px * w, sy + py * w], [ex + px * w, ey + py * w], [ex + px * 0.26, ey + py * 0.26], [cx2 - ux * 0.06, cy2 - uy * 0.06],
          [ex - px * 0.26, ey - py * 0.26], [ex - px * w, ey - py * w], [sx - px * w, sy - py * w],
        ].map(p => p.map(n => n.toFixed(3)).join(',')).join(' ');
        parts.push(`<polygon class="arrow ${a.kind || ''}" points="${pts}"/>`);
      }
      this.arrowLayer.innerHTML = parts.join('');
    }

    // ---------- input ----------

    sqAt(e) {
      const r = this.el.getBoundingClientRect();
      const x = Math.floor((e.clientX - r.left) / r.width * 8);
      const y = Math.floor((e.clientY - r.top) / r.height * 8);
      if (x < 0 || x > 7 || y < 0 || y > 7) return -1;
      return this.cellToSq(y * 8 + x);
    }

    canMove(sq) {
      if (!this.game || !this.movable || this.busy) return false;
      const p = this.game.get(sq);
      return !!p && p[0] === this.movable && this.game.turn() === this.movable;
    }

    down(e) {
      if (e.button !== 0 || !this.promoLayer.hidden) return;
      const sq = this.sqAt(e);
      if (sq < 0) return;
      if (this.selected >= 0 && sq !== this.selected && !this.canMove(sq)) {
        this.dragged = false;
        this.tryMove(this.selected, sq);
        return;
      }
      if (!this.canMove(sq)) { this.selected = -1; this.renderSquares(); return; }
      this.selected = sq;
      this.renderSquares();
      const el = this.pieceEls[sq];
      if (el) {
        e.preventDefault();
        this.drag = { sq, el, startX: e.clientX, startY: e.clientY, moved: false };
      }
    }

    moveDrag(e) {
      const d = this.drag;
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 4) return;
      d.moved = true;
      const r = this.el.getBoundingClientRect();
      const size = r.width / 8;
      d.el.classList.add('dragging');
      d.el.style.transition = 'none';
      d.el.style.transform = `translate(${e.clientX - r.left - size / 2}px, ${e.clientY - r.top - size / 2}px) scale(1.12)`;
    }

    up(e) {
      const d = this.drag;
      if (!d) return;
      this.drag = null;
      if (!d.moved) return; // a click: keep it selected and wait for the target click
      d.el.classList.remove('dragging');
      const to = this.sqAt(e);
      if (to >= 0 && to !== d.sq) { this.dragged = true; this.tryMove(d.sq, to); }
      else this.render();
    }

    async tryMove(from, to) {
      const options = this.game.moves().filter(m => m.from === from && m.to === to);
      this.selected = -1;
      if (!options.length) { this.render(); return; }
      let promo = null;
      if (options[0].promo) {
        promo = await this.askPromotion(this.game.get(from)[0], to);
        if (!promo) { this.render(); return; }
      }
      const move = options.find(m => (m.promo || null) === promo) || options[0];
      this.busy = true;
      try {
        const accepted = await this.onMove(move);
        if (!accepted) this.render();
      } finally {
        this.busy = false;
      }
    }

    askPromotion(color, to) {
      return new Promise(resolve => {
        this._promoResolve = resolve;
        const [x] = this.sqToXY(to);
        this.promoLayer.innerHTML = '';
        this.promoLayer.style.left = `${x * 12.5}%`;
        for (const t of 'QNRB') {
          const btn = document.createElement('button');
          btn.className = 'promo-btn';
          btn.innerHTML = OB.pieceSvg(color + t);
          btn.setAttribute('aria-label', 'Promote to ' + OB.pieceNames[t]);
          btn.onclick = ev => { ev.stopPropagation(); this.promoLayer.hidden = true; resolve(t); };
          this.promoLayer.appendChild(btn);
        }
        const cancel = document.createElement('button');
        cancel.className = 'promo-btn cancel';
        cancel.textContent = '×';
        cancel.onclick = ev => { ev.stopPropagation(); this.promoLayer.hidden = true; resolve(null); };
        this.promoLayer.appendChild(cancel);
        this.promoLayer.hidden = false;
      });
    }
  }

  // A chess-annotation badge (!!, ?? or #) on a square's corner, like the big chess sites show.
  Board.prototype.badge = function (sq, text, kind) {
    const [x, y] = this.sqToXY(sq);
    const b = document.createElement('div');
    b.className = 'b-badge ' + (kind || '');
    b.textContent = text;
    b.style.left = `${Math.min((x + 1) * 12.5, 96)}%`;
    b.style.top = `${Math.max(y * 12.5, 4)}%`;
    this.el.appendChild(b);
    setTimeout(() => b.classList.add('out'), 1100);
    setTimeout(() => b.remove(), 1500);
  };

  // A small static board for cards and previews. last = { from, to } to highlight.
  OB.miniBoard = function (fen, orientation = 'w', last = null) {
    const b = OB.chess.parseFen(fen).b;
    let h = '<div class="mini" aria-hidden="true">';
    for (let cell = 0; cell < 64; cell++) {
      const sq = orientation === 'w' ? cell : 63 - cell;
      const cls = ((sq >> 3) + (sq & 7)) % 2 ? 'd' : 'l';
      const lm = last && (sq === last.from || sq === last.to) ? ' lm' : '';
      h += `<i class="${cls}${lm}">${b[sq] ? OB.pieceSvg(b[sq]) : ''}</i>`;
    }
    return h + '</div>';
  };

  // The position a course is "about": a few moves into its first line (the whole line for a trap).
  OB.showcase = function (c) {
    const line = c.lines[0] || (c.allLines || [])[0];
    if (!line || !line.length) return { fen: c.root.fen, last: null };
    const n = c.kind === 'trap' ? line.length : Math.min(line.length, c.color === 'w' ? 5 : 6);
    const node = line[n - 1];
    return { fen: node.fen, last: { from: node.from, to: node.to } };
  };

  OB.Board = Board;
  OB.sqLabel = sqName;
})(window.OB = window.OB || {});
