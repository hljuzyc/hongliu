/* ===========================================================
   红柳工作室 · Service Worker
   ---
   - 离线可用：把核心资源装进 cache，断网也能开
   - 缓存优先 + 后台更新（stale-while-revalidate）
   - 修改源码后，bump 下面的 CACHE_VERSION 即可强制更新
   =========================================================== */

const CACHE_VERSION = 'hongliu-v1.0.0';
const PRECACHE = [
    './',
    './红柳平台.html',
    './manifest.webmanifest',
    './css/style.css',
    './css/animations.css',
    './css/extras.css',
    './js/data.js',
    './js/members.js',
    './js/audio.js',
    './js/main.js',
    './icons/icon-192.png',
    './icons/icon-512.png'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_VERSION).then(cache => cache.addAll(PRECACHE).catch(() => {}))
    );
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
        ))
    );
    self.clients.claim();
});

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET') return;
    // 跨域请求直接走网络
    if (!req.url.startsWith(self.location.origin)) return;

    e.respondWith(
        caches.match(req).then(cached => {
            const networkFetch = fetch(req).then(resp => {
                if (resp && resp.status === 200 && resp.type === 'basic') {
                    const clone = resp.clone();
                    caches.open(CACHE_VERSION).then(c => c.put(req, clone));
                }
                return resp;
            }).catch(() => cached);
            return cached || networkFetch;
        })
    );
});
