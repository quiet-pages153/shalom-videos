// 샬롬 홍보 영상 자료실 전용. 화면·목록 그림은 인터넷 먼저(항상 최신 목록), 안 되면 저장본. 영상 파일(files/)은 건드리지 않는다.
const CACHE = 'shalom-videos-1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./index.html', './logo-red.png'].map(f => new Request(f, {cache: 'reload'}))).then(() => c.add(new Request('./', {cache: 'reload'})).catch(() => {}))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('shalom-videos-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/files/') || req.headers.has('range')) return;
  e.respondWith(fetch(req, {cache: 'no-cache'}).then(res => {
    if (res.ok && res.type === 'basic') { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return res;
  }).catch(() => caches.match(req, {ignoreSearch: req.mode === 'navigate'}).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
