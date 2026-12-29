// Guarda a página no celular para abrir sem internet. Com internet, busca sempre a versão nova.
const CACHE = 'treino-v1';
const ARQS = ['./', 'index.html', 'estilo.css', 'app.js', 'dados.js', 'manifest.webmanifest', 'fontes/sans-400.woff2', 'fontes/sans-600.woff2', 'fontes/serif-600.woff2', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('treino-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), salvo = () => c.match(e.request, { ignoreSearch: true });
    try {
      const r = await Promise.race([fetch(e.request, { cache: 'no-cache' }), new Promise((_, x) => setTimeout(x, 4000))]);
      if (r.ok) c.put(e.request, r.clone());
      return r.ok ? r : (await salvo()) || r;
    } catch { return (await salvo()) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error()); }
  })());
});
