const CACHE='brandweer-fit-v12-rc-1';
const PREFIX='brandweer-fit-';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./README.txt'];
self.addEventListener('install',e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>e.respondWith(
  caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{
    if(e.request.method==='GET' && new URL(e.request.url).origin===location.origin){
      const copy=resp.clone();
      caches.open(CACHE).then(c=>c.put(e.request,copy));
    }
    return resp;
  }))
));
