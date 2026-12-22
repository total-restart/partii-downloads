const cache='partii-controller-60e156bd33d7649b';const files=["./", "index.html", "web.css?v=84176cea5209", "style.css?v=57b4611a96f4", "web.js?v=5e5074dd8e96", "controller.js?v=54f7069459bd", "icon.png", "Nunito-Regular.ttf", "Nunito-Bold.ttf", "OFL.txt", "JSQR-LICENSE.txt", "manifest.webmanifest"];
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cache).then(c=>c.addAll(files.map(name=>new Request(name,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('partii-controller-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url);
 if(request.method!=='GET'||u.origin!==self.location.origin)return;
 const name=(u.pathname.split('/').pop()||'./')+u.search;
 if(!files.includes(name))return;
 event.respondWith(fetch(request,{cache:'no-cache'}).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(cache).then(c=>c.put(request,copy)).catch(()=>{});}
  return response;
 }).catch(()=>caches.match(request)));
});
