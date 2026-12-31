// ثابت: ما يتغيرش عشان التطبيق ما يتحدثش لوحده
const F=['./','index.html','pdf.js','pdf-worker.js','mushaf-1.bin','mushaf-2.bin','manifest.webmanifest','icon-192.png','icon-512.png','version.json'];
const REUSE=/\.(bin|png)$|pdf(-worker)?\.js$/;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open('yomy-app');
 for(const f of F){ if(await c.match(f)) continue; let r=REUSE.test(f)?await caches.match(f):null;
  if(!r){ r=await fetch(f,{cache:'reload'}); if(!r.ok) throw new Error(f); } await c.put(f,r); }
 await self.skipWaiting(); })()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{ for(const k of await caches.keys()) if(k.startsWith('yomy-')&&k!=='yomy-app'&&k!=='yomy-prev') await caches.delete(k); await self.clients.claim(); })()));
async function rollback(){ if(await caches.has('yomy-prev')){ const p=await caches.open('yomy-prev'), c=await caches.open('yomy-app'); for(const q of await p.keys()) await c.put(q,await p.match(q)); await caches.delete('yomy-prev'); } return Response.redirect('./',302); }
self.addEventListener('fetch',e=>{const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(u.searchParams.has('t')||u.searchParams.has('u'))return;
 if(u.searchParams.has('rollback')){ e.respondWith(rollback()); return; }
 if(u.pathname.endsWith('.png')){ e.respondWith(fetch(e.request,{cache:'reload'}).then(r=>r.ok?r:caches.match(e.request)).catch(()=>caches.match(e.request))); return; }
 e.respondWith((async()=>{const c=await caches.open('yomy-app'); return (await c.match(e.request,{ignoreSearch:true}))||fetch(e.request);})());});
