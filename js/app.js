// OpenBook app: hash router and the pages (home/openings, course, create/edit, data).
(function (OB) {
  'use strict';
  const view = document.getElementById('view');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const REPO = 'https://github.com/jacraii/openbook';
  let cleanup = () => {};
  let filter = 'all';
  let search = '';

  function download(name, text, type = 'text/plain') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'course';

  function toast(text, kind = '') {
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2200);
    setTimeout(() => t.remove(), 2700);
  }
  OB.toast = toast;

  const disc = c => `<span class="disc ${c}" title="You play ${c === 'w' ? 'White' : 'Black'}"></span>`;
  const lvlPill = c => (c.level === 'Trap' ? '<span class="lvl trap">Trap</span>' : c.level === 'Spicy' ? '<span class="lvl spicy">Spicy</span>' : '') + (c.custom ? '<span class="lvl mine">Yours</span>' : '');

  // ---------- header chips: streak and due ----------
  const FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 0-9z"/></svg>';
  const DAILY_GOAL = 30; // moves a day
  function renderChips() {
    let due = 0, first = null;
    for (const c of OB.store.allCourses()) { const s = OB.store.courseStats(c); if (s.due && !first) first = c; due += s.due; }
    const streak = OB.store.streak();
    const today = OB.store.movesToday();
    const p = Math.min(100, Math.round(today / DAILY_GOAL * 100));
    const tier = streak >= 30 ? 'legend' : streak >= 7 ? 'hot' : streak >= 3 ? 'warm' : '';
    document.getElementById('chips').innerHTML = `
      ${streak ? `<span class="chip-stat streak ${tier}" title="${streak}-day streak · today ${today}/${DAILY_GOAL} moves" style="--p:${p}">
        <span class="ring">${FLAME}</span>${streak} day${streak > 1 ? 's' : ''}
      </span>` : ''}
      ${due ? `<a class="chip-stat due" href="#/train/${first.id}/practice" title="Lines ready to review">${due} due</a>` : ''}`;
  }

  // light ranks from lines learned
  const RANKS = [[0, 'Fresh account'], [5, 'Book Worm'], [20, 'Theory Nerd'], [50, 'Prep Goblin'], [100, 'Walking Opening Book'], [200, 'Engine in Disguise']];
  const rankOf = n => RANKS.filter(r => n >= r[0]).pop()[1];

  // ---------- home / openings ----------
  function card(c, big) {
    const s = OB.store.courseStats(c);
    const pct = s.total ? Math.round(s.learned / s.total * 100) : 0;
    const sc = OB.showcase(c);
    const link = s.due ? ['practice', `Review ${s.due} →`] : s.learned < s.total ? ['learn', s.learned ? 'Keep going →' : 'Play line 1 →'] : ['drill', 'Drill it →'];
    return `
      <article class="course ${c.kind === 'trap' ? 'is-trap' : ''} ${big ? 'pick' : ''}">
        <a class="course-link" href="#/course/${c.id}" aria-label="${esc(c.name)}"></a>
        <div class="thumb">${OB.miniBoard(sc.fen, c.color, sc.last)}${c.kind === 'trap' ? '<span class="trap-badge">??</span>' : ''}<span class="card-face">${OB.face(OB.courseFace(c))}</span></div>
        <div class="course-body">
          <h3>${esc(c.name)}${lvlPill(c)}</h3>
          <div class="side-word">${c.color === 'w' ? 'White' : 'Black'}${c.kind === 'trap' ? ' · trap' : ` · ${s.total} lines`}</div>
          <p>${esc(c.blurb || '')}</p>
          ${s.learned ? `<div class="course-foot"><div class="bar"><i style="width:${pct}%"></i></div><span class="num">${s.learned}/${s.total}</span></div>` : ''}
          <a class="go" href="#/train/${c.id}/${link[0]}">${link[1]}</a>
        </div>
      </article>`;
  }

  // the home page meme row: a Wojak per player type, each linking to the opening that fits
  const CAST = [
    ['npc', 'Plays the <em>London</em> every single game', 'london'],
    ['chad', "Opens with the <em>King's Gambit</em>", 'kings-gambit'],
    ['rage', 'Sacs a knight on <em>move 4</em>', 'halloween'],
    ['bigbrain', 'Knows 30 moves of <em>Najdorf</em>', 'najdorf'],
    ['shades', 'Sets <em>traps</em> on purpose', 'trap-fishing-pole'],
    ['tired', 'Lost to the <em>Caro-Kann</em> again', 'counter-caro'],
    ['cry', 'Hung the queen on <em>move 6</em>', 'trap-legal'],
    ['fire', 'Plays the <em>Dragon</em> for fun', 'sicilian'],
  ];

  // Today's opening: one opening per day, the whole catalog in turn.
  const SERIES_START = new Date(2026, 11, 1);
  function openingOfTheDay(all) {
    const openings = all.filter(c => !c.custom && c.kind !== 'trap');
    const day = Math.max(0, Math.floor((Date.now() - SERIES_START) / 86400000));
    return { c: openings[day % openings.length], day: day + 1 };
  }

  function listCourses() {
    const all = OB.store.allCourses();
    const q = search.trim().toLowerCase();
    return all.filter(c => {
      if (filter === 'w' && (c.color !== 'w' || c.kind === 'trap')) return false;
      if (filter === 'b' && (c.color !== 'b' || c.kind === 'trap')) return false;
      if (filter === 'trap' && c.kind !== 'trap') return false;
      if (filter === 'mine' && !c.custom) return false;
      if (q && !(c.name + ' ' + (c.blurb || '')).toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderGrid() {
    const list = listCourses();
    const add = (filter === 'all' || filter === 'mine') && !search.trim()
      ? `<a class="course add" href="#/create"><div class="thumb"><span class="plus">+</span></div><div class="course-body"><h3>Make your own</h3><p>${filter === 'mine' && !list.length ? 'No custom courses yet. Build one on the board or paste a PGN.' : 'Build a course on the board, paste a PGN or import a Lichess study.'}</p></div></a>`
      : '';
    view.querySelector('#grid').innerHTML = list.map(c => card(c)).join('') + add || '<p class="empty">Nothing matches that. Try another word.</p>';
  }

  function home() {
    const all = OB.store.allCourses();
    const { c: today, day } = openingOfTheDay(all);
    const stats = all.map(c => ({ c, s: OB.store.courseStats(c) }));
    const started = stats.filter(x => x.s.learned).sort((a, b) => b.s.due - a.s.due);
    const learned = stats.reduce((n, x) => n + x.s.learned, 0);
    const openings = stats.filter(x => x.c.kind !== 'trap' && !x.c.custom);
    const startedOpenings = openings.filter(x => x.s.learned).length;
    const cont = started[0] ? { c: started[0].c, due: started[0].s.due } : null;
    const sc = today ? OB.showcase(today) : null;
    view.innerHTML = `
      <section class="home-hero">
        <div class="hero-left">
          <h1 class="cap tilt">Stop losing by <em>move 8.</em></h1>
          <p class="lead">Free. No account. Just reps.</p>
          <div class="row-btns">
            ${cont
              ? `<a class="btn primary" href="#/train/${cont.c.id}/${cont.due ? 'practice' : 'learn'}">Keep going: ${esc(cont.c.name)}${cont.due ? ` (${cont.due} due)` : ''}</a>`
              : '<a class="btn primary" href="#openings">Pick an opening</a>'}
          </div>
          <div class="series">
            <span><b>${startedOpenings}/${openings.length}</b> openings started</span>
            <span class="rank">${rankOf(learned)}${learned ? ` · ${learned} line${learned > 1 ? 's' : ''}` : ''}</span>
          </div>
        </div>
        ${today ? `
        <a class="today" href="#/course/${today.id}">
          <div class="today-top"><span class="today-tag">Day ${day} of learning every opening</span><b>${esc(today.name)}</b></div>
          <div class="today-board">${OB.miniBoard(sc.fen, today.color, sc.last)}</div>
          <span class="go">Learn it in 5 min →</span>
        </a>
        <div class="hero-chad">${OB.face('chad')}</div>` : ''}
      </section>
      <section class="cast">
        <h2 class="row-title">Which one are you?</h2>
        <div class="cast-row">${CAST.map(([face, cap, id]) => `<a class="cast-card" href="#/course/${id}"><span class="cast-face">${OB.face(face)}</span><span class="cast-cap">${cap}</span></a>`).join('')}</div>
      </section>
      ${started.length ? `
      <section class="pickup">
        <h2 class="row-title">Pick up where you left off</h2>
        <div class="pickup-row">${started.slice(0, 4).map(x => card(x.c, true)).join('')}</div>
      </section>` : ''}
      <section class="openings" id="openings">
        <div class="filters" role="group" aria-label="Filter openings">
          ${[['all', 'All'], ['w', 'Play as White'], ['b', 'Play as Black'], ['trap', 'Traps'], ['mine', 'Mine']].map(([k, n]) =>
            `<button type="button" class="fchip ${filter === k ? 'on' : ''}" data-f="${k}" aria-pressed="${filter === k}">${n}</button>`).join('')}
          <input class="search" id="search" type="search" placeholder="Search openings" value="${esc(search)}" aria-label="Search openings">
        </div>
        <div class="grid" id="grid"></div>
      </section>`;
    renderGrid();
    view.querySelectorAll('.fchip').forEach(b => {
      b.onclick = () => { filter = b.dataset.f; view.querySelectorAll('.fchip').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); renderGrid(); };
    });
    view.querySelector('#search').oninput = e => { search = e.target.value; renderGrid(); };
    const pick = view.querySelector('a[href="#openings"]');
    if (pick) pick.onclick = e => { e.preventDefault(); view.querySelector('#openings').scrollIntoView({ behavior: 'smooth' }); };
  }

  // ---------- course page ----------
  function coursePage(id) {
    const c = OB.store.course(id);
    if (!c) { view.innerHTML = `<div class="empty">${OB.face('sweat')}<p>This opening got lost in theory.</p><a class="btn primary" href="#/">Back to openings</a></div>`; return; }
    const s = OB.store.courseStats(c);
    const sc = OB.showcase(c);
    const hasDepth = c.essentialsCount < c.allLines.length;
    const newCount = s.total - s.learned;
    const primary = s.due
      ? `<a class="btn primary wide" href="#/train/${c.id}/practice">Review ${s.due} due line${s.due > 1 ? 's' : ''}</a>`
      : newCount ? `<a class="btn primary wide" href="#/train/${c.id}/learn">${s.learned ? 'Keep learning' : 'Start learning'}</a>`
        : `<a class="btn primary wide" href="#/train/${c.id}/drill">Drill it</a>`;
    const arena = ((OB.store.data.arena || {})[c.id]) || 1000;
    view.innerHTML = `
      <div class="page wide">
        <a class="back" href="#/">← Openings</a>
        <div class="course-hero">
          <div class="hero-board">${OB.miniBoard(sc.fen, c.color, sc.last)}<div class="hero-face">${OB.face(OB.courseFace(c))}</div></div>
          <div class="hero-info">
            <h1 class="cap">${esc(c.name)}</h1>
            <div class="meta">${disc(c.color)} You play ${c.color === 'w' ? 'White' : 'Black'}${lvlPill(c)}</div>
            <div class="coach">
              <div class="coach-face">${OB.face('calm')}</div>
              <div class="bubble"><p>${esc(c.root.comment || c.blurb || '')}</p>${c.vibe ? `<p class="vibe">${esc(c.vibe)}</p>` : ''}</div>
            </div>
            ${hasDepth ? `
            <div class="depth" role="radiogroup" aria-label="How deep do you want to go?">
              <button type="button" class="depth-opt ${c.depth === 'essentials' ? 'on' : ''}" data-d="essentials"><b>Essentials</b><span>${c.essentialsCount} lines · most players start here</span></button>
              <button type="button" class="depth-opt ${c.depth === 'full' ? 'on' : ''}" data-d="full"><b>Full mastery</b><span>${c.allLines.length} lines · every sideline</span></button>
            </div>` : ''}
            <div class="row-btns">${primary}</div>
            <div class="mode-grid">
              <a class="mode-tile" href="#/train/${c.id}/learn"><b>Learn</b><span>${newCount ? newCount + ' new' : 'all learned'}</span></a>
              <a class="mode-tile ${s.due ? 'hot' : ''}" href="#/train/${c.id}/practice"><b>Practice</b><span>${s.due ? s.due + ' due' : 'nothing due'}</span></a>
              <a class="mode-tile" href="#/train/${c.id}/drill"><b>Drill</b><span>best streak ${OB.store.best(c.id, 'drill')}</span></a>
              <a class="mode-tile" href="#/train/${c.id}/time"><b>Time trial</b><span>best ${OB.store.best(c.id, 'time')}</span></a>
              <a class="mode-tile" href="#/train/${c.id}/puzzles"><b>Puzzles</b><span>best ${OB.store.best(c.id, 'puzzles')}/10</span></a>
              <a class="mode-tile" href="#/train/${c.id}/arena"><b>Arena</b><span>rated ${arena}</span></a>
            </div>
          </div>
        </div>
        ${c.errors.length ? `<div class="warn">${c.errors.map(esc).join('<br>')}</div>` : ''}
        <details class="fold">
          <summary>All ${c.lines.length} lines<span>${s.learned} learned</span></summary>
          <ol class="line-list">${c.lines.map(l => {
            const k = OB.pgn.lineKey(l);
            const card = OB.store.card(c.id, k);
            const tag = card ? (OB.srs.isDue(card) ? ['due', 'Due'] : ['ok', 'Got it']) : ['new', 'New'];
            return `<li><a href="#/train/${c.id}/learn/${encodeURIComponent(k)}"><span class="ln-moves">${OB.pgn.lineText(l).replace(/(\d+\.(?:\.\.)?)/g, '<i>$1</i>')}</span><span class="tag ${tag[0]}">${tag[1]}</span></a></li>`;
          }).join('')}</ol>
        </details>
        <details class="fold" id="coverage">
          <summary>Prep check<span>Lichess</span></summary>
          <p class="muted-line">How often real opponents stay inside this course until your prep runs out, and which of their moves you haven't prepared for.</p>
          <div class="row-btns">
            <label class="rating-pick">Opponent rating <select id="cov-rating">${[1000, 1200, 1400, 1600, 1800, 2000, 2200].map(r => `<option ${r === 1400 ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
            <button class="btn" id="cov-run">${OB.lichess.token() ? 'Check my prep' : 'Connect Lichess to check'}</button>
          </div>
          <div id="cov-out"></div>
        </details>
        <div class="row-btns actions">
          <button class="btn subtle" id="pgn">Download PGN</button>
          <a class="btn subtle" href="#/edit/${c.id}">${c.custom ? 'Edit' : 'Copy and edit'}</a>
          <button class="btn subtle" id="reset">Reset progress</button>
          ${c.custom ? '<button class="btn danger" id="del">Delete course</button>' : ''}
        </div>
      </div>`;
    view.querySelectorAll('.depth-opt').forEach(b => {
      b.onclick = () => { OB.store.setDepth(c.id, b.dataset.d); coursePage(id); };
    });
    view.querySelector('#cov-run').onclick = async () => {
      if (!OB.lichess.token()) { OB.lichess.login().catch(e => toast(e.message, 'bad')); return; }
      const out = view.querySelector('#cov-out');
      const btn = view.querySelector('#cov-run');
      const rating = +view.querySelector('#cov-rating').value;
      btn.disabled = true;
      out.innerHTML = '<p class="muted-line">Asking Lichess about each position…</p>';
      try {
        const { score, gaps } = await OB.lichess.coverage(c, rating, n => { out.innerHTML = `<p class="muted-line">Checked ${n} positions…</p>`; });
        const pct = Math.round(score * 100);
        out.innerHTML = `
          <div class="cov-score"><b>${pct}%</b><span>of ${rating}-rated games stay in your prep until it runs out</span></div>
          ${gaps.length ? `<ol class="gaps">${gaps.map(g => `<li><span class="ln-moves">${esc(g.path.length ? OB.pgn.lineText(g.path) : 'Start')} → <b>${esc(g.san)}</b></span><span class="tag due">${Math.round(g.share * 100)}% play this</span></li>`).join('')}</ol>
          <p class="muted-line">Add answers with <a href="#/edit/${c.id}">${c.custom ? 'Edit' : 'Copy and edit'}</a>.</p>` : '<p>No big gaps. Your prep is solid.</p>'}`;
      } catch (e) {
        out.innerHTML = `<p class="bad-line">${esc(e.message)}</p>`;
      } finally {
        btn.disabled = false;
      }
    };
    view.querySelector('#pgn').onclick = () => download(`${slug(c.name)}.pgn`, OB.pgn.write(c.root, { Event: c.name }), 'application/x-chess-pgn');
    view.querySelector('#reset').onclick = () => {
      if (confirm(`Reset your progress on ${c.name}? Every line goes back to "new".`)) { OB.store.resetProgress(c.id); coursePage(id); toast('Progress reset'); }
    };
    const del = view.querySelector('#del');
    if (del) del.onclick = () => {
      if (confirm(`Delete ${c.name} and its progress? Download the PGN first if you want to keep it.`)) { OB.store.deleteCourse(c.id); location.hash = '#/'; toast('Course deleted'); }
    };
  }

  // ---------- create / edit ----------
  function editor(id) {
    const existing = id ? OB.store.course(id) : null;
    const isCopy = existing && !existing.custom;
    const start = existing
      ? { name: isCopy ? existing.name + ' (my version)' : existing.name, color: existing.color, blurb: existing.blurb || '', pgn: existing.custom ? existing.pgn : OB.pgn.write(existing.root, { Event: existing.name }) }
      : { name: '', color: 'w', blurb: '', pgn: '' };
    view.innerHTML = `
      <div class="page narrow">
        <a class="back" href="${existing ? '#/course/' + existing.id : '#/'}">← Back</a>
        <h1>${existing && !isCopy ? 'Edit course' : 'Make your own course'}</h1>
        <p class="lead">Play the moves on the board (yours and the replies you expect), or paste a PGN. Notes on a move show up right after you play it in training.</p>
        <form id="f" class="form">
          <label>Name<input name="name" required maxlength="60" value="${esc(start.name)}" placeholder="My Sicilian"></label>
          <fieldset class="seg"><legend>I play</legend>
            <label><input type="radio" name="color" value="w" ${start.color === 'w' ? 'checked' : ''}><span>White</span></label>
            <label><input type="radio" name="color" value="b" ${start.color === 'b' ? 'checked' : ''}><span>Black</span></label>
          </fieldset>
          <label>Short description <small>(optional)</small><input name="blurb" maxlength="140" value="${esc(start.blurb)}"></label>
          <div class="tabs" role="tablist">
            <button type="button" class="tab on" data-tab="board" role="tab">Build on the board</button>
            <button type="button" class="tab" data-tab="text" role="tab">Paste PGN</button>
          </div>
          <div id="builder"></div>
          <div id="pgn-wrap" hidden>
            <div class="import-row">
              <label class="btn subtle">Open .pgn file<input type="file" id="file" accept=".pgn,.txt" hidden></label>
              <div class="study"><input id="study" placeholder="Lichess study link"><button type="button" class="btn subtle" id="fetch">Import study</button></div>
            </div>
            <label>PGN<textarea name="pgn" id="pgn" rows="12" spellcheck="false" placeholder="1. e4 e5 2. Nf3 Nc6 3. Bc4 {Aim at f7.} (3. Bb5 a6) *">${esc(start.pgn)}</textarea></label>
          </div>
          <div id="check" class="check"></div>
          <div class="row-btns"><button class="btn primary" type="submit">Save course</button></div>
        </form>
      </div>`;
    const f = view.querySelector('#f');
    const check = () => {
      const color = f.color.value;
      const { root, errors, games } = OB.pgn.parse(f.pgn.value);
      const lines = OB.pgn.lines(root);
      const endsOpp = lines.filter(l => { const t = l[l.length - 1].fen.split(' ')[1]; return (t === 'w' ? 'b' : 'w') !== color; }).length;
      const msgs = [];
      if (lines.length) msgs.push(`<span class="ok">${lines.length} line${lines.length > 1 ? 's' : ''} ready${games > 1 ? ` from ${games} games` : ''}.</span>`);
      else if (f.pgn.value.trim()) msgs.push('<span class="bad">No moves found yet.</span>');
      for (const e of errors) msgs.push(`<span class="bad">${esc(e)}</span>`);
      if (endsOpp) msgs.push(`<span class="mid">${endsOpp} line${endsOpp > 1 ? 's end' : ' ends'} on your opponent's move, so there's nothing for you to play at the end.</span>`);
      view.querySelector('#check').innerHTML = msgs.join('<br>');
      return { lines, errors };
    };
    f.pgn.addEventListener('input', check);
    f.addEventListener('change', check);
    check();
    const builder = OB.builder.mount(view.querySelector('#builder'), f.pgn, () => f.color.value);
    view.querySelectorAll('.tab').forEach(t => {
      t.onclick = () => {
        view.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
        const board = t.dataset.tab === 'board';
        view.querySelector('#builder').hidden = !board;
        view.querySelector('#pgn-wrap').hidden = board;
        if (board) builder.reload();
      };
    });
    f.querySelectorAll('input[name=color]').forEach(r => r.addEventListener('change', () => builder.setOrientation(f.color.value)));
    const reloadIfBoard = () => { if (!view.querySelector('#builder').hidden) builder.reload(); };
    view.querySelector('#file').onchange = async e => {
      const file = e.target.files[0];
      if (!file) return;
      f.pgn.value = await file.text(); reloadIfBoard();
      if (!f.name.value) f.name.value = file.name.replace(/\.\w+$/, '');
      check();
    };
    view.querySelector('#fetch').onclick = async () => {
      const m = /lichess\.org\/study\/([A-Za-z0-9]{8})/.exec(view.querySelector('#study').value);
      if (!m) { toast('Paste a link like lichess.org/study/abcd1234', 'bad'); return; }
      const btn = view.querySelector('#fetch');
      btn.disabled = true; btn.textContent = 'Importing…';
      try {
        const res = await fetch(`https://lichess.org/api/study/${m[1]}.pgn?comments=true&variations=true&clocks=false`);
        if (!res.ok) throw new Error(res.status === 404 ? 'Study not found. Is it public?' : 'Lichess said ' + res.status);
        f.pgn.value = await res.text(); reloadIfBoard();
        const ev = /\[StudyName "([^"]*)"/.exec(f.pgn.value) || /\[Event "([^":]*)/.exec(f.pgn.value);
        if (!f.name.value && ev) f.name.value = ev[1].trim();
        check();
        toast('Study imported');
      } catch (err) {
        toast(err.message || 'Import failed', 'bad');
      } finally {
        btn.disabled = false; btn.textContent = 'Import study';
      }
    };
    f.onsubmit = e => {
      e.preventDefault();
      const { lines } = check();
      if (!lines.length) { toast('Add some moves first', 'bad'); return; }
      const newId = existing && existing.custom ? existing.id : `${slug(f.name.value)}-${Math.random().toString(36).slice(2, 7)}`;
      OB.store.saveCourse({ id: newId, name: f.name.value.trim(), color: f.color.value, blurb: f.blurb.value.trim(), pgn: f.pgn.value, created: existing && existing.custom ? existing.created : Date.now() });
      toast('Course saved');
      location.hash = '#/course/' + newId;
    };
  }

  // ---------- data & settings ----------
  function dataPage() {
    const d = OB.store.data;
    view.innerHTML = `
      <div class="page narrow">
        <a class="back" href="#/">← Openings</a>
        <h1>Your data</h1>
        <p class="lead">Everything lives in this browser. Nothing gets sent anywhere. Download a backup to move your progress to another device.</p>
        <div class="panel">
          <h3>Backup</h3>
          <div class="row-btns">
            <button class="btn primary" id="exp">Download backup</button>
            <label class="btn subtle">Restore a backup<input type="file" id="imp" accept=".json" hidden></label>
          </div>
        </div>
        <div class="panel">
          <h3>Lichess</h3>
          <p>Arena and Prep check use the Lichess games database, which needs a free Lichess account. OpenBook asks for no permissions: it can't play, post or see anything private.</p>
          ${OB.lichess.token()
            ? `<p>Connected${(OB.lichess.account() || {}).username ? ' as <b>' + esc(OB.lichess.account().username) + '</b>' : ''}.</p><button class="btn subtle" id="li-out">Disconnect</button>`
            : '<button class="btn primary" id="li-in">Connect Lichess</button>'}
        </div>
        <div class="panel">
          <h3>Settings</h3>
          <label class="toggle"><input type="checkbox" id="sound" ${d.settings.sound ? 'checked' : ''}><span>Sound effects</span></label>
        </div>
        <div class="panel">
          <h3>Start over</h3>
          <p>Reset progress on every course. Your own courses stay.</p>
          <button class="btn danger" id="wipe">Reset all progress</button>
        </div>
      </div>`;
    view.querySelector('#exp').onclick = () => download(`openbook-backup-${new Date().toISOString().slice(0, 10)}.json`, OB.store.exportJson(), 'application/json');
    view.querySelector('#imp').onchange = async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        if (!confirm('Replace everything in this browser with the backup?')) return;
        OB.store.importJson(text);
        toast('Backup restored');
        route();
      } catch (err) { toast(err.message, 'bad'); }
    };
    const liIn = view.querySelector('#li-in'), liOut = view.querySelector('#li-out');
    if (liIn) liIn.onclick = () => OB.lichess.login().catch(e => toast(e.message, 'bad'));
    if (liOut) liOut.onclick = async () => { await OB.lichess.logout(); toast('Disconnected from Lichess'); dataPage(); };
    view.querySelector('#sound').onchange = e => { d.settings.sound = e.target.checked; OB.store.save(); };
    view.querySelector('#wipe').onclick = () => {
      if (confirm('Reset progress on every course? This cannot be undone (unless you have a backup).')) { OB.store.resetProgress(); toast('All progress reset'); route(); }
    };
  }

  // ---------- router ----------
  function route() {
    cleanup();
    cleanup = () => {};
    let parts;
    try { parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent); } catch (e) { parts = ['']; }
    if (parts[0] === 'openings') { parts[0] = ''; }
    document.body.dataset.page = parts[0] || 'home';
    window.scrollTo(0, 0);
    if (parts[0] === 'train') cleanup = OB.trainer.mount(view, parts[1], parts[2], parts[3]);
    else if (parts[0] === 'course') coursePage(parts[1]);
    else if (parts[0] === 'create') editor(null);
    else if (parts[0] === 'edit') editor(parts[1]);
    else if (parts[0] === 'data') dataPage();
    else home();
    renderChips();
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (parts[0] || '')));
  }
  OB.route = route;

  // ---------- theme: Night (dark, default) or Day (cream board colors) ----------
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const btn = document.getElementById('theme');
    btn.innerHTML = t === 'night' ? SUN : MOON;
    btn.title = t === 'night' ? 'Switch to light' : 'Switch to dark';
    btn.setAttribute('aria-label', btn.title);
  }
  document.getElementById('theme').onclick = () => {
    const s = OB.store.data.settings;
    s.theme = s.theme === 'board' ? 'night' : 'board';
    OB.store.save();
    applyTheme(s.theme);
  };
  applyTheme(OB.store.data.settings.theme === 'board' ? 'board' : 'night');

  window.addEventListener('hashchange', route);
  document.getElementById('repo').href = REPO;
  // coming back from "Sign in with Lichess"? Finish that first, then draw the page the user was on.
  OB.lichess.finishLogin()
    .then(r => { if (r) toast(r.message, r.ok ? '' : 'bad'); })
    .catch(e => toast(e.message, 'bad'))
    .finally(route);
})(window.OB = window.OB || {});
