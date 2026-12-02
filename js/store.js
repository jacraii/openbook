// OpenBook storage: everything lives in this browser's localStorage. No account, no server.
// Export/import a backup file to move your progress to another device.
(function (OB) {
  'use strict';
  const KEY = 'openbook.v1';

  const fresh = () => ({
    v: 1,
    courses: {}, // your own courses: id -> { id, name, color, blurb, pgn, custom: true, created }
    cards: {}, // courseId -> lineKey -> FSRS card
    settings: { sound: true },
    days: {}, // 'YYYY-MM-DD' -> moves played that day (for the streak)
  });

  // Rebuild stored data with safe types only (used for backups and for whatever is in localStorage).
  const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
  const num = v => (Number.isFinite(+v) ? +v : 0);
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  function sanitize(inc) {
    const out = fresh();
    for (const [k, c] of Object.entries(obj(inc.courses))) {
      if (!ID.test(k) || !c || typeof c.pgn !== 'string') continue;
      out.courses[k] = { id: k, name: String(c.name || 'My course').slice(0, 60), color: c.color === 'b' ? 'b' : 'w', blurb: String(c.blurb || '').slice(0, 140), pgn: c.pgn.slice(0, 500000), created: num(c.created), custom: true };
    }
    for (const [id, cards] of Object.entries(obj(inc.cards))) {
      if (!ID.test(id)) continue;
      out.cards[id] = {};
      for (const [key, c] of Object.entries(obj(cards))) {
        if (!c || typeof key !== 'string' || key.length > 2000) continue;
        out.cards[id][key] = { S: num(c.S), D: num(c.D), due: num(c.due), reps: num(c.reps), lapses: num(c.lapses), last: num(c.last) };
      }
    }
    for (const [id, b] of Object.entries(obj(inc.best))) if (ID.test(id)) { out.best = out.best || {}; out.best[id] = {}; for (const [m, v] of Object.entries(obj(b))) if (/^[a-z]{1,12}$/.test(m)) out.best[id][m] = num(v); }
    const bd = obj(inc.bestDay);
    if (typeof bd.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(bd.date)) {
      out.bestDay = { date: bd.date, v: {} };
      for (const [k, v] of Object.entries(obj(bd.v))) if (/^[a-z0-9][a-z0-9-]{0,63}:[a-z]{1,12}$/.test(k)) out.bestDay.v[k] = num(v);
    }
    for (const [id, v] of Object.entries(obj(inc.arena))) if (ID.test(id)) { out.arena = out.arena || {}; out.arena[id] = Math.max(100, Math.min(3500, Math.round(num(v)) || 1000)); }
    for (const [id, v] of Object.entries(obj(inc.depth))) if (ID.test(id)) { out.depth = out.depth || {}; out.depth[id] = v === 'full' ? 'full' : 'essentials'; }
    for (const [d, v] of Object.entries(obj(inc.days))) if (/^\d{4}-\d{2}-\d{2}$/.test(d)) out.days[d] = num(v);
    const st = obj(inc.settings);
    const pick = (v, list, d) => (list.includes(v) ? v : d);
    out.settings = {
      sound: st.sound !== false, theme: st.theme === 'board' ? 'board' : 'night',
      board: pick(st.board, ['wood', 'green', 'blue', 'grape'], 'wood'), coach: pick(st.coach, ['m', 'l', 'xl'], 'm'),
      memes: pick(st.memes, ['chill', 'normal', 'unhinged'], 'normal'), nameMove: st.nameMove === true,
      evalBar: st.evalBar !== false, badges: st.badges !== false, shake: st.shake !== false,
    };
    return out;
  }

  let data;
  try {
    data = sanitize(JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    data = fresh();
  }

  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.warn('OpenBook: could not save', e); }
  };

  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  // Parsed courses are cached so the PGN is only read once per page load.
  // A course has Essentials (its own PGN) and optional Full mastery lines (raw.mastery).
  // Which set you train is your choice per course: data.depth[id] = 'essentials' | 'full'.
  const parsed = {};
  const depthOf = id => (data.depth || {})[id] || null;
  function course(id) {
    const raw = data.courses[id] || OB.starterCourses.find(c => c.id === id);
    if (!raw) return null;
    const depth = depthOf(id) === 'full' ? 'full' : 'essentials';
    const sig = raw.pgn + '|' + (raw.mastery || '') + '|' + depth;
    if (!parsed[id] || parsed[id]._sig !== sig) {
      const full = OB.pgn.parse(raw.mastery ? raw.pgn + '\n\n' + raw.mastery : raw.pgn);
      const allLines = OB.pgn.lines(full.root, raw.color);
      const essentialKeys = new Set(raw.mastery ? OB.pgn.lines(OB.pgn.parse(raw.pgn).root, raw.color).map(OB.pgn.lineKey) : allLines.map(OB.pgn.lineKey));
      const essentials = allLines.filter(l => essentialKeys.has(OB.pgn.lineKey(l)));
      parsed[id] = {
        ...raw, _sig: sig, root: full.root, errors: full.errors,
        allLines, essentialsCount: essentials.length, depth, depthChosen: !!depthOf(id),
        lines: depth === 'full' ? allLines : essentials,
      };
    }
    return parsed[id];
  }
  function setDepth(id, depth) {
    data.depth = data.depth || {};
    data.depth[id] = depth;
    delete parsed[id];
    save();
  }

  const allCourses = () => [...OB.starterCourses.map(c => c.id), ...Object.keys(data.courses)].map(course).filter(Boolean);

  function cardsOf(id) { return data.cards[id] || (data.cards[id] = {}); }

  function courseStats(c, now = Date.now()) {
    const cards = data.cards[c.id] || {};
    let learned = 0, due = 0, nextDue = Infinity;
    for (const l of c.lines) {
      const card = cards[OB.pgn.lineKey(l)];
      if (!card) continue;
      learned++;
      if (card.due <= now) due++;
      else nextDue = Math.min(nextDue, card.due);
    }
    return { total: c.lines.length, learned, due, nextDue };
  }

  function streak() {
    let n = 0;
    const d = new Date();
    if (!data.days[today(d)]) d.setDate(d.getDate() - 1); // today not played yet: count up to yesterday
    while (data.days[today(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  OB.store = {
    get data() { return data; },
    save,
    course,
    setDepth,
    allCourses,
    courseStats,
    streak,
    card(courseId, key) { return cardsOf(courseId)[key]; },
    setCard(courseId, key, card) { cardsOf(courseId)[key] = card; save(); },
    // best scores per course and mode (drill streak, time trial points, puzzles solved)
    best(courseId, mode) { return ((data.best || {})[courseId] || {})[mode] || 0; },
    setBest(courseId, mode, score) {
      data.best = data.best || {};
      const b = data.best[courseId] || (data.best[courseId] = {});
      if (score > (b[mode] || 0)) { b[mode] = score; save(); return true; }
      return false;
    },
    // best score today (resets at midnight): drill streaks, time trial points
    bestToday(courseId, mode) { const d = data.bestDay; return d && d.date === today() ? d.v[courseId + ':' + mode] || 0 : 0; },
    setBestToday(courseId, mode, score) {
      if (!data.bestDay || data.bestDay.date !== today()) data.bestDay = { date: today(), v: {} };
      const k = courseId + ':' + mode;
      if (score > (data.bestDay.v[k] || 0)) { data.bestDay.v[k] = score; save(); return true; }
      return false;
    },
    logMove() { const t = today(); data.days[t] = (data.days[t] || 0) + 1; save(); },
    movesToday() { return data.days[today()] || 0; },
    saveCourse(c) {
      data.courses[c.id] = { ...c, custom: true };
      delete parsed[c.id];
      save();
    },
    deleteCourse(id) { delete data.courses[id]; delete data.cards[id]; delete parsed[id]; save(); },
    resetProgress(id) { if (id) delete data.cards[id]; else data.cards = {}; save(); },
    exportJson() { return JSON.stringify({ app: 'openbook', exported: new Date().toISOString(), ...data }, null, 2); },
    importJson(text) {
      const inc = JSON.parse(text);
      if (!inc || inc.app !== 'openbook' || typeof inc.cards !== 'object') throw new Error("That file isn't an OpenBook backup.");
      data = sanitize(inc);
      for (const k of Object.keys(parsed)) delete parsed[k];
      save();
    },
  };

  // ---------- sound: tiny synth blips made in the browser (no audio files) ----------
  let ctx = null;
  function tone(freqs, { type = 'triangle', dur = 0.09, gain = 0.06, step = 0.06 } = {}) {
    if (!data.settings.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const t = ctx.currentTime + i * step;
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(gain, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination);
        o.start(t); o.stop(t + dur + 0.02);
      });
    } catch (e) { /* sound is optional */ }
  }
  // a short filtered noise burst: sounds like a wooden piece landing
  function knock(freq = 1800, gain = 0.35, dur = 0.05) {
    if (!data.settings.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2; g.gain.value = gain;
      src.connect(f).connect(g).connect(ctx.destination);
      src.start();
    } catch (e) { /* sound is optional */ }
  }
  // a low pitch drop: the "boom" for a blunder
  function boom() {
    if (!data.settings.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.35);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.5);
    } catch (e) { /* sound is optional */ }
  }
  OB.sfx = {
    move: () => knock(1700, 0.32),
    capture: () => { knock(900, 0.45, 0.07); tone([180], { type: 'sine', dur: 0.08, gain: 0.05 }); },
    wrong: () => { boom(); tone([196, 147], { type: 'square', dur: 0.1, gain: 0.025, step: 0.09 }); },
    right: () => { knock(1700, 0.3); tone([1046, 1568], { type: 'sine', dur: 0.09, gain: 0.035, step: 0.05 }); },
    brilliant: () => tone([1318, 1976], { type: 'sine', dur: 0.22, gain: 0.07, step: 0.08 }),
    done: () => tone([659, 880, 1318], { type: 'triangle', dur: 0.2, gain: 0.06, step: 0.08 }),
  };
})(window.OB = window.OB || {});
