self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// hamesha nayi file internet se lein, purani cache na dikhayein
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('Internet on karein.',{headers:{'Content-Type':'text/plain; charset=utf-8'}})))});
