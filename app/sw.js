self.addEventListener('install', e => {
  e.waitUntil(caches.open('calc-v7').then(c => c.addAll(['./', './index.html', './manifest.json', './icon-512.jpg'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
