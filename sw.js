const cacheName='taipei-101-2027-v2'
const page=new URL('index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(page)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('taipei-101-2027-v1')])))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||![self.registration.scope,page].includes(e.request.url.split('?')[0]))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const r=await fetch(e.request,{cache:'no-cache'})
   if(r.ok&&r.type==='basic')await cache.put(page,r.clone())
   return r
  }catch{return (await cache.match(page))||Response.error()}
 })())
})
