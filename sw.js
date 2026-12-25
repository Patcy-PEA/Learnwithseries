const CACHE = 'xindong-19cc7a98ed'
const FILES = ['./', 'app.7ea6ea1ffc.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-mask-192.png', 'icon-mask-512.png', 'icon-180.png']
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => f.startsWith('app.') ? f : new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('xindong-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const hit = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(CACHE).then(c => c.match(hit, { ignoreSearch: true })).then(r => r ?? fetch(e.request)))
})
