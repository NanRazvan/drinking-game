// Ține jocul în telefon, ca să meargă fără internet.
// Când e semnal, ia versiunea nouă în fundal; se vede la următoarea deschidere.
const CACHE = 'paharnicul-10';
const FISIERE = ['./', 'index.html', 'style.css', 'carti.js', 'boier.js', 'game.js', 'manifest.webmanifest',
  'fonts/rubik-latin.woff2', 'fonts/rubik-latin-ext.woff2', 'fonts/sansita-latin.woff2', 'fonts/sansita-latin-ext.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  ...'carte1 carte2 carte3 tic tac pas atinge nota glug1 glug2 bate inima zar zarcade moneda monedacade bine rau stop start acum bum varsa mesaj bazait fitil gura1 gura2 gura3 gura4 gura5 gura6 k-bea k-toti k-adevar k-curaj k-lege k-virus k-nici k-vot k-capcana k-rol k-joc k-picant k-apa k-propria k-rau'.split(' ').map(n => `sunete/${n}.mp3`)];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FISIERE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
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
