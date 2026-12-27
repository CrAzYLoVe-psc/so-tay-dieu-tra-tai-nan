/* Giữ sẵn sổ tay trên máy để mở khi mất mạng. Có bản mới thì tải trọn rồi mới thay. */
const KHO="sotay-c866d0d4521f",T=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(T.map(t=>new Request(t,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sotay-")&&x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(KHO).then(async c=>(await c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}))||fetch(e.request)))});
