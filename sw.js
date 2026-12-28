// sw.js : the saved world first, then the internet. The small start files are always taken fresh when there is internet.
const S='rira-start',W='rira-world',START=['./','index.html','files.json','manifest.webmanifest','icon192.png','icon512.png','cover.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(S).then(c=>c.addAll(START)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.has('v'))return;const n=u.pathname.slice(new URL(self.registration.scope).pathname.length)||'./';
 if(START.includes(n))e.respondWith(fetch(e.request).then(async r=>{if(r.ok)(await caches.open(S)).put(n,r.clone());return r}).catch(async()=>await(await caches.open(S)).match(n)||Response.error()));
 else e.respondWith(caches.open(W).then(c=>c.match(n)).then(r=>r||fetch(e.request)))});
