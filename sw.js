// Serves the saved copy at once so the app works offline, and refreshes it in the
// background: a new upload shows up the second time the app is opened.
const NAME='make24';
const FILES=['./','manifest.webmanifest','font-500.woff2','font-700.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const fresh=caches.open(NAME).then(async c=>{
    const r=await fetch(e.request,{cache:'no-cache'});
    if(r.ok)await c.put(e.request,r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(e.request).then(hit=>hit||fresh));
});
