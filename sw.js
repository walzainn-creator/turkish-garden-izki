const PREFIX='turkish-garden-izki-',CACHE=PREFIX+'v1';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
// يحذف نسخ هذا التطبيق القديمة فقط ولا يلمس بقية التطبيقات على نفس العنوان
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.pathname.includes('izki-owner'))return;
  if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(r,c)))}return res})
    .catch(async()=>{const c=await caches.open(CACHE);return (await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?c.match('./index.html'):Response.error())}));
});
