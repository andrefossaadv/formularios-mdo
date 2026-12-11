// Guarda os formulários no aparelho para funcionarem sem internet. Nenhuma resposta passa por aqui.
const CACHE='mdo-formularios-v2.1';
const ARQS=['./','index.html','cadastro.html','setores.html','validacao.html','manifest.webmanifest','icone.svg','icone-180.png','icone-192.png','icone-512.png','icone-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // rede primeiro (para receber versões novas), cache se estiver sem internet
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));});
