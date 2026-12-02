// OpenBook PGN: read a repertoire (with variations and comments) into a move tree, and write it back.
// A node is { san, from, to, fen, comment, children[] } and knows its parent (not saved).
(function (OB) {
  'use strict';
  const { Game, START, posKey, parseFen } = OB.chess;

  const TOKEN = /\{[^}]*\}|;[^\n]*|\[\s*\w+\s+"(?:[^"\\]|\\.)*"\s*\]|\(|\)|\$\d+|\d+\.(?:\.\.)?|1-0|0-1|1\/2-1\/2|\*|[^\s(){}[\];]+/g;
  const RESULT = /^(1-0|0-1|1\/2-1\/2|\*)$/;

  function makeNode(parent, fields) {
    const node = { san: null, from: -1, to: -1, fen: '', comment: '', children: [], ...fields };
    Object.defineProperty(node, 'parent', { value: parent, writable: true, enumerable: false });
    return node;
  }

  // Comments can hold Lichess drawing commands like [%cal Ge2e4]; keep arrows, drop the rest.
  function readComment(raw) {
    const arrows = [];
    const text = raw.replace(/\[%(\w+)\s+([^\]]*)\]/g, (_, cmd, args) => {
      if (cmd === 'cal') for (const a of args.split(',')) { const m = /^([RGBY])([a-h][1-8])([a-h][1-8])$/.exec(a.trim()); if (m) arrows.push(m[2] + m[3]); }
      return '';
    }).replace(/\s+/g, ' ').trim();
    return { text, arrows };
  }

  function parse(pgnText) {
    const tokens = String(pgnText || '').match(TOKEN) || [];
    const errors = [];
    let headers = {};
    let firstHeaders = null;
    let root = null;
    let cur = null;
    let stack = [];
    let started = false;
    let skip = false;
    let skipDepth = 0;
    let skipNest = 0;
    let games = 0;

    const endGame = () => { started = false; skip = false; cur = null; stack = []; headers = {}; };
    const startGame = () => {
      started = true;
      games++;
      if (!firstHeaders) firstHeaders = headers;
      let fen = START;
      if (headers.FEN) {
        try { fen = OB.chess.toFen(parseFen(headers.FEN)); } catch (e) { errors.push(`Game ${games}: bad FEN header`); skip = true; return; }
      }
      if (!root) root = makeNode(null, { fen });
      else if (posKey(parseFen(fen)) !== posKey(parseFen(root.fen)) && !root.children.length) {
        root = makeNode(null, { fen }); // earlier games had no moves: start the tree from this one instead
      } else if (posKey(parseFen(fen)) !== posKey(parseFen(root.fen))) {
        errors.push(`Game ${games} starts from a different position, so it was skipped.`);
        skip = true;
        return;
      }
      cur = root;
      stack = [];
    };

    for (const tok of tokens) {
      if (tok[0] === '[' && /^\[\s*\w+\s+"/.test(tok)) {
        if (started) endGame();
        const m = /^\[\s*(\w+)\s+"((?:[^"\\]|\\.)*)"/.exec(tok);
        headers[m[1]] = m[2].replace(/\\(["\\])/g, '$1');
        continue;
      }
      if (RESULT.test(tok)) { if (started) endGame(); continue; }
      if (/^\$[24]$/.test(tok) && started && !skip && cur && cur.san) { cur.mark = tok === '$4' ? '??' : '?'; continue; }
      if (tok[0] === ';' || /^\$\d+$/.test(tok) || /^\d+\.(\.\.)?$/.test(tok) || /^e\.p\.?$/i.test(tok)) continue;
      if (!started) startGame();
      if (skip) {
        // after an illegal move: skip to the end of that variation (or of the game, on the main line)
        if (tok === '(') skipNest++;
        else if (tok === ')') {
          if (skipNest > 0) skipNest--;
          else if (skipDepth > 0) { cur = stack.pop() || cur; skip = false; }
        }
        continue;
      }

      if (tok[0] === '{') {
        const { text, arrows } = readComment(tok.slice(1, -1));
        if (text && !cur.comment.includes(text)) cur.comment = cur.comment ? cur.comment + ' ' + text : text;
        if (arrows.length) cur.arrows = Array.from(new Set([...(cur.arrows || []), ...arrows]));
        continue;
      }
      if (tok === '(') { stack.push(cur); cur = cur.parent || cur; continue; }
      if (tok === ')') { cur = stack.pop() || cur; continue; }

      // a move, maybe glued to its number like "12.Nf3" or with !? marks
      const mark = (/[!?]+$/.exec(tok) || [''])[0];
      const san = tok.replace(/^\d+\.+/, '').replace(/[!?]+$/, '');
      if (!san) continue;
      const g = new Game(cur.fen);
      const m = g.move(san);
      if (!m) {
        errors.push(`Game ${games}: "${san}" isn't a legal move after ${describe(cur)}. The rest of that line was skipped.`);
        skip = true;
        skipDepth = stack.length;
        skipNest = 0;
        continue;
      }
      let child = cur.children.find(c => c.san === m.san);
      if (!child) {
        child = makeNode(cur, { san: m.san, from: m.from, to: m.to, fen: g.fen() });
        cur.children.push(child);
      }
      if (mark === '?' || mark === '??') child.mark = mark;
      cur = child;
    }

    return { root: root || makeNode(null, { fen: START }), headers: firstHeaders || headers, errors, games };
  }
  function pathTo(node) {
    const out = [];
    for (let n = node; n && n.san; n = n.parent) out.unshift(n);
    return out;
  }

  function moveLabel(node) {
    const before = OB.chess.parseFen(node.parent ? node.parent.fen : node.fen);
    return before.turn === 'w' ? `${before.full}.${node.san}` : `${before.full}...${node.san}`;
  }

  function describe(node) {
    if (!node.san) return 'the start';
    return moveLabel(node);
  }

  // A move marked ? or ?? by the side you play is a known mistake: shown with its explanation, never trained.
  const mover = node => OB.chess.parseFen(node.fen).turn; // side to move at this node = who plays its children
  const isMistake = (child, color) => !!color && (child.mark === '?' || child.mark === '??') && mover(child.parent) === color;
  const goodKids = (node, color) => node.children.filter(c => !isMistake(c, color));
  const mistakeFor = (node, san, color) => node.children.find(c => c.san === san && isMistake(c, color)) || null;

  // Every root-to-leaf path. Each line is an array of nodes (the root is not included).
  function lines(root, color) {
    const out = [];
    const walk = (n, path) => {
      const kids = goodKids(n, color);
      if (!kids.length) { if (path.length) out.push(path); return; }
      for (const c of kids) walk(c, path.concat([c]));
    };
    walk(root, []);
    return out;
  }

  const lineKey = line => line.map(n => n.san).join(' ');

  // "1.e4 e5 2.Nf3 Nc6": numbers on White's moves only (and on a first move by Black)
  const lineText = line => line.map((n, i) => { const lab = moveLabel(n); return i > 0 && lab.includes('...') ? n.san : lab; }).join(' ');

  // Write a tree back out as PGN text, first child as the main line, the rest as variations.
  function write(root, headers = {}) {
    const start = parseFen(root.fen);
    const plyOf = n => { let p = 0; for (let x = n; x && x.san; x = x.parent) p++; return p; };
    const startPly = (start.full - 1) * 2 + (start.turn === 'b' ? 1 : 0);
    const label = (node, force) => {
      const ply = startPly + plyOf(node) - 1;
      const num = Math.floor(ply / 2) + 1;
      const san = node.san + (node.mark || '');
      if (ply % 2 === 0) return `${num}. ${san}`;
      return force ? `${num}... ${san}` : san;
    };
    const esc = s => s.replace(/}/g, ')');
    const comment = n => (n.comment ? ` {${esc(n.comment)}}` : '');
    const line = (node) => {
      const parts = [];
      let cur = node;
      let force = true;
      while (cur.children.length) {
        const [main, ...alts] = cur.children;
        parts.push(label(main, force) + comment(main));
        force = !!main.comment;
        for (const a of alts) {
          const rest = line(a);
          parts.push(`(${label(a, true)}${comment(a)}${rest ? ' ' + rest : ''})`);
          force = true;
        }
        cur = main;
      }
      return parts.join(' ');
    };
    const head = Object.entries({ Event: 'OpenBook repertoire', ...headers })
      .map(([k, v]) => `[${k} "${String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"]`);
    if (root.fen !== START && !headers.FEN) head.push(`[SetUp "1"]`, `[FEN "${root.fen}"]`);
    const body = (root.comment ? `{${esc(root.comment)}} ` : '') + line(root);
    return head.join('\n') + '\n\n' + body + ' *\n';
  }

  OB.pgn = { parse, write, lines, lineKey, lineText, pathTo, moveLabel, makeNode, goodKids, mistakeFor, isMistake };
})(typeof window !== 'undefined' ? (window.OB = window.OB || {}) : (globalThis.OB = globalThis.OB || {}));
