// OpenBook trainer: Learn and Practice modes for one course.
// Learn walks you through lines you haven't seen (with arrows). Practice tests lines that are due.
(function (OB) {
  'use strict';
  const { Game } = OB.chess;
  const { lineKey } = OB.pgn;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sideName = c => (c === 'w' ? 'White' : 'Black');

  const MODES = [
    { id: 'learn', name: 'Learn', tip: 'New lines, shown with arrows and notes' },
    { id: 'practice', name: 'Practice', tip: 'Spaced repetition: lines that are due' },
    { id: 'drill', name: 'Drill', soon: true },
    { id: 'time', name: 'Time trial', soon: true },
    { id: 'puzzles', name: 'Puzzles', soon: true },
    { id: 'arena', name: 'Arena', soon: true },
  ];

  function mount(root, courseId, mode, onlyLine) {
    const course = OB.store.course(courseId);
    if (!course) { root.innerHTML = '<p class="empty">Course not found. <a href="#/">Back to the library</a></p>'; return () => {}; }
    mode = mode === 'practice' ? 'practice' : 'learn';

    root.innerHTML = `
      <div class="trainer">
        <div class="t-left">
          <div class="board-frame"><div id="board"></div></div>
          <div class="t-moves" id="moves"></div>
        </div>
        <aside class="t-panel">
          <div class="t-head">
            <a class="icon-btn" href="#/" aria-label="Back to library">←</a>
            <div>
              <div class="eyebrow ${course.color}">${sideName(course.color)} repertoire</div>
              <h2>${esc(course.name)}</h2>
            </div>
          </div>
          <div class="modes">${MODES.map(m => m.soon
            ? `<span class="mode soon" title="Coming soon">${m.name}<small>soon</small></span>`
            : `<a class="mode ${m.id === mode ? 'on' : ''}" href="#/train/${course.id}/${m.id}" title="${m.tip}">${m.name}</a>`).join('')}</div>
          <div class="t-progress" id="progress"></div>
          <div class="feed" id="feed" aria-live="polite"></div>
          <div class="t-result" id="result" hidden></div>
          <div class="t-actions">
            <button class="btn ghost" id="hint" title="Hint (H)">Hint</button>
            <button class="btn ghost" id="restart" title="Restart line (R)">Restart</button>
            <button class="btn ghost" id="flip" title="Flip board (F)">Flip</button>
          </div>
          <details class="lines" id="lines"><summary>All lines</summary><ol></ol></details>
        </aside>
      </div>`;

    const $ = sel => root.querySelector(sel);
    const board = new OB.Board($('#board'), { orientation: course.color, onMove: m => userMove(m) });
    let game, line, idx, mistakes, hints, wrongHere, queue, qi, timer, done;
    let feed = [];

    // ---------- queue ----------
    function buildQueue(early) {
      const now = Date.now();
      if (onlyLine) return course.lines.filter(l => lineKey(l) === onlyLine);
      if (mode === 'learn') return course.lines.filter(l => !OB.store.card(course.id, lineKey(l)));
      const learned = course.lines.filter(l => OB.store.card(course.id, lineKey(l)));
      const byDue = (a, b) => OB.store.card(course.id, lineKey(a)).due - OB.store.card(course.id, lineKey(b)).due;
      if (early) return learned.sort(byDue);
      return learned.filter(l => OB.store.card(course.id, lineKey(l)).due <= now).sort(byDue);
    }

    function renderProgress() {
      const s = OB.store.courseStats(course);
      const pct = s.total ? Math.round(s.learned / s.total * 100) : 0;
      $('#progress').innerHTML = `
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="row"><span><b>${s.learned}</b>/${s.total} lines learned</span><span class="${s.due ? 'due' : ''}"><b>${s.due}</b> due</span></div>`;
      $('#lines ol').innerHTML = course.lines.map(l => {
        const k = lineKey(l);
        const card = OB.store.card(course.id, k);
        const status = card ? OB.srs.whenLabel(card) : 'new';
        return `<li><a href="#/train/${course.id}/learn/${encodeURIComponent(k)}"><span class="ln-moves">${esc(movesText(l))}</span><span class="tag ${card ? (OB.srs.isDue(card) ? 'due' : 'ok') : 'new'}">${status}</span></a></li>`;
      }).join('');
    }

    // "1.e4 e5 2.Nf3 Nc6": numbers on White's moves only (and on a first move by Black)
    function movesText(l) {
      return l.map((n, i) => { const lab = OB.pgn.moveLabel(n); return i > 0 && lab.includes('...') ? n.san : lab; }).join(' ');
    }

    // ---------- feed of notes ----------
    function say(label, text, kind = '') {
      feed.unshift({ label, text, kind });
      feed = feed.slice(0, 3);
      $('#feed').innerHTML = feed.map((f, i) => `<div class="note ${f.kind} ${i ? 'old' : ''}"><div class="note-label">${f.label}</div>${f.text ? `<p>${esc(f.text)}</p>` : ''}</div>`).join('');
    }

    function renderMoves() {
      const played = line.slice(0, idx);
      $('#moves').innerHTML = played.length
        ? played.map((n, i) => `<span class="chip ${i === idx - 1 ? 'cur' : ''}">${esc(OB.pgn.moveLabel(n))}</span>`).join('')
        : '<span class="chip muted">Starting position</span>';
    }

    // ---------- a line ----------
    function start(early) {
      queue = buildQueue(early);
      qi = 0;
      renderProgress();
      if (!queue.length) return empty();
      playLine(queue[0]);
    }

    function empty() {
      board.movable = null;
      game = new Game(course.root.fen);
      board.setGame(game);
      board.setArrows([]);
      line = []; idx = 0; renderMoves();
      const s = OB.store.courseStats(course);
      const r = $('#result');
      r.hidden = false;
      if (mode === 'learn') {
        r.innerHTML = `<div class="big ok">All lines learned</div><p>Every line in this course is in your spaced-repetition queue.</p>
          <a class="btn primary" href="#/train/${course.id}/practice">Go to Practice</a>`;
      } else if (!s.learned) {
        r.innerHTML = `<div class="big">Nothing to practice yet</div><p>Learn a few lines first. They join your practice queue as you finish them.</p>
          <a class="btn primary" href="#/train/${course.id}/learn">Start learning</a>`;
      } else {
        r.innerHTML = `<div class="big ok">All caught up</div><p>Next review ${OB.srs.whenLabel({ due: s.nextDue })}. Reviewing early is fine, it just counts for less.</p>
          <button class="btn primary" id="early">Review anyway</button>`;
        r.querySelector('#early').onclick = () => { r.hidden = true; start(true); };
      }
      feed = []; $('#feed').innerHTML = '';
    }

    function playLine(l) {
      line = l; idx = 0; mistakes = 0; hints = 0; wrongHere = 0; done = false;
      game = new Game(course.root.fen);
      board.setGame(game);
      board.setArrows([]);
      board.clearMarks();
      $('#result').hidden = true;
      feed = [];
      $('#feed').innerHTML = '';
      const label = `${mode === 'learn' ? 'Learning' : 'Practice'} · line ${qi + 1} of ${queue.length}`;
      say(label, mode === 'learn' && qi === 0 && !onlyLine ? course.root.comment : '', 'info');
      renderMoves();
      step();
    }

    function yourTurn() { return game.turn() === course.color; }

    function step() {
      clearTimeout(timer);
      if (idx >= line.length) return finish();
      const node = line[idx];
      if (!yourTurn()) {
        board.movable = null;
        timer = setTimeout(() => {
          const m = game.move(node.san);
          idx++;
          (m.captured ? OB.sfx.capture : OB.sfx.move)();
          board.setGame(game, { lastMove: m, animate: m });
          board.setArrows([]);
          say(`They play ${esc(OB.pgn.moveLabel(node))}`, node.comment);
          renderMoves();
          step();
        }, idx === 0 ? 450 : 550);
        return;
      }
      wrongHere = 0;
      board.movable = course.color;
      if (mode === 'learn') {
        board.setArrows([{ from: node.from, to: node.to, kind: 'learn' }]);
        say(`Play <b>${esc(node.san)}</b>`, node.comment, 'you');
      } else {
        board.setArrows([]);
        say('Your move', '', 'you');
      }
    }

    function userMove(m) {
      if (done) return false;
      const node = line[idx];
      if (m.san === node.san) {
        game.move(m.san);
        idx++;
        OB.store.logMove();
        (m.captured ? OB.sfx.capture : OB.sfx.right)();
        board.setGame(game, { lastMove: m, animate: board.dragged ? null : m });
        board.setArrows([]);
        board.mark(m.to, 'good', 600);
        feed.shift(); // replace the "Your move" / "Play X" prompt
        say(`✓ ${esc(OB.pgn.moveLabel(node))}`, node.comment, 'good');
        renderMoves();
        step();
        return true;
      }
      // another move you've prepared in this position, just not this line's
      const parent = idx === 0 ? course.root : line[idx - 1];
      if (parent.children.some(c => c.san === m.san)) {
        OB.sfx.wrong();
        board.mark(m.from, 'alt', 700);
        feed.shift();
        say('Also in your repertoire', `${m.san} is prepared too, but this line goes another way. Try again.`, 'alt');
        board.setArrows(mode === 'learn' ? [{ from: node.from, to: node.to, kind: 'learn' }] : []);
        return false;
      }
      OB.sfx.wrong();
      wrongHere++;
      if (wrongHere === 1) mistakes++;
      board.mark(m.to, 'bad', 700);
      feed.shift();
      if (wrongHere >= 2 || mode === 'learn') {
        board.setArrows([{ from: node.from, to: node.to, kind: 'hint' }]);
        say(`${esc(m.san)} isn't in your repertoire`, `The move here is ${node.san}. Play it to continue.`, 'bad');
      } else {
        say(`${esc(m.san)} isn't in your repertoire`, 'Try again. Press Hint if you are stuck.', 'bad');
      }
      return false;
    }

    function hint() {
      if (done || !line || idx >= line.length || !yourTurn()) return;
      const node = line[idx];
      hints++;
      if (board.arrows.length) return;
      // first show which piece moves, then (second press) the full arrow
      if (!board.marks[node.from]) board.mark(node.from, 'hint');
      else board.setArrows([{ from: node.from, to: node.to, kind: 'hint' }]);
    }

    function finish() {
      done = true;
      board.movable = null;
      const key = lineKey(line);
      const grade = mode === 'learn' ? (mistakes ? OB.srs.HARD : OB.srs.GOOD) : OB.srs.gradeFrom({ mistakes, hints });
      const card = OB.srs.review(OB.store.card(course.id, key), grade);
      OB.store.setCard(course.id, key, card);
      OB.sfx.done();
      renderProgress();
      const verdict = grade === OB.srs.GOOD ? ['Perfect line', 'ok'] : grade === OB.srs.HARD ? ['Line complete', 'mid'] : ['Needs work', 'bad'];
      const more = qi + 1 < queue.length;
      const r = $('#result');
      r.hidden = false;
      r.innerHTML = `
        <div class="big ${verdict[1]}">${verdict[0]}</div>
        <p>${mistakes ? `${mistakes} mistake${mistakes > 1 ? 's' : ''}` : 'No mistakes'}${hints ? `, ${hints} hint${hints > 1 ? 's' : ''}` : ''}. Back for review <b>${OB.srs.whenLabel(card)}</b>.</p>
        <div class="row-btns">
          ${more ? '<button class="btn primary" id="next">Next line <kbd>Enter</kbd></button>' : `<a class="btn primary" href="#/train/${course.id}/${mode === 'learn' ? 'practice' : 'practice'}">${mode === 'learn' ? 'Practice these' : 'Done'}</a>`}
          <button class="btn ghost" id="again">Replay</button>
        </div>`;
      const next = r.querySelector('#next');
      if (next) { next.onclick = () => { qi++; playLine(queue[qi]); }; next.focus(); }
      r.querySelector('#again').onclick = () => playLine(line);
      if (!more && mode === 'practice') {
        // a missed line comes back in 10 minutes: offer it again now
        const left = buildQueue(false);
        if (left.length) {
          r.querySelector('.row-btns').insertAdjacentHTML('afterbegin', '<button class="btn primary" id="more">Keep going</button>');
          r.querySelector('#more').onclick = () => start(false);
        }
      }
    }

    $('#hint').onclick = hint;
    $('#restart').onclick = () => line && line.length && playLine(line);
    $('#flip').onclick = () => board.flip();
    const keys = e => {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'h' || e.key === 'H') hint();
      else if (e.key === 'f' || e.key === 'F') board.flip();
      else if (e.key === 'r' || e.key === 'R') { if (line && line.length) playLine(line); }
      else if (e.key === 'Enter') { const n = $('#next'); if (n) { e.preventDefault(); n.click(); } }
    };
    document.addEventListener('keydown', keys);

    start(false);
    return () => { clearTimeout(timer); document.removeEventListener('keydown', keys); };
  }

  OB.trainer = { mount };
})(window.OB = window.OB || {});
