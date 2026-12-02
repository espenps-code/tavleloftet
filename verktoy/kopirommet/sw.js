/* Kopirommet – lagrer filene på enheten, så siden virker uten internett etter første besøk.
   Har du byttet ut filer i «lib»? Øk tallet i VERSJON (v1 → v2), så hentes de på nytt.
   Endringer i index.html kommer av seg selv neste gang siden åpnes med nett. */
const VERSJON = 'kopirommet-v1';
const FILER = [
  './',
  'index.html',
  'lib/pdf-lib.min.js',
  'lib/pdf.min.js',
  'lib/pdf.worker.min.js',
  '../../fonts/skrifter.css',
  '../../fonts/atkinson-hyperlegible-latin-400-normal.woff2',
  '../../fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  '../../fonts/fredoka-latin-600-normal.woff2',
  '../../fonts/fredoka-latin-700-normal.woff2',
  '../../fonts/andika-latin-700-normal.woff2',
  '../../icon-192.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSJON).then((c) => c.addAll(FILER)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((navn) => Promise.all(navn.filter((n) => n.startsWith('kopirommet-') && n !== VERSJON).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Selve siden: prøv nett først (så endringer kommer fram), ellers lageret
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((svar) => {
      const kopi = svar.clone(); caches.open(VERSJON).then((c) => c.put('index.html', kopi)); return svar;
    }).catch(() => caches.match('index.html')));
    return;
  }
  // Alt annet: lageret først
  e.respondWith(caches.match(req).then((treff) => treff || fetch(req)));
});
