// OpenBook service worker: makes the site work offline and installable.
// Strategy: network first. Online, you always get the newest version (and it's saved for later);
// offline, the saved copy is used. Only this site's own files are cached (never Lichess).
const CACHE = 'openbook-v11';
const CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css', 'css/theme-board.css',
  'js/chess.js', 'js/pgn.js', 'js/srs.js', 'js/courses.js', 'js/courses-more.js', 'js/traps.js',
  'js/courses-extra.js', 'js/courses-pack2.js', 'js/courses-pack3.js', 'js/courses-pack4.js', 'js/courses-pack5.js', 'js/courses-deep.js', 'js/courses-deep2.js', 'js/courses-deep3.js',
  'js/pieces.js', 'js/faces.js', 'js/store.js', 'js/board.js', 'js/eval.js', 'js/ui.js', 'js/trainer.js', 'js/lichess.js', 'js/builder.js', 'js/app.js',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
  ...['calm', 'happy', 'smug', 'facepalm', 'cry', 'sad', 'rage', 'shades', 'chad', 'npc', 'brainlet', 'bigbrain', 'doomer', 'pointing', 'tired', 'fire'].map(n => `assets/memes/${n}.png`),
];

self.addEventListener('install', e => {
  // 'reload' skips the browser's HTTP cache so the saved copy is the newest one
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Lichess etc. go straight to the network
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // 'no-cache' asks the server if the file changed (a quick check), so updates show up right away
      const res = await fetch(e.request, { cache: 'no-cache' });
      if (res.ok && !url.search.includes('code=')) cache.put(e.request, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      return cached || Response.error();
    }
  })());
});
