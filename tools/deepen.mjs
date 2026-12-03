// Grows a course's repertoire from data, not from memory:
//   - the opponent's replies are the moves masters actually play (Lichess masters database)
//   - your answers are the engine's best move (Lichess cloud eval), preferring the one masters play most
// New lines only branch off at the opponent's turn inside existing lines, so no existing line changes.
// Usage: node tools/deepen.mjs italian london ...   -> writes js/courses-deep3.js
// Responses are cached in tools/.cache.json so reruns don't hit Lichess again.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const COURSE_FILES = ['chess', 'pgn', 'courses', 'courses-more', 'traps', 'courses-extra', 'courses-pack2', 'courses-pack3', 'courses-pack4', 'courses-pack5', 'courses-deep', 'courses-deep2'];
for (const f of COURSE_FILES) (0, eval)(fs.readFileSync(path.join(ROOT, 'js', f + '.js'), 'utf8'));
const { parse, lines, lineKey, isMistake } = globalThis.OB.pgn;
const { Game } = globalThis.OB.chess;

const CACHE_FILE = path.join(ROOT, 'tools', '.cache.json');
const cache = fs.existsSync(CACHE_FILE) ? JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')) : {};
const saveCache = () => fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
const sleep = ms => new Promise(r => setTimeout(r, ms));

// OFFLINE=1 rebuilds from the cache only (a miss counts as "no data"), e.g. while Lichess rate-limits us
const OFFLINE = !!process.env.OFFLINE;
async function get(url) {
  if (url in cache) return cache[url];
  if (OFFLINE) return null;
  for (let attempt = 0; attempt < 6; attempt++) {
    await sleep(url.includes('cloud-eval') ? 1500 : 700);
    const res = await fetch(url, { headers: { 'User-Agent': 'openbook-course-builder' } });
    if (res.status === 429) { const w = 65 * 2 ** Math.min(attempt, 3); console.log(`  rate limited, waiting ${w}s`); await sleep(w * 1000); continue; }
    const v = res.ok ? await res.json() : null;
    cache[url] = v;
    if (Object.keys(cache).length % 20 === 0) saveCache();
    return v;
  }
  return null;
}
const masters = fen => get('https://explorer.lichess.ovh/masters?topGames=0&moves=12&fen=' + encodeURIComponent(fen));
const cloud = fen => get('https://lichess.org/api/cloud-eval?multiPv=3&fen=' + encodeURIComponent(fen));

// Lichess writes castling as king-takes-rook (e1h1); our engine wants e1g1
function uciToSan(game, uci) {
  let u = uci;
  const piece = game.get(uci.slice(0, 2));
  if (piece && piece[1] === 'K') u = u.replace(/^e1h1/, 'e1g1').replace(/^e1a1/, 'e1c1').replace(/^e8h8/, 'e8g8').replace(/^e8a8/, 'e8c8');
  const m = game.move(u);
  if (!m) return null;
  game.undo();
  return m.san;
}
const total = d => d ? d.white + d.draws + d.black : 0;
const evalFor = (pv, color) => pv.mate != null ? (pv.mate > 0 ? 99 : -99) * (color === 'w' ? 1 : -1) : (pv.cp / 100) * (color === 'w' ? 1 : -1);

// your move: among the engine's top 3 (within 0.35 of the best), the one masters play most
async function ourMove(game, color) {
  const ev = await cloud(game.fen());
  if (!ev || !ev.pvs || !ev.pvs.length) return null;
  const best = evalFor(ev.pvs[0], color);
  const ok = ev.pvs.filter(p => evalFor(p, color) >= best - 0.35).map(p => uciToSan(game, p.moves.split(' ')[0])).filter(Boolean);
  const m = await masters(game.fen());
  const played = new Map((m ? m.moves : []).map(x => [x.san, total(x)]));
  ok.sort((a, b) => (played.get(b) || 0) - (played.get(a) || 0));
  return ok[0] ? { san: ok[0], eval: best } : null;
}

// their move: the most played master move, if enough games reached this position
async function theirMove(game) {
  const m = await masters(game.fen());
  if (!m || total(m) < 15 || !m.moves.length) return null;
  const top = m.moves[0];
  const san = game.move(top.san) ? (game.undo(), top.san) : null;
  return san ? { san, share: total(top) / total(m) } : null;
}

function movetext(sans, comments) {
  let s = '';
  sans.forEach((san, i) => {
    if (i % 2 === 0) s += `${i / 2 + 1}. `;
    s += san + ' ';
    if (comments[i]) s += `{${comments[i]}} `;
  });
  return s + '*';
}

async function deepen(course, opts) {
  const { minShare = 0.06, maxBranchPly = 12, perNode = 3, extraPlies = 7, maxLines = 34 } = opts;
  const color = course.color;
  const full = parse(course.pgn + '\n\n' + (course.mastery || '')).root;
  const have = lines(full, color).length;
  const out = { essentials: [], mastery: [] };
  let budget = Math.max(0, maxLines - have);
  // stay inside the opening: only branch after the moves every Essentials line shares (1.e4 e5 2.Nf3 Nc6 3.Bc4 ...)
  const ess = lines(parse(course.pgn).root, color).map(l => l.map(n => n.san));
  let prefix = 0;
  while (ess.length && ess.every(l => l[prefix] && l[prefix] === ess[0][prefix])) prefix++;

  // walk the existing tree: every opponent-to-move node that still has a book reply under it
  const stack = [{ node: full, sans: [] }];
  const spots = [];
  while (stack.length) {
    const { node, sans } = stack.pop();
    const turn = node.fen.split(' ')[1];
    if (turn !== color && node.children.length && sans.length <= maxBranchPly && sans.length >= prefix) spots.push({ node, sans });
    for (const ch of node.children) if (!isMistake(ch, color)) stack.push({ node: ch, sans: [...sans, ch.san] });
  }
  spots.sort((a, b) => a.sans.length - b.sans.length); // early branches matter most

  for (const { node, sans } of spots) {
    if (budget <= 0) break;
    const m = await masters(node.fen);
    if (!m || total(m) < 30) continue;
    const known = new Set(node.children.map(c => c.san.replace(/[+#?!]+$/, '')));
    const cands = m.moves.filter(x => total(x) / total(m) >= minShare && !known.has(x.san.replace(/[+#]+$/, ''))).slice(0, perNode);
    for (const c of cands) {
      if (budget <= 0) break;
      const game = new Game(node.fen);
      if (!game.move(c.san)) continue;
      const share = total(c) / total(m);
      const line = [...sans, c.san];
      const comments = { [line.length - 1]: `Masters play this ${Math.round(share * 100)}% of the time here.` };
      let lastOurs = -1, lastEval = null;
      for (let k = 0; k < extraPlies + 1; k++) {
        if (game.turn() === color) {
          const mv = await ourMove(game, color);
          if (!mv) break;
          game.move(mv.san); line.push(mv.san); lastOurs = line.length; lastEval = mv.eval;
        } else {
          const mv = await theirMove(game);
          if (!mv) break;
          game.move(mv.san); line.push(mv.san);
        }
      }
      if (lastOurs < 0) continue; // no answer found: skip this reply
      const finalLine = line.slice(0, lastOurs);
      if (lastEval != null && lastEval < -0.8) { console.log(`  skip (eval ${lastEval}) ${finalLine.join(' ')}`); continue; }
      const text = movetext(finalLine, comments);
      const essential = share >= 0.15 && sans.length <= 8;
      (essential ? out.essentials : out.mastery).push(text);
      budget--;
      console.log(`  + ${essential ? 'E' : 'M'} ${Math.round(share * 100)}% ${finalLine.join(' ')}  (${lastEval})`);
    }
  }
  return out;
}

const ids = process.argv.slice(2);
const result = {};
const outFile = path.join(ROOT, 'js', 'courses-deep3.js');
// keep courses generated in earlier runs
if (fs.existsSync(outFile)) {
  const prev = /const GEN = (\{[\s\S]*?\});\n/.exec(fs.readFileSync(outFile, 'utf8'));
  if (prev) Object.assign(result, JSON.parse(prev[1]));
}
for (const id of ids) {
  const c = globalThis.OB.starterCourses.find(x => x.id === id);
  if (!c) { console.log('no course', id); continue; }
  console.log(`${id} (${c.color})`);
  result[id] = await deepen(c, {});
  saveCache();
}
saveCache();
fs.writeFileSync(outFile, `// OpenBook: deep lines built from data by tools/deepen.mjs (don't edit by hand; rerun the tool).
// Opponent replies: moves masters play (Lichess masters database). Your answers: engine best moves
// (Lichess cloud eval), preferring the one masters play most. Lines only branch off existing lines.
(function (OB) {
  'use strict';
  const GEN = ${JSON.stringify(result, null, 1)};
  for (const c of OB.starterCourses) {
    const g = GEN[c.id];
    if (!g) continue;
    if (g.essentials.length) c.pgn = c.pgn + '\\n\\n' + g.essentials.join('\\n');
    if (g.mastery.length) c.mastery = (c.mastery ? c.mastery + '\\n\\n' : '') + g.mastery.join('\\n');
  }
})(window.OB = window.OB || {});
`);
console.log('wrote', outFile);
