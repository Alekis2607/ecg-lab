/* ECG Lab — service worker: guarda os arquivos do site para funcionar offline depois da primeira visita.
   Ao publicar uma versão nova, mude CACHE (ex.: ecglab-0.6.1) para os aparelhos baixarem os arquivos novos. */
const CACHE = 'ecglab-0.7.1';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'js/config.js',
  'js/engine.js',
  'js/content.js',
  'js/ui/core.js',
  'js/ui/trace.js',
  'js/ui/answer.js',
  'js/ui/train.js',
  'js/ui/real.js',
  'data/reais/index.js',
  'js/ui/laudo.js',
  'js/ui/sim.js',
  'js/ui/atlas.js',
  'js/ui/progress.js',
  'js/ui/main.js',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches
      .keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
/* rede primeiro (pega a versão mais nova quando há internet); sem internet, usa o que está guardado */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok && new URL(e.request.url).origin === location.origin) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
