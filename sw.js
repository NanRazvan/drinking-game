// Ține jocul în telefon, ca să meargă fără internet.
// Când e semnal, ia versiunea nouă în fundal; se vede la următoarea deschidere.
const CACHE = 'paharnicul-15';
const FISIERE = ['./', 'index.html', 'style.css', 'carti.js', 'boier.js', 'game.js', 'manifest.webmanifest',
  'fonts/rubik-latin.woff2', 'fonts/rubik-latin-ext.woff2', 'fonts/sansita-latin.woff2', 'fonts/sansita-latin-ext.woff2',
  'imagini/hartie.png', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  ...'carte1 carte2 carte3 pericol tic tac pas nota capcana mesaj zarcade moneda monedacade bate bine rau start stop acum bum final'.split(' ').map(n => `sunete/${n}.mp3`)];

// Muzica e mare (1,5 MB): nu ține pe loc instalarea. Intră aici prima dată când cântă și trece de la o versiune la alta.
const MUZICA = ['sunete/muzica-fond.mp3', 'sunete/muzica-melodie.mp3'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE); await c.addAll(FISIERE.map(f => new Request(f, { cache: 'reload' })));
  for (const m of MUZICA) { const r = await caches.match(m); if (r) await c.put(m, r); }
  return self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('paharnicul-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const vechi = await c.match(e.request, { ignoreSearch: true });
    const nou = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (vechi) { e.waitUntil(nou.catch(() => {})); return vechi; }
    return nou;
  }));
});
