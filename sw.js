const V="coro-v1";
const BASE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="coro-pdf").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html")){
   /* la página: primero internet (para tener siempre la última versión), si no hay, la guardada */
   e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put("./index.html",cp));return res;}).catch(()=>caches.match("./index.html")));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));return;}
 if(["cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname)){
  /* pdf.js y tipografías: se guardan la primera vez */
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res;})));}
});
