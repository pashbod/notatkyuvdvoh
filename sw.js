// Service worker: кешує файли застосунку, щоб він відкривався без інтернету.
// Після будь-якої зміни файлів підніми версію (v3, v4…), щоб телефони підтягнули оновлення.
const CACHE = 'notatky-v6';
const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
const FONTS_CSS = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,600;0,700;1,500;1,600&family=Nunito:wght@400;600;700;800&display=swap';
const SHELL = [
  './', './index.html', './firebase-config.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  FB + 'firebase-app.js', FB + 'firebase-auth.js', FB + 'firebase-firestore.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    try { await c.add(FONTS_CSS); } catch (_) { /* шрифти не критичні */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function cacheFirst(req) {
  return caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Бібліотеки Firebase і шрифти: не змінюються, беремо з кешу
  if (url.href.startsWith(FB) || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(cacheFirst(req));
    return;
  }

  // Firestore й Auth не чіпаємо: у Firebase своя офлайн-логіка
  if (url.origin !== self.location.origin) return;

  // Сама сторінка: спершу мережа (щоб оновлення приходили одразу), офлайн/повільно — кеш
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const cached = await c.match('./index.html');
      const network = fetch(req).then((res) => { if (res.ok) c.put('./index.html', res.clone()); return res; });
      if (!cached) return network;
      const timeout = new Promise((r) => setTimeout(() => r(cached), 2500));
      return Promise.race([network.catch(() => cached), timeout]);
    }));
    return;
  }

  // Інші свої файли: з кешу миттєво, у фоні оновлюємо
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const key = req.mode === 'navigate' ? './index.html' : req;
    const cached = await c.match(key, { ignoreSearch: true });
    const network = fetch(req)
      .then((res) => { if (res.ok) c.put(key, res.clone()); return res; })
      .catch(() => cached);
    return cached || network;
  }));
});
