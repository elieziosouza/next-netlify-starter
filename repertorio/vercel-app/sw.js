// Service worker simples: sempre busca a versão nova; sem internet, abre a última salva.
const C="tomcerto-v2";
const chave=r=>{if(r.mode!=="navigate")return r;const u=new URL(r.url);return u.origin+u.pathname};
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/icone-192.png","/icone-512.png"])).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin||u.pathname.startsWith("/api/"))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(chave(r),cp))}return res})
    .catch(()=>caches.match(chave(r)).then(m=>m||caches.match("/"))))});
