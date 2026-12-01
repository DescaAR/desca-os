/* Offline caching for public learning-resource assets only. No reminders or background notifications. */
const CACHE='desca-learning-resources-v112';
const PRECACHE=['./','./index.html','./resources.css?v=112','./math-hub.js?v=112','./sat-hub.js?v=112','./psikotes-hub.js?v=112','./english-resources.js?v=112','./learning-library.js?v=112','./resources-app.js?v=112','./version.json','./manifest.webmanifest','./assets/favicon.svg'];
self.addEventListener('install',event=>{
 self.skipWaiting();
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(PRECACHE)));
});
self.addEventListener('activate',event=>{
 event.waitUntil(Promise.all([
  self.clients.claim(),
  caches.keys().then(keys=>Promise.all(keys.filter(key=>(key.startsWith('desca-os-v')||key.startsWith('desca-learning-resources-v'))&&key!==CACHE).map(key=>caches.delete(key))))
 ]));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 const navigate=request.mode==='navigate';
 const asset=/\.(?:js|css|json|webmanifest|svg|png)$/i.test(url.pathname);
 if(!navigate&&!asset)return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(request);
   if(response.ok){
    const copy=response.clone();
    event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)).catch(()=>{}));
   }
   return response;
  }catch{
   const stored=await caches.match(request,{ignoreSearch:true});
   if(stored)return stored;
   if(navigate)return await caches.match('./index.html')||Response.error();
   return Response.error();
  }
 })());
});
