const C='study-2211-v1',FILES=['./2211.html','./2211.webmanifest','./2211-192.png','./2211-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
/* network first (so GitHub updates arrive), cache when offline */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./2211.html'))))});
/* buttons on the timer notification */
self.addEventListener('notificationclick',e=>{e.notification.close();const act='t'+(e.action||'open');
 e.waitUntil((async()=>{const cs=await clients.matchAll({type:'window',includeUncontrolled:true});
  if(cs.length){cs[0].postMessage({act});return cs[0].focus()}
  return clients.openWindow(new URL('2211.html#a='+act,self.registration.scope).href)})())});
