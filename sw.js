const C='gym-v2';
const CORE=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gym-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* answer from the saved copy at once, refresh it in the background */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque'){const c=await caches.open(C);await c.put(key,r.clone())}return r});
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(hit=>hit||net));
  e.waitUntil(net.catch(()=>{}))});
