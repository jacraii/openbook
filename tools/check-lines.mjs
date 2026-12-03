// Guards progress: a learned line is stored by its moves, so if new content ever extends an old line
// past its last move, everyone's progress on that line is lost. This compares against a snapshot.
//   node tools/check-lines.mjs snapshot   -> saves tools/lines-snapshot.json
//   node tools/check-lines.mjs            -> fails if any snapshot line is gone; prints per-course counts
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="js\/(courses[^"]*|chess|pgn|traps)\.js"><\/script>/g)].map(m => m[1]);
for (const f of ['chess', 'pgn', ...scripts.filter(s => s !== 'chess' && s !== 'pgn')]) (0, eval)(fs.readFileSync(path.join(ROOT, 'js', f + '.js'), 'utf8'));
const { parse, lines, lineKey } = globalThis.OB.pgn;

const now = {};
for (const c of globalThis.OB.starterCourses) now[c.id] = lines(parse(c.pgn + '\n\n' + (c.mastery || '')).root, c.color).map(lineKey);
const SNAP = path.join(ROOT, 'tools', 'lines-snapshot.json');

if (process.argv[2] === 'snapshot') {
  fs.writeFileSync(SNAP, JSON.stringify(now));
  console.log('snapshot saved:', Object.values(now).reduce((a, l) => a + l.length, 0), 'lines');
} else {
  const before = JSON.parse(fs.readFileSync(SNAP, 'utf8'));
  let lost = 0, added = 0;
  for (const [id, keys] of Object.entries(before)) {
    const have = new Set(now[id] || []);
    for (const k of keys) if (!have.has(k)) { lost++; console.log('LOST', id, k); }
    const d = (now[id] || []).length - keys.length;
    if (d) { added += d; console.log(`${id.padEnd(22)} ${keys.length} -> ${now[id].length}`); }
  }
  console.log(`lost: ${lost}, added: ${added}`);
  if (lost) process.exit(1);
}
