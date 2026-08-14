const CACHE_NAME = 'calc-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/calculator.css',
  '/calculator.js',
  '/manifest.json'
];

// تثبيت التطبيق وحفظ الملفات في الذاكرة المؤقتة
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

// تشغيل التطبيق وجلب الملفات حتى بدون إنترنت
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
