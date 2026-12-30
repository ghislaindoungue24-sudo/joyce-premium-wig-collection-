// Réseau d'abord : les nouveaux prix apparaissent tout de suite ; le cache sert hors connexion.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(location.origin))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open("joyce").then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
