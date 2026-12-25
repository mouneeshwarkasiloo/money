// Gets the latest page when online, uses the saved copy when offline
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('money').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
