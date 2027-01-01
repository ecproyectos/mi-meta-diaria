// Red primero, copia guardada si no hay conexión. Los datos de Supabase nunca pasan por aquí.
const C='mi-meta-diaria-v1',F=['./','manifest.webmanifest','icon-192.png','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
// Solo borra copias de esta app: otras apps comparten el mismo dominio.
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi-meta-diaria-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const red=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
 const lento=new Promise(r=>setTimeout(r,5000)).then(()=>caches.open(C)).then(c=>c.match(e.request)).then(r=>r||red);
 e.respondWith(Promise.race([red,lento]).catch(()=>caches.open(C).then(c=>c.match(e.request)).then(r=>r||Response.error())))});
