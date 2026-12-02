// OpenBook trainer: every game mode for one course.
//   learn    - new lines, with arrows and notes
//   practice - spaced repetition (FSRS): lines that are due
//   drill    - random lines, no help, keep a perfect-line streak going
//   time     - 60 seconds, score a point per correct move, wrong moves cost 5 seconds
//   puzzles  - jump into the middle of a line and finish it
(function (OB) {
  'use strict';
  const { Game } = OB.chess;
  const { lineKey } = OB.pgn;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sideName = c => (c === 'w' ? 'White' : 'Black');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const MODES = [
    { id: 'learn', name: 'Learn', tip: 'New lines, shown with arrows and notes' },
    { id: 'practice', name: 'Practice', tip: 'Spaced repetition: lines that are due' },
    { id: 'drill', name: 'Drill', tip: 'Random lines, no help. Keep the streak alive' },
    { id: 'time', name: 'Time trial', tip: '60 seconds. A point per correct move' },
    { id: 'puzzles', name: 'Puzzles', tip: 'Jump into the middle of a line and finish it' },
    { id: 'arena', name: 'Arena', tip: 'The opponent plays what real Lichess players at your rating play' },
  ];
  const TIME_LIMIT = 60;
  const PUZZLES_PER_ROUND = 10;

  function mount(root, courseId, mode, onlyLine) {
    const course = OB.store.course(courseId);
    if (!course) { root.innerHTML = '<p class="empty">Course not found. <a href="#/">Back to the library</a></p>'; return () => {}; }
    if (!MODES.some(m => m.id === mode && !m.soon)) mode = 'learn';
    const lockInfo = OB.ui.unlock(course, mode);
    if (lockInfo.locked) { OB.toast(`Learn ${lockInfo.left} more line${lockInfo.left > 1 ? 's' : ''} first.`, 'npc'); mode = 'learn'; }
    const testing = mode !== 'learn'; // no arrows unless you get stuck

    const s0 = OB.store.courseStats(course);
    const sub = {
      learn: s0.total - s0.learned ? `${s0.total - s0.learned} new` : 'all learned',
      practice: s0.due ? `${s0.due} due` : 'nothing due',
      drill: 'no hints', time: '60 seconds', puzzles: 'finish the line', arena: 'real Lichess moves',
    };
    const cur = MODES.find(m => m.id === mode);
    root.innerHTML = `
      <div class="trainer mode-${mode}">
        <header class="t-head">
          <a class="icon-btn" href="#/course/${esc(course.id)}" aria-label="Back to course">←</a>
          <div class="t-title"><h2>${esc(course.name)}</h2><span id="sub">${cur.name} · ${sub[mode]}</span></div>
          <div class="line-pick-wrap"><button class="line-pick" id="linepick" hidden aria-haspopup="true" aria-expanded="false"></button></div>
          <div class="hud" id="hud" hidden></div>
        </header>
        <div class="t-left">
          <div class="runbar" id="runbar"><i></i><span class="rb-face"></span></div><div class="material" id="mat-top"></div><div class="board-row"><div class="evalbar ${course.color}" id="evalbar" title="Engine evaluation (Lichess cloud)"><i></i><span>–</span></div><div class="board-frame"><div id="board"></div><div class="stamp" id="stamp"></div></div></div><div class="material" id="mat-bot"></div>
          <div class="t-moves" id="moves"></div>
        </div>
        <aside class="t-panel">
          <div class="coach">
            <div class="coach-face" id="coach-face">${OB.face('calm')}</div>
            <div class="feed" id="feed"></div><div class="sr-only" id="sr" aria-live="polite"></div>
          </div>
          <div class="t-result" id="result" hidden></div>
          <div class="t-actions">
          <button class="btn subtle" id="hint" title="Hint (H)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>Hint</button>
          <button class="btn subtle" id="restart" title="Restart (R)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>Restart</button>
          <button class="btn subtle" id="flip" title="Flip board (F)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/></svg>Flip</button>
          </div>
          <div class="t-progress" id="progress"></div>
          <nav class="modes tiles" aria-label="Modes" id="modes">${OB.ui.modeTiles(course, mode)}</nav>
          <details class="lines" id="lines"><summary>All lines</summary><ol></ol></details>
        </aside>
      </div>`;

    const $ = sel => root.querySelector(sel);
    const board = new OB.Board($('#board'), { orientation: course.color, onMove: m => userMove(m) });
    // eval bar: every position shown on the board gets a Lichess cloud evaluation
    let evalSeq = 0;
    const baseSetGame = board.setGame.bind(board);
    board.setGame = (g, o) => { baseSetGame(g, o); if (g) { showEval(g.fen()); renderMaterial(g); } setHintLabel(false); };
    const VAL = { P: 1, N: 3, B: 3, R: 5, Q: 9 };
    function renderMaterial(g) {
      const b = g.board();
      const count = { w: { P: 0, N: 0, B: 0, R: 0, Q: 0 }, b: { P: 0, N: 0, B: 0, R: 0, Q: 0 } };
      for (const p of b) if (p && p[1] !== 'K') count[p[0]][p[1]]++;
      const start = { P: 8, N: 2, B: 2, R: 2, Q: 1 };
      // a promoted pawn shows up as an extra piece, not as a lost pawn
      const lost = c => {
        const extra = ['N', 'B', 'R', 'Q'].reduce((x, t) => x + Math.max(0, count[c][t] - start[t]), 0);
        const out = ['N', 'B', 'R', 'Q'].flatMap(t => Array(Math.max(0, start[t] - count[c][t])).fill(t));
        return Array(Math.max(0, 8 - count[c].P - extra)).fill('P').concat(out);
      };
      const onBoard = c => Object.keys(VAL).reduce((x, t) => x + VAL[t] * count[c][t], 0);
      const val = c => 39 - onBoard(c); // material missing compared with the start
      const me = board.orientation, them = me === 'w' ? 'b' : 'w';
      const row = (taker, victim) => {
        const pcs = lost(victim);
        const diff = val(victim) - val(taker);
        return pcs.map(t => `<span class="pc">${OB.pieceSvg(victim + t)}</span>`).join('') + (diff > 0 ? `<em>+${diff}</em>` : '');
      };
      const top = $('#mat-top'), bot = $('#mat-bot');
      if (top) top.innerHTML = row(them, me);   // what they've taken from you
      if (bot) bot.innerHTML = row(me, them);   // what you've taken from them
    }
    function setHintLabel(solve) {
      const h = $('#hint');
      if (!h) return;
      h.dataset.solve = solve ? '1' : '';
      h.innerHTML = solve ? OB.ui.UI_ICON.check + 'Solve' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>Hint';
    }
    let lastEval = null;
    function showEval(fen) {
      const my = ++evalSeq;
      if (!OB.ui.settings().evalBar) return;
      OB.eval.get(fen, () => my === evalSeq).then(v => {
        if (my !== evalSeq) return;
        lastEval = v;
        paintEval(v);
      });
    }
    // the side at the bottom of the board fills the bar from the bottom
    function paintEval(v) {
      const el = $('#evalbar');
      if (!el) return;
      const side = board.orientation;
      el.className = 'evalbar ' + side;
      const share = OB.eval.whiteShare(v);
      el.querySelector('i').style.height = (side === 'w' ? share : 100 - share) + '%';
      const mine = OB.eval.pawnsFor(v, side);
      const span = el.querySelector('span');
      span.textContent = OB.eval.label(v);
      span.className = mine == null || mine >= 0 ? 'mine' : 'theirs';
      el.setAttribute('aria-label', v ? `Eval ${OB.eval.label(v)} for ${(OB.eval.pawnsFor(v, 'w') >= 0) ? 'White' : 'Black'}` : 'No eval');
    }
    function flipBoard() {
      board.flip();
      paintEval(lastEval);
      if (game) renderMaterial(game);
    }
    // the coach's face follows what just happened
    let mood = 'calm', inARow = 0;
    function setMood(m) {
      if (m === mood) return;
      mood = m;
      const el = $('#coach-face');
      el.innerHTML = OB.face(m);
      el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    }
    // every result card gets a big face that matches how it went
    const resultEl = $('#result');
    new MutationObserver(() => {
      const b = resultEl.querySelector('.big');
      if (!b || resultEl.querySelector('.r-face')) return;
      const m = b.dataset.face ? b.dataset.face : /best|clean|locked/i.test(b.textContent) && b.classList.contains('ok') ? 'chad' : b.classList.contains('ok') ? 'smug' : b.classList.contains('bad') ? 'cry' : b.classList.contains('mid') ? 'sweat' : 'calm';
      b.insertAdjacentHTML('beforebegin', `<div class="r-face">${OB.face(m)}</div>`);
      setMood(m);
    }).observe(resultEl, { childList: true });
    let game, line, idx, mistakes, hints, wrongHere, queue, qi, timer, done;
    let feed = [];
    let view = null, liveMovable = null; // view: move number being looked at (null = the live position)
    // session scores for drill / time / puzzles
    const S = { streak: 0, score: 0, solved: 0, played: 0, clock: null, endsAt: 0, over: false };

    const learnedLines = () => course.lines.filter(l => OB.store.card(course.id, lineKey(l)));
    const poolLines = () => { const l = learnedLines(); return l.length ? l : course.lines; };

    // ---------- queue ----------
    function buildQueue(early) {
      const now = Date.now();
      if (onlyLine) return course.lines.filter(l => lineKey(l) === onlyLine);
      if (mode === 'learn') return course.lines.filter(l => !OB.store.card(course.id, lineKey(l)));
      if (mode === 'practice') {
        const byDue = (a, b) => OB.store.card(course.id, lineKey(a)).due - OB.store.card(course.id, lineKey(b)).due;
        const learned = learnedLines();
        return (early ? learned : learned.filter(l => OB.store.card(course.id, lineKey(l)).due <= now)).sort(byDue);
      }
      return shuffle(poolLines());
    }

    function renderProgress() {
      const mt = $('#modes');
      if (mt) { mt.innerHTML = OB.ui.modeTiles(course, mode); OB.ui.bindLocked(mt); }
      if (OB.renderChips) OB.renderChips(); // streak + goal ring stay current while you train
      const s = OB.store.courseStats(course);
      const pct = s.total ? Math.round(s.learned / s.total * 100) : 0;
      $('#progress').innerHTML = `
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="row"><span><b>${s.learned}</b>/${s.total} lines learned</span><span class="${s.due ? 'due' : ''}"><b>${s.due}</b> due</span></div>`;
      $('#lines ol').innerHTML = course.lines.map(l => {
        const k = lineKey(l);
        const card = OB.store.card(course.id, k);
        const status = card ? OB.srs.whenLabel(card) : 'new';
        return `<li><a href="#/train/${course.id}/learn/${encodeURIComponent(k)}"><span class="ln-moves">${esc(OB.pgn.lineText(l))}</span><span class="tag ${card ? (OB.srs.isDue(card) ? 'due' : 'ok') : 'new'}">${status}</span></a></li>`;
      }).join('');
    }

    function renderHud() {
      const hud = $('#hud');
      if (mode === 'learn' || mode === 'practice') { hud.hidden = true; return; }
      hud.hidden = false;
      const best = OB.store.best(course.id, mode);
      const flame = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 0-9z"/></svg>';
      const day = OB.store.bestToday(course.id, mode);
      const bestTxt = (day ? `<span class="hud-best">today ${day}</span>` : '') + (best ? `<span class="hud-best">best ${best}</span>` : '');
      if (mode === 'drill') hud.innerHTML = `<span class="hud-main ${S.streak ? 'lit' : ''}">${flame}<b>${S.streak}</b> streak</span>${bestTxt}`;
      if (mode === 'puzzles') hud.innerHTML = `<span class="hud-main"><b>${S.solved}</b>/${PUZZLES_PER_ROUND} solved</span>${bestTxt}`;
      if (mode === 'time') {
        const left = S.endsAt ? Math.max(0, Math.ceil((S.endsAt - Date.now()) / 1000)) : TIME_LIMIT;
        hud.innerHTML = `<span class="hud-main ${left <= 10 && S.endsAt ? 'hot' : ''}"><b>${left}s</b></span><span class="hud-main"><b>${S.score}</b> pts</span>${bestTxt}`;
      }
    }

    // ---------- feed of notes ----------
    // the coach talks in chat bubbles: newest at the bottom, older ones fade
    function say(label, text, kind = '') {
      feed.push({ label, text, kind });
      feed = feed.slice(-3);
      renderFeed();
      $('#sr').textContent = (label.replace(/<[^>]+>/g, '') + '. ' + (text || '')).trim();
    }
    function renderFeed() {
      const n = feed.length;
      $('#feed').innerHTML = feed.map((f, i) => `<div class="note ${f.kind} ${i < n - 1 ? 'old' : ''}"><div class="note-label">${f.label}</div>${f.text ? `<p>${esc(f.text)}</p>` : ''}</div>`).join('');
    }
    // replace the newest bubble (e.g. "Your move." becomes "Book move.")
    function unsay() { feed.pop(); }

    // a chess-annotation badge on the square + the meme guy popping out from the board edge
    function stamp(text, kind, sq) {
      let side = 'right';
      if (sq != null && sq >= 0) {
        board.badge(sq, text, kind);
        side = board.sqToXY(sq)[0] >= 4 ? 'left' : 'right'; // stay away from the square that matters
      }
      const s = $('#stamp');
      s.className = 'stamp';
      if (OB.ui.settings().memes === 'chill') return;
      s.innerHTML = OB.face({ brilliant: 'shades', blunder: 'cry', mate: 'chad', perfect: 'chad' }[kind] || 'calm');
      void s.offsetWidth; // restart the animation
      s.className = `stamp show ${kind} ${side}`;
      if (kind === 'blunder') {
        const b = $('#board');
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      }
    }

    // a big meme caption over the board for the big moments
    function caption(html, kind = '') {
      if (OB.ui.settings().memes === 'chill') return;
      const frame = $('.board-frame');
      const old = frame.querySelector('.cap-over');
      if (old) old.remove();
      const c = document.createElement('div');
      c.className = 'cap-over ' + kind;
      c.innerHTML = html;
      frame.appendChild(c);
      setTimeout(() => c.remove(), 1500);
    }

    function renderRunbar() {
      const rb = $('#runbar');
      if (!rb) return;
      const p = line && line.length ? Math.round(idx / line.length * 100) : 0;
      rb.style.setProperty('--p', p);
      rb.querySelector('.rb-face').innerHTML = OB.face(p >= 100 ? 'shades' : 'calm');
    }
    function renderMoves() {
      renderRunbar();
      view = null;
      paintMoves();
    }
    function paintMoves() {
      const played = line ? line.slice(0, idx) : [];
      const at = view == null ? idx : view;
      const nav = `<button class="nav-btn" data-nav="-1" aria-label="Previous move (left arrow)" ${at <= 0 ? 'disabled' : ''}>‹</button><button class="nav-btn" data-nav="1" aria-label="Next move (right arrow)" ${at >= idx ? 'disabled' : ''}>›</button>`;
      $('#moves').innerHTML = nav + played.map((n, i) => `<button class="chip ${i === at - 1 ? 'cur' : ''} ${i >= at ? 'ahead' : ''}" data-k="${i + 1}">${esc(OB.pgn.moveLabel(n))}</button>`).join('')
        + (view != null ? '<span class="chip viewing">Looking back · → to return</span>' : '');
      const mv = $('#moves');
      if (view == null) mv.scrollLeft = mv.scrollWidth; // phones: keep the newest move in sight
    }
    // look at an earlier position of this line (read-only); k = number of moves played
    function navTo(k) {
      if (mode === 'arena' || !line) return;
      k = Math.max(0, Math.min(idx, k));
      const lm = n => (n ? { from: line[n - 1].from, to: line[n - 1].to } : null);
      if (k === idx) {
        if (view == null) return;
        view = null;
        board.setGame(game, { lastMove: lm(idx) });
        board.movable = liveMovable;
      } else {
        if (view == null) liveMovable = board.movable;
        view = k;
        board.setGame(new Game(k ? line[k - 1].fen : course.root.fen), { lastMove: lm(k) });
        board.movable = null;
        board.setArrows([]);
      }
      paintMoves();
    }
    $('#moves').onclick = e => {
      const b = e.target.closest('[data-nav], [data-k]');
      if (!b || mode === 'arena') return;
      if (b.dataset.nav) navTo((view == null ? idx : view) + Number(b.dataset.nav));
      else navTo(Number(b.dataset.k));
    };

    // "#3 ▾": which line this is, and a quick jump to any other
    function renderLinePick() {
      const btn = $('#linepick');
      if (!btn) return;
      const n = line && line.length ? course.lines.findIndex(l => lineKey(l) === lineKey(line)) : -1;
      btn.hidden = n < 0 || !['learn', 'practice', 'drill'].includes(mode);
      btn.innerHTML = `#<b>${n + 1}</b> <span class="lp-of">/ ${course.lines.length}</span> ▾`;
      btn.title = `Line ${n + 1} of ${course.lines.length}: pick another`;
    }
    function closeLineMenu() {
      const m = root.querySelector('.line-menu');
      if (m) m.remove();
      $('#linepick').setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', onDocLineMenu, true);
    }
    function onDocLineMenu(e) { if (!e.target.closest('.line-pick-wrap')) closeLineMenu(); }
    $('#linepick').onclick = () => {
      if (root.querySelector('.line-menu')) return closeLineMenu();
      const cur = line ? lineKey(line) : '';
      const go = mode === 'practice' ? 'practice' : 'learn';
      const menu = document.createElement('div');
      menu.className = 'line-menu';
      menu.setAttribute('role', 'menu');
      // every line starts the same way: show only where each one goes its own way
      const all = course.lines;
      let shared = 0;
      while (all.length > 1 && all.every(l => l[shared] && l[shared].san === all[0][shared].san)) shared++;
      menu.innerHTML = all.map((l, i) => {
        const k = lineKey(l);
        const from = Math.min(shared, l.length - 1);
        const card = OB.store.card(course.id, k);
        const tag = card ? (OB.srs.isDue(card) ? ['due', 'due'] : ['ok', '✓']) : ['new', 'new'];
        return `<a role="menuitem" class="${k === cur ? 'on' : ''}" href="#/train/${course.id}/${go}/${encodeURIComponent(k)}"><b>#${i + 1}</b><span title="${esc(OB.pgn.lineText(l))}">${from ? '… ' : ''}${esc(OB.pgn.lineText(l.slice(from)))}</span><i class="tag ${tag[0]}">${tag[1]}</i></a>`;
      }).join('');
      $('.line-pick-wrap').appendChild(menu);
      $('#linepick').setAttribute('aria-expanded', 'true');
      const on = menu.querySelector('.on');
      if (on) on.scrollIntoView({ block: 'center' });
      setTimeout(() => document.addEventListener('click', onDocLineMenu, true), 0);
    };

    // ---------- arena: real-player replies from the Lichess explorer ----------
    const A = { node: null, rating: 1000, gen: 0 };
    function arenaRating() { return ((OB.store.data.arena || {})[course.id]) || 1000; }
    function setArenaRating(r) { OB.store.data.arena = OB.store.data.arena || {}; OB.store.data.arena[course.id] = r; OB.store.save(); }

    function arenaStart() {
      A.gen++;
      clearTimeout(timer);
      renderProgress();
      board.movable = null;
      game = new Game(course.root.fen);
      board.setGame(game);
      board.setArrows([]);
      line = []; idx = 0; renderMoves();
      feed = []; $('#feed').innerHTML = '';
      $('#hud').hidden = false;
      A.rating = arenaRating();
      $('#hud').innerHTML = `<span class="hud-main"><b>${A.rating}</b> rated</span><span class="hud-best">${S.solved}/${S.played} wins</span>`;
      const r = $('#result');
      if (!OB.lichess.token()) {
        r.hidden = false;
        r.innerHTML = `<div class="big">Arena</div><p>Your opponent plays the moves real Lichess players at your rating play, so you face what you'll really meet. It needs a free Lichess account (Lichess requires sign-in for its move database). OpenBook only asks for read-only access with no permissions.</p>
          <div class="row-btns"><button class="btn primary" id="connect">Connect Lichess</button></div>`;
        r.querySelector('#connect').onclick = () => OB.lichess.login().catch(e => OB.toast(e.message, 'bad'));
        return;
      }
      r.hidden = true;
      A.node = course.root;
      mistakes = 0; hints = 0; wrongHere = 0; done = false;
      const band = OB.lichess.nearestRating(A.rating);
      say(`Arena · rated ${A.rating}`, `Opponents play like real ${band ? band + '-rated' : 'under-1000'} players. Stay in your repertoire as long as you can.`, 'info');
      arenaStep(A.gen);
    }

    async function arenaStep(g) {
      if (g !== A.gen || done) return;
      const node = A.node;
      if (!OB.pgn.goodKids(node, course.color).length) return arenaEnd('prep');
      if (game.turn() === course.color) {
        board.movable = course.color;
        wrongHere = 0;
        say('Your move.', '', 'you');
        return;
      }
      board.movable = null;
      let ex;
      try {
        ex = await OB.lichess.explore(game.fen(), A.rating);
      } catch (e) {
        say(e.needsLogin ? 'Connect Lichess' : "Couldn't reach Lichess", e.message, 'bad');
        if (e.needsLogin) arenaStart();
        return;
      }
      if (g !== A.gen || done) return;
      if (!ex.total || !ex.moves.length) return arenaEnd('nogames');
      const pick = OB.lichess.pickWeighted(ex.moves);
      const m = game.move(pick.san);
      if (!m) return arenaEnd('nogames');
      (m.captured ? OB.sfx.capture : OB.sfx.move)();
      board.setGame(game, { lastMove: m, animate: m });
      const child = node.children.find(c => c.san === m.san);
      line.push({ san: m.san, fen: game.fen(), parent: { fen: node.fen } }); idx = line.length; renderArenaMoves();
      if (!child) return arenaEnd('gap', pick);
      A.node = child;
      say(`They play ${esc(OB.pgn.moveLabel(child))}`, `${Math.round(pick.share * 100)}% of players pick this here.`, 'opp');
      timer = setTimeout(() => arenaStep(g), 350);
    }

    function renderArenaMoves() {
      $('#moves').innerHTML = line.map((n, i) => `<span class="chip ${i === line.length - 1 ? 'cur' : ''}">${esc(n.san)}</span>`).join('') || '<span class="chip muted">Starting position</span>';
    }

    function arenaMove(m) {
      if (done) return false;
      const node = A.node;
      const child = OB.pgn.goodKids(node, course.color).find(c => c.san === m.san);
      if (child) {
        game.move(m.san);
        OB.store.logMove();
        (m.captured ? OB.sfx.capture : OB.sfx.right)();
        board.marks = {};
        board.setGame(game, { lastMove: m, animate: board.dragged ? null : m });
        board.setArrows([]);
        A.node = child;
        line.push({ san: m.san }); idx = line.length; renderArenaMoves();
        unsay();
        say(`Book move. ${esc(OB.pgn.moveLabel(child))}`, child.comment, 'good');
        inARow++; setMood(inARow >= 6 ? 'fire' : inARow >= 3 ? 'smug' : 'happy');
        const g = A.gen;
        timer = setTimeout(() => arenaStep(g), 250);
        return true;
      }
      OB.sfx.wrong();
      stamp('??', 'blunder', m.to);
      if (wrongHere === 0) caption('?? <em>Bro.</em>', 'bad');
      inARow = 0; setMood('cry');
      wrongHere++;
      if (wrongHere === 1) mistakes++;
      board.mark(m.to, 'bad', 700);
      unsay();
      if (wrongHere >= 2) {
        const good = OB.pgn.goodKids(node, course.color);
        board.setArrows(good.map(c => ({ from: c.from, to: c.to, kind: 'hint' })));
        say(`${esc(m.san)} isn't in your repertoire`, `Prepared here: ${good.map(c => c.san).join(', ')}.`, 'bad');
      } else say(`${esc(m.san)}? Not the book move.`, 'Try again.', 'bad');
      return false;
    }

    function arenaEnd(why, pick) {
      done = true;
      board.movable = null;
      S.played++;
      const won = !mistakes && !hints;
      if (won) S.solved++;
      A.rating = Math.max(100, A.rating + (won ? 12 : -12));
      setArenaRating(A.rating);
      if (won) stamp('!!', 'brilliant');
      OB.sfx.done();
      const reason = why === 'gap'
        ? `They played <b>${esc(pick.san)}</b> (${Math.round(pick.share * 100)}% of players here), and your course has no answer to it yet. That's a gap worth adding.`
        : why === 'prep' ? 'You reached the end of your preparation.' : 'Real players almost never reach this position, so the game ends here.';
      const r = $('#result');
      r.hidden = false;
      r.innerHTML = `<div class="big ${won ? 'ok' : 'bad'}">${won ? 'Win' : 'Loss'} · ${A.rating} (${won ? '+' : '−'}12)</div>
        <p>${reason}${mistakes ? ` You also left your repertoire ${mistakes} time${mistakes > 1 ? 's' : ''}.` : ''}</p>
        <div class="row-btns"><button class="btn primary" id="again">Next game <kbd>Enter</kbd></button>
        ${why === 'gap' ? `<a class="btn ghost" href="#/edit/${course.id}">Add a line</a>` : ''}</div>`;
      $('#hud').innerHTML = `<span class="hud-main"><b>${A.rating}</b> rated</span><span class="hud-best">${S.solved}/${S.played} wins</span>`;
      r.querySelector('#again').onclick = arenaStart;
      r.querySelector('#again').focus();
    }

    // ---------- starting a session ----------
    function start(early) {
      clearTimeout(timer);
      if (mode === 'arena') return arenaStart();
      queue = buildQueue(early);
      qi = 0;
      Object.assign(S, { streak: 0, score: 0, solved: 0, played: 0, lines: 0, endsAt: 0, over: false });
      clearInterval(S.clock);
      renderProgress();
      renderHud();
      if (!queue.length) return empty();
      if (mode === 'time') return countdown();
      if (mode === 'learn' && !onlyLine && !course.depthChosen && course.essentialsCount < course.allLines.length) return depthPicker();
      if (testing && mode !== 'practice' && !learnedLines().length) {
        S.notice = "You haven't learned any lines in this course yet, so this uses all of them. Learn mode first makes it easier.";
      }
      playLine(queue[0]);
    }

    // like the big trainers: pick Essentials or Full mastery before your first lesson
    function depthPicker() {
      board.movable = null;
      game = new Game(course.root.fen);
      board.setGame(game);
      line = []; idx = 0; renderMoves();
      const r = $('#result');
      r.hidden = false;
      r.innerHTML = `<div class="big">How deep do you want to go?</div>
        <div class="depth">
          <button type="button" class="depth-opt on" data-d="essentials"><b>Essentials</b><span>${course.essentialsCount} lines · most players start here</span></button>
          <button type="button" class="depth-opt" data-d="full"><b>Full mastery</b><span>${course.allLines.length} lines · every sideline</span></button>
        </div><p class="muted-line">You can switch any time on the course page.</p>`;
      r.querySelectorAll('.depth-opt').forEach(b => { b.onclick = () => { OB.store.setDepth(course.id, b.dataset.d); OB.route(); }; });
    }

    function countdown() {
      board.movable = null;
      game = new Game(course.root.fen);
      board.setGame(game);
      line = []; idx = 0; renderMoves();
      const r = $('#result');
      r.hidden = false;
      r.innerHTML = `<div class="big">Time trial</div><p>${TIME_LIMIT} seconds. Each correct move scores a point. A wrong move costs 3 seconds, every finished line gives you 3 back. Lines come one after another.</p>
        <button class="btn primary" id="go">Start <kbd>Enter</kbd></button>`;
      const go = r.querySelector('#go');
      go.focus();
      go.onclick = () => {
        r.hidden = true;
        S.endsAt = Date.now() + TIME_LIMIT * 1000;
        S.clock = setInterval(tick, 200);
        playLine(queue[0]);
      };
    }

    function tick() {
      renderHud();
      if (Date.now() >= S.endsAt) timeUp();
    }

    function timeUp() {
      clearInterval(S.clock);
      clearTimeout(timer);
      S.over = true;
      done = true;
      board.movable = null;
      const isBest = OB.store.setBest(course.id, 'time', S.score);
      OB.store.setBestToday(course.id, 'time', S.score);
      renderHud();
      if (isBest && S.score > 0) { stamp('!!', 'brilliant'); OB.sfx.done(); } else OB.sfx.move();
      const r = $('#result');
      r.hidden = false;
      r.innerHTML = `<div class="big ${isBest && S.score ? 'ok' : 'mid'}" data-face="${isBest && S.score ? 'pointing' : 'doomer'}">${isBest && S.score ? 'New best!' : "Time's up"}</div>
        <p>You scored <b>${S.score}</b> point${S.score === 1 ? '' : 's'} in ${S.lines || 0} line${S.lines === 1 ? '' : 's'}. Today: <b>${OB.store.bestToday(course.id, 'time')}</b> · Best: <b>${OB.store.best(course.id, 'time')}</b>.</p>
        <div class="row-btns"><button class="btn primary" id="again">Play again <kbd>Enter</kbd></button></div>`;
      r.querySelector('#again').onclick = () => { r.hidden = true; start(false); };
      r.querySelector('#again').focus();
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
        r.innerHTML = `<div class="big ok">All learned.</div><p>Every line is in your review queue now. Drill or Time trial while you wait.</p>
          <div class="row-btns"><a class="btn primary" href="#/train/${course.id}/practice">Practice</a><a class="btn ghost" href="#/train/${course.id}/time">Time trial</a></div>`;
      } else if (!s.learned) {
        r.innerHTML = `<div class="big">Nothing to review yet.</div><p>Learn a line and it shows up here tomorrow.</p>
          <a class="btn primary" href="#/train/${course.id}/learn">Start learning</a>`;
      } else {
        r.innerHTML = `<div class="big ok">You're caught up.</div><p>Go touch grass. Or drill. Next review ${OB.srs.whenLabel({ due: s.nextDue })}.</p>
          <div class="row-btns"><button class="btn primary" id="early">Review anyway</button><a class="btn ghost" href="#/train/${course.id}/drill">Drill instead</a></div>`;
        r.querySelector('#early').onclick = () => { r.hidden = true; start(true); };
      }
      feed = []; $('#feed').innerHTML = '';
    }

    // ---------- a line ----------
    function playLine(l) {
      line = l; idx = 0; mistakes = 0; hints = 0; wrongHere = 0; done = false;
      game = new Game(course.root.fen);
      board.clearMarks();
      board.setArrows([]);
      $('#result').hidden = true;
      feed = [];
      $('#feed').innerHTML = '';
      $('#stamp').className = 'stamp';
      if (S.notice) { say('Heads up', S.notice, 'info'); S.notice = ''; }

      if (mode === 'puzzles') {
        // jump in: replay the line silently up to one of your moves somewhere in the middle
        const yours = l.map((n, i) => i).filter(i => i >= 2 && OB.chess.parseFen(i ? l[i - 1].fen : course.root.fen).turn === course.color);
        const at = yours.length ? yours[Math.floor(Math.random() * yours.length)] : 0;
        for (let i = 0; i < at; i++) game.move(l[i].san);
        idx = at;
        const last = at ? l[at - 1] : null;
        board.setGame(game, { lastMove: last ? { from: last.from, to: last.to } : null });
        say(`Puzzle ${S.played + 1} of ${PUZZLES_PER_ROUND}`, last ? `The game went ${OB.pgn.lineText(l.slice(0, at))}. Your move.` : 'Your move.', 'info');
        renderMoves();
        renderHud();
        return step();
      }

      board.setGame(game);
      const label = mode === 'learn' ? `Learning · line ${qi + 1} of ${queue.length}`
        : mode === 'practice' ? `Practice · line ${qi + 1} of ${queue.length}`
          : mode === 'drill' ? `Drill · line ${S.played + 1}` : '';
      if (label) say(label, mode === 'learn' && qi === 0 && !onlyLine ? course.root.comment : '', 'info');
      renderLinePick();
      renderMoves();
      renderHud();
      step();
    }

    function yourTurn() { return game.turn() === course.color; }

    function step() {
      clearTimeout(timer);
      if (S.over) return;
      if (idx >= line.length) return finish();
      const node = line[idx];
      if (!yourTurn()) {
        board.movable = null;
        const delay = mode === 'time' ? 160 : idx === 0 ? 450 : 550;
        const g0 = game;
        timer = setTimeout(() => {
          if (game !== g0 || done) return; // the position changed (restart, new line): drop this reply
          const m = game.move(node.san);
          if (!m) return;
          idx++;
          (m.captured ? OB.sfx.capture : OB.sfx.move)();
          board.setGame(game, { lastMove: m, animate: m });
          board.setArrows([]);
          if (node.mark && !document.documentElement.classList.contains('no-badges')) board.badge(m.to, node.mark, 'dub');
          if (mode !== 'time') say(`They play ${esc(OB.pgn.moveLabel(node))}`, mode === 'learn' || mode === 'practice' ? node.comment : '', 'opp');
          renderMoves();
          step();
        }, delay);
        return;
      }
      wrongHere = 0;
      board.movable = course.color;
      if (mode === 'learn') {
        // like a real course: you get the idea, not the move. Hints only if you ask or miss.
        board.setArrows([]);
        if (OB.ui.settings().nameMove) say(`Play <b>${esc(node.san)}</b>.`, '', 'you');
        else say('Your move.', 'Find the book move. Stuck? Hit Hint.', 'you');
      } else {
        board.setArrows([]);
        if (mode !== 'time') say('Your move.', '', 'you');
      }
    }

    function userMove(m) {
      if (mode === 'arena') return arenaMove(m);
      if (done || S.over) return false;
      const node = line[idx];
      if (m.san === node.san) {
        game.move(m.san);
        idx++;
        OB.store.logMove();
        (m.captured ? OB.sfx.capture : OB.sfx.right)();
        board.marks = {};
        board.setGame(game, { lastMove: m, animate: board.dragged ? null : m });
        board.setArrows([]);
        board.mark(m.to, 'good', 600);
        if (!document.documentElement.classList.contains('no-badges')) board.badge(m.to, '✓', 'ok');
        if (OB.ui.settings().memes === 'unhinged' && Math.random() < 0.35) caption(['Book <em>move.</em>', 'Built <em>different.</em>', 'Theory <em>enjoyer.</em>', 'Ez <em>clap.</em>'][Math.floor(Math.random() * 4)]);
        if (mode === 'time') { S.score++; renderHud(); }
        else {
          unsay(); // replace the "Your move" / "Play X" prompt
          say(`Book move. ${esc(OB.pgn.moveLabel(node))}`, mode === 'learn' || mode === 'practice' ? node.comment : '', 'good');
          inARow++; setMood(inARow >= 6 ? 'fire' : inARow >= 3 ? 'smug' : 'happy');
        }
        if (/#$/.test(node.san)) { stamp('#', 'mate', m.to); setMood('chad'); caption(course.kind === 'trap' ? 'They fell <em>for it.</em>' : 'Check<em>mate.</em>'); OB.sfx.brilliant(); }
        renderMoves();
        step();
        return true;
      }
      const parent = idx === 0 ? course.root : line[idx - 1];
      // a known mistake: say exactly why it's bad
      const known = OB.pgn.mistakeFor(parent, m.san, course.color);
      if (known) {
        OB.sfx.wrong();
        stamp(known.mark || '?', 'blunder', m.to);
        if (wrongHere === 0) { caption('Classic <em>mistake.</em>', 'bad'); mistakes++; }
        wrongHere++;
        inARow = 0; setMood('cry');
        board.mark(m.to, 'bad', 700);
        if (mode !== 'time') unsay();
        say(`${esc(m.san)}${known.mark || '?'} A classic mistake.`, (known.comment || 'People fall for this one all the time.') + ' Try again.', 'bad');
        if (mode === 'time') { S.endsAt -= 3000; renderHud(); }
        if (wrongHere >= 2) board.setArrows([{ from: node.from, to: node.to, kind: 'hint' }]);
        if (mode === 'drill' && S.streak) { S.streak = 0; renderHud(); setMood('rage'); }
        return false;
      }
      // another move you've prepared in this position, just not this line's
      if (OB.pgn.goodKids(parent, course.color).some(c => c.san === m.san)) {
        OB.sfx.wrong();
        board.mark(m.from, 'alt', 700);
        if (mode !== 'time') unsay();
        say('Also in your repertoire', `${m.san} is prepared too, but this line goes another way. Try again.`, 'alt');
        return false;
      }
      OB.sfx.wrong();
      stamp('??', 'blunder', m.to);
      if (wrongHere === 0) caption('?? <em>Bro.</em>', 'bad');
      inARow = 0; setMood('cry');
      wrongHere++;
      if (wrongHere === 1) mistakes++;
      board.mark(m.to, 'bad', 700);
      if (mode === 'time') {
        S.endsAt -= 3000;
        board.setArrows([{ from: node.from, to: node.to, kind: 'hint' }]);
        feed = [];
        say(`−3s · ${esc(m.san)}?? The move is ${esc(node.san)}`, '', 'bad');
        renderHud();
        return false;
      }
      unsay();
      if (wrongHere >= 2) {
        board.setArrows([{ from: node.from, to: node.to, kind: 'hint' }]);
        say(`${esc(m.san)}? Not the book move.`, `It's ${node.san}. Play it to keep going.`, 'bad');
      } else if (mode === 'learn') {
        board.mark(node.from, 'hint'); // learning: one miss shows which piece moves
        say(`${esc(m.san)}? Not the book move.`, `Here's a nudge: move the highlighted ${OB.pieceNames[game.get(node.from)[1]]}.`, 'bad');
      } else {
        say(`${esc(m.san)}? Not the book move.`, 'Try again. Hint is there if you need it.', 'bad');
      }
      if (mode === 'drill' && S.streak) { S.streak = 0; renderHud(); setMood('rage'); }
      explainWrong(m, node);
      return false;
    }

    // after a wrong move: compare the engine's view of your move with the book move's
    function explainWrong(m, node) {
      const before = game.fen();
      const gw = new Game(before), gb = new Game(before);
      if (!gw.move(m.san) || !gb.move(node.san)) return;
      const last = feed[feed.length - 1];
      if (!last) return;
      Promise.all([OB.eval.get(gw.fen()), OB.eval.get(gb.fen())]).then(([vw, vb]) => {
        if (!feed.includes(last) || last.explained || game.fen() !== before) return;
        last.explained = true;
        const pw = OB.eval.pawnsFor(vw, course.color), pb = OB.eval.pawnsFor(vb, course.color);
        if (pw == null || pb == null) return;
        const loss = pb - pw;
        const msg = loss < 0.5 ? `Engine says ${m.san} is playable too. It's just not this course's move.`
          : loss < 1.5 ? `Engine says ${m.san} is an inaccuracy: it gives away about ${loss.toFixed(1)} pawns.`
            : pw <= -50 ? `Engine says ${m.san} gets you mated. Big no.`
              : `Engine says ${m.san} is a real mistake: about ${Math.min(loss, 20).toFixed(1)} pawns worse.`;
        last.text = msg + ' ' + (last.text || '');
        renderFeed();
      });
    }

    function hint() {
      if (mode === 'arena') {
        if (done || !A.node || !yourTurn()) return;
        hints++;
        board.setArrows(OB.pgn.goodKids(A.node, course.color).map(c => ({ from: c.from, to: c.to, kind: 'hint' })));
        return;
      }
      if (done || S.over || !line || idx >= line.length || !yourTurn()) return;
      const node = line[idx];
      hints++;
      inARow = 0; setMood('sweat');
      if (mode === 'drill' && S.streak) { S.streak = 0; renderHud(); }
      // first press shows which piece moves; the button turns into Solve, which plays the move
      if ($('#hint').dataset.solve) {
        if (mode === 'time') { S.endsAt -= 3000; S.score = Math.max(0, S.score - 1); renderHud(); } // Solve costs what it gives
        const mv = game.moves().find(x => x.san === node.san);
        if (mv) { board.dragged = false; userMove(mv); }
        return;
      }
      board.mark(node.from, 'hint');
      setHintLabel(true);
    }

    // LEARNED! / PERFECTED! / LOCKED IN! with a star burst over the board
    function celebrate(word, gold) {
      const frame = $('.board-frame');
      if (!frame) return;
      const old = frame.querySelector('.cel');
      if (old) old.remove();
      const pts = Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 37 : 48, a = i * Math.PI / 12; return (50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1); }).join(' ');
      const lines = gold ? ['Book moves only.', 'They never stood a chance.', 'Zero hints. Clean.'] : ['Line locked in.', 'One more for the brain.', 'Theory acquired.'];
      const c = document.createElement('div');
      c.className = 'cel ' + (gold ? 'gold' : '');
      c.innerHTML = `<svg class="burst" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${pts}"/></svg><b>${word}</b><small>${lines[Math.floor(Math.random() * lines.length)]}</small>`;
      frame.appendChild(c);
      setTimeout(() => c.classList.add('out'), 1600);
      setTimeout(() => c.remove(), 1900);
    }

    function nextInQueue() {
      qi++;
      if (qi >= queue.length) { queue = queue.concat(shuffle(poolLines())); }
      playLine(queue[qi]);
    }

    function finish() {
      done = true;
      board.movable = null;
      const clean = !mistakes && !hints;
      if (mode === 'time') {
        // a finished line buys time; then straight into the next one
        S.endsAt += 3000;
        S.lines = (S.lines || 0) + 1;
        feed = [];
        say(`+3s · line ${S.lines} done`, '', 'good');
        renderHud();
        timer = setTimeout(nextInQueue, 250);
        return;
      }
      const word = mode === 'learn' ? (clean ? 'Perfected!' : 'Learned!') : mode === 'practice' ? (clean ? 'Perfected!' : 'Locked in!') : null;
      if (word && !/#$/.test(line[line.length - 1].san)) {
        celebrate(word, clean);
        stamp(clean ? '!!' : '✓', clean ? 'perfect' : 'brilliant', line[line.length - 1].to);
        if (clean) OB.sfx.brilliant();
      } else if (clean) {
        stamp('!!', 'brilliant', line.length ? line[line.length - 1].to : -1);
        if (!/#$/.test(line[line.length - 1].san)) caption(course.kind === 'trap' ? 'They fell <em>for it.</em>' : 'Book <em>move.</em>');
        OB.sfx.brilliant();
      }
      OB.sfx.done();
      const r = $('#result');
      r.hidden = false;

      if (mode === 'drill') {
        S.played++;
        if (clean) S.streak++;
        const isBest = OB.store.setBest(course.id, 'drill', S.streak);
        const isDay = OB.store.setBestToday(course.id, 'drill', S.streak);
        renderHud();
        r.innerHTML = `<div class="big ${clean ? 'ok' : 'bad'}">${clean ? (isBest && S.streak > 1 ? `New best: ${S.streak} in a row` : isDay && S.streak > 1 ? `Best today: ${S.streak} in a row` : `${S.streak} in a row`) : "Streak's gone."}</div>
          <p>${clean ? 'Clean line. Keep it going.' : 'Happens. Back to zero, go again.'}</p>
          <div class="row-btns"><button class="btn primary" id="next">Next line <kbd>Enter</kbd></button></div>`;
        const next = r.querySelector('#next');
        next.onclick = nextInQueue;
        next.focus();
        return;
      }

      if (mode === 'puzzles') {
        S.played++;
        if (clean) S.solved++;
        const last = S.played >= PUZZLES_PER_ROUND;
        if (last) OB.store.setBest(course.id, 'puzzles', S.solved);
        renderHud();
        r.innerHTML = last
          ? `<div class="big ${S.solved >= 8 ? 'ok' : 'mid'}" data-face="${S.solved >= 8 ? 'bigbrain' : S.solved <= 4 ? 'brainlet' : 'sweat'}">${S.solved}/${PUZZLES_PER_ROUND} solved</div><p>${S.solved === PUZZLES_PER_ROUND ? 'Flawless.' : S.solved >= 8 ? 'Strong round.' : 'The lines you missed are worth a Practice session.'} Best: <b>${OB.store.best(course.id, 'puzzles')}</b>.</p>
             <div class="row-btns"><button class="btn primary" id="again">New round <kbd>Enter</kbd></button></div>`
          : `<div class="big ${clean ? 'ok' : 'bad'}">${clean ? 'Solved' : 'Missed'}</div><p>${clean ? 'Clean finish.' : 'You got there in the end. It counts as a miss.'}</p>
             <div class="row-btns"><button class="btn primary" id="next">Next puzzle <kbd>Enter</kbd></button></div>`;
        if (last) { const a = r.querySelector('#again'); a.onclick = () => start(false); a.focus(); }
        else { const n = r.querySelector('#next'); n.onclick = nextInQueue; n.focus(); }
        return;
      }

      // learn / practice: update spaced repetition
      const key = lineKey(line);
      const grade = mode === 'learn' ? (mistakes || hints ? OB.srs.HARD : OB.srs.GOOD) : OB.srs.gradeFrom({ mistakes, hints });
      const card = OB.srs.review(OB.store.card(course.id, key), grade);
      OB.store.setCard(course.id, key, card);
      renderProgress();
      const verdict = grade === OB.srs.GOOD ? ['Zero hints. Clean.', 'ok'] : grade === OB.srs.HARD ? ['Line locked in.', 'mid'] : ['We need to talk.', 'bad'];
      const more = qi + 1 < queue.length;
      r.innerHTML = `
        <div class="big ${verdict[1]}">${verdict[0]}</div>
        <p>${mistakes ? `${mistakes} mistake${mistakes > 1 ? 's' : ''}` : 'No mistakes'}${hints ? `, ${hints} hint${hints > 1 ? 's' : ''}` : ''}. Back for review <b>${OB.srs.whenLabel(card)}</b>.</p>
        <div class="row-btns">
          ${more ? '<button class="btn primary" id="next">Next line <kbd>Enter</kbd></button>' : `<a class="btn primary" href="#/train/${course.id}/${mode === 'learn' ? 'practice' : 'drill'}">${mode === 'learn' ? 'Practice these' : 'Drill'}</a>`}
          <button class="btn subtle" id="again">Run it back</button>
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
    $('#restart').onclick = () => start(false);
    $('#flip').onclick = flipBoard;
    const keys = e => {
      if (document.querySelector('dialog[open]')) return;
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (mode !== 'arena' && line) { e.preventDefault(); navTo((view == null ? idx : view) + (e.key === 'ArrowLeft' ? -1 : 1)); } }
      else if (e.key === 'Escape') closeLineMenu();
      else if (e.key === 'h' || e.key === 'H') hint();
      else if (e.key === 'f' || e.key === 'F') flipBoard();
      else if (e.key === 'r' || e.key === 'R') start(false);
      else if (e.key === 'Enter') {
        const b = $('#result:not([hidden]) .btn.primary');
        if (b) { e.preventDefault(); b.click(); }
      }
    };
    document.addEventListener('keydown', keys);

    start(false);
    return () => { A.gen++; done = true; clearTimeout(timer); clearInterval(S.clock); document.removeEventListener('keydown', keys); document.removeEventListener('click', onDocLineMenu, true); board.destroy(); };
  }

  OB.trainer = { mount, MODES };
})(window.OB = window.OB || {});
