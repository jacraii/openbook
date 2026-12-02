// OpenBook service worker: makes the site work offline and installable.
// Strategy: answer from the cache right away, then refresh the cache from the network in the background,
// so a new version shows up on the next visit. Only this site's own files are cached (never Lichess).
const CACHE = 'openbook-v2';
const CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css', 'css/theme-board.css',
  'js/chess.js', 'js/pgn.js', 'js/srs.js', 'js/courses.js', 'js/courses-more.js', 'js/traps.js',
  'js/courses-extra.js', 'js/courses-pack2.js', 'js/courses-pack3.js', 'js/courses-pack4.js', 'js/courses-deep.js',
  'js/pieces.js', 'js/faces.js', 'js/store.js', 'js/board.js', 'js/trainer.js', 'js/lichess.js', 'js/builder.js', 'js/app.js',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
  ...['calm', 'happy', 'smug', 'facepalm', 'cry', 'sad', 'rage', 'shades', 'chad', 'npc', 'brainlet', 'bigbrain', 'doomer', 'pointing', 'tired', 'fire'].map(n => `assets/memes/${n}.png`),
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Lichess etc. go straight to the network
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => cached);
    return cached || fresh;
  }));
});
