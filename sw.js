// Opens the app offline; the page itself stores each surah's audio after its first download
const V='rizq-flat-1';
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','icon.png'])).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate'&&!r.url.endsWith('/icon.png'))return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(V).then(c=>c.put(r.mode==='navigate'?'./':r,b)))}return a}).catch(()=>caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r))))});
