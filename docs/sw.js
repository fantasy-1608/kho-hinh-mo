// Có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu.
const K='kho-hinh-mo',TEP=['./','manifest.webmanifest','icon.svg'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(TEP)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const b=r.clone();e.waitUntil(caches.open(K).then(c=>c.put(e.request,b)))}return r}).catch(async()=>await caches.match(e.request)||await caches.match('./')||Response.error()))});
