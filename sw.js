const ASSETS = [
  './',
  'index.html',
  'calculator.css', // تأكد من وجود حرف o
  'calculator.js',  // تأكد من وجود حرف o وليس e
  'manifest.json'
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
