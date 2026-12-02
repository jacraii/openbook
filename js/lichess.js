// OpenBook + Lichess: "Sign in with Lichess" (OAuth with PKCE, no server needed) and the
// Lichess opening explorer, which tells us what real players at a given rating play in a position.
// The token is stored only in this browser. It has no scopes: it can't post, play or read anything private.
(function (OB) {
  'use strict';
  const HOST = 'https://lichess.org';
  const EXPLORER = 'https://explorer.lichess.ovh/lichess';
  const CLIENT_ID = 'openbook-trainer';
  const KEY = 'openbook.lichess';
  const RATINGS = [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500]; // the explorer's rating groups

  const b64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const redirectUri = () => location.origin + location.pathname;

  function saved() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  const token = () => (saved() || {}).token || null;

  async function login() {
    if (!window.crypto || !crypto.subtle) throw new Error('Sign-in needs the site to be opened over https or localhost.');
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    const state = b64url(crypto.getRandomValues(new Uint8Array(12)));
    sessionStorage.setItem('openbook.oauth', JSON.stringify({ verifier, state, back: location.hash }));
    const q = new URLSearchParams({ response_type: 'code', client_id: CLIENT_ID, redirect_uri: redirectUri(), code_challenge_method: 'S256', code_challenge: challenge, state });
    location.href = `${HOST}/oauth?${q}`;
  }

  // Called on page load: finishes the sign-in if Lichess just sent us back with a code.
  async function finishLogin() {
    const q = new URLSearchParams(location.search);
    if (!q.get('code') && !q.get('error')) return null;
    const pending = JSON.parse(sessionStorage.getItem('openbook.oauth') || 'null');
    sessionStorage.removeItem('openbook.oauth');
    const back = pending ? pending.back : '';
    history.replaceState(null, '', location.pathname + (back || '#/'));
    if (q.get('error')) return { ok: false, message: 'Lichess sign-in was cancelled.' };
    if (!pending || pending.state !== q.get('state')) return { ok: false, message: 'Sign-in check failed. Please try again.' };
    const res = await fetch(`${HOST}/api/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'authorization_code', code: q.get('code'), code_verifier: pending.verifier, redirect_uri: redirectUri(), client_id: CLIENT_ID }),
    });
    if (!res.ok) return { ok: false, message: 'Lichess did not accept the sign-in (' + res.status + ').' };
    const data = await res.json();
    let username = '';
    try {
      const me = await fetch(`${HOST}/api/account`, { headers: { Authorization: 'Bearer ' + data.access_token } });
      if (me.ok) username = (await me.json()).username || '';
    } catch (e) { /* the name is only for display */ }
    localStorage.setItem(KEY, JSON.stringify({ token: data.access_token, username, expires: Date.now() + (data.expires_in || 0) * 1000 }));
    return { ok: true, message: username ? `Connected to Lichess as ${username}` : 'Connected to Lichess' };
  }

  async function logout() {
    const t = token();
    localStorage.removeItem(KEY);
    if (t) { try { await fetch(`${HOST}/api/token`, { method: 'DELETE', headers: { Authorization: 'Bearer ' + t } }); } catch (e) { /* best effort */ } }
  }

  // ---------- opening explorer ----------
  const cache = new Map();
  let queue = Promise.resolve(); // Lichess asks for one request at a time

  function nearestRating(r) { return RATINGS.reduce((a, b) => (Math.abs(b - r) < Math.abs(a - r) ? b : a)); }

  // -> { total, moves: [{ uci, san, games, share }] }
  function explore(fen, rating = 1500) {
    const band = nearestRating(rating);
    const id = band + '|' + fen;
    if (cache.has(id)) return cache.get(id);
    const job = queue.then(async () => {
      const t = token();
      if (!t) throw Object.assign(new Error('Connect your Lichess account to use real-player moves.'), { needsLogin: true });
      const q = new URLSearchParams({ variant: 'standard', fen, speeds: 'blitz,rapid,classical', ratings: String(band), moves: '12', topGames: '0', recentGames: '0' });
      const res = await fetch(`${EXPLORER}?${q}`, { headers: { Authorization: 'Bearer ' + t } });
      if (res.status === 401) { localStorage.removeItem(KEY); throw Object.assign(new Error('Your Lichess sign-in expired. Connect again.'), { needsLogin: true }); }
      if (res.status === 429) { await new Promise(r => setTimeout(r, 60000)); throw new Error('Lichess says slow down. Wait a minute and try again.'); }
      if (!res.ok) throw new Error('The Lichess explorer answered ' + res.status);
      const data = await res.json();
      const moves = (data.moves || []).map(m => ({ uci: m.uci, san: m.san, games: m.white + m.draws + m.black }));
      const total = moves.reduce((s, m) => s + m.games, 0);
      moves.forEach(m => { m.share = total ? m.games / total : 0; });
      return { total, moves };
    });
    queue = job.catch(() => {});
    cache.set(id, job);
    job.catch(() => cache.delete(id));
    return job;
  }

  function pickWeighted(moves) {
    const total = moves.reduce((s, m) => s + m.games, 0);
    let r = Math.random() * total;
    for (const m of moves) { r -= m.games; if (r <= 0) return m; }
    return moves[0];
  }

  // Coverage: the chance that a real opponent at this rating stays inside your course until your
  // preparation runs out, plus the biggest gaps (opponent moves you haven't prepared for).
  async function coverage(course, rating, onProgress) {
    const gaps = [];
    let done = 0;
    const inDepth = new Set();
    for (const l of course.lines) for (const n of l) inDepth.add(n);
    const kids = node => node.children.filter(c => inDepth.has(c));
    async function cov(node, reach, path) {
      const turn = OB.chess.parseFen(node.fen).turn;
      const ch = kids(node);
      if (!ch.length) return 1;
      if (turn === course.color) {
        // your move: follow your main choice
        return cov(ch[0], reach, path.concat(ch[0]));
      }
      const ex = await OB.lichess.explore(node.fen, rating);
      done++;
      if (onProgress) onProgress(done);
      if (!ex.total) return 1;
      let sum = 0;
      for (const m of ex.moves) {
        const child = ch.find(c => c.san === m.san);
        if (child) sum += m.share * await cov(child, reach * m.share, path.concat(child));
        else if (m.share >= 0.03) gaps.push({ path, san: m.san, share: m.share, reach: reach * m.share });
      }
      return sum;
    }
    const score = await cov(course.root, 1, []);
    gaps.sort((a, b) => b.reach - a.reach);
    return { score, gaps: gaps.slice(0, 8) };
  }

  OB.lichess = { login, finishLogin, logout, token, account: saved, explore, pickWeighted, coverage, nearestRating };
})(window.OB = window.OB || {});
