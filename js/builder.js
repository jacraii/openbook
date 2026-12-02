// OpenBook board builder: build a course by playing moves on a board, for both sides.
// It edits the same PGN as the text box, so you can switch between the two any time.
(function (OB) {
  'use strict';
  const { Game } = OB.chess;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // el: container. textarea: the PGN box to keep in sync. getColor: () => 'w' | 'b'
  function mount(el, textarea, getColor) {
    el.innerHTML = `
      <div class="builder">
        <div class="board-frame"><div class="bd"></div></div>
        <div class="bd-side">
          <div class="bd-path"></div>
          <div class="bd-nav">
            <button type="button" class="btn ghost sm" data-a="start" title="Back to the start">⏮</button>
            <button type="button" class="btn ghost sm" data-a="back" title="Back one move">←</button>
            <button type="button" class="btn ghost sm" data-a="fwd" title="Forward (main line)">→</button>
            <button type="button" class="btn ghost sm" data-a="flip" title="Flip board">Flip</button>
            <button type="button" class="btn danger sm" data-a="del" title="Delete this move and everything after it">Delete move</button>
          </div>
          <div class="bd-branches"></div>
          <label class="bd-note">Note on this move <small>(shown after it's played)</small><textarea rows="3" placeholder="Why is this move good? What's the plan?"></textarea></label>
          <p class="muted-line">Play moves for both sides. Going back and playing a different move makes a new line.</p>
        </div>
      </div>`;
    const board = new OB.Board(el.querySelector('.bd'), { orientation: getColor(), onMove: m => play(m) });
    const note = el.querySelector('.bd-note textarea');
    let root, cur;

    function load() {
      const parsed = OB.pgn.parse(textarea.value);
      root = parsed.root;
      cur = root;
      draw();
    }

    function sync() {
      const name = (textarea.form && textarea.form.name && textarea.form.name.value) || 'My course';
      textarea.value = OB.pgn.write(root, { Event: name });
      textarea.dispatchEvent(new Event('input'));
    }

    function draw() {
      const game = new Game(cur.fen);
      board.movable = game.turn();
      board.setGame(game, { lastMove: cur.san ? { from: cur.from, to: cur.to } : null });
      board.setArrows(cur.children.map((c, i) => ({ from: c.from, to: c.to, kind: i ? 'learn' : '' })));
      const path = OB.pgn.pathTo(cur);
      el.querySelector('.bd-path').innerHTML = path.length
        ? path.map(n => `<button type="button" class="chip" data-go="${path.indexOf(n)}">${esc(OB.pgn.moveLabel(n))}</button>`).join('')
        : '<span class="chip muted">Starting position</span>';
      el.querySelectorAll('.bd-path [data-go]').forEach(b => { b.onclick = () => { cur = path[+b.dataset.go]; draw(); }; });
      el.querySelector('.bd-branches').innerHTML = cur.children.length
        ? `<span class="muted-line">Next in your course:</span> ${cur.children.map((c, i) => `<button type="button" class="chip ${i ? '' : 'cur'}" data-child="${i}">${esc(c.san)}</button>`).join('')}`
        : '<span class="muted-line">End of this line. Play a move to continue it.</span>';
      el.querySelectorAll('.bd-branches [data-child]').forEach(b => { b.onclick = () => { cur = cur.children[+b.dataset.child]; draw(); }; });
      note.value = cur.san ? cur.comment || '' : root.comment || '';
      note.closest('label').firstChild.textContent = cur.san ? `Note on ${OB.pgn.moveLabel(cur)} ` : 'Course intro ';
      el.querySelector('[data-a="del"]').disabled = !cur.san;
    }

    function play(m) {
      let child = cur.children.find(c => c.san === m.san);
      if (!child) {
        const g = new Game(cur.fen);
        g.move(m.san);
        child = OB.pgn.makeNode(cur, { san: m.san, from: m.from, to: m.to, fen: g.fen() });
        cur.children.push(child);
        sync();
      }
      cur = child;
      OB.sfx.move();
      draw();
      return true;
    }

    note.addEventListener('input', () => {
      if (cur.san) cur.comment = note.value.replace(/[{}]/g, '').trim();
      else root.comment = note.value.replace(/[{}]/g, '').trim();
      sync();
    });

    el.querySelector('.bd-nav').onclick = e => {
      const a = e.target.closest('[data-a]');
      if (!a) return;
      const act = a.dataset.a;
      if (act === 'start') cur = root;
      if (act === 'back' && cur.parent) cur = cur.parent;
      if (act === 'fwd' && cur.children[0]) cur = cur.children[0];
      if (act === 'flip') board.flip();
      if (act === 'del' && cur.parent) {
        const p = cur.parent;
        p.children = p.children.filter(c => c !== cur);
        cur = p;
        sync();
      }
      draw();
    };

    load();
    return { reload: load, setOrientation: c => board.flip(c) };
  }

  OB.builder = { mount };
})(window.OB = window.OB || {});
