// OpenBook UI pieces: mode tiles with icons and unlocks, the settings dialog, the streak pop-up.
// Icons are our own SVGs (glossy, emoji-like). Unlock rules: Practice after 1 learned line,
// Puzzles and Arena after 2, Drill and Time after 3 (or all the course's lines, if it has fewer).
(function (OB) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- icons ----------
  const SWORD = '<path d="m27 4 1 1-.3 3.2L14 22.5 9.5 18 23.8 3.7z" fill="#e8eef5" stroke="#8d9aab"/><path d="M26 6 12.5 19.5" stroke="#fff" stroke-opacity=".7"/><path d="M8.5 17 15 23.5" stroke="#f2b632" stroke-width="3" stroke-linecap="round"/><path d="M11 21.5 6.5 26" stroke="#7a4a22" stroke-width="2.6" stroke-linecap="round"/><circle cx="5.5" cy="27" r="2" fill="#f2b632"/>';
  const ICON = {
    learn: '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M1.5 10.5V27c5.5-1.6 10-1.2 14.5 1 4.5-2.2 9-2.6 14.5-1V10.5H29V25c-4.5-1.2-9-.8-13 1.2-4-2-8.5-2.4-13-1.2V10.5z" fill="#5a2fd6"/><path d="M3 8c4.5-1.5 9-1.2 13 1.2V26c-4-2.2-8.5-2.5-13-1.2z" fill="#fff8ea"/><path d="M29 8c-4.5-1.5-9-1.2-13 1.2V26c4-2.2 8.5-2.5 13-1.2z" fill="#ffe8bd"/><path d="M6 12.5c2-.5 4-.4 6 .5M6 16c2-.5 4-.4 6 .5M20 13c2-.9 4-1 6-.5M20 16.5c2-.9 4-1 6-.5" stroke="#c9ab7c" stroke-width="1.3" stroke-linecap="round" fill="none"/></svg>',
    practice: '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><circle cx="15" cy="17" r="13" fill="#f2484e"/><circle cx="15" cy="17" r="9.5" fill="#fff"/><circle cx="15" cy="17" r="6" fill="#f2484e"/><circle cx="15" cy="17" r="2.5" fill="#fff"/><path d="M2 17a13 13 0 0 0 26 0" fill="#000" opacity=".12"/><ellipse cx="9.5" cy="10" rx="4" ry="2.2" fill="#fff" opacity=".35" transform="rotate(-30 9.5 10)"/><path d="M15 17 27 5" stroke="#4a3320" stroke-width="2.2" stroke-linecap="round"/><path d="m26 3 4-1-1 4-3 1z" fill="#1fbfa0"/></svg>',
    drill: '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1.5c1.2 5.5 9 9 9 17.5a9 9 0 0 1-18 0c0-3.8 1.8-6.4 3.8-8.2-.2 3 1 5 3 5.7C12.8 11.6 12.4 6 16 1.5z" fill="#ff6b2c"/><path d="M16 13c.6 3 5 4.6 5 9a5 5 0 0 1-10 0c0-2.3 1.2-3.8 2.4-4.8 0 1.6.6 2.6 1.6 3C14.4 18 14.6 15.4 16 13z" fill="#ffd23f"/><path d="M10.5 17.5c-.8 1.6-1 3.4-.6 5" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>',
    time: '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 7h14c0 5-4.5 7-5.5 9 1 2 5.5 4 5.5 9H9c0-5 4.5-7 5.5-9C13.5 14 9 12 9 7z" fill="#dff3ff" stroke="#9cc8e6"/><path d="M11.5 9h9c-.6 2.6-3 4-4.5 5.4-1.5-1.4-3.9-2.8-4.5-5.4zM10.6 24c.6-2.6 3.2-4.2 5.4-4.7 2.2.5 4.8 2.1 5.4 4.7z" fill="#ffb020"/><path d="M16 14.5v5" stroke="#ffb020" stroke-width="1.2"/><rect x="6" y="3" width="20" height="4" rx="2" fill="#8a5a2b"/><rect x="6" y="25" width="20" height="4" rx="2" fill="#8a5a2b"/><rect x="7.5" y="3.7" width="17" height="1.2" rx=".6" fill="#fff" opacity=".35"/></svg>',
    puzzles: '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 9h6.5a3 3 0 1 1 5 0H23v6.5a3 3 0 1 1 0 5V27h-6.5a3 3 0 1 0-5 0H5v-6.5a3 3 0 1 0 0-5z" fill="#ff62ad" stroke="#c42f78" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 12v5" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></svg>',
    arena: `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><g>${SWORD}</g><g transform="matrix(-1 0 0 1 32 0)">${SWORD}</g></svg>`,
  };
  const UI_ICON = {
    lock: '<svg viewBox="0 0 24 24" class="u" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    gear: '<svg viewBox="0 0 32 32" class="g" aria-hidden="true"><path fill-rule="evenodd" d="M13.6 3h4.8l.7 3.4 2.4 1 2.9-1.9 3.4 3.4-1.9 2.9 1 2.4 3.4.7v4.8l-3.4.7-1 2.4 1.9 2.9-3.4 3.4-2.9-1.9-2.4 1-.7 3.4h-4.8l-.7-3.4-2.4-1-2.9 1.9-3.4-3.4 1.9-2.9-1-2.4L3 18.4v-4.8l3.4-.7 1-2.4-1.9-2.9 3.4-3.4 2.9 1.9 2.4-1zM16 11.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="u" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    undo: '<svg viewBox="0 0 24 24" class="u" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    prev: '<svg viewBox="0 0 24 24" class="u" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" class="u" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    flame: '<svg viewBox="0 0 32 32" class="g" aria-hidden="true"><path d="M16 1.5c1.2 5.5 9 9 9 17.5a9 9 0 0 1-18 0c0-3.8 1.8-6.4 3.8-8.2-.2 3 1 5 3 5.7C12.8 11.6 12.4 6 16 1.5z" fill="#ff6b2c"/><path d="M16 13c.6 3 5 4.6 5 9a5 5 0 0 1-10 0c0-2.3 1.2-3.8 2.4-4.8 0 1.6.6 2.6 1.6 3C14.4 18 14.6 15.4 16 13z" fill="#ffd23f"/></svg>',
  };

  // ---------- modes and unlocks ----------
  const MODES = [
    { id: 'learn', name: 'Learn', need: 0 },
    { id: 'practice', name: 'Practice', need: 1 },
    { id: 'drill', name: 'Drill', need: 3 },
    { id: 'time', name: 'Time trial', need: 3 },
    { id: 'puzzles', name: 'Puzzles', need: 2 },
    { id: 'arena', name: 'Arena', need: 2 },
  ];
  function unlock(course, modeId) {
    const m = MODES.find(x => x.id === modeId) || MODES[0];
    const s = OB.store.courseStats(course);
    const need = Math.min(m.need, s.total || 0);
    return { locked: s.learned < need, need, have: Math.min(s.learned, need), left: Math.max(0, need - s.learned) };
  }

  function counter(course, id, s) {
    const best = OB.store.best(course.id, id);
    if (id === 'learn') return [`${s.learned}/${s.total}`, 'learned', s.total - s.learned ? 'new lines' : 'all learned'];
    if (id === 'practice') return [String(s.due), 'due', 'review'];
    if (id === 'drill') return [String(best), 'best', 'no hints'];
    if (id === 'time') return [String(best), 'best', '60 seconds'];
    if (id === 'puzzles') return [`${best}/10`, 'best', 'finish the line'];
    return [String(((OB.store.data.arena || {})[course.id]) || 1000), 'rated', 'real Lichess moves'];
  }

  // the 6 mode tiles; active = current mode id (or null on the course page)
  function modeTiles(course, active) {
    const s = OB.store.courseStats(course);
    return MODES.map(m => {
      const u = unlock(course, m.id);
      const [ct, ctSmall, sub] = counter(course, m.id, s);
      if (u.locked) {
        const dots = Array.from({ length: u.need }, (_, i) => `<i class="${i < u.have ? 'f' : ''}"></i>`).join('');
        return `<button type="button" class="mode ${m.id} locked" data-need="${u.left}" aria-label="${m.name}: learn ${u.left} more line${u.left > 1 ? 's' : ''} to unlock">
          ${ICON[m.id]}<span><b>${m.name}</b><small>${u.have}/${u.need} lines</small></span><span class="ct">${UI_ICON.lock}<span class="dots">${dots}</span></span></button>`;
      }
      return `<a class="mode ${m.id} ${m.id === active ? 'on' : ''}" href="#/train/${esc(course.id)}/${m.id}">
        ${ICON[m.id]}<span><b>${m.name}</b><small>${sub}</small></span><span class="ct">${ct}<small>${ctSmall}</small></span></a>`;
    }).join('');
  }

  // a tap on a locked tile: the NPC tells you what's missing
  function bindLocked(root) {
    root.querySelectorAll('.mode.locked').forEach(b => {
      b.onclick = () => {
        const n = +b.dataset.need;
        OB.toast(`Learn ${n} more line${n > 1 ? 's' : ''} first.`, 'npc');
      };
    });
  }

  // ---------- settings ----------
  const DEFAULTS = { board: 'wood', coach: 'm', nameMove: false, memes: 'normal', sound: true, evalBar: true, badges: true, shake: true };
  const S = () => Object.assign({}, DEFAULTS, OB.store.data.settings);
  function applySettings() {
    const s = S();
    const html = document.documentElement;
    html.dataset.board = s.board;
    html.classList.toggle('coach-l', s.coach === 'l');
    html.classList.toggle('coach-xl', s.coach === 'xl');
    html.classList.toggle('no-eval', !s.evalBar);
    html.classList.toggle('no-badges', !s.badges);
    html.classList.toggle('no-shake', !s.shake);
    html.dataset.memes = s.memes;
  }
  function setSetting(k, v) { OB.store.data.settings[k] = v; OB.store.save(); applySettings(); }

  function openSettings() {
    let d = document.querySelector('dialog.settings');
    if (d) d.remove();
    const s = S();
    const boards = [['wood', '#eed9b6', '#b88762'], ['green', '#e9edcc', '#6f8f4e'], ['blue', '#e1e8ec', '#7f9cb0'], ['grape', '#ebe1f5', '#8a6fb8']];
    const sw = (k, label) => `<label class="row"><span>${label}</span><input type="checkbox" data-k="${k}" ${s[k] ? 'checked' : ''}><i class="sw"></i></label>`;
    d = document.createElement('dialog');
    d.className = 'settings';
    d.innerHTML = `
      <div class="set-face">${OB.face('bigbrain')}</div>
      <div class="set-head"><h2>Settings</h2><button type="button" class="icon-btn" data-close aria-label="Close">×</button></div>
      <h3>Board</h3>
      <div class="swatches">${boards.map(([id, l, dk]) => `<button type="button" class="swatch ${s.board === id ? 'on' : ''}" data-board="${id}" aria-label="${id} board"><i style="background:${l}"></i><i style="background:${dk}"></i><i style="background:${dk}"></i><i style="background:${l}"></i></button>`).join('')}</div>
      <h3>Coach</h3>
      <div class="seg-row"><span>Text size</span><div class="seg2">${[['m', 'S'], ['l', 'M'], ['xl', 'L']].map(([v, l]) => `<button type="button" data-coach="${v}" class="${s.coach === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      ${sw('nameMove', 'Coach names the move in Learn')}
      <div class="seg-row"><span>Meme level</span><div class="seg2">${[['chill', 'calm', 'Chill'], ['normal', 'smug', 'Normal'], ['unhinged', 'rage', 'Unhinged']].map(([v, f, l]) => `<button type="button" data-memes="${v}" class="${s.memes === v ? 'on' : ''}">${OB.face(f)}${l}</button>`).join('')}</div></div>
      <h3>Sound and effects</h3>
      ${sw('sound', 'Sound')}${sw('evalBar', 'Eval bar')}${sw('badges', 'Move badges on the board')}${sw('shake', 'Board shake on blunders')}`;
    document.body.appendChild(d);
    d.querySelector('[data-close]').onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.querySelectorAll('input[data-k]').forEach(i => { i.onchange = () => setSetting(i.dataset.k, i.checked); });
    d.querySelectorAll('[data-board]').forEach(b => { b.onclick = () => { setSetting('board', b.dataset.board); d.querySelectorAll('.swatch').forEach(x => x.classList.toggle('on', x === b)); }; });
    d.querySelectorAll('[data-coach]').forEach(b => { b.onclick = () => { setSetting('coach', b.dataset.coach); d.querySelectorAll('[data-coach]').forEach(x => x.classList.toggle('on', x === b)); }; });
    d.querySelectorAll('[data-memes]').forEach(b => { b.onclick = () => { setSetting('memes', b.dataset.memes); d.querySelectorAll('[data-memes]').forEach(x => x.classList.toggle('on', x === b)); }; });
    d.showModal();
  }

  // ---------- streak pop-up ----------
  function dayKey(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
  function toggleStreak(anchor) {
    const old = document.querySelector('.streak-pop');
    if (old) { if (old._close) old._close(); else old.remove(); anchor.setAttribute('aria-expanded', 'false'); return; }
    const streak = OB.store.streak();
    const days = OB.store.data.days || {};
    const now = new Date();
    const todayDone = !!days[dayKey(now)];
    const face = !streak ? 'doomer' : !todayDone ? 'tired' : streak >= 7 ? 'chad' : streak >= 3 ? 'fire' : 'happy';
    const start = new Date(now); start.setDate(now.getDate() - now.getDay()); // Sunday
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const k = dayKey(d);
      const cls = days[k] ? 'done' : k === dayKey(now) ? 'today' : d > now ? 'future' : '';
      return `<div>${'SMTWTFS'[i]}<i class="${cls}">${days[k] ? '✓' : ''}</i></div>`;
    }).join('');
    const pop = document.createElement('div');
    pop.className = 'streak-pop';
    pop.innerHTML = `
      <div class="sp-face">${OB.face(face)}</div>
      <div class="sp-top">${UI_ICON.flame}<div><div class="n">${streak}</div><div class="lbl">day streak</div></div></div>
      <p class="sp-msg">${!streak ? 'Streak gone. One line starts a new one.' : todayDone ? 'Done for today. Come back tomorrow to keep it going.' : 'One line today keeps it alive.'}</p>
      <div class="week">${week}</div>`;
    anchor.parentElement.style.position = 'relative';
    anchor.parentElement.appendChild(pop);
    anchor.setAttribute('aria-expanded', 'true');
    const close = () => { pop.remove(); anchor.setAttribute('aria-expanded', 'false'); document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
    const onDoc = e => { if (!pop.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) close(); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    pop._close = close;
    setTimeout(() => document.addEventListener('click', onDoc), 0);
    document.addEventListener('keydown', onKey);
  }

  OB.ui = { ICON, UI_ICON, MODES, unlock, modeTiles, bindLocked, applySettings, openSettings, toggleStreak, settings: S };
  applySettings();
})(window.OB = window.OB || {});
