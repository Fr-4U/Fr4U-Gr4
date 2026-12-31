const C='fr4u-gr4-v1',FILES=['./','index.html','livre1.html','livre2.html','livre3.html','manifest.json','icon-192.png','icon-512.png','bonjour1.pdf','bonjour2.pdf','bonjour3.pdf'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(r).then(res=>{if(res.status===200){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
