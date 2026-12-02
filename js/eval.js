// OpenBook eval: engine evaluations from the Lichess cloud (free, no login needed).
// Answers are remembered in this browser, so each position is only asked for once.
// OB.eval.get(fen) -> Promise<{ cp } | { mate } | null>   (cp and mate are from White's point of view)
(function (OB) {
  'use strict';
  const API = 'https://lichess.org/api/cloud-eval';
  const KEY = 'openbook.evals';
  const MAX_SAVED = 4000;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
  const pending = new Map();
  let queue = Promise.resolve();
  let pausedUntil = 0;

  // positions are the same whatever the move counters say
  const keyOf = fen => fen.split(' ').slice(0, 4).join(' ');

  function remember(k, v) {
    saved[k] = v;
    const keys = Object.keys(saved);
    if (keys.length > MAX_SAVED) for (const old of keys.slice(0, keys.length - MAX_SAVED)) delete saved[old];
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* storage full: fine */ }
  }

  function get(fen, wanted) {
    const k = keyOf(fen);
    if (k in saved) return Promise.resolve(saved[k]);
    if (pending.has(k)) return pending.get(k);
    const job = queue.then(async () => {
      if (wanted && !wanted()) return null; // the board already moved on
      if (Date.now() < pausedUntil) return null;
      try {
        const res = await fetch(`${API}?fen=${encodeURIComponent(fen)}&multiPv=1`);
        if (res.status === 404) { remember(k, null); return null; } // not in the cloud: rare positions
        if (res.status === 429) { pausedUntil = Date.now() + 60000; return null; } // too many requests: wait a minute
        if (!res.ok) return null;
        const data = await res.json();
        const pv = (data.pvs || [])[0] || {};
        const v = typeof pv.mate === 'number' ? { mate: pv.mate } : typeof pv.cp === 'number' ? { cp: pv.cp } : null;
        remember(k, v);
        return v;
      } catch (e) {
        return null; // offline
      }
    });
    queue = job.catch(() => {});
    if (!wanted) pending.set(k, job);
    job.finally(() => pending.delete(k));
    return job;
  }

  // White's winning chances, 0..100 (Lichess's public formula)
  function whiteShare(v) {
    if (!v) return 50;
    if (v.mate != null) return v.mate > 0 ? 100 : 0;
    return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * v.cp)) - 1);
  }

  // "0.3", "M3" (absolute value; which side is ahead is shown by the bar)
  function label(v) {
    if (!v) return '–';
    if (v.mate != null) return 'M' + Math.abs(v.mate);
    return (Math.abs(v.cp) / 100).toFixed(1);
  }

  // value in pawns from one side's point of view (mate = ±99)
  function pawnsFor(v, color) {
    if (!v) return null;
    const w = v.mate != null ? (v.mate > 0 ? 99 : -99) : v.cp / 100;
    return color === 'w' ? w : -w;
  }

  OB.eval = { get, whiteShare, label, pawnsFor };
})(window.OB = window.OB || {});
