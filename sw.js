const C="bhugol-0a067186",F=["./", "apple-touch-icon.png", "font-bengali-400.woff2", "font-bengali-600.woff2", "font-bengali-700.woff2", "font-latin-400.woff2", "font-latin-600.woff2", "font-latin-700.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("bhugol-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const y=r.clone();caches.open(C).then(c=>c.put(e.request,y))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
