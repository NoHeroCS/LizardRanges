const prefix='lizard-'+self.registration.scope,cache=prefix+'-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./icon192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(cache).then(async c=>{try{const res=await fetch(req);if(res.ok)await c.put(req,res.clone());return res}catch{const hit=await c.match(req,{ignoreSearch:true});return hit||(req.mode==='navigate'?c.match('./index.html'):Response.error())}}))
});
