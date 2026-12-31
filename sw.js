// Keeps a copy of DejaBrew on the device so it opens without internet.
// Online it always fetches the newest version first, then refreshes the copy.
const C='dejabrew';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','apple-touch-icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
 const key=r.mode=='navigate'?'./':r;
 e.respondWith((async()=>{
  const c=await caches.open(C),old=await c.match(key);
  const net=fetch(r.url,{cache:'no-cache'}).then(async a=>{if(a.ok)await c.put(key,a.clone());return a});
  if(!old)return net;
  net.catch(()=>{});
  return Promise.race([net,new Promise(f=>setTimeout(f,3000,old))]).catch(()=>old);
 })());
});
