// Schaduwzaak offline: bewaart alle bestanden zodat de app ook zonder internet werkt.
const CACHE='schaduwzaak-v9';
const FILES=["./", "index.html", "engine.js", "portraits.js", "scenes.js", "art.js", "music.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "art/bg_academie.webp", "art/bg_arena.webp", "art/char_Devi.webp", "art/char_Elian.webp", "art/char_Kaden.webp", "art/char_Kaida.webp", "art/char_Lillith.webp", "art/char_Luna.webp", "art/char_Nyra.webp", "art/char_Raven.webp", "art/char_victim_academie.webp", "art/char_victim_arena.webp", "art/face_Devi.webp", "art/face_Elian.webp", "art/face_Kaden.webp", "art/face_Kaida.webp", "art/face_Lillith.webp", "art/face_Luna.webp", "art/face_Nyra.webp", "art/face_Raven.webp", "art/face_victim_academie.webp", "art/face_victim_arena.webp", "art/tex/a_bibliotheek.webp", "art/tex/a_drankenlokaal.webp", "art/tex/a_grotezaal.webp", "art/tex/a_kas.webp", "art/tex/a_kerker.webp", "art/tex/a_sterrentoren.webp", "art/tex/b_bos.webp", "art/tex/b_grotten.webp", "art/tex/b_moeras.webp", "art/tex/b_rivieroever.webp", "art/tex/b_rotsen.webp", "art/tex/b_voorraadkamp.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('schaduwzaak-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 // eigen bestanden: eerst netwerk (nieuwste versie), anders uit de cache
 if(url.origin===location.origin){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
 // lettertypes: uit de cache, anders ophalen en bewaren
 if(/fonts\.(googleapis|gstatic)\.com/.test(url.host)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return n})))}
});
