// Service worker: кешує файли застосунку, щоб він відкривався без інтернету.
// Після будь-якої зміни файлів підніми версію (v2, v3…), щоб телефони підтягнули оновлення.
const CACHE = 'notatky-v1';
const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
const SHELL = [
  './', './index.html', './firebase-config.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png',
  FB + 'firebase-app.js', FB + 'firebase-auth.js', FB + 'firebase-firestore.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Бібліотеки Firebase: версія зафіксована в URL, тож беремо з кешу
  if (url.href.startsWith(FB)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    })));
    return;
  }

  // Усе інше чуже (Firestore, Auth) не чіпаємо: у Firebase своя офлайн-логіка
  if (url.origin !== self.location.origin) return;

  // Свої файли: віддаємо з кешу миттєво, а у фоні оновлюємо кеш з мережі
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const key = req.mode === 'navigate' ? './index.html' : req;
    const cached = await c.match(key, { ignoreSearch: true });
    const network = fetch(req)
      .then((res) => { if (res.ok) c.put(key, res.clone()); return res; })
      .catch(() => cached);
    return cached || network;
  }));
});
