const CACHE='pingping-cocoa-assistant-v2';
const files=['./','./solo.webp','./grid.webp','./crew.webp'];
const allowed=new Set(files.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('pingping-cocoa-assistant-v1')])));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);u.search='';u.hash='';
 if(u.href===self.registration.scope+'index.html')u.href=self.registration.scope;
 if(!allowed.has(u.href))return;
 const k=u.href;
 e.respondWith((async()=>{
   const c=await caches.open(CACHE);
   if(e.request.mode!=='navigate'){const a=await c.match(k);if(a)return a}
   try{
    const r=await fetch(e.request);
    if(r.ok&&r.type==='basic'&&!r.redirected){await c.put(k,r.clone()).catch(()=>{});return r}
    return r;
   }catch(err){
    const a=await c.match(k);if(a)return a;
    throw err;
   }
 })())
});
