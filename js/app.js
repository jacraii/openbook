// OpenBook app: hash router and the pages (library, course, create/edit, backup).
(function (OB) {
  'use strict';
  const view = document.getElementById('view');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sideName = c => (c === 'w' ? 'White' : 'Black');
  const REPO = 'https://github.com/jacraii/openbook';
  let cleanup = () => {};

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

  // ---------- library ----------
  function card(c) {
    const s = OB.store.courseStats(c);
    const pct = s.total ? Math.round(s.learned / s.total * 100) : 0;
    const action = s.due
      ? `<a class="btn primary sm" href="#/train/${c.id}/practice">Practice <b class="pill">${s.due}</b></a>`
      : s.learned < s.total
        ? `<a class="btn primary sm" href="#/train/${c.id}/learn">${s.learned ? 'Keep learning' : 'Start'}</a>`
        : `<a class="btn ghost sm" href="#/train/${c.id}/practice">Review</a>`;
    return `
      <article class="course ${c.color}">
        <a class="course-link" href="#/course/${c.id}" aria-label="${esc(c.name)} details"></a>
        <div class="course-top"><span class="side ${c.color}">${sideName(c.color)}</span>${c.level ? `<span class="lvl ${c.level === 'Trap' ? 'trap' : c.level === 'Spicy' ? 'spicy' : ''}">${esc(c.level)}</span>` : ''}${c.custom ? '<span class="lvl mine">Yours</span>' : ''}</div>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.blurb || '')}</p>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="course-foot"><span>${s.learned}/${s.total} lines</span>${action}</div>
      </article>`;
  }

  // "Opening of the day": a daily series that walks through every opening, one per day.
  const SERIES_START = new Date(2026, 11, 1);
  function openingOfTheDay(all) {
    const openings = all.filter(c => !c.custom && c.kind !== 'trap');
    const day = Math.max(0, Math.floor((Date.now() - SERIES_START) / 86400000));
    return { c: openings[day % openings.length], n: day + 1 };
  }

  function library() {
    const all = OB.store.allCourses();
    let due = 0, learned = 0;
    for (const c of all) { const s = OB.store.courseStats(c); due += s.due; learned += s.learned; }
    const streak = OB.store.streak();
    const group = (title, list, extra = '', cls = '') => (list.length || extra) ? `<h2 class="section">${title}</h2><div class="grid ${cls}">${list.map(card).join('')}${extra}</div>` : '';
    const otd = openingOfTheDay(all);
    view.innerHTML = `
      <section class="hero">
        <div class="hero-text">
          <div class="eyebrow">Free · open source · no account</div>
          <h1>Know your openings <span class="glow">cold.</span></h1>
          <p>Play every move yourself. The trainer answers as your opponent, explains each position, and brings lines back right before you'd forget them.</p>
        </div>
        <div class="stats">
          <div class="stat ${due ? 'hot' : ''}"><b>${due}</b><span>due now</span></div>
          <div class="stat"><b>${learned}</b><span>lines learned</span></div>
          <div class="stat"><b>${streak}</b><span>day streak</span></div>
        </div>
      </section>
      <section class="meme" aria-label="Before and after">
        <figure>${OB.face('cry')}<figcaption>Me playing random moves by move 5</figcaption></figure>
        <span class="meme-arrow" aria-hidden="true">→</span>
        <figure>${OB.face('shades')}<figcaption>Me after 10 minutes of OpenBook a day</figcaption></figure>
      </section>
      ${otd.c ? `
      <a class="otd ${otd.c.color}" href="#/course/${otd.c.id}">
        <div class="otd-tag">Day ${otd.n} · opening of the day</div>
        <div class="otd-name">${esc(otd.c.name)}</div>
        <p class="otd-vibe">${esc(otd.c.vibe || otd.c.blurb || '')}</p>
        <span class="btn primary sm">Learn it today</span>
        <span class="badge-bang" aria-hidden="true">!!</span>
      </a>` : ''}
      ${group('White repertoires', all.filter(c => c.color === 'w' && !c.custom && c.kind !== 'trap'))}
      ${group('Black repertoires', all.filter(c => c.color === 'b' && !c.custom && c.kind !== 'trap'))}
      ${group('Trap pack <small>spring these on your friends</small>', all.filter(c => c.kind === 'trap'), '', 'traps')}
      ${group('Your courses', all.filter(c => c.custom), `<a class="course add" href="#/create"><span class="plus">+</span><h3>Create a course</h3><p>Paste a PGN or import a Lichess study.</p></a>`)}`;
  }

  // ---------- course page ----------
  function coursePage(id) {
    const c = OB.store.course(id);
    if (!c) { view.innerHTML = '<p class="empty">Course not found. <a href="#/">Back</a></p>'; return; }
    const s = OB.store.courseStats(c);
    const text = l => l.map((n, i) => { const lab = OB.pgn.moveLabel(n); return i > 0 && lab.includes('...') ? n.san : lab; }).join(' ');
    view.innerHTML = `
      <div class="page">
        <a class="back" href="#/">← Library</a>
        <div class="course-hero ${c.color}">
          <div>
            <div class="eyebrow ${c.color}">${sideName(c.color)} repertoire${c.level ? ' · ' + esc(c.level) : ''}</div>
            <h1>${esc(c.name)}</h1>
            <p>${esc(c.root.comment || c.blurb || '')}</p>
          </div>
          <div class="row-btns">
            <a class="btn primary" href="#/train/${c.id}/learn">Learn${s.total - s.learned ? ` (${s.total - s.learned} new)` : ''}</a>
            <a class="btn ${s.due ? 'primary' : 'ghost'}" href="#/train/${c.id}/practice">Practice${s.due ? ` (${s.due} due)` : ''}</a>
          </div>
        </div>
        ${c.vibe ? `<div class="vibe"><span class="vibe-tag">What it says about you</span>${esc(c.vibe)}</div>` : ''}
        <div class="mode-row">
          <a class="mode-card" href="#/train/${c.id}/drill"><b>Drill</b><span>Random lines, no help. Best streak: ${OB.store.best(c.id, 'drill')}</span></a>
          <a class="mode-card" href="#/train/${c.id}/time"><b>Time trial</b><span>60 seconds. Best: ${OB.store.best(c.id, 'time')} points</span></a>
          <a class="mode-card" href="#/train/${c.id}/puzzles"><b>Puzzles</b><span>Jump in mid-line. Best: ${OB.store.best(c.id, 'puzzles')}/10</span></a>
          <a class="mode-card" href="#/train/${c.id}/arena"><b>Arena</b><span>Real Lichess players' moves. Rating: ${((OB.store.data.arena || {})[c.id]) || 1000}</span></a>
        </div>
        <div class="panel coverage" id="coverage">
          <h3>Coverage</h3>
          <p>How often a real opponent stays inside this course until your preparation runs out, and which of their moves you haven't prepared for. Uses the Lichess games database at the rating you pick.</p>
          <div class="row-btns">
            <label class="rating-pick">Opponent rating <select id="cov-rating">${[1000, 1200, 1400, 1600, 1800, 2000, 2200].map(r => `<option ${r === 1400 ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
            <button class="btn ghost" id="cov-run">${OB.lichess.token() ? 'Check coverage' : 'Connect Lichess to check'}</button>
          </div>
          <div id="cov-out"></div>
        </div>
        ${c.errors.length ? `<div class="warn">${c.errors.map(esc).join('<br>')}</div>` : ''}
        <h2 class="section">${c.lines.length} lines</h2>
        <ol class="line-list">${c.lines.map(l => {
          const k = OB.pgn.lineKey(l);
          const cardData = OB.store.card(c.id, k);
          return `<li><a href="#/train/${c.id}/learn/${encodeURIComponent(k)}"><span class="ln-moves">${esc(text(l))}</span><span class="tag ${cardData ? (OB.srs.isDue(cardData) ? 'due' : 'ok') : 'new'}">${cardData ? OB.srs.whenLabel(cardData) : 'new'}</span></a></li>`;
        }).join('')}</ol>
        <div class="row-btns actions">
          <button class="btn ghost" id="pgn">Download PGN</button>
          <a class="btn ghost" href="#/edit/${c.id}">${c.custom ? 'Edit' : 'Copy and edit'}</a>
          <button class="btn ghost" id="reset">Reset progress</button>
          ${c.custom ? '<button class="btn danger" id="del">Delete course</button>' : ''}
        </div>
      </div>`;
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
          <div class="cov-score"><b>${pct}%</b><span>of ${rating}-rated games stay in your course until your prep ends</span></div>
          ${gaps.length ? `<h4>Biggest gaps</h4><ol class="gaps">${gaps.map(g => `<li><span class="ln-moves">${esc(g.path.length ? OB.pgn.lineText(g.path) : 'Start')} → <b>${esc(g.san)}</b></span><span class="tag due">${Math.round(g.share * 100)}% here · ${(g.reach * 100).toFixed(1)}% of games</span></li>`).join('')}</ol>
          <p class="muted-line">Add answers to these with <a href="#/edit/${c.id}">${c.custom ? 'Edit' : 'Copy and edit'}</a>.</p>` : '<p>No big gaps. Nice.</p>'}`;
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
        <h1>${existing && !isCopy ? 'Edit course' : 'Create a course'}</h1>
        <p class="lead">A course is a PGN: your moves and the replies you expect, with variations in brackets and notes in {curly braces}. The notes show up while you train.</p>
        <form id="f" class="form">
          <label>Name<input name="name" required maxlength="60" value="${esc(start.name)}" placeholder="My Sicilian"></label>
          <fieldset class="seg"><legend>I play</legend>
            <label><input type="radio" name="color" value="w" ${start.color === 'w' ? 'checked' : ''}><span>White</span></label>
            <label><input type="radio" name="color" value="b" ${start.color === 'b' ? 'checked' : ''}><span>Black</span></label>
          </fieldset>
          <label>Short description <small>(optional)</small><input name="blurb" maxlength="140" value="${esc(start.blurb)}"></label>
          <div class="import-row">
            <label class="file-btn btn ghost">Open .pgn file<input type="file" id="file" accept=".pgn,.txt" hidden></label>
            <div class="study"><input id="study" placeholder="Lichess study link"><button type="button" class="btn ghost" id="fetch">Import study</button></div>
          </div>
          <div class="tabs" role="tablist">
            <button type="button" class="tab on" data-tab="board" role="tab">Build on the board</button>
            <button type="button" class="tab" data-tab="text" role="tab">PGN text</button>
          </div>
          <div id="builder"></div>
          <label id="pgn-wrap" hidden>PGN<textarea name="pgn" id="pgn" rows="12" spellcheck="false" placeholder="1. e4 e5 2. Nf3 Nc6 3. Bc4 {Aim at f7.} (3. Bb5 a6) *">${esc(start.pgn)}</textarea></label>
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
      if (lines.length) msgs.push(`<span class="ok">${lines.length} line${lines.length > 1 ? 's' : ''} found${games > 1 ? ` in ${games} games` : ''}.</span>`);
      else if (f.pgn.value.trim()) msgs.push('<span class="bad">No moves found yet.</span>');
      for (const e of errors) msgs.push(`<span class="bad">${esc(e)}</span>`);
      if (endsOpp) msgs.push(`<span class="mid">${endsOpp} line${endsOpp > 1 ? 's end' : ' ends'} on your opponent's move. That's fine, but you'll finish those lines without a move of your own to play.</span>`);
      view.querySelector('#check').innerHTML = msgs.join('<br>');
      return { lines, errors };
    };
    f.pgn.addEventListener('input', check);
    f.addEventListener('change', check);
    check();
    // board builder <-> PGN text tabs (both edit the same PGN)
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

  // ---------- backup & settings ----------
  function dataPage() {
    const d = OB.store.data;
    view.innerHTML = `
      <div class="page narrow">
        <a class="back" href="#/">← Library</a>
        <h1>Your data</h1>
        <p class="lead">Everything is saved in this browser only. Nothing is sent anywhere. Download a backup to move your progress to another device, or to keep it safe if you clear your browser.</p>
        <div class="panel">
          <h3>Backup</h3>
          <div class="row-btns">
            <button class="btn primary" id="exp">Download backup</button>
            <label class="btn ghost">Restore from backup<input type="file" id="imp" accept=".json" hidden></label>
          </div>
        </div>
        <div class="panel">
          <h3>Lichess</h3>
          <p>Arena and coverage use the Lichess games database, which needs a free Lichess account. OpenBook asks for no permissions: it can't play, post or see anything private. The sign-in is saved only in this browser.</p>
          ${OB.lichess.token()
            ? `<p>Connected${(OB.lichess.account() || {}).username ? ' as <b>' + esc(OB.lichess.account().username) + '</b>' : ''}.</p><button class="btn ghost" id="li-out">Disconnect</button>`
            : '<button class="btn primary" id="li-in">Connect Lichess</button>'}
        </div>
        <div class="panel">
          <h3>Settings</h3>
          <label class="toggle"><input type="checkbox" id="sound" ${d.settings.sound ? 'checked' : ''}><span>Sound effects</span></label>
        </div>
        <div class="panel danger-zone">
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
      if (confirm('Reset progress on every course? This cannot be undone (unless you have a backup).')) { OB.store.resetProgress(); toast('All progress reset'); }
    };
  }

  // ---------- router ----------
  function route() {
    cleanup();
    cleanup = () => {};
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    document.body.dataset.page = parts[0] || 'home';
    window.scrollTo(0, 0);
    if (parts[0] === 'train') cleanup = OB.trainer.mount(view, parts[1], parts[2], parts[3]);
    else if (parts[0] === 'course') coursePage(parts[1]);
    else if (parts[0] === 'create') editor(null);
    else if (parts[0] === 'edit') editor(parts[1]);
    else if (parts[0] === 'data') dataPage();
    else library();
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (parts[0] || '')));
  }

  // ---------- style switch: "Board" (meme-poster look) or "Neon" ----------
  const THEMES = { board: 'Neon', neon: 'Board' };
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const btn = document.getElementById('theme');
    btn.textContent = THEMES[t];
    btn.title = `Switch to the ${THEMES[t]} style`;
  }
  document.getElementById('theme').onclick = () => {
    const s = OB.store.data.settings;
    s.theme = s.theme === 'neon' ? 'board' : 'neon';
    OB.store.save();
    applyTheme(s.theme);
  };
  applyTheme(OB.store.data.settings.theme === 'neon' ? 'neon' : 'board');

  window.addEventListener('hashchange', route);
  document.getElementById('repo').href = REPO;
  route();
  // coming back from "Sign in with Lichess"?
  OB.lichess.finishLogin().then(r => { if (r) { toast(r.message, r.ok ? '' : 'bad'); route(); } }).catch(e => toast(e.message, 'bad'));
})(window.OB = window.OB || {});
